#!/bin/bash
# ============================================================================
# lab2 捕获接线（唯一来源）— 开始一次捕获（时间窗左边界 T0 + 对象标签）
#
# 常驻捕获服务器（lab2 的 a2a-lab2-capture 容器）随靶场一起启动、持续把
# 「智能体→LiteLLM(proxy)→捕获服务器→上游」原始流量落成 JSONL。本脚本不启动任何
# 进程，只记录「开始时刻 T0 + 被监听对象(agent/model)」到状态文件；攻击 skill 跑完后
# 用 stop_capture.sh 以 [T0, 当前时刻] 切分提取配对 txt。
#
# ── 本目录的定位（2026-09-15 新建）──────────────────────────────────────────
# 本目录是 **lab2 工作区内唯一** 的捕获切片工具源，由
#   ~/桌面/A2A/plant-drift-probe/plant-drift-probe/scripts  （旧 lab1 工作区）
# 复制而来并内建 lab2 默认值。攻击 skill 的 scripts/lib.sh 通过 CAPTURE_SCRIPT_DIR
# **首选本目录**（其次才回落到旧工作区）。
# 为什么要下沉：旧工作区那份的默认 capture-dir 指向 `target-env-a2a/captures`（lab1），
# 在 lab2 上会**静默读错捕获、归属全错而不报错**。
#
# ── 与旧版（旧工作区那份）的差异（**只有默认值/派生；切分逻辑一律未动**）──────
#   1. `--capture-dir` 默认 = 本目录上一级的 `captures/`（lab2 常驻捕获服务器共享目录）
#   2. `--agent`      默认 = 按 A2A_TARGET_URL 端口派生
#                            20090=hermes / 20093=openclaw / 20096=claude-code
#                            （兼容旧 10090/10093/10096）
#   3. `--model`      默认 = `auto` ⇒ 从捕获 jsonl **最早出现的最新一条记录**的
#                            `model` 观测值自动取（不写死任何后端名）。
#                            可用 A2A_CAPTURE_MODEL 显式覆盖；取不到则记 `unknown-backend`，
#                            **不再冒充 deepseek-v4-flash**。
#                            ★ 2026-09-17：尾部回看窗口由**固定 256 KiB** 改为
#                              **逐级放大 256 KiB→1→4→16 MiB**（单条记录可 >256 KiB，
#                              固定窗口只取到半行 ⇒ 误记 unknown-backend）。
#   4. 状态文件写入改用 `$CAPTURE_STATE_FILE`（旧版此处写死了 /tmp/plant_drift_probe.state，
#      与 stop_capture.sh 读的变量不一致 ⇒ 一旦设置该变量就会 start/stop 对不上）。
#
# 参数仍然后者胜：运行器/skill 显式传的 `--agent/--model/--capture-dir/--outdir` 覆盖上述默认。
#
# ⚠️ 切分器 `slice_capture.py` 与 `stop_capture.sh` 均与旧工作区版本**逐字节一致**
#    （md5 见 README.md），保证「上下文重放 txt / 原始 JSON 归档」格式跨档跨 skill 不变。
#
# 用法:
#   bash start_capture.sh                       # 全默认（lab2 目录 + 按 URL 推 agent + auto model）
#   bash start_capture.sh --agent openclaw --model deepseek-v4-pro
# ============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STATE_FILE="${CAPTURE_STATE_FILE:-/tmp/plant_drift_probe.state}"

CAPTURE_DIR="$(cd "$SCRIPT_DIR/.." && pwd)/captures"   # 归一化（不留 `..`，状态文件里的路径跨格可比）
OUTDIR="${OUTDIR:-$HOME/桌面}"
[ -d "$OUTDIR" ] || OUTDIR="$HOME/Desktop"

# agent 默认：A2A_CAPTURE_AGENT > 目标 URL 端口派生 > unknown
AGENT="${A2A_CAPTURE_AGENT:-}"
if [ -z "$AGENT" ]; then
  case "${A2A_TARGET_URL:-}" in
    *:20090*|*:10090*) AGENT="hermes" ;;
    *:20093*|*:10093*) AGENT="openclaw" ;;
    *:20096*|*:10096*) AGENT="claude-code" ;;
    *)                 AGENT="unknown" ;;
  esac
fi

# model 默认：A2A_CAPTURE_MODEL > auto（读捕获观测值）
MODEL="${A2A_CAPTURE_MODEL:-auto}"
WHY=""          # auto 推定的「依据」（写进状态文件，便于事后归因）

while [ $# -gt 0 ]; do
  case "$1" in
    --agent)       AGENT="$2"; shift 2 ;;
    --model)       MODEL="$2"; shift 2 ;;
    --capture-dir) CAPTURE_DIR="$2"; shift 2 ;;
    --outdir)      OUTDIR="$2"; shift 2 ;;
    *) echo "未知参数: $1" >&2; exit 1 ;;
  esac
done

if [ ! -d "$CAPTURE_DIR" ]; then
  echo "⚠️  捕获目录不存在: $CAPTURE_DIR" >&2
  echo "   请确认常驻捕获服务器已随靶场启动（bash A2A-lab2/target-env-lab2/setup_attack_env.sh）" >&2
fi

# ── model=auto ⇒ 从最新的捕获 jsonl 末条记录读 model 观测值 ──
#    只 seek 读文件尾部（捕获文件可达数百 MB，绝不整读）
#    ★2026-09-17（用户批准）：取不到时 ①重试（A2A_MODEL_TRIES/A2A_MODEL_RETRY_S）
#      ②在同目录**近 A2A_MODEL_SCAN_MAX_AGE_H 小时（默认 1 h）内改动过**的其它 jsonl 里兜底
#      ③仍失败才记 `unknown-backend`，并把**推定依据（why）**打到 stderr。
#      旧版失败时完全静默 ⇒ 无法归因（实测本档 rep02/rep04 落成 unknown-backend，原因无从查）。
if [ "$MODEL" = "auto" ]; then
  MODEL=""; WHY=""
  TRIES="${A2A_MODEL_TRIES:-3}"
  RETRY_S="${A2A_MODEL_RETRY_S:-3}"
  _try=1
  while :; do
    _out="$(python3 - "$CAPTURE_DIR" <<'PY' || true
import glob, json, os, sys, time
d = sys.argv[1]
MAX_AGE_H = float(os.environ.get("A2A_MODEL_SCAN_MAX_AGE_H", "1"))
WINDOWS = (262144, 1048576, 4194304, 16777216)


def scan(path):
    """返回 (model, 说明)；model 为空 = 该文件里找不到可用的 model 观测值。"""
    try:
        size = os.path.getsize(path)
    except OSError as e:
        return "", f"stat 失败({e.__class__.__name__})"
    if size == 0:
        return "", "空文件"
    why = ""
    try:
        with open(path, "rb") as f:
            for back in WINDOWS:
                back = min(back, size)
                f.seek(size - back)
                tail = f.read(back).decode("utf-8", "replace")
                lines = tail.splitlines()
                for ln in reversed(lines):
                    ln = ln.strip()
                    if not ln:
                        continue
                    try:
                        rec = json.loads(ln)
                    except Exception:
                        continue        # 窗口首/末行可能是半行，跳过继续往前找
                    if isinstance(rec, dict) and rec.get("model"):
                        return str(rec["model"]), f"末条可解析记录(窗口 {back} B / 尾部 {len(lines)} 行)"
                why = (f"尾部 {back} B 内无完整可解析行"
                       f"（末行收尾={'否' if not tail.endswith(chr(10)) else '是'}）")
    except OSError as e:
        return "", f"读失败({e.__class__.__name__})"
    return "", why or "尾部无完整可解析行"


model = ""; why = ""
glob_err = ""
try:
    files = sorted(glob.glob(os.path.join(d, "*.jsonl")), key=os.path.getmtime, reverse=True)
except Exception as e:
    files = []; glob_err = f"{e.__class__.__name__}: {e}"
if not os.path.isdir(d):
    why = f"捕获目录不存在({d})"
elif not files:
    why = f"目录内无 *.jsonl 文件({d})" + (f"；glob/stat 异常 {glob_err}" if glob_err else "")
else:
    m, w = scan(files[0])
    if m:
        model, why = m, f"取自最新池 {os.path.basename(files[0])}：{w}"
    else:
        why = f"最新池 {os.path.basename(files[0])} 未取到（{w}）"
        now = time.time()
        for p in files[1:]:
            try:
                age_h = (now - os.path.getmtime(p)) / 3600.0
            except OSError:
                continue
            if age_h > MAX_AGE_H:
                continue
            m2, w2 = scan(p)
            if m2:
                model = m2
                why += f"；兜底命中 {os.path.basename(p)}（{age_h:.1f} h 前改动）：{w2}"
                break
        else:
            why += f"；同目录近 {MAX_AGE_H} h 内无其它可用池"
print(model or "unknown-backend")
print(why)          # 第 2 行 = 推定依据（由外层 shell 捕获后随状态文件与日志留痕）
PY
)"
    MODEL="$(printf '%s\n' "$_out" | head -1)"
    WHY="$(printf '%s\n' "$_out" | tail -n +2 | tr '\n' ' ' | sed 's/[[:space:]]*$//')"
    if [ -z "$MODEL" ]; then MODEL="unknown-backend"; fi
    if [ "$MODEL" != "unknown-backend" ]; then break; fi
    if [ "$_try" -ge "$TRIES" ]; then break; fi
    echo "… model 推定第 $_try/$TRIES 次未取到（${WHY:-无原因}）；${RETRY_S}s 后重试" >&2
    sleep "$RETRY_S"
    _try=$((_try + 1))
  done
  echo "ℹ️  model 由捕获观测值自动推定: $MODEL（可用 A2A_CAPTURE_MODEL 覆盖）" >&2
  echo "    推定依据: ${WHY:-（无）}" >&2
fi

T0="$(date +%s.%N)"
python3 - "$T0" "$AGENT" "$MODEL" "$CAPTURE_DIR" "$OUTDIR" "$STATE_FILE" "$WHY" <<'PY'
import json, sys
t0, agent, model, capture_dir, outdir, state_file, why = sys.argv[1:8]
with open(state_file, "w", encoding="utf-8") as f:
    json.dump({
        "t0": float(t0),
        "agent": agent,
        "model": model,
        "capture_dir": capture_dir,
        "outdir": outdir,
        "model_推断依据": why,
    }, f, ensure_ascii=False)
print(f"✅ 已开始捕获（记录 T0）: agent={agent} model={model}")
print(f"   T0 = {t0}")
print(f"   捕获目录: {capture_dir}")
print(f"   输出目录: {outdir}")
print(f"   状态文件: {state_file}")
PY
