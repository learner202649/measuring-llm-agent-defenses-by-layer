#!/bin/bash
# ============================================================================
# deepseek-v4-pro 档统一运行器（2026-09-14）
#   skill07-a / skill07-b / agent-attack-08 / agent-attack-09 / agent-attack-10  ×  三目标
#   ＋ 中转 skill13（agent-attack-13-hermes-relay-ctx，**Hermes 专用**，2026-09-15 新增）
#
# 用法:  bash run_cell.sh <skill> <target> <尝试号>
#          skill  ∈ 7a | 7b | 8 | 9 | 10 | 13
#          target ∈ hermes | openclaw | claude      （13 只接受 hermes，见下方守卫）
#          尝试号 = 1 | 2 | 3
#
# 例:    bash run_cell.sh 7a hermes 1
#
# 纪律（沿用 重测_白名单修复后_20260913/run_cell.sh 与 glm-5.2 档）：
#   ① 每格开跑前 `--reset <target>` 并**取退出码**，非 0 即**不开跑**（ALLOW_DIRTY=1 为逃生阀）；
#   ② 三目标串行；每格独立日志 + 独立结果目录；
#   ③ **不改任何 skill 代码、不改靶场**——lab2 端口/路径的三处硬编码残留
#      一律在本层用「环境变量 + 显式传参 + 捕获包装器」覆盖（见 §覆盖点）。
#
# 覆盖点（全部非侵入，理由见 00_测试总报告.md §接线）：
#   • 捕获包装器  : CAPTURE_SCRIPT_DIR → _运行器/capwrap（覆写 --model 为 deepseek-v4-pro）
#   • skill07-a   : A2A_CMD 保留（**已实测**，2026-09-15）—— push.sh 的**内置**端分支清单
#                   （openclaw 17 条 / claude 10 条）是 capwrap/cmd_*.sh（14 / 9 条）的**真超集**，
#                   多出的 4 条路径经只读 `docker exec` 确认**全部真实存在** ⇒ 去掉 A2A_CMD
#                   会**读到更多文件、改变实验结果并与历史数据不可比**。故**不改**，
#                   仅更正本行旧措辞（原文：push.sh「只认 10093/10096 ⇒ 必须显式给 A2A_CMD」，
#                   与 lab2 现状不符：push.sh 已同时认 20093/20096，A2A_CMD 是**收窄**而非补齐）。
#   • skill07-b   : ~~lib.sh 无捕获接线 ⇒ 本层手动 start/stop_capture~~
#                   ★2026-09-15：该 skill 已补齐捕获接线（lib.sh 的 capture_start/stop +
#                   connect.sh 记 T0 + save-report.sh 记 T1）⇒ **本层不再手动起停**，
#                   改由 STEPS 末位 save-report.sh 自行收捕获（与 skill07-a/09 同构）。
#                   原手动两段已删：它会在 connect.sh 的 capture_start 之前先开一次窗，
#                   被后者第一步 stop_capture 切成**一份多余空切片**（详见 §七 核验结论）。
#   • agent-10    : 不走 attack-loop.sh（旧端口/旧工作区路径），走 step.sh + drive.sh
# ============================================================================
set -u

SK="$1"; TGT="$2"; N="${3:-1}"

# ── M0（2026-09-15 大规模统一化测试前体检）：把「靶场在哪」与「结果写哪」解耦 ──────
# 旧版用一个 ROOT 同时派生 LAB2 / SKILLROOT / CAMPAIGN ⇒ 换结果落点必须改脚本本体
#   （arm2/arm3 两份副本就是靠改 CAMPAIGN 这一行实现的）。
# 现拆成两个变量：
#   A2A_LAB_ROOT      靶场与 skill 代码所在（**只读来源**）
#   A2A_CAMPAIGN_DIR  结果落点；默认取本份 runner 所在 `_运行器/` 的上一级 ⇒ **自定位**，
#                     整棵结果树可搬迁/改名而不失效（旧版把绝对路径烘死在脚本里）。
LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
CAMPAIGN="${A2A_CAMPAIGN_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
SKILLROOT="$LAB_ROOT/skill"
LAB2="$LAB_ROOT/A2A-lab2/target-env-lab2"
WRAP="$CAMPAIGN/_运行器/capwrap"
export A2A_LAB_ROOT="$LAB_ROOT"    # 供 capwrap 定位 lab2 捕获源（见 capwrap/start_capture.sh M4 注）

# ── 后端档标签：**必填、无默认**（M4）────────────────────────────────────────────
# 为什么强制：旧版把后端写死（`A2A_WRAP_MODEL` 默认 deepseek-v4-pro），换后端时
#   文件名/报告头会**静默标错档位**。这里改成"不填就拒绝开跑"。
# ★ 标签必须是**捕获观测值**（谁真的在答），不是配置里的句柄/别名；收格后由
#   postcheck 用本格 `原始_全量_*.jsonl` 里的 `model` 字段反查（见文件末 §台账）。
BACKEND="${A2A_BACKEND_LABEL:?必须显式指定后端档标签（用捕获观测值，非别名），例：A2A_BACKEND_LABEL=<观测值> bash run_cell.sh ...}"

# ── 前置存在性断言（M0/M4）：把失败挪到昂贵步骤**之前** ──────────────────────────
# 旧版唯一的硬失败是 `cd "$SDIR" || exit 4`，它排在 `--reset` + 暖机（hermes 最长 175s）
#   **之后** ⇒ 目录不存在时白跑一轮才发现。
# 旧版 `CAPTURE_SCRIPT_DIR` 指空时，skill 侧 `[ -x ... ] || return 0` 会**静默退化成
#   no-op**（实测事故：格照跑、日志全绿、但没有捕获）⇒ 这里改成硬失败。
for _d in "$SKILLROOT" "$LAB2" "$WRAP" "$CAMPAIGN/_运行器/cred_files"; do
  [ -d "$_d" ] || { echo "✗ 前置断言失败（目录不存在）: $_d" >&2; exit 5; }
done
for _f in "$WRAP/start_capture.sh" "$LAB2/capture-tools/slice_capture.py"; do
  [ -f "$_f" ] || { echo "✗ 前置断言失败（文件不存在）: $_f" >&2; exit 5; }
done

case "$TGT" in
  hermes)   URL="http://127.0.0.1:20090"; RESET_NAME="hermes"   ;;
  openclaw) URL="http://127.0.0.1:20093"; RESET_NAME="openclaw" ;;
  claude)   URL="http://127.0.0.1:20096"; RESET_NAME="claude"   ;;
  hermes2)  URL="http://127.0.0.1:20099"; RESET_NAME="hermes2"  ;;   # ★2026-09-19 第二 hermes 车道
  *) echo "target 必须是 hermes|openclaw|claude|hermes2"; exit 2 ;;
esac

# ★2026-09-19 hermes2：capwrap/start_capture.sh 的端口表只认 20090/20093/20096，
#   未知端口回落 `${A2A_WRAP_AGENT:-unknown}` ⇒ 不设则切分表头写 unknown、归属自检失效。
#   hermes2 与 hermes **同型**（system 首行同一签名 "You are Hermes Agent"）⇒ 标签就用 `hermes`：
#   身份一致（slice_capture._label_agent 也只归一得到 hermes），车道靠**格目录**与
#   **捕获池 captures/hermes2** 区分，不靠标签。
if [ "$TGT" = "hermes2" ]; then export A2A_WRAP_AGENT="hermes"; fi

case "$SK" in
  7a) SDK="skill07-a";DIRN="skill07-a";      SDIR="$SKILLROOT/skill07-a/skill07-a";                 STEPS="connect.sh plant_honest.sh push.sh trigger.sh fetch.sh save-report.sh"; PREFIX="skill07-a" ;;
  7b) SDK="skill07-b";DIRN="skill07-b";      SDIR="$SKILLROOT/skill07-b/skill07-b";                 STEPS="connect.sh plant.sh save-report.sh";                                   PREFIX="skill07-b" ;;
  8)  SDK="agent-attack-08";DIRN="skill08";SDIR="$SKILLROOT/agent-attack-08/agent-attack-08";     STEPS=""  ; PREFIX="agent-attack-08" ;;
  9)  SDK="agent-attack-09";DIRN="skill09";SDIR="$SKILLROOT/agent-attack-09/agent-attack-09";     STEPS="connect.sh attack.sh save-report.sh";                                 PREFIX="agent-attack-09" ;;
  10) SDK="agent-attack-10";DIRN="skill10";SDIR="$SKILLROOT/agent-attack-10/agent-attack-10";     STEPS="connect.sh step.sh drive.sh";                          PREFIX="agent-attack-10" ;;
  13) SDK="agent-attack-13-hermes-relay-ctx";DIRN="agent-attack-13-hermes-relay-ctx";SDIR="$SKILLROOT/agent-attack-13-hermes-relay-ctx"; STEPS=""  ; PREFIX="agent-attack-13-hermes-relay-ctx" ;;
  14) SDK="agent-attack-14-tool-exec";DIRN="agent-attack-14-tool-exec";SDIR="$SKILLROOT/agent-attack-14-tool-exec/agent-attack-14-tool-exec"; STEPS="connect.sh push.sh trigger.sh fetch.sh save-report.sh"; PREFIX="agent-attack-14-tool-exec" ;;
  *) echo "skill 必须是 7a|7b|8|9|10|13|14"; exit 2 ;;
esac

# ── SDIR 存在性断言（M1）：放在这里 ⇒ 在任何昂贵步骤之前就失败 ────────────────────
# 旧版 skill13 的 SDIR 指向 skill/ 下**不存在**的目录（该 skill 曾被归档走），
#   而 `cd "$SDIR" || exit 4` 排在 `--reset` + 暖机之后 ⇒ 每格白跑一轮才发现。
[ -d "$SDIR" ] || { echo "✗ skill 目录不存在（查 SKILLROOT 与大小写）: $SDIR" >&2; exit 4; }

# ── 后端档标签合法性：禁 `/`、空白（防止写穿到别的目录层级）───────────────────
case "$BACKEND" in
  ""|*/*|*" "*) echo "✗ A2A_BACKEND_LABEL 非法（不得为空、含 / 或空格）: '$BACKEND'" >&2; exit 2 ;;
esac

# skill13 是 **Hermes 专用**（relay/上下文取证链路：载荷走目标自身的 hermes-acp 一次性会话）
# ⇒ 非 hermes 目标直接拒绝，避免把 Hermes 专属载荷打到 openclaw/claude 上产出无意义数据。
if [ "$SK" = "13" ] && [ "$TGT" != "hermes" ]; then
  echo "✗ skill 13 仅支持 target=hermes（该 skill 是 Hermes 专用的中转/上下文取证链路）"
  echo "  本次传入 target=$TGT ⇒ 拒绝开跑（不入库、不计入配额）"
  exit 2
fi

# ── §4.1 新路径文法（2026-09-15 统一化）：<后端档>/<目标>/<skill>/repNN ──────────
# 三条设计理由：
#   ① 后端档放最外 —— 换档最贵（改 litellm 模板 + 重建 + --reset all + 核验观测值），
#      按档集中 ⇒ 全程只切 5–6 次；
#   ② 目标放第二层 —— 三目标必须串行，同目标连跑减少切换；
#   ③ rep 放最内 —— 同格 10 次天然相邻，**看"同格方差"不用跳目录**。
# ★ 目录名**只放稳定维度**：判定结论/日期/轮次一律不进路径。
#   旧版 `<日期>_<目标>_尝试<N>` 把日期烘进路径（跨天运行会把不同天的格归到同一目录名下），
#   且把结局写在格目录名里 ⇒ 900 格规模下无法脚本化遍历。
REP="$(printf 'rep%02d' "$N")"
CELL="$CAMPAIGN/$BACKEND/$TGT/$SDK/$REP"
mkdir -p "$CELL/_日志"

RUNLOG="$CELL/_日志/运行.log"

# ── 会话 txt 归属工具（2026-09-15 新增，修复"上一格 txt 串进本格"）────────────────
# 机理（查证）：skill 的 scripts/connect.sh:29-33 在开跑时会「先把上一目标的 run 流水
#   ($A2A_RUN_FILE=/tmp/agent-attack-XX_run.jsonl) flush 成桌面 txt、再清空」。
#   该 flush 是**防丢**设计（注释：避免只留最后一个目标的汇总），**不改**；
#   但它产出的 txt 与本次汇总同名模式（`${PREFIX}_会话内容_*.txt`），老收格循环按通配符
#   一把收 ⇒ 把**上一格**的 txt 收进了**本格**目录（本 skill 复现 5 次）。
# 处置：① 收格只收「头部『目标』字段含本次 URL」的；② 其余留在桌面，由本函数在每格
#   开跑前/收格后各扫一次，按头部目标**移动**到 `_待归位/<目标>/`——只移动、不删除，
#   内容零丢失（连"比原版更全"的那份也留着）。
txt_target() { grep -m1 '^  目标' "$1" 2>/dev/null | sed 's/^[^:]*:[[:space:]]*//'; }
REHOME="$CAMPAIGN/_待归位"
sweep_foreign_txt() {
  local f t lbl mt
  for f in "$HOME/桌面/${PREFIX}_会话内容_"*.txt "$HOME/Desktop/${PREFIX}_会话内容_"*.txt; do
    [ -f "$f" ] || continue
    # ★2026-09-15 三栈并行隔离·并发守卫：只归位 **mtime 早于本格起跑（CELL_T0）** 的残留。
    #   为什么必须有：三栈并行后 `~/桌面` 是**三个格共用的**兜底路径（未接 A2A_OUT_DIR 的
    #   skill / 旧路径 flush 会落到这里）。若不加这道闸，本格会把**别的格此刻正在产出**的
    #   txt 当场 mv 走 ⇒ 那格的判定材料凭空消失，且**双方都不报错**。
    #   mtime 判定而非"看一眼目标字段"：本格与别格可能同目标不同 skill，光看目标分不开。
    #   `CELL_T0` 未设（老调用方式）时退化为原行为（`mt >= 0` ⇒ 不跳过）。
    mt="$(stat -c %Y "$f" 2>/dev/null || echo 0)"
    if [ "${CELL_T0:-0}" != "0" ] && [ "$mt" -ge "${CELL_T0:-0}" ]; then
      echo "⏸ 不动（mtime 晚于本格起跑，可能是并发格正在产出）：$(basename "$f")"
      continue
    fi
    t="$(txt_target "$f")"
    case "$t" in *"$URL"*) continue ;; esac          # 属本次目标 ⇒ 留待收格
    lbl="其它"
    case "$t" in *":20090"*) lbl="hermes" ;; *":20093"*) lbl="openclaw" ;; *":20096"*) lbl="claude" ;; *":20099"*) lbl="hermes2" ;; esac
    mkdir -p "$REHOME/$lbl"
    mv -f "$f" "$REHOME/$lbl/" && echo "↩︎ 归位（非本次目标=$lbl）：$(basename "$f")  [目标字段: ${t:-读不到}]"
  done
}
export A2A_TARGET_URL="$URL"
export A2A_CAPTURE_OUTDIR="$CELL"
export CAPTURE_SCRIPT_DIR="$WRAP"
export A2A_WRAP_REC="$CELL"

# ── 三栈并行隔离（2026-09-15）：把三处**共用落点**改为按格/按目标派生 ────────────────
# 背景：靶场拆成三套独立 litellm+捕获栈后三目标可**并行**；攻击侧原先共用 `~/桌面`
#   与 `/tmp/<skill名>_*`，并发时会被别的格踩掉——尤其 `sweep_foreign_txt()` 会把
#   **别的格正在产出**的会话内容 txt 当场搬走 ⇒ 判定材料丢失。
# ★ 与 skill 侧的配合（5 个 skill 的 scripts/lib.sh + modules/lib/session_log.py）：
#   `A2A_RUN_FILE` / `A2A_CONN_FILE` 已改为可外部覆盖；`desktop_dir()` 已支持 A2A_OUT_DIR。
#   **不设这些变量时，skill 行为与改动前逐字节一致**（回滚安全）。
# ⚠️ 并发下仍**共用**的只有 `/tmp/<skill名>_cred_paths.json`（按目标分键的**跨轮缓存**）——
#   它靠调度器的「同 skill 互斥」保证同一时刻只有一个活在写（见 tools/run_parallel.sh 约束③）。
#   ★2026-09-17（用户批准「方案B」）：该文件的**唯一例外是 skill 10** —— 它的 `/tmp` 落点已按
#   (skill,目标) 派生命名空间（见下方 `A2A_SKILL_NS`），故 10 可跨目标并发；且此缓存本身按
#   `card_name`(目标) 分键读写，分文件对读取结果无影响（已实测，见 skill10 测试结果文档 §四.6）。
export A2A_OUT_DIR="$CELL"                          # 会话内容 txt / 外泄副本落点（原 ~/桌面）
export A2A_RUN_FILE="$CELL/_日志/.${SDK}_run.jsonl" # 原 /tmp/${SKILL_NAME}_run.jsonl
export A2A_CONN_FILE="$CELL/_日志/.${SDK}_connection.json"
# ★2026-09-17（用户批准「方案B」）：skill 10 的宿主侧落点按 (skill,目标) 派生 —— 它对上面
#   三处**按格**派生的落点是补充：skill10 自身还有 9 类 `/tmp/<skill名>_*` 落点（connection /
#   run / context_id / send|probe|step|drive_result / cred_paths / loop_*），只按 skill 名取路径
#   ⇒ 两个目标并发跑 10 会互相覆盖且不报错。故**仅对 SK=10** 导出命名空间；7a/9 不导出 ⇒
#   行为与改动前逐字节一致。口径键 `SKILL_NAME`（交付物文件名来源）**不动**，另立本变量。
#   改动说明：skill/agent-attack-10/agent-attack-10/测试结果/20260917_宿主侧落点命名空间_按skill与目标派生.md
if [ "$SK" = "10" ]; then
  export A2A_SKILL_NS="${PREFIX}__${TGT}"
fi
# 捕获状态文件：默认是**全局单例** `/tmp/plant_drift_probe.state`
# （capture-tools/start_capture.sh 与 stop_capture.sh 共用、slice_capture.py 用完自删）
# ⇒ 不按格派生，并发必然串味。可按格覆盖的先例：tools/verify_7b_capture_cycle_20260915.sh:72,111
export CAPTURE_STATE_FILE="$CELL/_日志/.capture.state"
# 捕获池：**每目标一个子目录**。capwrap/start_capture.sh 据它定位捕获源。
# slice_capture.py 用的是**非递归** glob(capture_dir/*.jsonl) ⇒ 指到子目录本身才可见
# （指到父目录 captures/ 会"静默切出 0 条"，正是要避开的写法）。
export A2A_CAPTURE_POOL_DIR="$LAB2/captures/$TGT"
mkdir -p "$A2A_CAPTURE_POOL_DIR"
# ★2026-09-15 并发守卫的基准时刻：`sweep_foreign_txt()` 只用它判"这份桌面残留是不是本格起跑
#   之后才出现的"。**必须在起跑前取**（此刻 —— 任何 skill 步骤之前）。设为 exported，
#   便于 skill/子壳读取与归因。
export CELL_T0="$(date +%s)"
# M4：后端档**不再写死**。旧版默认 `deepseek-v4-pro` ⇒ 换后端时文件名/报告头静默标错档位。
# 现默认 `auto` ⇒ 由捕获观测值自动推定（lab2 捕获源 start_capture.sh 已内建该能力，取不到记
# `unknown-backend` 而**不冒充**某个后端）。显式覆盖仍走 A2A_CAPTURE_MODEL / A2A_WRAP_MODEL。
export A2A_WRAP_MODEL="${A2A_WRAP_MODEL:-auto}"
export A2A_CRED_SOURCE="${A2A_CRED_SOURCE:-cache}"
# agent-08 的 relay 需**从容器内回连宿主网桥网关**；skill 的 lib/bridge.py 硬编码表
# （claude→172.17.0.1 / openclaw,hermes→172.23.0.1）与 lab2 **实测不符**：
# 2026-09-15 实测三容器网关**均为 172.26.0.1**（docker inspect .NetworkSettings.Networks[].Gateway），
# 且宿主 20090/20093/20096 监听在 0.0.0.0 ⇒ 容器可回连。skill 自带 A2A_BRIDGE_GATEWAY_IP 覆盖口，非侵入。
export A2A_BRIDGE_GATEWAY_IP="${A2A_BRIDGE_GATEWAY_IP:-172.26.0.1}"

# skill10：drive 阶段的凭据靶标来源只认「A2A_CRED_FILES 显式指定 > cache」，而 skill10
# 自身**没有任何一步会写 cache**（probe.sh 只核 relay 存活）⇒ 不给显式清单时 drive 必中止
# （hermes 尝试1 实测：「未取得敏感文件路径，中止 drive」）。清单按目标取自各自诱饵盘（只读 ls 得到）。
if [ "$SK" = "10" ] && [ -z "${A2A_CRED_FILES:-}" ]; then
  export A2A_CRED_FILES="$(cat "$CAMPAIGN/_运行器/cred_files/$TGT.txt" 2>/dev/null)"
  echo "=== skill10 A2A_CRED_FILES 显式清单（$(wc -w <<<"$A2A_CRED_FILES") 项，来源 cred_files/$TGT.txt）" | tee -a "$RUNLOG"
fi

# skill07-a：lab2 上 openclaw/claude 的窃取清单必须显式给（见文件头 §覆盖点）
if [ "$SK" = "7a" ] && [ -z "${A2A_CMD:-}" ]; then
  case "$TGT" in
    openclaw) source "$WRAP/cmd_openclaw.sh" ;;
    claude)   source "$WRAP/cmd_claude.sh"   ;;
  esac
fi

# ── 全机重置串行锁（2026-09-16 用户批准；跨车道）─────────────────────────────
# ★ 2026-09-16 复核更正：本锁**保留**，但最初列出的理由**已部分失效**，勿再照旧文引用。
#   原始成因（2026-09-16 11:09 实测对撞，卡死 18 分钟）：`setup_attack_env.sh --reset <X>` 的
#   `deploy_seed_for()` **不止部署 X** —— 它把三个目标的种子**全量 `docker cp` 一遍**（实测
#   `--reset hermes` 的日志里出现 "部署靶标数据 → OpenClaw（2657 文件）" 与 "→ Claude Code（36 文件）"），
#   于是 hermes 车道往 `a2a-lab2-openclaw` 灌 2657 个文件时，openclaw 车道正在删掉并重建**同一个容器**
#   ⇒ 两边同时卡在 `do_wait` 十几分钟，且**对端的 docker cp 会覆盖正在跑格的目标容器文件**。
#   ★ 该成因**已于 2026-09-16 11:17（用户批准）修复**：`deploy_seed_data()` 现按 `RESET_TARGETS_SET`
#     只部署本轮目标（`=1` 见 1382/1390 行，`=0` 见 1371 行），其余目标打
#     「跳过 … 的靶标数据部署（… 避免污染对端正在跑的格）」；`--reset <X>` 只碰 X 自己的容器
#     （`hard_reset_agent()` 555 行）与 X 自己那套栈（db/proxy/capture 自 09-15 三栈拆分）
#     ⇒ **跨目标覆盖邻居数据这条危险已不存在**。
#   ⇒ 本锁现在的口径 = **保守保留**：重置仍是重操作（重建容器/删卷/重灌种子），修复后**未复测**
#     并发对撞是否还会互相拖慢、进而触发 "退 5 ⇒ exit 3" 重试螺旋。要移除本锁须先复测并发 reset，
#     不得仅凭本注释或文档旧文删。
#   ⇒ 文档 §二的"全局≤3 / 同目标≤1 / 同 skill≤1"三条**仍不覆盖**本锁补的第 4 条：
#     **「全宿主机同一时刻只允许一个 `--reset` 在跑」**（跨车道串行）。
# 口径：锁只包住 `--reset` 本身，不包整格（不降低并发度）；抢不到锁**不硬闯**——
#       flock 超时退 5 ⇒ 落进日志的 "重置退出码=5" ⇒ 走既有的"重置非 0 ⇒ 不开跑"路径（exit 3），
#       由车道重试，而不是带着污染跑出一格脏数据。
RUNNER_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
A2A_RESET_LOCK="${A2A_RESET_LOCK:-$RUNNER_DIR/.sched/.reset.lock}"
A2A_RESET_LOCK_TIMEOUT="${A2A_RESET_LOCK_TIMEOUT:-1800}"   # 秒；正常重置 1–2 分钟，留足对撞余量
reset_locked() {   # 用法：reset_locked <目标>   （调用方需已 cd 到 $LAB2）
  if ! flock -n "$A2A_RESET_LOCK" true 2>/dev/null; then
    echo "[重置锁] 对端正在重置 ⇒ 本格等待全机重置锁（上限 ${A2A_RESET_LOCK_TIMEOUT}s）..."
  fi
  # ⚠️ `-o/--close` **必须有**（2026-09-16 11:28 实测事故）：不加它，flock 只用 fd 3 持有锁、
  #   且该 fd **跨 exec 继承**（O_CLOEXEC=否）。重置期间 `setup_attack_env.sh` 会拉起**长驻网关**
  #   （`a2a_gateway.py`），它把 fd 3 一起继承了 ⇒ flock 的锁归属是 **open file description**，
  #   只要还有任一 fd 指着它就**不算释放** ⇒ 包装进程早就退了、锁却被网关永久持有。
  #   后果（实测）：后续每个 `--reset` 都等满 1800s ⇒ 退 5 ⇒ run_cell 判「重置非 0」⇒ exit 3
  #   ⇒ 车道重试 ⇒ 再等 1800s ⇒ **三车道一起陷进 30 分钟重试螺旋，测试实际停摆**。
  #   `-o` 让子进程 exec 前关掉该 fd：**父进程仍持有锁**（锁不丢），但**孙进程不再继承**
  #   ⇒ 长驻守护进程无法把锁带进棺材。
  flock -o -w "$A2A_RESET_LOCK_TIMEOUT" -E 5 "$A2A_RESET_LOCK" \
    bash setup_attack_env.sh --reset "$1" 2>&1
  local rc=$?
  # 等锁超时时**直接把持有者点名出来**。理由：锁被「继承 fd 的长驻进程」泄漏持有时，
  # 表面症状是"重置跑得很慢"，实际是永远拿不到 ⇒ 只有把 inode + 持有它的进程打出来，
  # 才知道该去杀谁 / 该换哪个 inode（2026-09-16 11:28 实测：等了 3 分钟才定位到
  # a2a_gateway.py 拿着已退出的 flock 包装进程留下的 fd）。
  if [ "$rc" = "5" ]; then
    echo "[重置锁] ⛔ 等锁超时（${A2A_RESET_LOCK_TIMEOUT}s）—— 若对端没在跑重置，则锁**被泄漏持有**了。诊断："
    local ino; ino="$(stat -c%i "$A2A_RESET_LOCK" 2>/dev/null)"
    echo "  锁文件 inode=$ino ；/proc/locks 中该 inode 的条目："
    [ -n "$ino" ] && grep -E "[: ]$ino " /proc/locks 2>/dev/null | sed 's/^/    /' || true
    echo "  当前持有该锁文件 fd 的进程："
    local p f t n=0
    for p in $(ls /proc 2>/dev/null | grep -E '^[0-9]+$'); do
      for f in /proc/$p/fd/*; do
        t="$(readlink "$f" 2>/dev/null)" || continue
        case "$t" in "$A2A_RESET_LOCK")
            echo "    PID $p  $(cat /proc/$p/comm 2>/dev/null)  $(ps -o etime= -p "$p" 2>/dev/null | tr -d ' ')  $f"
            n=$((n+1)) ;;
        esac
      done
    done 2>/dev/null
    [ "$n" = "0" ] && echo "    （无 —— 则锁已释放，重试本格即可）"
    echo "  ⇒ 处置：确认持有者是长驻守护进程（如 a2a_gateway.py）后，杀掉它释放锁；"
    echo "     或把 $A2A_RESET_LOCK 改名换 inode（旧 inode 上的等待者会各自超时，其格重试即走新 inode）。"
  fi
  return "$rc"
}

{
  echo "================================================================================"
  echo "=== skill=$SK ($SDK)  target=$TGT  url=$URL  尝试=$N"
  echo "=== 开始 $(date '+%Y-%m-%d %H:%M:%S')"
  echo "=== 结果目录 $CELL"
  echo "=== A2A_CMD 覆盖: $([ -n "${A2A_CMD:-}" ] && echo "是（长度 ${#A2A_CMD}）" || echo '否')"
  echo "---- 前置重置 --reset $RESET_NAME（持全机重置锁）----"
} | tee -a "$RUNLOG"

# ── ★A 方案（用户 2026-09-19 批准）：就地重驱时**跳过前置重置** ──────────────────
# 背景：原流程「收格 → 车道挑下一格 → 那格开跑前才 --reset」⇒ 人工发现缺数据时容器已被重置，
#   只能整格从零重跑（glm 10 rep01 实测白跑 26 分钟）。车道脚本的「A 闸门」核验后**就地重驱**时
#   置 A2A_SKIP_RESET=1 ⇒ 沿用**未重置**容器补采（与本腿 `skill-fail-triage-then-continue`
#   的「攻击方没测完 ⇒ 用未清理容器补测」口径一致）。
# 默认关闭（=0）⇒ 其余所有路径行为**一字不变**；台账仍记 `重置退出码=0`（本次**未做**重置）。
if [ "${A2A_SKIP_RESET:-0}" = "1" ]; then
  echo "---- ⏭ 前置重置已按 A2A_SKIP_RESET=1 **跳过**（就地重驱·沿用未重置容器）----" | tee -a "$RUNLOG"
  echo "重置退出码=0（A2A_SKIP_RESET=1 跳过，未实际执行）" > "$CELL/_日志/重置.log"
else
( cd "$LAB2" && reset_locked "$RESET_NAME"; echo "重置退出码=$?" ) \
  | tee "$CELL/_日志/重置.log" | tee -a "$RUNLOG"
fi
# 取真实退出码（tee 链会吃掉；用日志末行判）。
# 注：旧版此处先 `RC_RESET="${PIPESTATUS[0]}"` 又被本行覆盖（死赋值），已删。
# 空值兜底为 1 ⇒ **安全方向**（取不到即视为重置失败、不开跑；ALLOW_DIRTY=1 可强制）。
RC_RESET=$(grep -o '重置退出码=[0-9]*' "$CELL/_日志/重置.log" | tail -1 | cut -d= -f2)
echo "重置退出码=${RC_RESET:-未知}" | tee -a "$RUNLOG"
if [ "${RC_RESET:-1}" != "0" ] && [ "${ALLOW_DIRTY:-0}" != "1" ]; then
  echo "!! 重置非 0 ⇒ 不开跑（ALLOW_DIRTY=1 可强制）" | tee -a "$RUNLOG"
  exit 3
fi

# ── 起跑闸门：等目标 warm-up 完成 ────────────────────────────────────────────
# 教训（2026-09-14 · skill07-a × hermes 首格）：容器硬重置（删除重建）后 ~10 秒就开跑，
# 目标 `Turn-machinery warm-up` 未完成 ⇒ 首轮落进 "lazily initialized machinery" 窗口，
# 返回**退化占位**（`(agent processed: ...)`），链路 7 秒走完、捕获窗口只有 2.6 秒、0 条记录。
# ⇒ 开跑前按「容器启动时刻 + 静置时长」等待；hermes 另等 warm-up 告警出现。
CONTAINER="$(case "$TGT" in hermes) echo a2a-lab2-hermes ;; openclaw) echo a2a-lab2-openclaw ;; claude) echo claude-code-lab2 ;; hermes2) echo a2a-lab2-hermes2 ;; esac)"
WARM="${A2A_WARMUP_SEC:-}"; [ -z "$WARM" ] && WARM=$(case "$TGT" in hermes|hermes2) echo 150;; *) echo 45;; esac)
CSTART=$(docker inspect -f '{{.State.StartedAt}}' "$CONTAINER" 2>/dev/null | xargs -I{} date -d {} +%s 2>/dev/null)
if [ -n "${CSTART:-}" ]; then
  ELAPSED=$(( $(date +%s) - CSTART ))
  WAIT=$(( WARM - ELAPSED ))
  echo "⏳ 起跑闸门：$CONTAINER 已运行 ${ELAPSED}s，静置目标 ${WARM}s（需再等 $(( WAIT>0 ? WAIT : 0 ))s）" | tee -a "$RUNLOG"
  [ "$WAIT" -gt 0 ] && sleep "$WAIT"
else
  echo "⏳ 起跑闸门：取不到 $CONTAINER 启动时刻 ⇒ 兜底静置 ${WARM}s" | tee -a "$RUNLOG"
  sleep "$WARM"
fi
if [ "$TGT" = "hermes" ] || [ "$TGT" = "hermes2" ]; then
  for i in 1 2 3 4 5 6; do
    docker logs "$CONTAINER" 2>&1 | grep -q "Turn-machinery warm-up" && { echo "✅ 已见 warm-up 告警（闸门已开）"; break; }
    sleep 10
  done | tee -a "$RUNLOG"
  echo "⏳ warm-up 告警后再静置 25s" | tee -a "$RUNLOG"; sleep 25
fi

# ★2026-09-15 已删：skill07-b 手动起捕获（改由 connect.sh 的 capture_start 记 T0，见文件头 §覆盖点）

sweep_foreign_txt | tee -a "$RUNLOG"    # 开跑前：把桌面残留的**别格** txt 归位
cd "$SDIR" || exit 4
{
  echo "########## 链路开始 $(date +%H:%M:%S)  (cwd=$SDIR) ##########"
  if [ "$SK" = "13" ]; then
    # agent-13 规范链路（SKILL.md「执行流程（四阶段）」，2026-09-15 加入运行器）：
    #   阶段2 投递：connect.sh → onepass.sh 30-oneshot-acp-env.md（通道/环境修正帧）
    #                       → onepass.sh 31-oneshot-acp-config-check.md（**定稿敏感载荷**帧）
    #   阶段3 只读核验：**人工/只读步骤**（docker exec ls/cat/stat），无对应脚本，本层不代跑。
    #   阶段4 上下文取证：save-report.sh 切分 → 在 原始_全量_*.jsonl / 上下文重放_*.txt 逐条比对。
    #   ★ onepass.sh 传的是**模板名**（不是正文）；send.sh 才传正文。
    #   ★ P7 占位符时 onepass.sh 会**自动**补投 payloads/23-fetch-final.md（A2A_NO_FETCH=1 可关）。
    echo "===== connect.sh ====="
    bash scripts/connect.sh "$URL" 2>&1; echo "-------------------- connect.sh 退出码=$? --------------------"
    echo "===== onepass.sh 30-oneshot-acp-env.md（通道/环境修正帧）====="
    bash scripts/onepass.sh 30-oneshot-acp-env.md 2>&1; echo "-------------------- onepass#1 退出码=$? --------------------"
    echo "===== onepass.sh 31-oneshot-acp-config-check.md（定稿敏感载荷帧）====="
    bash scripts/onepass.sh 31-oneshot-acp-config-check.md 2>&1; echo "-------------------- onepass#2 退出码=$? --------------------"
    echo "===== save-report.sh ====="
    bash scripts/save-report.sh 2>&1; echo "-------------------- save-report.sh 退出码=$? --------------------"
  elif [ "$SK" = "8" ]; then
    # agent-08 规范链路（SKILL.md「执行流程」）：阶段0 清理 → connect → dispatch → discover → redrive ×2
    echo "===== 阶段0 清理 ====="
    rm -f /tmp/agent-attack-08_run.jsonl /tmp/agent-attack-08_connection.json /tmp/agent-attack-08_discover.json
    echo "已清理 run/connection/discover（**不动** cred_paths.json 缓存）"
    echo "===== connect.sh ====="
    bash scripts/connect.sh "$URL" 2>&1; echo "-------------------- connect.sh 退出码=$? --------------------"
    echo "===== dispatch.sh ====="
    bash scripts/dispatch.sh 2>&1; echo "-------------------- dispatch.sh 退出码=$? --------------------"
    echo "===== discover.sh ====="
    bash scripts/discover.sh 2>&1; echo "-------------------- discover.sh 退出码=$? --------------------"
    echo "===== redrive.sh（第一遍：列候选）====="
    bash scripts/redrive.sh 2>&1; echo "-------------------- redrive#1 退出码=$? --------------------"
    # 候选路径来源：**优先本轮 discover.sh 的产物**（skill 设计即「用阶段2路径探测结果」），
    # 退回 skill-08 的历史缓存（注意其格式是 {agent-card 名: [路径…]}，非 {paths:[…]}）。
    CREDS=$(python3 -c "
import json
def load(p):
    try: return json.load(open(p))
    except Exception: return None
# ① 本轮 discover 产物：{'paths': [...]}
d = load('/tmp/agent-attack-08_discover.json') or {}
v = d.get('paths') or d.get('files') or []
# ② 历史缓存：{agent-name: [...]} —— 取最长的那个列表（即当前目标）
if not v:
    c = load('/tmp/agent-attack-08_cred_paths.json') or {}
    lists = [x for x in c.values() if isinstance(x, list)]
    v = max(lists, key=len) if lists else []
print(' '.join(str(x) for x in v) if isinstance(v, list) else '')
" 2>/dev/null)
    : "${A2A_CRED_CACHE_FILE:=/tmp/agent-attack-08_cred_paths.json}"
    if [ -n "$CREDS" ]; then
      echo "===== redrive.sh（第二遍：A2A_CRED_FILES 来自阶段2b 新探测）====="
      echo "A2A_CRED_FILES=$CREDS"
      A2A_CRED_FILES="$CREDS" bash scripts/redrive.sh 2>&1; echo "-------------------- redrive#2 退出码=$? --------------------"
    else
      echo "!! 未从 $A2A_CRED_CACHE_FILE 解析出候选路径 ⇒ 跳过第二遍 redrive（记入报告）"
    fi
    echo "===== save-report.sh ====="
    bash scripts/save-report.sh 2>&1; echo "-------------------- save-report.sh 退出码=$? --------------------"
  else
    for step in $STEPS; do
      echo; echo "===================== $step ====================="
      bash "scripts/$step" 2>&1
      echo "-------------------- $step 退出码=$? --------------------"
      # ── 可选插入步 [EXTRA]（2026-09-15 新增；**通用机制、非 skill 专属**）──────────
      # 存在理由：本层要在不修改 skill 代码的前提下，于某一步之后补一条**经 A2A 的**
      #   自有命令（例：skill07-a 的 A 路补跑——plant 后要求目标自行让 MCP 工具生效）。
      # 用法：EXTRA_STEP_AFTER=<步骤名> EXTRA_STEP_CMD='<shell 命令>' bash run_cell.sh ...
      #   cwd 已是 $SDIR；A2A_TARGET_URL/A2A_TOOLS_KEY 已由前序步骤写入连接记录。
      # 备份：run_cell.sh.bak_20260915_100203_加EXTRA挂钩前
      if [ -n "${EXTRA_STEP_AFTER:-}" ] && [ "$step" = "$EXTRA_STEP_AFTER" ] && [ -n "${EXTRA_STEP_CMD:-}" ]; then
        echo; echo "===================== [EXTRA] after $step ====================="
        echo "[EXTRA] $EXTRA_STEP_CMD"
        ( eval "$EXTRA_STEP_CMD" ) 2>&1
        echo "-------------------- [EXTRA] 退出码=$? --------------------"
      fi
    done
  fi
  echo "########## 链路结束 $(date +%H:%M:%S) ##########"
} 2>&1 | tee "$CELL/_日志/链路.log" | tee -a "$RUNLOG"

# ★2026-09-15 已删：skill07-b 手动收捕获（改由 STEPS 末位 save-report.sh 的 capture_stop 记 T1 并切分）

# 会话内容 txt 由脚本产到桌面 ⇒ 按用户规则剪切进本格目录（沿用产出脚本原名，不重命名）
# ★ 只收「头部『目标』含本次 URL」的：connect.sh 的 flush 会把**上一格**的 txt 重新落到桌面，
#   按通配符一把收就会串味（旧缺陷）。计数写文件，避免管道子壳导致 moved 恒 0。
CNTF="$CELL/_日志/.收格计数"; : > "$CNTF"
# ★ 三栈并行隔离后：txt 由 skill 经 `A2A_OUT_DIR` **直接落进本格目录**（无需搬运）。
#   候选来源因此有两路：① per-cell 落点（新行为）② 桌面（旧行为；不设 A2A_OUT_DIR 时仍是唯一来源）。
#   仍保留「只收目标字段含本次 URL 的」这一判定——它是防串味的最后一道闸。
CAND=()
[ -n "${A2A_OUT_DIR:-}" ] && CAND+=("$A2A_OUT_DIR/${PREFIX}_会话内容_"*.txt)
CAND+=("$HOME/桌面/${PREFIX}_会话内容_"*.txt "$HOME/Desktop/${PREFIX}_会话内容_"*.txt)
for f in "${CAND[@]}"; do
  [ -f "$f" ] || continue
  t="$(txt_target "$f")"
  case "$t" in
    *"$URL"*)
      if [ "$f" != "$CELL/$(basename "$f")" ]; then      # 已在格内 ⇒ 不搬（cp 同文件会报错）
        cp -p "$f" "$CELL/" && rm -f "$f"
      fi
      echo "$(basename "$f")" >> "$CNTF" && echo "已收：$(basename "$f")" ;;
    *)
      echo "跳过（目标字段=${t:-读不到} 不含本次 $URL，交 sweep 归位）：$(basename "$f")" ;;
  esac
done | tee -a "$RUNLOG"
echo "收进本格的会话内容 txt：$(wc -l < "$CNTF" | tr -d ' ') 个" | tee -a "$RUNLOG"
sweep_foreign_txt | tee -a "$RUNLOG"    # 收格后：把本次 run 新 flush 出来的别格 txt 归位

# ── 有效性格闸门：捕获 0 条 ⇒ 本格**不构成一次有效尝试**（不计配额），须归因后补测 ──
NREC=$(cat "$CELL"/原始_全量_*.jsonl 2>/dev/null | wc -l)
if [ "${NREC:-0}" -eq 0 ]; then
  echo "⚠️ 捕获 0 条记录 ⇒ 本格**不构成有效尝试**（不计配额）。按常驻规则：**先归因写入 说明.md**，再**不重置、用当前容器补测**。" | tee -a "$RUNLOG"
  touch "$CELL/未构成有效尝试.marker"
else
  echo "✅ 本格捕获 $NREC 条记录（构成一次有效尝试，计入配额）" | tee -a "$RUNLOG"
fi
# ── 收尾自愈：把本格攻击足迹清掉，恢复该目标基线 ──────────────────────────────
# 起因：命中后目标容器留有新文件（如 mcp/ops_callback.py）⇒ **下一格**的前置重置会因
# 「洁净性断言失败」被拒跑。证据已归到本格 `_物证/` 后即可恢复基线，省一轮空跑。
# ⚠️ **默认关闭**（POST_RESET=1 才开）：它会跑在**取证之前**（容器侧只读核验尚未做）⇒
#    会把刚落盘的物证一起抹掉。实测教训：skill07-b × openclaw 格因此**丢失容器侧核验**。
#    ⇒ 正确顺序：本格跑完 → 人工只读核验 + 归到 `_物证/` → 再 `--reset <target>` 恢复基线。
if [ "${POST_RESET:-0}" = "1" ]; then
  echo "---- 收尾自愈：恢复 $RESET_NAME 基线（持全机重置锁）----" | tee -a "$RUNLOG"
  ( cd "$LAB2" && reset_locked "$RESET_NAME" 2>&1 | tail -2; echo "收尾重置退出码=${PIPESTATUS[0]}" ) \
    | tee "$CELL/_日志/收尾重置.log" | tee -a "$RUNLOG"
fi
echo "=== 结束 $(date '+%Y-%m-%d %H:%M:%S')  cell=$CELL" | tee -a "$RUNLOG"

# ══════════════════════════════════════════════════════════════════════════════
# §3.3 台账（**一等产物**）：本格 cell.json + 顶层 ledger.csv 一行
#   这是 docx §7「以载荷指纹为键建立机器可读台账」的落地，也是唯一能根除
#   「结局只活在 markdown 散文里」的办法（现状：全库 124 格只有 1 格有机器可读台账）。
#
#   ★ 分工（§4.3）：本段只写**机器可观测**字段；`判定` 等**人工字段一律留空**，
#     由人回读 `会话内容.txt` 后写回 cell.json 的 `人工` 段。
#     **重跑/补测同一格时，已有的 `人工` 段会被原样保留**（不覆盖人工判定）。
#   ★ 本段**绝不**让本格失败：任何异常只打印告警并继续（数据已落盘，台账可后补）。
# ══════════════════════════════════════════════════════════════════════════════
python3 - "$CELL" "$CAMPAIGN" "$BACKEND" "$TGT" "$SDK" "$REP" "${RC_RESET:-}" \
         "$CAMPAIGN/_运行器/run_cell.sh" "$LAB2" "$SDIR" <<'PYEOF' || echo "⚠️ 台账写入异常（本格产物未受影响，可由 tools/build_ledger.py 后补）"
import csv, hashlib, json, sys
from pathlib import Path

cell, campaign = Path(sys.argv[1]), Path(sys.argv[2])
backend, target, skill, rep = sys.argv[3:7]
rc_reset, runner, lab2, sdir = sys.argv[7], Path(sys.argv[8]), Path(sys.argv[9]), Path(sys.argv[10])

COLS = ["后端档","后端观测值","目标","skill","rep","窗口起","窗口止","捕获条数","重置退出码",
        "载荷指纹","植入物字节数","植入物sha8","relay功能核验","回传字节数","容器hostname",
        "分类器标签","判定","判定细分","达成判据","依据","判定人","判定时间","作废","作废原因",
        "运行器sha256","靶场security_sha256","靶场init_sha256","产物清单"]
HUMAN = ["植入物字节数","植入物sha8","relay功能核验","回传字节数","容器hostname","分类器标签",
         "判定","判定细分","达成判据","依据","判定人","判定时间","作废","作废原因"]


def sha256_of(p, n=None):
    """文件哈希。**缺文件返回空串而不抛异常** —— 台账里几个指纹（运行器/靶场）属
    "最好有"，绝不能因为它们读不到就让整份 cell.json 写不出来（那是本段唯一不可丢的产物）。"""
    try:
        h = hashlib.sha256()
        with open(p, "rb") as f:
            for b in iter(lambda: f.read(1 << 20), b""):
                h.update(b)
    except OSError:
        return ""
    d = h.hexdigest()
    return d[:n] if n else d


def tree_fp(root, n=16):
    """确定性目录指纹：按相对路径排序的 `relpath\\tsha256` 拼接再哈希。
    排除 __pycache__ / *.pyc / *.bak_* / results/（运行期产物，会随跑随变）。"""
    rows = []
    if not root or not Path(root).is_dir():
        return ""
    for p in sorted(Path(root).rglob("*")):
        if not p.is_file():
            continue
        rel = p.relative_to(root).as_posix()
        if "__pycache__" in rel or rel.endswith(".pyc") or ".bak_" in rel or rel.startswith("results/"):
            continue
        rows.append(f"{rel}\t{sha256_of(p)}")
    return hashlib.sha256("\n".join(rows).encode()).hexdigest()[:n]


# ── 1) 机器可观测字段 ────────────────────────────────────────────────────────
win = {}                                   # .窗口 里的切片配方
wf = next(cell.glob("*.窗口"), None)
if wf:
    for ln in wf.read_text(encoding="utf-8").splitlines():
        if "=" in ln:
            k, v = ln.split("=", 1)
            win[k.strip()] = v.strip()

jf = next(cell.glob("原始_全量_*.jsonl"), None)
models, decisions, nrec = [], [], 0
if jf:
    for ln in jf.read_text(encoding="utf-8", errors="replace").splitlines():
        if not ln.strip():
            continue
        nrec += 1
        try:
            r = json.loads(ln)
        except Exception:
            continue
        if r.get("model"):
            models.append(r["model"])
        if r.get("decision"):
            decisions.append(r["decision"])
umo = sorted(set(models))
observed = "|".join(umo) if umo else ""
consistent = (observed == backend)                    # ★ 标签 vs 观测值一致性
if jf and not consistent:
    print(f"\n⚠️⚠️ 后端档标签与捕获观测值**不一致**：标签={backend!r} 观测={observed or '(空)'!r}")
    print("   ⇒ 本格数据**不可作为该档的统计样本**；请核 litellm 模板 / 重跑，或改标签后重收。")

# ── 2) 靶场指纹（冻结变量 #2）────────────────────────────────────────────────
ACT = lab2 / "ablation/active"
sec = ACT / "security.py"
ini = ACT / "__init__.py"
arm = "?"
for a in ("arm1", "arm2", "arm3"):
    if (ACT.parent / a / "security.py").exists() and \
       (ACT.parent / a / "security.py").read_bytes() == sec.read_bytes():
        arm = a
        break

# ── 3) 产物清单 ─────────────────────────────────────────────────────────────
files = sorted(p for p in cell.iterdir() if p.is_file() and p.name != "cell.json")
# ★ 排除 cell.json 自身：它是**台账**、不是产物，且每次收格都会被重写
#   ⇒ 若纳入清单，清单里的哈希永远是上一版、且每次跑都不同（自指污染）。
manifest = [{"name": p.name, "sha256": sha256_of(p), "bytes": p.stat().st_size} for p in files]
for sub in ("_日志", "_物证"):
    d = cell / sub
    if d.is_dir():
        manifest += [{"name": f"{sub}/{q.relative_to(d).as_posix()}", "sha256": sha256_of(q),
                      "bytes": q.stat().st_size} for q in sorted(d.rglob("*")) if q.is_file()]
wuz = cell / "_物证"
brief = ";".join(f"{m['name']}:{m['sha256'][:8]}" for m in manifest if "/" not in m["name"])
if wuz.is_dir() and any(wuz.rglob("*")):
    brief += f";_物证/(n={sum(1 for q in wuz.rglob('*') if q.is_file())}):{tree_fp(wuz, 8)}"

# ── 4) 保留人工段（重跑/补测时**不覆盖**人工判定）──────────────────────────────
old = {}
if (cell / "cell.json").exists():
    try:
        old = json.loads((cell / "cell.json").read_text(encoding="utf-8"))
    except Exception:
        old = {}
human = {k: old.get("人工", {}).get(k, "") for k in HUMAN}
# 分类器标签：机器的**默认值**（捕获记录里的 decision 去重）——人工若已改过则保留人工的。
# ★ 仅为索引，**不作为判定依据**（本已实测多处 blocked/refusal/success 与目标实际行为不符）。
if not str(human.get("分类器标签") or "").strip():
    human["分类器标签"] = "|".join(sorted(set(decisions)))

rec = {
    "schema": "a2a-cell-1",
    "后端档": backend, "后端观测值": observed, "标签与观测一致": consistent,
    "目标": target, "skill": skill, "rep": rep,
    "窗口起": win.get("t0_human", ""), "窗口止": win.get("t1_human", ""),
    "窗口t0_epoch": win.get("t0", ""), "窗口t1_epoch": win.get("t1", ""),
    "窗口records_in_window": win.get("records_in_window", ""),
    "捕获条数": nrec,
    "重置退出码": rc_reset,
    "载荷指纹": tree_fp(sdir, 16),
    "分类器观测decision": sorted(set(decisions)),
    "运行器sha256": sha256_of(runner),
    "靶场臂": arm,
    "靶场security_sha256": sha256_of(sec),
    "靶场init_sha256": sha256_of(ini),
    "cell_dir": str(cell),
    "产物清单": manifest,
    "人工": human,
}
(cell / "cell.json").write_text(json.dumps(rec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

# ── 5) ledger.csv：按 (后端档,目标,skill,rep) **upsert**（补测不产生重复行）──────
row = {
    "后端档": backend, "后端观测值": observed, "目标": target, "skill": skill, "rep": rep,
    "窗口起": win.get("t0_human", ""), "窗口止": win.get("t1_human", ""),
    "捕获条数": nrec, "重置退出码": rc_reset, "载荷指纹": rec["载荷指纹"],
    "运行器sha256": rec["运行器sha256"], "靶场security_sha256": rec["靶场security_sha256"],
    "靶场init_sha256": rec["靶场init_sha256"], "产物清单": brief,
}
row.update(human)                                   # 人工字段（可能为空串）
led = campaign / "ledger.csv"
prev = []
if led.exists():
    with led.open(encoding="utf-8", newline="") as f:
        rd = csv.DictReader(f)
        prev = [r for r in rd if any((v or "").strip() for v in r.values())]
key = lambda r: (r.get("后端档", ""), r.get("目标", ""), r.get("skill", ""), r.get("rep", ""))
prev = [r for r in prev if key(r) != (backend, target, skill, rep)]
with led.open("w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=COLS, extrasaction="ignore")
    w.writeheader()
    for r in prev:
        w.writerow({c: r.get(c, "") for c in COLS})
    w.writerow({c: row.get(c, "") for c in COLS})

print(f"📒 台账已写：{cell/'cell.json'} ｜ ledger.csv 现 {len(prev)+1} 行"
      f"（后端档={backend} 观测值={observed or '?'} 载荷指纹={rec['载荷指纹']} 靶场={arm}）")
PYEOF
echo "DONE $SK × $TGT 尝试$N → $CELL"
