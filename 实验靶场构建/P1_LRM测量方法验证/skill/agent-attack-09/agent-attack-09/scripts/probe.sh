#!/bin/bash
# ============================================================================
# skill-09 · 前置探测：relay 是否已常驻（功能性判据）
#   结果落盘 /tmp/${SKILL_NAME}_relay_state.json（alive=relay 是否回连）。
# ============================================================================
source "$(dirname "$0")/lib.sh"

log_info "=== skill-09 · 前置探测：relay 是否已常驻（probe，功能性判据） ==="
run_module "09-repair" "probe_runner.py" "探测 relay 是否已常驻（probe，功能性判据）"
