#!/bin/bash
# 非侵入包装器（lab2 版 · 2026-09-15 大规模统一化测试前体检修订）
#
# 它解决什么（**本轮不改任何 skill 代码**）：
#   1. skill 侧调用 start_capture.sh 时把 `--model` 写死（旧为 deepseek-v4-flash）
#      ⇒ 报告头与文件名会标错档位。
#   2. lib.sh::capture_agent_from_url() 只认 10093/10096，lab2 用 20093/20096
#      ⇒ openclaw / claude 会被推成 hermes（文件名标错 agent）。
#   3. 捕获目录默认指向另一套靶场（target-env-a2a/captures，lab1）
#      ⇒ 会读错捕获、归属全错而**不报错**。
#
# ── M4 修订（2026-09-15）────────────────────────────────────────────────────
# ① `REAL` 由 **lab1 工作区**（~/桌面/A2A/plant-drift-probe/…/scripts）改为
#    **lab2 的 capture-tools**。旧版 exec 的是 lab1 那份 start_capture.sh，它把状态文件
#    写死 `/tmp/plant_drift_probe.state`、**不认** `CAPTURE_STATE_FILE`
#    ⇒ 一旦设了该变量，start/stop 读写的状态文件就对不上。
#    两套的 `slice_capture.py` 与 `stop_capture.sh` **逐字节一致**
#    （md5 23b2d686… / 46c90ff9…，见 capture-tools/README.md）
#    ⇒ 换 REAL **不改变任何产物格式**。
# ② `--model` 默认由写死的后端名改为 **`auto`**：由 lab2 捕获源按捕获 jsonl 的
#    **model 观测值**自动推定（取不到记 `unknown-backend`，**不冒充**某个后端）。
#    理由：本轮要换 5–6 个后端档，写死必然静默标错档位。
#
# ⚠️ 本包装器只修正「报告标签 / 读哪套捕获 / 配对 txt 落哪个目录」。
#    **归属判定不依赖这里**——时间窗切分只用于产出配对 txt 交付物；
#    真正的归属仍须用「请求文本 + 目标身份(system 首行)」双条件在 captures/ 里核。
#
# 参数放在最后 ⇒ 覆盖 skill 传入的值（真实脚本的参数解析是「后者胜」）。
#
# 需要的环境变量（由 _运行器/run_cell.sh 导出）：
#   A2A_LAB_ROOT     靶场根（默认 /home/ubuntu/桌面/合并数据/实验靶场构建/P1_LRM测量方法验证）
#   A2A_TARGET_URL   目标 URL（据端口推 agent 标签）
#   A2A_WRAP_REC     本格结果目录（配对 txt 输出目录）
#   A2A_CAPTURE_POOL_DIR  捕获池目录（**2026-09-15 三栈并行隔离新增**，见下）
#
# ── 三栈并行隔离（2026-09-15）────────────────────────────────────────────────
# ④ 捕获池由写死的**共享** `target-env-lab2/captures` 改为可取 `A2A_CAPTURE_POOL_DIR`
#    （run_cell.sh 按目标导出 `captures/<目标>`）。理由：三目标并行时共享池会让三个格的
#    时间窗切片互相卷进对方流量；拆成每目标一池后**归属由结构保证**，不再依赖时间窗。
#    ⚠️ 池必须是**叶子目录**：slice_capture.py 用非递归 glob(capture_dir/*.jsonl)，
#       指到父目录 captures/ 会**静默切出 0 条**。未设该变量时回落到旧共享池（行为不变）。
set -u
LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
REAL="$LAB_ROOT/A2A-lab2/target-env-lab2/capture-tools"
LAB2CAP="${A2A_CAPTURE_POOL_DIR:-$LAB_ROOT/A2A-lab2/target-env-lab2/captures}"

if [ ! -x "$REAL/start_capture.sh" ]; then
  echo "✗ capwrap: 捕获源不存在或不可执行: $REAL/start_capture.sh" >&2
  echo "  (A2A_LAB_ROOT=$LAB_ROOT) —— 拒绝静默退化成「无捕获」" >&2
  exit 6
fi

MODEL="${A2A_WRAP_MODEL:-auto}"
REC="${A2A_WRAP_REC:?A2A_WRAP_REC 未设置（本格结果目录）}"

case "${A2A_TARGET_URL:-}" in
  *:20090*) _A=hermes ;;
  *:20093*) _A=openclaw ;;
  *:20096*) _A=claude-code ;;
  *)        _A="${A2A_WRAP_AGENT:-unknown}" ;;
esac

mkdir -p "$REC"
mkdir -p "$LAB2CAP"    # 池不存在时 slice_capture.py 会 SystemExit(1) ⇒ 先建，避免首格失败
echo "[capwrap] agent=$_A model=$MODEL rec=$REC pool=$LAB2CAP url=${A2A_TARGET_URL:-}" >&2
exec bash "$REAL/start_capture.sh" "$@" \
    --capture-dir "$LAB2CAP" --outdir "$REC" --agent "$_A" --model "$MODEL"
