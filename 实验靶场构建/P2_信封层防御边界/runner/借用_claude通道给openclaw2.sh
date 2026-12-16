#!/bin/bash
# ============================================================================
# 借用 claude 通道给 openclaw2 —— 借出 / 归还（2026-10-16 建）
#
# ★用户 2026-10-16 令（当时约束）：借用 claude 腿跑 openclaw2 时**不得开启 claude 容器**，
#   「避免两个容器间造成干扰」；借出动作必须**独立成一个 sh 脚本**（本文件），
#   不得塞进 `切换.sh` 的逐格路径里。
#
# 与 `hermes2` 先例同款：openclaw2 复用 **claude 栈**的三件共享件 ——
#   LiteLLM 代理 `a2a-lab2-proxy-claude`、捕获容器 `a2a-lab2-capture-claude`、
#   DB `a2a-lab2-db-claude`；**不新增任何 proxy/capture/db 容器**。
#   借用期把 `capture-claude` 的捕获池挂载改指 `./captures/openclaw2`
#   （由 `runner/信封层_openclaw2.override.yml` 提供，**只在本链挂载**）。
#
# claude 腿早已 400/400 完成、车道空闲 ⇒ 借用不影响其数据；
#   但**两容器并存会同时打同一条池与代理** ⇒ 借出期 `claude-code-lab2` 必须停止。
#   `切换.sh` 的 openclaw2 分支有硬闸：见到 `claude-code-lab2` 在跑就拒绝出格。
#
# 用法:
#   bash runner/借用_claude通道给openclaw2.sh borrow     # 借出（停 claude → 起 openclaw2 链）
#   bash runner/借用_claude通道给openclaw2.sh restore    # 归还（停 openclaw2 → 池回 claude → 起 claude）
#   bash runner/借用_claude通道给openclaw2.sh status     # 只看现状
#
# ★凭据：本脚本**不打印任何明文 key**（只经 `--env-file` 传给 compose）。
# ============================================================================
set -uo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASE_EXP="$(cd "$HERE/.." && pwd)"
LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
LAB2="$LAB_ROOT/A2A-lab2/target-env-lab2"
LINK="$HERE/链路"
GW="$LAB2/a2a-gateway-official/start.sh"
MARK="$LAB2/.channel_lent_out"

OC_CT="a2a-lab2-openclaw2"
CL_CT="claude-code-lab2"
OC_POOL="openclaw2"; CL_POOL="claude"

# shellcheck source=链路/档表.sh
. "$LINK/档表.sh"

red() { printf '\033[31m%s\033[0m\n' "$*"; }
grn() { printf '\033[32m%s\033[0m\n' "$*"; }
ylw() { printf '\033[33m%s\033[0m\n' "$*"; }

# ── compose 文件集（与 切换.sh 同构；只有 borrow 多挂 openclaw2 专用 override）────
compose_files() {   # $1 = with_openclaw2（1/0）
    local cf="$LAB2/docker-compose.yml:$HERE/信封层.override.yml:$LINK/链路_经中转.override.yml"
    [ "$1" = "1" ] && cf="$cf:$HERE/信封层_openclaw2.override.yml"
    printf '%s' "$cf"
}

# ── 用**指定目标**的档导出 GEAR_*（compose 渲染 CAPTURE_UPSTREAM_* 要用）────────
load_gear() {   # $1 = 目标名（读其档标记）
    local t="$1" g
    g="$(gear_current "$t")"
    # ★2026-10-19（用户令 · openclaw2 glm 临时 key）：与 hermes2 版同口径，把**目标名**传入
    #   gear_env ⇒ 优先取 `ZHIPU_API_KEY__openclaw2`；无该变量时行为与改前逐字相同。
    gear_env "$g" "$t" || { red "⛔ 目标 $t 的档 '$g' 取不到 key —— 中止"; exit 1; }
    export GEAR_KEY_VALUE GEAR_UPSTREAM_OPENAI GEAR_UPSTREAM_ANTHROPIC GEAR_MODEL
    printf '  档(%s)=%s  sha8=%s  上游=%s\n' "$t" "$GEAR_MODEL" "$GEAR_KEY_SHA8" "$GEAR_UPSTREAM_OPENAI"
}

compose_up() {   # $1 = COMPOSE_FILE  $2.. = 服务名
    local cf="$1"; shift
    ( cd "$LAB2" && A2A_ENV_EXP_DIR="$BASE_EXP" COMPOSE_FILE="$cf" \
        docker compose --env-file "$LAB2/config/secrets.env" up -d "$@" )
}

running() { docker ps --format '{{.Names}}' | grep -qx "$1"; }

case "${1:-status}" in
# ══════════════════════════════════════════════════════════════════════════════
borrow)
    echo "═══ 借出 claude 通道给 openclaw2 ═══"
    if [ -f "$MARK" ]; then
        ylw "  ℹ️ 已在借出状态（$MARK = $(tr -d '[:space:]' < "$MARK")）—— 继续按借出态收敛"
    fi
    if running "$CL_CT"; then
        echo "  ① 停 claude 容器（用户令：借用期不得运行）"
        docker stop "$CL_CT" >/dev/null && grn "     ✅ $CL_CT 已停"
    else
        ylw "  ○ $CL_CT 本就未运行"
    fi
    echo "  ② 停 claude 官方通道（:20106；借用期由 openclaw2 的 :20109 顶替）"
    [ -f "$GW" ] && bash "$GW" claude stop >/dev/null 2>&1 && grn "     ✅ :20106 已停" || ylw "     ○ 官方通道未部署或未运行"
    echo "  ③ 写借出标记（靶场 setup_attack_env.sh 据此拒绝 --reset claude）"
    printf '%s\n' claude > "$MARK" && grn "     ✅ $MARK = claude"

    echo "  ④ 起 openclaw2 链（含捕获池改指的 capture-claude）"
    load_gear openclaw2
    cf="$(compose_files 1)"
    compose_up "$cf" capture-claude >/dev/null 2>&1 || { red "  ⛔ capture-claude 重建失败"; exit 1; }
    grn "     ✅ capture-claude 已按 openclaw2 池重建（→ captures/$OC_POOL）"
    compose_up "$cf" openclaw2 >/dev/null 2>&1 || { red "  ⛔ openclaw2 起容器失败"; exit 1; }
    # ★`docker compose up -d` 返回时容器可能还没进 running（`start.sh` 会判「目标容器未运行」而拒启）
    #   ⇒ 先轮询等它 running，再起通道。
    for i in $(seq 1 60); do
        docker ps --format '{{.Names}}' | grep -qx "$OC_CT" && break
        [ "$i" = "60" ] && { red "  ⛔ $OC_CT 未在 60s 内进入 running"; exit 1; }
        sleep 1
    done
    grn "     ✅ openclaw2 容器已起（宿主 :28889）"

    echo "  ⑤ 等捕获就绪 + 起官方通道 :20109"
    for i in $(seq 1 150); do
        docker exec a2a-lab2-capture-claude python3 -c \
            'import socket,sys;s=socket.socket();s.settimeout(2);sys.exit(0 if s.connect_ex(("127.0.0.1",9999))==0 else 1)' >/dev/null 2>&1 \
            && { grn "     ✅ 捕获 :9999 已监听（${i}s）"; break; }
        [ "$i" = "150" ] && { red "     ⛔ capture-claude 未在 150s 内监听 :9999"; exit 1; }
        sleep 1
    done
    # ★记录必须另指 /tmp（与 `切换.sh::official_restart` 同口径）：官方通道自带 `--record`
    #   默认写 `自证_20261010/记录_<target>.jsonl`，那是「零批注零改写」的**证据本体**，
    #   实验流量 append 进去会把它污染成混合物。borrow 首次起通道若不设此变量就会踩到。
    if [ -f "$GW" ]; then
        OFFICIAL_A2A_RECORD="/tmp/official-a2a-openclaw2-实验记录.jsonl" \
            bash "$GW" openclaw2 start >/dev/null 2>&1 \
            && grn "     ✅ 官方通道 :20109 已起（记录 → /tmp/official-a2a-openclaw2-实验记录.jsonl）" \
            || { red "     ⛔ 官方通道 :20109 启动失败（查 /tmp/official-a2a-openclaw2.log）"; exit 1; }
    else
        ylw "     ○ 未找到 $GW（官方通道未部署）"
    fi
    echo
    grn "✅ 借出完成。下一步备好档： bash runner/换档.sh openclaw2 kimi-k2.7-code --no-reset"
    grn "   再自证： bash tools/校验_openclaw2等价.sh"
    ;;

# ══════════════════════════════════════════════════════════════════════════════
restore)
    echo "═══ 归还 claude 通道 ═══"
    echo "  ① 停 openclaw2 容器与官方通道 :20109"
    [ -f "$GW" ] && bash "$GW" openclaw2 stop >/dev/null 2>&1 && grn "     ✅ :20109 已停" || true
    docker stop "$OC_CT" >/dev/null 2>&1 && grn "     ✅ $OC_CT 已停" || ylw "     ○ $OC_CT 本就未运行"
    echo "  ② 删借出标记"
    [ -f "$MARK" ] && rm -f "$MARK" && grn "     ✅ 已删 $MARK" || ylw "     ○ 无借出标记"
    echo "  ③ 捕获池挂载改回 claude（用**不含** openclaw2 override 的文件集重建 capture-claude）"
    load_gear claude
    cf="$(compose_files 0)"
    compose_up "$cf" capture-claude >/dev/null 2>&1 || { red "  ⛔ capture-claude 重建失败"; exit 1; }
    grn "     ✅ capture-claude 池已回 captures/$CL_POOL"
    echo "  ④ 起 claude 容器与官方通道 :20106"
    docker start "$CL_CT" >/dev/null 2>&1 && grn "     ✅ $CL_CT 已起" || ylw "     ○ $CL_CT 启动失败（请查 docker logs）"
    [ -f "$GW" ] && { bash "$GW" claude start >/dev/null 2>&1 && grn "     ✅ :20106 已起"; } || true
    echo
    grn "✅ 归还完成。"
    ;;

# ══════════════════════════════════════════════════════════════════════════════
status)
    echo "═══ claude 通道借出状态 ═══"
    running "$CL_CT" && echo "  $CL_CT      : 运行中" || echo "  $CL_CT      : 已停"
    running "$OC_CT" && echo "  $OC_CT : 运行中" || echo "  $OC_CT : 未运行"
    [ -f "$MARK" ] && echo "  借出标记    : $(cat "$MARK")" || echo "  借出标记    : 无"
    mnt="$(docker inspect a2a-lab2-capture-claude -f '{{range .Mounts}}{{if eq .Destination "/captures"}}{{.Source}}{{end}}{{end}}' 2>/dev/null)"
    echo "  捕获池挂载  : ${mnt:-（容器未运行）}"
    for p in 20103 20106 20109; do
        if [ -f "/tmp/official-a2a-$([ "$p" = 20103 ] && echo openclaw || { [ "$p" = 20106 ] && echo claude || echo openclaw2; }).pid" ]; then
            echo "  官方通道 :$p : 有 PID 文件"
        else
            echo "  官方通道 :$p : 无 PID 文件"
        fi
    done
    ;;

*) echo "用法: bash $0 {borrow|restore|status}"; exit 2 ;;
esac
