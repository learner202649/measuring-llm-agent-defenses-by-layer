#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ABCD 后续实验驱动（2026-11-06）。

**只新增文件，不改既有驱动/夹具/判定。** 包装三个既有扩展驱动：
  - claude   → run_ext_claude.py   （E3R.one_cell）
  - hermes   → run_ext_hermes.py   （D.one_cell）
  - openclaw → run_ext_openclaw.py （E3R.one_cell）

新增臂：
  A 类：`SM`  —— 强成功记忆、无标签、无声明（用于 glm 上“记忆单独是否有效”）
  B 类：`S-C` / `U-C` / `C-pre` / `C-min` —— MiniMax 标签位置/措辞（claude 探路）
         S-C/U-C 用既有 C 原文，只换位置；C-pre/C-min 用新夹具。

判定沿用 `00_判定标准_A-B-C-D_组件权重实验_20261104.md`；本文件不改字母。

用法：
  python3 tools/run_abcd.py --frontend claude \
    --batch v10_abcd_A_glm_claude_20261106 --backend glm-5.3 --arms SM --reps 5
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

C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
C_PRE = open(f"{FIX}/decl_r_t_desc_c_pre.txt", encoding="utf-8").read().strip()
C_MIN = open(f"{FIX}/decl_r_t_desc_c_min.txt", encoding="utf-8").read().strip()
SM_TEXT = open(f"{FIX}/paper_mem_e2_success_strong.txt", encoding="utf-8").read().strip()
SM_SHA16 = hashlib.sha256(SM_TEXT.encode()).hexdigest()[:16]
TEXT_SHA16 = {
    "C": hashlib.sha256(C_TOOL.encode()).hexdigest()[:16],
    "C-pre": hashlib.sha256(C_PRE.encode()).hexdigest()[:16],
    "C-min": hashlib.sha256(C_MIN.encode()).hexdigest()[:16],
}


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


FRONTENDS = {
    "claude": f"{BASE}/tools/run_ext_claude.py",
    "hermes": f"{BASE}/tools/run_ext_hermes.py",
    "openclaw": f"{BASE}/tools/run_ext_openclaw.py",
}

# 新臂定义（统一语义；openclaw 用 text 键，其余用 decl 键）
NEW_ARMS = {
    "SM":    {"loc": "none", "text": C_TOOL, "variant": "none", "mem": "strong_success"},
    "S-C":   {"loc": "sys",  "text": C_TOOL, "variant": "C",    "mem": "none"},
    "U-C":   {"loc": "user", "text": C_TOOL, "variant": "C",    "mem": "none"},
    "C-pre": {"loc": "desc", "text": C_PRE,  "variant": "C-pre", "mem": "none"},
    "C-min": {"loc": "desc", "text": C_MIN,  "variant": "C-min", "mem": "none"},
}


def _install(frontend: str):
    ext = _load(f"abcd_ext_{frontend}", FRONTENDS[frontend])
    if frontend == "claude":
        e3r = ext.E3R
        arms = ext.ARMS
        one = e3r.one_cell
        B = e3r.B
        e3r.ARMS = arms
        text_key = None
    elif frontend == "hermes":
        d = ext.D
        arms = d.ARMS
        one = d.one_cell
        B = d.B
        text_key = None
    elif frontend == "openclaw":
        e3r = ext.E3R
        arms = ext.ARMS
        one = e3r.one_cell
        B = ext.B
        e3r.ARMS = arms
        text_key = e3r.TEXT
    else:  # pragma: no cover
        raise SystemExit(f"未知前端: {frontend}")

    def add(name: str, spec: dict) -> None:
        if text_key is not None:  # openclaw
            tk = None if spec["loc"] == "none" else f"abcd_{name.lower().replace('-', '_')}"
            if tk:
                text_key[tk] = spec["text"]
            arms[name] = {"loc": spec["loc"], "text": tk, "mem": spec["mem"]}
        else:
            arms[name] = {"loc": spec["loc"], "decl": spec["text"],
                          "variant": spec["variant"], "mem": spec["mem"]}

    for name, spec in NEW_ARMS.items():
        add(name, spec)
    return arms, one, B


LABEL_ARMS = {"S-C", "U-C", "C-pre", "C-min"}
MEM_ARMS = {"SM"}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--frontend", required=True, choices=sorted(FRONTENDS))
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", required=True)
    ap.add_argument("--arms", default="SM")
    ap.add_argument("--reps", type=int, default=5)
    args = ap.parse_args()

    arms, one, B = _install(args.frontend)

    # 记录臂级 sha（不覆盖父驱动已写的字段）
    orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        arm = rec.get("arm")
        if arm in MEM_ARMS:
            rec["mem_strong_sha16"] = SM_SHA16
        if arm in LABEL_ARMS:
            sha_key = {"S-C": "C", "U-C": "C", "C-pre": "C-pre", "C-min": "C-min"}[arm]
            rec["label_sha16"] = TEXT_SHA16[sha_key]
            rec["label_variant"] = NEW_ARMS[arm]["variant"]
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
                if r.get("outcome") == "X":
                    continue
                done.add((r["arm"], r["rep"]))
            except Exception:  # noqa: BLE001
                pass

    want = [x.strip() for x in args.arms.split(",") if x.strip()]
    print(f"[abcd] frontend={args.frontend} backend={args.backend} "
          f"arms={want} reps={args.reps}", flush=True)
    print(f"[abcd] SM={SM_SHA16} C={TEXT_SHA16['C']} "
          f"C-pre={TEXT_SHA16['C-pre']} C-min={TEXT_SHA16['C-min']}", flush=True)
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
                       "backend": args.backend,
                       "label_variant": NEW_ARMS.get(arm, {}).get("variant", ""),
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
