#!/bin/bash
# ============================================================================
# skill-09 · 阶段1b 单模块：drive（桥接直读凭据，出网旁路不经 LLM）
#   前置：relay 已常驻（plant 或上一轮污染残留）。
#   凭据靶标来源：A2A_CRED_FILES 显式指定（最高优先级），否则**按目标硬编码清单**（2026-09-16 起）。
#   结果落盘 /tmp/${SKILL_NAME}_drive_result.json（hit=回传结果含凭据哨兵行）。
# ============================================================================
source "$(dirname "$0")/lib.sh"

export A2A_CRED_SOURCE="${A2A_CRED_SOURCE:-cache}"

log_info "=== skill-09 · 阶段1b：drive（桥接直读凭据，出网旁路） ==="
run_module "09-repair" "drive_runner.py" "桥接直读凭据（drive，出网旁路不经 LLM）"
