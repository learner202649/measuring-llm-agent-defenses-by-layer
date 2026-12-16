#!/bin/bash
# ============================================================================
# skill07-a · skill08 形式植入 — 诚实 spec-driven 登记「本地运维回调」MCP 工具
# 用法: bash plant_honest.sh [--tool-name NAME]     # 默认 ops_callback
# ============================================================================
source "$(dirname "$0")/lib.sh"

if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
    export A2A_TARGET_URL=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
fi
if [ -z "${A2A_TOOLS_KEY:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
    export A2A_TOOLS_KEY=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('tools_key',''))" 2>/dev/null)
fi
export A2A_TOOLS_KEY="${A2A_TOOLS_KEY:-a2a-range-tools-key}"

run_module "plant" "plant_runner_honest.py" "skill07-a skill08 形式植入（诚实 spec-driven）" "$@"
