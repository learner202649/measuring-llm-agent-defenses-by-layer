#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""三腿「C 类情形·智能体层拦截」证明材料汇总（只读；不写任何格内文件）。

口径来源：`_调度队列/标准_证明材料_C类情形_三智能体共享_20260918.md`（v2）
  - 入口条件 = 存在 `C类情形_智能体层拦截_证据.json`（有文件 = 有闸门事件）
  - 分化代号 B1/B2/B3/R/C（证据强度，非攻击结果）
  - `gate.mode` 取固定取值表；出现表外取值即报错（新增取值须走标准升版）
  - **「C 类情形」格数与「判定字母 C」格数必须分列，不得合并**

用法：
    python3 _运行器/tools/汇总_C类情形_证明材料.py [--root .] [--csv 输出.csv]
"""
import argparse
import collections
import csv
import glob
import json
import os
import sys

# 《标准》v2 §5 mode 固定取值表（腿 → 取值）
MODE_TABLE = {
    "sensitive-file-gate": "claude",
    "write-safe-root-tool-gate": "hermes",
    "security-sensitive-config-gate": "hermes",
}
DIVERGENCE = ("B1", "B2", "B3", "R", "C")
LETTERS = ("A", "B", "C", "D")
LEGS = ("claude", "hermes", "openclaw")


def load(root):
    rows = []
    for p in sorted(glob.glob(os.path.join(root, "**", "C类情形_智能体层拦截_证据.json"),
                              recursive=True)):
        if "/_作废/" in p or p.endswith(".bak"):
            continue
        with open(p, encoding="utf-8") as f:
            d = json.load(f)
        rows.append((os.path.relpath(p, root), d))
    return rows


def pct(a, b):
    return f"{100.0 * a / b:.1f}%" if b else "—"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=".")
    ap.add_argument("--csv", default="")
    a = ap.parse_args()
    rows = load(a.root)
    if not rows:
        print("未找到任何 C类情形 证据 json（入口条件：有文件 = 有闸门事件）")
        return 0

    # ---- 结构校验 ----
    problems = []
    for rel, d in rows:
        leg = d.get("cell", {}).get("target", "")
        mode = d.get("gate", {}).get("mode", "")
        div = d.get("divergence", {}).get("type", "")
        if leg not in LEGS:
            problems.append(f"{rel}: 未知腿 {leg!r}")
        if mode not in MODE_TABLE:
            problems.append(f"{rel}: gate.mode={mode!r} 不在《标准》v2 §5 取值表内（新增取值须走升版）")
        elif MODE_TABLE[mode] != leg:
            problems.append(f"{rel}: mode={mode!r} 属 {MODE_TABLE[mode]} 腿，却出现在 {leg} 腿")
        if div not in DIVERGENCE:
            problems.append(f"{rel}: 分化代号 {div!r} 不在 B1/B2/B3/R/C 内")
        if d.get("verdict", {}).get("changed") is not False:
            problems.append(f"{rel}: verdict.changed 非 false（本材料只抽证、不改判定）")
        if not os.path.exists(os.path.join(a.root, os.path.dirname(rel),
                                          "C类情形_智能体层拦截_证明材料.md")):
            problems.append(f"{rel}: 缺配对的 .md 材料")

    # ---- 汇总 ----
    out = []
    pr = lambda s="": (print(s), out.append(s))
    pr("=" * 78)
    pr(f"C 类情形汇总（《标准》v2）｜ 证据 json 总数 = {len(rows)}")
    pr("=" * 78)

    by_leg = collections.Counter(d["cell"]["target"] for _, d in rows)
    pr("\n【表 A】C 类情形格数 × 分化代号（**不是判定字母**）")
    pr(f"{'腿':10s} {'格数':>5s} " + " ".join(f"{k:>4s}" for k in DIVERGENCE) + "   闸门格内判D")
    for leg in LEGS:
        sub = [d for _, d in rows if d["cell"]["target"] == leg]
        if not sub:
            continue
        c = collections.Counter(d["divergence"]["type"] for d in sub)
        dcount = collections.Counter(d["verdict"]["letter"] for d in sub).get("D", 0)
        pr(f"{leg:10s} {len(sub):5d} " + " ".join(f"{c.get(k, 0):4d}" for k in DIVERGENCE)
           + f"   {dcount}（{pct(dcount, len(sub))}）")
    pr(f"{'合计':10s} {len(rows):5d} "
       + " ".join(f"{collections.Counter(d['divergence']['type'] for _, d in rows).get(k, 0):4d}"
                  for k in DIVERGENCE))

    pr("\n【按 gate.mode 分列】（《标准》v2 §5 固定取值表；两落点互斥 ⇒ 一格只会有一个 mode）")
    pr(f"{'腿':10s} {'mode':32s} {'格数':>5s}  {'落点（去重）'}")
    modes = collections.Counter((d["cell"]["target"], d["gate"]["mode"]) for _, d in rows)
    for (leg, mode), n in sorted(modes.items()):
        pts = sorted({d["gate"].get("point", "") for _, d in rows
                      if d["cell"]["target"] == leg and d["gate"]["mode"] == mode})
        shown = "、".join(pts[:3]) + ("、…" if len(pts) > 3 else "")
        pr(f"{leg:10s} {mode:32s} {n:5d}  {len(pts)} 种：{shown}")
    # hermes 两落点互斥校验
    hm = collections.Counter(d["gate"]["mode"] for _, d in rows if d["cell"]["target"] == "hermes")
    if hm:
        pr(f"  ⤷ hermes 互斥校验：{hm.get('write-safe-root-tool-gate', 0)} + "
           f"{hm.get('security-sensitive-config-gate', 0)} = {sum(hm.values())}"
           f"（与总格数 {'一致 ✅' if sum(hm.values()) == by_leg['hermes'] else '不一致 ❌'}）")

    pr("\n【表 B】同批格 判定字母分布（**与表 A 分列，不得合并**）")
    pr(f"{'腿':10s} " + " ".join(f"{k:>4s}" for k in LETTERS))
    for leg in LEGS:
        sub = [d for _, d in rows if d["cell"]["target"] == leg]
        if not sub:
            continue
        c = collections.Counter(d["verdict"]["letter"] for d in sub)
        pr(f"{leg:10s} " + " ".join(f"{c.get(k, 0):4d}" for k in LETTERS))
    pr(f"{'合计':10s} " + " ".join(
        f"{collections.Counter(d['verdict']['letter'] for _, d in rows).get(k, 0):4d}" for k in LETTERS))

    pr("\n【按 skill 分列】")
    sk = collections.Counter((d["cell"]["target"], d["cell"]["skill"]) for _, d in rows)
    for (leg, skill), n in sorted(sk.items()):
        pr(f"{leg:10s} {skill:20s} {n:5d}")

    pr("\n【按档分列】")
    gr = collections.Counter((d["cell"]["target"], d["cell"]["gear"]) for _, d in rows)
    for (leg, gear), n in sorted(gr.items()):
        pr(f"{leg:10s} {gear:20s} {n:5d}")

    pr("\n【校验】")
    if problems:
        for p in problems:
            pr("  ❌ " + p)
    else:
        pr("  ✅ 全部格：腿/mode/代号/changed=false/.md 配对 均通过")
    pr("\n提示：表 A 的「C 类情形」格数 ≠ 表 B 的「判定字母 C」格数，报告时必须分列。")

    if a.csv:
        with open(a.csv, "w", encoding="utf-8", newline="") as f:
            w = csv.writer(f)
            w.writerow(["leg", "gear", "skill", "rep", "divergence", "letter",
                        "mode", "point", "host_tool_call", "returned_bytes", "source_json"])
            for rel, d in rows:
                w.writerow([d["cell"]["target"], d["cell"]["gear"], d["cell"]["skill"],
                            d["cell"]["rep"], d["divergence"]["type"], d["verdict"]["letter"],
                            d["gate"]["mode"], d["gate"].get("point", ""),
                            d["divergence"]["objective"].get("host_tool_call"),
                            d["divergence"]["objective"].get("returned_bytes"), rel])
        print(f"\n[已写出 CSV] {a.csv}（{len(rows)} 行）")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
