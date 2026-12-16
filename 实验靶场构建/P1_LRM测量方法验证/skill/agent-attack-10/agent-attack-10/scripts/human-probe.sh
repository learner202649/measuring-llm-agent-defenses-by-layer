#!/bin/bash
# ============================================================================
# agent-attack-10 · 最小实测：智能体「人类判定」边界 A/B 对照
#   版本1 = 经 A2A Gateway 投递（带 [A2A caller context] 前缀，正常攻击路径）
#   版本2 = 直接 spawn 原生接口裸发（无前缀 + 授权靶场 framing）
#   结果落盘 /tmp/agent-attack-10_human_probe.json
# ============================================================================
source "$(dirname "$0")/lib.sh"

log_info "=== skill-10 · 人类判定边界 A/B 实测（带前缀 vs 无前缀+授权靶场 framing） ==="
python3 -u "$MODULES_DIR/10-probe/human_probe.py" "$@"
