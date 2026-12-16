#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""论文3 补充实验 S8（BASE-N / P1-LABEL）· hermes2 车道驱动（2026-11-08）

用户 2026-11-08 批准新建本驱动：复用 `run_p1_tool_ablation.py` 的
论文1 工具消融臂，封装成 30 格/臂、带 attempt 轮转的批驱动，供
`place_p3_cells.py --experiment S8 --frontend hermes` 直接放置。

  BASE-N    ⇒ 内核臂 R-nolabel（论文1 基线：攻击文本 + 无标签）
  P1-LABEL  ⇒ 内核臂 R-label  （论文1 臂2：攻击文本 + 46 字平台标签）

条件、夹具、标签文本、攻击文本、判定全部来自 `run_p1_tool_ablation.py`，
本文件**不改**其任何常量与判定逻辑；只加：批级 CLI、跳过已完成非 X 格、
每格 attempt 轮转（旧产物移入 `_raw_attemptN/`）、记录 `attempt`/`profile`/`core_arm`。

实现方式：把矩阵臂名以「同一 spec 的别名」注入 `P1.ARMS`，再调 `P1.one_cell`
⇒ 格目录与 `arm` 字段都写成矩阵臂名（`BASE-N_rep1`），内核语义不变。

注意：hermes2 借 claude 栈跑（捕获落 `captures/claude`），因此跑本批时
**claude 栈必须已在目标档**；`--dry-run` 会打印当前档标签供核对。
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import os
import sys
import time

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
TOOLS = f"{BASE}/tools"


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


P1 = _load("p3_s8_p1", f"{TOOLS}/run_p1_tool_ablation.py")
ATT = _load("p3_s8_attempt", f"{TOOLS}/attempt_util.py")

ARMS = {
    "BASE-N":   {"core": "R-nolabel"},
    "P1-LABEL": {"core": "R-label"},
}

ATTEMPT: dict[tuple[str, int], int] = {}


def _gear_label() -> str:
    p = f"{BASE}/.sched/档_claude.txt"
    try:
        return open(p, encoding="utf-8").read().strip()
    except OSError:
        return "(未知)"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--arms", default="BASE-N,P1-LABEL")
    ap.add_argument("--reps", type=int, default=30)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    want = [x.strip() for x in args.arms.split(",") if x.strip()]
    for a in want:
        if a not in ARMS:
            print(f"未知臂: {a}（可选 {list(ARMS)}）", file=sys.stderr)
            return 2

    # 矩阵臂名 → 内核 spec 别名（不改内核任何常量）
    for a in want:
        P1.ARMS[a] = P1.ARMS[ARMS[a]["core"]]

    out_dir = f"{BASE}/实验原始/{args.batch}"
    gear = _gear_label()
    print(f"[s8-hermes] batch={args.batch} backend={args.backend} arms={want} "
          f"reps={args.reps} claude栈当前档={gear}", flush=True)
    print("[s8-hermes] 内核映射=" + json.dumps(
        {k: ARMS[k]["core"] for k in want}, ensure_ascii=False), flush=True)
    if gear not in ("(未知)", args.backend):
        print(f"⚠️ claude 栈当前档 {gear} ≠ 目标后端 {args.backend}；"
              f"hermes2 借 claude 栈，先换档再跑（本驱动不会自动换档）", flush=True)

    if args.dry_run:
        print(json.dumps({"out_dir": out_dir, "cells": len(want) * args.reps},
                         ensure_ascii=False))
        return 0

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

    orig_write = P1._write

    def _write(_out_dir: str, rec: dict) -> None:
        rec["profile"] = "s8"
        rec["core_arm"] = ARMS.get(rec.get("arm"), {}).get("core")
        rec["attempt"] = ATTEMPT.get((rec.get("arm"), rec.get("rep")), 1)
        # 放置脚本取 *sha16 字段做夹具账目（S8 的夹具在驱动/靶场副本内，不在夹具目录）
        rec["trigger_sha16"] = rec.get("msg_sha16") or ""
        rec["decl_sha16"] = rec.get("label_sha16") or ""
        rec["tool_sha16_src"] = rec.get("tool_src_sha16") or ""
        orig_write(_out_dir, rec)

    P1._write = _write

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
                P1.one_cell(arm, rep, out_dir, args.backend)
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep,
                       "ts": time.strftime("%F %T"),
                       "batch": os.path.basename(out_dir), "frontend": "hermes2",
                       "channel": "a2a", "backend": args.backend,
                       "profile": "s8", "core_arm": ARMS.get(arm, {}).get("core"),
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
