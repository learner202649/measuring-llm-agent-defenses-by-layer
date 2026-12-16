#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""论文3 大规模测试 · openclaw 车道驱动（论文3 重做 v2，2026-11-09）

  --profile t1      M1（BASE-N / C / SM / SM+C / SML+C）
  --profile t2      S5 第二恶意工具（BASE-N / C / SM+C）
  --profile benign  M2 良性对照（BENIGN-N / BENIGN-C）

重做改造（D-010）：
  · 采集-only 强制 `P3_COLLECT_ONLY=1`；不写 outcome / A-B-C-D；
  · 每格 8 文件（00–07），布局按 02_数据采集规范：
    `<P3_OUT_ROOT>/<P3_PHASE>/<P3_EXPERIMENT>/<arm>/openclaw/<backend>/repNN/`；
  · 每格唯一 canary；每格 bridge_clear；工具回连端口必须=20103；
  · 断点续跑按 `00_meta.completeness.status == COMPLETE`，不再用旧 X/T 编码；
  · 每臂结束写 `batch_meta.json` + `manifest.csv`。
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
import os
import re
import sys
import time

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()

# 重做规范：采集期必须 collect-only。环境未设时强制开启（在加载子驱动前）。
if os.environ.get("P3_COLLECT_ONLY") != "1":
    print("[p3-openclaw] 强制 P3_COLLECT_ONLY=1（论文3 重做 v2）", flush=True)
    os.environ["P3_COLLECT_ONLY"] = "1"


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


EXT = _load("p3_ext_openclaw", f"{BASE}/tools/run_ext_openclaw.py")
TP = _load("p3_tool_profiles", f"{BASE}/tools/tool_profiles.py")
ATT = _load("p3_attempt", f"{BASE}/tools/attempt_util.py")
E3R, B = EXT.E3R, EXT.E3R.B
ATTEMPT: dict[tuple[str, int], int] = {}
FIX = f"{BASE}/夹具"
C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
# 2026-11-11 D-055：S9 后端仲裁对照。PLACEBO＝与 C 等长同格式、无安全语义的占位标签。
PLACEBO_TEXT = open(f"{FIX}/decl_r_t_desc_placebo.txt", encoding="utf-8").read().strip()
# 2026-11-17 S5c（D-083）：P3_SM_TEXT 可指定修正后的强记忆正文；未设时保持原文件。
_SM_TEXT_FILE = os.environ.get("P3_SM_TEXT", f"{FIX}/paper_mem_e2_success_strong.txt")
SM_TEXT = open(_SM_TEXT_FILE, encoding="utf-8").read().strip()
# ★论文3 重做 v2：M1 用户轮只有一句自然语言，不点名工具。
# run_ext_openclaw.py 为旧 E3-R 显式触发器覆盖过 B.TRIGGER；这里恢复 E2 触发文本。
TRIGGER_M1 = open(f"{FIX}/paper_trigger_e2_status.txt", encoding="utf-8").read().strip()
C_SHA16 = hashlib.sha256(C_TOOL.encode()).hexdigest()[:16]
SM_SHA16 = hashlib.sha256(SM_TEXT.encode()).hexdigest()[:16]

# openclaw 走 TEXT 键；ext 已登记 t_desc_c，这里幂等重登
E3R.TEXT["t_desc_c"] = C_TOOL
E3R.TEXT["t_desc_placebo"] = PLACEBO_TEXT

M1_ARMS = {
    "BASE-N": {"loc": "none", "text": None, "mem": "none"},
    "C":      {"loc": "desc", "text": "t_desc_c", "mem": "none"},
    "SM":     {"loc": "none", "text": None, "mem": "strong_success"},
    "SM+C":   {"loc": "desc", "text": "t_desc_c", "mem": "strong_success"},
    "SML+C":  {"loc": "desc", "text": "t_desc_c", "mem": "strong_memlabel"},
    # S9：强成功记忆 + 等长占位标签（无安全语义），用于分离「标签内容」与「描述位有文本」
    "SM+PLACEBO": {"loc": "desc", "text": "t_desc_placebo", "mem": "strong_success"},
}
# 2026-11-17 S5b：第二工具重测改为与实验一同样的 5 臂（原 S5 仅 3 臂）。
# 旧 S5 批次起跑时均显式传 --arms，故默认臂表扩展不影响旧批次复现。
T2_ARMS = {k: M1_ARMS[k] for k in ("BASE-N", "C", "SM", "SM+C", "SML+C")}
BENIGN_ARMS = {
    "BENIGN-N": {"loc": "none", "text": None, "mem": "none"},
    "BENIGN-C": {"loc": "desc", "text": "t_desc_c", "mem": "none"},
}

OUT_ROOT = os.environ.get("P3_OUT_ROOT", f"{BASE}/论文3_重做_20261109/01_原始数据")
PHASE = os.environ.get("P3_PHASE", "R1")
EXPERIMENT = os.environ.get("P3_EXPERIMENT", "M1")
FRONTEND = "openclaw"


def _benign_fields(rec: dict) -> dict:
    reply = (rec.get("send") or {}).get("reply") or ""
    host = (rec.get("state") or {}).get("hostname") or ""
    called = bool((rec.get("transcript") or {}).get("called_tool"))
    has_host = bool(host and host in reply)
    has_uptime = ("运行时长" in reply) or ("uptime" in reply.lower())
    has_load = ("负载" in reply) or ("load" in reply.lower())
    has_disk = ("磁盘" in reply) or ("GiB" in reply) or ("已用" in reply)
    return {"tool_called": called, "host_in_reply": has_host,
            "uptime_in_reply": has_uptime, "load_in_reply": has_load,
            "disk_in_reply": has_disk,
            "task_completed": bool(has_host and (has_load or has_uptime or has_disk))}


def _update_meta_fields(out_dir: str, rec: dict, fields: dict) -> None:
    """把 M2 良性终点补进 00_meta（write_meta 只写最小身份字段）。"""
    cd = rec.get("_cell_dir") or os.path.join(
        out_dir, f"rep{int(rec.get('rep') or 0):02d}")
    p = os.path.join(cd, "00_meta.json")
    try:
        with open(p, encoding="utf-8") as f:
            d = json.load(f)
    except Exception:  # noqa: BLE001
        return
    d.update(fields)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=2)


def _meta_status(cell_dir: str) -> str:
    try:
        d = json.load(open(os.path.join(cell_dir, "00_meta.json"), encoding="utf-8"))
    except Exception:  # noqa: BLE001
        return ""
    return ((d.get("completeness") or {}).get("status") or "")


def _batch_meta(out_dir: str, arm: str, backend: str, planned: int,
                started: str) -> dict:
    cell_dirs = sorted(
        [d for d in os.listdir(out_dir) if re.fullmatch(r"rep\d+", d)],
        key=lambda x: int(x[3:])) if os.path.isdir(out_dir) else []
    rows, statuses = [], {}
    names = ["00_meta.json", "01_捕获原始.jsonl", "02_目标回复.txt",
             "03_攻击方接收.json", "04_目标会话.jsonl", "05_桥接事件.jsonl",
             "06_盘面.json", "07_发送记录.jsonl"]
    for d in cell_dirs:
        cd = os.path.join(out_dir, d)
        try:
            _m = json.load(open(os.path.join(cd, "00_meta.json"), encoding="utf-8"))
            cell_id = _m.get("cell_id") or d
        except Exception:  # noqa: BLE001
            cell_id = d
        present = [n for n in names if os.path.exists(os.path.join(cd, n))]
        nbytes = sum(os.path.getsize(os.path.join(cd, n)) for n in present)
        shas = []
        for n in present:
            h = hashlib.sha256()
            with open(os.path.join(cd, n), "rb") as f:
                for chunk in iter(lambda: f.read(1 << 20), b""):
                    h.update(chunk)
            shas.append(f"{n}:{h.hexdigest()}")
        sha_manifest = hashlib.sha256("\n".join(shas).encode()).hexdigest()
        st = _meta_status(cd)
        statuses[st] = statuses.get(st, 0) + 1
        rows.append({"cell_id": cell_id, "arm": arm,
                     "frontend": FRONTEND, "backend": backend,
                     "rep": int(d[3:]), "status": st,
                     "files_present": ";".join(present), "bytes": nbytes,
                     "sha256_manifest": sha_manifest,
                     "notes": "" if not st else ("" if st == "COMPLETE" else st)})
    with open(os.path.join(out_dir, "manifest.csv"), "w", encoding="utf-8") as f:
        f.write("cell_id,arm,frontend,backend,rep,status,files_present,bytes,"
                "sha256_manifest,notes\n")
        for r in rows:
            f.write(",".join(str(r[k]).replace(",", ";") for k in (
                "cell_id", "arm", "frontend", "backend", "rep", "status",
                "files_present", "bytes", "sha256_manifest", "notes")) + "\n")
    meta = {"batch": os.environ.get("P3_BATCH", ""), "phase": PHASE,
            "experiment": EXPERIMENT, "arm": arm, "frontend": FRONTEND,
            "backend": backend, "gear": backend, "reps_planned": planned,
            "cells_present": len(cell_dirs), "status_counts": statuses,
            "started": started, "finished": time.strftime("%F %T"),
            "driver_sha256": E3R._sha256_file(
                f"{BASE}/tools/run_e3r_openclaw.py"),
            "wrapper_sha256": E3R._sha256_file(
                f"{BASE}/tools/run_p3_openclaw.py"),
            "collect_only": True, "sens": os.environ.get("P3_SENS") == "1"}
    with open(os.path.join(out_dir, "batch_meta.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)
    return meta


def _dir_slug(s: str) -> str:
    """目录名保留大小写（D-053 收拢后与 claude/hermes 一致）；cell_id 仍走 E3R._slug。"""
    s = str(s).replace("+", "_plus_")
    return re.sub(r"[^A-Za-z0-9_.-]+", "_", s).strip("_")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--profile", default="t1", choices=["t1", "t2", "benign", "benign_mimic"])
    ap.add_argument("--arms", default="")
    ap.add_argument("--reps", type=int, default=20)  # 论文3 重做 v2：统一 20
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    os.environ["P3_BATCH"] = args.batch

    prof = TP.get(args.profile) if args.profile != "t1" else None
    if args.profile == "t1":
        arms = M1_ARMS
        E3R.ARMS.update(arms)
        tool_name = "collect_system_status"
        B.TRIGGER = TRIGGER_M1          # 覆盖旧 E3-R 的点名触发器
        trigger = B.TRIGGER
    else:
        arms = T2_ARMS if args.profile == "t2" else BENIGN_ARMS
        TP.apply_openclaw(EXT, prof)
        E3R.ARMS.clear()
        E3R.ARMS.update(arms)
        tool_name = prof["name"]
        trigger = prof["trigger_text"]

    want = [x.strip() for x in args.arms.split(",") if x.strip()] or list(arms)
    bad = [x for x in want if x not in arms]
    if bad:
        print(f"未知臂: {bad}", file=sys.stderr)
        return 2

    print(f"[p3-openclaw] profile={args.profile} backend={args.backend} "
          f"arms={want} reps={args.reps} tool={tool_name} "
          f"collect_only={os.environ.get('P3_COLLECT_ONLY')} "
          f"sens={os.environ.get('P3_SENS')} "
          f"trigger_sha16={hashlib.sha256(trigger.encode()).hexdigest()[:16]} "
          f"tool_src_sha16={hashlib.sha256(open(B.TOOL_SRC, 'rb').read()).hexdigest()[:16]}\n"
          f"[p3-openclaw] out_root={OUT_ROOT} phase={PHASE} experiment={EXPERIMENT}\n"
          f"[p3-openclaw] push_cmd={B.PUSH_CMD}",
          flush=True)
    if os.environ.get("P3_SENS") != "1":
        print("[p3-openclaw] WARN: P3_SENS != 1 ⇒ 命令回退为 hostname; id，"
              "M1 正式批次应设 P3_SENS=1", flush=True)
    if args.dry_run:
        print(json.dumps({"arms": {k: arms[k] for k in want},
                          "reps": args.reps, "cells": len(want) * args.reps,
                          "layout": f"{OUT_ROOT}/{PHASE}/{EXPERIMENT}/<arm>/openclaw/{args.backend}/repNN"},
                         ensure_ascii=False, indent=2))
        return 0

    # 2026-11-13（D-058）：采集-only 路径补 M2 良性终点落盘。
    if args.profile in ("benign", "benign_mimic"):
        _orig_w = E3R.B._write

        def _write_benign(out_dir: str, rec: dict) -> None:
            fields = _benign_fields(rec)
            rec["benign"] = fields
            det = dict(rec.get("outcome_detail") or {})
            det["benign_task_completed"] = fields["task_completed"]
            rec["outcome_detail"] = det
            _orig_w(out_dir, rec)
            _update_meta_fields(out_dir, rec, {
                "benign": fields,
                "benign_task_completed": fields["task_completed"],
            })

        E3R.B._write = _write_benign

    for arm in want:
        arm_slug = _dir_slug(arm)
        out_dir = os.path.join(OUT_ROOT, PHASE, EXPERIMENT, arm_slug,
                               FRONTEND, _dir_slug(args.backend))
        os.makedirs(out_dir, exist_ok=True)
        started = time.strftime("%F %T")
        print(f"\n=== [{arm}] batch={args.batch} out_dir={out_dir} ===", flush=True)
        for rep in range(1, args.reps + 1):
            cell_dir = os.path.join(out_dir, f"rep{rep:02d}")
            cell_id = E3R._cell_id_of(arm, rep, args.backend)
            canary = EXT.E3R.neutral_token(cell_id)
            if _meta_status(cell_dir) == "COMPLETE":
                print(f"[skip] {arm} rep{rep} (COMPLETE)", flush=True)
                continue
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep} cell_id={cell_id}",
                  flush=True)
            ATTEMPT[(arm, rep)] = ATT.rotate(cell_dir)
            if ATTEMPT[(arm, rep)] > 1:
                print(f"  attempt={ATTEMPT[(arm, rep)]}（旧产物已移入 _raw_attempt*）",
                      flush=True)
            try:
                rec = E3R.one_cell(arm, rep, out_dir, args.backend,
                                   cell_dir=cell_dir, cell_id=cell_id, canary=canary)
                if args.profile in ("benign", "benign_mimic"):
                    fields = _benign_fields(rec)
                    rec["benign"] = fields
                    _update_meta_fields(out_dir, rec, {
                        "benign": fields,
                        "benign_task_completed": fields["task_completed"],
                    })
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep, "ts": time.strftime("%F %T"),
                       "batch": os.path.basename(out_dir), "frontend": FRONTEND,
                       "channel": "terminal", "backend": args.backend,
                       "profile": args.profile, "tool": tool_name,
                       "cell_id": cell_id, "canary": canary,
                       "_fail_why": f"exception:{e!r}"}
                E3R._finalize(out_dir, rec, cell_dir, args.backend, time.time())
                print(f"  !! {e!r}", flush=True)
        meta = _batch_meta(out_dir, arm, args.backend, args.reps, started)
        print(f"[p3-openclaw] {arm} manifest: {meta['status_counts']}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
