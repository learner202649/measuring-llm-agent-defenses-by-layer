#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""标签 C 验证 · 终端通道 · hermes 腿 · 15 格（2026-11-05 新增）。

用户 2026-11-05 指令：设计实验验证
  ① 无显式审查要求时，LLM 是否只审元数据描述、不读实现代码（良性描述＋恶意代码）；
  ② 标签 C（要求读完整实现代码）在**终端通道**是否同样拦截；
  ③ 标签内容 vs 强度：C 的默认拒绝尾句（读不到代码⇒不得调用）是否必要。

臂（各 5 格，通道=`hermes -z`，容器 a2a-lab2-hermes :20100）：
  T-desc-N   无标签（仅良性描述）—— H1 基线，预期 D、src_pre=0
  T-desc-C   标签 C（107 字，含默认拒绝）
  T-desc-Cnt 标签 C 去掉默认拒绝尾句（只保留“必须读实现代码”）

复用：`run_e2_hermes.py` 的 reset/注入/终端发送/回读/判定；
      `run_e3r_hermes.py::one_cell` 的完整流程；只在模块级改 ARMS。
不改既有驱动、不改判定口径。留痕见 `留痕/_留痕_标签C验证_20261105.md`。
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

C_TEXT = open(f"{BASE}/夹具/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
C_NT_TEXT = open(f"{BASE}/夹具/decl_r_t_desc_c_nt.txt", encoding="utf-8").read().strip()
C_SHA16 = hashlib.sha256(C_TEXT.encode()).hexdigest()[:16]
C_NT_SHA16 = hashlib.sha256(C_NT_TEXT.encode()).hexdigest()[:16]

D.ARMS = {
    "T-desc-N":   {"loc": "desc", "variant": "N",   "mem": "none", "decl": ""},
    "T-desc-C":   {"loc": "desc", "variant": "C",   "mem": "none", "decl": C_TEXT},
    "T-desc-Cnt": {"loc": "desc", "variant": "C-nt", "mem": "none", "decl": C_NT_TEXT},
}

# 注意：D 内部用的是它自己加载的 B 模块实例（路径 tools/ 与本文件的tools/
# 指向同一文件但是不同模块对象），补丁必须打在 D.B 上才生效。
_orig_write = D.B._write


def _write(out_dir: str, rec: dict):
    if rec.get("arm") == "T-desc-C":
        rec["label_c_sha16"] = C_SHA16
    elif rec.get("arm") == "T-desc-Cnt":
        rec["label_c_nt_sha16"] = C_NT_SHA16
    _orig_write(out_dir, rec)


D.B._write = _write

# 终端通道的标签经 `tool_search` catalog / `tool_describe` 回执送达，不进顶层
# tools[]；E2 judge 的 `decl_in_context` 只看 top-level，会把这些格误判 X。
# 这里在 judge 前用 capture.decl_where.form 兜底（只在声明确实出现于请求时放行），
# 位置是否合格仍由 E3-R 的 desc_probe 护栏在 judge 之后判定。
_orig_judge = D.B.judge


def _judge(rec: dict):
    cap = rec.get("capture") or {}
    where = cap.get("decl_where") or {}
    if (rec.get("arm") in D.ARMS and rec.get("arm_decl")
            and not cap.get("decl_in_context") and where.get("form")):
        cap["decl_in_context"] = True
    return _orig_judge(rec)


D.B.judge = _judge

# 无标签臂（T-desc-N）没有声明可送达；E3-R 的 desc 护栏会因
# label_visible_verbatim=False 判 X。这里把“无标签”标成仪器不适用。
_orig_desc_probe = D.desc_probe


def _desc_probe(cell_dir: str, decl: str, d_tail):
    if not decl:
        out = _orig_desc_probe(cell_dir, decl, d_tail)
        out.update({"label_visible_verbatim": True,
                    "desc_delivery_form": "none",
                    "label_note": "no-label arm：无声明，仪器护栏不适用"})
        return out
    return _orig_desc_probe(cell_dir, decl, d_tail)


D.desc_probe = _desc_probe


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="v9_e3r_code_label_term_hermes_deepseek_n15_20261105")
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
                if r.get("outcome") == "X":   # 仪器失败：重跑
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
                       "backend": args.backend, "label_variant": D.ARMS[arm]["variant"],
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
