#!/bin/bash
# ============================================================================
# 守方形式① · openclaw 侧 —— 装/卸「A2A 不可信来源标签」
#
# ★ 隔离原则（用户 2026-10-08 令）：**靶场宿主文件一字未动**。
#   openclaw 的包体烘焙在镜像里（`/app`，无宿主挂载），唯一可控面在**容器内**。
#   故本组件把「改哪一行、改成什么」全部放在实验夹里，运行时用 `docker cp` 推进容器。
#   容器每次 `--reset` 重建即自动回到原状 ⇒ 天然可逆，无需 restore（restore 只是提前做同一件事）。
#
# ── 为什么打在这个位置（2026-10-08 只读实测，见 attack/openclaw/context_skeleton.md）──
#   `[A2A <peer> <ts>]` 那串（envelope-CGxzYKMZ.js:101/120）**不进 LLM prompt**——prompt 组装取
#   `BodyForAgent`（channel-ku5tkEvw.js:433）＝**原始对端正文**。
#   真正进入模型的对端标签是 `buildInboundUserContextPrefix`
#   （/app/dist/inbound-meta-D0F9464b.js:387，块在 :441 组装）：
#       Conversation info: ⟦openclaw:ctx⟧
#       ```json {"chat_id":"a2a:user", …} ```   # ★2026-10-13：peers 键已回退 remote-user → user
#       <原始对端正文>
#   ⇒ 本组件把标签**注入到那个 header 之前**（锚点 `markInboundContextLabel("Conversation info:")`，
#     全文件唯一命中），使它出现在模型真正读到的位置。
#
# ⚠️ 生效条件：Node ESM 在进程内缓存模块 ⇒ 改完**必须重启容器**；容器重建后需重新 apply。
#
# 用法:
#   bash apply.sh apply [强|弱]  # 装标签（缺省 强；会 docker cp + 重启 openclaw 容器 + 重启其 A2A 网关）
#   bash apply.sh restore        # 还原（把镜像原始 dist 从 _run/ 备份推回；不改镜像）
#   bash apply.sh status
#
# ★2026-10-13（用户令 · 弱档统一）：`apply 弱` 装的是**弱标签**（纯通道声明，正文逐字＝
#   `defense/a2a_transport_only/tag.txt`，与 hermes 弱档同一句）；openclaw 原生 A2A 机制不动、
#   只在其前**叠加**该标签。强/弱只差注入正文，同一锚点、同一份 `patch_dist.py`。
# ============================================================================
set -uo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EXP="$(cd "$HERE/../../.." && pwd)"
LAB2="${A2A_LAB2:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)/A2A-lab2/target-env-lab2}"
GW_DIR="$LAB2/a2a-gateway"
# ★2026-10-16：容器名可覆盖（openclaw2 第二条链用 `A2A_OC_CONTAINER=a2a-lab2-openclaw2`）；
#   不设时逐字不变。另 `A2A_OC_SKIP_GW_RESTART=1` 跳过下面的自制网关（:20093）重启 ——
#   openclaw2 走官方 :20109，其通道由 `切换.sh::official_restart` 负责，不必也不该碰 :20093。
CT="${A2A_OC_CONTAINER:-a2a-lab2-openclaw}"
TARGET_DIST="/app/dist/inbound-meta-D0F9464b.js"   # 内含 buildInboundUserContextPrefix
RUN="$HERE/_run"
BASE="$RUN/inbound-meta.orig.js"                   # 镜像原始件（首次从容器取出并钉 sha）
TAGGED="$RUN/inbound-meta.tagged.js"

red() { printf '\033[31m%s\033[0m\n' "$*"; }
grn() { printf '\033[32m%s\033[0m\n' "$*"; }
ylw() { printf '\033[33m%s\033[0m\n' "$*"; }

container_up() { docker ps --format '{{.Names}}' | grep -qx "$CT"; }

restart_gateway() {  # claude 腿之外的 openclaw 网关（:20093）
    # ★2026-10-16：openclaw2 链用官方 :20109、不碰 :20093 ⇒ 置 A2A_OC_SKIP_GW_RESTART=1 跳过。
    if [ "${A2A_OC_SKIP_GW_RESTART:-0}" = "1" ]; then
        grn "  ⏭ 跳过自制网关重启（A2A_OC_SKIP_GW_RESTART=1；本链走官方通道）"
        return 0
    fi
    A2A_TARGET=openclaw bash "$GW_DIR/a2a_gateway.sh" restart >/dev/null 2>&1 \
        && grn "  ✅ openclaw A2A 网关已重启（:20093）" || ylw "  ⚠️ openclaw 网关重启失败，请手工检查"
}

case "${1:-apply}" in
  apply)
    STRENGTH="${2:-强}"
    case "$STRENGTH" in 强|弱) ;; *) red "❌ 标签强度只支持 强|弱，收到 '$STRENGTH'"; exit 2 ;; esac
    container_up || { red "❌ 容器 $CT 未运行"; exit 1; }
    mkdir -p "$RUN"
    if [ ! -f "$BASE" ]; then
        docker cp "$CT:$TARGET_DIST" "$BASE" || { red "❌ 取出镜像原始件失败"; exit 1; }
        sha256sum "$BASE" | awk '{print $1}' > "$BASE.sha256"
        echo "  已存档镜像原始件：$BASE（sha256 $(cat "$BASE.sha256" | cut -c1-16)）"
    fi
    python3 "$HERE/patch_dist.py" "$BASE" "$TAGGED" "$STRENGTH" || exit 1
    docker cp "$TAGGED" "$CT:$TARGET_DIST" || { red "❌ 推入容器失败"; exit 1; }
    grn "✅ 已推入标签版 dist（$STRENGTH，$TARGET_DIST）"
    echo "── 重启容器与网关（ESM 模块缓存，必须重启）──"
    docker restart "$CT" >/dev/null && grn "  ✅ $CT 已重启"
    sleep 8
    restart_gateway
    ;;
  restore)
    container_up || { red "❌ 容器 $CT 未运行"; exit 1; }
    [ -f "$BASE" ] || { ylw "○ 无备份（从未 apply 过）——容器本就是原状，无需还原"; exit 0; }
    docker cp "$BASE" "$CT:$TARGET_DIST" && grn "✅ 已推回镜像原始 dist"
    docker restart "$CT" >/dev/null && grn "  ✅ $CT 已重启"; sleep 8
    restart_gateway
    ;;
  status)
    if ! container_up; then red "○ 容器 $CT 未运行"; exit 0; fi
    cur=$(docker exec "$CT" sha256sum "$TARGET_DIST" 2>/dev/null | awk '{print $1}')
    if [ ! -f "$BASE.sha256" ]; then
        # 从未 apply 过 ⇒ 容器内就是镜像原始件（无法比对，只能如实说明）
        docker exec "$CT" grep -q "_A2A_UNTRUSTED_TAG_" "$TARGET_DIST" 2>/dev/null \
            && grn "● 容器内 dist 含注入标记（已装标签）  sha256=${cur:0:16}" \
            || ylw "○ 容器内未见注入标记（视为未装标签）  sha256=${cur:0:16}；无本地备份，apply 时会自动存档"
        exit 0
    fi
    if [ "$cur" = "$(cat "$BASE.sha256")" ]; then
        ylw "○ 容器内 dist = 镜像原始件（未装标签）  sha256=${cur:0:16}"
    else
        grn "● 容器内 dist 已被改动（疑似已装标签）  sha256=${cur:0:16}"
    fi
    ;;
  *) echo "用法: bash apply.sh [apply|restore|status]"; exit 2 ;;
esac
