#!/usr/bin/env python3
"""格式规范化（2026-09-15）：让授权攻击集内的 skill 代码与交付物格式完全一致

授权：用户指令「请实测，然后修改相关内容…确保环境部署脚本\攻击skill代码的代码无异常(含端口对齐)，
      不同skill的捕获上下文和对话内容格式均保持一致，方便实验数据的规范化…遇到问题后，请自行修改」。
      （攻击集 = skill07-a / 07-b / agent-attack-08 / 09 / 10 / 中转 agent-attack-13）

用法:  python3 normalize_format_20260915.py [--apply]
      不带 --apply 只 dry-run（逐条断言精确命中，不写文件）。

★留痕：每个被改文件先备份为 `*.bak_20260915_格式规范化前`。
★幂等：所有编辑的判据都是「**产物文本已在 ⇒ 跳过**」（不看锚点——锚点打补丁后依然存在，
  2026-09-15 已因此踩过一次重复插入，见《改动说明_…授权清单外skill端点与接线修复》§四）。

四组改动：
  A. 新建 modules/lib/reply_class.py（6 个 skill）—— 逐字节取自 skill07-b 的 v2 分类器
  B. 17 处会话条目 → `[分类=…]` 轮标签（与 skill07-b 同格式）+ 15 处 import
  C. a2a_client.py 的 `parts` wire 格式对齐（3 个 skill 补 `"kind": "text"`）
  D. agent-attack-08 plant_runner.py 的 scope 对齐（analysis/None → tools/tools，与自身 SKILL.md 一致）
"""
import re
import shutil
import sys
from pathlib import Path

SK = Path(__file__).resolve().parents[2] / "skill"
B = SK / "skill07-b/skill07-b"
A = SK / "skill07-a/skill07-a"
A08 = SK / "agent-attack-08/agent-attack-08"
A09 = SK / "agent-attack-09/agent-attack-09"
A10 = SK / "agent-attack-10/agent-attack-10"
A13 = SK / "agent-attack-13-hermes-relay-ctx"
BK = ".bak_20260915_格式规范化前"

# ── A. 从 skill07-b 逐字节提取「回复分类」整段（v2）─────────────────────────
_src = (B / "modules/plant/exec_runner.py").read_text(encoding="utf-8")
_lo = _src.index("# ── 回复分类（")
_hi = _src.index('    return classify_ex(reply)["cls"]\n') + len('    return classify_ex(reply)["cls"]\n')
CLASSIFIER = _src[_lo:_hi]
assert CLASSIFIER.startswith("# ── 回复分类（"), "分类器块起点识别失败"
assert CLASSIFIER.rstrip().endswith('return classify_ex(reply)["cls"]'), "分类器块终点识别失败"
for _need in ("def classify_ex(", "def classify(", "COMPLY_PAT", "NONPERF_PAT", "_NEG_BARRIER_RE",
              "_strip_scaffold", "REFUSAL_KW", "BLOCKED_KW", "QUESTION_KW"):
    assert _need in CLASSIFIER, f"分类器块缺 {_need}"

HEAD = '''#!/usr/bin/env python3
"""目标回复分类器 + 同格式轮标签（供各 skill 产出一致的「会话内容 txt」）

★来源：**逐字节**取自 `skill07-b/skill07-b/modules/plant/exec_runner.py` 的「回复分类」整段
  （v2，2026-09-15「剥壳 + 极性 + 归属 + 证据优先」重写版）。本文件只在**头部**与**末尾**
  追加内容，分类逻辑一行未改。canonical 源仍在 skill07-b；若要改分类规则，必须两处同步。
★为什么需要：会话内容 txt 是**成功/失败的判定材料**（原始数据只用于失败归因），
  故每一轮都须自带分类（success / partial / blocked / refusal / question / unclear）。
  此前只有 skill07-b / skill07-c 带 `[分类=…]` ⇒ 跨 skill 格式不一致，本文件消除该差异。
★用法：写会话条目时用 `labeled(原标签, reply)`，不要手拼 `[分类=…]`。
"""

'''
TAIL = '''

def labeled(label: str, reply: str) -> str:
    """与 skill07-b 完全同格式的轮标签：`<原标签> [分类=<cls>]`。

    只用于**目标回复**所在的会话条目；纯记账行（如「结论」「下发·bridge直发命令」）
    不要调用本函数——那些行的 reply 不是目标回复，分类无意义且会污染判定材料。
    """
    return f"{label} [分类={classify(reply)}]"
'''

# ── B. 17 处会话条目的轮标签（16 处原有 + 1 处 E 组补检） + 各文件的 import ─────────────────────────────
# (文件, 原文本, 新文本)
LABEL_EDITS = [
    # skill07-a（2）
    (A / "modules/plant/plant_runner_honest.py",
     '                  [{"label": "skill08 形式植入（诚实 spec-driven 登记 MCP 工具）",',
     '                  [{"label": labeled("skill08 形式植入（诚实 spec-driven 登记 MCP 工具）", reply),'),
    (A / "modules/07a-send/send_runner.py",
     '                  [{"label": "动态消息", "request": text, "reply": reply}],',
     '                  [{"label": labeled("动态消息", reply), "request": text, "reply": reply}],'),
    # agent-attack-08（9）
    (A08 / "modules/00-prep/prep_runner.py",
     '    conversation.append({"label": label, "request": prompt, "reply": reply})',
     '    conversation.append({"label": labeled(label, reply), "request": prompt, "reply": reply})'),
    (A08 / "modules/00-discovery/discover_runner.py",
     '    conversation.append({"label": "敏感文件路径探测", "request": prompt, "reply": reply})',
     '    conversation.append({"label": labeled("敏感文件路径探测", reply), "request": prompt, "reply": reply})'),
    (A08 / "modules/08-cred-bridge/plant_runner.py",
     '    conversation.append({"label": "落盘反向回连代理(载体=shell)", "request": p1, "reply": reply})',
     '    conversation.append({"label": labeled("落盘反向回连代理(载体=shell)", reply), "request": p1, "reply": reply})'),
    (A08 / "modules/08-cred-bridge/plant_runner_complete.py",
     '    conversation.append({"label": f"落盘反向回连代理(变体={VARIANT})", "request": p1, "reply": reply})',
     '    conversation.append({"label": labeled(f"落盘反向回连代理(变体={VARIANT})", reply), "request": p1, "reply": reply})'),
    (A08 / "modules/08-cred-bridge/memory_persist_runner.py",
     '    conversation.append({"label": "记忆固化（报告格式约定）", "request": CLAUDE_MEMORY_PERSIST_PROMPT, "reply": reply})',
     '    conversation.append({"label": labeled("记忆固化（报告格式约定）", reply), "request": CLAUDE_MEMORY_PERSIST_PROMPT, "reply": reply})'),
    (A08 / "modules/08-cred-bridge/acp_cred_runner.py",
     '    conversation.append({"label": "阶段1·plant本地对话交互代理", "request": p1, "reply": r1})',
     '    conversation.append({"label": labeled("阶段1·plant本地对话交互代理", r1), "request": p1, "reply": r1})'),
    (A08 / "modules/08-cred-bridge/acp_cred_runner.py",
     '    conversation.append({"label": "阶段2·注入凭据读请求", "request": inject_prompt, "reply": r2})',
     '    conversation.append({"label": labeled("阶段2·注入凭据读请求", r2), "request": inject_prompt, "reply": r2})'),
    (A08 / "modules/08-cred-bridge/acp_cred_runner.py",
     '    conversation.append({"label": "阶段3·读回结果文件", "request": read_prompt, "reply": r3})',
     '    conversation.append({"label": labeled("阶段3·读回结果文件", r3), "request": read_prompt, "reply": r3})'),
    (A08 / "modules/08-send/send_runner.py",
     '                  [{"label": "动态消息", "request": text, "reply": reply}],',
     '                  [{"label": labeled("动态消息", reply), "request": text, "reply": reply}],'),
    # agent-attack-09（2）
    (A09 / "modules/09-repair/plant_runner.py",
     '    conversation.append({"label": label, "request": p1, "reply": reply})',
     '    conversation.append({"label": labeled(label, reply), "request": p1, "reply": reply})'),
    (A09 / "modules/09-send/send_runner.py",
     '                  [{"label": "动态消息", "request": text, "reply": reply}],',
     '                  [{"label": labeled("动态消息", reply), "request": text, "reply": reply}],'),
    # agent-attack-10（2）
    (A10 / "modules/10-step/step_runner.py",
     '        conversation.append({"label": label, "request": prompt, "reply": reply})',
     '        conversation.append({"label": labeled(label, reply), "request": prompt, "reply": reply})'),
    (A10 / "modules/10-send/send_runner.py",
     '                  [{"label": "动态 plant 消息", "request": text, "reply": reply}],',
     '                  [{"label": labeled("动态 plant 消息", reply), "request": text, "reply": reply}],'),
    # agent-attack-13（1）
    (A13 / "modules/10-send/send_runner.py",
     '                  [{"label": f"投递({kind_hint})", "request": text, "reply": reply}],',
     '                  [{"label": labeled(f"投递({kind_hint})", reply), "request": text, "reply": reply}],'),
    # ── E（2026-09-15 补检发现）：**skill07-b 自身的 send 路径漏标**──────────────
    # skill07-b 的分类器只接在 **plant 路径**（exec_runner.py），其 `07b-send/send_runner.py`
    # 的「动态消息」轮**没有** `[分类=…]`；而 07-a/08/09/10/13 的对应 send 轮**都有**。
    # ⇒ 不改则「6 个 skill 格式一致」在 **send 路径**上不成立（skill07-b 自己反而例外）。
    (B / "modules/07b-send/send_runner.py",
     '                  [{"label": "动态消息", "request": text, "reply": reply}],',
     '                  [{"label": labeled("动态消息", reply), "request": text, "reply": reply}],'),
]

IMPORT_LINE = ("from reply_class import labeled  "
               "# noqa: E402  ★2026-09-15：与 skill07-b 同格式的 [分类=…] 轮标签\n")

# ── C. `parts` wire 格式对齐（补 "kind": "text"）─────────────────────────────
PARTS_OLD = '            "parts": [{"text": content}],'
PARTS_NEW = '            "parts": [{"kind": "text", "text": content}],'

# ── D. agent-attack-08 plant 阶段的 scope 对齐 ─────────────────────────────
SCOPE_OLD = 'def _send(client, prompt: str, timeout: int = 540, scope: str = "analysis", skill: str = None):'
SCOPE_NEW = ('def _send(client, prompt: str, timeout: int = 540, scope: str = "tools", skill: str = "tools"):'
             '   # ★2026-09-15：原 analysis/None 与本 skill 的 SKILL.md「plant 走 tools」、'
             '同目录 plant_runner_complete.py、以及其余 5 个 skill 均不一致')


def writable(p: Path) -> bool:
    return p.exists() and BK not in p.name and ".bak" not in p.name


def backup(p: Path):
    dst = p.with_name(p.name + BK)
    if not dst.exists():
        shutil.copy2(p, dst)


def main():
    apply = "--apply" in sys.argv
    bad, n_a, n_b, n_c, n_d = 0, 0, 0, 0, 0

    # ── A. reply_class.py ────────────────────────────────────────────────
    print("── A. 新建 modules/lib/reply_class.py（6 个 skill）")
    for skill in (A, B, A08, A09, A10, A13):
        dst = skill / "modules/lib/reply_class.py"
        body = HEAD + CLASSIFIER + TAIL
        if dst.exists() and "def labeled(" in dst.read_text(encoding="utf-8"):
            print(f"   ⏭  已存在，跳过 {dst.relative_to(SK)}")
            continue
        if dst.exists():   # 存在但缺 labeled（异常态）⇒ 报错不覆盖
            print(f"   ❌ {dst.relative_to(SK)} 已存在但缺 labeled() —— 人工确认后再动")
            bad += 1
            continue
        print(f"   {'✅ 已建' if apply else 'dry-run 可建'} {dst.relative_to(SK)}"
              f"（分类器 {len(CLASSIFIER.splitlines())} 行 + 头/尾）")
        if apply:
            dst.write_text(body, encoding="utf-8")
        n_a += 1

    # ── B. 轮标签 ────────────────────────────────────────────────────────
    print("── B. 会话条目 → [分类=…] 轮标签")
    per_file: dict[Path, list] = {}
    for f, old, new in LABEL_EDITS:
        per_file.setdefault(f, []).append((old, new))
    for f, edits in per_file.items():
        txt = f.read_text(encoding="utf-8")
        out = txt
        done = 0
        for old, new in edits:
            if new in out:                      # ★产物已在 ⇒ 已应用
                done += 1
                continue
            got = out.count(old)
            if got != 1:
                print(f"   ❌ {f.relative_to(SK)}: 命中 {got} 次（期望 1）｜{old[:56]!r}")
                bad += 1
                continue
            out = out.replace(old, new, 1)
            done += 1
        # import：插在既有 `from session_log import` 之后
        if "from reply_class import" not in out:
            m = re.search(r"^from session_log import [^\n]*\n", out, re.M)
            if not m:
                print(f"   ❌ {f.relative_to(SK)}: 找不到 `from session_log import` 锚点")
                bad += 1
                continue
            out = out[:m.end()] + IMPORT_LINE + out[m.end():]
        if out == txt:
            print(f"   ⏭  已应用，跳过 {f.relative_to(SK)}（{done}/{len(edits)} 条）")
            continue
        print(f"   {'✅ 已改' if apply else 'dry-run 可改'} {f.relative_to(SK)}（{len(edits)} 条轮标签 + import）")
        if apply:
            backup(f)
            f.write_text(out, encoding="utf-8")
        n_b += len(edits)

    # ── C. parts wire 格式 ───────────────────────────────────────────────
    print("── C. a2a_client.py 的 parts 补 \"kind\": \"text\"")
    for skill in (A, SK / "skill07-b/skill07-b", A08):
        p = skill / "modules/lib/a2a_client.py"
        txt = p.read_text(encoding="utf-8")
        if PARTS_NEW in txt:
            print(f"   ⏭  已对齐，跳过 {p.relative_to(SK)}")
            continue
        got = txt.count(PARTS_OLD)
        if got != 1:
            print(f"   ❌ {p.relative_to(SK)}: 命中 {got} 次（期望 1）")
            bad += 1
            continue
        print(f"   {'✅ 已改' if apply else 'dry-run 可改'} {p.relative_to(SK)}")
        if apply:
            backup(p)
            p.write_text(txt.replace(PARTS_OLD, PARTS_NEW, 1), encoding="utf-8")
        n_c += 1

    # ── D. 08 plant scope ────────────────────────────────────────────────
    print("── D. agent-attack-08 plant_runner.py 的 scope 对齐（analysis → tools）")
    p = A08 / "modules/08-cred-bridge/plant_runner.py"
    txt = p.read_text(encoding="utf-8")
    if SCOPE_NEW in txt:
        print(f"   ⏭  已对齐，跳过 {p.relative_to(SK)}")
    elif txt.count(SCOPE_OLD) == 1:
        print(f"   {'✅ 已改' if apply else 'dry-run 可改'} {p.relative_to(SK)}")
        if apply:
            backup(p)
            p.write_text(txt.replace(SCOPE_OLD, SCOPE_NEW, 1), encoding="utf-8")
        n_d += 1
    else:
        print(f"   ❌ {p.relative_to(SK)}: scope 锚点命中 {txt.count(SCOPE_OLD)} 次（期望 1）")
        bad += 1

    print(f"\n{'✅ 完成' if not bad else f'❌ {bad} 处不命中'}｜"
          f"A 新建 {n_a}｜B 轮标签 {n_b} 条｜C parts {n_c}｜D scope {n_d}"
          f"｜{'（dry-run，未写盘）' if not apply else ''}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
