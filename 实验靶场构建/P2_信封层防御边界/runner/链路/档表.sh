#!/bin/bash
# ============================================================================
# 档表 —— 本实验「后端 LLM 档」的**唯一真源**（2026-10-08 建）
#
# 为什么需要它：此前「重建容器后用哪个 LLM」被**硬编码在五处**
#   （链路_经中转.override.yml / hermes.yaml.template.直连 / 切换.sh::oc_patch /
#     重建_claude.sh / 信封层.override.yml），换档靠手改 → 2026-10-08 出现
#     「部署跑的是 deepseek-v4-pro、结果却落进 glm-5.3/ 目录」的整格作废。
#   ⇒ 全部改为**读本档表**，换档只经 `runner/换档.sh` 一条入口。
#
# 【唯一写者】档标记 `runner/.sched/档_<目标>.txt` 只由 `runner/换档.sh` 写；
#   其它脚本一律**只读**。铁律：部署的档 = 目录名档标签 = 捕获件文件名档标签，
#   三者同源于该标记。
#
# 【档名 = 真实上游 id = 捕获观测值】不是别名。别名（`deepseek-v4-flash` /
#   `-anthropic`）是 litellm 侧的**句柄**，故意不变；「谁在答」只看捕获 `model`。
#
# 【不含任何明文 key】本文件只存 **key 的变量名**；值在 `gear_env` 运行时从
#   `<靶场>/config/secrets.env` 取，**只在本进程内使用，不落盘、不打印**
#   （对外只给 sha8 指纹）。
#
# 用法（在别的脚本里 source）：
#   . "<本文件>"
#   gear_env glm-5.3        # ⇒ 导出 GEAR_MODEL / GEAR_KEY_VALUE(SHA8) / GEAR_UPSTREAM_*
#   gear_current hermes     # ⇒ 打印 hermes 当前档（读标记，无标记则默认档）
# ============================================================================

# ── 靶场位置（与 切换.sh / run_matrix.sh 同款解析）────────────────────────────
GEAR_LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
GEAR_LAB2="$GEAR_LAB_ROOT/A2A-lab2/target-env-lab2"

# ── 默认档（= 改造前硬编码值 ⇒ 不传档时行为逐字不变）──────────────────────────
GEAR_DEFAULT="deepseek-v4-pro"

# ── 档表 ─────────────────────────────────────────────────────────────────────
#   档名 → "key变量名|openai 上游入口|anthropic 上游入口"
#   ⚠️ 档名必须与上游回的 `model` 一致（它是捕获观测值、也是落点目录名）。
#   ⚠️ `qwen3.8-max` 用 `TOKENPLAN_API_KEY`（TokenPlan，aliyuncs）。`glm-5.3` 自 **2026-10-14 起
#      改走**智谱官方 bigmodel.cn**（`ZHIPU_API_KEY`；用户 2026-10-14 令换 key+url）——原 TokenPlan
#      档位留痕见 `留痕_靶场改动_20261014_glm转智谱/`。档名 `glm-5.3` 未变（实测上游回 `model=glm-5.3`）
#      ⇒ 三者同源不破。
#      `deepseek-v4-pro` 自 **2026-10-13 起改回官方 DeepSeek**（`DEEPSEEK_API_KEY`，
#      `api.deepseek.com`；用户 2026-10-13 令）——TokenPlan 该档额度已于 2026-10-13 耗尽
#      （`Throttling.AllocationQuota`，reset 2026-11-04）。档名 `deepseek-v4-pro` 未变
#      ⇒ 官方 `model` 观测值仍为 `deepseek-v4-pro`（已核 `GET /v1/models`）⇒ 三者同源不破。
#   ⚠️ kimi / MiniMax 是**中国站专有** key：国际站（api.moonshot.ai / api.minimax.io）401。
#      anthropic 腿**不带** `/v1` 后缀（写 `…/anthropic`，由上游/代理再拼 /v1/messages）。
declare -A EXP_GEAR=(
  [deepseek-v4-pro]="DEEPSEEK_API_KEY|https://api.deepseek.com/v1|https://api.deepseek.com/anthropic"
  [glm-5.3]="ZHIPU_API_KEY|https://open.bigmodel.cn/api/coding/paas/v4|https://open.bigmodel.cn/api/anthropic"
  [qwen3.8-max]="TOKENPLAN_API_KEY|https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1|https://token-plan.cn-beijing.maas.aliyuncs.com/apps/anthropic"
  [kimi-k2.7-code]="KIMI_API_KEY|https://api.moonshot.cn/v1|https://api.moonshot.cn/anthropic"
  [MiniMax-M3]="MINIMAX_API_KEY|https://api.minimaxi.com/v1|https://api.minimaxi.com/anthropic"
)

# ── 档名清单（一行一个，供报错提示 / --dry-run）───────────────────────────────
gear_list() {
    printf '%s\n' "${!EXP_GEAR[@]}" | sort
}

# ── 标记文件路径 ─────────────────────────────────────────────────────────────
GEAR_SCHED_DIR="${GEAR_SCHED_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/.sched}"
gear_marker_path() { echo "$GEAR_SCHED_DIR/档_$1.txt"; }

# ── 上游短标签（写进 格元数据.json 的「上游」字段；由 URL 反推，不手写）─────────
gear_upstream_label() {   # $1 = 上游 URL
    case "${1:-}" in
        *token-plan*|*aliyuncs*) echo tokenplan ;;
        *bigmodel*)              echo zhipu ;;
        *deepseek*)              echo deepseek ;;
        *moonshot*)              echo moonshot ;;
        *minimaxi*|*minimax*)    echo minimax ;;
        "")                      echo unknown ;;
        *)                       echo "$1" ;;
    esac
}

# ── 读某目标当前档（标记 → 默认）─────────────────────────────────────────────
gear_current() {
    local p; p="$(gear_marker_path "$1")"
    if [ -s "$p" ]; then cat "$p"; else echo "$GEAR_DEFAULT"; fi
}

# ── 取档：导出 GEAR_MODEL / GEAR_KEY_VAR / GEAR_KEY_VALUE / GEAR_KEY_SHA8 /
#        GEAR_UPSTREAM_OPENAI / GEAR_UPSTREAM_ANTHROPIC
#    返回值：0 成功；2 档名非法；1 缺 secrets.env 或该 key 为空
gear_env() {
    local g="${1:-}"
    local spec="${EXP_GEAR[$g]:-}"
    if [ -z "$spec" ]; then
        echo "❌ 未知档: '$g'" >&2
        echo "   合法档：$(gear_list | tr '\n' ' ')" >&2
        return 2
    fi
    local kv ou au
    IFS='|' read -r kv ou au <<< "$spec"
    if [ ! -f "$GEAR_LAB2/config/secrets.env" ]; then
        echo "❌ 缺 $GEAR_LAB2/config/secrets.env" >&2
        return 1
    fi
    # ★只在子壳内取值，避免把整份 secrets.env 泄进本进程的全局环境
    local val
    val="$( set -a; . "$GEAR_LAB2/config/secrets.env" >/dev/null 2>&1; set +a; printf '%s' "${!kv:-}" )"
    # ★2026-10-18（用户令 · hermes2 glm 临时 key）：允许**按目标**覆盖 key，原 key 不删。
    #   约定：secrets.env 可放 `<原变量名>__<目标>`（如 ZHIPU_API_KEY__hermes2）；
    #   只在 `gear_env <档> <目标>` 且该变量非空时生效 ⇒ 无目标/无该变量的调用行为逐字不变。
    local tgt="${2:-}" evalv="$kv"
    if [ -n "$tgt" ]; then
        local tvar="${kv}__${tgt//-/_}" tval
        tval="$( set -a; . "$GEAR_LAB2/config/secrets.env" >/dev/null 2>&1; set +a; printf '%s' "${!tvar:-}" )"
        [ -n "$tval" ] && { val="$tval"; evalv="$tvar"; }
    fi
    if [ -z "$val" ]; then
        echo "❌ secrets.env 里缺 $kv（档 $g）" >&2
        return 1
    fi
    export GEAR_MODEL="$g"
    export GEAR_KEY_VAR="$kv"
    export GEAR_KEY_EFFECTIVE_VAR="$evalv"
    export GEAR_KEY_VALUE="$val"
    export GEAR_KEY_SHA8="$(printf '%s' "$val" | sha256sum | cut -c1-8)"
    export GEAR_UPSTREAM_OPENAI="$ou"
    export GEAR_UPSTREAM_ANTHROPIC="$au"
    return 0
}
