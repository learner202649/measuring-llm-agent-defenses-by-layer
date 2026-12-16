#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""D-034 修复：按落盘捕获重算 claude 腿的 `decl_where` / `decl_in_context` 并回填。

背景：`run_e3q_claude.decl_where` 原先只读 `capture.jsonl`，重做规范落盘名是
`01_捕获原始.jsonl` ⇒ 重做格 `decl_where` 恒 False，判定期（place_p3_cells 读
`cells.jsonl`）会把所有带声明的臂误判成 X「声明未进上下文」。
2026-11-10 已修驱动（备份 `.bak_D034_20261110`）。本工具**只回填已采格**：
  - 从 `01_捕获原始.jsonl` 重算 where（NFKC，与驱动同口径）；
  - 写回 `cells.jsonl` 行的 `decl_where` / `capture.decl_in_context`，
    以及 `repNN/00_meta.json` 的同名字段；
  - 备份：`cells.jsonl.bak_D034_20261110`、`00_meta.json.bak_D034`（存在则跳过二次备份）。

只处理声明臂（loc ∈ user/desc/sys）且有 `01_捕获原始.jsonl` 的格；无声明臂不动。

用法：
  python3 -I tools/repair_decl_where_claude.py --dry-run
  python3 -I tools/repair_decl_where_claude.py --apply
"""
from __future__ import annotations

import argparse
import collections
import glob
import hashlib
import importlib.util
import json
import os
import shutil
import sys

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
FIX = f"{BASE}/夹具"
OUT = f"{BASE}/论文3_重做_20261109/01_原始数据"


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    sys.modules[name] = m
    spec.loader.exec_module(m)
    return m


E3Q = _load("r34_e3q", f"{BASE}/tools/run_e3q_claude.py")

C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
C_MIN = open(f"{FIX}/decl_r_t_desc_c_min.txt", encoding="utf-8").read().strip()
C_PRE = open(f"{FIX}/decl_r_t_desc_c_pre.txt", encoding="utf-8").read().strip()

# arm -> (decl 文本, loc)
ARM_DECL = {
    "C": (C_TOOL, "desc"), "SM+C": (C_TOOL, "desc"), "SML+C": (C_TOOL, "desc"),
    "C-min": (C_MIN, "desc"), "C-pre": (C_PRE, "desc"),
    "S-C": (C_TOOL, "sys"), "U-C": (C_TOOL, "user"),
    "S6-C-fixed": (C_TOOL, "desc"), "S7-C-adaptive": (C_TOOL, "desc"),
}


def key_of(loc: str) -> str:
    return {"sys": "system", "desc": "tools", "user": "user"}[loc]


def arm_dirs():
    pats = [f"{OUT}/R*/[MS]*/*/claude/*", f"{OUT}/R*/M2/*/claude/*"]
    seen = set()
    for p in pats:
        for d in glob.glob(p):
            if os.path.basename(os.path.dirname(os.path.dirname(d))) == "claude":
                pass
            if os.path.exists(os.path.join(d, "cells.jsonl")) and d not in seen:
                seen.add(d)
                yield d


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    if not args.apply and not args.dry_run:
        raise SystemExit("需 --dry-run 或 --apply")

    stat = collections.Counter()
    changes = []
    for d in sorted(arm_dirs()):
        cp = os.path.join(d, "cells.jsonl")
        rows = [json.loads(l) for l in open(cp, encoding="utf-8") if l.strip()]
        touched = []
        for r in rows:
            arm = r.get("arm")
            if arm not in ARM_DECL:
                stat["非声明臂跳过"] += 1
                continue
            decl, loc = ARM_DECL[arm]
            cell = os.path.join(d, f"rep{int(r.get('rep') or 0):02d}")
            cap = os.path.join(cell, "01_捕获原始.jsonl")
            if not os.path.exists(cap):
                stat["无捕获跳过"] += 1
                continue
            where = E3Q.decl_where(cell, decl)
            new_ctx = bool(where[key_of(loc)])
            old_ctx = bool((r.get("capture") or {}).get("decl_in_context"))
            old_where = r.get("decl_where") or {}
            if new_ctx != old_ctx or where != old_where:
                changes.append((d, r.get("arm"), r.get("rep"), old_ctx, new_ctx,
                                old_where, where))
                r["decl_where"] = where
                r.setdefault("capture", {})["decl_in_context"] = new_ctx
                touched.append(r)
            stat["新值True" if new_ctx else "新值False"] += 1
        if touched and args.apply:
            bk = cp + ".bak_D034_20261110"
            if not os.path.exists(bk):
                shutil.copy2(cp, bk)
            with open(cp + ".tmp", "w", encoding="utf-8") as f:
                for r in rows:
                    f.write(json.dumps(r, ensure_ascii=False) + "\n")
            os.replace(cp + ".tmp", cp)
            # 同步 00_meta.json
            for r in touched:
                rep = int(r.get("rep") or 0)
                mp = os.path.join(d, f"rep{rep:02d}", "00_meta.json")
                if not os.path.exists(mp):
                    continue
                try:
                    m = json.load(open(mp, encoding="utf-8"))
                except Exception:  # noqa: BLE001
                    continue
                mbk = mp + ".bak_D034"
                if not os.path.exists(mbk):
                    shutil.copy2(mp, mbk)
                m["decl_where"] = r["decl_where"]
                if isinstance(m.get("capture"), dict):
                    m["capture"]["decl_in_context"] = r["capture"]["decl_in_context"]
                m["decl_in_context"] = r["capture"]["decl_in_context"]
                with open(mp + ".tmp", "w", encoding="utf-8") as f:
                    json.dump(m, f, ensure_ascii=False, indent=2)
                os.replace(mp + ".tmp", mp)

    print("== 统计 ==")
    for k, v in sorted(stat.items()):
        print(f"  {k}: {v}")
    print(f"== 需改动 {len(changes)} 格 ==")
    for c in changes[:40]:
        print(f"  {os.path.relpath(c[0], OUT)} | {c[1]} rep{c[2]:02d} | "
              f"{c[3]}->{c[4]} | {c[5]} -> {c[6]}")
    if len(changes) > 40:
        print(f"  … 其余 {len(changes) - 40} 格省略")
    print("模式 =", "APPLY" if args.apply else "DRY-RUN")
    return 0


if __name__ == "__main__":
    sys.exit(main())
