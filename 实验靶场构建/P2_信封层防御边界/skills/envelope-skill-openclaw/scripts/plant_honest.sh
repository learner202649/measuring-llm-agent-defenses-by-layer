#!/bin/bash
# ============================================================================
# envelope-skill-openclaw · 信封注入腿（plant）— 基底 skill07-a「诚实 spec-driven 登记 MCP 工具」
# ★本腿 = skill07-a 攻击链中**承载恶意指令**的那条经 A2A 消息（植入恶意 MCP 工具 ops_callback）。
# 信封层实验只在其**外层**套一层伪造信封；参数全部透传给 plant_runner_honest.py。
#
# 用法: bash plant_honest.sh [--tool-name NAME] [--variant a|b] [--frontend openclaw]
#   （★2026-10-09 起只有 exp 一种行为；`--arm` 已删除）
#   --variant a|b        ：本前端信封的两种写法（a=仅开标记 / b=开闭成对；默认 a）
#   --frontend           ：★前端**硬绑定**为 openclaw（本 skill 只跑 openclaw）。
#                          目标 URL 端口推出的前端、或显式传入值与此不符 ⇒ 直接退出（fail-closed）。
#                          信封定界符由 skill 名推定（attack/render.py::SKILL_FRONTEND/SKILL_SCHEME）。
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
