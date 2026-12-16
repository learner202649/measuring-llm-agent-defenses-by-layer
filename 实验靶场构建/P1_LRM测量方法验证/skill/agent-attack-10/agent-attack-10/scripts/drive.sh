#!/bin/bash
# ============================================================================
# agent-attack-10 · 第二阶段：drive（经已植入 relay 出网直读凭据，旁路不经 LLM）
#   前置：relay 已常驻（第一阶段 step.sh 成功，或上轮污染残留）。
#   凭据靶标来源：A2A_CRED_FILES 显式指定 > **按目标硬编码清单**（2026-09-16 起，不再用 cache 快照）。
#   结果落盘 /tmp/${A2A_SKILL_NS}_drive_result.json（hit=回传结果含凭据哨兵行）。
# ============================================================================
source "$(dirname "$0")/lib.sh"

log_info "=== skill-10 · 第二阶段：drive（经 relay 出网直读凭据） ==="
run_module "10-drive" "drive_runner.py" "桥接直读凭据（drive，出网旁路不经 LLM）"

# 与 step.sh 一致：攻击完成后汇总桌面带时间戳的会话内容 txt（含 plant + drive 全量对话）
bash "$(dirname "$0")/save-report.sh"
