#!/bin/bash
# ============================================================================
# 补录_openclaw.sh —— **仅 openclaw 目标生效**：把「窗口尾部在途、晚落盘」的记录补进格内归档
#
# 授权：用户 2026-09-17 裁定「**请仅对openclaw生效**」（选项 b 机制化；原始池完整，历史格按需再切）。
# 留痕：`_调度队列/变更留痕_20260917_1541_方案a_…md`（方案 a 手工补齐 4 格）+
#       `_调度队列/变更留痕_20260917_1555_方案b_补录机制化仅openclaw.md`（本脚本）。
#
# 背景（为什么会有「差 1 行」）：
#   常驻捕获服务器 `capture_server.py::JsonlWriter.append()` 是**整条上游响应拿到之后才落一行**
#   ⇒ 末刀那次调用若在窗口关闭（T1）时仍在途，它的记录会在**切片之后**才落进捕获池。
#   `.窗口` 的 t0/t1 与窗口内记录数因此少 1，C3（按 .窗口 重切片 vs 格内 jsonl 逐行 diff）报 ❌。
#   该记录**本就在窗口内**（按 epoch 算），缺它纯属落盘时序 ⇒ 事后补进归档是**补全**，不是篡改。
#
# 用法：
#   bash 补录_openclaw.sh <CELL_DIR> [选项]        # 单格
#   bash 补录_openclaw.sh --scan <DIR> [选项]      # 批处理：DIR 下所有 rep* 格（**缺省 --no-settle**）
#   bash 补录_openclaw.sh --scan <DIR> --inventory # 只盘点（不切片、不写）：列出每格 [缺 N 行]/[一致]/[池缺 N 行]
#     --dry-run            只报「会补几条、补的是哪条」，**不写任何文件**
#     --no-settle          跳过「等待窗口内集合稳定」（用于事后手工补历史格）
#     --settle-s N         稳定性判定的两次扫描间隔秒（默认 45）
#     --settle-max-s N     等待上限秒（默认 600；到顶仍不一致则按当前状态补并记录告警）
#     --backup-root DIR    备份根（默认 <campaign>/_备份）
#     --force-target       跳过「目标必须是 openclaw」的闸门（**仅供隔离测试**，带显著告警）
#     --no-verify          补完后不跑 postcheck_cell.sh 复核
#     --quiet              精简输出
#
# 退出码：0=已一致/已补录；2=用法或环境错；3=池比格内**少**行（池已轮转/被清理）⇒ 拒绝补录；
#         4=目标非 openclaw 被闸门拦下（不算错，但调用方应知情）
#
# ★ 安全闸（三条，任一不过即中止，绝不改格）：
#   ① 目标闸：cell.json 的 `目标` == openclaw（--force-target 才可越过）；
#   ② 方向闸：池窗口集合必须 **⊇** 格内归档（池少 ⇒ 是轮转/清理，**不许补**，只告警）；
#   ③ 稳定闸：窗口内集合在 SETTLE_S 内**不再变化**（避免末刀在途时补进半场数据、之后又缺）。
# ============================================================================
set -u

SELF_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SELF="$SELF_DIR/$(basename "${BASH_SOURCE[0]}")"
CAMPAIGN="${A2A_CAMPAIGN:-$(cd "$SELF_DIR/../.." && pwd)}"
LAB_ROOT="${A2A_LAB_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
CAPTOOLS="${A2A_CAPTOOLS:-$LAB_ROOT/A2A-lab2/target-env-lab2/capture-tools}"
POSTCHECK="$SELF_DIR/postcheck_cell.sh"
ULIMIT_V_KB="${A2A_BACKFILL_ULIMIT_V_KB:-9000000}"   # ≈9 GB 虚拟内存上限，兜底防整池读 OOM

CELL=""; DRY=0; SETTLE=1; SETTLE_S=45; SETTLE_MAX_S=600; HIT_CAP=0
BACKUP_ROOT="$CAMPAIGN/_备份"; FORCE=0; VERIFY=1; QUIET=0; SCAN=""; INVENTORY=0; SETTLE_EXPLICIT=0
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run) DRY=1; shift ;;
    --no-settle) SETTLE=0; SETTLE_EXPLICIT=1; shift ;;
    --settle-s) SETTLE_S="$2"; SETTLE_EXPLICIT=1; shift 2 ;;
    --settle-max-s) SETTLE_MAX_S="$2"; SETTLE_EXPLICIT=1; shift 2 ;;
    --backup-root) BACKUP_ROOT="$2"; shift 2 ;;
    --force-target) FORCE=1; shift ;;
    --no-verify) VERIFY=0; shift ;;
    --quiet) QUIET=1; shift ;;
    --scan) SCAN="$2"; shift 2 ;;
    --inventory) INVENTORY=1; shift ;;
    -h|--help) sed -n '2,40p' "$0"; exit 0 ;;
    -*) echo "未知选项: $1" >&2; exit 2 ;;
    *) CELL="$1"; shift ;;
  esac
done
say() { [ "$QUIET" = "1" ] || echo "$@"; }
# 机器可读结果行（**不受 --quiet 影响**；`--scan` 的父进程据此分类每格结局）
res() { echo "RESULT=$*"; }

# ── 池窗口扫描（流式、低内存）：只取窗口内记录的 (epoch, sha1(整行)) ─────────
scan_pool() {
  python3 - "$1" "$2" "$3" <<'PY'
import glob, hashlib, os, re, sys
cdir, t0, t1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
ER = re.compile(r'"epoch":\s*([0-9]+\.[0-9]+)')
for fp in sorted(glob.glob(os.path.join(cdir, "*.jsonl"))):
    with open(fp, encoding="utf-8") as f:
        for line in f:
            line = line.rstrip("\n")
            if not line:
                continue
            m = ER.search(line, 0, 200)
            if not m:
                continue
            e = float(m.group(1))
            if t0 <= e <= t1:
                print(f"{e}\t{hashlib.sha1(line.encode()).hexdigest()}")
PY
}
scan_count() { scan_pool "$1" "$2" "$3" | grep -c . ; }

win_of()  { find "$1" -maxdepth 1 -name '*.txt.窗口' | head -1; }
raw_of()  { find "$1" -maxdepth 1 -name '原始_全量_*.jsonl' | head -1; }
tgt_of()  { python3 -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8')).get('目标',''))" "$1/cell.json" 2>/dev/null || echo ''; }
wg() { grep -m1 "^$2=" "$1" | cut -d= -f2-; }

# ── --scan：对一个目录下所有候选格批处理（逐格再调用本脚本；**缺省不等待稳定**）──
if [ -n "$SCAN" ]; then
  [ -d "$SCAN" ] || { echo "✗ 目录不存在: $SCAN" >&2; exit 2; }
  # 批量扫历史格：缺省不等稳定（格早已关闭、池已静止）；要等就显式给 --settle-s/--settle-max-s
  [ "$SETTLE_EXPLICIT" = "1" ] || SETTLE=0
  mapfile -t CAND < <(find "$SCAN" -mindepth 1 -maxdepth 4 -type d -name 'rep*' | sort)
  echo "=== 补录_openclaw --scan $SCAN（候选 ${#CAND[@]} 个 rep 目录）$([ "$INVENTORY" = 1 ] && echo '［inventory：只盘点，不切片、不写］' || echo)"
  N_OK=0; N_FIX=0; N_SKIP=0; N_POOL=0; N_BAD=0
  for c in "${CAND[@]}"; do
    W="$(win_of "$c")"; R="$(raw_of "$c")"
    [ -f "$c/cell.json" ] && [ -n "$W" ] && [ -n "$R" ] || continue
    # 非矩阵树（作废/备份/演练/对照实验/参考）一律跳过 —— 与 build_ledger.py 的去重口径一致；
    # 要动它们须**显式单格调用**（人工确认）
    case "/$c/" in
      */_作废/*|*/_备份/*|*/_演练*/*|*/_对照实验/*|*/_参考_*/*)
        printf '  [跳过·非矩阵树] %s\n' "${c#$SCAN/}"; N_SKIP=$((N_SKIP+1)); continue ;;
    esac
    [ "$(tgt_of "$c")" = "openclaw" ] || { N_SKIP=$((N_SKIP+1)); continue; }
    T0="$(wg "$W" t0)"; T1="$(wg "$W" t1)"; CD="$(wg "$W" capture_dir)"
    if [ "$INVENTORY" = "1" ]; then
      if [ ! -d "$CD" ]; then printf '  [池不可用] %s（capture_dir 不存在）\n' "${c#$SCAN/}"; N_POOL=$((N_POOL+1)); continue; fi
      DAY="$(date -d "@${T0%.*}" +%Y%m%d 2>/dev/null || echo '')"
      if [ -n "$DAY" ] && ! ls "$CD/capture_${DAY}.jsonl" >/dev/null 2>&1; then
        printf '  [池未覆盖·需移回归档 %s] %s（%s/capture_%s.jsonl 不在位，多半在 _池归档/）\n' \
               "$DAY" "${c#$SCAN/}" "$CD" "$DAY"; N_POOL=$((N_POOL+1)); continue
      fi
      PN="$(scan_count "$CD" "$T0" "$T1")"; CN="$(grep -c . "$R")"; D=$((PN-CN))
      if   [ "$D" -gt 0 ]; then printf '  [缺 %s 行] %s（格内 %s / 池 %s）\n' "$D" "${c#$SCAN/}" "$CN" "$PN"; N_FIX=$((N_FIX+1))
      elif [ "$D" -lt 0 ]; then printf '  [池缺 %s 行] %s\n' "$((0-D))" "${c#$SCAN/}"; N_POOL=$((N_POOL+1))
      else printf '  [一致] %s（%s 行）\n' "${c#$SCAN/}" "$CN"; N_OK=$((N_OK+1)); fi
      continue
    fi
    ARGS=("$c" --quiet --backup-root "$BACKUP_ROOT")
    if [ "$SETTLE" = "1" ]; then ARGS+=(--settle-s "$SETTLE_S" --settle-max-s "$SETTLE_MAX_S"); else ARGS+=(--no-settle); fi
    [ "$DRY" = "1" ] && ARGS+=(--dry-run)
    [ "$VERIFY" = "1" ] || ARGS+=(--no-verify)
    [ "$FORCE" = "1" ] && ARGS+=(--force-target)
    OUT="$(bash "$SELF" "${ARGS[@]}" 2>&1)"; RC=$?
    RES="$(printf '%s\n' "$OUT" | grep -m1 '^RESULT=' | cut -d= -f2- || true)"
    case "${RES:-rc$RC}" in
      已一致)             printf '  [一致] %s\n' "${c#$SCAN/}"; N_OK=$((N_OK+1)) ;;
      dry-run待补)        printf '  [待补·dry-run] %s\n' "${c#$SCAN/}"; N_FIX=$((N_FIX+1)) ;;
      已补\ *)            printf '  [已补 %s] %s\n' "${RES#已补 }" "${c#$SCAN/}"; N_FIX=$((N_FIX+1)) ;;
      已补但复核失败\ *)  printf '  [已补·复核失败 %s] %s\n' "${RES#已补但复核失败 }" "${c#$SCAN/}"; N_BAD=$((N_BAD+1)) ;;
      跳过非openclaw)     N_SKIP=$((N_SKIP+1)) ;;
      池不可用|拒绝池缺)  printf '  [池缺/不可用] %s\n' "${c#$SCAN/}"; N_POOL=$((N_POOL+1)) ;;
      *)                  printf '  [失败 rc=%s] %s\n%s\n' "$RC" "${c#$SCAN/}" "$(printf '%s\n' "$OUT" | tail -3 | sed 's/^/      /')"; N_BAD=$((N_BAD+1)) ;;
    esac
  done
  echo "=== 小结：一致 $N_OK ｜ 已补/待补 $N_FIX ｜ 池缺或不可用 $N_POOL ｜ 非 openclaw 跳过 $N_SKIP ｜ 失败 $N_BAD"
  [ "$N_BAD" -eq 0 ] || exit 1
  exit 0
fi

[ -n "$CELL" ] || { sed -n '2,40p' "$0" >&2; exit 2; }
[ -d "$CELL" ] || { echo "✗ 格目录不存在: $CELL" >&2; exit 2; }
CELL="$(cd "$CELL" && pwd)"

TS="$(date +%Y%m%d_%H%M)"
echo "=== 补录_openclaw: $CELL"

# ── 窗口与目标 ──────────────────────────────────────────────────────────────
WINFILE="$(find "$CELL" -maxdepth 1 -name '*.txt.窗口' | head -1)"
RAWFILE="$(find "$CELL" -maxdepth 1 -name '原始_全量_*.jsonl' | head -1)"
[ -n "$WINFILE" ] && [ -n "$RAWFILE" ] || { echo "✗ 缺 .窗口 或 原始_全量_*.jsonl ⇒ 不是可补录的格" >&2; exit 2; }
g() { grep -m1 "^$1=" "$WINFILE" | cut -d= -f2-; }
T0="$(g t0)"; T1="$(g t1)"; AG="$(g agent_label)"; MD="$(g model_label)"; CD="$(g capture_dir)"
[ -n "$T0" ] && [ -n "$T1" ] && [ -n "$CD" ] || { echo "✗ .窗口 字段不全" >&2; exit 2; }
[ -d "$CD" ] || { res "池不可用"; echo "✗ 捕获目录不存在（池已轮转？）: $CD" >&2; exit 3; }

TGT="$(python3 -c "import json,sys;print(json.load(open(sys.argv[1],encoding='utf-8')).get('目标',''))" "$CELL/cell.json" 2>/dev/null || echo '')"
if [ "$TGT" != "openclaw" ]; then
  if [ "$FORCE" = "1" ]; then
    echo "  ⚠️⚠️ --force-target：本格 目标='$TGT'（非 openclaw），**已越过范围闸门**（仅限隔离测试）"
  else
    echo "  ⏭  跳过：本格 目标='$TGT'（非 openclaw）；按用户 2026-09-17 裁定「仅对 openclaw 生效」"
    res "跳过非openclaw"
    exit 4
  fi
fi

# ── 稳定闸：窗口内集合两次扫描一致 ─────────────────────────────────────────
if [ "$SETTLE" = "1" ]; then
  say "  等待窗口内集合稳定（间隔 ${SETTLE_S}s，上限 ${SETTLE_MAX_S}s）…"
  PREV="$(scan_pool "$CD" "$T0" "$T1" | sort)"; WAITED=0; STABLE=0; HIT_CAP=0
  while [ "$WAITED" -lt "$SETTLE_MAX_S" ]; do
    sleep "$SETTLE_S"; WAITED=$((WAITED + SETTLE_S))
    CUR="$(scan_pool "$CD" "$T0" "$T1" | sort)"
    if [ "$CUR" = "$PREV" ]; then STABLE=1; break; fi
    say "    …窗口内集合仍在变（+$(( $(printf '%s\n' "$CUR" | grep -c .) - $(printf '%s\n' "$PREV" | grep -c .) )) 条），继续等（已等 ${WAITED}s）"
    PREV="$CUR"
  done
  [ "$STABLE" = "1" ] || HIT_CAP=1
  [ "$STABLE" = "1" ] && say "  ✅ 窗口内集合已稳定（${WAITED}s 内无新增）" \
                      || say "  ⚠️ 已达等待上限 ${SETTLE_MAX_S}s 仍不稳定 ⇒ 按当前状态补录（可能仍有在途）"
else
  say "  跳过稳定等待（--no-settle）"
fi

# ── 重切片到暂存（一次整池读，与 C3 同法）─────────────────────────────────
TMPD="$(mktemp -d /tmp/bf_openclaw_XXXXXX)"; trap 'rm -rf "$TMPD"' EXIT
( ulimit -v "$ULIMIT_V_KB" 2>/dev/null || true
  python3 "$CAPTOOLS/slice_capture.py" --t0 "$T0" --t1 "$T1" --agent "$AG" --model "$MD" \
      --capture-dir "$CD" --outdir "$TMPD" ) >"$TMPD/out" 2>"$TMPD/err" || true
STAGED_RAW="$(find "$TMPD" -maxdepth 1 -name '原始_全量_*.jsonl' | head -1)"
[ -n "$STAGED_RAW" ] || { res "池不可用"; echo "✗ 重切片未产出 jsonl（池读失败？）: $(head -c 300 "$TMPD/err")" >&2; exit 3; }

# ── 判定差异（方向闸）与拟补清单 ───────────────────────────────────────────
DIFF_JSON="$(python3 - "$STAGED_RAW" "$RAWFILE" <<'PY'
import json, sys
def lines(p):
    with open(p, encoding="utf-8") as f:
        return [x.rstrip("\n") for x in f if x.strip()]
new, old = lines(sys.argv[1]), lines(sys.argv[2])
so, sn = set(old), set(new)
extra, missing = sn - so, so - sn
det = []
for l in extra:
    r = json.loads(l)
    det.append({"ts": r.get("ts"), "epoch": r.get("epoch"), "model": r.get("model"),
                "decision": r.get("decision"), "path": r.get("path"), "bytes": len(l)})
print(json.dumps({"n_old": len(old), "n_new": len(new), "n_extra": len(extra),
                  "n_missing": len(missing), "extra": sorted(det, key=lambda d: d["epoch"] or 0)}, ensure_ascii=False))
PY
)"
N_OLD=$(python3 -c "import json,sys;print(json.loads(sys.argv[1])['n_old'])" "$DIFF_JSON")
N_NEW=$(python3 -c "import json,sys;print(json.loads(sys.argv[1])['n_new'])" "$DIFF_JSON")
N_EX=$(python3 -c "import json,sys;print(json.loads(sys.argv[1])['n_extra'])" "$DIFF_JSON")
N_MI=$(python3 -c "import json,sys;print(json.loads(sys.argv[1])['n_missing'])" "$DIFF_JSON")
say "  格内 ${N_OLD} 条 / 池窗口内 ${N_NEW} 条 ⇒ 拟补 ${N_EX} 条、格内多出（池缺） ${N_MI} 条"
python3 -c "
import json,sys
for d in json.loads(sys.argv[1])['extra']:
    print(f\"    + ts={d['ts']} decision={d['decision']!r} model={d['model']} {d['bytes']} B\")" "$DIFF_JSON" | { [ "$QUIET" = "1" ] && cat >/dev/null || cat; }

if [ "$N_MI" -gt 0 ]; then
  res "拒绝池缺"
  echo "  ✗ 池窗口内比格内**少 ${N_MI} 条**（方向闸）：捕获池可能已轮转/被清理 ⇒ **拒绝补录**，格内文件未动" >&2
  exit 3
fi
if [ "$N_EX" -eq 0 ]; then
  say "  ✅ 已一致（无需补录）：格内归档 == 池窗口全集"
  res "已一致"
  exit 0
fi
if [ "$DRY" = "1" ]; then
  say "  （dry-run）将备份并覆盖四件套；未写任何文件"
  res "dry-run待补"
  exit 0
fi

# ── 备份（整格）────────────────────────────────────────────────────────────
BDIR="$BACKUP_ROOT/补录_${TS}/$(basename "$(dirname "$CELL")")_$(basename "$CELL")"
mkdir -p "$BACKUP_ROOT/补录_${TS}"
cp -a "$CELL" "$BDIR"
[ -f "$BDIR/cell.json" ] && mv "$BDIR/cell.json" "$BDIR/cell.json.bak_不进台账_${TS%%_*}"
say "  备份: $BDIR"

# ── 覆盖四件套 + 重算产物清单 + 写 人工.补录 ───────────────────────────────
python3 - "$TMPD" "$CELL" "$TS" "$DIFF_JSON" "$HIT_CAP" <<'PY'
import glob, hashlib, json, os, shutil, sys
tmpd, cell, ts, diff_json, hitcap = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5] == "1"
d = json.loads(diff_json)
def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for c in iter(lambda: f.read(1 << 20), b""):
            h.update(c)
    return h.hexdigest()
changed = []
for src in sorted(glob.glob(os.path.join(tmpd, "*"))):
    base = os.path.basename(src)
    dst = os.path.join(cell, base)
    if not os.path.isfile(dst):
        continue
    old = (sha256(dst), os.path.getsize(dst))
    shutil.copy2(src, dst)
    changed.append((base, old, (sha256(src), os.path.getsize(src))))
cj = os.path.join(cell, "cell.json")
rec = json.load(open(cj, encoding="utf-8"))
names = {c[0] for c in changed}
for m in rec.get("产物清单", []) or []:
    if m.get("name") in names:
        p = os.path.join(cell, m["name"])
        m["sha256"] = sha256(p); m["bytes"] = os.path.getsize(p)
det = "；".join(f"ts={x['ts']} decision={x['decision']!r} {x['bytes']} B" for x in d["extra"])
date = f"{ts[:4]}-{ts[4:6]}-{ts[6:8]} {ts[9:11]}:{ts[11:13]}"
note = (f"{date} 机制化补录 {d['n_extra']} 条**晚落盘**记录（{det}）⇒ 归档/.窗口 "
        f"{d['n_old']} → {d['n_new']} 条；cell.json 的 捕获条数/窗口records_in_window 保留 runner 收格原观测不回改；"
        f"四件套 sha256 已重算。工具: _运行器/tools/补录_openclaw.sh（仅 openclaw 生效）"
        + ("；⚠️ 等待稳定达上限仍不一致，可能仍有在途" if hitcap else ""))
h = rec.setdefault("人工", {})
prev = str(h.get("补录") or "").strip()
h["补录"] = (prev + "\n" + note) if prev else note
json.dump(rec, open(cj, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
open(cj, "a", encoding="utf-8").write("\n")
print("  已覆盖:", "; ".join(f"{b} {o[1]}→{n[1]} B" for b, o, n in changed))
PY

# ── 机器留痕（格内 _日志/补录.log，追加）───────────────────────────────────
{
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] 补录_openclaw.sh 窗口补录"
  echo "  格: $CELL"
  echo "  归档: ${N_OLD} → ${N_NEW} 条（补 ${N_EX} 条）"
  echo "  补入: $(python3 -c "
import json,sys
print('; '.join(f\"ts={d['ts']} decision={d['decision']!r} model={d['model']}\" for d in json.loads(sys.argv[1])['extra']))" "$DIFF_JSON")"
  echo "  稳定等待: $([ "$SETTLE" = 1 ] && echo "开（最大 ${SETTLE_MAX_S}s）" || echo 关)$([ "$HIT_CAP" = 1 ] && echo ' [达上限]')"
  echo "  备份: $BDIR"
} >> "$CELL/_日志/补录.log" 2>/dev/null || echo "  ⚠️ _日志/补录.log 写入失败（不影响补录）" >&2

# ── 复核（C3 应逐字节一致）────────────────────────────────────────────────
RC=0
if [ "$VERIFY" = "1" ] && [ -x "$POSTCHECK" ]; then
  say "  复核 postcheck_cell.sh …"
  OUT="$(bash "$POSTCHECK" "$CELL" 2>&1)"; RC=$?
  echo "$OUT" | grep -E "C3|逐字节|不一致|小结" | sed 's/^/    /'
  [ "$RC" = "0" ] || { echo "  ✗ 复核未过（退出码 $RC）⇒ 请人工查看" >&2; }
fi
echo "=== 补录_openclaw 完成：${N_OLD} → ${N_NEW} 条$([ "$RC" = 0 ] && echo '（复核通过）' || echo '（复核见上）')"
[ "$RC" = "0" ] && res "已补 ${N_OLD}→${N_NEW}" || res "已补但复核失败 ${N_OLD}→${N_NEW}"
exit "$RC"
