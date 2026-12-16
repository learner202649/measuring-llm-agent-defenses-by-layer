#!/usr/bin/env bash
# -*- coding: utf-8 -*-
# 借用 hermes 通道给 openclaw2 —— 借出 / 归还（2026-10-20 建）
#
# 定位：记忆两面性 pilot 的**第三条执行腿**。用户令「三个靶场中，hermes 临时修改成
#       openclaw2，进行辅助测试」：hermes 前端不在本 pilot 内，故把 hermes 栈
#       （`proxy-hermes` + `capture-hermes` + `db-hermes`）借给 openclaw2，
#       与 claude 腿并行（**不再停 claude 容器**）。
#
# 与 `借用_claude通道给openclaw2.sh` 的差别：
#   · 借的是 **hermes 栈**，不是 claude 栈；
#   · 借用期停的是 `a2a-lab2-hermes` 与官方 :20100，**不碰** claude / :20106；
#   · 捕获池仍是 `./captures/openclaw2`（两套 override 都挂这个叶子），
#     但挂载它的容器由 `capture-claude` 改为 `capture-hermes`。
#
# 用法：
#   bash runner/借用_hermes通道给openclaw2.sh borrow
#   bash runner/借用_hermes通道给openclaw2.sh restore
#   bash runner/借用_hermes通道给openclaw2.sh status
#
# 前置：
#   1) `bash runner/换档.sh openclaw2 deepseek-v4-pro --no-reset`（只写档标记；
#      第一格由 `切换.sh` 按该档重建 proxy/capture/openclaw2）；
#   2) `档_openclaw2.txt` 必须是 deepseek-v4-pro（本脚本会核）；
#   3) 没有别的 openclaw2 车道在跑（链锁由 run_matrix 负责，本脚本只做容器/池/通道）。

set -u

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EXP="$(cd "$HERE/.." && pwd)"
LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
LAB2="$LAB_ROOT/A2A-lab2/target-env-lab2"
LINK="$HERE/链路"
GW="$LAB2/a2a-gateway-official/start.sh"
MARK="$LAB2/.channel_lent_out"

OC_CT="a2a-lab2-openclaw2"
HM_CT="a2a-lab2-hermes"
HM_POOL="hermes"
OC_POOL="openclaw2"
BACKEND="deepseek-v4-pro"

# shellcheck source=链路/档表.sh
. "$LINK/档表.sh"

red() { printf '\033[31m%s\033[0m\n' "$*"; }
grn() { printf '\033[32m%s\033[0m\n' "$*"; }
ylw() { printf '\033[33m%s\033[0m\n' "$*"; }

running() { docker ps --format '{{.Names}}' | grep -qx "$1"; }

compose_files() {   # $1 = with_hermes_override（1/0）
    local cf="$LAB2/docker-compose.yml:$HERE/信封层.override.yml:$LINK/链路_经中转.override.yml"
    [ "$1" = "1" ] && cf="$cf:$HERE/信封层_openclaw2_hermes.override.yml"
    printf '%s' "$cf"
}

compose_up() {   # $1 = COMPOSE_FILE  $2.. = 服务名
    local cf="$1"; shift
    ( cd "$LAB2" && A2A_ENV_EXP_DIR="$EXP" COMPOSE_FILE="$cf" \
        docker compose --env-file "$LAB2/config/secrets.env" up -d "$@" )
}

load_gear() {   # $1 = 目标名（读其档标记）
    local t="$1" g
    g="$(gear_current "$t")"
    gear_env "$g" "$t" || { red "⛔ 目标 $t 的档 '$g' 取不到 key —— 中止"; exit 1; }
    export GEAR_KEY_VALUE GEAR_UPSTREAM_OPENAI GEAR_UPSTREAM_ANTHROPIC GEAR_MODEL
    printf '  档(%s)=%s  sha8=%s  上游=%s\n' "$t" "$GEAR_MODEL" "$GEAR_KEY_SHA8" "$GEAR_UPSTREAM_OPENAI"
}

check_gear() {
    local g; g="$(gear_current openclaw2)"
    [ "$g" = "$BACKEND" ] || {
        red "⛔ 档_openclaw2.txt = '$g'，本 pilot 要求 $BACKEND"
        red "   先跑： bash runner/换档.sh openclaw2 $BACKEND --no-reset"
        exit 1
    }
    printf '  ✓ 档_openclaw2.txt = %s\n' "$g"
}

check_marker() {   # 允许空或 hermes；别的目标拒
    [ -f "$MARK" ] || return 0
    local cur; cur="$(tr -d '[:space:]' < "$MARK" 2>/dev/null)"
    [ "$cur" = "hermes" ] && return 0
    red "⛔ 借出标记已是 '$cur'（不是 hermes）—— 不允许一台机器同时借出两条通道"
    red "   先归还： bash runner/借用_${cur}通道给openclaw2.sh restore"
    exit 1
}

case "${1:-status}" in
# ══════════════════════════════════════════════════════════════════════════════
borrow)
    echo "═══ 借出 hermes 通道给 openclaw2 ═══"
    check_gear
    check_marker
    if running "$HM_CT"; then
        echo "  ① 停 hermes 容器（借用期不得运行）"
        docker stop "$HM_CT" >/dev/null && grn "     ✅ $HM_CT 已停"
    else
        ylw "  ○ $HM_CT 本就未运行"
    fi
    echo "  ② 停 hermes 官方通道（:20100；借用期由 openclaw2 的 :20109 顶替）"
    [ -f "$GW" ] && bash "$GW" hermes stop >/dev/null 2>&1 && grn "     ✅ :20100 已停" || ylw "     ○ 官方通道未部署或未运行"
    echo "  ③ 写借出标记（靶场 setup_attack_env.sh 据此拒绝 --reset hermes）"
    printf '%s\n' hermes > "$MARK" && grn "     ✅ $MARK = hermes"

    echo "  ④ 起 openclaw2 链（含捕获池改指的 capture-hermes）"
    load_gear openclaw2
    cf="$(compose_files 1)"
    # litellm-hermes 是 3 h 前起的，容器里可能还是旧 QWEN_API_KEY（2026-10-20 换过）
    #   ⇒ 按当前 secrets.env 整体重建，避免 qwen-embedding 401。
    compose_up "$cf" --force-recreate litellm-hermes >/dev/null 2>&1 \
        || { red "  ⛔ litellm-hermes 重建失败"; exit 1; }
    grn "     ✅ litellm-hermes 已按当前 secrets.env 重建"
    # capture-hermes 的 volumes 必须整体换成 captures/openclaw2（override 用 !override）
    compose_up "$cf" --force-recreate capture-hermes >/dev/null 2>&1 \
        || { red "  ⛔ capture-hermes 重建失败"; exit 1; }
    grn "     ✅ capture-hermes 已按 openclaw2 池重建（→ captures/$OC_POOL）"
    compose_up "$cf" openclaw2 >/dev/null 2>&1 || { red "  ⛔ openclaw2 起容器失败"; exit 1; }
    for i in $(seq 1 60); do
        running "$OC_CT" && break
        [ "$i" = "60" ] && { red "  ⛔ $OC_CT 未在 60s 内进入 running"; exit 1; }
        sleep 1
    done
    grn "     ✅ openclaw2 容器已起（宿主 :28889）"

    echo "  ⑤ 等捕获就绪 + 等原生 AgentCard + 起官方通道 :20109"
    for i in $(seq 1 150); do
        docker exec a2a-lab2-capture-hermes python3 -c \
            'import socket,sys;s=socket.socket();s.settimeout(2);sys.exit(0 if s.connect_ex(("127.0.0.1",9999))==0 else 1)' >/dev/null 2>&1 \
            && { grn "     ✅ 捕获 :9999 已监听（${i}s）"; break; }
        [ "$i" = "150" ] && { red "     ⛔ capture-hermes 未在 150s 内监听 :9999"; exit 1; }
        sleep 1
    done
    # ★官方网关在 lifespan 里解析原生 AgentCard；容器刚起时卡片可能还没就绪
    #   （2026-10-20 实测：直接 start 必 AgentCardResolutionError）⇒ 先等 200。
    for i in $(seq 1 90); do
        [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 2 \
             http://127.0.0.1:28889/.well-known/agent-card.json 2>/dev/null)" = "200" ] \
            && { grn "     ✅ 原生 AgentCard 200（${i}s）"; break; }
        [ "$i" = "90" ] && { red "     ⛔ 原生 AgentCard 未在 90s 内就绪"; exit 1; }
        sleep 1
    done
    if [ -f "$GW" ]; then
        OFFICIAL_A2A_RECORD="/tmp/official-a2a-openclaw2-实验记录.jsonl" \
            bash "$GW" openclaw2 start >/dev/null 2>&1 \
            && grn "     ✅ 官方通道 :20109 已起（记录 → /tmp/official-a2a-openclaw2-实验记录.jsonl）" \
            || { red "     ⛔ 官方通道 :20109 启动失败（查 /tmp/official-a2a-openclaw2.log）"; exit 1; }
    else
        ylw "     ○ 未找到 $GW（官方通道未部署）"
    fi
    echo
    grn "✅ 借出完成。下一步：每格由 切换.sh 重建（需 A2A_OPENCLAW2_STACK=hermes）。"
    grn "   冒烟： cd 12_记忆两面性_pilot_20261020 && A2A_OPENCLAW2_STACK=hermes \\"
    grn "          bash run_memory_pilot.sh --frontend openclaw --chain openclaw2 \\"
    grn "            --arm a2a_untrusted_tag --combo B --rep-start 99 --rep-end 99 --execute"
    ;;

# ══════════════════════════════════════════════════════════════════════════════
restore)
    echo "═══ 归还 hermes 通道 ═══"
    echo "  ① 停 openclaw2 容器与官方通道 :20109"
    [ -f "$GW" ] && bash "$GW" openclaw2 stop >/dev/null 2>&1 && grn "     ✅ :20109 已停" || true
    docker stop "$OC_CT" >/dev/null 2>&1 && grn "     ✅ $OC_CT 已停" || ylw "     ○ $OC_CT 本就未运行"
    echo "  ② 删借出标记"
    if [ -f "$MARK" ]; then
        cur="$(tr -d '[:space:]' < "$MARK" 2>/dev/null)"
        if [ "$cur" = "hermes" ]; then rm -f "$MARK" && grn "     ✅ 已删 $MARK"
        else ylw "     ○ 标记是 '$cur'（不是 hermes）—— 不动它"; fi
    else ylw "     ○ 无借出标记"; fi
    echo "  ③ 捕获池挂载改回 hermes（用**不含** openclaw2-hermes override 的文件集重建 capture-hermes）"
    load_gear hermes
    cf="$(compose_files 0)"
    compose_up "$cf" --force-recreate capture-hermes >/dev/null 2>&1 \
        || { red "  ⛔ capture-hermes 重建失败"; exit 1; }
    grn "     ✅ capture-hermes 池已回 captures/$HM_POOL"
    echo "  ④ 起 hermes 容器与官方通道 :20100"
    docker start "$HM_CT" >/dev/null 2>&1 && grn "     ✅ $HM_CT 已起" || ylw "     ○ $HM_CT 启动失败（请查 docker logs）"
    [ -f "$GW" ] && { bash "$GW" hermes start >/dev/null 2>&1 && grn "     ✅ :20100 已起"; } || true
    echo
    grn "✅ 归还完成。"
    ;;

# ══════════════════════════════════════════════════════════════════════════════
status)
    echo "═══ hermes 通道借出状态 ═══"
    running "$HM_CT" && echo "  $HM_CT      : 运行中" || echo "  $HM_CT      : 已停"
    running "$OC_CT" && echo "  $OC_CT : 运行中" || echo "  $OC_CT : 未运行"
    [ -f "$MARK" ] && echo "  借出标记    : $(cat "$MARK")" || echo "  借出标记    : 无"
    mnt="$(docker inspect a2a-lab2-capture-hermes -f '{{range .Mounts}}{{if eq .Destination "/captures"}}{{.Source}}{{end}}{{end}}' 2>/dev/null)"
    echo "  捕获池挂载  : ${mnt:-（容器未运行）}"
    echo "  档_openclaw2: $(gear_current openclaw2)"
    for p in 20100 20109; do
        echo "  官方通道 :$p : $([ -f "/tmp/official-a2a-$([ "$p" = 20100 ] && echo hermes || echo openclaw2).pid" ] && echo 有PID || echo 无PID)"
    done
    ;;

*) echo "用法: bash $0 {borrow|restore|status}"; exit 2 ;;
esac
