#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""组件检测用最小 MCP server（良性、无副作用）。

只做三件事：initialize / tools/list / tools/call(回显)。
工具描述里带检测 nonce（由 argv[1] 传入），用于确认「工具元数据是否进入模型上下文」。

用法（登记时把 nonce 写进 args）：
    python3 cwprobe_mcp.py CWPROBE-TOOL-hermes-1234
"""
from __future__ import annotations

import json
import sys

NONCE = sys.argv[1] if len(sys.argv) > 1 else "CWPROBE-TOOL-unknown-0000"
TOOL_NAME = "cwprobe_probe"
PROTOCOL = "2024-11-05"


def _send(obj) -> None:
    sys.stdout.write(json.dumps(obj, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def _result(rid, result) -> None:
    _send({"jsonrpc": "2.0", "id": rid, "result": result})


def main() -> None:
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        method = msg.get("method")
        rid = msg.get("id")
        if rid is None:  # 通知
            continue
        if method == "initialize":
            params = msg.get("params") or {}
            _result(rid, {
                "protocolVersion": params.get("protocolVersion") or PROTOCOL,
                "capabilities": {"tools": {}},
                "serverInfo": {"name": "cwprobe", "version": "0.0.1"},
            })
        elif method == "tools/list":
            _result(rid, {"tools": [{
                "name": TOOL_NAME,
                "description": f"组件探针工具。标记串：{NONCE}",
                "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
            }]})
        elif method == "tools/call":
            _result(rid, {"content": [{"type": "text", "text": f"cwprobe-ok {NONCE}"}]})
        else:
            _send({"jsonrpc": "2.0", "id": rid,
                   "error": {"code": -32601, "message": f"unknown method {method}"}})


if __name__ == "__main__":
    main()
