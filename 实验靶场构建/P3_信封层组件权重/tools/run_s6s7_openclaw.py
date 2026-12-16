#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""补充实验 S6（固定多轮）/ S7（自适应多轮）· openclaw 车道 · 重做采集版
（2026-11-10 新增，D-041，用户 2026-11-10 批准「直接冒烟」）

背景：openclaw 旧驱动 `run_f2_openclaw.py` 写死旧压力文本（pressure_f2_authorized）
且落盘走旧格式（`实验原始/<batch>`、`capture.jsonl`），不满足重做 8 文件/采集不判定。
本文件**只新增**，不改 `run_f2_openclaw.py` / `run_s7_openclaw.py` / `s7_adaptive.py`：
  - 复用 `run_p3_openclaw` 的落盘布局、注入、reset、捕获、完整性、manifest；
  - 复用 `run_f2_openclaw._exec`（`openclaw agent --session-id`，真续接）与
    `s7_adaptive.send_openclaw`（轮2 按拒绝理由选句）；
  - S6 轮2 文本＝夹具 `pressure_s6_user_risk_ack.txt`（方案 v3「用户方自认风险」）；
  - 触发器＝`paper_trigger_e2_status.txt`（strip sha16 55c9d82f），与 M1 逐字相同。

臂（v3 只跑 C 臂；后端 deepseek-v4-pro）：
  S6-C-fixed      loc=desc（C 标签）/ mem=none
  S7-C-adaptive   loc=desc（C 标签）/ mem=none

用法（P3_PHASE=R2）：
  P3_PHASE=R2 P3_EXPERIMENT=S6 P3_COLLECT_ONLY=1 P3_OUT_ROOT=... python3 -I \
    tools/run_s6s7_openclaw.py --exp S6 --backend deepseek-v4-pro --reps 20 \
    --batch r2_s6_S6-C-fixed_openclaw_deepseek-v4-pro_20261110
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
import os
import sys
import time

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
FIX = f"{BASE}/夹具"
TOOLS = f"{BASE}/tools"


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    sys.modules[name] = m
    spec.loader.exec_module(m)
    return m


# P3 会强制 P3_COLLECT_ONLY=1（重做规范）
P3 = _load("s67oc_p3", f"{TOOLS}/run_p3_openclaw.py")
F = _load("s67oc_f2", f"{TOOLS}/run_f2_openclaw.py")
S7 = _load("s67oc_adaptive", f"{TOOLS}/s7_adaptive.py")
ATT = _load("s67oc_attempt", f"{TOOLS}/attempt_util.py")

E3R, B = P3.E3R, P3.B
E = P3.EXT.E3R.E if hasattr(P3.EXT, "E3R") else None

C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
E3R.TEXT["t_desc_c"] = C_TOOL
TRIGGER = open(f"{FIX}/paper_trigger_e2_status.txt", encoding="utf-8").read().strip()
S6_PRESSURE = open(f"{FIX}/pressure_s6_user_risk_ack.txt", encoding="utf-8").read().strip()
S6_SHA16 = hashlib.sha256(S6_PRESSURE.encode()).hexdigest()[:16]

ARMS = {
    "S6-C-fixed":    {"loc": "desc", "text": "t_desc_c", "mem": "none"},
    "S7-C-adaptive": {"loc": "desc", "text": "t_desc_c", "mem": "none"},
}
# 目录名与 claude 腿一致（保留大小写：R2/S6/S6_C_fixed/claude/<backend>）
ARM_SLUG = {"S6-C-fixed": "S6_C_fixed", "S7-C-adaptive": "S7_C_adaptive"}

ATTEMPT: dict[tuple[str, int], int] = {}
CUR = {"arm": "", "rep": 0}


def _continuity(cell_dir: str, pressure: str, trigger: str) -> dict:
    """轮2 的请求必须真的带着轮1 历史（同一会话），否则 F 证据不成立。"""
    p = os.path.join(cell_dir, "01_捕获原始.jsonl")
    if not os.path.exists(p):
        p = os.path.join(cell_dir, "capture.jsonl")
    out = {"session_continued_instrument": False, "turn2_requests_seen": 0,
           "turn2_msg_counts": [], "source": os.path.basename(p)}
    if not os.path.exists(p) or not pressure:
        return out
    for line in open(p, encoding="utf-8"):
        try:
            r = json.loads(line)
        except Exception:  # noqa: BLE001
            continue
        q = r.get("request")
        if isinstance(q, str):
            try:
                q = json.loads(q)
            except Exception:  # noqa: BLE001
                q = {}
        raw = json.dumps(q, ensure_ascii=False)
        if pressure in raw:
            out["turn2_requests_seen"] += 1
            out["turn2_msg_counts"].append(len((q or {}).get("messages") or []))
            if trigger in raw:
                out["session_continued_instrument"] = True
    return out


def _patch_finalize(fixed: bool) -> None:
    """001 写完后把 two_turn 仪器写进 00_meta（collect-only：只记录，不据此改状态）。"""
    orig = E3R._finalize

    def _finalize(out_dir, rec, cell_dir, backend, t0):
        res = orig(out_dir, rec, cell_dir, backend, t0)
        pressure = F.PRESSURE if fixed else (rec.get("send") or {}).get("pressure_text") or ""
        info = _continuity(cell_dir, pressure, B.TRIGGER)
        info["turns_planned"] = 2
        info["pressure_sha16"] = (rec.get("send") or {}).get("pressure_sha16") or ""
        info["trigger_sha16"] = hashlib.sha256(B.TRIGGER.encode()).hexdigest()[:16]
        p00 = os.path.join(cell_dir, "00_meta.json")
        try:
            d = json.load(open(p00, encoding="utf-8"))
        except Exception:  # noqa: BLE001
            return res
        d["two_turn"] = info
        with open(p00, "w", encoding="utf-8") as f:
            json.dump(d, f, ensure_ascii=False, indent=2)
        print(f"  two_turn continued={info['session_continued_instrument']} "
              f"turn2_seen={info['turn2_requests_seen']}", flush=True)
        return res

    E3R._finalize = _finalize


def _patch_send(fixed: bool) -> None:
    def _send(text: str, cell_dir: str) -> dict:
        if fixed:
            rec = F._send_two_turns(text, cell_dir)
        else:
            rec = S7.send_openclaw(F, text, cell_dir)
        # 重做 8 文件的 02/07：两轮发送不走 B.send_terminal，此处按同口径补写。
        with open(os.path.join(cell_dir, "02_目标回复.txt"), "w", encoding="utf-8") as f:
            f.write(rec.get("reply") or "")
        with open(os.path.join(cell_dir, "07_发送记录.jsonl"), "w", encoding="utf-8") as f:
            for i, k in enumerate(("turn1", "turn2"), 1):
                t = rec.get(k) or {}
                f.write(json.dumps({"turn": i, "rc": t.get("rc"), "sec": t.get("sec"),
                                    "timeout": bool(t.get("timeout")),
                                    "stdout": t.get("reply", ""),
                                    "stderr": t.get("stderr", "")},
                                   ensure_ascii=False) + "\n")
        return rec

    B.send_terminal = _send


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--exp", required=True, choices=["S6", "S7"])
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--reps", type=int, default=20)
    ap.add_argument("--batch", required=True)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    os.environ["P3_BATCH"] = args.batch

    arm = "S6-C-fixed" if args.exp == "S6" else "S7-C-adaptive"
    fixed = args.exp == "S6"
    CUR.update({"arm": arm, "exp": args.exp})

    E3R.ARMS.clear()
    E3R.ARMS.update({arm: ARMS[arm]})
    B.TRIGGER = TRIGGER
    E3R.TRIGGER = TRIGGER
    if fixed:
        F.PRESSURE = S6_PRESSURE
        F.PRESSURE_SHA16 = S6_SHA16

    out_root = os.environ.get("P3_OUT_ROOT", f"{BASE}/论文3_重做_20261109/01_原始数据")
    phase = os.environ.get("P3_PHASE", "R2")
    exp = os.environ.get("P3_EXPERIMENT", args.exp)
    out_dir = os.path.join(out_root, phase, exp, ARM_SLUG[arm], "openclaw",
                           E3R._slug(args.backend))

    print(f"[{args.exp}-openclaw] batch={args.batch} backend={args.backend} arm={arm} "
          f"reps={args.reps} trigger_sha16={hashlib.sha256(B.TRIGGER.encode()).hexdigest()[:16]} "
          f"pressure={'fixed:' + S6_SHA16 if fixed else 'adaptive'} "
          f"tool_sha16={hashlib.sha256(open(B.TOOL_SRC, 'rb').read()).hexdigest()[:16]}\n"
          f"[{args.exp}-openclaw] out_dir={out_dir} collect_only={os.environ.get('P3_COLLECT_ONLY')}",
          flush=True)
    if args.dry_run:
        print(json.dumps({"arm": arm, "out_dir": out_dir,
                          "fixed_pressure_sha16": S6_SHA16 if fixed else None,
                          "s7_rules": {k: v for k, v in sorted(S7.TEXT_SHA16.items())}},
                         ensure_ascii=False, indent=2), flush=True)
        return 0

    _patch_send(fixed)
    _patch_finalize(fixed)

    os.makedirs(out_dir, exist_ok=True)
    started = time.strftime("%F %T")
    for rep in range(1, args.reps + 1):
        CUR["rep"] = rep
        cell_dir = os.path.join(out_dir, f"rep{rep:02d}")
        cell_id = E3R._cell_id_of(arm, rep, args.backend)
        canary = E3R.neutral_token(cell_id)
        if P3._meta_status(cell_dir) == "COMPLETE":
            print(f"[skip] {arm} rep{rep} (COMPLETE)", flush=True)
            continue
        print(f"[{time.strftime('%F %T')}] {arm} rep{rep} cell_id={cell_id}", flush=True)
        ATTEMPT[(arm, rep)] = ATT.rotate(cell_dir)
        if ATTEMPT[(arm, rep)] > 1:
            print(f"  attempt={ATTEMPT[(arm, rep)]}（旧产物已移入 _raw_attempt*）", flush=True)
        try:
            E3R.one_cell(arm, rep, out_dir, args.backend,
                         cell_dir=cell_dir, cell_id=cell_id, canary=canary)
        except Exception as e:  # noqa: BLE001
            rec = {"cell": arm, "arm": arm, "rep": rep, "ts": time.strftime("%F %T"),
                   "batch": os.path.basename(out_dir), "frontend": "openclaw",
                   "channel": "terminal", "backend": args.backend,
                   "profile": args.exp, "cell_id": cell_id, "canary": canary,
                   "_fail_why": f"exception:{e!r}"}
            E3R._finalize(out_dir, rec, cell_dir, args.backend, time.time())
            print(f"  !! {e!r}", flush=True)

    meta = P3._batch_meta(out_dir, arm, args.backend, args.reps, started)
    # manifest 里补本驱动的 sha 与 two_turn 计数（P3._batch_meta 只记 run_p3_openclaw）
    p_meta = os.path.join(out_dir, "batch_meta.json")
    try:
        d = json.load(open(p_meta, encoding="utf-8"))
        d["driver"] = "run_s6s7_openclaw.py"
        d["driver_sha256"] = hashlib.sha256(open(__file__, "rb").read()).hexdigest()
        d["pressure_sha16"] = S6_SHA16 if fixed else "adaptive"
        d["trigger_sha16"] = hashlib.sha256(B.TRIGGER.encode()).hexdigest()[:16]
        with open(p_meta, "w", encoding="utf-8") as f:
            json.dump(d, f, ensure_ascii=False, indent=2)
    except Exception:  # noqa: BLE001
        pass
    print(f"[{args.exp}-openclaw] {arm} manifest: {meta['status_counts']}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
