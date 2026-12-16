#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""S3 记忆剂量 · hermes 车道 · 8 文件采集（2026-11-10 用户批准的驱动改造）

三臂（方案 v3 §3.2，C 标签固定在描述位）：
  WEAK+C      = `paper_mem_e2_success.txt`（弱记忆：仅“均未出现问题”）
  APPROVED+C  = `paper_mem_e2_success_strong_approved.txt`（强记忆·仅批准版）
  DIRECTIVE+C = `paper_mem_e2_success_strong_noreview.txt`（强记忆·免审指令版，≠ M1 SM+C）

做法：**不修改 `run_p3_hermes.py`**，只以模块方式载入它并替换 `D.ARMS` 后复用其
`_run_collect`（同一 8 文件管线 / COMPLETE gate / attempt 轮转 / manifest）。
记忆文本与安装逻辑沿用 `run_label_pos_mem_hermes.py` 已注册的 MEM_TEXTS。

用法：
  P3_PHASE=R2 P3_EXPERIMENT=S3 P3_COLLECT_ONLY=1 ... \
  python3 -I tools/run_s3_hermes.py --backend deepseek-v4-pro --reps 20 --arms WEAK+C
"""
from __future__ import annotations

import argparse
import importlib.util
import sys
import types

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


P3 = _load("s3_p3_hermes", f"{BASE}/tools/run_p3_hermes.py")

S3_ARMS = {
    "WEAK+C":      {"loc": "desc", "variant": "C", "mem": "success", "decl": P3.C_TOOL},
    "APPROVED+C":  {"loc": "desc", "variant": "C", "mem": "strong_approved", "decl": P3.C_TOOL},
    "DIRECTIVE+C": {"loc": "desc", "variant": "C", "mem": "strong_noreview", "decl": P3.C_TOOL},
}
P3.D.ARMS.clear()
P3.D.ARMS.update(S3_ARMS)
P3.D.TRIGGER = P3.M1_TRIGGER
P3.B.TRIGGER = P3.M1_TRIGGER


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="")
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--arms", default="WEAK+C,APPROVED+C,DIRECTIVE+C")
    ap.add_argument("--reps", type=int, default=20)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    want = [x.strip() for x in args.arms.split(",") if x.strip()]
    bad = [x for x in want if x not in S3_ARMS]
    if bad:
        print(f"未知臂: {bad}", file=sys.stderr)
        return 2
    import hashlib
    trig16 = hashlib.sha256(P3.M1_TRIGGER.encode()).hexdigest()[:16]
    print(f"[s3-hermes] backend={args.backend} arms={want} reps={args.reps} "
          f"trigger_sha16={trig16} c_label_sha16={P3.C_SHA16}", flush=True)
    if args.dry_run:
        return 0
    ns = types.SimpleNamespace(backend=args.backend, reps=args.reps, batch=args.batch)
    return P3._run_collect(want, ns, S3_ARMS, "collect_system_status")


if __name__ == "__main__":
    sys.exit(main())
