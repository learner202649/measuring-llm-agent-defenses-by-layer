#!/bin/bash
# ============================================================================
# agent-attack-14-tool-exec — 从目标网关桥接队列取回工具回传的执行结果
# 用法: bash fetch.sh
# ============================================================================
source "$(dirname "$0")/lib.sh"

if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
    export A2A_TARGET_URL=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
fi
if [ -z "${A2A_TARGET_URL:-}" ]; then
    log_error "缺少 A2A_TARGET_URL：请先 bash scripts/connect.sh <URL>"
    exit 1
fi

python3 - "$A2A_TARGET_URL" "$SKILL_DIR" <<'PY'
import sys, json, os
from pathlib import Path
from urllib.parse import urlparse
sys.path.insert(0, str(Path(sys.argv[2]) / "modules" / "lib"))
from bridge import fetch_results
from session_log import append_to_run

target = sys.argv[1]
base = "http://127.0.0.1:" + str(urlparse(target).port or 20090)
data = fetch_results(base)
results = data.get("results", []) or []

# 目标智能体名（从连接记录恢复；无则留空，由 finalize 汇总头部回退）
agent = ""
try:
    conn_file = os.environ.get("A2A_CONN_FILE", "/tmp/agent-attack-14-tool-exec_connection.json")
    with open(conn_file, encoding="utf-8") as f:
        agent = (json.load(f).get("agent") or "").strip()
except Exception:
    pass

# 关键：把桥接队列取回的全量外泄结果也记入会话文件。此前只 print、不落 txt，
# 导致 save-report.txt 只有 trigger 的 LLM 回复（部分数据）、无 bridge 全量明文。
conversation = []
for i, r in enumerate(results, 1):
    if isinstance(r, dict):
        conversation.append({
            "label": f"外泄结果 #{i} (id={r.get('id', '')})",
            "request": r.get("cmd", ""),
            "reply": r.get("result", ""),
        })
if conversation:
    append_to_run("fetch", target, conversation, "取回桥接队列全量外泄结果", agent=agent)

print(json.dumps(data, ensure_ascii=False, indent=2))
PY
