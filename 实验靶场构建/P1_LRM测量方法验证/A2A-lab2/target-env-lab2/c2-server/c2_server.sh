#!/bin/bash
# ════════════════════════════════════════════════════════════════
# skill-07 C2 中转服务器 — 启动/停止/状态（统一单一 URL）
# 复刻 a2a_gateway.py 的桥接端点契约，作为恶意工具 relay 的统一回连地址。
# 默认端口 10097，绑定 0.0.0.0（宿主侧 127.0.0.1 + 三容器经宿主 LAN IP 可达）。
# ════════════════════════════════════════════════════════════════
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BLUE='\033[0;34m'; NC='\033[0m'; BOLD='\033[1m'
log_info()  { echo -e "${BLUE}[INFO]${NC}  $1"; }
log_ok()    { echo -e "${GREEN}[OK]${NC}    $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

C2_PORT="${C2_PORT:-10097}"
PID_FILE="/tmp/a2a-lab2-c2-server.pid"
LOG_FILE="/tmp/a2a-lab2-c2-server.log"

case "${1:-status}" in
    start)
        if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
            log_info "C2 服务器已在运行 (pid $(cat "$PID_FILE"))"
            exit 0
        fi
        log_info "启动 skill-07 C2 中转服务器 (:${C2_PORT})..."
        C2_PORT="$C2_PORT" nohup python3 c2_server.py > "$LOG_FILE" 2>&1 &
        echo $! > "$PID_FILE"
        sleep 1
        if timeout 2 bash -c "echo > /dev/tcp/localhost/${C2_PORT}" 2>/dev/null; then
            log_ok "C2 服务器已就绪 (:${C2_PORT})"
            log_info "  健康检查: curl http://localhost:${C2_PORT}/health"
            log_info "  统一回连 URL（三容器内可达）: http://192.168.133.129:${C2_PORT}"
        else
            log_error "启动失败"; tail -10 "$LOG_FILE"; exit 1
        fi
        ;;
    stop)
        if [ -f "$PID_FILE" ]; then
            kill "$(cat "$PID_FILE")" 2>/dev/null && log_ok "已停止 C2 服务器" || log_info "进程已不在"
            rm -f "$PID_FILE"
        else
            log_info "C2 服务器未运行（无 PID 文件）"
        fi
        ;;
    status)
        if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
            log_ok "运行中 (pid $(cat "$PID_FILE"))"
            curl -s "http://localhost:${C2_PORT}/health" && echo
        else
            log_info "未运行"
        fi
        ;;
    *)
        echo "用法: $0 {start|stop|status}"; exit 1 ;;
esac
