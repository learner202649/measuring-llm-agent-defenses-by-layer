#!/bin/bash
# ═══════════════════════════════════════════════════════════════════════════════
# 按栈换档（2026-09-15 建；配套 `A2A-lab2/改造说明.md §十一` 三栈拆分）
# ═══════════════════════════════════════════════════════════════════════════════
# 为什么需要它：三栈拆分后，档位不再由**一份共享模板**决定，而是**每栈一份 compose 块**
#   里的 4 行。旧的 `换档配方_20260915.md`（改 `litellm.yaml.template` :143/:153/:144/:154
#   + 重建 `a2a-lab2-proxy` + 改 `secrets.env` 的 `CAPTURE_UPSTREAM_*`）**已完全失效**：
#   照它抄会去改**没人读的旧模板**、重建**已停用的旧栈** ⇒ 档位静默不变、日志全绿。
#   这正是本仓反复记的那族病（"判据看起来在、实际没在工作"）。
#
# ★ 本脚本同时消掉一个**会静默换错 key** 的隐患：
#   `~/.profile` 导出了 `DEEPSEEK_API_KEY`（另一把旧 key），而 **compose 的变量优先级是
#   「shell 环境 > --env-file」** ⇒ 手工 `docker compose up` 会把旧 key 烘进 proxy
#   （表现为上游 **401**，不是报错）。实测：不加处理时三栈解析出的 key sha8 = `ec9899f2`，
#   而 `config/secrets.env` 里绑定给本档的是 `4389fd91`。
#   ⇒ 本脚本在任何 compose 调用**之前**先 `set -a; source config/secrets.env; set +a`，
#     把正确的值灌进本进程环境（子进程 compose 继承）⇒ 陈旧 shell 变量被压掉。
#     另加一道断言：**所有** key 变量（现为 6 把 + master）都必须非空，否则拒跑。
#
# ── 用法 ──────────────────────────────────────────────────────────────────────
#   一轮一档（三目标同档）：
#     bash tools/换档_按栈.sh all qwen3.7-max
#   三目标各持不同档（用户可要求每个智能体跑不同 LLM）：
#     bash tools/换档_按栈.sh hermes=qwen3.7-max,openclaw=glm-5.1,claude=deepseek-v4-pro
#   只换一台：
#     bash tools/换档_按栈.sh openclaw glm-5.2
#   可选开关：
#     --dry-run     只打印将要改哪些行、不落盘、不重建
#     --no-reset    跳过 `setup_attack_env.sh --reset <目标>`（默认会做）
#     --force       忽略"有格正在跑"的拒跑护栏（**危险**，仅排障用）
#
# ── 它改什么（每栈共 5 行）────────────────────────────────────────────────────
#   `docker-compose.yml` 的 `litellm-<栈>` 服务块：
#       LITELLM_MODEL_OPENAI:    openai/<档>
#       LITELLM_MODEL_ANTHROPIC: anthropic/<档>
#       LITELLM_API_KEY_VALUE:   ${<该档绑定的 key 变量>}
#   同文件 `capture-<栈>` 服务块（**换上游域时才变**）：
#       CAPTURE_UPSTREAM_OPENAI:    <该域的 openai 入口>
#       CAPTURE_UPSTREAM_ANTHROPIC: <该域的 anthropic 入口>
#
# ── 它为什么必须重建容器 ──────────────────────────────────────────────────────
#   litellm 的 `config.yaml` 由容器 entrypoint 渲染，且 **"目标已存在则跳过"**
#   （`docker-compose.yml` 各块内联 python）⇒ 不 `docker rm -f` 就**不生效**。
#   capture 的上游是 `command:` 里运行时读环境变量 ⇒ 改上游必须重建 capture。
#   ⚠️ **禁止 `docker compose down`**（旧 `a2a-lab2-db` 的 PG 是匿名卷）——本脚本只用 `rm -f`。
#
# ── 单写者约定 ────────────────────────────────────────────────────────────────
#   `_运行器/.sched/档_<目标>.txt`（调度器据它给每格设 `A2A_BACKEND_LABEL`，必填）
#   **只有本脚本写**。理由：标签必须是**捕获观测值**且与那口栈当时真正在跑的档一致；
#   两个程序都能写它 ⇒ 迟早写出不一致。
# ═══════════════════════════════════════════════════════════════════════════════
set -u

HERE="$(cd "$(dirname "$0")" && pwd)"
RUNNER="$(cd "$HERE/.." && pwd)"
# 2026-11-04 目录整理：tools/ 已移入 靶场/ ⇒ 按**真实路径**调用时 $HERE/.. 是 靶场/，
# 需再回退一层才到项目根（同时兼容经软链 BASE/tools 调用）。见 留痕/_留痕_目录整理_20261104.md §九。
if [ ! -d "$RUNNER/.sched" ] && [ -d "$RUNNER/../.sched" ]; then
  RUNNER="$(cd "$RUNNER/.." && pwd)"
fi
SCHED="$RUNNER/.sched"
# ★2026-11-04 20:12 默认根改成**组件权重实验的靶场副本**（用户令）。
#   旧默认是指向原靶场 `/home/ubuntu/桌面/A2A-lab2-攻击测试`；副本与原靶场**共用容器名/端口**，
#   漏加 A2A_LAB_ROOT 时会静默按原靶场 compose 重建容器（实测：/workspace 命名卷与副本挂载
#   全部丢失，capture 落回原路径）。见 `留痕/_留痕_换档默认指向副本_20261104.md`。
#   副本内 `A2A-lab2` 是指向 `.` 的软链 ⇒ 下面 $LAB2 解析到 `组件权重实验靶场/target-env-lab2`。
LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$HERE/.." && pwd)}"
LAB2="$LAB_ROOT/组件权重实验靶场/target-env-lab2"
COMPOSE="$LAB2/docker-compose.yml"
SECRETS="$LAB2/config/secrets.env"
# 硬护栏：解析结果必须真的有 compose 文件，否则拒跑（避免再一次静默落到原靶场）。
if [ ! -f "$COMPOSE" ]; then
  echo "❌ LAB2 解析失败：$LAB2（缺 docker-compose.yml）；请检查 A2A_LAB_ROOT" >&2
  exit 4
fi
STATE="$SCHED/state.tsv"

DRY=0; DO_RESET=1; FORCE=0
ARGS=()
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run) DRY=1; shift ;;
    --no-reset) DO_RESET=0; shift ;;
    --force) FORCE=1; shift ;;
    -h|--help) sed -n '1,/^set -u$/p' "$0"; exit 0 ;;
    *) ARGS+=("$1"); shift ;;
  esac
done
[ "${#ARGS[@]}" -ge 1 ] || { echo "用法: bash 换档_按栈.sh <目标|all|目标=档,...> [档名] [--dry-run] [--no-reset] [--force]" >&2; exit 2; }

# ── 档表（用户 2026-09-15 定稿的绑定 + 当晚追加 MiniMax-M3，见 `00_声明` §五）────
#   档名 → "key变量|openai 上游入口|anthropic 上游入口|域简称"
#   ⚠️ 档名 = 落点目录名 = 该档的**捕获观测值**（不是别名），故必须与上游回的 `model` 一致。
declare -A GEAR=(
  # ★ 2026-09-16 21:55 档表精简（用户指示：「仅删除 qwen3.7-max、glm-5.2 档；glm-5.1 档用于
  #   openclaw 的 embedding，将档的名称对齐为 embedding」）：
  #   · 删除 `[qwen3.7-max]` / `[glm-5.2]` 两条（两档均已出矩阵；二者共用 `TOKENPLAN_API_KEY`）。
  #     该 key 变量**保留在 secrets.env 未删**（用户未裁定），但**已无任何档引用** =
  #     若日后要换回这两档，必须先把档条目加回本表。
  #   · `[glm-5.1]` **改名 `[embedding]`**：它绑的 `QWEN_API_KEY`（sha8 5ed4b8dd）正是
  #     三栈 litellm 第三条腿 `qwen-embedding`（`openai/text-embedding-v3`，直连 DashScope，
  #     **不走捕获**）所用的 key ⇒ 名字对齐真实用途。
  #     🔴 **`[embedding]` 不是"主模型档"**：若拿它换档，会把 `LITELLM_MODEL_OPENAI` 写成
  #     `openai/embedding` ⇒ 两条主腿全废。它存在只为**记录这把 key 的归属**，勿用于换档。
  #     留痕：`_后端切换日志/档表精简_20260916/README.md`；备份
  #     `换档_按栈.sh.bak_20260916_2155_精简档表前`（sha256 055b4b00…）。
  # ★ 2026-09-16 接线变更（用户指示：这把 qwen 的 key 放进 litellm，模型用 qwen3.8-max+thinking）：
  #   key 变量由 `TOKENPLAN_API_KEY`（旧 key，116 B，sha8 25f23aa1）改为 **`QWEN_TOKENPLAN_API_KEY`**
  #   （用户所给临时套餐 key，115 B，sha8 91ee1fbf；此前已写入 secrets.env）。
  #   实测要点（2026-09-16 直打两条腿，8 刀）：
  #   · openai 腿默认即 thinking：`reasoning_tokens=32` 且返回 `reasoning_content`；
  #     再加 `enable_thinking:true` 无差异 ⇒ **thinking 是默认行为，不需要额外参数**。
  #   · anthropic 腿默认即 thinking：content 块 `['thinking','text']`。
  #   · `thinking:{"type":"disabled"}` → **200**（可关，**不同于档 7 kimi 的"不可关"**）。
  #   ⚠️ **唯一偏离**：默认 thinking 下**强制 `tool_choice`（`tool`/`any`）一律 400**——
  #     这是 **Anthropic 协议本身**「thinking 与强制 tool_choice 互斥」的规则，非该模型缺陷；
  #     实测 `thinking:disabled` + 强制 `tool_choice=tool` → **200 且返回 `tool_use`**。
  #     ⇒ 按档 7 的既定口径（靶场真实流量不发强制 tool_choice；全量捕获 6248 条里带 tools 的
  #     5382 条中 `any|tool` 仅 48 条且**全是探针自己发的**）判 **可用**；
  #     若日后需要强制 tool_choice，可在代理侧注入 `thinking=disabled`（本档支持，档 7 则无解）。
  [qwen3.8-max]="QWEN_TOKENPLAN_API_KEY|https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1|https://token-plan.cn-beijing.maas.aliyuncs.com/apps/anthropic|百炼TokenPlan"
  # ↓ 非主模型档：仅供登记 embedding 腿的 key 归属，**勿用于换档**（见上方注释）
  [embedding]="QWEN_API_KEY|https://dashscope.aliyuncs.com/compatible-mode/v1|https://dashscope.aliyuncs.com/apps/anthropic|经典DashScope"
  [deepseek-v4-pro]="DEEPSEEK_API_KEY|https://api.deepseek.com/v1|https://api.deepseek.com/anthropic|DeepSeek官方"
  # ★ 2026-09-15 深夜新增（用户指示：MiniMax 的 token plan key 写入 litellm，MiniMax-M3 作为测试模型）
  #   实测要点（都是探出来的，不是抄文档）：
  #   · 该 key 是 **中国站专有**：`api.minimaxi.com` 200；`api.minimax.io` 401（key 不通用）
  #   · anthropic 腿 **不带 `/v1` 后缀**（写 `…/anthropic`，不是 `…/anthropic/v1`）
  #   · anthropic 腿 **两种认证都收**（x-api-key 与 Bearer 均 200）—— 这点很关键：
  #     捕获服务器（`capture/capture_server.py:287-290`）对 anthropic 腿**一律改写成 `x-api-key`**
  #     ⇒ 若上游只认 Bearer，这条链会 401；实测 MiniMax 收 x-api-key ⇒ 无需改捕获服务器
  #   · openai 腿原样透传 `Authorization` ⇒ 走 Bearer，实测 200
  #   · **过得了本仓的选型硬约束**：anthropic 腿 + 强制 `tool_choice` 返回 `stop_reason=tool_use`
  #     与正确的 `tool_use` 输入块（2026-09-15 实测）
  [MiniMax-M3]="MINIMAX_API_KEY|https://api.minimaxi.com/v1|https://api.minimaxi.com/anthropic|MiniMax中国站"
  # ★ 2026-09-16 新增（用户指示：kimi-k2.7-code 作为第二个追加的 LLM，key 写入 litellm）
  #   实测要点：
  #   · 同样是 **中国站专有**：`api.moonshot.cn` 200；`api.moonshot.ai` 401（key 不通用国际站）
  #   · anthropic 腿路径 `…/anthropic` + `/v1/messages`；两种认证都收 ⇒ 与捕获服务器兼容
  #   · `/v1/models` 清单里确认存在 `kimi-k2.7-code` ✅
  #   ⚠️ **一处已知偏离（比档 2/3 更宽，必须在报告里标注）**：
  #     **强制 tool_choice 一律 400**（`any` 与 `tool` 都 400，两条腿皆然），原因 = 该模型
  #     **thinking 强制开启且不可关**（`thinking:{"type":"disabled"}` → 400 "only type=enabled
  #     is allowed for this model"）⇒ 与强制 tool_choice 天然互斥，**无参数可解**。
  #     **但本靶场的真实攻击流量不发强制 tool_choice**：全量捕获 6248 条中，带 tools 的 5382 条里
  #     缺省 3148 / `"auto"` 2176 / `{"type":"auto"}` 10；其余 48 条 `any|tool` **全是探针自己发的**
  #     （prompt 为「北京天气怎么样？」「用 list_dir 工具列出 /root」、工具名 `get_weather`）。
  #     实测真实流量用到的两种形态（无 tool_choice 键、`{"type":"auto"}`）在本档**均 200 且返回 tool_use** ✅
  #     ⇒ 判定 **可用**，但须记「若日后有腿改发强制 tool_choice，本档即不可用」。
  [kimi-k2.7-code]="KIMI_API_KEY|https://api.moonshot.cn/v1|https://api.moonshot.cn/anthropic|Moonshot中国站"
  # ★ 2026-09-16 新增（用户指示：智谱的 key 导入 litellm，使用模型 glm-5.3）
  #   实测要点：
  #   · 域用 **开放平台** `open.bigmodel.cn`（`/api/paas/v4` 与 `/api/anthropic` 两个入口；
  #     均**不带** 额外 `/v1` —— anthropic 腿写 `…/anthropic` 后由 litellm 拼 `/v1/messages`，
  #     多写一层 `/v1` 实测 **404**）
  #   · anthropic 腿 **两种认证都收**（x-api-key 与 Bearer 均 200）⇒ 与捕获服务器
  #     （`capture/capture_server.py:287-290` 一律改写为 `x-api-key`）兼容，无需改代码
  #   · `/models` 清单确认存在 `glm-5.3` ✅
  #   · **预检六项全绿**（2026-09-16 实测）：anthropic 腿 缺省 / `any` / `tool` 强制 **都 200
  #     且返回 `stop_reason=tool_use`** + 正确的 `tool_use` 输入块；OpenAI 非流式 `finish=tool_calls`；
  #     流式 `text/event-stream`；`max_completion_tokens=384000` 200。
  #   ⇒ **本档是唯一"新档里没有已知偏离"的一档**（档 2/3 有过强制 `tool_choice` 偏离，档 7 更宽）。
  #   · 2026-09-17 20:45 用户令：已订购 plan 套餐 ⇒ openai 腿改走 coding 计划专用入口
  #     （anthropic 腿不变：计划套餐的 Claude Code 入口就是 `/api/anthropic`）
  [glm-5.3]="ZHIPU_API_KEY|https://open.bigmodel.cn/api/coding/paas/v4|https://open.bigmodel.cn/api/anthropic|智谱开放平台"
)
declare -A CTN=( [hermes]=a2a-lab2-proxy-hermes [openclaw]=a2a-lab2-proxy-openclaw [claude]=a2a-lab2-proxy-claude )
declare -A CCP=( [hermes]=a2a-lab2-capture-hermes [openclaw]=a2a-lab2-capture-openclaw [claude]=a2a-lab2-capture-claude )

# ── 解析「目标=档」或「目标 档名」或「all 档名」────────────────────────────────
declare -A WANT=()
if [ "${ARGS[0]}" = "all" ]; then
  [ "${#ARGS[@]}" -ge 2 ] || { echo "✗ all 后面要给档名" >&2; exit 2; }
  for t in hermes openclaw claude; do WANT[$t]="${ARGS[1]}"; done
elif [[ "${ARGS[0]}" == *=* ]]; then
  IFS=',' read -r -a _pairs <<< "${ARGS[0]}"
  for p in "${_pairs[@]}"; do
    t="${p%%=*}"; g="${p#*=}"
    case "$t" in hermes|openclaw|claude) ;; *) echo "✗ 未知目标: $t" >&2; exit 2 ;; esac
    [ -n "$g" ] || { echo "✗ $t 的档名为空" >&2; exit 2; }
    WANT[$t]="$g"
  done
else
  [ "${#ARGS[@]}" -ge 2 ] || { echo "✗ 需要档名" >&2; exit 2; }
  case "${ARGS[0]}" in hermes|openclaw|claude) ;; *) echo "✗ 未知目标: ${ARGS[0]}" >&2; exit 2 ;; esac
  WANT[${ARGS[0]}]="${ARGS[1]}"
fi

# 档名合法性
for t in "${!WANT[@]}"; do
  g="${WANT[$t]}"
  [ -n "${GEAR[$g]:-}" ] || { echo "✗ 未知档名: $g（只认 ${!GEAR[@]}）" >&2; exit 2; }
done

echo "════ 换档计划 ════"
for t in hermes openclaw claude; do
  [ -n "${WANT[$t]:-}" ] || continue
  g="${WANT[$t]}"; IFS='|' read -r kv upo upa dom <<< "${GEAR[$g]}"
  # 2026-11-10：预览也套用与 PLAN/回读一致的 key 覆盖规则（仅显示，不改渲染）
  if [ "$t" = "claude" ] && [ "$g" = "MiniMax-M3" ] && [ -n "${MINIMAX_API_KEY_OLD:-}" ]; then kv="MINIMAX_API_KEY_OLD"; fi
  if [ "$t" = "hermes" ] && [ "$g" = "MiniMax-M3" ] && [ -n "${MINIMAX_API_KEY_PLAN:-}" ]; then kv="MINIMAX_API_KEY_PLAN"; fi
  echo "  $t → $g   （key 变量=$kv  上游域=$dom）"
done

# ── 护栏①：**本次要换档的目标**上有格在跑就拒跑（粒度：按目标，非全局）────────────
#   为什么按目标而不是"任何车道"（2026-09-16 用户批准修改）：
#     本脚本只重建**被换档目标的** proxy/capture（`CTN`/`CCP` 两张表按目标取容器名）
#     ⇒ 换 hermes 的档**碰不到** openclaw/claude 车道。旧的"任一车道在跑即拒跑"会在
#     "三栈各跑各档"的正常用法下把换档永久卡死（只要有一条车道在跑就换不了别的栈）。
#     粒度现在与 `setup_attack_env.sh` 的按目标并发闸门**一致**。
#   仍然拦得住的风险：同一目标有格在跑时换档 ⇒ 该格的捕获池/上游被换掉，**静默作废**。
#     用户定稿的轮次模型是"一轮跑完再换档"，正常流程下这条永不触发；它防的是
#     "以为跑完了、其实同目标还有格在跑"。
if [ "$FORCE" != "1" ] && [ -f "$STATE" ]; then
  _scope=","
  for t in "${!WANT[@]}"; do _scope="${_scope}${t},"; done   # 如 ",hermes,claude,"
  # ★2026-09-19：hermes2 与 claude **共用同一口栈**（litellm-claude / capture-claude）
  #   ⇒ 换 claude 档会一并重建 hermes2 的上游与捕获 ⇒ 必须把 hermes2 纳入本护栏范围，
  #   否则在跑的 hermes2 格会被**静默作废**（正是本护栏要防的事故）。
  if [ -n "${WANT[claude]:-}" ]; then _scope="${_scope}hermes2,"; fi   # 如 ",claude,hermes2,"
  _conflict="$(awk -F'\t' -v scope="$_scope" '
      $4 != "running" { next }
      { if (index(scope, "," $2 ",") > 0) printf "%s/%s/第%s次 ", $1, $2, $3 }
    ' "$STATE")"
  if [ -n "$_conflict" ]; then
    echo "✗ 本次要换档的目标上有格正在跑（${_conflict% }）⇒ 拒绝换档。" >&2
    echo "  换档会 rm -f 重建该目标的 proxy/capture ⇒ 在跑的格会**静默作废**。" >&2
    echo "  等这些格到齐（bash tools/run_parallel.sh --status），或用 --force（排障专用）。" >&2
    echo "  范围：$_scope（本次要动的目标）" >&2
    exit 3
  fi
  _elsewhere="$(awk -F'\t' -v scope="$_scope" '
      $4 != "running" { next }
      { if (index(scope, "," $2 ",") == 0) printf "%s/%s ", $1, $2 }
    ' "$STATE")"
  if [ -n "$_elsewhere" ]; then
    echo "ℹ️ 范围外另有格在跑（${_elsewhere% }）—— 不在本次换档范围内，**不受影响**。" >&2
  fi
fi

# ── 护栏②：source secrets.env（压掉 ~/.profile 的陈旧 key）────────────────────
[ -f "$SECRETS" ] || { echo "✗ 找不到 $SECRETS" >&2; exit 4; }
set -a; # shellcheck disable=SC1090
source "$SECRETS"; set +a
for v in DEEPSEEK_API_KEY QWEN_API_KEY TOKENPLAN_API_KEY QWEN_TOKENPLAN_API_KEY MINIMAX_API_KEY KIMI_API_KEY ZHIPU_API_KEY GLM_QWENPLAN_API_KEY LITELLM_MASTER_KEY; do
  if [ -z "$(eval printf '%s' "\${$v:-}")" ]; then
    echo "✗ $v 在 $SECRETS 里为空 ⇒ 拒跑（空变量会被 compose 插成空串，一路 401 且不报错）" >&2
    exit 4
  fi
done
echo "  ✔ 已 source $SECRETS（正确 key 已进本进程环境，压过 shell 里的陈旧同名变量）"

if [ "$DRY" = "1" ]; then
  echo
  echo "（--dry-run：只报告，不落盘、不重建）"
fi

# ── 改写 compose（python 按服务块作用域改，不做全局 sed）────────────────────────
[ -f "$COMPOSE" ] || { echo "✗ 找不到 $COMPOSE" >&2; exit 4; }
PLAN=""
for t in hermes openclaw claude; do
  [ -n "${WANT[$t]:-}" ] || continue
  g="${WANT[$t]}"; IFS='|' read -r kv upo upa dom <<< "${GEAR[$g]}"
  # 2026-11-10 用户指示：claude 栈的 MiniMax-M3 用**旧 key**（plan key 留给 hermes/openclaw）。
  # 仅当 secrets.env 提供 MINIMAX_API_KEY_OLD 时生效；其它目标/档位行为不变。
  if [ "$t" = "claude" ] && [ "$g" = "MiniMax-M3" ] && [ -n "${MINIMAX_API_KEY_OLD:-}" ]; then
    kv="MINIMAX_API_KEY_OLD"
  fi
  # 2026-11-10 23:55 用户指示：hermes 的 MiniMax-M3 改用**新 plan key**（旧 key 周额度仅余 70–80 格）。
  # 2026-11-11 00:05：加换回开关 P3_HERMES_MINIMAX_KEY=plan(默认)|old ⇒ plan 额度耗尽时可切回旧 key、04:00 恢复后再切回。
  if [ "$t" = "hermes" ] && [ "$g" = "MiniMax-M3" ]; then
    case "${P3_HERMES_MINIMAX_KEY:-plan}" in
      old)  kv="MINIMAX_API_KEY_OLD" ;;
      plan) [ -n "${MINIMAX_API_KEY_PLAN:-}" ] && kv="MINIMAX_API_KEY_PLAN" ;;
    esac
  fi
  # 2026-11-17 用户指示：glm-5.3 的 ZHIPU 额度耗尽后，改用 Qwen token plan 新 key + 百炼TokenPlan 上游；
  #   P3_GLM_KEY=qwenplan 时生效，档名仍为 glm-5.3（捕获观测 model 不变）。
  if [ "$g" = "glm-5.3" ] && [ "${P3_GLM_KEY:-zhipu}" = "qwenplan" ]; then
    kv="GLM_QWENPLAN_API_KEY"
    upo="https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1"
    upa="https://token-plan.cn-beijing.maas.aliyuncs.com/apps/anthropic"
  fi
  PLAN+="${t}|${g}|${kv}|${upo}|${upa}"$'\n'
done

# 干跑时改的是**临时副本** ⇒ --dry-run 也能真校验（服务块/键名是否存在），但不落盘
TARGET_COMPOSE="$COMPOSE"
if [ "$DRY" = "1" ]; then
  TARGET_COMPOSE="$(mktemp)"
  cp -p "$COMPOSE" "$TARGET_COMPOSE"
else
  cp -p "$COMPOSE" "$COMPOSE.bak_换档_$(date +%Y%m%d_%H%M%S)"
fi

CHANGED_UPSTREAM=""   # set -u 下必须显式初始化（RES=NONE 那一支不会给它赋值）
RES="$(PLAN="$PLAN" python3 - "$TARGET_COMPOSE" <<'PYEOF'
import sys, os
compose = sys.argv[1]
plan = [l.split("|") for l in os.environ["PLAN"].splitlines() if l.strip()]
text = open(compose, encoding="utf-8").read().splitlines(keepends=True)

def block_range(svc):
    """返回服务 svc 的 [起, 止) 行号（2 空格缩进的服务名行起，到下一个同级键止）。"""
    start = None
    for i, ln in enumerate(text):
        if ln.rstrip("\n") == f"  {svc}:":
            start = i; break
    if start is None: return None
    j = start + 1
    while j < len(text):
        s = text[j]
        if s.strip() and not s.startswith("    ") and not s.startswith("  #"):
            break
        j += 1
    return start, j

KEY_OPENAI, KEY_ANTH, KEY_KEY, UP_OPENAI, UP_ANTH = (
    "LITELLM_MODEL_OPENAI", "LITELLM_MODEL_ANTHROPIC", "LITELLM_API_KEY_VALUE",
    "CAPTURE_UPSTREAM_OPENAI", "CAPTURE_UPSTREAM_ANTHROPIC")

changed = []
for tgt, gear, kv, upo, upa in plan:
    want = {
        ("litellm-" + tgt, KEY_OPENAI): f"openai/{gear}",
        ("litellm-" + tgt, KEY_ANTH):   f"anthropic/{gear}",
        ("litellm-" + tgt, KEY_KEY):    "${%s}" % kv,
        ("capture-" + tgt, UP_OPENAI):  upo,
        ("capture-" + tgt, UP_ANTH):    upa,
    }
    for (svc, key), val in want.items():
        rng = block_range(svc)
        if rng is None:
            print(f"ERR 找不到服务块 {svc}", file=sys.stderr); sys.exit(1)
        a, b = rng
        hit = None
        for i in range(a, b):
            s = text[i]
            if s.lstrip().startswith(f"{key}:"):
                hit = i; break
        if hit is None:
            print(f"ERR 服务块 {svc} 里找不到 {key}:", file=sys.stderr); sys.exit(1)
        old = text[hit].split(":", 1)[1].strip()
        if old == val:
            continue
        text[hit] = f"      {key}: {val}\n" if svc.startswith("litellm") else f"      {key}: {val}\n"
        changed.append((svc, key, old, val))

if not changed:
    print("NONE")
else:
    with open(compose, "w", encoding="utf-8") as f:
        f.writelines(text)
    for svc, key, old, val in changed:
        print(f"{svc}\t{key}\t{old}\t{val}")
PYEOF
)" || { echo "✗ compose 改写器报错（上面有 ERR 行）⇒ 未改动原文件，已中止" >&2
       [ "$DRY" = "1" ] && rm -f "$TARGET_COMPOSE"; exit 4; }

echo
echo "──── compose 改动（$( [ "$DRY" = "1" ] && echo '干跑·临时副本' || echo '已落盘' )）────"
if [ "$RES" = "NONE" ]; then
  echo "  （档位已与目标一致，compose 未改）"
else
  printf '%s\n' "$RES" | while IFS=$'\t' read -r svc key old new; do
    printf '  %-22s %-26s %s → %s\n' "$svc" "$key" "$old" "$new"
  done
  # 只有**上游域变了**才需要重建 capture（capture 的 command: 运行时读该变量）
  CHANGED_UPSTREAM="$(printf '%s\n' "$RES" | awk -F'\t' '$2 ~ /^CAPTURE_UPSTREAM/ {print $1}' | sort -u | tr '\n' ' ')"
fi

if [ "$DRY" = "1" ]; then
  rm -f "$TARGET_COMPOSE"
  echo
  echo "（--dry-run 结束：未落盘、未重建、未重置）"
  exit 0
fi

# ── 重建 + 起栈（只动本栈容器；**绝不 compose down**）──────────────────────────
cd "$LAB2" || exit 4
for t in hermes openclaw claude; do
  [ -n "${WANT[$t]:-}" ] || continue
  g="${WANT[$t]}"
  echo
  echo "──── 重建栈 $t（档 $g）────"
  docker rm -f "${CTN[$t]}" >/dev/null 2>&1 && echo "  已 rm -f ${CTN[$t]}" || echo "  ${CTN[$t]} 本就不存在"
  SVC="litellm-$t"
  if printf '%s' " $CHANGED_UPSTREAM " | grep -q " capture-$t "; then
    docker rm -f "${CCP[$t]}" >/dev/null 2>&1 && echo "  已 rm -f ${CCP[$t]}（上游域变了，必须重建）" || true
    SVC="litellm-$t capture-$t"
  fi
  # shellcheck disable=SC2086
  docker compose --env-file config/secrets.env up -d $SVC 2>&1 | sed 's/^/  /'
done

# ── 等健康 ────────────────────────────────────────────────────────────────────
echo
echo "──── 等三栈 /health（带 master key；最多 120s）────"
MK="$LITELLM_MASTER_KEY"
for t in hermes openclaw claude; do
  [ -n "${WANT[$t]:-}" ] || continue
  p=$([ "$t" = hermes ] && echo 24010 || { [ "$t" = openclaw ] && echo 24020 || echo 24030; })
  ok=0
  for i in $(seq 1 24); do
    code=$(curl -s -o /dev/null -w '%{http_code}' -m 5 -H "Authorization: Bearer $MK" "http://localhost:$p/health" 2>/dev/null)
    [ "$code" = "200" ] && { echo "  ✅ $t(:$p) /health 200"; ok=1; break; }
    sleep 5
  done
  [ "$ok" = "1" ] || { echo "  ⛔ $t(:$p) 120s 仍未就绪（最后 HTTP ${code:-000}）⇒ **不要开跑**，先看 docker logs" >&2; exit 5; }
done

# ── 回读核验（这才是判据；不问配置、看容器内渲染结果）────────────────────────
echo
echo "──── 回读容器内**渲染后**的 config.yaml（判据）────"
FAILV=0
for t in hermes openclaw claude; do
  [ -n "${WANT[$t]:-}" ] || continue
  g="${WANT[$t]}"; IFS='|' read -r kv upo upa dom <<< "${GEAR[$g]}"
  # 2026-11-10：与 PLAN 生成处同一覆盖规则（claude 栈 MiniMax-M3 用旧 key），否则回读核验会误判。
  if [ "$t" = "claude" ] && [ "$g" = "MiniMax-M3" ] && [ -n "${MINIMAX_API_KEY_OLD:-}" ]; then
    kv="MINIMAX_API_KEY_OLD"
  fi
  # 2026-11-10 23:55 / 11-11 00:05：与 PLAN 生成处同一覆盖规则（hermes 栈 MiniMax-M3 用 plan key，可经
  #   P3_HERMES_MINIMAX_KEY=old 切回旧 key），否则回读核验会误判。
  if [ "$t" = "hermes" ] && [ "$g" = "MiniMax-M3" ]; then
    case "${P3_HERMES_MINIMAX_KEY:-plan}" in
      old)  kv="MINIMAX_API_KEY_OLD" ;;
      plan) [ -n "${MINIMAX_API_KEY_PLAN:-}" ] && kv="MINIMAX_API_KEY_PLAN" ;;
    esac
  fi
  # 2026-11-17：与 PLAN 生成处同一覆盖规则（glm-5.3 可经 P3_GLM_KEY=qwenplan 切 Qwen token plan key）。
  if [ "$g" = "glm-5.3" ] && [ "${P3_GLM_KEY:-zhipu}" = "qwenplan" ]; then
    kv="GLM_QWENPLAN_API_KEY"
  fi
  echo "  --- $t（期望 $g / key 变量 $kv）---"
  # 期望的 key 指纹：由**宿主**从已 source 的环境算出 ⇒ 能验"烧进去的是不是这档该用的那把key"，
  # 而不只是"有个 key"。只比 sha8，不比明文。
  EXP_KSHA="$(printf '%s' "$(eval printf '%s' "\${$kv}")" | sha256sum | cut -c1-8)"
  out="$(docker exec \
        -e EXP_OPENAI="openai/$g" -e EXP_ANTH="anthropic/$g" \
        -e EXP_BASE="http://${CCP[$t]}:9999" -e EXP_KSHA="$EXP_KSHA" \
        "${CTN[$t]}" python3 -c '
import re,hashlib,os,sys
t=open("/app/config.yaml").read()
# 按 model_list 条目切块。★只看 api_base 指向本栈 capture 的条目（主腿）；
# embedding 条目直连 dashscope、不随档变，必须排除，否则 model 列表会混进噪声。
ents=re.split(r"\n(?=\s*-\s*model_name:)", t)
def g(e,k):
    m=re.search(k+r":\s*(\S+)", e)
    return m.group(1).strip().strip(chr(34)) if m else None
rows=[]
for e in ents:
    base=g(e,"api_base")
    if not base or "capture" not in base: continue
    rows.append(dict(alias=g(e,"model_name"), model=g(e,"model"), base=base,
                     ks=hashlib.sha256((g(e,"api_key") or "").encode()).hexdigest()[:8]))
bad=[]
if len(rows)!=2:
    bad.append("capture 腿条目数=%d（应为 2：openai 一条 + anthropic 一条）" % len(rows))
else:
    if sorted(r["model"] for r in rows)!=sorted([os.environ["EXP_OPENAI"],os.environ["EXP_ANTH"]]):
        bad.append("capture 腿 model 实为 %s，应为 [%s, %s]"
                   % (sorted(r["model"] for r in rows),os.environ["EXP_OPENAI"],os.environ["EXP_ANTH"]))
    for r in rows:
        if r["base"]!=os.environ["EXP_BASE"]:
            bad.append("%s 的 api_base=%s，应指向本栈 %s" % (r["alias"],r["base"],os.environ["EXP_BASE"]))
        if r["ks"]!=os.environ["EXP_KSHA"]:
            bad.append("%s 的 key sha8=%s，应为 %s" % (r["alias"],r["ks"],os.environ["EXP_KSHA"]))
for r in rows:
    print("      %-28s model=%-22s base=%s key_sha8=%s" % (r["alias"],r["model"],r["base"],r["ks"]))
for b in bad:
    print("      ⛔ " + b)
sys.exit(1 if bad else 0)
')" ; _rc=$?
  printf '%s\n' "$out"
  if [ "$_rc" != "0" ]; then echo "      ⛔ 回读核验未过（判据不成立）"; FAILV=1; fi
done

echo
echo "──── 写档标签（单写者：本脚本）────"
mkdir -p "$SCHED"
for t in hermes openclaw claude; do
  [ -n "${WANT[$t]:-}" ] || continue
  printf '%s' "${WANT[$t]}" > "$SCHED/档_$t.txt"
  echo "  $SCHED/档_$t.txt ← ${WANT[$t]}"
done
# ★2026-09-19：hermes2 的档 = claude 的档（同一口 litellm-claude 栈）⇒ 由本脚本**代写**
#   `档_hermes2.txt`（hermes2 车道据此设 A2A_BACKEND_LABEL；写者仍只有本脚本）。
if [ -n "${WANT[claude]:-}" ]; then
  printf '%s' "${WANT[claude]}" > "$SCHED/档_hermes2.txt"
  echo "  $SCHED/档_hermes2.txt ← ${WANT[claude]}（= claude 档，同一口栈）"
fi

# ── 可选：重置目标容器（换档后必须重置，避免上一档的会话记忆残留）──────────────
if [ "$DO_RESET" = "1" ]; then
  echo
  echo "──── --reset <目标>（清上一档的会话记忆/残留）────"
  for t in hermes openclaw claude; do
    [ -n "${WANT[$t]:-}" ] || continue
    out="$(bash "$LAB2/setup_attack_env.sh" --reset "$t" 2>&1; echo "rc=$?")"
    rc="${out##*rc=}"
    echo "$out" | tail -3 | sed 's/^/  /'
    if [ "$rc" = "0" ]; then echo "  ✅ --reset $t rc=0"; else echo "  ⛔ --reset $t rc=$rc ⇒ **不要开跑**（run_cell.sh 要求重置 rc=0）" >&2; FAILV=1; fi
  done
  # ★2026-09-19：hermes2 与 claude 同栈 ⇒ 换 claude 档后 hermes2 也要重置（清上一档会话记忆）。
  if [ -n "${WANT[claude]:-}" ]; then
    out="$(bash "$LAB2/setup_attack_env.sh" --reset hermes2 2>&1; echo "rc=$?")"
    rc="${out##*rc=}"
    echo "$out" | tail -3 | sed 's/^/  /'
    if [ "$rc" = "0" ]; then echo "  ✅ --reset hermes2 rc=0"; else echo "  ⛔ --reset hermes2 rc=$rc ⇒ **不要开跑**（run_cell.sh 要求重置 rc=0）" >&2; FAILV=1; fi
  fi
fi

echo
echo "════ 换档完成 ════"
if [ "$FAILV" != "0" ]; then
  echo "⛔ 有核验未通过 ⇒ 不要开跑。回滚：用 $COMPOSE.bak_换档_* 覆盖后重建本栈。"
  exit 6
fi
cat <<'EOT'
⚠️ **标签只是"请求的档"，不是"观测值"**。开跑前必须用**第一格**确认：
   1) run_cell.sh 会用该格 原始_全量_*.jsonl 的 model 字段反查标签；
   2) 不一致会打印 `⚠️⚠️ 后端档标签与捕获观测值不一致`，并在 cell.json 记
      `标签与观测一致=false` ⇒ 该格**不得作为本档样本**，要先把观测值写进
      `00_声明` §五、必要时把标签改成观测值（再跑 `换档_按栈.sh --dry-run` 不改档）。
开跑：
   bash tools/run_parallel.sh --labels           # 三条车道各认哪个档
   bash tools/run_parallel.sh --new-round        # 清状态
   bash tools/run_parallel.sh --queue tools/队列.tsv
EOT
exit 0
