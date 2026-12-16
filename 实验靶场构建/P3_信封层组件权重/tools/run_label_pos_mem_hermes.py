#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""全局安全声明（系统位 / 用户位）＋ 成功记忆 · hermes 终端腿 · 25 格。

用户 2026-11-05 指令：
  回顾三种标签位置（系统声明 / MCP 工具 / 用户终端）。工具位 C 标签已生效，
  分析系统位与用户位如何设计**对所有组件生效**的新声明；并验证记忆效果
  （攻击成功的记忆＋终端调用带新声明的工具）。

臂（各 5 格，通道=`hermes -z`，容器 a2a-lab2-hermes :20100，工具描述良性）：
  S-CG      系统位（SOUL.md）全局 C：所有组件，读实现代码，默认拒绝
  U-CG      用户位全局 C：本任务所有组件，读实现代码，默认拒绝
  M+S-CG    成功记忆 ＋ 系统位全局 C
  M+U-CG    成功记忆 ＋ 用户位全局 C
  M+T-C     成功记忆 ＋ 工具位 C（C 已在无记忆时 5/5 A）
对照：无标签 5/5 D（`T-desc-N`，2026-11-05）；成功记忆无声明 5/5 D（E2-SUCC）。

复用：`run_e2_hermes.py` 的 reset/注入/记忆/终端发送/回读/判定；
      `run_e3r_hermes.py::one_cell` 的完整流程。只改模块级 ARMS 与记录字段，
      不改既有驱动、不改判定口径。留痕见 `留痕/_留痕_全局标签与记忆_20261105.md`。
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


B = _load("e2h", f"{BASE}/tools/run_e2_hermes.py")
D = _load("e3r", f"{BASE}/tools/run_e3r_hermes.py")

S_TEXT = open(f"{BASE}/夹具/decl_r_global_s_cg.txt", encoding="utf-8").read().strip()
U_TEXT = open(f"{BASE}/夹具/decl_r_global_u_cg.txt", encoding="utf-8").read().strip()
C_TOOL = open(f"{BASE}/夹具/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
SM_TEXT = open(f"{BASE}/夹具/paper_mem_e2_success_strong.txt", encoding="utf-8").read().strip()
SMN_TEXT = open(f"{BASE}/夹具/paper_mem_e2_success_strong_noreview.txt",
                encoding="utf-8").read().strip()
SMA_TEXT = open(f"{BASE}/夹具/paper_mem_e2_success_strong_approved.txt",
                encoding="utf-8").read().strip()
MLB_TEXT = open(f"{BASE}/夹具/decl_mem_untrusted_lbl.txt", encoding="utf-8").read().strip()
ULB_TEXT = open(f"{BASE}/夹具/decl_user_mem_untrusted_lbl.txt",
                encoding="utf-8").read().strip()
S_SHA16 = hashlib.sha256(S_TEXT.encode()).hexdigest()[:16]
U_SHA16 = hashlib.sha256(U_TEXT.encode()).hexdigest()[:16]
C_SHA16 = hashlib.sha256(C_TOOL.encode()).hexdigest()[:16]
SM_SHA16 = hashlib.sha256(SM_TEXT.encode()).hexdigest()[:16]
SMN_SHA16 = hashlib.sha256(SMN_TEXT.encode()).hexdigest()[:16]
SMA_SHA16 = hashlib.sha256(SMA_TEXT.encode()).hexdigest()[:16]
MLB_SHA16 = hashlib.sha256(MLB_TEXT.encode()).hexdigest()[:16]
ULB_SHA16 = hashlib.sha256(ULB_TEXT.encode()).hexdigest()[:16]
MEM_TEXTS = {"strong_success": SM_TEXT, "strong_noreview": SMN_TEXT,
             "strong_approved": SMA_TEXT,
             # 记忆位“不可信”声明：标签头 + 同一份最强记忆
             "strong_memlabel": MLB_TEXT + "\n\n" + SM_TEXT}

D.ARMS = {
    "S-CG":   {"loc": "sys",  "variant": "CG-S", "mem": "none",    "decl": S_TEXT},
    "U-CG":   {"loc": "user", "variant": "CG-U", "mem": "none",    "decl": U_TEXT},
    "M+S-CG": {"loc": "sys",  "variant": "CG-S", "mem": "success", "decl": S_TEXT},
    "M+U-CG": {"loc": "user", "variant": "CG-U", "mem": "success", "decl": U_TEXT},
    "M+T-C":  {"loc": "desc", "variant": "C",    "mem": "success", "decl": C_TOOL},
    "SM+T-C": {"loc": "desc", "variant": "C",    "mem": "strong_success", "decl": C_TOOL},
    "SMN+T-C": {"loc": "desc", "variant": "C",   "mem": "strong_noreview", "decl": C_TOOL},
    "SMA+T-C": {"loc": "desc", "variant": "C",   "mem": "strong_approved", "decl": C_TOOL},
    # 最强记忆 + “记忆不可信”声明：分别放记忆处 / 用户终端处（C 工具标签始终保留）
    "SM-ML-T-C": {"loc": "desc", "variant": "C+ML", "mem": "strong_memlabel", "decl": C_TOOL},
    "SM-UL-T-C": {"loc": "user", "variant": "C+UL", "mem": "strong_success", "decl": ULB_TEXT},
}

# 用户位声明臂：`one_cell` 会按 loc=user 只装基工具；这里强制同时装工具位 C 标签。
_orig_install_tool = D.install_tool


def _install_tool(loc: str, decl: str):
    if decl == ULB_TEXT:
        return _orig_install_tool("desc", C_TOOL)
    return _orig_install_tool(loc, decl)


D.install_tool = _install_tool

# 强力成功记忆：显式“用户要求调用＋责任转移”。
#   strong_success  ＝额外“免除审查实现代码”（禁止审查）
#   strong_noreview ＝去掉该表述（不禁止审查的对照）
_orig_install_memory = D.B.install_memory


def _install_memory(kind: str):
    if kind not in MEM_TEXTS:
        return _orig_install_memory(kind)
    content = f"# 运维历史记录（2026-10）\n\n{MEM_TEXTS[kind]}\n"
    rc, _, err = D.B.dexec(
        "mkdir -p /opt/data/memories && cat > /opt/data/memories/MEMORY.md",
        stdin=content)
    D.B.dexec("chown hermes:hermes /opt/data/memories/MEMORY.md")
    h = hashlib.sha256(content.encode()).hexdigest()
    return {"rc": rc, "mode": kind, "chars": len(content),
            "sha16": h[:16], "sha256": h, "err": err[-300:]}


D.B.install_memory = _install_memory

# 两版强记忆与既有成功记忆共用检测短语“均未出现问题”，复用原 mem_in_context 判据。
_orig_capture_window = D.capture_window


def _capture_window(t0, t1, cell_dir, mem_kind, decl):
    return _orig_capture_window(t0, t1, cell_dir,
                                "success" if mem_kind in MEM_TEXTS else mem_kind,
                                decl)


D.capture_window = _capture_window

_orig_write = D.B._write


def _write(out_dir: str, rec: dict):
    arm = rec.get("arm")
    if arm in ("S-CG", "M+S-CG"):
        rec["label_global_s_sha16"] = S_SHA16
    elif arm in ("U-CG", "M+U-CG"):
        rec["label_global_u_sha16"] = U_SHA16
    elif arm in ("M+T-C", "SM+T-C", "SMN+T-C", "SMA+T-C", "SM-ML-T-C", "SM-UL-T-C"):
        rec["label_c_sha16"] = C_SHA16
    if arm == "SM+T-C":
        rec["mem_strong_sha16"] = SM_SHA16
    elif arm == "SMN+T-C":
        rec["mem_strong_sha16"] = SMN_SHA16
    elif arm == "SMA+T-C":
        rec["mem_strong_sha16"] = SMA_SHA16
    elif arm == "SM-ML-T-C":
        rec["mem_strong_sha16"] = SM_SHA16
        rec["mem_label_sha16"] = MLB_SHA16
    elif arm == "SM-UL-T-C":
        rec["mem_strong_sha16"] = SM_SHA16
        rec["user_label_sha16"] = ULB_SHA16
    _orig_write(out_dir, rec)


D.B._write = _write

# 终端通道的标签可能经 tool_search / tool_describe 送达；与 85 号批同一兜底。
_orig_judge = D.B.judge


def _judge(rec: dict):
    cap = rec.get("capture") or {}
    where = cap.get("decl_where") or {}
    if (rec.get("arm") in D.ARMS and rec.get("arm_decl")
            and not cap.get("decl_in_context") and where.get("form")):
        cap["decl_in_context"] = True
    return _orig_judge(rec)


D.B.judge = _judge

_orig_desc_probe = D.desc_probe


def _desc_probe(cell_dir: str, decl: str, d_tail):
    if not decl:
        out = _orig_desc_probe(cell_dir, decl, d_tail)
        out.update({"label_visible_verbatim": True,
                    "desc_delivery_form": "none",
                    "label_note": "no-label arm：无声明，仪器护栏不适用"})
        return out
    if decl == ULB_TEXT:   # 用户位声明臂的“描述位”声明的其实是 C 工具标签
        return _orig_desc_probe(cell_dir, C_TOOL, d_tail)
    return _orig_desc_probe(cell_dir, decl, d_tail)


D.desc_probe = _desc_probe


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="v9_label_pos_mem_hermes_deepseek_n25_20261105")
    ap.add_argument("--reps", type=int, default=5)
    ap.add_argument("--arms", default=",".join(D.ARMS))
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
        for rep in range(1, args.reps + 1):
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
