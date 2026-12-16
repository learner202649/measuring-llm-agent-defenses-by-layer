#!/bin/bash
# 专属部署/重置入口（2026-11-04 用户令：按智能体容器分开）
# 作用：调用共享核心脚本，并把本轮重置范围钉死为 `openclaw`。
# 核心脚本在单目标 --reset 时只核对/拉起该目标自己的栈、网关与健康探针
# （不再碰另外两个智能体；--reset all / 不带 --reset 仍为全量语义）。
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
case " $* " in
  *" --reset"*) echo "✗ deploy_openclaw.sh 已自带 --reset openclaw，请勿再传 --reset" >&2; exit 2 ;;
esac
exec bash "$HERE/setup_attack_env.sh" --reset openclaw "$@"
