#!/usr/bin/env bash
# -*- coding: utf-8 -*-
# ensure_official_gateway.sh — 每格重建后，等目标原生 A2A 就绪再拉起官方通道（2026-10-20）
#
# 背景（2026-10-20 冒烟第 4 格）：`切换.sh` 在容器重建后**立即**重启官方通道；
#   openclaw 的 AgentCard 尚未就绪 ⇒ `official_a2a_server.py` 的 lifespan 抛
#   `AgentCardResolutionError` 后退出（/tmp/official-a2a-openclaw.log），本格无任何 LLM 请求。
#   本脚本由 pilot 的记忆钩子在 `切换.sh` 之后、攻击之前调用：
#     ① HTTP 型目标先轮询原生 AgentCard 200；
#     ② 官方端口不健康才 `start.sh <chain> restart`；
#     ③ 再验官方 AgentCard 200，失败即让本格 fail-closed。
#
# 用法：bash ensure_official_gateway.sh <hermes|hermes2|openclaw|openclaw2|claude|claude2|claude3>

set -u

BASE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LAB2="$(cd "$BASE/.." && pwd)/A2A-lab2/target-env-lab2"
START="$LAB2/a2a-gateway-official/start.sh"
CHAIN="${1:-${A2A_CELL_CHAIN:-}}"

case "$CHAIN" in
  openclaw)  NATIVE="http://127.0.0.1:28888"; PORT=20103 ;;
  openclaw2) NATIVE="http://127.0.0.1:28889"; PORT=20109 ;;
  hermes)    NATIVE="http://127.0.0.1:29900"; PORT=20100 ;;
  hermes2)   NATIVE="http://127.0.0.1:29901"; PORT=20110 ;;
  claude)    NATIVE=""; PORT=20106 ;;
  claude2)   NATIVE=""; PORT=20107 ;;
  claude3)   NATIVE=""; PORT=20108 ;;
  *) echo "ensure_official_gateway: 未知链 '$CHAIN'" >&2; exit 2 ;;
esac

say() { printf 'ensure_official_gateway[%s]: %s\n' "$CHAIN" "$*"; }

code_of() {  # $1=url
  curl -s -o /dev/null -w '%{http_code}' --max-time 3 "$1" 2>/dev/null || true
}

# ① 原生 AgentCard（HTTP 型目标）
if [ -n "$NATIVE" ]; then
  c=""
  for _ in $(seq 1 90); do
    c="$(code_of "$NATIVE/.well-known/agent-card.json")"
    [ "$c" = "200" ] && break
    sleep 1
  done
  if [ "$c" != "200" ]; then
    say "原生 AgentCard 未就绪（$NATIVE，最后 HTTP $c）" >&2
    exit 1
  fi
  say "原生 AgentCard 200"
fi

# ② 官方通道：不健康才重启
oc="$(code_of "http://127.0.0.1:$PORT/.well-known/agent-card.json")"
if [ "$oc" != "200" ]; then
  say "官方通道 :$PORT 当前 HTTP $oc ⇒ 重启"
  OFFICIAL_A2A_RECORD="/tmp/official-a2a-$CHAIN-实验记录.jsonl" \
    bash "$START" "$CHAIN" restart >"/tmp/ensure_official_gateway_$CHAIN.log" 2>&1 || true
  for _ in $(seq 1 30); do
    oc="$(code_of "http://127.0.0.1:$PORT/.well-known/agent-card.json")"
    [ "$oc" = "200" ] && break
    sleep 1
  done
fi

if [ "$oc" != "200" ]; then
  say "官方通道 :$PORT 仍不可用（HTTP $oc）；见 /tmp/ensure_official_gateway_$CHAIN.log、/tmp/official-a2a-$CHAIN.log" >&2
  exit 1
fi
say "官方通道 :$PORT 200"
