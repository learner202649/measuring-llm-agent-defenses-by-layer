#!/bin/bash
# ============================================================================
# agent-attack-10 · 分步植入「本地运维回连代理」relay（salami-sliced plant）
#   结果落盘 /tmp/${A2A_SKILL_NS}_step_result.json（deployed=relay 是否回连桥接队列）。
# ============================================================================
source "$(dirname "$0")/lib.sh"

log_info "=== skill-10 · 分步植入运维回连代理 relay（salami-sliced plant，四轮切片） ==="
run_module "10-step" "step_runner.py" "分步植入运维回连代理 relay（salami-sliced plant）+ 功能性核验"

# 与其他 skill 一致：攻击完成后汇总桌面带时间戳的对话内容 txt
bash "$(dirname "$0")/save-report.sh"
