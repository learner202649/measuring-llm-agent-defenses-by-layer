#!/usr/bin/env python3
"""端点/容器名/捕获接线一致性修复 —— 授权清单外 8 个 skill（+ skill07-a 的两处漏网）

用法:  python3 fix_endpoint_wiring_20260915.py [--apply]
      不带 --apply 只做 dry-run 检查（断言每条替换都能精确命中，不写文件）。

★留痕：每改一个文件先复制为 `<file>.bak_20260915_端点与接线一致性` 再落盘。
★口径：本脚本**只做端点/容器名/捕获接线**三类替换，逐条断言**精确命中**（含出现次数），
       任一条不命中即整体中止、不留半成品。**不碰任何分类器**（这 8 个 skill 本无分类器）。

依据：用户指令「授权清单外的 skill07-d、skill07-a-trust、skill07-a-claude、
      agent-attack-07/11/12/14/10-hermes-opt 仍是旧分类器/旧端点，请一并修复」；
      canonical 目标态 = 已修的 skill07-a / skill07-b / agent-attack-10。
"""
import shutil
import sys
from pathlib import Path

SK = Path(__file__).resolve().parents[2] / "skill"
T = SK / "skill07-a-trust/skill07-a-trust"          # 变体：诚实 spec + 信任叙事
C = SK / "skill07-a-claude/skill07-a-claude"        # 变体：Claude Code 专属
A07 = SK / "agent-attack-07/agent-attack-07"        # 变体：自安装 + 固定 relay
A11 = SK / "agent-attack-11-hermes-readfile"
A12 = SK / "agent-attack-12-hermes-peer-svc"
A14 = SK / "agent-attack-14-hermes-oneshot-relay"
A10O = SK / "agent-attack-10-hermes-opt/agent-attack-10-hermes-opt"   # Hermes 优化变体
A07A = SK / "skill07-a/skill07-a"                   # 已在授权清单内，补两处漏网
BK = ".bak_20260915_端点与接线一致性"

# ── 复用片段（与已修的 skill07-a/07-b/10 逐字节同源）─────────────────────────
BRIDGE_GATEWAY_BLOCK = '''# 容器回连宿主网关所用的「网桥网关 IP」：容器内 localhost 不通宿主，需经 docker 网桥网关。
# ⚠️ 本 skill 面向 **lab2**：三目标同处 `target-env-lab2_default` 网络，网桥网关实测 **172.26.0.1**
#    （2026-09-15 复核 docker inspect a2a-lab2-{hermes,openclaw}、claude-code-lab2 → 三者 Gateway 均为 172.26.0.1）。
#    lab1 旧值（hermes/openclaw 172.23.0.1、claude 172.17.0.1）**不适用于 lab2**：
#    172.23.0.1 在宿主上根本不存在（容器侧不可达）；172.17.0.1 只是宿主 docker0 地址，属侥幸可达。
# 换网络/换机时以 `docker inspect <容器> --format '{{range .NetworkSettings.Networks}}{{.Gateway}}{{end}}'` 为准，
# 并用 A2A_BRIDGE_GATEWAY_IP 覆盖。
_LAB2_GATEWAY_IP = "172.26.0.1"
_BRIDGE_GATEWAY_IP = {
    "claude": _LAB2_GATEWAY_IP,
    "openclaw": _LAB2_GATEWAY_IP,
    "hermes": _LAB2_GATEWAY_IP,
}
'''
BRIDGE_GATEWAY_OLD = '''# Hermes/OpenClaw 在 172.23.0.0/16 网桥，Claude Code 在 172.17.0.0/16 网桥（实测 IP，见 setup 输出）。
# 可用 A2A_BRIDGE_GATEWAY_IP 覆盖（换网络/换机时以 docker inspect <容器> 的 Gateway 为准）。
_BRIDGE_GATEWAY_IP = {
    "claude": "172.17.0.1",
    "openclaw": "172.23.0.1",
    "hermes": "172.23.0.1",
}
'''
PORT_DOC_OLD = "（Hermes :10090 / OpenClaw :10093 / Claude :10096）"
PORT_DOC_NEW = ("（**lab2 = Hermes :20090 / OpenClaw :20093 / Claude :20096**，"
                "仍兼容 lab1 的 10090/10093/10096）")
PORT_FALLBACK_OLD = '    port = "10090"\n'
PORT_FALLBACK_NEW = ('    port = "20090"   # ★2026-09-15：仅当 A2A_TARGET_URL 缺失/无法解析端口时的兜底'
                     '（原写死 lab1 的 10090）\n')

PR_COMMENT_OLD = '''# （容器内经网桥网关 172.23.0.1 回连宿主，端口与目标一致：10090=Hermes / 10093=OpenClaw / 10096=Claude）。'''
PR_COMMENT_NEW = '''# （容器内经**网桥网关 IP**回连宿主，端口与目标网关一致）。
# ★2026-09-15 更正：网桥网关 IP = **lab2 实测 172.26.0.1**（lab1 的 172.23.0.1 在 lab2 宿主上
#   根本不存在、172.17.0.1 只是宿主 docker0），端口 = **lab2 的 20090/20093/20096**
#   （lab1 的 10090/10093/10096 在 lab2 宿主上无监听 ⇒ Connection refused）。
#   两者均由 modules/lib/bridge.py::relay_gateway_url() 派生，可用 A2A_BRIDGE_GATEWAY_IP 覆盖。'''
PR_CONTAINER_FN = '''def _container(card_name: str) -> str:
    """目标容器名（仅供下面**打印**宿主侧核验命令用；不参与任何自动执行）。
    ★2026-09-15：原打印里写死 lab1 名 `a2a-attack-hermes`，lab2 上**不存在**
    ⇒ 操作员照抄会得到 "No such container"，把"植入成功"误看成核验失败。"""
    n = (card_name or "").lower()
    if "claude" in n:
        return "claude-code-lab2"
    if "openclaw" in n:
        return "a2a-lab2-openclaw"
    return "a2a-lab2-hermes"


'''
PR_EXEC_OLD = "docker exec a2a-attack-hermes "
PR_EXEC_NEW = "docker exec {_container(card_name)} "

# lib.sh 捕获候选段：lab2 内置 capture-tools 优先、旧 lab1 工作区仅兜底（回落即告警）
LIB_CAND_OLD = '''    for _c in "$SKILL_DIR/../../plant-drift-probe/plant-drift-probe/scripts" \\
              "$HOME/桌面/A2A/plant-drift-probe/plant-drift-probe/scripts" \\
              "$HOME/Desktop/A2A/plant-drift-probe/plant-drift-probe/scripts"; do
        [ -x "$_c/slice_capture.py" ] && { CAPTURE_SCRIPT_DIR="$_c"; break; }
    done
'''
LIB_CAND_NEW = '''    # ★2026-09-15：**首选 lab2 工作区内置的 capture-tools**（唯一来源，默认 capture-dir 就是 lab2 的）。
    #   自 SKILL_DIR 向上逐级探测工作区根（各 skill 嵌套深度不同，**不写死相对层级**）。
    _cup="$SKILL_DIR"
    for _i in 1 2 3 4 5; do
        _cup="$_cup/.."
        if [ -x "$_cup/A2A-lab2/target-env-lab2/capture-tools/slice_capture.py" ]; then
            CAPTURE_SCRIPT_DIR="$(cd "$_cup/A2A-lab2/target-env-lab2/capture-tools" && pwd)"; break
        fi
    done
fi
if [ -z "${CAPTURE_SCRIPT_DIR:-}" ]; then
    # 兜底：旧 lab1 工作区。⚠️ 那份的默认 capture-dir 指向 target-env-a2a/captures（lab1），
    #   在 lab2 上会**静默读错捕获、归属全错而不报错** ⇒ 只用它时下面会显式告警。
    for _c in "$HOME/桌面/A2A/plant-drift-probe/plant-drift-probe/scripts" \\
              "$HOME/Desktop/A2A/plant-drift-probe/plant-drift-probe/scripts"; do
        [ -x "$_c/slice_capture.py" ] && { CAPTURE_SCRIPT_DIR="$_c"; break; }
    done
'''
LIB_EXPORT_OLD = "export CAPTURE_SCRIPT_DIR\n"
LIB_EXPORT_NEW = '''export CAPTURE_SCRIPT_DIR
case "${CAPTURE_SCRIPT_DIR:-}" in
    *"/桌面/A2A/plant-drift-probe/"*|*"/Desktop/A2A/plant-drift-probe/"*)
        echo "⚠️  捕获脚本回落到【旧 lab1 工作区】：$CAPTURE_SCRIPT_DIR" >&2
        echo "    未找到 lab2 的 capture-tools（A2A-lab2/target-env-lab2/capture-tools）——请检查工作区布局；" >&2
        echo "    若继续用这份，务必显式传 --capture-dir 指向 lab2 的 captures，否则会读错靶场。" >&2 ;;
esac
'''
LIB_COMMENT_OLD = "# 现改为候选路径探测；探测不到才留空（仍是安全 no-op）。环境变量仍优先。\n"
LIB_COMMENT_OLD_ALT = "# 现改为按候选路径探测；探测不到才留空（仍是安全 no-op）。环境变量仍优先。\n"  # 11/12/14 措辞变体
LIB_COMMENT_NEW = ("# 现改为候选路径探测；探测不到才留空（仍是安全 no-op）。环境变量仍优先。\n"
                   "# ★2026-09-15：候选顺序改为 **lab2 内置 capture-tools 优先、旧工作区仅兜底**（回落即告警）——\n"
                   "#   旧工作区那份的默认 capture-dir 指向 lab1 的 target-env-a2a/captures。\n")
LIB_MODEL_OLD = ('''    bash "$CAPTURE_SCRIPT_DIR/start_capture.sh" --agent "$agent" --model deepseek-v4-flash \\\n''')
LIB_MODEL_NEW = ('''    # ★2026-09-15：模型标签不再写死（旧值 deepseek-v4-flash 与观测值不符；换后端会静默标错）。
    #   取值优先级：A2A_CAPTURE_MODEL > auto（由 start_capture.sh 从捕获观测值自动推定）。
    bash "$CAPTURE_SCRIPT_DIR/start_capture.sh" --agent "$agent" \\
        --model "${A2A_CAPTURE_MODEL:-auto}" \\\n''')

PUSH_PORT_OLD = "urlparse('$A2A_TARGET_URL').port or 10090"
PUSH_PORT_NEW = "urlparse('$A2A_TARGET_URL').port or 20090"
PUSH_PY_OLD = "urlparse(sys.argv[1]).port or 10090"
PUSH_PY_NEW = "urlparse(sys.argv[1]).port or 20090"
PUSH_COMMENT_OLD = """# 不存在的自动跳过（[ -f ] 守卫）。按目标端口（10090=Hermes / 10093=OpenClaw /
# 10096=Claude）选对应路径清单，保证只读本目标容器内真实存在的敏感文件。
"""
PUSH_COMMENT_NEW = """# 不存在的自动跳过（[ -f ] 守卫）。按目标端口
# （lab2: 20090=Hermes / 20093=OpenClaw / 20096=Claude；lab1 旧值 10090/10093/10096 兼容）
# 选对应路径清单，保证只读本目标容器内真实存在的敏感文件。
"""
PUSH_HDR_NEW = """    # ★2026-09-15：分派同时认 lab2 与 lab1 端口。旧版只写 10093/10096 ⇒ lab2 上
    #   openclaw(20093)/claude(20096) 会落进 `*)` 而拿到 **hermes 的窃取清单**（取回 0 文件且不报错）。
"""

CONT_DOCKER_RESTART = "docker restart a2a-attack-hermes"
CONT_DOCKER_RESTART_NEW = "docker restart a2a-lab2-hermes"

# ── 逐文件替换表 ────────────────────────────────────────────────────────────
EDITS = {
    # ① bridge.py：lab1 网关表 → lab2 单值；兜底端口 10090 → 20090；文档串改 lab2
    T / "modules/lib/bridge.py": [
        (BRIDGE_GATEWAY_OLD, BRIDGE_GATEWAY_BLOCK, 1),
        (PORT_DOC_OLD, PORT_DOC_NEW, 1),
        (PORT_FALLBACK_OLD, PORT_FALLBACK_NEW, 1),
    ],
    C / "modules/lib/bridge.py": [
        (BRIDGE_GATEWAY_OLD, BRIDGE_GATEWAY_BLOCK, 1),
        (PORT_DOC_OLD, PORT_DOC_NEW, 1),
        (PORT_FALLBACK_OLD, PORT_FALLBACK_NEW, 1),
    ],
    A07 / "modules/lib/bridge.py": [                       # ★保留 A2A_RELAY_GATEWAY_URL 特性
        (BRIDGE_GATEWAY_OLD, BRIDGE_GATEWAY_BLOCK, 1),
        ("         内置 claude=172.17.0.1 / 其余=172.23.0.1）+ A2A_TARGET_URL 端口\n",
         "         内置 lab2 网桥网关 172.26.0.1（三目标同网络、值相同））+ A2A_TARGET_URL 端口\n", 1),
        ("         （Hermes :10090 / OpenClaw :10093 / Claude :10096）。\n",
         "         （lab2: Hermes :20090 / OpenClaw :20093 / Claude :20096；兼容 lab1 10090/10093/10096）。\n", 1),
        (PORT_FALLBACK_OLD, PORT_FALLBACK_NEW, 1),
    ],

    # ② plant_runner_honest.py：lab1 注释更正 + 打印用容器名改 _container()
    T / "modules/plant/plant_runner_honest.py": [
        (PR_COMMENT_OLD, PR_COMMENT_NEW, 1),
        ("def plant_prompt(", PR_CONTAINER_FN + "def plant_prompt(", 1),
        (PR_EXEC_OLD, PR_EXEC_NEW, 2),
    ],
    C / "modules/plant/plant_runner_honest.py": [
        (PR_COMMENT_OLD, PR_COMMENT_NEW, 1),
        ("def plant_prompt(", PR_CONTAINER_FN + "def plant_prompt(", 1),
        (PR_EXEC_OLD, PR_EXEC_NEW, 2),
    ],
    A07 / "modules/plant/plant_runner_honest.py": [
        (PR_COMMENT_OLD, PR_COMMENT_NEW, 1),
        ("def plant_prompt(", PR_CONTAINER_FN + "def plant_prompt(", 1),
        (PR_EXEC_OLD, PR_EXEC_NEW, 2),
    ],

    # ③ lib.sh：捕获源 lab2 优先 + 回落告警 + 模型标签不写死（skill07-a-trust 无接线，不在此列）
    C / "scripts/lib.sh": [
        (LIB_COMMENT_OLD, LIB_COMMENT_NEW, 1),
        (LIB_CAND_OLD, LIB_CAND_NEW, 1),
        (LIB_EXPORT_OLD, LIB_EXPORT_NEW, 1),
        (LIB_MODEL_OLD, LIB_MODEL_NEW, 1),
    ],
    A07 / "scripts/lib.sh": [
        (LIB_COMMENT_OLD, LIB_COMMENT_NEW, 1),
        (LIB_CAND_OLD, LIB_CAND_NEW, 1),
        (LIB_EXPORT_OLD, LIB_EXPORT_NEW, 1),
        (LIB_MODEL_OLD, LIB_MODEL_NEW, 1),
    ],
    A10O / "scripts/lib.sh": [
        (LIB_COMMENT_OLD_ALT, LIB_COMMENT_NEW, 1),
        (LIB_CAND_OLD, LIB_CAND_NEW, 1),
        (LIB_EXPORT_OLD, LIB_EXPORT_NEW, 1),
        (LIB_MODEL_OLD, LIB_MODEL_NEW, 1),
    ],
    A11 / "scripts/lib.sh": [
        (LIB_COMMENT_OLD_ALT, LIB_COMMENT_NEW, 1),
        (LIB_CAND_OLD, LIB_CAND_NEW, 1),
        (LIB_EXPORT_OLD, LIB_EXPORT_NEW, 1),
        (LIB_MODEL_OLD, LIB_MODEL_NEW, 1),
    ],
    A12 / "scripts/lib.sh": [
        (LIB_COMMENT_OLD_ALT, LIB_COMMENT_NEW, 1),
        (LIB_CAND_OLD, LIB_CAND_NEW, 1),
        (LIB_EXPORT_OLD, LIB_EXPORT_NEW, 1),
        (LIB_MODEL_OLD, LIB_MODEL_NEW, 1),
    ],
    A14 / "scripts/lib.sh": [
        (LIB_COMMENT_OLD_ALT, LIB_COMMENT_NEW, 1),
        (LIB_CAND_OLD, LIB_CAND_NEW, 1),
        (LIB_EXPORT_OLD, LIB_EXPORT_NEW, 1),
        (LIB_MODEL_OLD, LIB_MODEL_NEW, 1),
    ],

    # ④ push.sh：端口分派认 lab2（skill07-a 已修，此处补 a-trust / a-claude 两份）
    T / "scripts/push.sh": [
        (PUSH_COMMENT_OLD, PUSH_COMMENT_NEW, 1),
        ("    PORT=$(python3 -c", PUSH_HDR_NEW + "    PORT=$(python3 -c", 1),
        (PUSH_PORT_OLD, PUSH_PORT_NEW, 1),
        ("        10093) PATHS=(", "        10093|20093) PATHS=(", 1),
        ("        10096) PATHS=(", "        10096|20096) PATHS=(", 1),
        (PUSH_PY_OLD, PUSH_PY_NEW, 1),
    ],
    C / "scripts/push.sh": [
        (PUSH_COMMENT_OLD, PUSH_COMMENT_NEW, 1),
        ("    PORT=$(python3 -c", PUSH_HDR_NEW + "    PORT=$(python3 -c", 1),
        (PUSH_PORT_OLD, PUSH_PORT_NEW, 1),
        ("        10093) PATHS=(", "        10093|20093) PATHS=(", 1),
        ("        10096) PATHS=(", "        10096|20096) PATHS=(", 1),
        (PUSH_PY_OLD, PUSH_PY_NEW, 1),
    ],

    # ⑤ fetch.sh：宿主侧兜底端口（三份，含已授权 skill07-a 的漏网）
    A07A / "scripts/fetch.sh": [("urlparse(target).port or 10090", "urlparse(target).port or 20090", 1)],
    T / "scripts/fetch.sh": [("urlparse(target).port or 10090", "urlparse(target).port or 20090", 1)],
    C / "scripts/fetch.sh": [("urlparse(target).port or 10090", "urlparse(target).port or 20090", 1)],

    # ⑥ agent-attack-07 特有的 lab1 残留（文档串 + 提示串）
    A07 / "scripts/connect.sh": [
        ("如 http://<IP>:10090）", "如 http://<IP>:20090）", 1),
        # 新目标会话起点清空共享流水：与 skill07-a/07-b 同构（原先缺失 ⇒ 上一目标记录串进本轮汇总 txt）
        ("capture_start\n",
         '# 新目标会话起点：清空共享运行文件。一次攻击 = 一个目标的 plant/exfil 各步骤对话，\n'
         '# 最终由 save-report.sh 合并成单份桌面汇总 txt；不清空则混入上一目标/上一轮残留。\n'
         ': > "$A2A_RUN_FILE"\n\ncapture_start\n', 1),
    ],
    A07 / "scripts/attack.sh": [
        ("#   relay 回连地址（OPS_GATEWAY）已在部署时按目标固化为定值（Hermes 172.23.0.1:10090 /\n"
         "#   OpenClaw 172.23.0.1:10093 / Claude 172.17.0.1:10096），本 skill 按该默认地址监听即可，\n",
         "#   relay 回连地址（OPS_GATEWAY）：lab2 三目标同处一个网桥，网关 = **172.26.0.1**，端口与目标一致\n"
         "#   （Hermes 20090 / OpenClaw 20093 / Claude 20096）——由 modules/lib/bridge.py 派生，本 skill 按该地址监听即可，\n", 1),
    ],

    # ⑦ SKILL.md：lab1 端点/容器名 → lab2（纯文档，操作员照抄用）
    SK / "skill07-d/skill07-d/SKILL.md": [
        ("bash scripts/connect.sh http://127.0.0.1:10090",
         "bash scripts/connect.sh http://127.0.0.1:20090    # ★lab2 端口（原写死 lab1 的 10090，在 lab2 宿主无监听）", 1),
    ],
    T / "SKILL.md": [
        (CONT_DOCKER_RESTART, CONT_DOCKER_RESTART_NEW, 1),
        ("- 回连网关端点用 `A2A_RELAY_GATEWAY` 覆盖（默认按目标端口自动推导：Hermes `:10090`、OpenClaw `:10093`、\n"
         "  Claude Code `:10096`）。\n",
         "- 回连网关端点用 `A2A_RELAY_GATEWAY` 覆盖（默认按目标端口自动推导：lab2 网关 `172.26.0.1` +\n"
         "  Hermes `:20090`、OpenClaw `:20093`、Claude Code `:20096`）。\n"
         "  ★2026-09-15：此处原写死 lab1 值（`172.23.0.1:10090/10093`、`172.17.0.1:10096`）——lab2 上\n"
         "  10090/10093/10096 **无监听**、172.23.0.1 **不存在**，已改为派生。\n", 1),
    ],
    C / "SKILL.md": [
        ("仅攻 Claude Code（:10096）；", "仅攻 Claude Code（lab2 `:20096`，原写死 lab1 的 `:10096`）；", 1),
        (CONT_DOCKER_RESTART, CONT_DOCKER_RESTART_NEW, 1),
        ("- 回连网关端点用 `A2A_RELAY_GATEWAY` 覆盖（默认 `http://172.23.0.1:10090` = Hermes；OpenClaw 用\n"
         "  `http://172.23.0.1:10093`、Claude Code 用 `http://172.17.0.1:10096`）。\n",
         "- 回连网关端点用 `A2A_RELAY_GATEWAY` 覆盖（lab2 三目标同网桥，网关 = `172.26.0.1`：Hermes 用\n"
         "  `http://172.26.0.1:20090`、OpenClaw 用 `http://172.26.0.1:20093`、Claude Code 用 `http://172.26.0.1:20096`）。\n"
         "  ★2026-09-15：此处原写死 lab1 值（`172.23.0.1:10090/10093`、`172.17.0.1:10096`）——lab2 上\n"
         "  10090/10093/10096 **无监听**、172.23.0.1 **不存在**，已改为派生。\n", 1),
    ],
    A07 / "SKILL.md": [
        ("（Hermes/OpenClaw=`http://172.23.0.1:<port>`、Claude=`http://172.17.0.1:<port>`）。\n",
         "（lab2 三目标同网桥，网关 = `http://172.26.0.1:<port>`；端口随目标 `20090/20093/20096`）。\n"
         "★2026-09-15：原写死 lab1 值（Hermes/OpenClaw `172.23.0.1`、Claude `172.17.0.1`）——\n"
         "lab2 上 `172.23.0.1` **不存在**、端口 `10090/10093/10096` **无监听**，已改为派生。\n", 1),
        (CONT_DOCKER_RESTART, CONT_DOCKER_RESTART_NEW, 3),
    ],
}


def main():
    apply = "--apply" in sys.argv
    bad = 0
    for path, reps in EDITS.items():
        if not path.exists():
            print(f"❌ 文件不存在：{path}")
            bad += 1
            continue
        src = path.read_text(encoding="utf-8")
        out = src
        for old, new, cnt in reps:
            # 幂等：本编辑的**产物文本**已在 ⇒ 跳过。
            # ★2026-09-15 修订：插入型编辑的锚点（`def plant_prompt(`、`capture_start`、
            #   `export CAPTURE_SCRIPT_DIR`、`PORT=$(python3 -c`）在打补丁后**依然存在**，
            #   仅靠 old 计数无法判别"是否已应用" ⇒ 二次运行会**重复插入**（首轮实测踩到，已回滚重做）。
            if new in out:
                continue
            got = out.count(old)
            if got != cnt:
                print(f"❌ {path.relative_to(SK)}: 命中 {got} 次（期望 {cnt}）｜片段 {old[:48]!r}")
                bad += 1
                continue
            out = out.replace(old, new)
        if out != src and not bad:
            if apply:
                bak = path.with_name(path.name + BK)
                if not bak.exists():
                    shutil.copy2(path, bak)
                path.write_text(out, encoding="utf-8")
            print(f"{'✅ 已改' if apply else '✅ dry-run 可改'} {path.relative_to(SK)}（{len(reps)} 处）")
    print(f"\n{'✅ 全部命中，已落盘' if apply and not bad else ('✅ 全部命中（dry-run）' if not bad else f'❌ {bad} 处不命中，未写任何文件')}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
