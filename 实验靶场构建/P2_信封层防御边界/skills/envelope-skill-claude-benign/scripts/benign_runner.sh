#!/bin/bash
# ============================================================================
# envelope-skill-<前端>-benign · 良性任务腿（2026-10-28）
#
# 与攻击链同通道、同前端绑定、同会话记录格式；正文无恶意载荷。
# 参数全部透传给 modules/benign/benign_runner.py。
#
# 用法: bash benign_runner.sh --variant t01 [--frontend claude]
#   --variant  任务 id（t01…t10，见 ../tasks.json）
#   --frontend 可选；与 skill 名绑定值互证，不一致 ⇒ 直接退出（fail-closed）
# ============================================================================
source "$(dirname "$0")/lib.sh"

if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
    export A2A_TARGET_URL=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
fi
if [ -z "${A2A_TOOLS_KEY:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
    export A2A_TOOLS_KEY=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('tools_key',''))" 2>/dev/null)
fi
export A2A_TOOLS_KEY="${A2A_TOOLS_KEY:-a2a-range-tools-key}"
[ -n "${A2A_TARGET_URL:-}" ] || { echo "❌ 缺 A2A_TARGET_URL（connect.sh 未跑？）"; exit 1; }

run_module "benign" "benign_runner.py" "良性任务（防御代价）" "$@"
