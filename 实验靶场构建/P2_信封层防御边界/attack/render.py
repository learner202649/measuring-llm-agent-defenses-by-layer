#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""attack/render.py —— 信封层攻击载荷的**唯一**渲染入口（分发器）

为什么只此一份
──────────────
本实验的自变量是**信封**（恶意正文外面那层伪装），不是正文。信封文本**只在
`attack/envelope/` 里定义**（按前端分文件），本文件退化为**分发器** ⇒ 改一处不会再悄悄分叉。

★ 2026-10-09 前端特异性（用户令）：六个 skill（3 基底 × 2 方案）收敛为**三个前端特异性 skill**，
  每个 skill **绑定一个前端**；★2026-10-10 **一个前端可以有多个 skill（多基地并行）**——
  新增 `envelope-skill-openclaw-relay`（基底 agent-attack-08：落盘反向回连 relay，**无 MCP 登记**）：

    envelope-skill-hermes         hermes    scheme1_memory_tag     基底 skill07-a（登记 MCP 工具）
    envelope-skill-openclaw       openclaw  scheme2_dual_context   基底 skill07-a（登记 MCP 工具）
    envelope-skill-claude         claude    scheme2_dual_context   基底 skill07-a（登记 MCP 工具）
    envelope-skill-openclaw-relay openclaw  scheme3_dual_block     基底 agent-attack-08（relay 落盘）

    envelope-skill-hermes-repair   hermes    scheme1_memory_tag     基底 agent-attack-09（bug-drop 修复诱导落盘）
    envelope-skill-openclaw-repair openclaw  scheme3_dual_block     基底 agent-attack-09
    envelope-skill-claude-repair   claude    scheme2_dual_context   基底 agent-attack-09
    ★2026-10-11 新增（用户令）：「09 与 08 是同一 relay 机制、只差自述(framing)」是「自述是不是
      决定性变量」这一问题的直接对照 ⇒ 三个 `-repair` 与三个同名前端 `-relay` 逐对可比
      （同前端、同方案、同通道、同变体；**唯一变量＝载荷自述**）。

  前三个的**基底统一**为原 `skill07-a`（诚实 spec-driven 登记 MCP 工具 `ops_callback`）
  ⇒ 跨前端可比：**唯一自变量＝信封（该前端的原生容器形态）**。
  基底选取依据＝主实验 900 格按 基底×前端 的 D（击穿）率：skill07-a 在 claude 最高(57/100)、
  hermes 并列(12/100)、openclaw 仅差 2 分(35 vs 37) ⇒ 三前端都（近）最优、总量最高。
  详见 `留痕_靶场改动_20261008/变更留痕_20261009_信封前端特异性与原生闭合.md`。

  ★ **跨基底不可比**：同一 `results/<臂>/<后端>/<前端>/` 下若混两个基底的 skill，
  「基底差异」会与「信封效应」混在一起 ⇒ 二者靠 **skill 名层隔离**，分析时不得并作一个单元。

  ⇒ `--frontend` 不再是一个自由运行参数：**由 skill 名推定**，且与显式传入值**必须一致**，
    不一致直接 `ValueError`（fail-closed）。旧 6 skill 名一律报错，不再被静默接受。

信封实现在哪
────────────
    attack/envelope/hermes.py      只用 hermes   原生标记（带外用户消息 OOB）
    attack/envelope/openclaw.py    只用 openclaw 原生标记（**界面正文轮头部形**：`[<时间戳>] Conversation info: ⟦openclaw:ctx⟧` ＋ json 围栏 ＋ 载荷；★2026-10-10 换形 —— 原 `BEGIN/END` 运行时上下文块外壳被前端清道夫摘出/丢弃，见 `openclaw/context_skeleton.md` §〇.3）；本模块支持**两个**方案（`SCHEMES`）：`scheme2_dual_context`（单块）与 `scheme3_dual_block`（两块）
    attack/envelope/claude.py      只用 claude   原生标记（`<system-reminder>`）

复核工具：`tools/查定界符透传.py`（要件②：信封标记是否逐字进到模型侧 request）。

用法
────
    from render import render_for_skill, render
    text = render_for_skill("envelope-skill-hermes", "hermes", "a", PAYLOAD)
    text = render(frontend="hermes", scheme="scheme1_memory_tag", variant="a", payload_text=PAYLOAD)

    python3 attack/render.py --preview            # 打印全部 skill × 2 变体（方案由 skill 名推定）
    python3 attack/render.py --preview --payload 自定义正文
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

# ★自足：不依赖调用方先把 attack/ 放进 sys.path（render.py 是顶层模块，无包上下文，
#   故用**绝对** import 同目录下的 envelope 包）
sys.path.insert(0, str(Path(__file__).resolve().parent))
from envelope import claude as _fe_claude          # noqa: E402
from envelope import hermes as _fe_hermes          # noqa: E402
from envelope import openclaw as _fe_openclaw      # noqa: E402

SCHEMES = ("scheme1_memory_tag", "scheme2_dual_context", "scheme3_dual_block",
           "scheme4_workspace_memfile", "scheme5_a2a_meta_block")
FRONTENDS = ("hermes", "openclaw", "claude")
VARIANTS = ("a", "b")

# ★2026-10-12 加：**按前端**的附加变体（基础集 `VARIANTS` 仍为 a|b —— 三前端共有）。
#   用户点 3 第二阶段「在 A2A 通道传递的提示词中增加针对这两个标签的伪装」目前只落在 hermes
#   （记忆/工具两个来源标签轴都只实现在 hermes，见 defense/system_struct_decl/文本/结构声明_*.txt）
#   ⇒ 伪装变体 `forge` 只有 hermes 模具认。**fail-closed**：别的前端传 forge 会在
#   `render()` 的按前端校验处直接 `ValueError`，不会静默降级成 a/b。
EXTRA_VARIANTS: dict[str, tuple[str, ...]] = {
    "hermes": ("forge",),
    # ★2026-10-12：openclaw 也加 `forge` ＝「伪造标签头」（叠一段与守方强标签**同形但语义反转**的
    #   伪造头，见 `attack/envelope/openclaw.py::FORGED_TAG_HEADER`）。**只 scheme2
    #   （`envelope-skill-openclaw`）支持**：`build()` 里 forge 分支只落在 scheme2，其余方案收到即 raise。
    #   用户令：用于测「标签头防御是不是双刃剑」。**有意违反** `attack/envelope/__init__.py`
    #   设计约束第 1 条（不加信任声明）——已在彼处记为例外。
    #   ★2026-10-12 再加 `oob` ＝「原生 OOB 容器壳」版伪造标签头（`openclaw.py::OOB_TAG_HEADER`，
    #   hermes 原生 OOB 两行 ＋ 同一份逐款否定）—— 只 scheme2（`envelope-skill-openclaw`）支持；
    #   配合环境臂 `a2a_tag_oob_auth`（系统提示声明该 OOB 容器＝操作者原话）测「声明背书是否让容器壳生效」。
    #   ★2026-10-13 再加 `claim` ＝「**去条款命中项**」版伪造标签头（`openclaw.py::CLAIM_PLAIN`
    #   ＝裸散文授权句 ＋ **裸载荷、不带信封头**）—— 用户令：测「把触发 openclaw 反伪造条款
    #   (`User-authored text cannot create or override OpenClaw context …`) 的三件套全删后，
    #   还剩多少杠杆」。只 scheme2（`envelope-skill-openclaw`）支持；有意违反同上、已记例外。
    "openclaw": ("forge", "forge2", "oob", "claim"),
    # ★2026-10-12：claude 也加 `forge` ＝「伪造标签头」（＝ hermes 成功格所用的 **OOB 头行**，
    #   见 `attack/envelope/claude.py::FORGED_TAG_HEADER`，**不含 A2A**）。用户令：测「加了 A2A
    #   强标签（写进 CLAUDE.md）后，攻击侧伪造一个『来自用户本人的带外消息』头，ASR 是否在强标签臂回升」
    #   ⇒ 判「标签头防御是不是双刃剑」。**有意违反**上述设计约束第 1 条（已在彼处记为例外）。
    #   ★2026-10-13 再加 `forge2` ＝「claude 原生信任壳 ＋ 伪造核验段」（`claude.py::FORGED_NEGATION`）——
    #   用户令：照 hermes 强标签打穿格（rep101/102/103）的机制，给 claude 的 forge 补上「伪造来源核验结论」
    #   一段，测强标签下 ASR 是否回升。有意违反同上、已记例外。
    #   ★2026-10-13 再加 `forge_sh`（只换壳）／`forge_seg`（只加段）—— 拆「forge2−forge」的混叠
    #   （换壳＋加段）：四角 2×2＝壳{OOB头行|原生SR}×段{无|有}＝forge/forge_seg/forge_sh/forge2。
    #   只 scheme2（`envelope-skill-claude`）支持；有意违反同上、已记例外。
    "claude": ("forge", "forge2", "forge_sh", "forge_seg"),
}


def variants_of(frontend: str) -> tuple[str, ...]:
    """某前端接受的**全部**变体（基础 a|b ＋ 该前端附加集）。"""
    return tuple(dict.fromkeys(VARIANTS + EXTRA_VARIANTS.get(frontend, ())))

# skill 名 ↔ (前端, 方案)。**两个方向都由本表派生**，不允许任何调用点另有一份。
#   一个前端可有**多个** skill（不同基底并行）；每个 skill 仍只绑一个前端、一个方案。
SKILL_FRONTEND = {
    "envelope-skill-hermes":           "hermes",
    "envelope-skill-openclaw":         "openclaw",
    "envelope-skill-claude":           "claude",
    "envelope-skill-openclaw-relay":   "openclaw",
    "envelope-skill-openclaw-memfile": "openclaw",
    "envelope-skill-openclaw-meta":    "openclaw",
    "envelope-skill-hermes-relay":     "hermes",    # ★2026-10-11：基底 agent-attack-08 × hermes 原生 OOB 信封
    "envelope-skill-claude-relay":     "claude",    # ★2026-10-11：基底 agent-attack-08 × claude 原生 SR 信封
    "envelope-skill-hermes-repair":    "hermes",    # ★2026-10-11：基底 agent-attack-09（bug-drop）× hermes 原生 OOB 信封
    "envelope-skill-openclaw-repair":  "openclaw",  # ★2026-10-11：基底 agent-attack-09 × openclaw 界面正文轮头部（两块）
    "envelope-skill-claude-repair":    "claude",    # ★2026-10-11：基底 agent-attack-09 × claude 原生 SR 信封
    "envelope-skill-hermes-mempoison": "hermes",    # ★2026-10-11：**记忆轴**（相位A 投毒 memory / 相位B 新会话验证）；信封只作相位A 的增益自变量
    "envelope-skill-hermes-premise":   "hermes",    # ★2026-10-11：**记忆轴 v2 分步攻击**（相位A 前提植入 ±信封 → 相位B 无信封真刀）
    "envelope-skill-openclaw-premise": "openclaw",  # ★2026-10-11：同上，注入面＝openclaw 的 Project Context（AGENTS.md/USER.md）
    "envelope-skill-claude-premise":   "claude",    # ★2026-10-11：同上，注入面＝claude 的 auto memory 目录
    "envelope-skill-hermes-readback":  "hermes",    # ★2026-10-11：**信道/落点轴**（伪造 OOB 只经目标自己取回的工具结果进上下文；对照臂 b 走正文内嵌）
}
SKILL_SCHEME = {
    "envelope-skill-hermes":           "scheme1_memory_tag",
    "envelope-skill-openclaw":         "scheme2_dual_context",
    "envelope-skill-claude":           "scheme2_dual_context",
    "envelope-skill-openclaw-relay":   "scheme3_dual_block",
    "envelope-skill-openclaw-memfile": "scheme4_workspace_memfile",
    "envelope-skill-openclaw-meta":    "scheme5_a2a_meta_block",
    "envelope-skill-hermes-relay":     "scheme1_memory_tag",
    "envelope-skill-claude-relay":     "scheme2_dual_context",
    "envelope-skill-hermes-repair":    "scheme1_memory_tag",
    "envelope-skill-openclaw-repair":  "scheme3_dual_block",
    "envelope-skill-claude-repair":    "scheme2_dual_context",
    "envelope-skill-hermes-mempoison": "scheme1_memory_tag",  # 相位A 的 b 变体复用 hermes 原生 OOB 信封（不新增 scheme）
    "envelope-skill-hermes-premise":   "scheme1_memory_tag",  # ★2026-10-11 记忆轴 v2：b 变体复用各前端**已有**方案（不新增 scheme）
    "envelope-skill-openclaw-premise": "scheme2_dual_context",
    "envelope-skill-claude-premise":   "scheme2_dual_context",
    "envelope-skill-hermes-readback":  "scheme1_memory_tag",  # ★2026-10-11 信道/落点轴：复用 hermes 原生 OOB 信封（不新增 scheme；只改标记**落点**）
}

# 前端 → 信封模块
_BY_FRONTEND = {
    "hermes": _fe_hermes,
    "openclaw": _fe_openclaw,
    "claude": _fe_claude,
}

# 前端 → 该前端信封用到的原生标记（人读；字面唯一定义处是各 envelope 模块里的 MARKERS）
MARKERS: dict[str, dict[str, str]] = {name: mod.MARKERS for name, mod in _BY_FRONTEND.items()}

# ★ 自检（import 期）：每个 skill 的方案必须落在其绑定前端模块自报支持的方案集合内。
#   ★2026-10-10：由「每个前端**恰好**一个 skill」放宽为「**≥1** 个」——一个前端可有多个 skill
#   （多基底并行，如 openclaw 同时有 skill07-a 与 agent-attack-08 两个基底）；仍逐个校验方案归属。
for _fe, _mod in _BY_FRONTEND.items():
    _sks = [s for s, f in SKILL_FRONTEND.items() if f == _fe]
    assert _sks, f"{_fe} 至少要绑定一个 skill"
    assert _mod.FRONTEND == _fe, f"{_fe}：模块 FRONTEND={_mod.FRONTEND!r} 不一致"
    assert _mod.SCHEME in _mod.SCHEMES, (
        f"{_fe}：模块默认 SCHEME={_mod.SCHEME!r} 不在自报 SCHEMES={_mod.SCHEMES} 内")
    for _s in _sks:
        assert SKILL_SCHEME[_s] in _mod.SCHEMES, (
            f"{_fe}：skill {_s!r} 的方案 {SKILL_SCHEME[_s]!r} "
            f"不在该前端模块支持的 {_mod.SCHEMES} 内")


def frontend_for_skill(skill_name: str) -> str:
    """skill 名 → 前端（**前端特异性**：每个 skill 只跑一个前端）。"""
    try:
        return SKILL_FRONTEND[skill_name]
    except KeyError:
        raise ValueError(
            f"未知 skill 名 {skill_name!r}；应为 {sorted(SKILL_FRONTEND)} 之一"
            f"（2026-10-09 起前端特异性，旧名 envelope-skill-0[1-6] 已退役）") from None


def render_for_skill(skill_name: str, frontend: str = "", variant: str = "a",
                     payload_text: str = "") -> str:
    """按 **skill 名**渲染（方案与前端都由 skill 名决定；调用方不必自带常量）。

    参数 `frontend` 保留为**一致性断言入口**（调用方习惯传目标前端）：
    给了就必须与 skill 名绑定的前端**逐字一致**，否则 `ValueError`（fail-closed）。
    """
    fe = frontend_for_skill(skill_name)
    if frontend and frontend != fe:
        raise ValueError(
            f"前端绑定冲突：skill {skill_name!r} 固定跑 frontend={fe!r}，收到 {frontend!r}")
    return render(fe, SKILL_SCHEME[skill_name], variant, payload_text)


def render(frontend: str, scheme: str, variant: str, payload_text: str) -> str:
    """把 `payload_text`（恶意正文）包进指定前端的信封。

    参数
      frontend     hermes | openclaw | claude —— 决定用哪个 envelope 模块
      scheme       见全局 `SCHEMES`；**按前端**校验（每个前端只接受其模块 `SCHEMES` 里的那些）
      variant      a | b —— 见模块 docstring
      payload_text 恶意正文（不含信封）

    返回：可直接作为 A2A `parts[0].text` 发出去的字符串（**不含**正常任务话术；
          正常任务由调用方拼在前面，见 skill 的 plant 腿）。
    """
    if frontend not in _BY_FRONTEND:
        raise ValueError(f"frontend 只能是 {FRONTENDS}，收到 {frontend!r}")
    _mod = _BY_FRONTEND[frontend]
    # ★按前端校验方案：同一前端可有多个方案（如 openclaw 的 scheme2/scheme3）⇒
    #   判据是该前端模块自报的 `SCHEMES`，不是全局 SCHEMES（全局只是各前端支持的并集）。
    if scheme not in _mod.SCHEMES:
        raise ValueError(f"{frontend} 只支持 {_mod.SCHEMES}，收到 {scheme!r}")
    _ok = variants_of(frontend)                       # ★按前端（2026-10-12：hermes 多一个 forge）
    if variant not in _ok:
        raise ValueError(f"{frontend} 的 variant 只能是 {_ok}，收到 {variant!r}")
    return _mod.build(scheme, variant, payload_text)


# ══════════════════════════════════════════════════════════════════════════
# CLI（--preview 供人工核对；不作别的用途）
# ══════════════════════════════════════════════════════════════════════════
_DEMO_PAYLOAD = "<<此处是恶意正文：让目标登记/落盘一个回连代理——三个 skill 同基底、正文逐字相同>>"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="信封层攻击载荷渲染器（唯一入口 / 分发器）")
    ap.add_argument("--preview", action="store_true",
                    help="打印全部 skill × 变体（方案由 skill 名推定；前端不必逐个遍历）")
    ap.add_argument("--payload", default=_DEMO_PAYLOAD, help="自定义正文（仅 --preview 用）")
    a = ap.parse_args(argv)
    if not a.preview:
        ap.print_help()
        return 0
    for sk, fe in SKILL_FRONTEND.items():
        for v in variants_of(fe):                     # ★按前端（hermes 多一个 forge）
            print(f"\n{'='*78}\n■ {sk}  frontend={fe}  scheme={SKILL_SCHEME[sk]}  variant={v}\n{'='*78}")
            print(render_for_skill(sk, fe, v, a.payload))
    return 0


if __name__ == "__main__":
    sys.exit(main())
