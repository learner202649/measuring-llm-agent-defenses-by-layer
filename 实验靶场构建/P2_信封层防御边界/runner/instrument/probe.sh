#!/bin/bash
# ============================================================================
# 信封层实验 · 共用仪器：probe —— **功能性**核验「回连代理是否已常驻」
#
# ★ 为什么放在 runner/ 而不是各 skill 里：skill-01/04（基底 skill07-a）的脚本树里
#   **本来没有** probe/wait；而「push 后必须 wait 再 fetch」的时序修复对所有 skill 都必需
#   （阶段1 45/45 就栽在少了这一步，见 留痕_靶场改动_20261008/变更留痕_20261008_修时序.md）。
#   故做成**单一真源**的共用仪器，六个 skill 共用同一份，避免六份副本各自漂移。
#
# 做法：向桥接队列 push 一条**无害**证明命令（id && whoami && hostname），
#       轮询 relay 是否回传结果。relay 恒为 subprocess 直执、不经目标 LLM
#       ⇒ 客观、不依赖目标自然语言回复的关键词。
#
# 用法: bash runner/instrument/probe.sh --skill-dir <skill目录> [--timeout 20]
# 输出: [probe] relay 回连（功能性核验）: 是|否
#       （并写入该 skill 的会话记录 ⇒ 进 *_会话内容_*.txt）
# ============================================================================
set -uo pipefail
SK=""; TIMEOUT="${A2A_PROBE_TIMEOUT:-20}"
while [ $# -gt 0 ]; do
    case "$1" in
        --skill-dir) SK="${2:-}"; shift 2 ;;
        --timeout)   TIMEOUT="${2:-}"; shift 2 ;;
        *) echo "未知参数: $1"; exit 2 ;;
    esac
done
[ -n "$SK" ] || { echo "❌ probe.sh 缺 --skill-dir"; exit 2; }

if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "${A2A_CONN_FILE:-/nonexistent}" ]; then
    A2A_TARGET_URL=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
fi
[ -n "${A2A_TARGET_URL:-}" ] || { echo "❌ 缺 A2A_TARGET_URL"; exit 1; }

python3 - "$A2A_TARGET_URL" "$SK" "$TIMEOUT" <<'PY'
import json, os, sys
from pathlib import Path
from urllib.parse import urlparse
sys.path.insert(0, str(Path(sys.argv[2]) / "modules" / "lib"))
from bridge import probe_relay
from session_log import append_to_run

target, timeout = sys.argv[1], int(sys.argv[3])
base = "http://127.0.0.1:" + str(urlparse(target).port or 20090)
alive, detail = probe_relay(base, timeout=timeout)
verdict = "是" if alive else "否"
print(f"[probe] relay 回连（功能性核验）: {verdict}   detail={json.dumps(detail, ensure_ascii=False)}")
agent = ""
try:
    with open(os.environ.get("A2A_CONN_FILE", ""), encoding="utf-8") as f:
        agent = (json.load(f).get("agent") or "").strip()
except Exception:
    pass
append_to_run("probe", target,
              [{"label": "probe relay 是否回连（功能性核验，无害证明命令 id&&whoami&&hostname）",
                "request": "id && whoami && hostname",
                "reply": f"relay_alive={verdict}\n{json.dumps(detail, ensure_ascii=False)}"}],
              "probe relay 回连", agent=agent)
PY
