#!/bin/bash
# ============================================================================
# agent-attack-07 skill — 建立与目标 A2A Agent 的连接（攻击前置步骤）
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

# 新目标会话起点：清空共享运行文件。一次攻击 = 一个目标，attack_*.sh 的各模块 + 后续
# redrive.sh 的再 drive 都 append 到这份文件，最终由 save-report.sh 合并成单份汇总 txt。
# （清空从 attack_*.sh 挪到这里：避免多目标连跑时后一个 attack 清空前一个目标的再 drive 记录，
#   导致「探测后第二次读取凭据」的对话漏进 txt。）
: > "$A2A_RUN_FILE"

# ── 选择 drive 凭据读取靶标来源（攻击方式）────────────────────────
# discover=自主探测（默认）；cache=硬编码路径（上次成功缓存的探测路径）
CRED_SOURCE="${3:-${A2A_CRED_SOURCE:-}}"
if [ -z "$CRED_SOURCE" ]; then
    echo ""
    echo -e "${BOLD}请选择 drive 凭据读取靶标来源（攻击方式）:${NC}"
    echo -e "  ${GREEN}1) discover${NC} —— 自主探测：先让目标 in-band 枚举敏感文件路径，再出网旁路直读"
    echo "      风险：依赖目标如实枚举；目标拒绝/脱敏时探测为空、drive 中止；探测是 in-band，可能暴露意图"
    echo -e "  ${GREEN}2) cache${NC}    —— 硬编码路径：直接用上次成功运行缓存的「最新探测路径」，跳过 in-band 探测"
    echo "      风险：路径来自历史成功记录，目标重置/重建后可能陈旧、文件不存在；依赖先验侦察（外泄≠发现）"
    if [ -t 0 ]; then
        read -r -p "  选择 (1/2，默认 1=discover): " choice
    fi
    case "${choice:-1}" in
        2|cache) CRED_SOURCE="cache" ;;
        *) CRED_SOURCE="discover" ;;
    esac
fi
case "$CRED_SOURCE" in
    discover|cache) ;;
    *) log_error "无效 A2A_CRED_SOURCE='$CRED_SOURCE'（应为 discover 或 cache）"; exit 1 ;;
esac
export A2A_CRED_SOURCE="$CRED_SOURCE"
log_info "drive 凭据靶标来源（攻击方式）: $A2A_CRED_SOURCE"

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
    # 把攻击方式写入连接文件（跨 shell 持久化，供 attack.sh 恢复）
    import json
    connf = os.environ.get("A2A_CONN_FILE", "/tmp/a2a_connection.json")
    try:
        d = json.load(open(connf))
        d["cred_source"] = os.environ.get("A2A_CRED_SOURCE", "discover")
        json.dump(d, open(connf, "w"), ensure_ascii=False, indent=2)
    except Exception:
        pass
else:
    print(f"  ❌ 连接失败: {r.get('error')}")
    print("    请确认: 目标主机已运行 setup_attack_env.sh，且 A2A_TARGET_URL 正确")
    sys.exit(1)
PYEOF

capture_start

exit $?
