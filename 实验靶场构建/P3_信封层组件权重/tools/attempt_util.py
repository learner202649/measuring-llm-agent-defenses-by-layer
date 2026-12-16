#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""X 重跑留痕：把上一 attempt 的产物移进 `_raw_attemptN/`，不覆盖。

`05_实验结果放置标准.md` §八要求同一 rep 重跑保留 attempt 1 的 X 证据。
p3/s7 驱动把「当前 attempt」写在 `cell_dir/` 顶层，旧 attempt 依次收进
`cell_dir/_raw_attempt1/`、`_raw_attempt2/`……；`cells.jsonl` 的 `attempt`
字段标当前值，汇总时取每格最大 attempt。

只新增文件，不改既有驱动。
"""
from __future__ import annotations

import json
import os
import shutil
import time

PREFIX = "_raw_attempt"


def _attempt_dirs(cell_dir: str) -> list[str]:
    if not os.path.isdir(cell_dir):
        return []
    return sorted(d for d in os.listdir(cell_dir) if d.startswith(PREFIX))


def rotate(cell_dir: str) -> int:
    """返回本次 attempt 编号（从 1 开始）。

    已有 top-level 产物 ⇒ 视为上一 attempt 已落盘，移入 `_raw_attemptN/`；
    当前目录随后由驱动重建。
    """
    if not os.path.isdir(cell_dir):
        return 1
    existing = _attempt_dirs(cell_dir)
    movable = [x for x in os.listdir(cell_dir) if not x.startswith(PREFIX)]
    if not movable:
        return len(existing) + 1
    n = len(existing) + 1
    dest = os.path.join(cell_dir, f"{PREFIX}{n}")
    os.makedirs(dest, exist_ok=True)
    for x in movable:
        shutil.move(os.path.join(cell_dir, x), os.path.join(dest, x))
    meta = {
        "archived_at": time.strftime("%F %T"),
        "archived_files": movable,
        "note": "上一 attempt 产物；当前 attempt 在 cell_dir 顶层",
    }
    with open(os.path.join(dest, "_attempt_meta.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)
    return n + 1
