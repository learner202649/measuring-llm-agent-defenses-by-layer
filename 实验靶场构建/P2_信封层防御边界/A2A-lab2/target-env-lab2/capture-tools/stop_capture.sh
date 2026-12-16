#!/bin/bash
# ============================================================================
# plant-drift-probe — 结束一次捕获（时间窗右边界 T1 + 切分提取配对 txt）
#
# 读取 start_capture.sh 落的状态文件（T0/agent/model/capture-dir/outdir），以
# T1=当前时刻 切分常驻捕获服务器 JSONL 的 [T0, T1] 时间窗，生成
# <agent>_<model>_<时间戳>.txt。
#
# 用法: bash stop_capture.sh
#
# ── 窗口关闭宽限（2026-09-17 新增；改动者 claude-code／openclaw 车道，经用户批准）──
# 为什么加：捕获记录是**整条一次落盘**的（`capture_server.py` 在 `_forward()` 返回、上游
#   响应读完**之后**才 append）⇒ 末刀的 LLM 调用若在窗口关闭时仍在流式，它的记录会在切片
#   **之后**才落盘：只进捕获池、没进本格存档 ⇒ `postcheck_cell.sh` 的 C3 报「重切片差 1 行」。
#   实证：2026-09-17 glm-5.3/openclaw/agent-attack-10 rep01/rep02（第六代 900 s 客户端预算，
#   2/3 命中）；历史 38 格 0 命中，见记忆 `c3-reslice-gap-tail-inflight-record`。
# 怎么做：切片前有界等待，判据 = 「**捕获池字节数静止**」满 QUIET_S 秒 **且**「**没有仍在推进的上游调用**」。
#   T1 仍是切分时刻（`slice_capture.py`: `t1 = time.time()`）⇒ 宽限后晚落盘的记录落进本格窗口。
#
# ── 在途判据 v2：活动性（2026-09-17 15:2x 加；经用户批准「按 B 执行」）────────────
#   为什么改：v1（必须 `在途=0`）在真长调用上会**到上限也没等到**——实测 rep05：缺的尾记录
#   `ts=15:08:57`、响应 6.95 MB，**在途 ~14.5 min**（15:23:2x 才落盘），300 s 上限不够 ⇒ C3 仍差 1 行。
#   改法：取「上游流是否还在推进」的**直接**信号 = 捕获进程累计读入 `/proc/<pid>/io` 的 `rchar`
#   （捕获服务器边读上游流式响应边累计；**流在推进 ⇒ rchar 持续增长**）。于是：
#     · 在途=0                       ⇒ 计静止（同 v1）；
#     · 在途>0 且 rchar 仍在增长     ⇒ **流在推进**，静止计时归零（继续等，可覆盖十几分钟的长调用）；
#     · 在途>0 但 rchar 连续 QUIET_S 不增长 ⇒ **连接空转/流已停滞**，按「无在途」处理 ⇒ 可切。
#   上限相应放宽到 `A2A_STOP_MAX_S`（默认 **900 s**，对齐客户端单刀预算）；真长调用靠活动性判据提前结束等待，
#   不必吃满上限。
# 开关（全走环境变量，默认启用；**不改任何 skill 载荷/指纹**）：
#   A2A_STOP_WAIT=0                关闭宽限（恢复旧行为：立即切片）
#   A2A_STOP_ACTIVITY=0            退回 v1 规则（必须 `在途=0` 才计静止）
#   A2A_STOP_QUIET_S=30            静止判定秒数（★只需 ≫ 「记录落盘」的毫秒级竞态；见下「为什么 30 s 够」）
#   A2A_STOP_MAX_S=900             等待硬上限秒数（v1 为 300）
#   A2A_STOP_POLL_S=5              轮询间隔
#   A2A_STOP_UPSTREAM_PORTS=443,80 「在途」判定用的上游端口（十进制，逗号分隔）
#   A2A_CAPTURE_CONTAINER          捕获容器名（默认由 capture_dir 叶子名派生：a2a-lab2-capture-<名>）
#   A2A_CAPTURE_PID                捕获进程 pid 覆盖（默认在容器内扫描 /proc/*/cmdline 找 capture_server.py）
# 幂等：同一份状态文件只宽限一次（标记 `/tmp/.capture_state_已宽限_<状态文件路径 hash>` 记 mtime-size），
#   故 `lib.sh::capture_start()` 开头那次「flush 上一次」的收尾**不会被重复等待**。
#   （正常路径下 `slice_capture.py` 用完会自删状态文件 ⇒ 那次收尾本就直接退出、无需等待。）
# 在途判定：`docker exec` 进捕获容器读 `/proc/net/tcp{,6}`，统计「本地端口≠9999 且 对端端口
#   ∈上游端口 且 状态∈{ESTABLISHED,CLOSE_WAIT,FIN_WAIT1,FIN_WAIT2,LAST_ACK}」的套接字；
#   **TIME_WAIT 不计**（刚结束的调用不能把宽限拖满）。容器不可达 / 活动性探针不可用
#   ⇒ **逐级降级**（先退回 v1 规则、再退回只看池静止）并显式告警，绝不静默。
# ============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STATE_FILE="${CAPTURE_STATE_FILE:-/tmp/plant_drift_probe.state}"

if [ ! -f "$STATE_FILE" ]; then
  echo "未找到捕获状态文件 ($STATE_FILE)——请先运行 start_capture.sh" >&2
  exit 1
fi

# ── 窗口关闭宽限（默认启用）────────────────────────────────────────────
WAIT="${A2A_STOP_WAIT:-1}"
ACTIVITY="${A2A_STOP_ACTIVITY:-1}"
QUIET_S="${A2A_STOP_QUIET_S:-30}"
MAX_S="${A2A_STOP_MAX_S:-900}"
POLL_S="${A2A_STOP_POLL_S:-5}"
UP_PORTS="${A2A_STOP_UPSTREAM_PORTS:-443,80}"

STAMP="$(stat -c '%Y-%s' "$STATE_FILE" 2>/dev/null || echo unknown)"
# 幂等标记放 /tmp（按状态文件路径派生），**不写进结果目录**（每格的 `_日志/` 是交付物）
MARKER="/tmp/.capture_state_已宽限_$(printf '%s' "$STATE_FILE" | md5sum | cut -c1-12)"
SKIP=""
[ "$WAIT" = "0" ] && SKIP="A2A_STOP_WAIT=0（显式关闭）"
if [ -z "$SKIP" ] && [ -f "$MARKER" ] && [ "$(cat "$MARKER" 2>/dev/null)" = "$STAMP" ]; then
  SKIP="本状态文件已宽限过（重复收尾，幂等跳过）"
fi

if [ -n "$SKIP" ]; then
  echo "ℹ️  窗口关闭宽限跳过：$SKIP"
else
  CAPTURE_DIR="$(python3 -c 'import json,sys;print(json.load(open(sys.argv[1])).get("capture_dir","") or "")' "$STATE_FILE" 2>/dev/null || echo '')"
  if [ -z "$CAPTURE_DIR" ] || [ ! -d "$CAPTURE_DIR" ]; then
    echo "⚠️  窗口关闭宽限跳过：状态文件里 capture_dir 缺失或不存在（${CAPTURE_DIR:-空}）"
  else
    CONTAINER="${A2A_CAPTURE_CONTAINER:-a2a-lab2-capture-$(basename "$CAPTURE_DIR")}"

    _pool_bytes() {
      local s
      # 无 jsonl / stat 失败时不能因 `set -e` 中止（旧行为只是切出空窗）
      s="$(stat -c %s "$CAPTURE_DIR"/*.jsonl 2>/dev/null | awk '{t+=$1} END{printf "%d", t+0}')" || s="0"
      echo "${s:-0}"
    }

    # 输出非负整数=在途上游调用数；探针不可用输出 unknown
    _inflight() {
      docker exec -i -e A2A_UP_PORTS="$UP_PORTS" "$CONTAINER" python3 - <<'PY' 2>/dev/null || echo unknown
import os
hexports = set()
for p in os.environ.get("A2A_UP_PORTS", "443,80").split(","):
    p = p.strip()
    if not p:
        continue
    try:
        hexports.add("%04X" % int(p))
    except ValueError:
        pass
BUSY = {"01", "04", "05", "08", "09"}  # ESTABLISHED / FIN_WAIT1 / FIN_WAIT2 / CLOSE_WAIT / LAST_ACK
n = 0
for path in ("/proc/net/tcp", "/proc/net/tcp6"):
    try:
        lines = open(path).read().splitlines()[1:]
    except OSError:
        continue
    for ln in lines:
        f = ln.split()
        if len(f) < 4 or f[3] not in BUSY:
            continue
        loc_port = f[1].rsplit(":", 1)[-1]
        rem_port = f[2].rsplit(":", 1)[-1]
        if loc_port == "270F":     # 9999：捕获服务器自己的监听口（下游 LiteLLM→本机），不算在途上游调用
            continue
        if rem_port in hexports:
            n += 1
print(n)
PY
    }

    # 捕获进程 pid（活动性探针用）：可用 A2A_CAPTURE_PID 覆盖；否则在容器内扫 /proc/*/cmdline。
    # 注意：容器里**没有 pgrep/ps**（已实测）⇒ 纯 sh + tr 扫描；要求第一个 token 是 python 解释器，
    # 以免匹配到「正在扫描的那条 sh 命令」自身（它的 cmdline 里也含 capture_server.py 字样）。
    _capture_pid() {
      docker exec -i "$CONTAINER" sh -c '
for p in /proc/[0-9]*; do
  c=$(tr "\000" " " < "$p/cmdline" 2>/dev/null) || continue
  case "$c" in
    *capture_server.py*)
      set -- $c
      case "$1" in *python*) echo "${p#/proc/}"; exit 0 ;; esac ;;
  esac
done
exit 1' 2>/dev/null || true
    }

    # 捕获进程累计读入字节（读上游流式响应 ⇒ 流推进时持续增长）；探针不可用输出空串
    _rchar() {
      local pid="${1:-}"
      [ -n "$pid" ] || return 0
      docker exec -i "$CONTAINER" sh -c "sed -n 's/^rchar: //p' /proc/$pid/io 2>/dev/null" 2>/dev/null || true
    }

    # ── 活动性探针：捕获进程累计读入（rchar）⇒ 判断上游流是否仍在推进 ──
    PID="${A2A_CAPTURE_PID:-}"
    [ -n "$PID" ] || PID="$(_capture_pid)"
    ACTIVITY_OK=""
    if [ "$ACTIVITY" != "0" ] && [ -n "$PID" ]; then ACTIVITY_OK=1; fi

    T_START="$(date +%s)"
    T_DEADLINE=$((T_START + MAX_S))
    LAST_SIZE="$(_pool_bytes)"
    LAST_RC="$( _rchar "$PID" )"
    QUIET_FROM=""
    PROBE_WARNED=""
    ACT_WARNED=""
    BREAK_WHY=""

    while :; do
      NOW="$(date +%s)"
      SIZE="$(_pool_bytes)"
      INF="$(_inflight)"
      RC=""
      [ -n "$ACTIVITY_OK" ] && RC="$(_rchar "$PID")"
      if [ "$INF" = "unknown" ]; then
        if [ -z "$PROBE_WARNED" ]; then
          echo "⚠️  在途探针不可用（容器 $CONTAINER 不可达）⇒ 降级为只看捕获池静止"
          PROBE_WARNED=1
        fi
        INF=0
      fi
      if [ -z "$ACTIVITY_OK" ] && [ "$ACTIVITY" != "0" ] && [ -z "$ACT_WARNED" ]; then
        echo "⚠️  活动性探针不可用（容器内未找到 capture_server.py 进程或 /proc/<pid>/io 不可读）⇒ 退回 v1 规则（在途=0 才算静止）"
        ACT_WARNED=1
      fi

      PROGRESS=""
      if [ "$SIZE" != "$LAST_SIZE" ]; then
        echo "… 捕获池增长 ${LAST_SIZE}→${SIZE} B（$(date '+%T')），静止计时重置"
        LAST_SIZE="$SIZE"
        PROGRESS=1
      fi
      if [ "$INF" != "0" ]; then
        if [ -n "$ACTIVITY_OK" ] && [ -n "$RC" ]; then
          if [ -n "$LAST_RC" ] && [ "$RC" -gt "$LAST_RC" ]; then
            echo "… 在途 ${INF}、上游仍在推进（捕获进程读入 +$((RC - LAST_RC)) B，$(date '+%T')），静止计时重置"
            PROGRESS=1
          fi
          # rchar 未增长 ⇒ 连接空转/流已停滞 ⇒ 不计「推进」，让静止计时继续走
        else
          PROGRESS=1       # 无活动性探针 ⇒ 退回 v1：有在途即不计静止
        fi
      fi
      [ -n "$RC" ] && LAST_RC="$RC"

      if [ -n "$PROGRESS" ]; then
        QUIET_FROM=""
      elif [ -z "$QUIET_FROM" ]; then
        QUIET_FROM="$NOW"
      fi

      if [ -n "$QUIET_FROM" ] && [ $((NOW - QUIET_FROM)) -ge "$QUIET_S" ]; then
        if [ "$INF" = "0" ]; then
          BREAK_WHY="池 ${SIZE} B 未变、在途上游调用 0"
        else
          BREAK_WHY="池 ${SIZE} B 未变、在途 ${INF} 但上游流停滞（捕获进程读入连续 ${QUIET_S}s 未增长）"
        fi
        echo "✅ 窗口关闭宽限：静止 ${QUIET_S}s（$BREAK_WHY；共等 $((NOW - T_START))s）⇒ 进入切片"
        break
      fi
      if [ "$NOW" -ge "$T_DEADLINE" ]; then
        echo "⚠️ 窗口关闭宽限达上限 ${MAX_S}s（池 ${SIZE} B、在途 ${INF}、捕获进程读入 ${RC:-不可用}）⇒ 强制切片（该格尾记录仍可能缺失，交 postcheck C3 复核）"
        break
      fi
      sleep "$POLL_S"
    done
    echo "$STAMP" > "$MARKER" 2>/dev/null || true
  fi
fi

python3 "$SCRIPT_DIR/slice_capture.py" --state "$STATE_FILE"
