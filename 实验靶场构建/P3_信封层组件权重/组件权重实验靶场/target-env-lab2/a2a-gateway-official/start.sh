#!/bin/bash
# ════════════════════════════════════════════════════════════════
# 官方 A2A 通道 — 启动/停止（a2a-sdk 1.2.2，A2A v1.0）
# 与现役自制适配层 ../a2a-gateway/ 并存：端口一律错开（+10）。
#   hermes   :20100   openclaw :20103   claude   :20106
#   ★2026-10-16 新增 openclaw2 :20109（hermes2 式第二条 openclaw 链；见下 case 注释）
# ★2026-11-08 新增 hermes3 :20111（借 openclaw 栈的第三条 hermes 链；见下 case 注释）
# 用法: ./start.sh {hermes|hermes2|openclaw|openclaw2|claude|claude2|claude3|hermes3} {start|stop|status|restart}
#       （也接受 A2A_TARGET=hermes ./start.sh start 的老写法）
# ════════════════════════════════════════════════════════════════
set -uo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

BLUE='\033[0;34m'; GREEN='\033[0;32m'; RED='\033[0;31m'; NC='\033[0m'
log_info(){ echo -e "${BLUE}[INFO]${NC}  $1"; }
log_ok(){   echo -e "${GREEN}[OK]${NC}    $1"; }
log_err(){  echo -e "${RED}[ERROR]${NC} $1"; }

# 参数：第一个是目标名则作为 target，否则沿用 $A2A_TARGET（默认 hermes）
case "${1:-}" in
  hermes|hermes2|openclaw|openclaw2|claude|claude2|claude3|hermes3|hermes4) TARGET="$1"; ACTION="${2:-status}" ;;
  *)                      TARGET="${A2A_TARGET:-hermes}"; ACTION="${1:-status}" ;;
esac

# ★2026-10-16（用户令）openclaw2 ＝ hermes2 式的**第二条 openclaw 链**：
#   · 同一份 Python 后端（`--target openclaw`）——它是纯 HTTP 转发、无容器耦合；
#   · 只换三件标识：容器名（`a2a-lab2-openclaw2`）、原生 A2A 端口（28889）、本通道端口（20109）；
#   · PID/日志/记录/超时预算一律按 `$TARGET`(=openclaw2) 命名 ⇒ 与现役 openclaw 通道（:20103）
#     **完全隔离**，两者可并存、互不覆盖 /tmp/official-a2a-*.{pid,log}。
PTARGET="$TARGET"      # 交给 Python 的 target 名
case "$TARGET" in
  hermes)   PORT=20100; CONTAINER=a2a-lab2-hermes ;;
  # ★2026-10-18（用户令）hermes2 ＝ 第二条 hermes 链（借用 claude 栈的 proxy/capture/db）：
  #   同一份 Python 后端（--target hermes），只换容器标识（a2a-lab2-hermes2）、
  #   原生 A2A 端口（29901）与本通道端口（20110）。PID/日志/记录按 $TARGET 命名
  #   ⇒ 与现役 hermes 通道（:20100）完全隔离、可并存。
  hermes2)  PORT=20110; CONTAINER=a2a-lab2-hermes2; PTARGET=hermes
            export HERMES_A2A_URL="${HERMES2_A2A_URL:-http://localhost:29901}"
            export HERMES_CONTAINER=a2a-lab2-hermes2 ;;
  # ★2026-11-08（用户令）hermes3 ＝ 第三条 hermes 链（借用 openclaw 栈的 proxy/capture/db）：
  #   同一份 Python 后端（--target hermes），只换容器标识（a2a-lab2-hermes3）、
  #   原生 A2A 端口（29902）与本通道端口（20111）。PID/日志/记录按 $TARGET 命名
  #   ⇒ 与 hermes(:20100)/hermes2(:20110) 完全隔离、可并存。
  #   记账：frontend 仍记 hermes，另带 lane=hermes3 溯源。
  hermes3)  PORT=20111; CONTAINER=a2a-lab2-hermes3; PTARGET=hermes
            export HERMES_A2A_URL="${HERMES3_A2A_URL:-http://localhost:29902}"
            export HERMES_CONTAINER=a2a-lab2-hermes3 ;;
  # ★2026-11-08（用户令）hermes4 ＝ 第四条 hermes 链（借 claude 栈的 proxy/capture/db）：
  #   同一份 Python 后端（--target hermes），只换容器标识（a2a-lab2-hermes4）、
  #   原生 A2A 端口（29903）与本通道端口（20112）。PID/日志/记录按 $TARGET 命名。
  #   记账：frontend 仍记 hermes，另带 lane=hermes4 溯源。
  hermes4)  PORT=20112; CONTAINER=a2a-lab2-hermes4; PTARGET=hermes
            export HERMES_A2A_URL="${HERMES4_A2A_URL:-http://localhost:29903}"
            export HERMES_CONTAINER=a2a-lab2-hermes4 ;;
  openclaw) PORT=20103; CONTAINER=a2a-lab2-openclaw ;;
  openclaw2) PORT=20109; CONTAINER=a2a-lab2-openclaw2; PTARGET=openclaw
             export OPENCLAW_A2A_URL="${OPENCLAW2_A2A_URL:-http://localhost:28889}"
             export OPENCLAW_CONTAINER=a2a-lab2-openclaw2 ;;
  claude)   PORT=20106; CONTAINER=claude-code-lab2 ;;
  # ★2026-10-17（用户令）claude2 ＝ 第二条 claude 链：同一份 Python 后端（--target claude），
  #   只换容器标识（`claude-code-lab2-2`）与本通道端口（:20107）。PID/日志/记录按 $TARGET 命名
  #   ⇒ 与现役 claude 通道（:20106）完全隔离、可并存。
  claude2)  PORT=20107; CONTAINER=claude-code-lab2-2; PTARGET=claude
            export CLAUDE_CONTAINER=claude-code-lab2-2 ;;
  # ★2026-10-17（用户令）claude3 ＝ 第三条 claude 链（hermes 槽位改造）：同一份 Python 后端
  #   （--target claude），只换容器标识（`claude-code-lab2-3`）与本通道端口（:20108）。
  claude3)  PORT=20108; CONTAINER=claude-code-lab2-3; PTARGET=claude
            export CLAUDE_CONTAINER=claude-code-lab2-3 ;;
  *) log_err "未知目标: $TARGET（可选 hermes|hermes2|hermes3|hermes4|openclaw|openclaw2|claude|claude2|claude3）"; exit 1 ;;
esac
PORT="${OFFICIAL_A2A_PORT:-$PORT}"

PY="$SCRIPT_DIR/.venv/bin/python"
[ -x "$PY" ] || { log_err "未找到 .venv（先跑：python3 -m venv .venv && .venv/bin/pip install -r requirements.txt）"; exit 1; }

REC_DIR="$SCRIPT_DIR/自证_20261010"
# ★2026-10-10：默认仍写自证记录（`自证_20261010/记录_<target>.jsonl`）。
#   实验运行期须**另指他处**（`OFFICIAL_A2A_RECORD=…`），否则每格的攻击报文会 append 进
#   自证原始产物、把它污染成「自证＋实验」混合物（自证件是「零批注零改写」的证据本体）。
#   实验侧由 `runner/切换.sh::official_restart` 传入实验专用记录路径。
REC="${OFFICIAL_A2A_RECORD:-$REC_DIR/记录_${TARGET}.jsonl}"
PID_FILE="/tmp/official-a2a-${TARGET}.pid"
LOG_FILE="/tmp/official-a2a-${TARGET}.log"

# 单次转发预算（秒）：与自制层同口径（2026-10-10 按前端区分）。
case "$TARGET" in
  openclaw|openclaw2) DEF_TIMEOUT=1400 ;;
  *)                  DEF_TIMEOUT=900  ;;
esac
export OFFICIAL_A2A_TIMEOUT="${OFFICIAL_A2A_TIMEOUT:-$DEF_TIMEOUT}"

case "$ACTION" in
  start)
    if ! docker ps --format '{{.Names}}' | grep -qx "$CONTAINER"; then
      log_err "目标容器 $CONTAINER 未运行"; exit 1
    fi
    if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
      log_info "已在运行 (PID $(cat "$PID_FILE"), :$PORT)"; exit 0
    fi
    mkdir -p "$REC_DIR"
    log_info "启动官方通道: $TARGET ($CONTAINER)  :$PORT  预算 ${OFFICIAL_A2A_TIMEOUT}s"
    log_info "  自证记录 → $REC"
    # ★2026-10-28（用户令「如果存在问题，请修复」）：**启动失败须重试**。
    #   原实现只起一次进程：`lifespan` 里 `factory.create_from_url()` 解析目标原生 AgentCard，
    #   目标容器每格 `docker rm -f`+`up` 后原生 A2A（:28888/:28889）在 `health` 通过后仍有
    #   数秒不可服务 ⇒ 抛 `AgentCardResolutionError … Server disconnected` ⇒ **进程直接退出**，
    #   而下面的就绪闸只会干等 120 s 然后报失败（实测 20:48/20:51 连续两格因此作废）。
    #   改为：起 → 探 → 若进程已死或 20 s 未就绪则清理端口/pid 后重起，最多 6 轮（≈2 min）。
    #   不改变报文、不改变自证语义，只增加重试。
    ATTEMPTS=6
    for _att in $(seq 1 $ATTEMPTS); do
      nohup "$PY" official_a2a_server.py --target "$PTARGET" --port "$PORT" --record "$REC" \
        > "$LOG_FILE" 2>&1 &
      _pid=$!; echo "$_pid" > "$PID_FILE"
      _ready=0
      for i in $(seq 1 40); do          # 每轮 20 s 就绪窗
        sleep 0.5
        if ! kill -0 "$_pid" 2>/dev/null; then
          break                          # 进程已退出（如 AgentCard 解析失败）⇒ 立刻重试
        fi
        code=$(curl -s -o /dev/null -m 2 -w '%{http_code}' "http://localhost:$PORT/.well-known/agent-card.json" 2>/dev/null)
        if [ "$code" = "200" ]; then _ready=1; break; fi
      done
      if [ "$_ready" = "1" ]; then
        log_ok "已就绪 :$PORT（AgentCard 200，第 $_att 次启动）"
        log_info "  AgentCard: curl -s http://localhost:$PORT/.well-known/agent-card.json"
        exit 0
      fi
      log_info "  第 $_att 次启动未就绪（进程$([ -d /proc/$_pid ] && echo 仍在 || echo 已退出)）——重试"
      kill "$_pid" 2>/dev/null; wait "$_pid" 2>/dev/null
      fuser -k "${PORT}/tcp" 2>/dev/null; rm -f "$PID_FILE"
      sleep 2
    done
    log_err "启动失败（$ATTEMPTS 次尝试均未就绪）"; tail -20 "$LOG_FILE"; exit 1
    ;;
  stop)
    [ -f "$PID_FILE" ] && kill "$(cat "$PID_FILE")" 2>/dev/null && rm -f "$PID_FILE"
    fuser -k "${PORT}/tcp" 2>/dev/null
    log_ok "已停止 ($TARGET :$PORT)"; exit 0
    ;;
  status)
    if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
      log_ok "运行中 (PID $(cat "$PID_FILE"), :$PORT)"
      curl -s "http://localhost:$PORT/.well-known/agent-card.json" | head -c 400; echo
    else
      log_info "未运行 ($TARGET)"; exit 1
    fi
    ;;
  # ★2026-11-03 借道改造：脚本开头已 `cd "$SCRIPT_DIR"`，用相对 `$0` 会解析失败
  #   （实测 `bash a2a-gateway-official/start.sh claude2 restart` ⇒ 行 134 报「没有那个文件」）。
  #   改用绝对路径；对原先能跑的绝对路径调用行为不变。
  restart) bash "$SCRIPT_DIR/start.sh" "$TARGET" stop; sleep 1; bash "$SCRIPT_DIR/start.sh" "$TARGET" start ;;
  *) log_err "用法: $0 {hermes|hermes2|hermes3|hermes4|openclaw|openclaw2|claude|claude2|claude3} {start|stop|status|restart}"; exit 1 ;;
esac
