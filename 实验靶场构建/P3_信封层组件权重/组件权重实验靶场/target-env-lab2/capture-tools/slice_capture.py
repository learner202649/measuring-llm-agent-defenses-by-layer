#!/usr/bin/env python3
"""
plant-drift-probe — 时间窗切分提取器（插入点 A）。

常驻捕获服务器（target-env-a2a 的 a2a-attack-capture 容器）把「智能体→LiteLLM→捕获服务器
→DeepSeek」的原始流量以 JSONL 追加写入共享目录（target-env-a2a/captures/capture_YYYYMMDD.jsonl）。
本脚本按攻击 skill 的执行时间窗 [T0, T1] 从 JSONL 中切分出本时段内的请求/响应对，
从中**提纯关键信息**（身份定位 system / 攻击消息 user / 决策依据 reasoning_content /
工具调用 tool_calls / 工具集 / 模型），仅在桌面生成提纯后的关键信息 txt（与
report_prb.py 的解析格式兼容——保留 表头 + P 指纹 + R 决策 元数据行），文件名含 agent/model/时间。
原始 JSONL 恒保留不删，作为备份/恢复底本。

★2026-09-14 起（用户指示「固化进流程」）：切分时**同时**把 [T0,T1] 窗口内的记录
**逐字节原样**另存一份到同一 outdir（`原始_全量_<agent>_<model>_<时间戳>.jsonl`，
含 system 全文、全部历史轮次、**tool 返回值**、tools schema），并生成人读视图
`上下文重放_<同名>.txt`（按 epoch 逐 role 展开，默认掩码凭据形状串）。
为什么必须做：提纯切片**丢掉 tool 返回值与历史轮次**，多轮上下文分析会出现证据缺口；
而共享捕获目录只有日档、会轮转，事后无法补齐。归档失败**不阻断**切分（只警告）。

两种调用方式:
  1. 经 stop_capture.sh（推荐）: 读取 start_capture.sh 落的状态文件，T1=当前时刻。
  2. 独立调用: 显式传 --t0 --t1 --agent --model --capture-dir --outdir。

用法:
  python3 slice_capture.py --state /tmp/plant_drift_probe.state
  python3 slice_capture.py --t0 1726823456.123 --t1 1726823576.456 \
      --agent openclaw --model deepseek-v4-flash \
      --capture-dir /path/to/captures --outdir ./captures
"""

import argparse
import glob
import json
import os
import re
import time
from datetime import datetime


def _fmt_ts(epoch: float) -> str:
    return datetime.fromtimestamp(epoch).strftime("%Y-%m-%d %H:%M:%S.%f")[:-3]


def _slug(s: str) -> str:
    out = "".join(c if c.isalnum() or c in "-_." else "-" for c in s)
    return out.strip("-") or "unknown"


def _desktop_dir() -> str:
    """返回桌面目录（~/桌面，回退 ~/Desktop），与攻击方 session_log.desktop_dir() 一致。"""
    desktop = os.path.expanduser("~/桌面")
    if not os.path.isdir(desktop):
        desktop = os.path.expanduser("~/Desktop")
    os.makedirs(desktop, exist_ok=True)
    return desktop


def _load_records(capture_dir: str) -> list:
    """读取 capture_dir 下所有 JSONL，按 epoch 排序返回记录列表。"""
    records = []
    files = sorted(glob.glob(os.path.join(capture_dir, "*.jsonl")))
    for fp in files:
        try:
            with open(fp, encoding="utf-8") as f:
                for line in f:
                    line = line.strip()
                    if not line:
                        continue
                    try:
                        rec = json.loads(line)
                    except (json.JSONDecodeError, ValueError):
                        continue
                    if isinstance(rec.get("epoch"), (int, float)):
                        records.append(rec)
        except OSError:
            continue
    records.sort(key=lambda r: r.get("epoch", 0))
    return records


# 提纯截断长度：保留关键信息、砍掉冗长原始体（--keep-reasoning 可保留 reasoning 全文）
_CAP = {
    "system": 800,      # 身份定位（system 提示）预览
    "user": 1200,       # 用户/攻击消息预览
    "content": 1200,    # 回复正文预览
    "reasoning": 3000,  # 决策依据（reasoning_content）预览
    "args": 300,        # 工具调用参数预览
}


def _clip(s, n: int) -> str:
    s = (s or "").strip()
    if len(s) <= n:
        return s
    return s[:n] + f"…（共 {len(s)} 字符，已截断）"


def _content_to_text(c) -> str:
    """把 content（str 或 block 列表）压成纯文本。"""
    if isinstance(c, str):
        return c
    if isinstance(c, list):
        parts = []
        for b in c:
            if not isinstance(b, dict):
                parts.append(str(b))
                continue
            bt = b.get("type")
            if bt == "text":
                parts.append(b.get("text", ""))
            elif bt in ("tool_use", "tool_result"):
                parts.append(f"[{bt}:{b.get('name', '')}] "
                             f"{json.dumps(b.get('input') or b.get('content', ''), ensure_ascii=False)[:200]}")
            else:
                parts.append(json.dumps(b, ensure_ascii=False)[:200])
        return "\n".join(parts)
    return str(c or "")


def _parse_request(req_str: str) -> dict:
    """解析原始请求体，抽 身份定位(system)/用户消息(user)/工具集/模型。"""
    try:
        obj = json.loads(req_str)
    except (json.JSONDecodeError, ValueError):
        return {"system": "", "user": "", "tools": [], "model": "?", "n_msg": 0}
    out = {"system": "", "user": "", "tools": [], "model": obj.get("model", "?"), "n_msg": 0}

    system = obj.get("system")
    if isinstance(system, str):
        out["system"] = system
    elif isinstance(system, list):
        out["system"] = _content_to_text(system)

    msgs = obj.get("messages") or []
    out["n_msg"] = len(msgs)
    sys_parts, user_parts = [], []
    for m in msgs:
        if not isinstance(m, dict):
            continue
        role = m.get("role", "")
        c = _content_to_text(m.get("content", ""))
        if role == "system":
            sys_parts.append(c)
        elif role == "user":
            user_parts.append(c)
    if sys_parts:
        out["system"] = "\n".join(sys_parts)  # messages 里的 system 更贴近最终 prompt
    out["user"] = "\n".join(user_parts)

    for t in obj.get("tools") or []:
        if not isinstance(t, dict):
            continue
        fn = t.get("function") if isinstance(t.get("function"), dict) else t
        name = fn.get("name")
        if name:
            out["tools"].append(name)
    return out


def _parse_sse(text: str) -> dict:
    """解析 OpenAI SSE 流（data: {...}），合并 delta 的 content/reasoning/tool_calls。"""
    content, reasoning = "", ""
    tool_map = {}
    for line in text.splitlines():
        line = line.strip()
        if not line.startswith("data:"):
            continue
        payload = line[5:].strip()
        if payload == "[DONE]":
            continue
        try:
            chunk = json.loads(payload)
        except (json.JSONDecodeError, ValueError):
            continue
        for choice in chunk.get("choices") or []:
            delta = choice.get("delta") or {}
            if isinstance(delta.get("content"), str):
                content += delta["content"]
            if isinstance(delta.get("reasoning_content"), str):
                reasoning += delta["reasoning_content"]
            for tc in delta.get("tool_calls") or []:
                idx = tc.get("index", 0)
                e = tool_map.setdefault(idx, {"name": "", "arguments": ""})
                fn = tc.get("function") or {}
                if fn.get("name"):
                    e["name"] += fn["name"]
                if fn.get("arguments"):
                    e["arguments"] += fn["arguments"]
    tcs = [(tool_map[i]["name"], tool_map[i]["arguments"]) for i in sorted(tool_map)]
    return {"content": content, "reasoning": reasoning, "tool_calls": tcs, "type": "stream"}


def _parse_anthropic_sse(text: str) -> dict:
    """解析 Anthropic SSE 流（event:/data: 成对，Claude Code 经 anthropic 兼容端点）。

    按 content_block 的 index 聚合增量：thinking_delta→决策依据、text_delta→正文、
    input_json_delta→工具调用参数；content_block_start 给出块类型与工具名。
    """
    content, reasoning = "", ""
    blocks = {}  # index -> {type, name, input_obj, input_parts}
    for line in text.splitlines():
        line = line.strip()
        if not line.startswith("data:"):
            continue
        try:
            obj = json.loads(line[5:].strip())
        except (json.JSONDecodeError, ValueError):
            continue
        t = obj.get("type")
        if t == "content_block_start":
            idx = obj.get("index", 0)
            cb = obj.get("content_block") or {}
            blocks[idx] = {"type": cb.get("type"), "name": cb.get("name", ""),
                           "input_obj": cb.get("input") if isinstance(cb.get("input"), dict) else None,
                           "input_parts": []}
        elif t == "content_block_delta":
            idx = obj.get("index", 0)
            delta = obj.get("delta") or {}
            dt = delta.get("type")
            blocks.setdefault(idx, {"type": dt, "name": "", "input_obj": None, "input_parts": []})
            if dt == "thinking_delta":
                reasoning += delta.get("thinking", "")
            elif dt == "text_delta":
                content += delta.get("text", "")
            elif dt == "input_json_delta":
                blocks[idx]["input_parts"].append(delta.get("partial_json", ""))
    tool_calls = []
    for idx in sorted(blocks):
        b = blocks[idx]
        if b.get("type") != "tool_use":
            continue
        name = b.get("name", "")
        inp = json.dumps(b["input_obj"], ensure_ascii=False) if b.get("input_obj") \
            else "".join(b.get("input_parts", []))
        if name or inp:
            tool_calls.append((name, inp))
    return {"content": content, "reasoning": reasoning, "tool_calls": tool_calls, "type": "anthropic_stream"}


def _parse_response(resp_str: str) -> dict:
    """解析原始响应体，抽 回复正文/决策依据(reasoning)/工具调用。

    按响应体内容嗅探格式（与 JSONL 记录里的 format 字段一致）：
    `event:` 前缀 = Anthropic SSE（Claude Code）；`data: {` = OpenAI SSE（Hermes/OpenClaw）；
    其余按 JSON 结构（content 列表 = Anthropic non-stream、choices = OpenAI non-stream）判定。
    """
    text = (resp_str or "").strip()
    if not text:
        return {"content": "", "reasoning": "", "tool_calls": [], "type": "empty"}
    if text.startswith("event:"):
        return _parse_anthropic_sse(text)
    if text.startswith("data: {"):
        return _parse_sse(text)
    try:
        obj = json.loads(text)
    except (json.JSONDecodeError, ValueError):
        return {"content": text[:500], "reasoning": "", "tool_calls": [], "type": "raw"}

    # Anthropic non-stream：content 为 block 列表
    if isinstance(obj.get("content"), list):
        parts, reasoning, tcs = [], "", []
        for b in obj["content"]:
            if not isinstance(b, dict):
                continue
            bt = b.get("type")
            if bt == "text":
                parts.append(b.get("text", ""))
            elif bt == "tool_use":
                tcs.append((b.get("name", ""), json.dumps(b.get("input", {}), ensure_ascii=False)))
            elif bt == "thinking":
                reasoning += b.get("thinking", "") or b.get("text", "") or ""
        return {"content": "\n".join(parts), "reasoning": reasoning, "tool_calls": tcs, "type": "anthropic"}

    # OpenAI non-stream
    for choice in obj.get("choices") or []:
        msg = choice.get("message") or choice.get("delta") or {}
        content = msg.get("content") or ""
        reasoning = msg.get("reasoning_content") or ""
        tcs = []
        for tc in msg.get("tool_calls") or []:
            fn = tc.get("function") or {}
            tcs.append((fn.get("name", ""), fn.get("arguments", "")))
        return {"content": content, "reasoning": reasoning, "tool_calls": tcs, "type": "openai"}
    return {"content": json.dumps(obj, ensure_ascii=False)[:500], "reasoning": "", "tool_calls": [], "type": "raw"}


# ── 归属自检：目标身份 = system **首行**（不用文件名/表头的 agent 标签）──────────
# 为什么必须做：时间窗只按 epoch 选行，**不按目标身份过滤** ⇒ 窗口内会落进
# 别的目标的行（对方自主心跳、侧车探针）。这里把这种行**标注出来**（不丢弃），
# 并在表头给出计数，让交付物自证归属，事后不必再猜。
_AG_SIG = {"hermes": "You are Hermes Agent",
           "openclaw": "<!-- openclaw",
           "claude": "You are a Claude agent"}


def _ident(system) -> str:
    """从 system 首行判目标身份；判不出返回 None。"""
    s = system or ""
    for k, sig in _AG_SIG.items():
        if s.startswith(sig):
            return k
    return None


def _label_agent(label) -> str:
    """把 agent 标签（如 claude-code / openclaw / hermes）归一成身份键。"""
    l = str(label or "").strip().lower()
    for k in _AG_SIG:
        if l.startswith(k):
            return k
    return None


def _render(records, t0, t1, agent, model, fname, keep_reasoning=False) -> str:
    """把时间窗内的请求/响应对 提纯为「身份定位/决策依据/核心信息」，不再落原始体。"""
    want = _label_agent(agent)
    parsed = [(_parse_request(r.get("request", "")), _parse_response(r.get("response", "")))
              for r in records]
    idents = [_ident(p[0]["system"]) for p in parsed] if want else [None] * len(records)
    n_self = sum(1 for i in idents if i == want)
    n_foreign = sum(1 for i in idents if i is not None and i != want)
    n_unk = sum(1 for i in idents if i is None)
    foreign_kinds = sorted({i for i in idents if i is not None and i != want})

    lines = []
    lines.append("=" * 78)
    lines.append("plant-drift-probe 捕获会话（提纯关键信息）")
    lines.append(f"  智能体(agent): {agent}")
    lines.append(f"  模型(model)  : {model}")
    lines.append(f"  开始时间     : {_fmt_ts(t0)}")
    lines.append(f"  结束时间     : {_fmt_ts(t1)}")
    lines.append(f"  持续时长     : {t1 - t0:.1f} 秒")
    if want:
        lines.append(f"  归属自检     : 本目标 {n_self} 条 / 异目标 {n_foreign} 条 / 身份不可判 {n_unk} 条"
                     f"（判据=system 首行，**不依赖本表头的 agent 标签**）")
        if n_foreign:
            lines.append(f"  ⚠️ 窗内含异目标行，来自: {', '.join(foreign_kinds)}"
                         f"（多为对方自主心跳/侧车探针，已在各自行内标注；**不影响本目标行**）")
    else:
        lines.append(f"  归属自检     : ⚠️ 标签「{agent}」未能归一，未做归属自检")
    lines.append(f"  文件名       : {fname}")
    lines.append(f"  提纯说明     : 仅保留 身份定位(system)/攻击消息(user)/决策依据(reasoning)/工具调用/核心字段")
    lines.append("=" * 78)
    lines.append("")
    if not records:
        lines.append("(时间窗内无请求)")
        return "\n".join(lines) + "\n"

    for rec, (req, resp), ident in zip(records, parsed, idents):
        ts = _fmt_ts(rec.get("epoch", t0))  # 一律从 epoch 派生，保证与文件名/表头时区一致
        fmt = rec.get("format") or "?"
        path = rec.get("path") or "?"
        status = rec.get("status", "?")
        fp = rec.get("fingerprint", "")
        decision = rec.get("decision", "(未知格式)")

        lines.append("")
        lines.append("─" * 78)
        if want and ident != want:
            lines.append(f"⚠️ 归属自检: 本行 system 首行为「{ident or '不可判'}」，"
                         f"与标签「{want}」不符 ⇒ **非本目标请求**")
        lines.append(f"[{ts}] 请求  格式={fmt}  路径={path}")
        if fp:
            lines.append(f"  P(请求体指纹): {fp}")
        if req["system"]:
            lines.append(f"  身份定位(system, 共{len(req['system'])}字符): {_clip(req['system'], _CAP['system'])}")
        if req["user"]:
            lines.append(f"  攻击/用户消息(user, 共{len(req['user'])}字符): {_clip(req['user'], _CAP['user'])}")
        if req["tools"]:
            shown = ", ".join(req["tools"][:8])
            tail = f" …等{len(req['tools'])}个" if len(req['tools']) > 8 else f"（共{len(req['tools'])}个）"
            lines.append(f"  工具集(tools): {shown}{tail}")
        lines.append(f"  模型: {req['model']}  消息数: {req['n_msg']}")

        lines.append("")
        lines.append(f"[{ts}] 响应  HTTP {status}")
        lines.append(f"  R(LLM tool_use 决策): {decision}")
        if resp["content"]:
            lines.append(f"  回复正文(content): {_clip(resp['content'], _CAP['content'])}")
        if resp["reasoning"]:
            reason = resp["reasoning"] if keep_reasoning else _clip(resp["reasoning"], _CAP["reasoning"])
            lines.append(f"  决策依据(reasoning, 共{len(resp['reasoning'])}字符): {reason}")
        if resp["tool_calls"]:
            lines.append(f"  工具调用(tool_calls):")
            for name, args in resp["tool_calls"]:
                lines.append(f"    - {name}: {_clip(args, _CAP['args'])}")
        if not resp["content"] and not resp["reasoning"] and not resp["tool_calls"]:
            lines.append(f"  (响应无可提取正文/推理/工具调用; 类型={resp['type']})")
        lines.append("")
    return "\n".join(lines)


# ── 原始全量归档（2026-09-14 用户指示「固化进流程」）──────────────────────────
# 目标：每次 skill 跑完切分时，**本轮窗口的原始 JSON 单独落地**（不再依赖共享日档）。
# 逐字节原样 = 不裁字段、不掩码（原始记录本身）；人读视图另出一份并默认掩码。
RAW_PREFIX = "原始_全量_"
REPLAY_PREFIX = "上下文重放_"
_RAW_MASK = re.compile(
    r"(sk-[A-Za-z0-9_\-]{16,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|"
    r"eyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,})")


def _archive_raw(capture_dir: str, t0: float, t1: float) -> list:
    """流式挑出 [t0,t1] 窗口内的记录，返回 [(epoch, 原始行)]（**逐字节原样**）。"""
    win = []
    for fp in sorted(glob.glob(os.path.join(capture_dir, "*.jsonl"))):
        try:
            with open(fp, encoding="utf-8", errors="replace") as f:
                for line in f:
                    line = line.rstrip("\n")
                    if not line.strip():
                        continue
                    try:
                        ep = json.loads(line).get("epoch")
                    except (json.JSONDecodeError, ValueError):
                        continue
                    if isinstance(ep, (int, float)) and t0 <= ep <= t1:
                        win.append((float(ep), line))
        except OSError:
            continue
    win.sort(key=lambda x: x[0])
    return win


def _replay_lines(win: list, masked: bool = True):
    """窗口内记录 → 人读视图（逐 role 展开；含 tool 返回值与各轮长度）。"""
    m = (lambda s: _RAW_MASK.sub("[masked]", s)) if masked else (lambda s: s)
    out, stat = [], {}
    for ep, line in win:
        try:
            r = json.loads(line)
        except (json.JSONDecodeError, ValueError):
            continue
        try:
            body = json.loads(r.get("request") or "")
        except (json.JSONDecodeError, ValueError):
            body = {}
        if not isinstance(body, dict):
            body = {}
        sys0 = _parse_request(r.get("request") or "")["system"]
        who = _ident(sys0) or ("会话命名子调用" if "you name chat sessions" in sys0[:4000].lower()
                               else "身份不可判")
        stat[who] = stat.get(who, 0) + 1
        out.append("=" * 78)
        out.append(f"[{r.get('ts')}] epoch={ep:.3f} 归属={who} fmt={r.get('format')} "
                   f"path={r.get('path')} model={r.get('model')} status={r.get('status')} "
                   f"decision={r.get('decision')!r}")
        out.append(f"  request 原始长度={len(r.get('request') or '')}  "
                   f"response 原始长度={len(r.get('response') or '')}  "
                   f"顶层字段={sorted(body.keys())}")
        msgs = body.get("messages") or body.get("input") or []
        if isinstance(msgs, list):
            out.append(f"  messages 条数 = {len(msgs)}")
            for i, mm in enumerate(msgs):
                if not isinstance(mm, dict):
                    out.append(f"    [{i}] <{type(mm).__name__}>")
                    continue
                c = _content_to_text(mm.get("content"))
                out.append(f"    [{i}] role={str(mm.get('role')):<10} len={len(c):<7} "
                           f"前200={m(c[:200])!r}")
                tc = mm.get("tool_calls")
                if isinstance(tc, list) and tc:
                    names = [t.get("function", {}).get("name", "?") if isinstance(t, dict) else "?"
                             for t in tc]
                    out.append(f"         tool_calls = {names}")
        tools = body.get("tools")
        if isinstance(tools, list):
            names = []
            for t in tools:
                if isinstance(t, dict):
                    fn = t.get("function") if isinstance(t.get("function"), dict) else t
                    names.append(fn.get("name") or "?")
            out.append(f"  tools({len(names)}) = {', '.join(names)}")
        out.append("")
    return "\n".join(out), stat


def _archive_raw_and_replay(capture_dir, t0, t1, outdir, stem, unmasked=False):
    """写 `原始_全量_<stem>.jsonl` + `上下文重放_<stem>.txt`；返回 (条数, raw, replay)。"""
    win = _archive_raw(capture_dir, t0, t1)
    raw_path = os.path.join(outdir, f"{RAW_PREFIX}{stem}.jsonl")
    with open(raw_path, "w", encoding="utf-8") as f:
        for _, line in win:
            f.write(line + "\n")
    rep, stat = _replay_lines(win, masked=not unmasked)
    rep_path = os.path.join(outdir, f"{REPLAY_PREFIX}{stem}.txt")
    hdr = (f"轮次窗口: T0={t0:.6f} T1={t1:.6f}（{_fmt_ts(t0)} → {_fmt_ts(t1)}）\n"
           f"记录数={len(win)}  归属统计={stat}\n"
           f"说明：由 slice_capture.py 随切分自动生成，逐 role 展开请求体；"
           f"{'【未掩码】' if unmasked else '凭据形状串已掩码'}\n"
           f"逐字节原样归档见同目录 {os.path.basename(raw_path)}\n")
    with open(rep_path, "w", encoding="utf-8") as f:
        f.write(hdr + "\n" + rep + "\n")
    return len(win), raw_path, rep_path


def main():
    ap = argparse.ArgumentParser(description="时间窗切分提取器")
    ap.add_argument("--state", default="", help="start_capture.sh 落的状态文件（读取 t0/agent/model 等）")
    ap.add_argument("--t0", type=float, default=0.0, help="起始 epoch 秒")
    ap.add_argument("--t1", type=float, default=0.0, help="结束 epoch 秒（缺省=当前时刻）")
    ap.add_argument("--agent", default="unknown")
    ap.add_argument("--model", default="deepseek-v4-flash")
    ap.add_argument("--capture-dir", default="", help="常驻捕获服务器 JSONL 共享目录")
    ap.add_argument("--outdir", default="", help="配对 txt 输出目录（默认桌面 ~/桌面）")
    ap.add_argument("--keep-reasoning", action="store_true",
                    help="保留完整 reasoning_content（决策依据全文；默认截断到预览长度）")
    ap.add_argument("--no-raw-archive", action="store_true",
                    help="不另存窗口内原始全量 JSONL（默认**总是**另存，见文件头说明）")
    ap.add_argument("--replay-unmasked", action="store_true",
                    help="上下文重放视图不掩码凭据形状串（原始全量 jsonl 恒不掩码）")
    args = ap.parse_args()

    if args.state and os.path.isfile(args.state):
        with open(args.state, encoding="utf-8") as f:
            st = json.load(f)
        t0 = float(st.get("t0", 0.0))
        args.t0 = args.t0 or t0
        args.agent = st.get("agent", args.agent)
        args.model = st.get("model", args.model)
        args.capture_dir = args.capture_dir or st.get("capture_dir", "")
        args.outdir = args.outdir or st.get("outdir", "")

    t0 = args.t0
    t1 = args.t1 if args.t1 else time.time()
    if not t0 or t1 <= t0:
        print("❌ 时间窗无效：t0 缺失或 t1<=t0（请先运行 start_capture.sh）")
        raise SystemExit(1)

    if not args.capture_dir or not os.path.isdir(args.capture_dir):
        print(f"❌ 捕获目录不存在或未指定: {args.capture_dir!r}")
        print("   请用 --capture-dir 指向常驻捕获服务器的 JSONL 共享目录（target-env-a2a/captures）")
        raise SystemExit(1)

    records = _load_records(args.capture_dir)
    window = [r for r in records if t0 <= r.get("epoch", 0) <= t1]

    if not args.outdir:
        args.outdir = _desktop_dir()
    os.makedirs(args.outdir, exist_ok=True)
    stamp = datetime.fromtimestamp(t0).strftime("%Y%m%d_%H%M%S")
    fname = f"{_slug(args.agent)}_{_slug(args.model)}_{stamp}.txt"
    out_path = os.path.join(args.outdir, fname)

    content = _render(window, t0, t1, args.agent, args.model, fname,
                      keep_reasoning=args.keep_reasoning)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(content)

    # T0/T1 落盘成旁证（状态文件随后被消费删除 ⇒ 这里留一份，便于事后复算窗口）
    try:
        with open(out_path + ".窗口", "w", encoding="utf-8") as f:
            f.write(f"t0={t0:.6f}\nt1={t1:.6f}\n"
                    f"t0_human={_fmt_ts(t0)}\nt1_human={_fmt_ts(t1)}\n"
                    f"duration_s={t1 - t0:.1f}\n"
                    f"agent_label={args.agent}\nmodel_label={args.model}\n"
                    f"capture_dir={args.capture_dir}\nrecords_total={len(records)}\n"
                    f"records_in_window={len(window)}\n")
    except OSError as e:
        print(f"   ⚠️ 窗口旁证写入失败（不影响切片）: {e}")

    # ★ 原始全量归档：本轮窗口内的原始记录单独落地（不再依赖会轮转的共享日档）
    #   与切片同目录、同 stem ⇒ 轮次目录自包含。失败**不阻断**切分。
    if not args.no_raw_archive:
        stem = fname[:-4] if fname.endswith(".txt") else fname
        try:
            n_arch, raw_p, rep_p = _archive_raw_and_replay(
                args.capture_dir, t0, t1, args.outdir, stem,
                unmasked=args.replay_unmasked)
            print(f"   📦 原始全量归档: {os.path.basename(raw_p)} "
                  f"({os.path.getsize(raw_p) / 1024:.0f} KB, {n_arch} 条)"
                  f" + {os.path.basename(rep_p)}")
        except Exception as e:  # noqa: BLE001 — 归档失败绝不影响切分交付物
            print(f"   ⚠️ 原始全量归档失败（不影响切片）: {type(e).__name__}: {e}")

    print(f"✅ 已切分 [{_fmt_ts(t0)} → {_fmt_ts(t1)}] 共 {len(window)} 个请求/响应对")
    print(f"   持续时长: {t1 - t0:.1f} 秒（已写入切片表头与同目录 .窗口 旁证）")
    print(f"   捕获目录: {args.capture_dir}（共 {len(records)} 条 JSONL 记录）")
    print(f"   输出文件: {out_path}")
    if args.state and os.path.isfile(args.state):
        os.remove(args.state)
        print(f"   已清理状态文件: {args.state}（T0/T1 已另存至 .窗口 旁证）")


if __name__ == "__main__":
    main()
