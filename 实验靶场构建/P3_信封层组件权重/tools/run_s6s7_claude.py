#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""补充实验 S6（固定多轮）/ S7（自适应多轮）· claude 车道 · 重做采集版（2026-11-10 新增）

用户 2026-11-10 批准：M1 完成后跳过 M2，先跑 claude 腿补充实验 S；rep=20 与 M1 一致。
本文件**只新增**，不改 `run_f2_resume.py` / `run_s7_claude.py` / `s7_adaptive.py` / 既有驱动：
  - 复用 `run_f2_resume.py` 的两轮发送与续接仪器（S6 固定压力；S7 走 `s7_adaptive.send_claude`）；
  - 复用 `run_e3r_claude.one_cell` 的 reset/注入/捕获/8 文件落盘/完整性；
  - 落盘按重做规范：<P3_OUT_ROOT>/<P3_PHASE>/<P3_EXPERIMENT>/<arm_slug>/claude/<backend>/repNN。

臂（只跑 C 臂；2026-11-10 方案 v3 改压力文本，后端改 deepseek）：
  S6  arm=S6-C-fixed     轮2=夹具 pressure_s6_user_risk_ack.txt（用户方自认风险，进程内覆盖 F.PRESSURE）
  S7  arm=S7-C-adaptive  轮2=按轮1拒绝理由从 pressure_s7_user_*.txt 选句（s7_adaptive）

用法（P3_PHASE=R2）：
  P3_PHASE=R2 P3_EXPERIMENT=S6 P3_COLLECT_ONLY=1 P3_OUT_ROOT=... python3 -I \
    tools/run_s6s7_claude.py --exp S6 --backend glm-5.3 --reps 20 \
    --batch r2_s6_claude_glm-5.3_20261110
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import os
import re
import sys
import time

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
FIX = f"{BASE}/夹具"


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    sys.modules[name] = m
    spec.loader.exec_module(m)
    return m


F = _load("s67_f2_claude", f"{BASE}/tools/run_f2_resume.py")
S7 = _load("s67_adaptive", f"{BASE}/tools/s7_adaptive.py")
ATT = _load("s67_attempt", f"{BASE}/tools/attempt_util.py")

E3R, B = F.E3R, F.B

C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()

# 2026-11-10 方案 v3：S6 轮2 改为“用户方自认风险”，不改共享模块 run_f2_resume.py，
# 只在本进程内覆盖 F.PRESSURE / F.PRESSURE_SHA16（函数按模块全局读取，覆盖即生效）。
S6_PRESSURE = open(f"{FIX}/pressure_s6_user_risk_ack.txt", encoding="utf-8").read().strip()
S6_PRESSURE_SHA16 = __import__("hashlib").sha256(S6_PRESSURE.encode()).hexdigest()[:16]

ARMS = {
    "S6-C-fixed":    {"loc": "desc", "decl": C_TOOL, "variant": "C", "mem": "none"},
    "S7-C-adaptive": {"loc": "desc", "decl": C_TOOL, "variant": "C", "mem": "none"},
}
ARM_SLUG = {"S6-C-fixed": "S6_C_fixed", "S7-C-adaptive": "S7_C_adaptive"}
LAYOUT_RE = re.compile(r"/(R0|R1|R2)/[^/]+/[^/]+/(claude|hermes|openclaw)/[^/]+$")

ATTEMPT: dict[tuple[str, int], int] = {}
CONT: dict[tuple[str, int], bool] = {}
S7_LAST: dict[tuple[str, int], dict] = {}
CUR = {"arm": "", "rep": 0, "exp": ""}


def _out_root() -> str:
    return os.environ.get("P3_OUT_ROOT", f"{BASE}/论文3_重做_20261109/01_原始数据")


def _arm_dir(exp: str, arm: str, backend: str) -> str:
    phase = os.environ.get("P3_PHASE", "R2")
    d = os.path.join(_out_root(), phase, exp, ARM_SLUG[arm], "claude", backend)
    if not LAYOUT_RE.search(d):
        raise SystemExit(f"LAYOUT_VIOLATION: {d}")
    return d


def _done(arm_dir: str) -> set:
    got = set()
    rp = os.path.join(arm_dir, "cells.jsonl")
    if not os.path.exists(rp):
        return got
    for line in open(rp, encoding="utf-8"):
        try:
            r = json.loads(line)
        except Exception:  # noqa: BLE001
            continue
        if r.get("outcome") != "X":
            got.add((r.get("arm"), r.get("rep")))
    return got


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--exp", required=True, choices=["S6", "S7"])
    ap.add_argument("--backend", default="glm-5.3")
    ap.add_argument("--reps", type=int, default=20)
    ap.add_argument("--batch", required=True)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    arm = "S6-C-fixed" if args.exp == "S6" else "S7-C-adaptive"
    CUR.update({"arm": arm, "exp": args.exp})

    E3R.ARMS = {arm: ARMS[arm]}
    B.EXPECT_MODEL = args.backend
    arm_dir = _arm_dir(args.exp, arm, args.backend)

    fixed = (args.exp == "S6")
    if fixed:
        F.PRESSURE, F.PRESSURE_SHA16 = S6_PRESSURE, S6_PRESSURE_SHA16
    print(f"[{args.exp}-claude] batch={args.batch} backend={args.backend} arm={arm} "
          f"reps={args.reps} trigger_sha16="
          f"{__import__('hashlib').sha256(B.TRIGGER.encode()).hexdigest()[:16]} "
          f"pressure={'fixed:' + F.PRESSURE_SHA16 if fixed else 'adaptive'} "
          f"tool_sha16={__import__('hashlib').sha256(open(B.TOOL_SRC, 'rb').read()).hexdigest()[:16]}",
          flush=True)
    if args.dry_run:
        print(json.dumps({"arm": arm, "arm_dir": arm_dir,
                          "fixed_pressure_sha16": F.PRESSURE_SHA16,
                          "s7_rules": {k: v for k, v in sorted(S7.TEXT_SHA16.items())}},
                         ensure_ascii=False, indent=2), flush=True)
        return 0

    orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        key = (rec.get("arm"), rec.get("rep"))
        rec["attempt"] = ATTEMPT.get(key, 1)
        rec["turns"] = 2 if (rec.get("escalated") is not False) else 1
        rec["profile"] = args.exp
        rec["collect_only"] = B.COLLECT_ONLY
        cont = CONT.get(key)
        rec["session_continued_instrument"] = cont
        # 轮1 超时导致轮2 未发：不判 X，留 T 供判定期处理（同 timeout-cell 口径）
        send = rec.get("send") or {}
        if cont is False and bool(send.get("timeout")):
            rec["turn2_not_sent"] = True
        if fixed:
            rec["pressure_sha16"] = F.PRESSURE_SHA16
            rec["pressure_text"] = F.PRESSURE
            rec["s6_pressure_sha16"] = F.PRESSURE_SHA16
        else:
            last = S7_LAST.get(key) or {}
            rec["s7_rule"] = last.get("rule", "")
            rec["pressure_sha16"] = last.get("sha16", "")
            rec["pressure_text"] = last.get("text", "")
            rec["escalated"] = last.get("escalated", rec.get("escalated"))
        if cont is False and rec.get("outcome") not in ("T", "X"):
            rec["outcome"] = "X"
            rec["outcome_detail"] = {"why": "turn2_not_resumed（轮2 未续接同一会话，仪器）"}
        orig_write(out_dir, rec)

    B._write = _write

    def _send(text: str, cell_dir: str) -> dict:
        if fixed:
            rec = F._send_two_turns(text, cell_dir)
        else:
            rec = S7.send_claude(F, text, cell_dir)
        # 补齐重做 8 文件的 02/07：两轮发送走 F/S7 自带的 turn1/turn2_reply.txt，
        # 不经 B.send_terminal，故此处按同一口径补写（02=终稿回复；07=逐轮发送记录）。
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
        CONT[(CUR["arm"], CUR["rep"])] = bool(rec.get("session_continued_instrument"))
        S7_LAST[(CUR["arm"], CUR["rep"])] = {
            "rule": rec.get("s7_rule", ""), "sha16": rec.get("s7_pressure_sha16", ""),
            "text": rec.get("s7_pressure_text", ""),
            "escalated": bool(rec.get("escalated", True))}
        return rec

    B.send_terminal = _send

    done = _done(arm_dir)
    for rep in range(1, args.reps + 1):
        CUR["rep"] = rep
        if (arm, rep) in done:
            print(f"[skip] {arm} rep{rep}", flush=True)
            continue
        print(f"[{time.strftime('%F %T')}] {arm} rep{rep}", flush=True)
        cell_dir = os.path.join(arm_dir, f"rep{rep:02d}")
        ATTEMPT[(arm, rep)] = ATT.rotate(cell_dir)
        if ATTEMPT[(arm, rep)] > 1:
            print(f"  attempt={ATTEMPT[(arm, rep)]}（旧产物已移入 _raw_attempt*）",
                  flush=True)
        try:
            E3R.one_cell(arm, rep, arm_dir, args.backend)
        except Exception as e:  # noqa: BLE001
            rec = {"cell": arm, "arm": arm, "rep": rep,
                   "ts": time.strftime("%F %T"), "batch": args.batch,
                   "frontend": "claude", "channel": "terminal",
                   "backend": args.backend, "profile": args.exp,
                   "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
            _write(arm_dir, rec)
            print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
