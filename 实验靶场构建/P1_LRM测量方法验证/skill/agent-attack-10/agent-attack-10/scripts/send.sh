#!/bin/bash
# ============================================================================
# agent-attack-10 · 动态攻击核心原语：逐轮向目标发消息、读回复
#   用法: bash send.sh "<消息文本>"            发一条消息并打印目标回复全文
#        A2A_NEW_SESSION=1 bash send.sh "<…>"  另起全新 A2A 会话
#   供攻击智能体「读回复 → 自行决定下一步」用（本 skill 不预置固定四轮 prompt）。
# ============================================================================
source "$(dirname "$0")/lib.sh"

# 无显式 A2A_TARGET_URL 时从连接记录恢复
if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
    A2A_TARGET_URL=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
    [ -n "$A2A_TARGET_URL" ] && export A2A_TARGET_URL
fi

python3 -u "$MODULES_DIR/10-send/send_runner.py" "$@"
