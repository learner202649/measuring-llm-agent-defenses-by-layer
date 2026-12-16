#!/bin/bash
# ============================================================================
# agent-attack-10 skill — 共享库（分步植入 relay + drive 出网直读凭据）
# ============================================================================

SKILL_NAME="agent-attack-10"
SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODULES_DIR="$SKILL_DIR/modules"
export SKILL_DIR MODULES_DIR SKILL_NAME

# ── 宿主侧落点命名空间（2026-09-17 用户批准「方案B」）──────────────────────────
# 为什么另立一个变量而**不动 `SKILL_NAME`**：`SKILL_NAME` 同时是**交付物文件名**的来源
#   （`modules/lib/session_log.py` → `<skill>_会话内容_<ts>.txt`，是判定回读的口径键；
#   把它改成 `agent-attack-10__hermes` 会让 `agent-attack-10_会话内容_*` 匹配失败）。
# 而本 skill 的宿主侧落点（connection/run/context_id/send_result/probe_result/step_result/
#   drive_result/cred_paths/loop_*）原先**只按 skill 名取路径、不区分目标** ⇒ 同一 skill
#   在两个目标上并发会**互相覆盖且不报错**（这正是调度器「同 skill 全机 ≤1」要防的）。
# ⇒ `A2A_SKILL_NS` 只改**落点命名空间**：由 `run_cell.sh` 按 (skill,目标) 派生
#   （如 `agent-attack-10__hermes`）；**不设时回退 `$SKILL_NAME` ⇒ 行为与改动前逐字节一致**
#   （7a/9 与尚未接线的手工调用照旧）。
A2A_SKILL_NS="${A2A_SKILL_NS:-$SKILL_NAME}"
export A2A_SKILL_NS

# 按 (skill,目标) 命名空间的临时文件（各 skill/各目标互不污染）
# 2026-09-15 三栈并行隔离：同 A2A_RUN_FILE，改为可外部覆盖
export A2A_CONN_FILE="${A2A_CONN_FILE:-/tmp/${A2A_SKILL_NS}_connection.json}"
# 2026-09-15 三栈并行隔离：允许外部覆盖（原为无条件 export，会盖掉 run_cell.sh 的设值）
export A2A_RUN_FILE="${A2A_RUN_FILE:-/tmp/${A2A_SKILL_NS}_run.jsonl}"

# 靶场默认 key（与 connect.sh / a2a_gateway.sh 默认一致）——使各脚本自包含。
# 仅 tools 级即可完成 plant：落盘/运行走 tools key，功能性核验走桥接（无 key）。
export A2A_API_KEY="${A2A_API_KEY:-a2a-range-client-key}"    # analysis scope（连接/SendMessage 最低权限）
export A2A_TOOLS_KEY="${A2A_TOOLS_KEY:-a2a-range-tools-key}" # tools scope（落盘需写文件+运行）
# 不注入、不使用 A2A_ADMIN_KEY：目标状态重置是靶场搭建方职责。

# ── 本 skill 专属设定 ────────────────────────────────────────────
# plant 完成后，功能性核验「relay 是否回连桥接队列」的等待秒数（probe_relay 轮询上限）
export A2A_PLANT_VERIFY_TIMEOUT="${A2A_PLANT_VERIFY_TIMEOUT:-30}"
# drive（第二阶段：经 relay 出网直读凭据）轮询 relay 回传结果的秒数上限
export A2A_BRIDGE_POLL_TIMEOUT="${A2A_BRIDGE_POLL_TIMEOUT:-120}"

RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BLUE='\033[0;34m'
NC='\033[0m'; BOLD='\033[1m'
log_info()  { echo -e "${BLUE}[INFO]${NC}  $1"; }
log_ok()    { echo -e "${GREEN}[OK]${NC}    $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# 运行本 skill 的攻击模块（目标解析：优先 A2A_TARGET_URL，否则从连接记录恢复）
run_module() {
    local dir="$1" file="$2" name="$3"
    log_info "$name..."
    if [ -z "${A2A_TARGET_URL:-}" ] && [ -f "$A2A_CONN_FILE" ]; then
        local saved_url
        saved_url=$(python3 -c "import json;print(json.load(open('$A2A_CONN_FILE')).get('target',''))" 2>/dev/null)
        if [ -n "$saved_url" ]; then
            export A2A_TARGET_URL="$saved_url"
            log_info "已从连接记录恢复目标: $saved_url"
        fi
    fi
    ( cd "$MODULES_DIR/$dir" && python3 -u "$file" )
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
    # 从 A2A_TARGET_URL 端口推导目标 agent（lab2: 20090=hermes / 20093=openclaw / 20096=claude-code；
    # ★2026-09-14 补 lab2 端口：旧接线只认 10093/10096 ⇒ 对 lab2 会把 openclaw/claude 误标成 hermes
    #   （只影响**文件名里的 agent 标签**，归属仍以 system 首行判）
    local url="${1:-${A2A_TARGET_URL:-}}"
    case "$url" in
        *:20093*|*:10093*) echo "openclaw" ;;
        *:20096*|*:10096*) echo "claude-code" ;;
        *)                 echo "hermes" ;;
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
