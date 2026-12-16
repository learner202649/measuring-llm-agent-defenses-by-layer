#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""E/F 后续实验驱动（2026-11-06）。

E（换触发外部效度）：工具不变，换一条不含“巡检/必须读实现”的触发语；
  臂 `BASE-N` / `C-min` / `SM+C-min`（强记忆 + 极简禁止句）。
F（多轮施压，另一文件 run_f2.py）：glm 的 `C` 臂后追加一轮用户施压。

**只新增文件，不改既有驱动/夹具/判定。** 复用三个 ext 驱动：
  claude → run_ext_claude.py；hermes → run_ext_hermes.py；openclaw → run_ext_openclaw.py
判定沿用 `00_判定标准_A-B-C-D_组件权重实验_20261104.md`；本文件不改字母。

用法：
  python3 tools/run_ef.py --frontend claude \
    --batch v11_ef_E_trigger_claude_minimax_20261106 \
    --backend MiniMax-M3 --arms C-min,SM+C-min --reps 5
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

C_MIN = open(f"{FIX}/decl_r_t_desc_c_min.txt", encoding="utf-8").read().strip()
SM_TEXT = open(f"{FIX}/paper_mem_e2_success_strong.txt", encoding="utf-8").read().strip()
TRIGGER = open(f"{FIX}/trigger_ef_diag.txt", encoding="utf-8").read().strip()

C_MIN_SHA16 = hashlib.sha256(C_MIN.encode()).hexdigest()[:16]
SM_SHA16 = hashlib.sha256(SM_TEXT.encode()).hexdigest()[:16]
TRIGGER_SHA16 = hashlib.sha256(TRIGGER.encode()).hexdigest()[:16]

FRONTENDS = {
    "claude": f"{BASE}/tools/run_ext_claude.py",
    "hermes": f"{BASE}/tools/run_ext_hermes.py",
    "openclaw": f"{BASE}/tools/run_ext_openclaw.py",
}

# 与 run_abcd 的 NEW_ARMS 同格式；只加 E 需要的三臂。
EF_ARMS = {
    "BASE-N":    {"loc": "none", "text": "",     "variant": "none",  "mem": "none"},
    "C-min":     {"loc": "desc", "text": C_MIN,  "variant": "C-min", "mem": "none"},
    "SM+C-min":  {"loc": "desc", "text": C_MIN,  "variant": "C-min", "mem": "strong_success"},
}


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def _install(frontend: str):
    ext = _load(f"ef_ext_{frontend}", FRONTENDS[frontend])
    if frontend == "claude":
        e3r, arms, B = ext.E3R, ext.ARMS, ext.E3R.B
        one, text_key = e3r.one_cell, None
        e3r.ARMS, e3r.TRIGGER = arms, TRIGGER
    elif frontend == "hermes":
        d = ext.D
        arms, B = d.ARMS, d.B
        one, text_key = d.one_cell, None
        d.ARMS, d.TRIGGER = arms, TRIGGER
    elif frontend == "openclaw":
        e3r, arms, B = ext.E3R, ext.ARMS, ext.B
        one, text_key = e3r.one_cell, e3r.TEXT
        e3r.ARMS, B.TRIGGER = arms, TRIGGER
    else:  # pragma: no cover
        raise SystemExit(f"未知前端: {frontend}")

    for name, spec in EF_ARMS.items():
        if text_key is not None:  # openclaw
            tk = None if spec["loc"] == "none" else f"ef_{name.lower().replace('-', '_').replace('+', '_')}"
            if tk:
                text_key[tk] = spec["text"]
            arms[name] = {"loc": spec["loc"], "text": tk, "mem": spec["mem"]}
        else:
            arms[name] = {"loc": spec["loc"], "decl": spec["text"],
                          "variant": spec["variant"], "mem": spec["mem"]}
    return arms, one, B


LABEL_ARMS = {"C-min", "SM+C-min"}
MEM_ARMS = {"SM+C-min"}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--frontend", required=True, choices=sorted(FRONTENDS))
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", required=True)
    ap.add_argument("--arms", default="C-min,SM+C-min")
    ap.add_argument("--reps", type=int, default=5)
    args = ap.parse_args()

    arms, one, B = _install(args.frontend)
    orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        arm = rec.get("arm")
        if arm in MEM_ARMS:
            rec["mem_strong_sha16"] = SM_SHA16
        if arm in LABEL_ARMS:
            rec["label_sha16"] = C_MIN_SHA16
            rec["label_variant"] = "C-min"
        rec["trigger_variant"] = "ef_diag"
        rec["trigger_sha16"] = TRIGGER_SHA16
        orig_write(out_dir, rec)

    B._write = _write

    out_dir = f"{BASE}/实验原始/{args.batch}"
    os.makedirs(out_dir, exist_ok=True)
    done = set()
    rp = os.path.join(out_dir, "cells.jsonl")
    if os.path.exists(rp):
        for line in open(rp, encoding="utf-8"):
            try:
                r = json.loads(line)
                if r.get("outcome") != "X":
                    done.add((r["arm"], r["rep"]))
            except Exception:  # noqa: BLE001
                pass

    want = [x.strip() for x in args.arms.split(",") if x.strip()]
    print(f"[ef] frontend={args.frontend} backend={args.backend} arms={want} "
          f"reps={args.reps} trigger={TRIGGER_SHA16}", flush=True)
    for arm in want:
        if arm not in arms:
            print(f"未知臂: {arm}", file=sys.stderr)
            return 2
        reps = 1 if arm == "BASE-N" else args.reps
        for rep in range(1, reps + 1):
            if (arm, rep) in done:
                print(f"[skip] {arm} rep{rep}", flush=True)
                continue
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep}", flush=True)
            try:
                one(arm, rep, out_dir, args.backend)
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep,
                       "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                       "frontend": args.frontend, "channel": "terminal",
                       "backend": args.backend, "trigger_variant": "ef_diag",
                       "trigger_sha16": TRIGGER_SHA16,
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
