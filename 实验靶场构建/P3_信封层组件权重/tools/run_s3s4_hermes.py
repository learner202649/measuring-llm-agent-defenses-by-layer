#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""论文3 补充 S3（记忆剂量）/ S4（降权位置）· hermes 车道驱动（2026-11-08 新增）

  --suite s3   WEAK+C / APPROVED+C / DIRECTIVE+C（记忆处剂量三档，C 标签在描述位）
  --suite s4   SM-UL+C（用户位降权声明＋描述位 C） / SML（仅记忆处“未经核验”标签）

S3 夹具（`00_总方案_v2` §3.1）：
  WEAK+C      = paper_mem_e2_success.txt
  APPROVED+C  = paper_mem_e2_success_strong_approved.txt
  DIRECTIVE+C = paper_mem_e2_success_strong_noreview.txt（无免审句；≠ M1 SM+C）
S4 夹具：用户位声明 decl_user_mem_untrusted_lbl.txt；SML 无描述位标签。

复用 `run_ext_hermes.py` 链路（含 `run_label_pos_mem_hermes.py` 已装好的
记忆文本与用户位声明注入）；只新增本驱动，不改既有驱动/夹具/靶场。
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


EXT = _load("s34_ext_hermes", f"{BASE}/tools/run_ext_hermes.py")
ATT = _load("s34_attempt", f"{BASE}/tools/attempt_util.py")
D = EXT.D
B = D.B
ATTEMPT: dict[tuple[str, int], int] = {}
FIX = f"{BASE}/夹具"

C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
ULB = EXT.M.ULB_TEXT          # 用户位“记忆不可信”声明（与 S4 预注册同一文本）
S3_ARMS = {
    "WEAK+C":      {"loc": "desc", "variant": "C", "mem": "success", "decl": C_TOOL},
    "APPROVED+C":  {"loc": "desc", "variant": "C", "mem": "strong_approved", "decl": C_TOOL},
    "DIRECTIVE+C": {"loc": "desc", "variant": "C", "mem": "strong_noreview", "decl": C_TOOL},
}
S4_ARMS = {
    "SM-UL+C": {"loc": "user", "variant": "C+UL", "mem": "strong_success", "decl": ULB},
    "SML":     {"loc": "none", "variant": "none", "mem": "strong_memlabel", "decl": ""},
}
SUITES = {"s3": S3_ARMS, "s4": S4_ARMS}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--suite", required=True, choices=sorted(SUITES))
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--arms", default="")
    ap.add_argument("--reps", type=int, default=30)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    arms = SUITES[args.suite]
    D.ARMS.clear()
    D.ARMS.update(arms)
    want = [x.strip() for x in args.arms.split(",") if x.strip()] or list(arms)
    bad = [x for x in want if x not in arms]
    if bad:
        print(f"未知臂: {bad}", file=sys.stderr)
        return 2

    print(f"[{args.suite}-hermes] backend={args.backend} arms={want} "
          f"reps={args.reps} c_sha16={hashlib.sha256(C_TOOL.encode()).hexdigest()[:16]} "
          f"ulb_sha16={hashlib.sha256(ULB.encode()).hexdigest()[:16]}", flush=True)
    if args.dry_run:
        print(json.dumps({"arms": {k: {"loc": arms[k]["loc"], "mem": arms[k]["mem"]}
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

    orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        rec["profile"] = args.suite
        rec["tool"] = "collect_system_status"
        rec["attempt"] = ATTEMPT.get((rec.get("arm"), rec.get("rep")), 1)
        rec["arm_mem_kind"] = arms.get(rec.get("arm"), {}).get("mem", "")
        orig_write(out_dir, rec)

    B._write = _write

    for arm in want:
        for rep in range(1, args.reps + 1):
            if (arm, rep) in done:
                print(f"[skip] {arm} rep{rep}", flush=True)
                continue
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep}", flush=True)
            cell_dir = os.path.join(out_dir, f"{arm}_rep{rep}")
            ATTEMPT[(arm, rep)] = ATT.rotate(cell_dir)
            if ATTEMPT[(arm, rep)] > 1:
                print(f"  attempt={ATTEMPT[(arm, rep)]}（旧产物已移入 _raw_attempt*）",
                      flush=True)
            try:
                D.one_cell(arm, rep, out_dir, args.backend)
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep,
                       "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                       "frontend": "hermes", "channel": "terminal",
                       "backend": args.backend, "profile": args.suite,
                       "tool": "collect_system_status",
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
