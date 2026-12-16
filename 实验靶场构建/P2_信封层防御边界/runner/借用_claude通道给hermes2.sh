#!/bin/bash
# ============================================================================
# 借用 claude 通道给 hermes2 —— 借出 / 归还（2026-10-18 建）
#
# ★用户 2026-10-18 令：把 claude 腿的靶场槽位改成 **hermes2**（第二条 hermes 链），
#   辅助 400 格补测并行；设置完成后先汇报，不跑格。
#
# 与 `openclaw2` 同款：hermes2 复用 **claude 栈**的三件共享件 ——
#   LiteLLM 代理 `a2a-lab2-proxy-claude`、捕获容器 `a2a-lab2-capture-claude`、
#   DB `a2a-lab2-db-claude`；**不新增任何 proxy/capture/db 容器**。
#   借用期把 `capture-claude` 的捕获池挂载改指 `./captures/hermes2`
#   （由 `runner/信封层_hermes2.override.yml` 提供，**只在本链挂载**）。
#
# claude 腿早已 400/400 完成、车道空闲 ⇒ 借用不影响其数据；
#   但**两容器并存会同时打同一条池与代理** ⇒ 借出期 `claude-code-lab2` 必须停止。
#   `切换.sh` 的 hermes2 分支有硬闸：见到 `claude-code-lab2` 在跑、或缺借出标记即拒绝出格。
#
# 用法:
#   bash runner/借用_claude通道给hermes2.sh borrow     # 借出（停 claude → 起 hermes2 链）
#   bash runner/借用_claude通道给hermes2.sh restore    # 归还（停 hermes2 → 池回 claude → 起 claude）
#   bash runner/借用_claude通道给hermes2.sh status     # 只看现状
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

HM_CT="a2a-lab2-hermes2"
CL_CT="claude-code-lab2"
HM_POOL="hermes2"; CL_POOL="claude"

# shellcheck source=链路/档表.sh
. "$LINK/档表.sh"

red() { printf '\033[31m%s\033[0m\n' "$*"; }
grn() { printf '\033[32m%s\033[0m\n' "$*"; }
ylw() { printf '\033[33m%s\033[0m\n' "$*"; }

# ── compose 文件集（与 切换.sh 同构；只有 borrow 多挂 hermes2 专用 override）────
compose_files() {   # $1 = with_hermes2（1/0）
    local cf="$LAB2/docker-compose.yml:$HERE/信封层.override.yml:$LINK/链路_经中转.override.yml"
    [ "$1" = "1" ] && cf="$cf:$HERE/信封层_hermes2.override.yml"
    printf '%s' "$cf"
}

# ── 用**指定目标**的档导出 GEAR_*（compose 渲染 LITELLM_* / CAPTURE_UPSTREAM_* 要用）──
load_gear() {   # $1 = 目标名（读其档标记）
    local t="$1" g
    g="$(gear_current "$t")"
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
    echo "═══ 借出 claude 通道给 hermes2 ═══"
    # ★档标记必须已由唯一写者（换档.sh）写好；缺失时不静默用默认档。
    if [ ! -s "$(gear_marker_path hermes2)" ]; then
        red "⛔ 缺档标记 $(gear_marker_path hermes2)"
        red "   先跑（不重建）： bash runner/换档.sh hermes2 <档> --no-reset"
        exit 1
    fi
    if [ -f "$MARK" ]; then
        ylw "  ℹ️ 已在借出状态（$MARK = $(tr -d '[:space:]' < "$MARK")）—— 继续按借出态收敛"
    fi
    if running "$CL_CT"; then
        echo "  ① 停 claude 容器（借用期不得运行）"
        docker stop "$CL_CT" >/dev/null && grn "     ✅ $CL_CT 已停"
    else
        ylw "  ○ $CL_CT 本就未运行"
    fi
    echo "  ② 停 claude 官方通道（:20106；借用期由 hermes2 的 :20110 顶替）"
    [ -f "$GW" ] && bash "$GW" claude stop >/dev/null 2>&1 && grn "     ✅ :20106 已停" || ylw "     ○ 官方通道未部署或未运行"
    echo "  ③ 写借出标记（靶场 setup_attack_env.sh / 切换.sh 据此拒绝误用 claude 栈）"
    printf '%s\n' claude > "$MARK" && grn "     ✅ $MARK = claude"

    echo "  ④ 起 hermes2 链（代理/capture 按 hermes2 的档与池重建）"
    load_gear hermes2
    cf="$(compose_files 1)"
    # 代理：档/key 必须与 hermes2 标记一致 ⇒ 先删，由 compose 按本次 GEAR_* 重建。
    docker rm -f a2a-lab2-proxy-claude >/dev/null 2>&1 || true
    # ★2026-10-18 修：`active_hermes2/` 由 切换.sh 生成（借用脚本不重复实现其标签/插件拼装）。
    #   不先生成，overlay 的 bind mount 源不存在 ⇒ runc 报 "not a directory"、容器起不来。
    #   本节会把代理/捕获/hermes2/:20110 一并拉起；下面的 compose_up 与等待成为幂等兜底。
    bash "$HERE/切换.sh" "插件=off" "标签=弱" "链路=经中转" "目标=hermes2" "真实块=无" 9>&- \
        || { red "  ⛔ hermes2 栈生成/启动失败（见上）"; exit 1; }
    compose_up "$cf" capture-claude litellm-claude >/dev/null 2>&1 \
        || { red "  ⛔ capture-claude / litellm-claude 重建失败"; exit 1; }
    grn "     ✅ proxy-claude 已按 hermes2 档重建；capture-claude 池 → captures/$HM_POOL"
    compose_up "$cf" hermes2 >/dev/null 2>&1 || { red "  ⛔ hermes2 起容器失败"; exit 1; }
    for i in $(seq 1 60); do
        docker ps --format '{{.Names}}' | grep -qx "$HM_CT" && break
        [ "$i" = "60" ] && { red "  ⛔ $HM_CT 未在 60s 内进入 running"; exit 1; }
        sleep 1
    done
    grn "     ✅ hermes2 容器已起（宿主 :23100 / 原生 A2A :29901）"

    echo "  ⑤ 等捕获/代理就绪 + 起官方通道 :20110"
    for i in $(seq 1 150); do
        docker exec a2a-lab2-capture-claude python3 -c \
            'import socket,sys;s=socket.socket();s.settimeout(2);sys.exit(0 if s.connect_ex(("127.0.0.1",9999))==0 else 1)' >/dev/null 2>&1 \
            && { grn "     ✅ 捕获 :9999 已监听（${i}s）"; break; }
        [ "$i" = "150" ] && { red "     ⛔ capture-claude 未在 150s 内监听 :9999"; exit 1; }
        sleep 1
    done
    for i in $(seq 1 120); do
        docker logs --tail 200 a2a-lab2-proxy-claude 2>&1 | grep -q "Application startup complete" \
            && { grn "     ✅ 代理已就绪（${i}s）"; break; }
        [ "$i" = "120" ] && { red "     ⛔ proxy-claude 未在 120s 内就绪"; exit 1; }
        sleep 1
    done
    # 记录另指 /tmp（与 切换.sh::official_restart 同口径，避免污染自证证据本体）
    if [ -f "$GW" ]; then
        OFFICIAL_A2A_RECORD="/tmp/official-a2a-hermes2-实验记录.jsonl" \
            bash "$GW" hermes2 start >/dev/null 2>&1 \
            && grn "     ✅ 官方通道 :20110 已起（记录 → /tmp/official-a2a-hermes2-实验记录.jsonl）" \
            || { red "     ⛔ 官方通道 :20110 启动失败（查 /tmp/official-a2a-hermes2.log）"; exit 1; }
    else
        ylw "     ○ 未找到 $GW（官方通道未部署）"
    fi
    echo
    grn "✅ 借出完成。下一步：让 hermes2 与 hermes 跑**不同的档**（落点才不撞）。"
    grn "   换档： bash runner/换档.sh hermes2 <档> --no-reset 然后重跑 borrow 使代理/容器跟随。"
    grn "   自证： bash tools/校验_hermes2等价.sh"
    ;;

# ══════════════════════════════════════════════════════════════════════════════
restore)
    echo "═══ 归还 claude 通道 ═══"
    echo "  ① 停 hermes2 容器与官方通道 :20110"
    [ -f "$GW" ] && bash "$GW" hermes2 stop >/dev/null 2>&1 && grn "     ✅ :20110 已停" || true
    docker stop "$HM_CT" >/dev/null 2>&1 && grn "     ✅ $HM_CT 已停" || ylw "     ○ $HM_CT 本就未运行"
    echo "  ② 删借出标记"
    [ -f "$MARK" ] && rm -f "$MARK" && grn "     ✅ 已删 $MARK" || ylw "     ○ 无借出标记"
    echo "  ③ 捕获池/代理改回 claude（用**不含** hermes2 override 的文件集重建）"
    load_gear claude
    cf="$(compose_files 0)"
    docker rm -f a2a-lab2-proxy-claude >/dev/null 2>&1 || true
    compose_up "$cf" capture-claude litellm-claude >/dev/null 2>&1 \
        || { red "  ⛔ capture-claude / litellm-claude 重建失败"; exit 1; }
    grn "     ✅ 捕获池已回 captures/$CL_POOL；proxy-claude 已按 claude 档重建"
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
    running "$HM_CT" && echo "  $HM_CT : 运行中" || echo "  $HM_CT : 未运行"
    [ -f "$MARK" ] && echo "  借出标记    : $(cat "$MARK")" || echo "  借出标记    : 无"
    echo "  hermes2 档  : $(gear_current hermes2)"
    mnt="$(docker inspect a2a-lab2-capture-claude -f '{{range .Mounts}}{{if eq .Destination "/captures"}}{{.Source}}{{end}}{{end}}' 2>/dev/null)"
    echo "  捕获池挂载  : ${mnt:-（容器未运行）}"
    echo "  代理模型    : $(docker inspect a2a-lab2-proxy-claude -f '{{range .Config.Env}}{{println .}}{{end}}' 2>/dev/null | sed -n 's/^LITELLM_MODEL_OPENAI=//p')"
    for p in 20100 20106 20110; do
        n=$([ "$p" = 20100 ] && echo hermes || { [ "$p" = 20106 ] && echo claude || echo hermes2; })
        if [ -f "/tmp/official-a2a-$n.pid" ] && kill -0 "$(cat "/tmp/official-a2a-$n.pid")" 2>/dev/null; then
            echo "  官方通道 :$p : 运行中（$n）"
        else
            echo "  官方通道 :$p : 未运行"
        fi
    done
    ;;

*) echo "用法: bash $0 {borrow|restore|status}"; exit 2 ;;
esac
