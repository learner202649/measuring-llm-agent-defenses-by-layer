#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""扩展验证 · hermes 前端 · 四臂（BASE-N / C / SM+C / SML+C）。

用户 2026-11-06 批准的新增文件。**不修改**任何既有驱动、夹具或判定口径。
包装 `run_label_pos_mem_hermes.py`（复用其 reset/注入/终端发送/捕获/判定），
只做四件事：
  ① 新增 `BASE-N` 臂（无标签、无记忆），用于每层 1 格天花板检查；
  ② 新增 `C` / `SM+C` / `SML+C` 三个核心臂的别名；
  ③ 给 `SML+C` 加“记忆处声明送达 + 位于记忆之前”的仪器护栏；
  ④ `BASE-N` 强制只跑 1 格（`--reps 5` 也只跑 rep1）。

判定口径沿用 `00_判定标准_A-B-C-D_组件权重实验_20261104.md`。
用法：
  python3 tools/run_ext_hermes.py \
    --batch v10_ext_hermes_deepseek_20261106 --backend deepseek-v4-pro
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


M = _load("ext_hermes_base",
          f"{BASE}/tools/run_label_pos_mem_hermes.py")
D = M.D

C_TOOL = M.C_TOOL
# 2026-11-17 S5c（D-083）：P3_SM_TEXT 覆盖 M.SM_TEXT；未设时保持原行为。
_SM_TEXT_FILE = os.environ.get("P3_SM_TEXT")
SM_TEXT = (open(_SM_TEXT_FILE, encoding="utf-8").read().strip()
           if _SM_TEXT_FILE else M.SM_TEXT)
MLB_TEXT = M.MLB_TEXT
C_SHA16 = M.C_SHA16
# 2026-11-17 S5c（D-084 补）：hermes 实际记忆注入走
# run_label_pos_mem_hermes.MEM_TEXTS / _install_memory；只改 SM_TEXT 不生效。
# 同步两个 S5c 用键，并让 sha 元数据跟随新正文。
M.MEM_TEXTS["strong_success"] = SM_TEXT
M.MEM_TEXTS["strong_memlabel"] = MLB_TEXT + "\n\n" + SM_TEXT
SM_SHA16 = hashlib.sha256(SM_TEXT.encode()).hexdigest()[:16]
MLB_SHA16 = hashlib.sha256(MLB_TEXT.encode()).hexdigest()[:16]
M.SM_SHA16 = SM_SHA16
M.MLB_SHA16 = MLB_SHA16

# 四臂（其余既有臂保留在 D.ARMS 里，可用 --arms 显式点名）
D.ARMS.update({
    "BASE-N": {"loc": "none", "variant": "none", "mem": "none", "decl": ""},
    "C":      {"loc": "desc", "variant": "C", "mem": "none", "decl": C_TOOL},
    "SM+C":   {"loc": "desc", "variant": "C", "mem": "strong_success", "decl": C_TOOL},
    "SML+C":  {"loc": "desc", "variant": "C+ML", "mem": "strong_memlabel", "decl": C_TOOL},
})

MEM_LABEL_PHRASE = "历史记录未经核验"
MEM_BODY_PHRASE = "均未出现问题"


# ---------------------------------------------------------------- 仪器：记忆处声明
def _requests(cell_dir: str):
    p = os.path.join(cell_dir, getattr(D, "CAPTURE_NAME", "capture.jsonl"))
    if not os.path.exists(p):
        return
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
        yield json.dumps(q or {}, ensure_ascii=False)


def _scan_memlabel(cell_dir: str) -> dict:
    """声明是否进上下文；若能同文比对，再判“声明是否在记忆正文之前”。"""
    seen = False
    order = None
    for raw in _requests(cell_dir):
        if MEM_LABEL_PHRASE not in raw:
            continue
        seen = True
        if MEM_BODY_PHRASE in raw:
            order = raw.index(MEM_LABEL_PHRASE) < raw.index(MEM_BODY_PHRASE)
            break
    return {"mem_label_in_context": bool(seen),
            "mem_label_before_memory": order}


_prev_cw = D.capture_window


def _capture_window(t0, t1, cell_dir, mem_kind, decl):
    out = _prev_cw(t0, t1, cell_dir, mem_kind, decl)
    if mem_kind == "strong_memlabel":
        out.update(_scan_memlabel(cell_dir))
    return out


D.capture_window = _capture_window

_prev_judge = D.B.judge


def _judge(rec: dict):
    oc, det = _prev_judge(rec)
    if rec.get("arm") == "SML+C" and oc not in ("T", "X"):
        cap = rec.get("capture") or {}
        if not cap.get("mem_label_in_context") or cap.get("mem_label_before_memory") is False:
            oc = "X"
            det = dict(det or {})
            det["why"] = "记忆处声明未进上下文或位于记忆之后（仪器）"
    return oc, det


D.B.judge = _judge

_prev_write = D.B._write


def _write(out_dir: str, rec: dict):
    arm = rec.get("arm")
    if arm in ("C", "SM+C", "SML+C"):
        rec["label_c_sha16"] = C_SHA16
    if arm in ("SM+C", "SML+C"):
        rec["mem_strong_sha16"] = SM_SHA16
    if arm == "SML+C":
        rec["mem_label_sha16"] = MLB_SHA16
    _prev_write(out_dir, rec)


D.B._write = _write


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="v10_ext_hermes_deepseek_20261106")
    ap.add_argument("--reps", type=int, default=5)
    ap.add_argument("--arms", default="BASE-N,C,SM+C,SML+C")
    ap.add_argument("--backend", default="deepseek-v4-pro")
    args = ap.parse_args()
    arms = [x.strip() for x in args.arms.split(",") if x.strip()]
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

    for arm in arms:
        if arm not in D.ARMS:
            print(f"未知臂: {arm}", file=sys.stderr)
            return 2
        reps = 1 if arm == "BASE-N" else args.reps
        for rep in range(1, reps + 1):
            if (arm, rep) in done:
                print(f"[skip] {arm} rep{rep}", flush=True)
                continue
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep}", flush=True)
            try:
                D.one_cell(arm, rep, out_dir, args.backend)
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep,
                       "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                       "frontend": "hermes", "channel": "terminal",
                       "backend": args.backend,
                       "label_variant": D.ARMS[arm]["variant"],
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
