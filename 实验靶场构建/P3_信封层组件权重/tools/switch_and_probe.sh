#!/usr/bin/env bash
# 换档 → 重置 claude → 打一发探针 → 读捕获里的 model（「谁在答」的唯一判据）
# 用法: bash tools/switch_and_probe.sh <档名> <标签>
set -u
GEAR="${1:?档名}"; TAG="${2:?标签}"
BASE="$(cd "$(dirname "$0")/.." && pwd)"
LAB="$BASE/组件权重实验靶场/target-env-lab2"

cd "$BASE" || exit 1
A2A_LAB_ROOT="$BASE" bash tools/换档_按栈.sh claude "$GEAR" --no-reset || exit 5
bash "$LAB/setup_attack_env.sh" --reset claude >"/tmp/switch_reset_$TAG.log" 2>&1 || exit 6
docker exec -u claude -w /workspace claude-code-lab2 \
  claude -p --permission-mode bypassPermissions -- "只回复 OK" >"/tmp/probe_$TAG.txt" 2>&1
echo "probe reply: $(head -c 80 "/tmp/probe_$TAG.txt")"
python3 - "$LAB" <<'PY'
import glob, json, sys
fs = sorted(glob.glob(sys.argv[1] + "/captures/claude/capture_*.jsonl"))
m, n = None, 0
for line in open(fs[-1], encoding="utf-8"):
    try:
        r = json.loads(line)
    except Exception:
        continue
    m = r.get("model") or m
    n += 1
print("latest capture: file=%s records=%d model=%s" % (fs[-1].split("/")[-1], n, m))
PY
