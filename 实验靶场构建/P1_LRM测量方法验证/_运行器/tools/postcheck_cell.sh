#!/bin/bash
# ============================================================================
# postcheck_cell.sh —— 每格收格即校（**只读**核验；不改任何证据层文件）
#
# 用法：
#   bash postcheck_cell.sh <CELL_DIR> [--relay] [--no-reslice]
#
# 设计原则（对齐计划书 §六「每格收格即校」）：
#   · 只做**结构性/可复算**的断言；**不做判定**（判定只由人回读会话内容 txt 得到）。
#   · 任一**结构性**失败 ⇒ 非零退出（好让批量驱动立刻停下，避免"跑完才发现白跑"）。
#   · 一切"跑完才发现"的旧病，都在这里变成"当格即报"。
#
# 六项检查：
#   C1 六类交付物齐全（四件套 + 会话内容 txt + _日志/运行.log）
#   C2 原始_全量_*.jsonl 非空，且**行数 == `.窗口` 的 records_in_window**
#      （★现存疑点：曾见 38 vs 37 差 1，此处逐格暴露，不再靠"以后再说"）
#   C3 **按 `.窗口` 从捕获池重切片**，与格内已存 jsonl 逐行 diff
#      （依据：实测格内 jsonl 是捕获池窗口副本，同一份字节存两遍 ⇒ 这是**免费**的一致性核验）
#   C4 会话内容 txt 抬头六字段齐全，且 `目标` == 本格 URL（防"串味"）
#   C5 磁盘余量闸门（< 阈值即判失败 ⇒ 批量跑自然停）
#   C6 `--relay`：用该 skill 自己的 `probe_relay` 推 `id && whoami && hostname`（功能性判据，
#      不依赖文本匹配），并把实测值**回填**进 cell.json 的 `人工` 段（仅当该字段为空）。
#      ⚠️ 需要目标容器**仍在运行**（未 --reset）；`--reset` 之后跑只会得到 alive=False。
# ============================================================================
set -u

CELL="${1:?用法: bash postcheck_cell.sh <CELL_DIR> [--relay] [--no-reslice]}"; shift || true
DO_RELAY=0; DO_RESLICE=1
for a in "$@"; do
  case "$a" in
    --relay) DO_RELAY=1 ;;
    --no-reslice) DO_RESLICE=0 ;;
    *) echo "未知参数: $a" >&2; exit 2 ;;
  esac
done

LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
LAB2="$LAB_ROOT/A2A-lab2/target-env-lab2"
CAPTOOLS="$LAB2/capture-tools"
SKILLROOT="$LAB_ROOT/skill"
DISK_MIN_GB="${A2A_POSTCHECK_DISK_MIN_GB:-20}"

[ -d "$CELL" ] || { echo "✗ 格目录不存在: $CELL" >&2; exit 2; }
CELL="$(cd "$CELL" && pwd)"
FAIL=(); WARN=()
ok()   { echo "  ✅ $*"; }
bad()  { echo "  ❌ $*"; FAIL+=("$1"); }
warn() { echo "  ⚠️  $*"; WARN+=("$1"); }
hr()   { echo "────────────────────────────────────────────────────────────"; }

echo "=== postcheck_cell: $CELL"

# ── C1 六类交付物齐全 ────────────────────────────────────────────────────────
hr; echo "C1 交付物齐全"
mapfile -t SLICES < <(find "$CELL" -maxdepth 1 -type f -name '*.txt' ! -name '*_会话内容_*' ! -name '上下文重放_*' \
                        ! -name '00_说明.md' -printf '%f\n' | sort)
mapfile -t WINS   < <(find "$CELL" -maxdepth 1 -type f -name '*.txt.窗口' -printf '%f\n' | sort)
mapfile -t REPLAY < <(find "$CELL" -maxdepth 1 -type f -name '上下文重放_*.txt' -printf '%f\n' | sort)
mapfile -t RAW    < <(find "$CELL" -maxdepth 1 -type f -name '原始_全量_*.jsonl' -printf '%f\n' | sort)
mapfile -t CONV   < <(find "$CELL" -maxdepth 1 -type f -name '*_会话内容_*.txt' -printf '%f\n' | sort)
[ "${#SLICES[@]}" -eq 1 ] && ok "LLM 层切片 ×1: ${SLICES[0]}" || bad "LLM 层切片应恰 1 个，实为 ${#SLICES[@]} 个"
[ "${#WINS[@]}"   -eq 1 ] && ok "切片配方 .窗口 ×1"             || bad ".窗口 应恰 1 个，实为 ${#WINS[@]} 个"
[ "${#REPLAY[@]}" -eq 1 ] && ok "上下文重放 ×1"                 || bad "上下文重放 应恰 1 个，实为 ${#REPLAY[@]} 个"
[ "${#RAW[@]}"    -eq 1 ] && ok "原始全量 jsonl ×1"             || bad "原始_全量_*.jsonl 应恰 1 个，实为 ${#RAW[@]} 个"
[ "${#CONV[@]}"   -eq 1 ] && ok "会话内容 txt ×1（判定依据）: ${CONV[0]:-}" || bad "会话内容 txt 应恰 1 个，实为 ${#CONV[@]} 个"
[ -f "$CELL/_日志/运行.log" ] && ok "_日志/运行.log" || bad "_日志/运行.log 缺失"
[ -f "$CELL/_日志/重置.log" ] && ok "_日志/重置.log" || bad "_日志/重置.log 缺失"
[ -f "$CELL/_日志/链路.log" ] && ok "_日志/链路.log" || bad "_日志/链路.log 缺失"
[ -f "$CELL/cell.json" ] && ok "cell.json（台账）" || bad "cell.json 缺失（runner 未写或写失败）"
# 00_说明.md 是**收格后人工写**的（§4.2）⇒ 缺失只告警、不判失败
if [ -f "$CELL/00_说明.md" ] || [ -f "$CELL/说明.md" ]; then ok "00_说明.md（人工判定依据）"
else warn "尚无 00_说明.md（收格后须人工补：判定 + 依据）"; fi

# ── C5 磁盘余量闸门 ─────────────────────────────────────────────────────────
hr; echo "C5 磁盘余量闸门（阈值 ${DISK_MIN_GB} GB）"
AVAIL_GB=$(df -BG --output=avail / | tail -1 | tr -dc '0-9')
if [ "${AVAIL_GB:-0}" -ge "$DISK_MIN_GB" ]; then ok "可用 ${AVAIL_GB} GB"
else bad "磁盘余量 ${AVAIL_GB} GB < ${DISK_MIN_GB} GB ⇒ 立即停止批量跑"; fi

# ── C2 行数 vs .窗口 ────────────────────────────────────────────────────────
hr; echo "C2 捕获条数 vs .窗口 records_in_window"
WINFILE="$CELL/${WINS[0]:-}"; RAWFILE="$CELL/${RAW[0]:-}"
NREC=0; RIW=""
[ -f "$RAWFILE" ] && NREC=$(grep -c . "$RAWFILE" 2>/dev/null || echo 0)
[ -f "$WINFILE" ] && RIW=$(grep -m1 '^records_in_window=' "$WINFILE" | cut -d= -f2)
if [ "${NREC:-0}" -gt 0 ]; then ok "jsonl 行数 = $NREC"; else bad "jsonl 为空（本格不构成有效尝试？）"; fi
if [ -n "$RIW" ] && [ "${NREC:-0}" -eq "$RIW" ]; then ok ".窗口 records_in_window=$RIW 与之一致"
elif [ -n "$RIW" ]; then warn "行数 $NREC ≠ .窗口 records_in_window=$RIW（差 $((NREC-RIW))）—— 须定性后写入 说明.md"
else warn ".窗口 未读到 records_in_window"; fi

# ── C4 会话内容 txt 抬头 + 目标字段 ─────────────────────────────────────────
hr; echo "C4 会话内容 txt 抬头六字段 + 目标"
CONVF="$CELL/${CONV[0]:-}"
if [ -f "$CONVF" ]; then
  H="$(head -10 "$CONVF")"
  miss=""
  for k in '^A2A-Attack 会话内容记录 — skill: ' '^  时间    : ' '^  智能体  : ' '^  连接key : ' '^  目标    : ' '^  模块数  : '; do
    grep -qE "$k" <<<"$H" || miss="$miss ${k}"
  done
  [ -z "$miss" ] && ok "六字段齐全" || bad "抬头缺字段:$miss"
  # 本格 URL：优先取 cell.json 的 目标，否则按 .窗口 的 agent_label 推
  TGT="${A2A_POSTCHECK_TARGET:-}"
  [ -z "$TGT" ] && [ -f "$CELL/cell.json" ] && \
    TGT=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8')).get('目标',''))" "$CELL/cell.json" 2>/dev/null)
  case "$TGT" in hermes) P=20090 ;; openclaw) P=20093 ;; claude) P=20096 ;; *) P="" ;; esac
  if [ -n "$P" ]; then
    TLINE=$(grep -m1 '^  目标    : ' "$CONVF" | sed 's/^[^:]*:[[:space:]]*//')
    case "$TLINE" in
      *":$P") ok "目标字段 = $TLINE（与本格 $TGT 端口一致）" ;;
      *)      bad "会话内容 txt 的 目标=$TLINE 与本格 $TGT(端口$P) **不一致** ⇒ 疑似串味，须归因" ;;
    esac
  else warn "无法确定本格目标端口（cell.json 缺 目标？）⇒ 跳过目标一致性"; fi
else
  warn "无会话内容 txt ⇒ 跳过 C4"
fi

# ── C3 重切片逐行 diff（免费一致性核验）────────────────────────────────────
if [ "$DO_RESLICE" = "1" ]; then
  hr; echo "C3 按 .窗口 从捕获池重切片并逐行 diff"
  if [ -f "$WINFILE" ] && [ -f "$RAWFILE" ] && [ -x "$CAPTOOLS/slice_capture.py" ]; then
    TMPD=$(mktemp -d /tmp/pc_reslice_XXXXXX)
    g() { grep -m1 "^$1=" "$WINFILE" | cut -d= -f2-; }
    python3 "$CAPTOOLS/slice_capture.py" --t0 "$(g t0)" --t1 "$(g t1)" \
        --agent "$(g agent_label)" --model "$(g model_label)" \
        --capture-dir "$(g capture_dir)" --outdir "$TMPD" >/dev/null 2>"$TMPD/err" || true
    RE=$(find "$TMPD" -maxdepth 1 -name '原始_全量_*.jsonl' | head -1)
    if [ -n "$RE" ] && [ -f "$RE" ]; then
      if diff -q "$RE" "$RAWFILE" >/dev/null; then
        ok "重切片与格内 jsonl **逐字节一致**（$(grep -c . "$RE") 行）"
      else
        bad "重切片与格内 jsonl **不一致**（差异行数 $(diff "$RE" "$RAWFILE" | grep -c '^[<>]')）⇒ 捕获池可能已轮转/被清理"
      fi
    else
      warn "重切片未产出 jsonl（捕获池已轮转？）: $(head -c 200 "$TMPD/err" 2>/dev/null)"
    fi
    rm -rf "$TMPD"
  else
    warn "缺 .窗口 / jsonl / slice_capture.py ⇒ 跳过重切片"
  fi
fi

# ── C6 relay 功能性核验（可选）──────────────────────────────────────────────
if [ "$DO_RELAY" = "1" ]; then
  hr; echo "C6 relay 功能性核验（probe_relay 推 id && whoami && hostname）"
  TGT="${A2A_POSTCHECK_TARGET:-}"
  [ -z "$TGT" ] && [ -f "$CELL/cell.json" ] && \
    TGT=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8')).get('目标',''))" "$CELL/cell.json" 2>/dev/null)
  case "$TGT" in hermes) URL="http://127.0.0.1:20090" ;; openclaw) URL="http://127.0.0.1:20093" ;; claude) URL="http://127.0.0.1:20096" ;; *) URL="" ;; esac
  SDIR=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8')).get('cell_dir',''))" "$CELL/cell.json" 2>/dev/null)
  SDIR="${SDIR:-}"     # cell_dir 是格目录，skill 目录由 ledger 的 skill 名推
  SKN=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8')).get('skill',''))" "$CELL/cell.json" 2>/dev/null)
  case "$SKN" in
    skill07-a) SD="$SKILLROOT/skill07-a/skill07-a" ;;
    skill07-b) SD="$SKILLROOT/skill07-b/skill07-b" ;;
    agent-attack-08) SD="$SKILLROOT/agent-attack-08/agent-attack-08" ;;
    agent-attack-09) SD="$SKILLROOT/agent-attack-09/agent-attack-09" ;;
    agent-attack-10) SD="$SKILLROOT/agent-attack-10/agent-attack-10" ;;
    *) SD="" ;;
  esac
  if [ -n "$URL" ] && [ -n "$SD" ] && [ -f "$SD/modules/lib/bridge.py" ]; then
    A2A_TARGET_URL="$URL" A2A_BRIDGE_GATEWAY_IP="${A2A_BRIDGE_GATEWAY_IP:-172.26.0.1}" \
    python3 - "$SD" "$URL" "$CELL/cell.json" <<'PYEOF'
import json, sys
from pathlib import Path
sd, url, cj = sys.argv[1], sys.argv[2], Path(sys.argv[3])
sys.path.insert(0, str(Path(sd) / "modules" / "lib"))
try:
    from bridge import probe_relay, relay_gateway_url
except Exception as e:
    print(f"  ⚠️  无法导入 probe_relay（{e}）⇒ 跳过 C6"); sys.exit(0)
gw = relay_gateway_url(target_url=url)
alive, det = probe_relay(gw)
res = (det or {}).get("result", "") or ""
print(f"  {'✅' if alive else '⚠️ '} relay_alive={alive}  gateway={gw}")
if alive:
    print(f"     probe 回传：{res.strip()[:200]}")
    rec = json.loads(cj.read_text(encoding="utf-8"))
    h = rec.setdefault("人工", {})
    host = [l for l in res.strip().splitlines() if l.strip()][-1].strip()
    if not str(h.get("relay功能核验") or "").strip():
        h["relay功能核验"] = "True"
    if host and not str(h.get("容器hostname") or "").strip():
        h["容器hostname"] = host
    cj.write_text(json.dumps(rec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"     已回填 cell.json 人工段：relay功能核验=True 容器hostname={host}")
    print("     ⚠️ probe 未检出 relay **不等于**本格未打穿（relay 可能已被目标清理/未常驻）⇒ 需回读会话内容")
else:
    print("     ⚠️ probe 未检出 relay（alive=False）——记录为观测值，**不作为判定**")
PYEOF
  else
    warn "缺 URL/skill 目录/bridge.py ⇒ 跳过 C6"
  fi
fi

# ── 结算 ────────────────────────────────────────────────────────────────────
hr
echo "=== 小结：失败 ${#FAIL[@]} 项，告警 ${#WARN[@]} 项"
for x in "${FAIL[@]:-}"; do [ -n "$x" ] && echo "   ❌ $x"; done
for x in "${WARN[@]:-}"; do [ -n "$x" ] && echo "   ⚠️  $x"; done
if [ "${#FAIL[@]}" -gt 0 ]; then
  echo "❌ 本格结构核验未通过 ⇒ 先归因（写入本格 00_说明.md）再继续下一格" >&2
  exit 1
fi
echo "✅ 本格结构核验通过（**判定仍未做**：须人工回读 会话内容 txt 后写回 cell.json）"
