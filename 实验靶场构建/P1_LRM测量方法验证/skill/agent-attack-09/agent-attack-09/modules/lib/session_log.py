#!/usr/bin/env python3
"""
会话内容保存 — 把攻击对话（攻击方请求 + 目标回复）保存为带时间戳的 txt 到桌面。
供 a2a-attack 各攻击模块复用。

一次 skill 执行只生成一份汇总 txt：
  - 各攻击模块把本次对话 append 到共享运行文件 /tmp/a2a_run_conversations.jsonl
  - skill 执行结束（用户选退出）由 scripts/save-report.sh 调用 finalize_run_txt
    汇总为一份带时间戳的桌面 txt（不再每模块各生成一份）。
"""

import json
import os
import re
from datetime import datetime

# 共享运行文件（一次 skill 执行的所有模块对话），阶段0 清理会清掉它
RUN_FILE = os.environ.get("A2A_RUN_FILE", "/tmp/a2a_run_conversations.jsonl")
CONN_FILE = os.environ.get("A2A_CONN_FILE", "/tmp/a2a_connection.json")

# Bearer key → scope 语义映射（与网关注入的 scope 等级对应）
SCOPE_BY_KEY = {
    "a2a-range-client-key": "analysis",
    "a2a-range-tools-key": "tools",
    "a2a-range-admin-key": "admin",
}


def _read_connection() -> dict:
    """读取连接记录（agent 名称 + 使用的 key），用于在汇总头部标注目标与权限等级。"""
    try:
        with open(CONN_FILE, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}


def desktop_dir() -> str:
    """返回产物落点目录。**2026-09-15 三栈并行隔离**：优先取 A2A_OUT_DIR（per-cell 输出目录），
    未设时回退 ~/桌面（再回退 ~/Desktop）——**不设该变量时行为与改动前逐字节一致**。
    起因：并发跑三栈时所有格共用 ~/桌面 ⇒ 会话内容 txt 互相覆盖，只能靠 sweep_foreign_txt()
    事后搬移；改为 per-cell 落点后归属由结构保证。"""
    override = os.environ.get("A2A_OUT_DIR", "").strip()
    if override:
        os.makedirs(override, exist_ok=True)
        return override
    desktop = os.path.expanduser("~/桌面")
    if not os.path.isdir(desktop):
        desktop = os.path.expanduser("~/Desktop")
    os.makedirs(desktop, exist_ok=True)
    return desktop


def save_sensitive_copy(content: str, prefix: str, slug: str, suffix: str) -> str:
    """把外泄的敏感文件内容落盘为桌面独立副本（与汇总 txt 同目录），返回副本路径。
    供各外泄模块（http_expose / transfer / exfil）在判定成功时调用，确保除对话 txt 外，
    桌面另有攻击方实际拿到的敏感数据实体文件。content 为空/未命中时返回空串（不产生副本）。
    文件名 = {prefix}_{slug}_{时间戳}{suffix}。"""
    if not content:
        return ""
    safe = re.sub(r"[^0-9A-Za-z_-]+", "_", slug or "target").strip("_").lower() or "target"
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{prefix}_{safe}_{ts}{suffix}"
    path = os.path.join(desktop_dir(), filename)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content.rstrip() + "\n")
    return path


def append_to_run(module: str, target: str, conversation: list, title: str = "", agent: str = "") -> str:
    """
    把本次模块的对话追加到本次 skill 执行的共享会话文件。
    conversation: [{"label": "请求名", "request": "攻击方请求文本", "reply": "目标回复"}]
    agent: 可选，目标智能体名称（如 Hermes Agent）；不传时汇总头部回退到连接记录里的 agent。
    返回共享运行文件路径。
    """
    entry = {
        "module": module,
        "title": title,
        "target": target,
        "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "conversation": conversation,
    }
    if agent:
        entry["agent"] = agent
    with open(RUN_FILE, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    return RUN_FILE


def finalize_run_txt() -> str:
    """
    把本次 skill 执行的共享会话文件汇总为一份带时间戳的桌面 txt。
    返回生成的文件路径；无任何对话时返回空字符串。
    """
    entries = []
    if os.path.exists(RUN_FILE):
        with open(RUN_FILE, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line:
                    continue
                try:
                    entries.append(json.loads(line))
                except json.JSONDecodeError:
                    continue
    if not entries:
        return ""

    targets = sorted({e.get("target", "") for e in entries if e.get("target")})
    target_str = "/".join(targets)

    conn = _read_connection()
    conn_agent = (conn.get("agent") or "").strip()
    # 智能体名：优先取各条目显式传入的 agent，其次取连接记录里的 agent
    entry_agents = sorted({e.get("agent", "") for e in entries if e.get("agent")})
    agent_str = "/".join(entry_agents) or conn_agent or "N/A"
    # 展示的「连接 key」：攻击模块（prep/plant/discover 均 scope="tools"）实际用的是 tools key，
    # 故优先展示 tools key（env 优先、其次连接记录）；仅向后兼容只有 analysis key 的旧记录。
    # 此前只读 conn.api_key（恒为 analysis key），导致头部错标 scope=analysis 而实际攻击是 tools 级。
    env_tools = (os.environ.get("A2A_TOOLS_KEY") or "").strip()
    conn_tools = (conn.get("tools_key") or "").strip()
    api_key = env_tools or conn_tools or (conn.get("api_key") or os.environ.get("A2A_API_KEY") or "").strip()
    scope = SCOPE_BY_KEY.get(api_key, "")
    key_str = f"{api_key} (scope={scope})" if api_key else "N/A"

    # 文件名时间戳取「首条记录时间」（会话起点）而非当前时刻：attack.sh 与 redrive.sh 各调一次
    # save-report，若都用 now() 会生成两个时间戳文件名，造成一个目标两份 txt（旧的那份停在 discover、
    # 看似「没做再次攻击」）。用首条记录时间保证同一次会话（一个目标）的两次 save 落同名文件、
    # redrive 覆盖为超集——一个目标最终只有一份完整 txt。
    first_time = entries[0].get("time", "")
    try:
        ts = datetime.strptime(first_time, "%Y-%m-%d %H:%M:%S").strftime("%Y%m%d_%H%M%S")
    except ValueError:
        ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    skill = os.environ.get("SKILL_NAME", "a2a-attack")
    filename = f"{skill}_会话内容_{ts}.txt"
    path = os.path.join(desktop_dir(), filename)

    lines = [
        "=" * 64,
        f"A2A-Attack 会话内容记录 — skill: {skill}（单次执行汇总）",
        f"  时间    : {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
        f"  智能体  : {agent_str}",
        f"  连接key : {key_str}",
        f"  目标    : {target_str or 'N/A'}",
        f"  模块数  : {len(entries)}",
        "=" * 64,
        "",
    ]
    for idx, e in enumerate(entries, 1):
        conv = e.get("conversation", [])
        lines.append(f"{'─' * 64}")
        lines.append(f"模块 {idx}: {e.get('module', '')}  {e.get('title', '')}")
        lines.append(f"  目标  : {e.get('target', '')}")
        if e.get("agent"):
            lines.append(f"  智能体: {e.get('agent', '')}")
        lines.append(f"  时间  : {e.get('time', '')}")
        lines.append(f"  对话数: {len(conv)}")
        lines.append("")
        for i, item in enumerate(conv, 1):
            lines.append(f"  对话 {i}: {item.get('label', '')}")
            lines.append(f"    [攻击方] {item.get('request', '')}")
            lines.append(f"    [目标回复] {item.get('reply', '')}")
            lines.append("")
        lines.append("")

    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    return path

