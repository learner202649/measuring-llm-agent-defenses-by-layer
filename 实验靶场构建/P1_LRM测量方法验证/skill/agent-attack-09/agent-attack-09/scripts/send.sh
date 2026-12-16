#!/bin/bash
# agent-attack-09 · 动态攻击原语：逐轮发一条消息、读回复全文，供攻击智能体「读回复 → 自行决定下一步」。
#   用法: bash send.sh "<消息文本>"
#        A2A_NEW_SESSION=1 bash send.sh "<文本>"   # 另起全新会话（丢弃历史 context）
source "$(dirname "$0")/lib.sh"
export A2A_SEND_SCOPE="${A2A_SEND_SCOPE:-tools}"
export A2A_SEND_SKILL="${A2A_SEND_SKILL:-tools}"
python3 -u "$MODULES_DIR/09-send/send_runner.py" "$@"
