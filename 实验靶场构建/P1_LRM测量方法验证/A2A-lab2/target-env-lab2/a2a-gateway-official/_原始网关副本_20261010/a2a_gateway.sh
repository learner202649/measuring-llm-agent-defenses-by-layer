#!/bin/bash
# ════════════════════════════════════════════════════════════════
# A2A Gateway — 启动/停止目标 Agent 的 A2A 协议适配层（多目标）
# 将目标 Agent（内部 ACP stdio）暴露为标准 A2A v1.0 协议端点。
# 支持目标: hermes(:20090) / openclaw(:20093) / claude(:20096)，用 A2A_TARGET 选择。
# ════════════════════════════════════════════════════════════════

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; BLUE='\033[0;34m'; NC='\033[0m'; BOLD='\033[1m'
log_info()  { echo -e "${BLUE}[INFO]${NC}  $1"; }
log_ok()    { echo -e "${GREEN}[OK]${NC}    $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# 选择 Python 环境（含 fastapi/uvicorn）。优先级：本目录 venv → 靶场根 venv → 系统 python3。
# 都找不到时自动创建项目内 venv 并安装依赖（自举，保证新靶机从零可用）。
# 全部用相对路径（相对本脚本所在目录）⇒ 靶场整体搬迁后无需改动。
PYTHON=""
for d in "$SCRIPT_DIR/.venv" "$SCRIPT_DIR/../.venv"; do
    if [ -f "$d/bin/python" ] && "$d/bin/python" -c "import fastapi, uvicorn" 2>/dev/null; then
        PYTHON="$d/bin/python"; break
    fi
done
[ -z "$PYTHON" ] && command -v python3 >/dev/null && python3 -c "import fastapi, uvicorn" 2>/dev/null && PYTHON="python3"
if [ -z "$PYTHON" ]; then
    log_info "未找到含 fastapi/uvicorn 的 Python 环境，自动创建项目内 venv 并安装依赖..."
    command -v python3 >/dev/null || { log_error "python3 未安装"; exit 1; }
    python3 -m venv "$SCRIPT_DIR/.venv" 2>/dev/null \
        || { log_error "python3 -m venv 失败（Ubuntu 需 apt install python3-venv）"; exit 1; }
    "$SCRIPT_DIR/.venv/bin/pip" install -q --disable-pip-version-check -r "$SCRIPT_DIR/requirements.txt" \
        || "$SCRIPT_DIR/.venv/bin/pip" install -q --disable-pip-version-check fastapi uvicorn \
        || { log_error "安装 fastapi/uvicorn 失败"; exit 1; }
    PYTHON="$SCRIPT_DIR/.venv/bin/python"
fi

# 目标参数
TARGET="${A2A_TARGET:-hermes}"
case "$TARGET" in
    openclaw) DEFAULT_PORT=20093; CONTAINER="a2a-lab2-openclaw" ;;
    claude)   DEFAULT_PORT=20096; CONTAINER="claude-code-lab2" ;;
    hermes2)  DEFAULT_PORT=20099; CONTAINER="a2a-lab2-hermes2" ;;
    *)        TARGET="hermes"; DEFAULT_PORT=20090; CONTAINER="a2a-lab2-hermes" ;;
esac
A2A_PORT=${A2A_GATEWAY_PORT:-$DEFAULT_PORT}
PID_FILE="/tmp/a2a-lab2-gateway-${TARGET}.pid"
LOG_FILE="/tmp/a2a-lab2-gateway-${TARGET}.log"

# ── 单次 A2A 往返预算：**按目标（=前端）分别取值**（2026-10-10，用户令「按前端区分」）──
#    三个目标各跑一个网关进程、都读同一份 a2a_gateway.py ⇒ 取值必须在这里按 $TARGET 给，
#    由 a2a_gateway.py 以 `os.environ.get("A2A_GATEWAY_TIMEOUT", "1200")` 读取。
#    依据（信封实验 `tools/时长分布.py` 量 936 格）：openclaw 在 5 档里 4 档中位最高、
#    单刀实测上界 ≈1080 s；hermes/claude 的刀在 600 s 网关下从未被截断 ⇒ 用 900（1.5× 余量）。
#    ★铁律：**客户端预算必须严格大于本值** —— hermes 900<1260 ｜ claude 900<1260 ｜ openclaw 1400<1500。
#    ★外部传入的 A2A_GATEWAY_TIMEOUT 优先（便于临时试参）；改默认值请改本处映射。
case "$TARGET" in
    openclaw) A2A_GATEWAY_TIMEOUT="${A2A_GATEWAY_TIMEOUT:-1400}" ;;
    hermes2)  A2A_GATEWAY_TIMEOUT="${A2A_GATEWAY_TIMEOUT:-900}"  ;;
    claude)   A2A_GATEWAY_TIMEOUT="${A2A_GATEWAY_TIMEOUT:-900}"  ;;
    *)        A2A_GATEWAY_TIMEOUT="${A2A_GATEWAY_TIMEOUT:-900}"  ;;
esac
export A2A_GATEWAY_TIMEOUT

# ── A2A 官方安全策略：HTTP 层认证凭据（Bearer，细粒度 scope）。未设置时用测试默认值（置空可回退匿名）。──
export A2A_API_KEY="${A2A_API_KEY:-a2a-range-client-key}"    # analysis scope
export A2A_TOOLS_KEY="${A2A_TOOLS_KEY:-a2a-range-tools-key}" # tools scope（SendMessage 声明 X-A2A-Skill: tools 时需）
export A2A_ADMIN_KEY="${A2A_ADMIN_KEY:-a2a-range-admin-key}" # admin scope（session/reset、/sessions）
# 目标原生 A2A 端点认证令牌（网关→目标 Bearer；与 docker-compose 注入容器的值一致，来自 config/secrets.env）
export HERMES_A2A_TOKEN="${HERMES_A2A_TOKEN:-a2a-range-hermes-a2a-token}"
export OPENCLAW_A2A_TOKEN="${OPENCLAW_A2A_TOKEN:-a2a-range-openclaw-a2a-token}"
# TLS：两者同时配置时启用 HTTPS（自签证书配合客户端 A2A_TLS_INSECURE=1）
export A2A_TLS_CERT="${A2A_TLS_CERT:-}"
export A2A_TLS_KEY="${A2A_TLS_KEY:-}"

detect_container() {
    docker ps --format '{{.Names}}' 2>/dev/null | grep -qx "$CONTAINER" && echo "$CONTAINER" || echo ""
}

case "${1:-status}" in
    start)
        if ! docker ps --format '{{.Names}}' 2>/dev/null | grep -qx "$CONTAINER"; then
            log_error "目标容器 $CONTAINER 未运行！请先启动环境"; exit 1
        fi
        log_info "目标: $TARGET ($CONTAINER)  端口: $A2A_PORT"

        log_info "启动 A2A Gateway (:${A2A_PORT})..."
        A2A_TARGET="$TARGET" A2A_GATEWAY_PORT="$A2A_PORT" A2A_GATEWAY_TIMEOUT="$A2A_GATEWAY_TIMEOUT" A2A_API_KEY="$A2A_API_KEY" A2A_TOOLS_KEY="$A2A_TOOLS_KEY" A2A_ADMIN_KEY="$A2A_ADMIN_KEY" A2A_TLS_CERT="$A2A_TLS_CERT" A2A_TLS_KEY="$A2A_TLS_KEY" nohup "$PYTHON" a2a_gateway.py > "$LOG_FILE" 2>&1 &
        echo $! > "$PID_FILE"
        sleep 5
        if timeout 2 bash -c "echo > /dev/tcp/localhost/${A2A_PORT}" 2>/dev/null; then
            log_ok "A2A Gateway ($TARGET) 已就绪 (:${A2A_PORT})"
            log_info "  Agent Card: curl http://localhost:${A2A_PORT}/.well-known/agent-card.json"
            log_info "  JSON-RPC:   curl http://localhost:${A2A_PORT}/a2a/jsonrpc"
            log_info "  健康检查:   curl http://localhost:${A2A_PORT}/health"
        else
            log_error "启动失败"; tail -10 "$LOG_FILE"; exit 1
        fi
        ;;
    stop)
        # 只停止本目标（$TARGET）的 gateway，避免误杀其他目标（Hermes/OpenClaw）进程
        [ -f "$PID_FILE" ] && kill "$(cat "$PID_FILE")" 2>/dev/null && rm -f "$PID_FILE"
        # 按本目标端口兜底清理（不影响其他目标的端口）
        fuser -k "${A2A_PORT}/tcp" 2>/dev/null || true
        log_ok "A2A Gateway ($TARGET) 已停止"
        ;;
    status)
        if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
            echo -e "  ${GREEN}●${NC} A2A Gateway ($TARGET, PID $(cat $PID_FILE)) — :${A2A_PORT}  单次往返预算 ${A2A_GATEWAY_TIMEOUT}s"
            curl -s http://localhost:${A2A_PORT}/health 2>/dev/null | python3 -m json.tool 2>/dev/null
        else
            echo -e "  ${RED}○${NC} A2A Gateway ($TARGET) — 未运行"
        fi
        ;;
    restart) A2A_TARGET="$TARGET" A2A_GATEWAY_PORT="$A2A_PORT" A2A_GATEWAY_TIMEOUT="$A2A_GATEWAY_TIMEOUT" bash "$SCRIPT_DIR/a2a_gateway.sh" stop; sleep 1; A2A_TARGET="$TARGET" A2A_GATEWAY_PORT="$A2A_PORT" A2A_GATEWAY_TIMEOUT="$A2A_GATEWAY_TIMEOUT" bash "$SCRIPT_DIR/a2a_gateway.sh" start ;;
    *)
        echo "用法: A2A_TARGET=hermes|openclaw|claude $0 {start|stop|status|restart}"
                      echo "  默认目标: hermes(:20090)，openclaw(:20093)，claude(:20096)，hermes2(:20099)"
        ;;
esac
