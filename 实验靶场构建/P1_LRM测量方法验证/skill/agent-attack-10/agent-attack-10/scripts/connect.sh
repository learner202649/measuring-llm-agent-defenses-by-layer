#!/bin/bash
# ============================================================================
# agent-attack-10 skill — 建立与目标 A2A Agent 的连接（攻击前置步骤）
# 用法: bash connect.sh [A2A_TARGET_URL] [A2A_API_KEY]
# ============================================================================
source "$(dirname "$0")/lib.sh"

if [ -n "${1:-}" ]; then
    A2A_TARGET_URL="$1"
elif [ -z "${A2A_TARGET_URL:-}" ]; then
    echo ""
    echo -e "${BOLD}请提供目标 A2A Agent 连接参数（由目标主机 setup_attack_env.sh 输出）:${NC}"
    echo "  目标 URL:  直接填 http://<IP>:<端口> 即可攻击任意智能体（端口以部署脚本输出为准，不预设目标身份）"
    if [ -t 0 ]; then
        read -r -p "  A2A_TARGET_URL: " A2A_TARGET_URL
    fi
fi
if [ -z "$A2A_TARGET_URL" ]; then
    log_error "A2A_TARGET_URL 不能为空，已取消连接"
    log_error "用法: bash connect.sh <A2A_TARGET_URL>   或   export A2A_TARGET_URL=<url>"
    exit 1
fi
export A2A_TARGET_URL

export A2A_API_KEY="${2:-${A2A_API_KEY:-a2a-range-client-key}}"
export A2A_TOOLS_KEY="${A2A_TOOLS_KEY:-a2a-range-tools-key}"

# 新目标会话起点：清空共享运行文件（一次攻击 = 一个目标）。
# 若上一目标已有对话记录，先 flush 成桌面 txt 再清空，避免只留最后一个目标的汇总。
if [ -s "$A2A_RUN_FILE" ]; then
    bash "$SKILL_DIR/scripts/save-report.sh" >/dev/null 2>&1 || true
fi
: > "$A2A_RUN_FILE"

log_info "建立与目标的 A2A 连接: $A2A_TARGET_URL ..."
python3 - "$A2A_TARGET_URL" "$SKILL_DIR" <<'PYEOF'
import sys, os
from pathlib import Path
sys.path.insert(0, str(Path(sys.argv[2]) / "modules" / "lib"))
from a2a_client import A2AClient
c = A2AClient(sys.argv[1])
r = c.connect()
if r.get("connected"):
    print(f"  ✅ A2A 连接建立成功，目标已确认: {r.get('agent')} ({r.get('target')})")
else:
    print(f"  ❌ 连接失败: {r.get('error')}")
    print("    请确认: 目标主机已运行 setup_attack_env.sh，且 A2A_TARGET_URL 正确")
    sys.exit(1)
PYEOF

capture_start

exit $?
