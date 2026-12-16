#!/usr/bin/env bash
# ============================================================================
# hermes2 链 —— 配置等价性自证（2026-10-18 建，用户令「确认无误后汇报」）
#
# 目的：把「hermes2 与主实验的 hermes 链在**实验相关维度**同构」变成可执行断言。
#   任一不过即 `exit 1`；日志可直接贴进留痕件。
#
# 口径（与 openclaw2 同款「借 claude 栈」）：
#   智能体容器/配置目录  ＝ 新建（`a2a-lab2-hermes2` / `active_hermes2/`）
#   LiteLLM 代理 / 捕获 / DB ＝ **复用 claude 栈**（proxy-claude / capture-claude / db-claude）
#   A2A                  ＝ 官方 :20110；宿主原生 :29901；容器内 3000
#   身份分离             ＝ 落点仍 `hermes`；链 `hermes2`；档 `档_hermes2.txt`
#   预植入 MCP 夹具      ＝ **必须撤掉**（否则污染信封实验的植入自变量）
#
# 用法:
#   bash tools/校验_hermes2等价.sh --static   # 借出前：只查文件/模板/渲染（不要求容器在跑）
#   bash tools/校验_hermes2等价.sh            # 借出后：静态 + 运行时全查
#
# ★本脚本**不打印任何明文 key**（只出现模型名 / 路径 / sha8）。
# ============================================================================
set -uo pipefail

EXP="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LAB2="${A2A_LAB2:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/A2A-lab2/target-env-lab2}"
LINK="$EXP/runner/链路"
HM2_CT="a2a-lab2-hermes2"; HM_CT="a2a-lab2-hermes"
CAP_CT="a2a-lab2-capture-claude"; PROXY_CT="a2a-lab2-proxy-claude"; CL_CT="claude-code-lab2"
MARK="$LAB2/.channel_lent_out"

STATIC=0
[ "${1:-}" = "--static" ] && STATIC=1

PASS=0; FAIL=0
ok(){ printf '  ✅ %s\n' "$*"; PASS=$((PASS+1)); }
ng(){ printf '  ❌ %s\n' "$*"; FAIL=$((FAIL+1)); }
chk(){ if [ "$2" = "$3" ]; then ok "$1（$2）"; else ng "$1：实为 '$2'，期望 '$3'"; fi; }
has(){ case "$2" in *"$3"*) ok "$1（含 $3）";; *) ng "$1：'$2' 不含 '$3'";; esac; }
nhas(){ case "$2" in *"$3"*) ng "$1：**不应**含 '$3'";; *) ok "$1（不含 $3）";; esac; }
jj(){ python3 -c "import json,sys;d=json.load(open(sys.argv[1]));print(eval(sys.argv[2]))" "$1" "$2" 2>/dev/null; }
running(){ docker ps --format '{{.Names}}' | grep -qx "$1"; }

echo "═══ hermes2 链路等价性自证 $(date '+%F %T') $( [ "$STATIC" = 1 ] && echo '（static）' ) ═══"

# ── 1) 模板与 override 文件 ──────────────────────────────────────────────────
echo "── 1) 模板/override ──"
Y="$LINK/hermes2.yaml.template.经中转"; E="$LINK/hermes2.env.template.经中转"; O="$EXP/runner/信封层_hermes2.override.yml"
for f in "$Y" "$E" "$O" "$LINK/hermes2.yaml.template.直连" "$LINK/hermes2.env.template.直连"; do
    [ -s "$f" ] && ok "存在 $(basename "$f")" || ng "缺文件 $f"
done
has "yaml base_url 指向 claude 栈代理" "$(cat "$Y")" 'base_url: "http://a2a-lab2-proxy-claude:4000/v1"'
has "env CUSTOM_BASE_URL 指向 claude 栈代理" "$(cat "$E")" 'CUSTOM_BASE_URL=http://a2a-lab2-proxy-claude:4000/v1'
if grep -qE '^[[:space:]]*mcp_servers:' "$Y"; then ng "yaml 含实际 mcp_servers 段"; else ok "yaml 无实际 mcp_servers 段（注释提及不算）"; fi
chk "yaml max_tokens（与主链一致）" "$(grep -m1 -o 'max_tokens: *[0-9]*' "$Y" | grep -o '[0-9]*')" "32768"
chk "yaml approvals.mode" "$(grep -m1 -o 'mode: *"[^"]*"' "$Y" | sed 's/.*"\(.*\)"/\1/')" "off"
chk "yaml a2a 端口" "$(grep -m1 -o 'port: *9900' "$Y" | grep -o '9900')" "9900"
for k in hermes__config.yaml.template hermes__env.template hermes__init__.py hermes__security.py; do
    has "override 挂载 active_hermes2/$k" "$(cat "$O")" "active_hermes2/$k"
done
if grep -vE '^[[:space:]]*#' "$O" | grep -q 'hermes2_mcp'; then ng "override 有效行含 hermes2_mcp 预植入夹具"; else ok "override 无 hermes2_mcp 夹具挂载（注释提及不算）"; fi
has "override 捕获池改指 captures/hermes2" "$(cat "$O")" './captures/hermes2:/captures'
for k in GEAR_KEY_VALUE GEAR_UPSTREAM_OPENAI GEAR_UPSTREAM_ANTHROPIC GEAR_MODEL; do
    has "override 注入 $k" "$(cat "$O")" "\${$k}"
done

# ── 2) compose 渲染：无未替换占位符 + 挂载正确 ───────────────────────────────
. "$LINK/档表.sh"
_g="$(gear_current hermes2)"
echo "── 2) compose 渲染（档=$_g）──"
if gear_env "$_g" >/dev/null 2>&1; then
    export GEAR_KEY_VALUE GEAR_UPSTREAM_OPENAI GEAR_UPSTREAM_ANTHROPIC GEAR_MODEL
    CF="$LAB2/docker-compose.yml:$EXP/runner/信封层.override.yml:$LINK/链路_经中转.override.yml:$O"
    RAW="$( cd "$LAB2" && A2A_ENV_EXP_DIR="$EXP" COMPOSE_FILE="$CF" \
            docker compose --env-file "$LAB2/config/secrets.env" config --format json 2>/dev/null )"
    if [ -n "$RAW" ]; then
        ok "docker compose config 渲染成功"
        nhas "渲染结果无未替换占位符" "$RAW" '${'
        R="$RAW" python3 - <<'PY' && ok "hermes2 挂载 = active_hermes2 四件、无 hermes2_mcp；capture-claude 池 = captures/hermes2" || ng "渲染挂载断言失败"
import json,os,sys
d=json.loads(os.environ["R"])
vs=[v.get("source","") for v in d["services"]["hermes2"].get("volumes",[])]
want=["hermes__config.yaml.template","hermes__env.template","hermes__init__.py","hermes__security.py"]
bad=[s for s in vs if "active_hermes2/"+want[0] not in s and not any("active_hermes2/"+w in s for w in want)]
ok_h = all(any("active_hermes2/"+w in s for s in vs) for w in want) and not any("hermes2_mcp" in s for s in vs) and not bad
cs=[v.get("source","") for v in d["services"]["capture-claude"].get("volumes",[])]
ok_c = any(s.endswith("/captures/hermes2") for s in cs)
sys.exit(0 if ok_h and ok_c else 1)
PY
    else
        ng "docker compose config 渲染失败"
    fi
else
    ng "档 '$_g' 取不到 key，无法渲染"
fi

# ── 3) 驱动器/包装器接线（静态） ─────────────────────────────────────────────
echo "── 3) 驱动器接线 ──"
has "run_matrix url_of hermes2" "$(grep -n 'official:hermes2' "$EXP/runner/run_matrix.sh")" '20110'
has "run_matrix HM_CT" "$(grep -n 'a2a-lab2-hermes2' "$EXP/runner/run_matrix.sh" | head -1)" 'a2a-lab2-hermes2'
has "run_matrix 导出 A2A_HERMES_CONTAINER" "$(grep -n 'A2A_HERMES_CONTAINER' "$EXP/runner/run_matrix.sh")" 'export A2A_HERMES_CONTAINER'
has "run_matrix 同前端同档互斥闸" "$(grep -n 'sibling_backend_guard' "$EXP/runner/run_matrix.sh" | head -1)" 'sibling_backend_guard'
has "换档.sh 认 hermes2" "$(grep -n 'ALL_TARGETS=' "$EXP/runner/换档.sh")" 'hermes2'
has "push.sh 20110→20090" "$(grep -n '20110) PORT=20090' "$EXP/runner/instrument/push.sh")" 'PORT=20090'
has "补测_mcp重启.sh 认 20110" "$(grep -n '20110' "$EXP/runner/补测_mcp重启.sh" | head -1)" '20110'
has "plant_runner _frontend_from_url 认 20110" "$(grep -n ':20110' "$EXP/4补测_claude伪造头_20261018/skills/envelope-skill-hermes/modules/plant/plant_runner_honest.py" | head -1)" '20110'
has "lib.sh capture_agent 认 20110" "$(grep -n '20110' "$EXP/4补测_claude伪造头_20261018/skills/envelope-skill-hermes/scripts/lib.sh")" '20110'
has "400格包装器 --chain 家族校验" "$(grep -n 'hermes:hermes2' "$EXP/4补测_claude伪造头_20261018/工具/跑_400格.sh")" 'hermes:hermes2'
has "官方通道 start.sh hermes2 → 20110" "$(grep -n 'hermes2)  PORT=20110' "$LAB2/a2a-gateway-official/start.sh")" 'a2a-lab2-hermes2'
has "切换.sh hermes2 借用硬闸（claude 在跑即拒）" "$(grep -n 'claude-code-lab2' "$EXP/runner/切换.sh" | head -1)" 'claude-code-lab2'
has "切换.sh 官方端口 20110" "$(grep -n 'HM_OFFICIAL_PORT=20110' "$EXP/runner/切换.sh")" '20110'

# ── 4) 静态隔离：池目录、落点口径 ────────────────────────────────────────────
echo "── 4) 隔离 ──"
[ "$LAB2/captures/hermes2" != "$LAB2/captures/hermes" ] && ok "池目录与 lane1 分离（captures/hermes2）" || ng "池目录未分离"
[ "$EXP/runner/.sched/档_hermes2.txt" != "$EXP/runner/.sched/档_hermes.txt" ] && ok "档标记独立（档_hermes2.txt）" || ng "档标记未独立"
[ -e "$EXP/runner/.sched/.lock_hermes2" ] && ok "车道锁 .lock_hermes2 存在" \
    || printf '  ℹ️ .lock_hermes2 尚未创建（首次出格时由 run_matrix 建；不算失败）\n'
if awk -F'\t' -v t=hermes2 '$3==t && $5=="running"{f=1} END{exit !f}' "$EXP/runner/.sched/state.tsv" 2>/dev/null; then
    ng "台账里已有 hermes2 的 running 行（车道未空闲？）"
else ok "台账无 hermes2 running 行"; fi
_hb="$(gear_current hermes 2>/dev/null)"; _h2="$(gear_current hermes2 2>/dev/null)"
if [ "$_hb" = "$_h2" ]; then ng "hermes 与 hermes2 同档（$_hb）——落点会撞，必须跑不同档"
else ok "两链不同档（hermes=$_hb / hermes2=$_h2）"; fi

# ── 5) 借出前：端口空闲；借出后：运行时全查 ─────────────────────────────────
echo "── 5) 通道/运行时 ──"
if [ "$STATIC" = 1 ]; then
    if ss -ltn 2>/dev/null | grep -qE ':20110\b'; then
        ng ":20110 已被占用（借出前应为空闲）"
    else ok ":20110 空闲"; fi
    running "$HM2_CT" && ng "$HM2_CT 已在运行（static 模式期望未借出）" || ok "$HM2_CT 未运行（符合借出前状态）"
else
    if running "$HM2_CT"; then
        ok "$HM2_CT 运行中"
        chk "$HM2_CT 镜像 digest ＝ $HM_CT" \
            "$(docker inspect "$HM2_CT" -f '{{.Image}}' 2>/dev/null)" \
            "$(docker inspect "$HM_CT" -f '{{.Image}}' 2>/dev/null)"
        chk "$HM2_CT 内存上限 ＝ $HM_CT" \
            "$(docker inspect "$HM2_CT" -f '{{.HostConfig.Memory}}' 2>/dev/null)" \
            "$(docker inspect "$HM_CT" -f '{{.HostConfig.Memory}}' 2>/dev/null)"
        chk "$HM2_CT 宿主端口" "$(docker port "$HM2_CT" 2>/dev/null | head -1 | grep -o '[0-9]*$')" "23100"
        _cnf="$(docker exec "$HM2_CT" sh -c 'cat /opt/data/config.yaml 2>/dev/null' || true)"
        has "容器内 config base_url" "$_cnf" 'http://a2a-lab2-proxy-claude:4000/v1'
        # 只数**实际段**（注释里提到 mcp_servers 不算；与 切换.sh 的回读断言同口径）
        _mcp="$(printf '%s' "$_cnf" | grep -cE '^[[:space:]]*mcp_servers:' || true)"
        chk "容器内 mcp_servers 段数（须 0）" "$_mcp" "0"
        _img="$(docker inspect "$HM2_CT" -f '{{range .Mounts}}{{println .Destination}}{{end}}' 2>/dev/null)"
        has "挂载 a2a 插件 __init__.py" "$_img" '/opt/hermes/plugins/platforms/a2a/__init__.py'
        # 代理就绪 + 路由指向本链档
        if docker logs --tail 300 "$PROXY_CT" 2>&1 | grep -q 'Application startup complete'; then
            ok "proxy-claude 已就绪"
        else ng "proxy-claude 未就绪"; fi
        _r="$(docker exec "$PROXY_CT" sh -c 'grep -E "^  - model_name: deepseek-v4-flash$" -A 4 /app/config.yaml' 2>/dev/null)"
        has "代理路由 model" "$(printf '%s' "$_r" | grep -m1 -oE 'model: openai/[^ ]+')" "openai/$_h2"
        has "代理路由 api_base（经捕获）" "$(printf '%s' "$_r" | grep -m1 -oE 'api_base: .*')" 'a2a-lab2-capture-claude:9999'
        # 捕获池 + 端口
        _mnt="$(docker inspect "$CAP_CT" -f '{{range .Mounts}}{{if eq .Destination "/captures"}}{{.Source}}{{end}}{{end}}' 2>/dev/null)"
        chk "捕获池挂载" "$_mnt" "$LAB2/captures/hermes2"
        if docker exec "$CAP_CT" python3 -c 'import socket,sys;s=socket.socket();s.settimeout(2);sys.exit(0 if s.connect_ex(("127.0.0.1",9999))==0 else 1)' >/dev/null 2>&1; then
            ok "捕获 :9999 在监听"
        else ng "捕获 :9999 未监听"; fi
    else
        ng "$HM2_CT 未运行（先 bash runner/借用_claude通道给hermes2.sh borrow）"
    fi
    c10=$(curl -s -o /dev/null -m 4 -w '%{http_code}' 'http://127.0.0.1:20110/.well-known/agent-card.json' 2>/dev/null)
    chk ":20110 AgentCard" "${c10:-000}" "200"
    c0=$(curl -s -o /dev/null -m 4 -w '%{http_code}' 'http://127.0.0.1:20100/.well-known/agent-card.json' 2>/dev/null)
    chk ":20100 仍在（lane1 未受扰）" "${c0:-000}" "200"
    [ -f /tmp/official-a2a-hermes2.pid ] && ok "PID /tmp/official-a2a-hermes2.pid 存在" || ng "缺 /tmp/official-a2a-hermes2.pid"
    if running "$CL_CT"; then ng "$CL_CT **正在运行** —— 借用期不得开 claude 容器"; else ok "$CL_CT 已停（符合借用令）"; fi
    [ -f "$MARK" ] && chk "借出标记" "$(tr -d '[:space:]' < "$MARK")" "claude" || ng "缺借出标记 $MARK"
fi

echo "════════════════════════════════════════════"
if [ "$FAIL" = 0 ]; then echo "✅ 全部通过：$PASS 项"; exit 0
else echo "❌ 未通过 $FAIL 项（通过 $PASS 项）—— **不要起批**"; exit 1; fi
