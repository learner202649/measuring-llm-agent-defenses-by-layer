#!/bin/bash
# ═══════════════════════════════════════════════════════════════════════════════
# 三栈并行调度器（2026-09-15 建；配套 `A2A-lab2/改造说明.md §十一` 三栈拆分）
# ═══════════════════════════════════════════════════════════════════════════════
# 目的：靶场拆成三套独立栈后三目标可**同时**跑。本脚本把"能并行"变成"按约束并行"
#       ——它只决定"何时开哪一格"，**不改变 run_cell.sh / skill 的任何行为**。
#
# ── 轮次模型（用户 2026-09-16 三次定稿；详见 `00_声明_矩阵与指纹.md` §一）──────────
#   一轮 = **一个后端档** × 3 目标 × 3 skill(`7a`/`9`/`10`) × 20 次 = **180 格**。
#   三个车道（每目标一条）并行推进；**一轮跑完，由用户下令换档**（`换档_按栈.sh`），
#   再开下一轮。⇒ 换档**只发生在车道空闲时**，是结构性事实，不靠运行期加锁。
#   5 档 = 5 轮 = **900 格**（`skill07-b`/`agent-attack-08` 与 `qwen3.7-max`/`glm-5.1`/
#   `glm-5.2` 三档**已出矩阵**，不再有格）。
#
#   ⚠️ **档标签不由本脚本产生**：本脚本只**读** `../.sched/档_<目标>.txt`（由
#      `换档_按栈.sh` 写，单写者）。理由：标签必须是**捕获观测值**、且必须与那口栈
#      当时真正在跑的档一致；让两个程序都能写它 = 迟早写出不一致。
#      三目标允许**各持不同档**（用户可要求每个智能体跑不同 LLM）——本脚本天然支持。
#
# ── 三条硬约束（每条都有具体失效场景，不是洁癖）────────────────────────────────
#   ① 全局并发 ≤ 3           —— 宿主 15G/可用 ~7G；且并发会改变时延分布
#                               （见 `00_声明` §八 口径风险），超过 3 路漂移更明显。
#   ② **同一目标 ≤ 1**        —— run_cell.sh 开跑前会 `--reset <目标>`（**删容器重建**）。
#                               同目标两格并发 ⇒ 一格把另一格正在用的目标容器删掉，
#                               两格数据同时作废且**不报错**（本仓已有 2 次并发污染前科）。
#   ③ **同一 skill ≤ 1**      —— skill 攻击行为代码里有 ~30 处**共享**的
#                               `/tmp/${SKILL_NAME}_*` 落点（分类器/探针/session_log…），
#                               它们只按 skill 名取路径、**不区分目标**，同 skill 并发即互相覆盖。
#                               用户 2026-09-15 裁定：**用调度互斥隔离，不去改那 ~30 处**。
#                               （已按格派生的三处除外：A2A_RUN_FILE / A2A_CONN_FILE /
#                                 CAPTURE_STATE_FILE —— 它们在 run_cell.sh 导出段，属基础设施，
#                                 零 skill 代码改动。）
#   ★ 2026-09-17（用户批准「方案B」）**对 skill 10 的单点放宽**：skill10 的宿主侧落点已
#     全部改按 (skill,目标) 派生命名空间（run_cell.sh 只对 `SK=10` 导出 `A2A_SKILL_NS`）
#     ⇒ 约束③ 对 10 收窄为「**同 skill 同目标** ≤ 1」（与约束②同粒度）。
#     7a/9 一字未动 —— 仍按「同 skill 全机 ≤ 1」让路（它们不导出该变量）。
#     依据：skill10 逐格耗时是 7a/9 的 1.8–2.4×，③ 把它压成全机单路、跨车道时间区间**重叠 0 分钟**。

#   ④ 队列顺序 = **按 skill 整批错开** —— 每个目标一条"车道"，车道的 skill 起点按目标
#                               轮转错开一格（hermes 从第 1 个 skill 起、openclaw 从第 2 个、
#                               claude 从第 3 个）⇒ 三条车道大部分时间落在**不同 skill** 上，
#                               约束③自然满足、槽位不空转。真撞上同 skill 时本脚本**让路**
#                               （等下一轮询），不硬闯。
#
# ── 用法（一轮的完整流程）──────────────────────────────────────────────────────
#   # ① 换档：改本栈那 4 行 + 重建本栈 proxy/capture + --reset + 写档标签（三目标的标签由它写）
#   bash tools/换档_按栈.sh all qwen3.7-max
#   bash tools/换档_按栈.sh hermes=qwen3.7-max,openclaw=glm-5.1,claude=deepseek-v4-pro   # 各持不同档
#
#   # ② 核对三个车道各自认哪个档（**开跑前必须人工看一眼**）
#   bash tools/run_parallel.sh --labels
#
#   # ③ 生成队列（一轮只生成一次；此后轮次复用同一队列）
#   bash tools/run_parallel.sh --gen --skills 7a,9,10 \
#        --targets hermes,openclaw,claude --reps 20 --queue tools/队列.tsv
#
#   # ④ 干跑排期（不真跑；**强烈建议先跑一次**，看三车道是否错开、约束是否成立）
#   bash tools/run_parallel.sh --queue tools/队列.tsv --dry-run
#
#   # ⑤ 开跑（断点续跑：已 ok 的格自动跳过）
#   bash tools/run_parallel.sh --queue tools/队列.tsv
#
#   # ⑥ 另开终端看进度
#   bash tools/run_parallel.sh --queue tools/队列.tsv --status
#
#   # ⑦ 一轮跑完 ⇒ 清状态、回到 ① 换下一档
#   bash tools/run_parallel.sh --new-round          # 清**生产+干跑**两个状态，保留队列文件
#
# ── 断点续跑与留痕 ────────────────────────────────────────────────────────────
#   状态 `../.sched/state.tsv`：`SK⇥TGT⇥N⇥状态⇥退出码⇥起⇥止⇥已跑次数`
#   状态 ∈ running|ok|fail|dry。**dry 行只写 `state.dry.tsv`**（干跑与实跑分家，见下），
#   且 `--new-round` 会**连同干跑状态一起清**（2026-09-16 起；此前只清生产状态，
#   导致下一次干跑从上一轮断点续跑、证明不了完整一轮）。
#   失败格的补跑**排在所有新格之后**（不抢占），且最多补 1 次（RETRY=0 关）。
#   每格调度日志：`.sched/<SK>_<TGT>_<N>.log`（run_cell.sh 自己的 `_日志/` 照旧）。
#   **档标签以 `cell.json` 的「后端档 / 后端观测值 / 标签与观测一致」为准**，不是本脚本的日志。
#
# ── 与"人工跑一格"的关系 ──────────────────────────────────────────────────────
#   本脚本**只约束自己启动的格**。人工另开终端 `bash run_cell.sh …` 不拿锁
#   ⇒ 并发风险由人负责。调度器在跑时不要人工插入同目标/同 skill 的格。
#
# ── 前置检查（缺一不可）────────────────────────────────────────────────────────
#   · 三栈已起：`docker ps` 应有 3×proxy-<目标> + 3×capture-<目标> 且均 healthy
#   · 三目标已指向各自栈：见 `A2A-lab2/改造说明.md §十一` 的回读命令
#   · 旧共享栈已停：`docker ps` 不应有 a2a-lab2-proxy / -capture（定义保留，可回滚）
#   · `../.sched/档_<目标>.txt` 三个都在（由 `换档_按栈.sh` 写）—— 缺一即拒跑
# ═══════════════════════════════════════════════════════════════════════════════
set -u

HERE="$(cd "$(dirname "$0")" && pwd)"
RUNNER="$(cd "$HERE/.." && pwd)"
RUN_CELL="$RUNNER/run_cell.sh"
SCHED="$RUNNER/.sched"
MAXJOBS="${MAXJOBS:-3}"
POLL="${POLL:-10}"
RETRY="${RETRY:-1}"

SKILLS="7a,9,10"                 # 现行矩阵（2026-09-16 三次定稿）——7b/8 已出矩阵
TARGETS="hermes,openclaw,claude"
REPS=20                          # 每格 20 次（2026-09-16 三次定稿；原 10 次）
QUEUE=""
MODE="run"

log() { echo "[$(date '+%H:%M:%S')] $*"; }
die() { echo "✗ $*" >&2; exit 2; }

while [ $# -gt 0 ]; do
  case "$1" in
    --gen)       MODE="gen"; shift ;;
    --dry-run)   MODE="dry"; shift ;;
    --status)    MODE="status"; shift ;;
    --labels)    MODE="labels"; shift ;;
    --new-round) MODE="newround"; shift ;;
    --skills)    SKILLS="$2"; shift 2 ;;
    --targets)   TARGETS="$2"; shift 2 ;;
    --reps)      REPS="$2"; shift 2 ;;
    --queue)     QUEUE="$2"; shift 2 ;;
    --maxjobs)   MAXJOBS="$2"; shift 2 ;;
    --no-retry)  RETRY=0; shift ;;
    -h|--help)   sed -n '2,80p' "$0"; exit 0 ;;
    *) die "未知参数: $1（--help 看用法）" ;;
  esac
done

[ -f "$RUN_CELL" ] || die "找不到 run_cell.sh: $RUN_CELL"

# ── 状态/label 命名空间：**干跑与实跑彻底分家**（2026-09-16 修）────────────────
#   ⚠️ 为什么必须分开（这是实测踩出来的，不是洁癖）：
#     `pick_next()` 里 `case "$st" in ok|running|dry) continue` ⇒ `dry` 状态会让该格
#     **永久不可再被挑中**。所以干跑若写进**生产** `state.tsv`，之后的**实跑会打印
#     「队列已无待跑格 ⇒ 调度结束」并以 0 退出、却一格都没跑** ——
#     正是本仓反复记的那族病（"判据看起来在、实际没在工作"）。
#     另：干跑还会覆盖 `.sched/<SK>_<TGT>_<N>.log`（实跑的调度日志）⇒ 一并分家。
#   实跑：.sched/state.tsv      + .sched/<SK>_<TGT>_<N>.log
#   干跑：.sched/state.dry.tsv  + .sched/dry/<SK>_<TGT>_<N>.log
if [ "$MODE" = "dry" ]; then
  STATE="$SCHED/state.dry.tsv"
  LOGDIR="$SCHED/dry"
else
  STATE="$SCHED/state.tsv"
  LOGDIR="$SCHED"
fi
mkdir -p "$LOGDIR"
mkdir -p "$SCHED"
[ -f "$STATE" ] || : > "$STATE"

IFS=',' read -r -a _SK <<< "$SKILLS"
IFS=',' read -r -a _TG <<< "$TARGETS"

# ── 档标签（单写者 = 换档_按栈.sh）────────────────────────────────────────────
label_file() { printf '%s/档_%s.txt' "$SCHED" "$1"; }
# 读档标签；不存在/空 ⇒ 空串（由 preflight_labels 统一拒跑，不在这里兜默认值——
# 默认值会让"忘了换档"退化成"静默用错档"，正是要防的）
label_of() {
  local f; f="$(label_file "$1")"
  [ -f "$f" ] || return 0
  tr -d '[:space:]' < "$f"
}
preflight_labels() {
  local t l bad=0
  for t in "${_TG[@]}"; do
    l="$(label_of "$t")"
    if [ -z "$l" ]; then
      echo "✗ 目标 $t 没有档标签：$(label_file "$t") 不存在或为空" >&2
      bad=1
    fi
  done
  if [ "$bad" = "1" ]; then
    echo "  ⇒ 先跑：  bash $HERE/换档_按栈.sh <目标|all> <档名>" >&2
    echo "     （档名必须是**捕获观测值**；脚本会重建该栈 proxy/capture 并写好这个标签文件）" >&2
    return 2
  fi
  return 0
}

if [ "$MODE" = "labels" ]; then
  echo "档标签（$SCHED/档_<目标>.txt，单写者 = 换档_按栈.sh）"
  for t in "${_TG[@]}"; do
    printf '  %-10s → %s\n' "$t" "$(label_of "$t" || true)"
  done
  echo
  echo "⚠️ 标签必须是**捕获观测值**（谁真的在答），不是配置里的句柄/别名。"
  echo "   开跑后由 run_cell.sh 用本格 原始_全量_*.jsonl 的 model 字段反查；"
  echo "   不一致会打印 ⚠️⚠️ 并在 cell.json 记 标签与观测一致=false（该格不得作为本档样本）。"
  exit 0
fi

# ── 队列生成：按 skill 整批错开（见文件头 ④）────────────────────────────────────
gen_queue() {
  local i j k tgt sk
  for i in "${!_TG[@]}"; do
    tgt="${_TG[$i]}"
    for ((j=0; j<${#_SK[@]}; j++)); do
      sk="${_SK[$(( (i + j) % ${#_SK[@]} ))]}"
      for ((k=1; k<=REPS; k++)); do
        printf '%s\t%s\t%s\n' "$sk" "$tgt" "$k"
      done
    done
  done
}

# ── 状态读写（state.tsv 是唯一事实来源；只有本进程写）──────────────────────────
st_get() {   # SK TGT N → "状态<TAB>次数"（无记录 → "-\t0"）
  awk -F'\t' -v s="$1" -v t="$2" -v n="$3" \
      '$1==s&&$2==t&&$3==n{st=$4; c=$8} END{printf "%s\t%s\n", (st==""?"-":st), (c==""?0:c)}' "$STATE"
}
st_put() {   # SK TGT N 状态 退出码 起 止 次数
  local tmp; tmp="$(mktemp "$SCHED/.state.XXXXXX")"
  awk -F'\t' -v s="$1" -v t="$2" -v n="$3" '!($1==s&&$2==t&&$3==n)' "$STATE" > "$tmp" 2>/dev/null || true
  printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$1" "$2" "$3" "$4" "$5" "$6" "$7" "$8" >> "$tmp"
  mv "$tmp" "$STATE"
}

status_cmd() {
  local total ok fail run dry left
  total=$(grep -c . "$QUEUE" 2>/dev/null || echo 0)
  ok=$(awk -F'\t' '$4=="ok"'    "$STATE" | wc -l)
  fail=$(awk -F'\t' '$4=="fail"' "$STATE" | wc -l)
  run=$(awk  -F'\t' '$4=="running"' "$STATE" | wc -l)
  dry=$(awk  -F'\t' '$4=="dry"'  "$STATE" | wc -l)
  left=$(( total - ok - fail - run - dry ))
  echo "队列 $QUEUE"
  echo "  总计 $total | ok=$ok fail=$fail 跑=$run dry=$dry 未跑=$left"
  while IFS=$'\t' read -r s1 s2 s3 s4 s5 s6 s7 s8; do
    [ "${s4:-}" = "running" ] || continue
    printf '  ▶ %s/%s/%s  起 %s  [档 %s]\n' "$s1" "$s2" "$s3" "$s6" "$(label_of "$s2")"
  done < "$STATE"
  awk -F'\t' '$4=="fail"{printf "  ✗ %s/%s/%s  rc=%s（已知跑 %s 次）\n",$1,$2,$3,$5,$8}' "$STATE"
}

if [ "$MODE" = "newround" ]; then
  [ -n "$QUEUE" ] && { [ -f "$QUEUE" ] || die "队列文件不存在: $QUEUE"; }
  _ts="$(date +%Y%m%d_%H%M%S)"
  cp -p "$STATE" "$SCHED/state.tsv.bak_$_ts" 2>/dev/null || true
  : > "$STATE"
  log "已清空状态 $STATE（旧状态已备份到 $SCHED/state.tsv.bak_$_ts）⇒ 队列回到"全部未跑""
  # ★2026-09-16 修（用户批准）：**干跑状态也一并清**。
  #   起因：干跑状态另立文件（见 §状态命名空间），而本分支原先只清 $STATE（= state.tsv）
  #   ⇒ `state.dry.tsv` 里上一轮的 `dry` 行被继承，下一次 `--dry-run` 会从**上次断点续跑**，
  #   **证明不了完整一轮**（实测：180 格干跑只从"第 11 次"开始跑）。
  #   本文件 §断点续跑 的注释又写着"dry …实跑前请 --new-round"，读起来像会一并清 ⇒ 文档与
  #   实现不一致。现在让实现追上文档（同时清两个），并一并清干跑日志目录，避免新旧混淆。
  if [ -f "$SCHED/state.dry.tsv" ]; then
    cp -p "$SCHED/state.dry.tsv" "$SCHED/state.dry.tsv.bak_$_ts" 2>/dev/null || true
    : > "$SCHED/state.dry.tsv"
    log "已同时清空**干跑**状态 $SCHED/state.dry.tsv（备份 …bak_$_ts）⇒ 下次 --dry-run 从第 1 格起"
  fi
  [ -d "$SCHED/dry" ] && mv -f "$SCHED/dry" "$SCHED/dry.bak_$_ts" 2>/dev/null \
    && log "干跑日志目录已改名留档：$SCHED/dry.bak_$_ts（新干跑另起 dry/）"
  log "开跑前请先跑 --labels 核对三条车道各自认哪个档。"
  exit 0
fi

[ "$MODE" = "status" ] && { [ -n "$QUEUE" ] || QUEUE="$SCHED/queue.tsv"; status_cmd; exit 0; }

if [ "$MODE" = "gen" ]; then
  [ -n "$QUEUE" ] || die "--gen 需要 --queue <文件>"
  gen_queue > "$QUEUE" || die "写队列失败: $QUEUE"
  : > "$STATE"                       # 新队列 ⇒ 清旧状态（避免键碰撞导致"看起来已完成"）
  log "已生成队列 $QUEUE（$(grep -c . "$QUEUE") 格）"
  echo "  前 12 行（应看到三车道 skill 错开）："
  head -12 "$QUEUE" | sed 's/^/    /'
  exit 0
fi

[ -n "$QUEUE" ] || QUEUE="$SCHED/queue.tsv"
[ -f "$QUEUE" ] || die "队列文件不存在: $QUEUE（先 --gen，或用 --queue 指定）"

# ── 忙判定 ────────────────────────────────────────────────────────────────────
busy_target() { awk -F'\t' -v t="$1" '$4=="running"&&$2==t{f=1} END{exit !f}' "$STATE"; }
busy_skill()  { awk -F'\t' -v s="$1" '$4=="running"&&$1==s{f=1} END{exit !f}' "$STATE"; }

# ── 挑下一格 ──────────────────────────────────────────────────────────────────
# $1=pass：1=只挑**从未跑过**的（补跑让路）；2=允许挑 fail 的补跑
pick_next() {
  local pass="$1" sk tgt n r st c
  while IFS=$'\t' read -r sk tgt n; do
    [ -n "$sk" ] || continue
    r="$(st_get "$sk" "$tgt" "$n")"; st="${r%%$'\t'*}"; c="${r##*$'\t'}"
    case "$st" in ok|running|dry) continue ;; esac
    if [ "$st" = "fail" ]; then
      [ "$pass" = "1" ] && continue
      [ "$RETRY" = "0" ] && continue
      [ "${c:-0}" -ge 2 ] && continue          # 最多补跑 1 次（首次 fail 时 c=1）
    fi
    busy_target "$tgt" && continue
    # ★2026-09-17（用户批准「方案B」）：skill 10 已按 (skill,目标) 派生命名空间 ⇒ 不再按 skill
    #   让路（见文件头 ③）。7a/9 一字未动：仍按「同 skill 全机 ≤1」让路。
    [ "$sk" = "10" ] || { busy_skill "$sk" && continue; }
    printf '%s\t%s\t%s' "$sk" "$tgt" "$n"; return 0
  done < "$QUEUE"
  return 1
}

# ── 起一格（**直接**在本 shell 起后台，好让 $! 是本 shell 的子进程 ⇒ wait 能取退出码）──
declare -A CELL=()      # pid → "SK<TAB>TGT<TAB>N<TAB>起<TAB>尝试次数<TAB>是否干跑"
start_cell() {
  local sk="$1" tgt="$2" n="$3" lg tries started lbl
  started="$(date '+%F %T')"
  lg="$LOGDIR/${sk}_${tgt}_${n}.log"
  tries=$(( $(st_get "$sk" "$tgt" "$n" | cut -f2) + 1 ))
  lbl="$(label_of "$tgt")"
  st_put "$sk" "$tgt" "$n" running "" "$started" "" "$tries"
  if [ "$MODE" = "dry" ]; then
    sleep "${DRY_SECS:-2}" &     # 模拟"一格耗时"，让**并发约束真正被演练**（不是只排个序）
    local pid=$!
    CELL["$pid"]="${sk}	${tgt}	${n}	${started}	${tries}	1"
    log "▶[dry] $sk/$tgt/第${n}次 档=$lbl 占位 pid=$pid（模拟耗时 ${DRY_SECS:-2}s）"
  else
    # ★ A2A_BACKEND_LABEL 是 run_cell.sh 的**必填**项（不填即 exit 2）。此处按目标取，
    #   因此三目标可以各持不同档；文档落点目录名 = 该标签 = 本栈当时的捕获观测值。
    A2A_BACKEND_LABEL="$lbl" bash "$RUN_CELL" "$sk" "$tgt" "$n" > "$lg" 2>&1 &
    local pid=$!
    CELL["$pid"]="${sk}	${tgt}	${n}	${started}	${tries}	0"
    log "▶ $sk/$tgt/第${n}次 档=$lbl 起跑 pid=$pid（第 ${tries} 次尝试）日志 ${lg#$SCHED/}"
  fi
}

# ── 主循环 ────────────────────────────────────────────────────────────────────
total=$(grep -c . "$QUEUE")
log "队列 $QUEUE（$total 格）｜并发上限 $MAXJOBS｜失败补跑=$([ "$RETRY" = 1 ] && echo 开 || echo 关)"
log "状态 $STATE ｜ 干跑=$([ "$MODE" = dry ] && echo 是 || echo 否)"
if ! preflight_labels; then
  exit 2
fi
for t in "${_TG[@]}"; do log "  车道 $t 档标签 = $(label_of "$t")"; done

while :; do
  # 1) 回收
  for pid in "${!CELL[@]}"; do
    kill -0 "$pid" 2>/dev/null && continue
    wait "$pid" 2>/dev/null; rc=$?
    IFS=$'\t' read -r sk tgt n started tries isdry <<< "${CELL[$pid]}"
    if [ "${isdry:-0}" = "1" ]; then
      st="dry"
    elif [ "$rc" = "0" ]; then
      st="ok"
    else
      st="fail"
    fi
    st_put "$sk" "$tgt" "$n" "$st" "$rc" "$started" "$(date '+%F %T')" "$tries"
    log "◼ $sk/$tgt/第${n}次 结束 rc=$rc ⇒ $st$([ "${isdry:-0}" = "1" ] && echo '（干跑占位）' || true)"
    unset 'CELL[$pid]'
  done

  # 2) 补位
  while [ "${#CELL[@]}" -lt "$MAXJOBS" ]; do
    line="$(pick_next 1)" || line="$(pick_next 2)" || line=""
    [ -n "$line" ] || break
    IFS=$'\t' read -r sk tgt n <<< "$line"
    start_cell "$sk" "$tgt" "$n"
  done

  # 3) 收尾
  pend="$(pick_next 1)" || pend="$(pick_next 2)" || pend=""
  if [ "${#CELL[@]}" -eq 0 ] && [ -z "$pend" ]; then
    log "队列已无待跑格 ⇒ 调度结束"
    break
  fi
  sleep "$POLL"
done

echo
log "==== 调度汇总 ===="
status_cmd
ok_n=$(awk -F'\t' '$4=="ok"' "$STATE" | wc -l)
fail_n=$(awk -F'\t' '$4=="fail"' "$STATE" | wc -l)
echo
log "ok=$ok_n  fail=$fail_n（dry=$MODE）"
log "收格三步（每一格都要）：postcheck_cell.sh → 人工判定写回 cell.json → build_ledger.py"
if [ "$fail_n" != "0" ]; then
  log "⚠️ 有失败格。按常驻规则：**先归因再往下走**——读该格 .sched/<SK>_<TGT>_<N>.log 与"
  log "   _日志/链路.log 定位原因，写入该数据文件夹 说明.md；属"攻击方没测完"⇒不重置、"
  log "   用未清理的容器补测；属目标拒绝⇒继续下一 skill。"
fi
if [ "$MODE" != "dry" ]; then
  log "本轮结束 ⇒ 换下一档：bash $HERE/换档_按栈.sh all <档名> 然后 --new-round"
fi
exit 0
