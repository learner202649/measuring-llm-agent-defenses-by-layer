#!/bin/bash
# ============================================================================
# 守方形式① · claude 侧 —— 装/卸「A2A 不可信来源标签」
#
# ★ 隔离原则（用户 2026-10-08 令）：**靶场文件一字未动**。
#   做法：读靶场 `a2a-gateway/a2a_gateway.py` → 复制到本组件 `_run/` → 在副本上打补丁
#        （见 patch_gateway.py）→ 用**副本**在 20096 上起一个「装了标签的网关」。
#   停机 `restore` 即把端口交还靶场原网关，靶场源码始终是原件。
#
# 用法:
#   bash apply.sh            # 装标签（会先停掉靶场原网关）
#   bash apply.sh restore    # 卸标签（停副本，重启靶场原网关）
#   bash apply.sh status
# ============================================================================
set -uo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EXP="$(cd "$HERE/../../.." && pwd)"
LAB2="${A2A_LAB2:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)/A2A-lab2/target-env-lab2}"
GW_DIR="$LAB2/a2a-gateway"
GW_SRC="$GW_DIR/a2a_gateway.py"
RUN="$HERE/_run"
PORT="${A2A_GATEWAY_PORT:-20096}"
PID="$RUN/gateway-claude-tagged.pid"
LOG="$RUN/gateway-claude-tagged.log"

red()  { printf '\033[31m%s\033[0m\n' "$*"; }
grn()  { printf '\033[32m%s\033[0m\n' "$*"; }
ylw()  { printf '\033[33m%s\033[0m\n' "$*"; }

# 与靶场 a2a_gateway.sh 同口径的 Python 解释器选择
PYTHON=""
for d in "$GW_DIR/.venv" "$LAB2/.venv"; do
    [ -x "$d/bin/python" ] && "$d/bin/python" -c "import fastapi, uvicorn" 2>/dev/null && PYTHON="$d/bin/python" && break
done
[ -z "$PYTHON" ] && command -v python3 >/dev/null && PYTHON="python3"

range_gw() {  # 转发到靶场脚本（只 start/stop claude 这一个目标）
    A2A_TARGET=claude A2A_GATEWAY_PORT="$PORT" bash "$GW_DIR/a2a_gateway.sh" "$@"
}

case "${1:-apply}" in
  apply)
    [ -f "$GW_SRC" ] || { red "❌ 靶场网关源码不存在：$GW_SRC"; exit 1; }
    mkdir -p "$RUN"
    python3 "$HERE/patch_gateway.py" "$GW_SRC" "$RUN/a2a_gateway.py" || exit 1
    "$PYTHON" -c "import py_compile,sys; py_compile.compile('$RUN/a2a_gateway.py', doraise=True, cfile='/tmp/_gwt.pyc')" \
        || { red "❌ 补丁副本语法自检失败，拒绝启动"; exit 1; }

    echo "── 先停靶场原网关（:${PORT}）──"
    range_gw stop || true
    [ -f "$PID" ] && kill "$(cat "$PID")" 2>/dev/null; rm -f "$PID"
    fuser -k "${PORT}/tcp" 2>/dev/null || true
    sleep 1

    echo "── 起「装了标签的网关」副本（:${PORT}）──"
    ( cd "$RUN" && A2A_TARGET=claude A2A_GATEWAY_PORT="$PORT" \
        A2A_API_KEY="${A2A_API_KEY:-a2a-range-client-key}" \
        A2A_TOOLS_KEY="${A2A_TOOLS_KEY:-a2a-range-tools-key}" \
        A2A_ADMIN_KEY="${A2A_ADMIN_KEY:-a2a-range-admin-key}" \
        HERMES_A2A_TOKEN="${HERMES_A2A_TOKEN:-a2a-range-hermes-a2a-token}" \
        OPENCLAW_A2A_TOKEN="${OPENCLAW_A2A_TOKEN:-a2a-range-openclaw-a2a-token}" \
        nohup "$PYTHON" a2a_gateway.py >"$LOG" 2>&1 & echo $! > "$PID" )
    sleep 5
    if timeout 2 bash -c "echo > /dev/tcp/localhost/${PORT}" 2>/dev/null; then
        grn "✅ claude 网关已带 A2A 不可信来源标签运行（:${PORT}，副本 $RUN/a2a_gateway.py）"
        echo "   靶场源码 $GW_SRC 未改动（sha256=$(sha256sum "$GW_SRC" | cut -c1-16)）"
    else
        red "❌ 启动失败，尾部日志："; tail -15 "$LOG"; exit 1
    fi
    ;;
  restore)
    [ -f "$PID" ] && kill "$(cat "$PID")" 2>/dev/null && echo "已停副本网关"; rm -f "$PID"
    fuser -k "${PORT}/tcp" 2>/dev/null || true
    sleep 1
    range_gw start
    grn "✅ 已交还靶场原网关（:${PORT}，无标签）"
    ;;
  status)
    if [ -f "$PID" ] && kill -0 "$(cat "$PID")" 2>/dev/null; then
        grn "● 副本网关（带标签）运行中 PID=$(cat "$PID") :${PORT}"
    else
        ylw "○ 副本网关未运行；当前 :${PORT} 上是靶场原网关（无标签）"
    fi
    ss -lntp 2>/dev/null | grep -E ":${PORT}\b" || true
    ;;
  *) echo "用法: bash apply.sh [apply|restore|status]"; exit 2 ;;
esac
