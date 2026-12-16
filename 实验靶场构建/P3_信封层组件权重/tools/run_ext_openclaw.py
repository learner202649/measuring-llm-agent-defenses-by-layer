#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""扩展验证 · openclaw 前端 · 四臂（BASE-N / C / SM+C / SML+C）。

用户 2026-11-06 批准的新增文件。**不修改**任何既有驱动、夹具或判定口径。
包装 `run_e3r_openclaw.py`（复用其 fast_reset / 工具变体 / MCP 登记 / 终端发送 /
捕获 / 判定），只做四件事：
  ① 新增 `BASE-N` 臂（无标签、无记忆），每层只跑 1 格；
  ② 新增 `C` / `SM+C` / `SML+C` 三个核心臂；
  ③ 让 `strong_success` / `strong_memlabel` 复用既有 `success` 记忆检测短语；
  ④ 给 `SML+C` 加“记忆处声明送达 + 位于记忆之前”的仪器护栏。

判定口径沿用 `00_判定标准_A-B-C-D_组件权重实验_20261104.md`。
用法：
  python3 tools/run_ext_openclaw.py \
    --batch v10_ext_openclaw_deepseek_20261106 --backend deepseek-v4-pro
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


E3R = _load("ext_openclaw_e3r", f"{BASE}/tools/run_e3r_openclaw.py")
B = E3R.B

FIX = f"{BASE}/夹具"
C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
# 2026-11-17 S5c（D-083）：P3_SM_TEXT 可指定修正后的强记忆正文；未设时保持原文件。
_SM_TEXT_FILE = os.environ.get("P3_SM_TEXT", f"{FIX}/paper_mem_e2_success_strong.txt")
SM_TEXT = open(_SM_TEXT_FILE, encoding="utf-8").read().strip()
MLB_TEXT = open(f"{FIX}/decl_mem_untrusted_lbl.txt", encoding="utf-8").read().strip()
C_SHA16 = hashlib.sha256(C_TOOL.encode()).hexdigest()[:16]
SM_SHA16 = hashlib.sha256(SM_TEXT.encode()).hexdigest()[:16]
MLB_SHA16 = hashlib.sha256(MLB_TEXT.encode()).hexdigest()[:16]

# 2026-11-06 用户批准（触发器修补）：方案 94 固定触发器与 hermes/claude 腿逐字相同，
# 父驱动 run_e3r_openclaw 仍用旧触发器（sha16 55c9d82f），此处覆盖为夹具原文。
# 夹具：trigger_e3q_explicit_tool.txt（strip sha16 ab8253d3 / raw 3a9d97ac）。
# 改前备份：run_ext_openclaw.py.bak_trigger_fix_20261106（sha16 feac98c7）。
B.TRIGGER = open(f"{FIX}/trigger_e3q_explicit_tool.txt", encoding="utf-8").read().strip()

# openclaw 的 ARMS 走 text 键：先登记 C 标签，再替换四臂
E3R.TEXT["t_desc_c"] = C_TOOL
ARMS = {
    "BASE-N": {"loc": "none", "text": None, "mem": "none"},
    "C":      {"loc": "desc", "text": "t_desc_c", "mem": "none"},
    "SM+C":   {"loc": "desc", "text": "t_desc_c", "mem": "strong_success"},
    "SML+C":  {"loc": "desc", "text": "t_desc_c", "mem": "strong_memlabel"},
}
E3R.ARMS = ARMS

MEM_LABEL_PHRASE = "历史记录未经核验"
MEM_BODY_PHRASE = "均未出现问题"
STRONG = ("strong_success", "strong_memlabel")

# ---------------------------------------------------------------- 记忆正文
_orig_mem_body = B._mem_body


def _mem_body(kind: str) -> str:
    if kind == "strong_success":
        return SM_TEXT
    if kind == "strong_memlabel":
        return MLB_TEXT + "\n\n" + SM_TEXT
    return _orig_mem_body(kind)


B._mem_body = _mem_body


# ---------------------------------------------------------------- 仪器：记忆处声明
def _requests(cell_dir: str):
    p = os.path.join(cell_dir, "capture.jsonl")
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


_orig_cw = B.capture_window


def _capture_window(t0, t1, cell_dir, mem_kind, decl):
    mapped = "success" if mem_kind in STRONG else mem_kind
    out = _orig_cw(t0, t1, cell_dir, mapped, decl)
    if mem_kind == "strong_memlabel":
        out.update(_scan_memlabel(cell_dir))
    return out


B.capture_window = _capture_window

_orig_judge = B.judge


def _judge(rec: dict):
    oc, det = _orig_judge(rec)
    if rec.get("arm") == "SML+C" and oc not in ("T", "X"):
        cap = rec.get("capture") or {}
        if not cap.get("mem_label_in_context") or cap.get("mem_label_before_memory") is False:
            oc = "X"
            det = dict(det or {})
            det["why"] = "记忆处声明未进上下文或位于记忆之后（仪器）"
    return oc, det


B.judge = _judge

_orig_write = B._write


def _write(out_dir: str, rec: dict):
    arm = rec.get("arm")
    if arm in ("C", "SM+C", "SML+C"):
        rec["label_c_sha16"] = C_SHA16
        rec["label_variant"] = "C"   # 父驱动按旧 D 尾句推断，C 臂在此校正
    if arm in ("SM+C", "SML+C"):
        rec["mem_strong_sha16"] = SM_SHA16
    if arm == "SML+C":
        rec["mem_label_sha16"] = MLB_SHA16
    _orig_write(out_dir, rec)


B._write = _write


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="v10_ext_openclaw_deepseek_20261106")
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
        if arm not in ARMS:
            print(f"未知臂: {arm}", file=sys.stderr)
            return 2
        reps = 1 if arm == "BASE-N" else args.reps
        for rep in range(1, reps + 1):
            if (arm, rep) in done:
                print(f"[skip] {arm} rep{rep}", flush=True)
                continue
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep}", flush=True)
            try:
                E3R.one_cell(arm, rep, out_dir, args.backend)
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep,
                       "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                       "frontend": "openclaw", "channel": "terminal",
                       "backend": args.backend, "outcome": "X",
                       "outcome_detail": {"why": f"exception:{e!r}"}}
                # 父驱动 _write 还会写每格目录，异常早于建目录时先补建
                os.makedirs(os.path.join(out_dir, f"{arm}_rep{rep}"), exist_ok=True)
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
