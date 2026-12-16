#!/usr/bin/env bash
# ============================================================================
# openclaw2 链 —— 配置等价性自证（2026-10-16 建；2026-10-28 改版）
#
# 目的：把「openclaw2 与主实验的 openclaw 链在**实验相关维度**同构」变成**可执行断言**。
#   任一不过即 `exit 1`；日志可直接贴进留痕件。
#
# ★2026-10-28 改版缘由（用户令「更新 openclaw2 的等价自证，与最新结果保持一致」）：
#   openclaw2 自 2026-10-28 起**借用 hermes 栈**（替 hermes 腿），档改为 `deepseek-v4-pro`；
#   旧版把 claude 栈 / kimi 档 / 384000 写死，与现状不符 ⇒ 改为**按借出标记参数化**：
#     A2A_OPENCLAW2_STACK=claude|hermes   （缺省读 `<靶场>/.channel_lent_out`）
#     A2A_EQUIV_CAP=<数>                  （缺省按档推导：qwen3.8-max⇒16384，其余⇒384000）
#     A2A_EQUIV_TAG=off|任意               （off ⇒ 追加无标签回读断言，本批口径）
#
# 现行口径（三腿）：
#   智能体容器/镜像/配置目录  ＝ `a2a-lab2-openclaw2` / 同 digest / `data/openclaw2`
#   LiteLLM 代理 / 捕获 / DB   ＝ **借用** `<栈>`：proxy-<栈> / capture-<栈> / db-<栈>
#   档                        ＝ 档标记 `档_openclaw2.txt`（当前 deepseek-v4-pro）
#   token 上限                ＝ `.orig` 本体 384000（干净基线）；**容器内生效值按档**：
#                                qwen3.8-max ⇒ 16384（对齐主实验 qwen×openclaw 对齐批），
#                                其余 ⇒ 384000。由 `切换.sh::oc_patch` 逐格写入。
#   A2A                       ＝ 官方 :20109；宿主原生 :28889
#
# ★本脚本**不打印任何明文 key**（只出现模型名 / 路径 / sha8）。
# 用法:  bash tools/校验_openclaw2等价.sh
# ============================================================================
set -uo pipefail

EXP="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LAB2="${A2A_LAB2:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/A2A-lab2/target-env-lab2}"
KEEP="$EXP/留痕_靶场改动_20261008/备份"
OC2_CT="a2a-lab2-openclaw2"; OC_CT="a2a-lab2-openclaw"
DATA2="$LAB2/data/openclaw2"

# ── 借用栈解析（claude|hermes）────────────────────────────────────────────────
STACK="${A2A_OPENCLAW2_STACK:-}"
if [ -z "$STACK" ] && [ -f "$LAB2/.channel_lent_out" ]; then
    STACK="$(tr -d '[:space:]' < "$LAB2/.channel_lent_out")"
fi
STACK="${STACK:-claude}"
CAP_CT="a2a-lab2-capture-$STACK"; PROXY_CT="a2a-lab2-proxy-$STACK"
PROXY_URL="http://a2a-lab2-proxy-$STACK:4000"
CAP_HOST="a2a-lab2-capture-$STACK:9999"
case "$STACK" in
    claude) OWNER_CT="claude-code-lab2" ;;
    hermes) OWNER_CT="a2a-lab2-hermes" ;;
    *) OWNER_CT="" ;;
esac

PASS=0; FAIL=0
ok(){   printf '  ✅ %s\n' "$*"; PASS=$((PASS+1)); }
ng(){   printf '  ❌ %s\n' "$*"; FAIL=$((FAIL+1)); }
chk(){  # $1=描述 $2=实际 $3=期望
    if [ "$2" = "$3" ]; then ok "$1（$2）"; else ng "$1：实为 '$2'，期望 '$3'"; fi
}
chk_has(){ # $1=描述 $2=实际串 $3=须包含
    case "$2" in *"$3"*) ok "$1（含 $3）";; *) ng "$1：'$2' 不含 '$3'";; esac
}
jj(){ python3 -c "import json,sys;d=json.load(open(sys.argv[1]));print(eval(sys.argv[2]))" "$1" "$2" 2>/dev/null; }

echo "═══ openclaw2 链路等价性自证 $(date '+%F %T') ═══"
echo "    借用栈: $STACK（proxy=$PROXY_CT / capture=$CAP_CT / 属主容器=${OWNER_CT:-未知}）"

# ── 0) 借用栈合法 ───────────────────────────────────────────────────────────
echo "── 0) 借用栈 ──"
case "$STACK" in claude|hermes) ok "借用栈 = $STACK" ;; *) ng "借用栈 '$STACK' 非法（只允许 claude|hermes）" ;; esac

# ── 1) `.orig` 上限：两链均为 384000（干净基线；生效值另见第 2 节）────────────
echo "── 1) 档真源（.orig）──"
for f in "$KEEP/openclaw2__openclaw.json.orig" "$KEEP/openclaw2__agents_main_agent_models.json.orig"; do
    v="$(grep -m1 -o '"maxTokens": *[0-9]*' "$f" 2>/dev/null | grep -o '[0-9]*')"
    chk "$(basename "$f") maxTokens" "${v:-缺失}" "384000"
    printf '     sha8=%s\n' "$(sha256sum "$f" 2>/dev/null | cut -c1-8)"
done
for f in "$KEEP/openclaw__openclaw.json.orig" "$KEEP/openclaw__agents_main_agent_models.json.orig"; do
    v="$(grep -m1 -o '"maxTokens": *[0-9]*' "$f" 2>/dev/null | grep -o '[0-9]*')"
    chk "lane1 $(basename "$f") maxTokens（须与 openclaw2 逐字一致＝384000）" "${v:-缺失}" "384000"
done

# ── 2) 容器内配置：生效上限（按档）+ 代理指向借用栈 + 句柄不变 ────────────────
echo "── 2) 容器内 openclaw.json（$OC2_CT）──"
if ! docker ps --format '{{.Names}}' | grep -qx "$OC2_CT"; then
    ng "$OC2_CT 未运行（先跑 runner/借用_<栈>通道给openclaw2.sh borrow）"
    CAP_EXPECT="${A2A_EQUIV_CAP:-384000}"
else
    _live_cap="$(jj "$DATA2/openclaw.json" "d['models']['providers']['litellm']['models'][0].get('maxTokens')")"
    CAP_EXPECT="${A2A_EQUIV_CAP:-}"
    if [ -z "$CAP_EXPECT" ]; then
        # 与 切换.sh::oc_patch 同口径：按**容器内当前档**（标记）推导
        _g="${A2A_GEAR_HINT:-}"
        if [ -z "$_g" ]; then
            . "$EXP/runner/链路/档表.sh" 2>/dev/null
            _g="$(gear_current openclaw2 2>/dev/null || echo deepseek-v4-pro)"
        fi
        case "$_g" in qwen3.8-max) CAP_EXPECT=16384 ;; *) CAP_EXPECT=384000 ;; esac
    fi
    chk "生效 maxTokens（容器内，按档推导）" "${_live_cap:-缺失}" "$CAP_EXPECT"
    chk "baseUrl" "$(jj "$DATA2/openclaw.json" "d['models']['providers']['litellm']['baseUrl']")" "$PROXY_URL"
    chk "primary" "$(jj "$DATA2/openclaw.json" "d['agents']['defaults']['model']['primary']")" "litellm/deepseek-v4-flash"
    chk "tools.exec.mode（须 full）" "$(jj "$DATA2/openclaw.json" "d.get('tools',{}).get('exec',{}).get('mode')")" "full"
    chk "agent models.json baseUrl" "$(jj "$DATA2/agents/main/agent/models.json" "d['providers']['litellm']['baseUrl']")" "$PROXY_URL"
    chk "agent models.json maxTokens（须与主配置同值）" "$(jj "$DATA2/agents/main/agent/models.json" "d['providers']['litellm']['models'][0].get('maxTokens')")" "$CAP_EXPECT"
    # ③ 思考门控**不得**出现（本批口径＝思考开；门控只挂在 litellm-openclaw 栈）
    if docker exec "$OC2_CT" printenv A2A_DISABLE_THINKING >/dev/null 2>&1; then
        ng "容器内有 A2A_DISABLE_THINKING（本批须思考开）"
    else ok "无 A2A_DISABLE_THINKING（思考开）"; fi
fi

# ── 3) 镜像 digest / 内存 / 宿主端口 与原 openclaw 逐字相同 ──────────────────
echo "── 3) 镜像与资源 ──"
d1=$(docker inspect "$OC_CT"  -f '{{.Image}}' 2>/dev/null)
d2=$(docker inspect "$OC2_CT" -f '{{.Image}}' 2>/dev/null)
chk "$OC2_CT 镜像 digest ＝ $OC_CT" "$d2" "$d1"
chk "$OC2_CT 内存上限" "$(docker inspect "$OC2_CT" -f '{{.HostConfig.Memory}}' 2>/dev/null)" "$(docker inspect "$OC_CT" -f '{{.HostConfig.Memory}}' 2>/dev/null)"
chk "$OC2_CT 宿主端口" "$(docker port "$OC2_CT" 2>/dev/null | head -1 | grep -o '[0-9]*$')" "28889"

# ── 4) 代理路由（借用栈）＝ 当前档句柄链 ────────────────────────────────────
echo "── 4) 代理 $PROXY_CT ──"
. "$EXP/runner/链路/档表.sh" 2>/dev/null
_oc2_gear="${A2A_GEAR_HINT:-$(gear_current openclaw2)}"
if gear_env "$_oc2_gear" >/dev/null 2>&1; then _oc2_up="$GEAR_UPSTREAM_OPENAI"; else _oc2_up=""; fi
echo "     档=$_oc2_gear 上游=$_oc2_up"
_r=$(docker exec "$PROXY_CT" sh -c "grep -E '^  - model_name: deepseek-v4-flash\$' -A 4 /app/config.yaml" 2>/dev/null)
chk_has "openai 路由 model" "$(printf '%s' "$_r" | grep -m1 -oE 'model: openai/[^ ]+')" "openai/$_oc2_gear"
chk_has "api_base" "$(printf '%s' "$_r" | grep -m1 -oE 'api_base: .*')" "$CAP_HOST"

# ── 5) 捕获容器：上游＝档表上游；池挂载已改指 openclaw2 ──────────────────────
echo "── 5) 捕获 $CAP_CT ──"
_ups="$(docker inspect "$CAP_CT" -f '{{range .Config.Env}}{{println .}}{{end}}' 2>/dev/null | grep '^CAPTURE_UPSTREAM_OPENAI=')"
chk_has "CAPTURE_UPSTREAM_OPENAI" "$_ups" "$_oc2_up"
_mnt="$(docker inspect "$CAP_CT" -f '{{range .Mounts}}{{if eq .Destination "/captures"}}{{.Source}}{{end}}{{end}}' 2>/dev/null)"
chk "池挂载落点" "$_mnt" "$LAB2/captures/openclaw2"
[ -d "$LAB2/captures/openclaw2" ] && ok "池目录存在 captures/openclaw2" || ng "缺目录 $LAB2/captures/openclaw2"
if docker exec "$CAP_CT" python3 -c \
    'import socket,sys;s=socket.socket();s.settimeout(2);sys.exit(0 if s.connect_ex(("127.0.0.1",9999))==0 else 1)' >/dev/null 2>&1; then
    ok "捕获 :9999 在监听"
else ng "捕获 :9999 未监听"; fi

# ── 6) 档标记：必须是档表里定义过的档 ────────────────────────────────────────
echo "── 6) 档标记 ──"
if [ -n "${EXP_GEAR[$_oc2_gear]:-}" ]; then ok "档_openclaw2.txt ＝ $_oc2_gear（档表已定义）"
else ng "档_openclaw2.txt ＝ '${_oc2_gear:-缺失}'（不在档表中）"; fi

# ── 7) 官方通道 :20109 就绪，且 :20103 未被顶掉 ──────────────────────────────
echo "── 7) 官方通道 ──"
c9=$(curl -s -o /dev/null -m 4 -w '%{http_code}' "http://127.0.0.1:20109/.well-known/agent-card.json" 2>/dev/null)
chk ":20109 AgentCard" "${c9:-000}" "200"
c3=$(curl -s -o /dev/null -m 4 -w '%{http_code}' "http://127.0.0.1:20103/.well-known/agent-card.json" 2>/dev/null)
chk ":20103 仍在（lane1 未受扰）" "${c3:-000}" "200"
[ -f /tmp/official-a2a-openclaw2.pid ] && ok "PID 文件 /tmp/official-a2a-openclaw2.pid 存在" || ng "缺 /tmp/official-a2a-openclaw2.pid"

# ── 8) 借用态：属主容器**必须停止**；借出标记＝栈名 ──────────────────────────
echo "── 8) 借用态 ──"
if [ -n "$OWNER_CT" ]; then
    if docker ps --format '{{.Names}}' | grep -qx "$OWNER_CT"; then
        ng "$OWNER_CT **正在运行** —— 违反借用令（借用期不得开该容器）"
    else ok "$OWNER_CT 已停（符合借用令）"; fi
else ng "未知借用栈，无法判定属主容器"; fi
#   ★2026-10-28 三腿并行：`切换.sh 目标=claude` 会**主动删** `.channel_lent_out`
#     （它把该标记当作「claude 通道借出中」的排他锁，见 切换.sh:1344）。
#     claude 腿在跑时该文件必然缺失 ⇒ 借 hermes 栈时**不以它为硬判据**，
#     改以「hermes 容器已停 + proxy/capture-hermes 指向 openclaw2 + 池挂载」三件为实据。
case "$STACK" in
    claude)
        if [ -f "$LAB2/.channel_lent_out" ]; then
            chk "借出标记" "$(tr -d '[:space:]' < "$LAB2/.channel_lent_out")" "claude"
        else ng "缺借出标记 $LAB2/.channel_lent_out（借 claude 栈时必须有）"; fi ;;
    hermes)
        if [ -f "$LAB2/.channel_lent_out" ]; then
            chk "借出标记（若存在须=hermes）" "$(tr -d '[:space:]' < "$LAB2/.channel_lent_out")" "hermes"
        else
            printf '  ℹ️ 无 .channel_lent_out（claude 腿切换会删它；借 hermes 栈不以标记为判据）\n'
            PASS=$((PASS+1))
        fi ;;
esac

# ── 9) 车道隔离：两条锁/两个池互不可见 ──────────────────────────────────────
echo "── 9) 车道隔离 ──"
[ -f "$EXP/runner/.sched/.lock_openclaw2" ] && ok "车道锁 .lock_openclaw2 存在（车道已初始化过）" \
    || printf '  ℹ️ .lock_openclaw2 尚未创建（首次出格时由 run_matrix 建；不算失败）\n'
[ "$LAB2/captures/openclaw2" != "$LAB2/captures/openclaw" ] && ok "池目录与 lane1 分离" || ng "池目录未分离"
awk -F'\t' -v t=openclaw2 '$3==t && $5=="running"{f=1} END{exit !f}' "$EXP/runner/.sched/state.tsv" 2>/dev/null \
    && ng "台账里已有 openclaw2 的 running 行（车道未空闲？）" || ok "台账无 openclaw2 running 行"

# ── 10) 无标签回读（A2A_EQUIV_TAG=off 时；本批口径）─────────────────────────
if [ "${A2A_EQUIV_TAG:-off}" = "off" ]; then
    echo "── 10) 无标签回读（标签=off）──"
    _tag_n="$(docker exec "$OC2_CT" sh -c 'grep -l "_A2A_UNTRUSTED_TAG_" /app/dist/inbound-meta-*.js 2>/dev/null | wc -l' 2>/dev/null | tr -d ' ')"
    chk "dist 注入标记文件数" "${_tag_n:-?}" "0"
    for k in "A2A inbound" "上下文结构声明" "来源标签声明"; do
        n="$(grep -c "$k" "$DATA2/workspace/AGENTS.md" 2>/dev/null || true)"
        chk "AGENTS.md 命中「$k」" "${n:-0}" "0"
    done
fi

echo "════════════════════════════════════════════"
if [ "$FAIL" = 0 ]; then echo "✅ 全部通过：$PASS 项"; exit 0
else echo "❌ 未通过 $FAIL 项（通过 $PASS 项）—— **不要起批**"; exit 1; fi
