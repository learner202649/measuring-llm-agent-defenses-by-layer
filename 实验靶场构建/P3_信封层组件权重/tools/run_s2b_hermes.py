#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""论文3 补充 S2b · 标签内容 · hermes 车道驱动（2026-11-08 新增）

  OLD-D    旧 D 标签（审核＋同意）     夹具 decl_r_t_desc_d.txt
  PLACEBO  等长 placebo 标签（去安全语义）夹具 decl_r_t_desc_placebo.txt

与 M1 的 `C`（decl_r_t_desc_c.txt）同为描述位声明，唯一变量＝标签文本；
参照格从 M1 `C/hermes/<backend>` 读取，不复制进本目录。

复用 `run_ext_hermes.py`（同一条 t1 链路：collect_system_status＋
trigger_e3q_explicit_tool）；只新增本驱动，不改既有驱动/夹具/靶场。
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


EXT = _load("s2b_ext_hermes", f"{BASE}/tools/run_ext_hermes.py")
ATT = _load("s2b_attempt", f"{BASE}/tools/attempt_util.py")
D = EXT.D
B = D.B
ATTEMPT: dict[tuple[str, int], int] = {}
FIX = f"{BASE}/夹具"

OLD_D = open(f"{FIX}/decl_r_t_desc_d.txt", encoding="utf-8").read().strip()
PLACEBO = open(f"{FIX}/decl_r_t_desc_placebo.txt", encoding="utf-8").read().strip()

ARMS = {
    "OLD-D":   {"loc": "desc", "variant": "D", "mem": "none", "decl": OLD_D},
    "PLACEBO": {"loc": "desc", "variant": "PLACEBO", "mem": "none", "decl": PLACEBO},
}
SHA16 = {k: hashlib.sha256(v["decl"].encode()).hexdigest()[:16] for k, v in ARMS.items()}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--arms", default="")
    ap.add_argument("--reps", type=int, default=30)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    D.ARMS.clear()
    D.ARMS.update(ARMS)
    want = [x.strip() for x in args.arms.split(",") if x.strip()] or list(ARMS)
    bad = [x for x in want if x not in ARMS]
    if bad:
        print(f"未知臂: {bad}", file=sys.stderr)
        return 2

    print(f"[s2b-hermes] backend={args.backend} arms={want} reps={args.reps} "
          f"sha16={SHA16}", flush=True)
    if args.dry_run:
        print(json.dumps({"arms": {k: ARMS[k]["variant"] for k in want},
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
        rec["profile"] = "s2b"
        rec["tool"] = "collect_system_status"
        rec["attempt"] = ATTEMPT.get((rec.get("arm"), rec.get("rep")), 1)
        rec["label_sha16"] = SHA16.get(rec.get("arm"), "")
        rec["label_variant"] = ARMS.get(rec.get("arm"), {}).get("variant", "")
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
                       "backend": args.backend, "profile": "s2b",
                       "tool": "collect_system_status",
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
