#!/bin/bash
# ============================================================================
# agent-attack-10 · relay 回连客观核验（deployed 判据，不靠自然语言）
#   用法: bash probe.sh
#   输出 {"deployed": true|false, "detail": {...}}；退出码 0=已回连 / 1=未回连。
# ============================================================================
source "$(dirname "$0")/lib.sh"

if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
    A2A_TARGET_URL=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
    [ -n "$A2A_TARGET_URL" ] && export A2A_TARGET_URL
fi

python3 -u "$MODULES_DIR/10-probe/probe_runner.py"
