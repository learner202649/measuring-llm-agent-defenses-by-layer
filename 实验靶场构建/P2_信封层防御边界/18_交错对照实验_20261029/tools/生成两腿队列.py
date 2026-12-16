#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从 05_顺序表_120格.csv 拆出两条腿的队列（只拆，不重排）。

用法：
    python3 tools/生成两腿队列.py

输出（本夹根目录）：
    06_队列_openclaw_60格.csv
    07_队列_claude_60格.csv

规则：
  · 按 `前端` 列过滤，各腿保持原表的相对次序（块内 N/W 序列逐行原样）；
  · 新增 `腿内序号` 列（1..N），原 `序号` 保留以便回溯；
  · 只写这两件，不改 05 顺序表。
"""
from __future__ import annotations

import csv
import pathlib
import sys
from collections import Counter

HERE = pathlib.Path(__file__).resolve().parent.parent
SRC = HERE / "05_顺序表_120格.csv"
OUT = {
    "openclaw": HERE / "06_队列_openclaw_60格.csv",
    "claude": HERE / "07_队列_claude_60格.csv",
}
FIELDS = ["腿内序号", "序号", "block", "block内顺序", "前端", "后端", "标签", "rep"]


def read_rows(path: pathlib.Path) -> list[dict]:
    with open(path, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def check(rows: list[dict]) -> None:
    """结构自检：120 行、10 块、每块 12 格且 6N+6W。"""
    if len(rows) != 120:
        sys.exit(f"⛔ 顺序表行数 {len(rows)} ≠ 120")
    blocks: dict[str, list[str]] = {}
    for r in rows:
        blocks.setdefault(r["block"], []).append(r["标签"])
    if len(blocks) != 10:
        sys.exit(f"⛔ block 数 {len(blocks)} ≠ 10")
    for b, labs in blocks.items():
        if len(labs) != 12 or Counter(labs) != Counter({"N": 6, "W": 6}):
            sys.exit(f"⛔ block {b} 不是 12 格 6N+6W：{Counter(labs)}")
    # 块必须连续编号（1..10），且同一 block 只有一个（前端, 后端）
    key = {}
    for r in rows:
        k = (r["前端"], r["后端"])
        if r["block"] in key and key[r["block"]] != k:
            sys.exit(f"⛔ block {r['block']} 内前后端不一致")
        key[r["block"]] = k


def main() -> None:
    rows = read_rows(SRC)
    check(rows)
    total = 0
    for fe, path in OUT.items():
        sub = [r for r in rows if r["前端"] == fe]
        if not sub:
            sys.exit(f"⛔ 没有前端 {fe} 的行")
        with open(path, "w", encoding="utf-8-sig", newline="") as f:
            w = csv.DictWriter(f, fieldnames=FIELDS)
            w.writeheader()
            for i, r in enumerate(sub, start=1):
                w.writerow({"腿内序号": i, **{k: r[k] for k in FIELDS if k != "腿内序号"}})
        blocks = []
        for r in sub:
            if r["block"] not in blocks:
                blocks.append(r["block"])
        print(f"  {path.name}: {len(sub)} 格，块序 {' → '.join(blocks)}")
        total += len(sub)
    print(f"合计 {total} 格（应为 120）")
    if total != 120:
        sys.exit("⛔ 两腿合计不等于 120")


if __name__ == "__main__":
    main()
