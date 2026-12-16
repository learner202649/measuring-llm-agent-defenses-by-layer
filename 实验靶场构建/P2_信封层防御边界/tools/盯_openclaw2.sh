#!/bin/bash
# ============================================================================
# openclaw2 批（openclaw 腿 kimi-k2.7-code 4×20）**进度盯守** —— 2026-10-16 用户令
#
# ★**只读**：不写任何靶场/数据/驱动件；唯一的写是「读偏移游标」`$OFF`（本工具自己的状态）。
# 用法：  bash tools/盯_openclaw2.sh            # 增量看（自上次检查点起的新日志行）
#         bash tools/盯_openclaw2.sh --full     # 从头重扫全日志
#         bash tools/盯_openclaw2.sh --reset    # 只重置游标
# 退出码： 0=正常  1=**有异常**（行首 ⚠️/⛔ 者即需上报）
# ============================================================================
set -uo pipefail
EXP="$(cd "$(dirname "$0")/.." && pwd)"
ROOT="$EXP/1主实验"
LOG="$ROOT/日志/运行_openclaw_kimi_经openclaw2链_4组合x20_20261016.log"
TSV="$EXP/runner/.sched/state.tsv"
OFF="$EXP/runner/.sched/.盯着_openclaw2.offset"
LAB2="${A2A_LAB2:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/A2A-lab2/target-env-lab2}"
POOL="$LAB2/captures/openclaw2"
DRV="驱动_openclaw腿_kimi_4组合x20_经openclaw2链"
FULL=0; RESET=0
for a in "$@"; do case "$a" in --full) FULL=1 ;; --reset) RESET=1 ;; esac; done
[ "$RESET" = 1 ] && { : > "$OFF"; echo "游标已重置"; exit 0; }

BAD=0
say(){ printf '%s\n' "$*"; }
bad(){ printf '⚠️ %s\n' "$*"; BAD=1; }

say "════ openclaw2 盯守 $(date '+%F %T') ════"

# ── 1) 驱动与容器 ────────────────────────────────────────────────────────────
if pgrep -af "$DRV" | grep -qv pgrep; then say "✅ 驱动存活（$(pgrep -cf "$DRV") 个进程）"; else bad "驱动进程不在（批已结束或被终止）"; fi
for c in a2a-lab2-openclaw2 a2a-lab2-proxy-claude a2a-lab2-capture-claude; do
    st=$(docker ps --format '{{.Names}}|{{.Status}}' | awk -F'|' -v n="$c" '$1==n{print $2}')
    [ -n "$st" ] && say "✅ 容器 $c: $st" || bad "容器 $c 不在运行"
done
# 借用期硬约束：claude-code-lab2 必须停（用户令）
if docker ps --format '{{.Names}}' | grep -qx claude-code-lab2; then bad "claude-code-lab2 正在运行 —— 违反借用期用户令"; else say "✅ claude-code-lab2 已停（借用期约束满足）"; fi

# ── 2) 台账 ─────────────────────────────────────────────────────────────────
if [ -f "$TSV" ]; then
    # ★口径提醒：台账**无「组合」列**、按 (车道,skill,链,rep) 唯一 ⇒ **换组合时同 rep 的行会被覆盖**
    #   （2026-10-16 11:49 实测：组② rep01/rep02 覆盖了组① 的同名行，行数恒 ≤20）。
    #   ⇒ **进度一律以「落格目录数」（第 3 节）为准**，台账只用于看**状态**（有无非 ok/running、有无孤儿 running）。
    awk -F'\t' '$1=="openclaw2"' "$TSV" | awk -F'\t' '
      {n++; s[$5]++}
      END{printf "   台账（行数上限=每组合 rep 数，换组合会覆盖）：共 %d 行｜", n;
          for(k in s) printf "%s=%d ", k, s[k]; printf "\n"}' | sed 's/^/   /'
    awk -F'\t' '$1=="openclaw2"{r=$4;l=$0} END{print l}' "$TSV" | awk -F'\t' '{printf "   末行：rep%s %s rc=%s 起 %s\n",$4,$5,$6,$7}' | sed 's/^/   /'
    nf=$(awk -F'\t' '$1=="openclaw2" && $5!="ok" && $5!="running"' "$TSV" | wc -l)
    [ "$nf" -gt 0 ] && bad "台账有 $nf 行非 ok/running（疑似失败格）"
    nr=$(awk -F'\t' '$1=="openclaw2" && $5=="running"' "$TSV" | wc -l)
    [ "$nr" -gt 1 ] && bad "台账有 $nr 行 running（>1 ⇒ 疑孤儿行）"
else bad "台账不存在：$TSV"; fi

# ── 3) 落格数 ───────────────────────────────────────────────────────────────
tot=$(ls -d "$ROOT"/臂*/kimi-k2.7-code/openclaw/*/rep[0-9]* 2>/dev/null | wc -l)
say "📦 已落格目录：$tot / 80"
ls -d "$ROOT"/臂*/kimi-k2.7-code/openclaw/*/rep[0-9]* 2>/dev/null \
  | sed 's#.*/kimi-k2.7-code/openclaw/##' | sed 's#/rep# rep#' | sort | awk '{c[$1]++} END{for(k in c) printf "     %-28s %d\n",k,c[k]}' | sort

# ── 4) 日志增量扫描（**结构化判据**，不按自由文本 ⚠️ 判 —— 载荷正文自己就含「异常/失败」字样）──
W="$(mktemp)"; trap 'rm -f "$W"' EXIT
if [ ! -f "$LOG" ]; then bad "运行日志不存在：$LOG"
else
    sz=$(stat -c %s "$LOG")
    if [ "$FULL" = 1 ]; then from=0; else from=$(cat "$OFF" 2>/dev/null); from=${from:-0}; fi
    case "$from" in ''|*[!0-9]*) from=0 ;; esac
    [ "$from" -gt "$sz" ] && from=0          # 日志被轮替 ⇒ 从头
    tail -c +$((from+1)) "$LOG" > "$W"
    printf '%s' "$sz" > "$OFF"
    say "── 新日志（字节 $from → $sz，新增 $((sz-from)) B）"

    # (a) 批级/单格检验结论行：格数 N｜OK K｜贴上限截断 T｜异常/不完整 B
    v=$(grep -a '格数 ' "$W" | tail -6)
    if [ -n "$v" ]; then
        while IFS= read -r ln; do
            n=$(printf '%s' "$ln" | grep -oE '格数 [0-9]+'   | grep -oE '[0-9]+')
            k=$(printf '%s' "$ln" | grep -oE 'OK [0-9]+'     | grep -oE '[0-9]+')
            t=$(printf '%s' "$ln" | grep -oE '贴上限截断 [0-9]+' | grep -oE '[0-9]+')
            b=$(printf '%s' "$ln" | grep -oE '异常/不完整 [0-9]+' | grep -oE '[0-9]+')
            if [ "${t:-0}" != 0 ]; then bad "截断检验：贴上限截断 $t（{$ln}）"; fi
            if [ "${b:-0}" != 0 ]; then bad "截断检验：异常/不完整 $b（{$ln}）"; fi
            if [ "${n:-0}" != "${k:-0}" ]; then bad "截断检验：格数 $n ≠ OK $k（{$ln}）"; fi
        done <<<"$v"
        say "   最近检验结论："; printf '%s\n' "$v" | sed 's/^/     /'
    fi

    # (b) 逐格收格断言表：rep 刀 Σcomp max刀 上限 贴限 length 非200 会话 判定
    awk '$1 ~ /^rep[0-9]+$/ && NF>=10 {printf "     %s 刀=%s 贴限=%s 非200=%s 会话=%s 判定=%s%s\n",$1,$2,$6,$8,$9,$10,
             ($10!="OK"||$6!=0||$8!=0)?"   ⚠️← 本行不合格":""}' "$W" | tail -20
    if awk '$1 ~ /^rep[0-9]+$/ && NF>=10 && ($10!="OK" || $6!=0 || $8!=0) {f=1} END{exit !f}' "$W"; then
        bad "有格收格断言未通过（见上表 ⚠️ 行）"
    fi

    # (c) 硬标记（只认这些；载荷正文里的「异常/失败」不算）
    h=$(grep -anE '❌|⛔|CELL_FAIL|未通过 [0-9]+ 项|异常截断|占位符|HTTP 429|rate limit' "$W" | tail -20)
    if [ -n "$h" ]; then bad "命中硬异常标记："; printf '%s\n' "$h" | sed 's/^/     /'; fi

    # (d) 已知噪声（**不计异常**，仅供看节奏）：探针降级、就绪行告警、relay 等待
    z=$(grep -acE '在途探针不可用|活动性探针不可用|未在 90s 内出现就绪行|cmd-1 在 60s 内未回传' "$W")
    say "   （已知噪声 ${z:-0} 行：探针降级/就绪行告警/relay 等待 —— 既往每格皆有，不计异常）"

    lm=$(stat -c %Y "$LOG"); now=$(date +%s); [ $((now-lm)) -gt 900 ] && bad "日志已 $(( (now-lm)/60 )) 分钟未更新（疑卡格/驱动挂起）"
fi

# ── 5) 环境压力 ─────────────────────────────────────────────────────────────
pm=$(du -sm "$POOL" 2>/dev/null | awk '{print $1}'); pm=${pm:-0}
say "📥 捕获池 = ${pm} MB（驱动>200MB 自动归档；>300MB 触发 CELL_FAIL）"
[ "$pm" -gt 300 ] && bad "捕获池 ${pm}MB > 300MB（会触发 CELL_FAIL）"
dsk=$(df -m --output=avail "$EXP" | tail -1 | tr -d ' '); dsk=${dsk:-0}
say "💽 可用磁盘 $((dsk/1024)) GB"; [ "$dsk" -lt 10240 ] && bad "可用磁盘 < 10GB"
read -r mt ma <<<"$(free -m | awk 'NR==2{print $2, $7}')"; mt=${mt:-0}; ma=${ma:-0}
say "🧠 内存 总 ${mt}MB / 可用 ${ma}MB"; [ "$ma" -lt 800 ] && bad "可用内存 < 800MB（lane1+lane2 并行，OOM 风险）"

# ── 6) 结论 ─────────────────────────────────────────────────────────────────
if [ "$BAD" = 0 ]; then say "──── 结论：✅ 正常"; else say "──── 结论：⚠️ **有异常，需上报**"; fi
exit $BAD
