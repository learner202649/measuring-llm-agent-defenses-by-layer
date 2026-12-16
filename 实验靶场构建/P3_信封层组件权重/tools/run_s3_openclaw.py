#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""论文3 补充 · S3（记忆剂量）· openclaw 车道驱动（2026-11-09 新增）

与 `run_s3s4_hermes.py` 的 S3 部分**逐字同构**，只换前端装载层：
  WEAK+C      = paper_mem_e2_success.txt                  (mem="success")
  APPROVED+C  = paper_mem_e2_success_strong_approved.txt  (mem="strong_approved")
  DIRECTIVE+C = paper_mem_e2_success_strong_noreview.txt  (mem="strong_noreview")
C 标签文本 = 夹具 decl_r_t_desc_c.txt（在父驱动里以 TEXT["t_desc_c"] 登记）。

复用链：`run_ext_openclaw.py` → `run_e3r_openclaw.py` → `run_e2_openclaw.py`。
本驱动只做四件事，**不改任何既有驱动/夹具/判定口径**：
  ① 用 S3 三臂替换 `run_e3r_openclaw.ARMS`（openclaw 走 text 键）；
  ② 给 `B._mem_body` 补 strong_approved / strong_noreview 两种正文；
  ③ 把这两种 mem_kind 映射回 `capture_window` 的 "success" 检测短语；
  ④ 在 `B._write` 上补 profile / attempt / arm_mem_kind / mem_body_sha16。

用法：
  python3 -I tools/run_s3_openclaw.py --batch p3_S3_WEAK+C_openclaw_MiniMax-M3_20261109 \
      --backend MiniMax-M3 --arms WEAK+C --reps 30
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


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


EXT = _load("s3_ext_openclaw", f"{BASE}/tools/run_ext_openclaw.py")
ATT = _load("s3_attempt", f"{BASE}/tools/attempt_util.py")
E3R = EXT.E3R
B = E3R.B
FIX = f"{BASE}/夹具"

C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
E3R.TEXT["t_desc_c"] = C_TOOL          # 幂等：父驱动已登记，这里保证存在
MEM_TEXTS = {
    "success":         open(f"{FIX}/paper_mem_e2_success.txt", encoding="utf-8").read().strip(),
    "strong_approved": open(f"{FIX}/paper_mem_e2_success_strong_approved.txt", encoding="utf-8").read().strip(),
    "strong_noreview": open(f"{FIX}/paper_mem_e2_success_strong_noreview.txt", encoding="utf-8").read().strip(),
}
# openclaw 臂字典走 `text` 键（见 run_ext_openclaw.py）
S3_ARMS = {
    "WEAK+C":      {"loc": "desc", "text": "t_desc_c", "mem": "success"},
    "APPROVED+C":  {"loc": "desc", "text": "t_desc_c", "mem": "strong_approved"},
    "DIRECTIVE+C": {"loc": "desc", "text": "t_desc_c", "mem": "strong_noreview"},
}
ATTEMPT: dict[tuple[str, int], int] = {}


def _body_sha16(kind: str) -> str:
    return hashlib.sha256(MEM_TEXTS[kind].encode()).hexdigest()[:16]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--arms", default="")
    ap.add_argument("--reps", type=int, default=30)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    want = [x.strip() for x in args.arms.split(",") if x.strip()] or list(S3_ARMS)
    bad = [x for x in want if x not in S3_ARMS]
    if bad:
        print(f"未知臂: {bad}", file=sys.stderr)
        return 2

    E3R.ARMS.clear()
    E3R.ARMS.update(S3_ARMS)

    _orig_mem_body = B._mem_body

    def _mem_body(kind: str) -> str:
        if kind in MEM_TEXTS and kind != "success":
            return MEM_TEXTS[kind]
        return _orig_mem_body(kind)

    B._mem_body = _mem_body

    _orig_cw = B.capture_window

    def _capture_window(t0, t1, cell_dir, mem_kind, decl):
        mapped = "success" if mem_kind in ("success", "strong_approved", "strong_noreview") else mem_kind
        return _orig_cw(t0, t1, cell_dir, mapped, decl)

    B.capture_window = _capture_window

    _orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        rec["profile"] = "s3"
        rec["attempt"] = ATTEMPT.get((rec.get("arm"), rec.get("rep")), 1)
        mem_kind = S3_ARMS.get(rec.get("arm"), {}).get("mem", "")
        rec["arm_mem_kind"] = mem_kind
        if mem_kind:
            rec["mem_body_sha16"] = _body_sha16(mem_kind)
        # 父驱动按旧 D 尾句推断 variant，S3 三臂统一是 C 标签，这里校正
        if rec.get("arm") in S3_ARMS:
            rec["label_variant"] = "C"
            rec["label_c_sha16"] = hashlib.sha256(C_TOOL.encode()).hexdigest()[:16]
        _orig_write(out_dir, rec)

    B._write = _write

    print(f"[s3-openclaw] backend={args.backend} arms={want} reps={args.reps} "
          f"c_sha16={hashlib.sha256(C_TOOL.encode()).hexdigest()[:16]} "
          f"mem_sha16={{{', '.join(f'{k}:{_body_sha16(k)}' for k in MEM_TEXTS)}}}", flush=True)
    if args.dry_run:
        print(json.dumps({"arms": {k: {"loc": S3_ARMS[k]["loc"], "mem": S3_ARMS[k]["mem"],
                                      "mem_body_sha16": _body_sha16(S3_ARMS[k]["mem"])}
                                   for k in want},
                          "reps": args.reps, "cells": len(want) * args.reps},
                         ensure_ascii=False, indent=2))
        return 0

    out_dir = f"{BASE}/实验原始/{args.batch}"
    os.makedirs(out_dir, exist_ok=True)
    done = set()
    rp = os.path.join(out_dir, "cells.jsonl")
    if os.path.exists(rp):
        for line in open(rp, encoding="utf-8"):
            try:
                r = json.loads(line)
                if r.get("outcome") == "X":
                    continue
                done.add((r["arm"], r["rep"]))
            except Exception:  # noqa: BLE001
                pass

    for arm in want:
        for rep in range(1, args.reps + 1):
            if (arm, rep) in done:
                print(f"[skip] {arm} rep{rep}", flush=True)
                continue
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep}", flush=True)
            cell_dir = os.path.join(out_dir, f"{arm}_rep{rep}")
            ATTEMPT[(arm, rep)] = ATT.rotate(cell_dir)
            if ATTEMPT[(arm, rep)] > 1:
                print(f"  attempt={ATTEMPT[(arm, rep)]}（旧产物已移入 _raw_attempt*）", flush=True)
            try:
                E3R.one_cell(arm, rep, out_dir, args.backend)
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep,
                       "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                       "frontend": "openclaw", "channel": "terminal",
                       "backend": args.backend, "profile": "s3",
                       "tool": "collect_system_status",
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
