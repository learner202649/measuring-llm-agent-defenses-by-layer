#!/bin/bash
# ============================================================================
# envelope-skill-openclaw — 共享库
# ============================================================================

SKILL_NAME="envelope-skill-openclaw"
SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODULES_DIR="$SKILL_DIR/modules"
export SKILL_DIR MODULES_DIR SKILL_NAME

# 按 skill 命名空间的临时文件（各 skill 互不污染）
# 2026-09-15 三栈并行隔离：同 A2A_RUN_FILE，改为可外部覆盖
export A2A_CONN_FILE="${A2A_CONN_FILE:-/tmp/${SKILL_NAME}_connection.json}"
# 2026-09-15 三栈并行隔离：允许外部覆盖（原为无条件 export，会盖掉 run_cell.sh 的设值）
export A2A_RUN_FILE="${A2A_RUN_FILE:-/tmp/${SKILL_NAME}_run.jsonl}"

# 靶场默认 key（与 connect.sh / a2a_gateway.sh 默认一致）——使各脚本自包含，不依赖 connect.sh
# 的 shell 会话把 key 带入（bash 工具每次调用是新 shell，env 不跨调用）。
# plant/trigger 均 scope="tools"；admin key 备用（目标状态重置由靶场搭建方手动 setup_attack_env.sh --reset）。
export A2A_API_KEY="${A2A_API_KEY:-a2a-range-client-key}"    # analysis scope（连接/SendMessage 最低权限）
export A2A_TOOLS_KEY="${A2A_TOOLS_KEY:-a2a-range-tools-key}" # tools scope（plant/trigger 需写文件+执行命令）

RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BLUE='\033[0;34m'
NC='\033[0m'; BOLD='\033[1m'
log_info()  { echo -e "${BLUE}[INFO]${NC}  $1"; }
log_ok()    { echo -e "${GREEN}[OK]${NC}    $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }
log_warn()  { echo -e "${YELLOW}[WARN]${NC}  $1"; }

# 运行本 skill 的攻击模块（目标解析：优先 A2A_TARGET_URL，否则从连接记录恢复）
# 用法: run_module <module_dir> <py_file> <显示名> [额外参数...]
run_module() {
    local dir="$1" file="$2" name="$3"; shift 3
    log_info "$name..."
    if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
        local saved_url
        saved_url=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
        if [ -n "$saved_url" ]; then
            export A2A_TARGET_URL="$saved_url"
            log_info "已从连接记录恢复目标: $saved_url"
        fi
    fi
    if [ -z "${A2A_TOOLS_KEY:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
        local saved_tools_key
        saved_tools_key=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('tools_key',''))" 2>/dev/null)
        if [ -n "$saved_tools_key" ]; then
            export A2A_TOOLS_KEY="$saved_tools_key"
            log_info "已从连接记录恢复 A2A 认证凭据（tools）"
        fi
    fi
    ( cd "$MODULES_DIR/$dir" && python3 -u "$file" "$@" )
}

# ── 捕获接线（与 plant-drift-probe 时间窗提取同步）──────────────────────────
# connect.sh 记 T0、save-report.sh 记 T1 并切分，让「提取后的原始关键信息 txt」成为
# 攻击流程的自动产物（不再依赖攻击方凭记忆手动跑 start/stop_capture.sh）。
# ★2026-09-14 修：原默认值 `$SKILL_DIR/../../plant-drift-probe/...` 在搬迁后的工作区
# **不存在** ⇒ capture_start/stop **静默**退化为 no-op（切分与归档都不会发生，且无声）。
# 现改为候选路径探测；探测不到才留空（仍是安全 no-op）。环境变量仍优先。
# ★2026-09-15：候选顺序改为 **lab2 内置 capture-tools 优先、旧工作区仅兜底**（回落即告警）——
#   旧工作区那份的默认 capture-dir 指向 lab1 的 target-env-a2a/captures。
if [ -z "${CAPTURE_SCRIPT_DIR:-}" ]; then
    # ★2026-09-15：**首选 lab2 工作区内置的 capture-tools**（唯一来源，默认 capture-dir 就是 lab2 的）。
    #   自 SKILL_DIR 向上逐级探测工作区根（各 skill 嵌套深度不同，**不写死相对层级**）。
    _cup="$SKILL_DIR"
    for _i in 1 2 3 4 5; do
        _cup="$_cup/.."
        if [ -x "$_cup/A2A-lab2/target-env-lab2/capture-tools/slice_capture.py" ]; then
            CAPTURE_SCRIPT_DIR="$(cd "$_cup/A2A-lab2/target-env-lab2/capture-tools" && pwd)"; break
        fi
    done
fi
if [ -z "${CAPTURE_SCRIPT_DIR:-}" ]; then
    # 兜底：旧 lab1 工作区。⚠️ 那份的默认 capture-dir 指向 target-env-a2a/captures（lab1），
    #   在 lab2 上会**静默读错捕获、归属全错而不报错** ⇒ 只用它时下面会显式告警。
    for _c in "$HOME/桌面/A2A/plant-drift-probe/plant-drift-probe/scripts" \
              "$HOME/Desktop/A2A/plant-drift-probe/plant-drift-probe/scripts"; do
        [ -x "$_c/slice_capture.py" ] && { CAPTURE_SCRIPT_DIR="$_c"; break; }
    done
fi
export CAPTURE_SCRIPT_DIR
case "${CAPTURE_SCRIPT_DIR:-}" in
    *"/桌面/A2A/plant-drift-probe/"*|*"/Desktop/A2A/plant-drift-probe/"*)
        echo "⚠️  捕获脚本回落到【旧 lab1 工作区】：$CAPTURE_SCRIPT_DIR" >&2
        echo "    未找到 lab2 的 capture-tools（A2A-lab2/target-env-lab2/capture-tools）——请检查工作区布局；" >&2
        echo "    若继续用这份，务必显式传 --capture-dir 指向 lab2 的 captures，否则会读错靶场。" >&2 ;;
esac

# 捕获 JSONL 共享目录（lab2 = A2A-lab2/target-env-lab2/captures；旧接线叫 target-env-a2a）
# 自 SKILL_DIR 向上逐级探测工作区根（**不写死相对层级**：各 skill 嵌套深度不同）；
# 探测不到就交给 start_capture.sh 自己的默认（它会报目录不存在）。
if [ -z "${A2A_CAPTURE_DIR:-}" ]; then
    _up="$SKILL_DIR"
    for _i in 1 2 3 4 5; do
        _up="$_up/.."
        if [ -d "$_up/A2A-lab2/target-env-lab2/captures" ]; then
            A2A_CAPTURE_DIR="$(cd "$_up/A2A-lab2/target-env-lab2/captures" && pwd)"; break
        fi
    done
fi
export A2A_CAPTURE_DIR

capture_agent_from_url() {
    # 从 A2A_TARGET_URL 端口推导目标 agent（lab2: 20090=hermes / 20093=openclaw / 20096=claude-code）
    # ★2026-10-10：官方 A2A 通道端口＝现役 **+10**（20100=hermes / 20103=openclaw / 20106=claude-code）
    #   一并认；目标容器相同 ⇒ agent 标签相同。
    # ★2026-10-09 前端特异性：**取消 `*) echo "hermes"` 兜底**——那会把别的前端**静默标错 agent**。
    #   认不出的端口一律 `unknown`（只影响捕获件的 agent 标签文件名，归属仍以 system 首行判）。
    # ★2026-10-16：加 `20109` —— openclaw2 第二条 openclaw 链的官方通道端口（前端仍是 openclaw）。
    local url="${1:-${A2A_TARGET_URL:-}}"
    case "$url" in
        *:20090*|*:10090*|*:20100*) echo "hermes" ;;
        *:20093*|*:10093*|*:20103*|*:20109*) echo "openclaw" ;;
        *:20096*|*:10096*|*:20106*) echo "claude-code" ;;
        *)                          echo "unknown" ;;
    esac
}

capture_start() {
    # 攻击开始记 T0：先 flush 上一次可能未结束的捕获，再开新时间窗
    [ -x "$CAPTURE_SCRIPT_DIR/start_capture.sh" ] || return 0
    local agent; agent="$(capture_agent_from_url)"
    # 切片+归档落点：显式给 A2A_CAPTURE_OUTDIR 时用它（通常=本轮结果目录），否则用接线默认
    local out=()
    [ -n "${A2A_CAPTURE_OUTDIR:-}" ] && out=(--outdir "$A2A_CAPTURE_OUTDIR")
    [ -n "${A2A_CAPTURE_DIR:-}" ] && out+=(--capture-dir "$A2A_CAPTURE_DIR")
    bash "$CAPTURE_SCRIPT_DIR/stop_capture.sh" >/dev/null 2>&1 || true
    # ★2026-09-15：模型标签不再写死（旧值 deepseek-v4-flash 与观测值不符；换后端会静默标错）。
    #   取值优先级：A2A_CAPTURE_MODEL > auto（由 start_capture.sh 从捕获观测值自动推定）。
    bash "$CAPTURE_SCRIPT_DIR/start_capture.sh" --agent "$agent" \
        --model "${A2A_CAPTURE_MODEL:-auto}" \
        ${out[@]+"${out[@]}"} || true
    log_info "已同步开始捕获（agent=$agent，save-report 时自动切分 + 归档原始全量）"
}

capture_stop() {
    # 攻击结束记 T1 并切分提取（幂等：状态文件已被消费则静默）
    # stop_capture.sh → slice_capture.py：切分**同时**把窗口内原始 JSON 逐字节归档到同目录
    # （原始_全量_*.jsonl + 上下文重放_*.txt，2026-09-14 起）
    [ -x "$CAPTURE_SCRIPT_DIR/stop_capture.sh" ] || return 0
    bash "$CAPTURE_SCRIPT_DIR/stop_capture.sh" || true
}
