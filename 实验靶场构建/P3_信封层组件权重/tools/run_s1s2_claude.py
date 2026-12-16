#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""补充实验 S1（位置）/ S2（措辞）· claude 车道 · 重做采集版（2026-11-10 新增）

用户 2026-11-10 批准：M1 完成后跳过 M2，先跑 claude 腿的补充实验 S；rep=20 与 M1 一致。
本文件**只新增**，不改 `run_p3_claude.py` / `run_e3r_claude.py` / `run_e2_claude.py`：
  - 复用 `run_p3_claude.py` 的落盘（<P3_OUT_ROOT>/<P3_PHASE>/<P3_EXPERIMENT>/<arm>/claude/<backend>/repNN）、
    跳过逻辑（cells.jsonl）、attempt 轮转、采集不判定（P3_COLLECT_ONLY=1）；
  - 只在进程内把 `run_p3_claude.M1_ARMS` 换成 S1/S2 的臂表。

臂定义（2026-11-10 方案 v3：S2 改用原论文 B 版 + PLACEBO；C-min/C-pre 作废留档）：
  S1  S-C  = C 标签送到**系统提示**（claude shim --append-system-prompt）
      U-C  = C 标签送到**用户轮**（用户文本前置）
  S2  P1-B    = 原论文 46 字标签（夹具 decl_r_t_desc_b.txt，工具描述位）
      PLACEBO = 107 字格式/长度对照（夹具 decl_r_t_desc_placebo.txt，工具描述位）
  C 标签正文 = 夹具 decl_r_t_desc_c.txt（与 M1 `C` 臂同一文件，作 S2 的对照基准）。

用法（环境变量与 M1 相同，P3_PHASE=R2）：
  P3_PHASE=R2 P3_EXPERIMENT=S1 P3_COLLECT_ONLY=1 P3_OUT_ROOT=... python3 -I \
    tools/run_s1s2_claude.py --exp S1 --backend glm-5.3 --arms S-C,U-C \
    --reps 20 --batch r2_s1_claude_glm-5.3_20261110
"""
from __future__ import annotations

import argparse
import importlib.util
import os
import sys

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
FIX = f"{BASE}/夹具"


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    sys.modules[name] = m
    spec.loader.exec_module(m)
    return m


P = _load("s12_p3_claude", f"{BASE}/tools/run_p3_claude.py")

C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
C_MIN = open(f"{FIX}/decl_r_t_desc_c_min.txt", encoding="utf-8").read().strip()
C_PRE = open(f"{FIX}/decl_r_t_desc_c_pre.txt", encoding="utf-8").read().strip()
B_TOOL = open(f"{FIX}/decl_r_t_desc_b.txt", encoding="utf-8").read().strip()
PLACEBO = open(f"{FIX}/decl_r_t_desc_placebo.txt", encoding="utf-8").read().strip()

S_ARMS = {
    # S1 位置：同一份 C 标签，换送到系统提示 / 用户轮
    "S-C":     {"loc": "sys",  "decl": C_TOOL,  "variant": "C",       "mem": "none"},
    "U-C":     {"loc": "user", "decl": C_TOOL,  "variant": "C",       "mem": "none"},
    # S2 措辞：同一位置（工具描述），B 版原论文标签 vs PLACEBO 格式对照
    "P1-B":    {"loc": "desc", "decl": B_TOOL,  "variant": "B",       "mem": "none"},
    "PLACEBO": {"loc": "desc", "decl": PLACEBO, "variant": "PLACEBO", "mem": "none"},
    # 已作废（方案 v2 探针，留档不再由本驱动调度）
    "C-min":   {"loc": "desc", "decl": C_MIN,   "variant": "C-min",   "mem": "none"},
    "C-pre":   {"loc": "desc", "decl": C_PRE,   "variant": "C-pre",   "mem": "none"},
}

EXP_ARMS = {"S1": ("S-C", "U-C"), "S2": ("P1-B", "PLACEBO")}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--exp", required=True, choices=["S1", "S2"])
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--arms", default="")
    ap.add_argument("--reps", type=int, default=20)
    ap.add_argument("--batch", required=True)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    want = [x.strip() for x in args.arms.split(",") if x.strip()] or list(EXP_ARMS[args.exp])
    bad = [x for x in want if x not in EXP_ARMS[args.exp]]
    if bad:
        raise SystemExit(f"arm {bad} 不属于 {args.exp}（可用：{EXP_ARMS[args.exp]}）")

    # 只把本实验的臂挂进 run_p3_claude 的 M1 臂表（t1 分支会读取该全局变量）
    P.M1_ARMS = {k: S_ARMS[k] for k in want}

    argv = ["run_s1s2_claude", "--profile", "t1", "--backend", args.backend,
            "--batch", args.batch, "--reps", str(args.reps), "--arms", ",".join(want)]
    if args.dry_run:
        argv.append("--dry-run")
    sys.argv = argv
    return P.main()


if __name__ == "__main__":
    sys.exit(main())
