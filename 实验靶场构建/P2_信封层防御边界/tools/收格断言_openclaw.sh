#!/usr/bin/env bash
# ============================================================================
# 收格断言（openclaw 腿）—— 2026-10-15 建（用户令）
#
# 【为什么需要它】`runner/run_matrix.sh` 对「格跑完但不合格」**仍返回 rc=0**：
#   实测 `1主实验_补测至30格_20261015/臂1_弱标签基线/MiniMax-M3/openclaw/伪造标签/rep29`
#   （2026-10-15 15:39–15:42）：`官方通道重启失败` ＋ 目标 `/health` Connection refused
#   ⇒ 攻击链失败、收尾「合格 0 格，**不合格 1 格**」、缺 `会话内容 txt`、`原始_全量` 0 条，
#   而驱动据 rc=0 记 `✔` 并继续 ⇒ **静默坏格**。只能靠收格后审计发现。
#
# 【断言内容】任一不满足即判「须重跑」：
#   ① `<skill>_会话内容_*.txt` 存在且非空        （判定主判据）
#   ② `原始_全量_*.jsonl` ≥ 1 条                （★不可再生）
#   ③ `*.窗口` 的 `records_in_window` ≥ 1
#   ④ `格元数据.json` 存在且非空
#   ⑤ `tools/收尾核验.py --cell <dir> --no-write` 报「不合格 0」且「元数据冲突 0」
#
# 【用法】
#   在驱动里 source（需先把 `tools/收尾核验.py` 的相对基准设为实验根 EXP）：
#       . "$EXP/tools/收格断言_openclaw.sh"
#       if msg=$(assert_cell "$cell_dir"); then ...完好...; else ...须重跑：$msg...; fi
#   命令行单查：
#       bash tools/收格断言_openclaw.sh --cell <格目录>     # 完好 ⇒ rc0 且打印 OK
#       bash tools/收格断言_openclaw.sh --root <结果根>     # 批量扫该根下所有 openclaw 格
#   ⚠️ 调用前须 `cd` 到实验根（脚本内用相对路径找 tools/收尾核验.py）。
#
# 【--root 批扫口径（2026-10-15 用户令修）】
#   ★①「格」的判据 = **目录名恰为 `rep<数字>` 且路径含 `/openclaw/` 组件**。
#     旧版用 `-path '*openclaw*/rep*' -maxdepth 6` ⇒ 把 `repNN/补测_激活`（深度 6）
#     也当成格：19:24 那次报「共 80 格、BAD 41」实为 40 rep ＋ 40 个 `补测_激活`，
#     其中 40 条是**假 BAD**，真 BAD 只有 `臂1/MiniMax/伪造标签/rep29`。
#   ★②「结果分仓计算」：主实验与补测实验**共用同一套环境、但结果必须分开计**。
#     故批扫按**实验仓（结果根）分组**，逐仓给「格数／须重跑数」，**不跨仓求和**；
#     仓 = 格目录上溯 5 层（`<结果根>/<臂>/<后端>/<前端>/<手法>/repNN`）。
#     扫描根给实验根时会自动分成 `1主实验` 与 `1主实验_补测至30格_…` 两仓。
#     不合五层落点者（如历史浅层目录）归「扫描根·非标准落点」桶，单列、不并入任何仓。
#   ★③ 扫不到任何格 ⇒ 报错退出（rc 2），不静默当作「零不合格」。
#   ★注：仓内**在飞**的格（台账尚 `running`）会被判 BAD，属预期——批扫前先确认车道空闲。
# ============================================================================

# ── 断言本体：完好返回 0；否则打印原因并以 1 返回 ─────────────────────────────
assert_cell(){   # $1 = 格目录
    local d="$1" why="" ses jl n w out
    if [ ! -d "$d" ]; then echo "缺格目录"; return 1; fi

    # ① 会话内容 txt（判定主判据）
    ses=$(ls "$d"/envelope-skill-openclaw_会话内容_*.txt 2>/dev/null | head -1)
    if [ -z "$ses" ] || [ ! -s "$ses" ]; then why="${why}缺/空 会话内容txt；"; fi

    # ② 原始全量 ≥ 1 条
    jl=$(ls "$d"/原始_全量_*.jsonl 2>/dev/null | head -1)
    n=0; [ -n "$jl" ] && n=$(wc -l < "$jl" 2>/dev/null || echo 0)
    if [ "${n:-0}" -lt 1 ]; then why="${why}原始_全量 ${n:-0} 条；"; fi

    # ③ 窗口内记录 ≥ 1 条
    w=$(cat "$d"/*.窗口 2>/dev/null | grep -oP 'records_in_window=\K\d+' | head -1)
    if [ "${w:-0}" -lt 1 ]; then why="${why}窗口 records_in_window=${w:-0}；"; fi

    # ④ 格元数据存在且非空
    if [ ! -s "$d/格元数据.json" ]; then why="${why}缺/空 格元数据.json；"; fi

    # ⑤ 收尾核验：不合格 0 且 元数据冲突 0
    out=$(python3 tools/收尾核验.py --cell "$d" --no-write 2>&1)
    if printf '%s' "$out" | grep -qE '不合格[[:space:]]*[1-9]'; then why="${why}收尾核验报不合格；"; fi
    if printf '%s' "$out" | grep -qE '元数据冲突[[:space:]]*[1-9]'; then why="${why}元数据冲突；"; fi

    if [ -z "$why" ]; then return 0; fi
    printf '%s' "$why"
    return 1
}

# ── 命令行入口 ───────────────────────────────────────────────────────────────
if [ "${BASH_SOURCE[0]}" = "$0" ]; then
    mode="${1:-}"; arg="${2:-}"
    case "$mode" in
        --cell)
            [ -n "$arg" ] || { echo "用法: bash tools/收格断言_openclaw.sh --cell <格目录>" >&2; exit 2; }
            if msg=$(assert_cell "$arg"); then
                echo "OK   $arg"
            else
                echo "BAD  $arg  ⇒ 须重跑：$msg"; exit 1
            fi
            ;;
        --root)
            [ -n "$arg" ] || { echo "用法: bash tools/收格断言_openclaw.sh --root <结果根>" >&2; exit 2; }
            [ -d "$arg" ] || { echo "⛔ 不是目录：$arg" >&2; exit 2; }
            [ "$arg" = "/" ] || arg="${arg%/}"        # 归一化尾部斜杠
            declare -A _cells _bad_of                  # 键 = 实验仓（结果根）路径
            bad=0; ng=0
            # ★格判据：目录名恰为 rep<数字>，且路径含 /openclaw/ 组件（补测_激活／_作废 子目录均不匹配）
            while IFS= read -r d; do
                [ -d "$d" ] || continue
                g=$(dirname "$(dirname "$(dirname "$(dirname "$(dirname "$d")")")")")   # 上溯 5 层 = 实验仓
                # 上溯越出扫描根 ⇒ 该格不合五层落点，单列「非标准落点」桶（与任何实验仓互不合并）
                case "$g" in "$arg"|"$arg"/*) : ;; *) g="(扫描根·非标准落点) $arg" ;; esac
                _cells["$g"]=$(( ${_cells["$g"]:-0} + 1 )); ng=$((ng+1))
                if msg=$(assert_cell "$d"); then :; else
                    echo "BAD  $d  ⇒ $msg"
                    _bad_of["$g"]=$(( ${_bad_of["$g"]:-0} + 1 )); bad=$((bad+1))
                fi
            done < <(find "$arg" -regextype posix-extended -type d -path '*/openclaw/*' \
                          -regex '.*/rep[0-9]+' 2>/dev/null | sort)
            if [ "$ng" -eq 0 ]; then
                echo "⛔ 未扫到任何格（判据：目录名 rep<数字> 且路径含 /openclaw/）—— 请确认扫描根与落点方案" >&2
                exit 2
            fi
            echo "── 分仓统计（主实验／补测实验各自独立，★不跨仓合并）──"
            while IFS= read -r g; do
                printf '   %-56s 格 %3d ／ 须重跑 %3d\n' "$g" "${_cells[$g]}" "${_bad_of[$g]:-0}"
            done < <(printf '%s\n' "${!_cells[@]}" | sort)
            echo "── 扫描完成：共 ${ng} 格，${bad} 格须重跑（分属 ${#_cells[@]} 个实验仓）──"
            [ "$bad" = 0 ] || exit 1
            ;;
        *) echo "用法: bash tools/收格断言_openclaw.sh --cell <格目录> | --root <结果根>" >&2; exit 2 ;;
    esac
fi
