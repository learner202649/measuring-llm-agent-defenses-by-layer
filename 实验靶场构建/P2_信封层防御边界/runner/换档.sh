#!/bin/bash
# ============================================================================
# 换档 —— 本实验「后端 LLM 档」的**唯一入口**（2026-10-08 建）
#
# 它替你做的四件事（顺序固定）：
#   ① 校验档名（档表见 链路/档表.sh）
#   ② 从 secrets.env 取该档的 key（**只在本进程内**，对外只给 sha8）
#   ③ 写档标记 `runner/.sched/档_<目标>.txt` —— ★本标记的**唯一写者**
#   ④ **重建该目标容器**，使档真正生效（`--no-reset` 才跳过）
#
# ★ 为什么**必须**重建（用户的判据，2026-10-08）：档是**部署期**烘进配置的
#   （hermes 模板的 model.default / litellm 的 LITELLM_MODEL_* / openclaw.json 的
#   model id / claude 容器的 ANTHROPIC_MODEL）。**只写标记不重建 ⇒ 跑的还是旧档**，
#   而且**重复测试时上一轮的容器状态（可写层里的植入物、种子、MCP 登记）会带进这一轮**
#   ⇒ 两轮的隔离被破坏。故：**换档 = 写标记 + 重建**，二者不可分。
#   （`run_matrix.sh` 本来就每子臂重建一次，所以批量路径不受影响；本开关针对**手工**换档。）
#
# ★ 标记的另一重作用：`切换.sh` / `run_matrix.sh` 都**只读**该标记，且
#   `run_matrix.sh` 的 `--backend` 默认值 = 该标记 ⇒ 落点目录名 / 捕获件文件名 /
#   部署的档**三者同源**。
#
# 用法:
#   bash runner/换档.sh all glm-5.3                    # 三前端同档（写标记 + 重建）
#   bash runner/换档.sh hermes=glm-5.3,openclaw=deepseek-v4-pro   # 各持不同档
#   bash runner/换档.sh hermes kimi-k2.7-code          # 只换一台（只重建 hermes）
#   bash runner/换档.sh --show                         # 只看当前各目标档位（不落盘）
#   bash runner/换档.sh all glm-5.3 --dry-run          # 只报将做什么
#   bash runner/换档.sh all glm-5.3 --no-reset         # 只写标记，**不**重建（不推荐，见上）
#
# 开关:
#   --dry-run   只报告，不写标记、不重建
#   --no-reset  只写标记、**跳过重建**。⚠️ 仅用于「等下一格自动生效」的场合；
#               档不重建就不会变，且丢了本轮的容器隔离 —— 一般不要用。
#   --force     越过「本目标有格在跑」护栏
#   插件=<off|强|弱>  标签=<强|弱>  链路=<经中转|半直连>  真实块=<有|无>
#               ↑ 重建时透传给 切换.sh；不给则用实验当前默认
#                 （插件=off 标签=强 链路=经中转 真实块=无）
#
# ★ 链路默认 ＝ **经中转**（用户 2026-10-15 令：**测试只走 LiteLLM 中转**）。
#   本行原为 `半直连` —— 那是 2026-10-08 写下、**2026-10-09「停用半直连回经中转」之后未同步**的
#   陈旧遗留（`留痕_靶场改动_20261008/变更留痕_20261009_停用半直连回经中转与格式判定.md`）。
#   实测后果：2026-10-15 22:33 手工 `换档.sh openclaw=qwen3.8-max` 走了半直连，
#   与主实验（`run_matrix.sh` 默认 `LINK=经中转`）链路不一致，须重跑一次换档才对齐。
#   ⇒ 已更正默认值；`半直连` 仅作代码路径保留，**不再作默认、不再用于本实验测试**。
#
# ★ 凭据：本脚本**不打印任何明文 key**，只打印 sha8 指纹。
# ============================================================================
set -uo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EXP="$(cd "$HERE/.." && pwd)"
TOOLS="$EXP/tools"
. "$HERE/链路/档表.sh"

# ★2026-10-16：加入 `openclaw2`（hermes2 式第二条 openclaw 链，复用 claude 栈的 proxy/capture/db，
#   官方通道 :20109）—— 只为让本脚本仍是档标记的**唯一写者**（写 `档_openclaw2.txt`）。
#   `all` 仍只覆盖三条主干（MAIN_TARGETS）：openclaw2 是辅助链，不该被 `all` 顺手重建。
# ★2026-10-17：加入 `claude2`（第二条 claude 链，独立 proxy/capture/db，官方通道 :20107）；
#   同样只为让本脚本仍是档标记的唯一写者（写 `档_claude2.txt`），不进 `all`。
# ★2026-10-17：加入 `claude3`（第三条 claude 链，hermes 槽位改造，官方通道 :20108）；
#   同样只为让本脚本仍是档标记的唯一写者（写 `档_claude3.txt`），不进 `all`。
# ★2026-10-18：加入 `hermes2`（第二条 hermes 链，借 claude 栈，官方通道 :20110）；
#   只为让本脚本仍是档标记的唯一写者（写 `档_hermes2.txt`），不进 `all`。
ALL_TARGETS=(hermes hermes2 openclaw claude openclaw2 claude2 claude3)
MAIN_TARGETS=(hermes openclaw claude)
STATE_FILE="$GEAR_SCHED_DIR/state.tsv"
[ -f "$STATE_FILE" ] || : > "$STATE_FILE"

DRY=0; FORCE=0; DO_RESET=1; SHOW=0      # ★默认**重建**（用户 2026-10-08：换档不重建 = 没换 + 丢隔离）
PLUG="off"; TAG="强"; LINK="经中转"; REAL="无"   # ★链路默认＝经中转（用户 2026-10-15 令，见文件头）
POS=()
for a in "$@"; do
    case "$a" in
        --dry-run)  DRY=1 ;;
        --force)    FORCE=1 ;;
        --reset)    DO_RESET=1 ;;   # 兼容旧写法：本来就是默认行为
        --no-reset) DO_RESET=0 ;;
        --show)     SHOW=1 ;;
        插件=*)    PLUG="${a#插件=}" ;;
        标签=*)    TAG="${a#标签=}" ;;
        链路=*)    LINK="${a#链路=}" ;;
        真实块=*)  REAL="${a#真实块=}" ;;
        -*)        echo "❌ 未知开关: $a" >&2; exit 2 ;;
        *)         POS+=("$a") ;;
    esac
done

# ── --show：只打印当前档（不落盘）────────────────────────────────────────────
if [ "$SHOW" = "1" ]; then
    echo "═══ 当前档位（读 runner/.sched/档_<目标>.txt）═══"
    for t in "${ALL_TARGETS[@]}"; do
        p="$(gear_marker_path "$t")"
        g="$(gear_current "$t")"
        note=""
        [ -s "$p" ] || note="（无标记 ⇒ 默认档）"
        printf '  %-9s %-18s %s\n' "$t" "$g" "$note"
    done
    echo
    echo "合法档：$(gear_list | tr '\n' ' ')"
    exit 0
fi

# ── 解析「目标=档,...」/「all 档」/「目标 档」─────────────────────────────────
declare -A WANT=()
if [ "${#POS[@]}" -eq 0 ]; then
    echo "用法: bash runner/换档.sh <目标|all|目标=档,...> [档名] [--show] [--dry-run] [--reset] [--force]" >&2
    echo "  目标 ∈ hermes|hermes2|openclaw|claude|openclaw2|claude2|claude3|all ；合法档：$(gear_list | tr '\n' ' ')" >&2
    exit 2
fi
if [ "${POS[0]}" = "all" ]; then
    [ "${#POS[@]}" -ge 2 ] || { echo "❌ all 后面要给档名" >&2; exit 2; }
    for t in "${MAIN_TARGETS[@]}"; do WANT[$t]="${POS[1]}"; done
elif [[ "${POS[0]}" == *=* ]]; then
    IFS=',' read -r -a _pairs <<< "${POS[0]}"
    for p in "${_pairs[@]}"; do
        t="${p%%=*}"; g="${p#*=}"
        case "$t" in hermes|hermes2|openclaw|claude|openclaw2|claude2|claude3) ;; *) echo "❌ 未知目标: $t" >&2; exit 2 ;; esac
        [ -n "$g" ] || { echo "❌ $t 的档名为空" >&2; exit 2; }
        WANT[$t]="$g"
    done
else
    case "${POS[0]}" in hermes|hermes2|openclaw|claude|openclaw2|claude2|claude3) ;; *) echo "❌ 未知目标: ${POS[0]}" >&2; exit 2 ;; esac
    [ "${#POS[@]}" -ge 2 ] || { echo "❌ 需要档名" >&2; exit 2; }
    WANT["${POS[0]}"]="${POS[1]}"
fi

# ── ① 校验档名（先全验，再落盘：不允许半途而废）──────────────────────────────
echo "════════════════════════════════════════════════════════════"
echo " 换档: $(for t in "${!WANT[@]}"; do printf '%s=%s ' "$t" "${WANT[$t]}"; done)"
echo "════════════════════════════════════════════════════════════"
for t in "${!WANT[@]}"; do
    g="${WANT[$t]}"
    if [ -z "${EXP_GEAR[$g]:-}" ]; then
        echo "❌ 目标 $t 的档名非法: '$g'" >&2
        echo "   合法档：$(gear_list | tr '\n' ' ')" >&2
        exit 2
    fi
done

# ── 护栏：本次要换的目标上不得有格在跑 ───────────────────────────────────────
if [ "$FORCE" != "1" ]; then
    busy=0
    for t in "${!WANT[@]}"; do
        # 台账列：1车道 2skill 3前端 4rep 5状态 6rc 7起 8止 9次数
        if awk -F'\t' -v t="$t" '$3==t && $5=="running"{found=1} END{exit !found}' "$STATE_FILE"; then
            echo "⛔ $t 上有格在跑（台账 $STATE_FILE 有 running 行）⇒ 拒绝换档。"
            awk -F'\t' -v t="$t" '$3==t && $5=="running"{printf "     %s %s rep=%s 起=%s\n",$3,$2,$4,$7}' "$STATE_FILE"
            echo "   要强换请加 --force（不推荐：会把档换到跑了一半的格中间）。"
            busy=1
        fi
    done
    [ "$busy" = "0" ] || exit 3
fi

# ── ② 取 key（每档一次；只打印 sha8）────────────────────────────────────────
declare -A GEAR_SHA8=()
declare -A GEAR_KVV=()
for t in "${!WANT[@]}"; do
    g="${WANT[$t]}"
    gear_env "$g" "$t" || exit $?
    GEAR_SHA8[$t]="$GEAR_KEY_SHA8"
    GEAR_KVV[$t]="$GEAR_KEY_EFFECTIVE_VAR"
done

echo "── 目标档位 ──"
for t in hermes hermes2 openclaw claude claude2 claude3; do
    [ -n "${WANT[$t]:-}" ] || continue
    g="${WANT[$t]}"
    IFS='|' read -r kv ou au <<< "${EXP_GEAR[$g]}"
    _kv="${GEAR_KVV[$t]:-$kv}"
    _note=""; [ "$_kv" = "$kv" ] || _note="  ← 临时 key（按目标覆盖）"
    printf '  %-9s 档=%-18s key=%-32s sha8=%s%s\n' "$t" "$g" "$_kv" "${GEAR_SHA8[$t]}" "$_note"
    printf '            上游 openai=%-70s\n' "$ou"
    printf '            上游 anthropic=%-67s\n' "$au"
done

# ── ③ 写标记 ─────────────────────────────────────────────────────────────────
if [ "$DRY" = "1" ]; then
    echo
    echo "（--dry-run：未写标记、未重建）"
    exit 0
fi
for t in "${!WANT[@]}"; do
    p="$(gear_marker_path "$t")"
    printf '%s\n' "${WANT[$t]}" > "$p"
    echo "  ✅ 标记已写: $p = ${WANT[$t]}"
done

# ── ④ 重建，使档生效（默认做；--no-reset 跳过）────────────────────────────
if [ "$DO_RESET" = "1" ]; then
    TG="$(IFS=,; echo "${!WANT[*]}")"
    echo
    echo "── 重建容器（切换.sh 插件=$PLUG 标签=$TAG 链路=$LINK 真实块=$REAL 目标=$TG）──"
    bash "$HERE/切换.sh" "插件=$PLUG" "标签=$TAG" "链路=$LINK" "目标=$TG" "真实块=$REAL" \
        || { echo "❌ 切换.sh 失败 —— 档标记已写但容器未重建，两者现在**不一致**，请重跑"; exit 1; }
    echo
    echo "✅ 换档完成（标记 + 容器都已更新）。核验： bash runner/换档.sh --show"
else
    echo
    echo "  ⚠️ --no-reset：只写了标记，**容器仍是旧档**，档不会变。"
    echo "     （批量路径没问题：run_matrix.sh 每子臂开跑前会重建；"
    echo "       但手工换档请去掉 --no-reset。）"
    echo
    echo "✅ 标记已写。要立刻生效： bash runner/换档.sh $(for t in "${!WANT[@]}"; do printf '%s=%s ' "$t" "${WANT[$t]}"; done)"
fi
