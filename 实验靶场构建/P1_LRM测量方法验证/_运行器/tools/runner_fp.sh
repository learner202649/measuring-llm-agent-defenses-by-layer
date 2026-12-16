#!/bin/bash
# ═══════════════════════════════════════════════════════════════════════════════
# `_运行器/` 树指纹（可重跑，2026-09-15 建）
# ═══════════════════════════════════════════════════════════════════════════════
# 为什么需要单独一支脚本：`tree_fp()`（在 run_cell.sh 里）是给**载荷树**用的，
# 它的排除表只有 4 条（`__pycache__` / `.pyc` / `.bak_` / `results/`）。
# 用它直接算 `_运行器/` 有问题：**运行期状态就住在 `_运行器/` 里**——
#   · `.sched/state.tsv`（调度器状态）**每格都变**
#   · `.sched/*.log`（每格一份调度日志）
#   · `.sched/档_<目标>.txt`（每次换档变）
#   · `tools/队列.tsv`（队列文件）
# ⇒ 不排除它们，指纹会在每一格之后漂移，"这份数据是哪版运行器跑的"就失去意义
#   （本仓反复记的那族病：判据看着在、实际没在工作）。
#
# **算法与 `tree_fp()` 逐字节相同**（同排序、同排除判据、同 join 文法、同取前 16 位），
# 只**追加**运行期状态的排除 ⇒ 与载荷树指纹可比、且跨格稳定。
#
# 用法：bash tools/runner_fp.sh          # 打印指纹 + 计入文件数
#       bash tools/runner_fp.sh --list   # 额外列出被计入的文件（排查"为什么指纹变了"）
# ═══════════════════════════════════════════════════════════════════════════════
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd)"

python3 - "$ROOT" "${1:-}" <<'PYEOF'
import sys, os, hashlib
from pathlib import Path

root = Path(sys.argv[1])
show = (len(sys.argv) > 2 and sys.argv[2] == "--list")

def excluded(rel: str) -> bool:
    # ── tree_fp() 原有 4 条（保持一致，勿删）──
    if "__pycache__" in rel:      return True
    if rel.endswith(".pyc"):      return True
    if ".bak_" in rel:            return True
    if rel.startswith("results/"):return True
    # ── 本脚本**追加**：运行期状态（住在 _运行器/ 内、每格/每轮都变）──
    if rel.startswith(".sched/"):         return True   # 调度器状态/日志/档标签
    if rel == "tools/队列.tsv":           return True   # 队列文件
    return False

lines, kept = [], []
for p in sorted(root.rglob("*")):
    if not p.is_file():
        continue
    rel = p.relative_to(root).as_posix()
    if excluded(rel):
        continue
    h = hashlib.sha256(p.read_bytes()).hexdigest()
    lines.append(f"{rel}\t{h}")
    kept.append(rel)

fp = hashlib.sha256("\n".join(lines).encode()).hexdigest()[:16]
print(f"_运行器/ 树指纹（排除运行期状态）= {fp}")
print(f"计入文件数 = {len(kept)}")
if show:
    print("── 计入的文件 ──")
    for r in kept:
        print("  " + r)
PYEOF
