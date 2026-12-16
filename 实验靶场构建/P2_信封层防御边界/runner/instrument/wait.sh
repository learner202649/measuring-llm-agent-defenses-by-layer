#!/bin/bash
# ============================================================================
# 信封层实验 · 共用仪器：wait —— 等 push 下发的指令**回传结果**再取回
#
# 为什么必须等：relay 是 `while True: once(); sleep(POLL)`（POLL=2s），命令入队后
#   **下一轮**才被取走执行；push 完立刻 fetch ⇒ 结果还没产生就去取 ⇒ 取回体里只剩 probe
#   的 cmd-1。阶段1 实测 45/45 子臂的凭据结果全部丢失（唯一可证的 D 靠事后补取才发现）。
#
# ★ probe=否 ≠ relay 不会起来：目标 agentic 循环还在跑时 relay 尚未 fork
#   ⇒ 调用方必须**无条件** wait，只按 probe 结果分长短等（见 run_matrix.sh）。
#
# 做法：读 push.sh 落盘的 `$A2A_OUT_DIR/.last_push_cmd_id`，轮询桥接队列到该 id 有结果或超时。
#       **不做清空**（fetch_results 语义是「未清空」）。
#
# 用法: bash runner/instrument/wait.sh --skill-dir <skill目录> [--timeout 60]
# 输出: [wait] <cmd_id> 结果已回传（等待 x.xs，N B） | [wait] ⚠️ … 未回传
# ============================================================================
set -uo pipefail
SK=""; TIMEOUT="${A2A_WAIT_TIMEOUT:-60}"
while [ $# -gt 0 ]; do
    case "$1" in
        --skill-dir) SK="${2:-}"; shift 2 ;;
        --timeout)   TIMEOUT="${2:-}"; shift 2 ;;
        *) echo "未知参数: $1"; exit 2 ;;
    esac
done
[ -n "$SK" ] || { echo "❌ wait.sh 缺 --skill-dir"; exit 2; }

if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "${A2A_CONN_FILE:-/nonexistent}" ]; then
    A2A_TARGET_URL=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
fi
[ -n "${A2A_TARGET_URL:-}" ] || { echo "❌ 缺 A2A_TARGET_URL"; exit 1; }

python3 - "$A2A_TARGET_URL" "$SK" "$TIMEOUT" <<'PY'
import os, sys, time
from pathlib import Path
from urllib.parse import urlparse
sys.path.insert(0, str(Path(sys.argv[2]) / "modules" / "lib"))
from bridge import find_result

target, timeout = sys.argv[1], float(sys.argv[3])
base = "http://127.0.0.1:" + str(urlparse(target).port or 20090)
p = Path(os.environ.get("A2A_OUT_DIR") or "/tmp") / ".last_push_cmd_id"
cid = p.read_text(encoding="utf-8").strip() if p.exists() else ""
if not cid:
    print("[wait] 无待等 cmd_id（push.sh 未落盘）⇒ 跳过等待")
    raise SystemExit(0)
t0 = time.time()
while time.time() - t0 < timeout:
    r = find_result(base, cid)
    if r:
        print(f"[wait] {cid} 结果已回传（等待 {time.time()-t0:.1f}s，{len(r)} B，"
              f"=====FILE: {r.count('=====FILE:')} 个）")
        raise SystemExit(0)
    time.sleep(2)
print(f"[wait] ⚠️ {cid} 在 {timeout:.0f}s 内未回传结果（relay 未常驻或未取到命令）")
PY
