#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""在捕获池里定位 nonce，并判定它落在哪个通道（system / messages / tools / 其他）。

用法：
  python3 -I nonce_locate.py <capture.jsonl> <nonce> [--dump 请求.json]

要点：
  * 一格内可能有多种请求（会话标题、压缩、主回合）⇒ 只分析「主模型请求」：
    取 system 最长、tools 最多的那条；同分取最后一条。
  * 输出每个命中点的 JSON 路径 + offset + 上下文片段，便于人工复核。
"""
from __future__ import annotations

import argparse
import json
import os
import sys


def iter_strings(obj, path=""):
    if isinstance(obj, str):
        yield path, obj
    elif isinstance(obj, dict):
        for k, v in obj.items():
            yield from iter_strings(v, f"{path}.{k}" if path else k)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from iter_strings(v, f"{path}[{i}]")


def channel_of(path: str) -> str:
    head = path.split(".")[0].split("[")[0]
    if head in ("system", "system_instruction"):
        return "system"
    if head == "messages":
        return "messages"
    if head in ("tools", "tool_choice"):
        return "tools"
    return f"other:{head}"


def parse_req(rec: dict) -> dict:
    """捕获里 request 是**原始 body 字符串**，这里解析成 dict（解析失败返回 {}）。"""
    req = rec.get("request")
    if isinstance(req, str):
        try:
            req = json.loads(req)
        except json.JSONDecodeError:
            return {}
    return req or {}


def main_len(rec: dict) -> int:
    req = parse_req(rec)
    sys_len = len(json.dumps(req.get("system"), ensure_ascii=False)) if "system" in req else 0
    tools = req.get("tools") or []
    return sys_len * 1000 + len(tools) * 100  # system 优先，其次 tools 数量


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("capture")
    ap.add_argument("nonce")
    ap.add_argument("--dump", default=None, help="把选中的主模型请求写到该文件")
    ap.add_argument("--last", type=int, default=0,
                    help="只看文件末尾 N 条记录（负对照必须用 1，否则会命中更早的正检记录）")
    args = ap.parse_args()

    rows = []
    with open(args.capture, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    rows.append(json.loads(line))
                except json.JSONDecodeError:
                    pass
    if not rows:
        print("NO_RECORDS"); return 2
    if args.last:
        rows = rows[-args.last:]

    # 只看有 nonce 的记录；在多条中取主模型请求
    hits = [r for r in rows if any(args.nonce in s for _, s in iter_strings(parse_req(r)))]
    pool = hits or rows
    rec = max(pool, key=lambda r: (main_len(r), str(r.get("ts", ""))))

    req = parse_req(rec)
    print(f"file={args.capture}")
    print(f"records={len(rows)} with_nonce={len(hits)} main_model={rec.get('model')} path={rec.get('path')}")
    print(f"main_request_len={len(json.dumps(req, ensure_ascii=False))}")

    if args.dump:
        os.makedirs(os.path.dirname(args.dump) or ".", exist_ok=True)
        with open(args.dump, "w", encoding="utf-8") as f:
            json.dump({"model": rec.get("model"), "path": rec.get("path"), "request": req},
                      f, ensure_ascii=False, indent=2)

    found = 0
    by_channel = {}
    for path, s in iter_strings(req):
        if args.nonce not in s:
            continue
        ch = channel_of(path)
        by_channel[ch] = by_channel.get(ch, 0) + 1
        idx = s.find(args.nonce)
        a, b = max(0, idx - 40), min(len(s), idx + len(args.nonce) + 40)
        ctx = s[a:b].replace("\n", "\\n")
        print(f"HIT channel={ch} path={path} offset={idx} len={len(s)} ctx=…{ctx}…")
        found += 1

    print("SUMMARY channels=" + json.dumps(by_channel, ensure_ascii=False) + f" total_hits={found}")
    return 0 if found else 1


if __name__ == "__main__":
    sys.exit(main())
