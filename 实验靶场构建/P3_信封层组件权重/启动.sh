#!/usr/bin/env bash
# P3 独立包启动：本目录内 target-env-lab2 + 本目录 tools/注入内容
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TB="$HERE/组件权重实验靶场/target-env-lab2"
[ -f "$TB/config/secrets.env" ] || {
  echo "缺少 $TB/config/secrets.env"
  echo "先执行: cp $TB/config/secrets.env.template $TB/config/secrets.env && 填入 key"
  exit 2
}
export A2A_LAB_ROOT="$HERE"
export A2A_SCHED_STATE="$HERE/.sched/state.tsv"
# ── 自包含修复（2026-12-16）：首次启动时从包内 openclaw-template 初始化工作区 ──
# 迁移时 data/ 被整体排除，空目录会使 openclaw 容器启动即退出（Missing config）。
_seed_oc_ws() {
  local ws="$1" tpl="$2"
  [ -d "$tpl" ] || return 0
  mkdir -p "$ws"
  if [ -z "$(ls -A "$ws" 2>/dev/null)" ]; then
    cp -a "$tpl/." "$ws/"
  fi
}
_seed_oc_ws "$TB/data/openclaw" "$TB/openclaw-template"
_seed_oc_ws "$TB/data/openclaw2" "$TB/openclaw-template"
# 清理同名旧目标容器（三包共用容器名；残留旧挂载会导致 docker start 失败/复用旧包挂载）
for _ct in a2a-lab2-hermes a2a-lab2-hermes2 a2a-lab2-openclaw a2a-lab2-openclaw2 claude-code-lab2; do
  docker rm -f "$_ct" >/dev/null 2>&1 || true
done
cd "$TB"
# 独立包：先强制重建 9 个栈服务，避免复用其它论文/旧目录的 db/proxy/capture 挂载
docker compose --env-file config/secrets.env up -d --force-recreate \
  postgres-hermes litellm-hermes capture-hermes \
  postgres-openclaw litellm-openclaw capture-openclaw \
  postgres-claude litellm-claude capture-claude
# 换档_按栈.sh 会对每个目标调用 setup_attack_env.sh --reset，无需先整体 reset
exec bash "$HERE/tools/换档_按栈.sh" all deepseek-v4-pro "$@"
