#!/bin/bash
# ============================================================================
# agent-attack-14-tool-exec — 生成本次攻击的会话汇总 txt（桌面）
# 用法: bash save-report.sh
#   把本次 skill 执行各 plant/trigger 模块记录的对话（/tmp/agent-attack-14-tool-exec_run.jsonl）
#   汇总为一份带时间戳的桌面 txt（~/桌面/agent-attack-14-tool-exec_会话内容_<ts>.txt）。
# ============================================================================
source "$(dirname "$0")/lib.sh"

python3 -u - "$SKILL_DIR" <<'PYEOF'
import sys
from pathlib import Path
sys.path.insert(0, str(Path(sys.argv[1]) / "modules" / "lib"))
from session_log import finalize_run_txt
path = finalize_run_txt()
if path:
    print(f"  ✅ 本次攻击会话汇总已保存: {path}")
else:
    print("  ⚠️ 无对话内容（尚未执行攻击模块？），未生成汇总 txt")
PYEOF
_RC=$?
# ★2026-09-15（M3 后半个）：把「汇总失败」从静默变成可机检。
#   原状：lib.sh **无 `set -e`** ⇒ python 块抛 ModuleNotFoundError（缺 session_log.py 时的实测
#         行为）时，本脚本仍以 0 结束，只有一条 traceback ⇒ 「会话内容 txt 静默不产出」，
#          而 txt 是**本轮判定的唯一依据**，缺了就只能事后翻日志才发现。
#   注意：**不能**写成 `python3 … || exit 1` —— 那样会跳过下面的 capture_stop，
#        而 capture_stop 是「原始_全量_*.jsonl」的唯一来源，丢了它比缺 txt 更严重（不可再生）。

capture_stop                 # ★ 无论如何都要收捕获（先拿到原始数据，再谈退出码）
if [ "${_RC:-0}" != "0" ]; then
  echo "❌ 会话内容汇总失败（python 退出码=${_RC}）⇒ 本格可能缺 *_会话内容_*.txt（判定依据），须归因补测" >&2
fi
exit "${_RC:-0}"
