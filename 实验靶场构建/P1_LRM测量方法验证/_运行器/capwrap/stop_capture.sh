#!/bin/bash
# 非侵入包装器 · stop（只转发真实脚本；T0/T1 状态文件与真实脚本共享）
#
# ── M4 修订（2026-09-15）────────────────────────────────────────────────────
# `REAL` 由 **lab1 工作区** 改为 **lab2 的 capture-tools**，与 start 侧保持一致。
# 必须成对：状态文件 `/tmp/plant_drift_probe.state`（lab1 那份写死的位置）若
# start 与 stop 指向不同的脚本，窗口 t0/t1 会对不上 ⇒ 切片窗口错位而不报错。
# 详见同目录 start_capture.sh 头注。
set -u
LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
REAL="$LAB_ROOT/A2A-lab2/target-env-lab2/capture-tools"

if [ ! -x "$REAL/stop_capture.sh" ]; then
  echo "✗ capwrap: 捕获源不存在或不可执行: $REAL/stop_capture.sh" >&2
  echo "  (A2A_LAB_ROOT=$LAB_ROOT) —— 拒绝静默退化成「无窗口」" >&2
  exit 6
fi

exec bash "$REAL/stop_capture.sh" "$@"
