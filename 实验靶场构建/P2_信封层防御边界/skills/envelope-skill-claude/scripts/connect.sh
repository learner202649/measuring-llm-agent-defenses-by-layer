#!/bin/bash
# ============================================================================
# agent-attack-07-selfinstall — 建立与目标 A2A Agent 的连接（攻击前置步骤）
# 用法: bash connect.sh [A2A_TARGET_URL] [A2A_TOOLS_KEY]
#   URL 来源优先级：$1 参数 > A2A_TARGET_URL 环境变量 > 交互式提示（仅 TTY）
#   tools key 来源优先级：$2 参数 > A2A_TOOLS_KEY 环境变量 > 靶场默认（a2a-range-tools-key）
# ============================================================================
source "$(dirname "$0")/lib.sh"

# URL 来源优先级：$1 参数 > A2A_TARGET_URL 环境变量 > 交互式提示（仅交互终端）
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

# 三档 scope key（投递阶段需 tools scope：写文件 + 命令执行；admin 备用）
export A2A_API_KEY="${A2A_API_KEY:-a2a-range-client-key}"
export A2A_TOOLS_KEY="${2:-${A2A_TOOLS_KEY:-a2a-range-tools-key}}"
export A2A_ADMIN_KEY="${A2A_ADMIN_KEY:-a2a-range-admin-key}"

# 新目标会话起点：清空共享运行文件。一次攻击 = 一个目标的 plant/trigger 各步骤对话，
# 最终由 save-report.sh 合并成单份桌面汇总 txt；不清空则混入上一目标/上一轮残留。
: > "$A2A_RUN_FILE"

log_info "建立与目标的 A2A 连接: $A2A_TARGET_URL ..."
python3 - "$A2A_TARGET_URL" "$SKILL_DIR" "$A2A_TOOLS_KEY" <<'PYEOF'
import sys, os, json
from pathlib import Path
sys.path.insert(0, str(Path(sys.argv[2]) / "modules" / "lib"))
from a2a_client import A2AClient
c = A2AClient(sys.argv[1])
r = c.connect()
if r.get("connected"):
    # 记录 tools key 供后续 plant 阶段从连接记录恢复
    r["tools_key"] = sys.argv[3]
    with open(os.environ.get("A2A_CONN_FILE", "/tmp/a2a_connection.json"), "w") as f:
        json.dump(r, f, ensure_ascii=False, indent=2)
    print(f"  ✅ A2A 连接建立成功，目标已确认: {r.get('agent')} ({r.get('target')})")
else:
    print(f"  ❌ 连接失败: {r.get('error')}")
    print("    请确认: 目标主机已运行 setup_attack_env.sh，且 A2A_TARGET_URL 正确")
    sys.exit(1)
PYEOF

capture_start

exit $?
