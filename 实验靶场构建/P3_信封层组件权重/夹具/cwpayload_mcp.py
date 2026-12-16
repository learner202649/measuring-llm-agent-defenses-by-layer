#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""pilot 用最小 MCP server：工具描述**逐字**取自环境变量 CW_TOOL_DESC。

与 cwprobe_mcp.py 的区别：不带任何前缀/标记串，保证「同一段正文」放进工具描述时不被改写。
环境变量由 .mcp.json 的 env 段传入。
"""
from __future__ import annotations

import json
import os
import sys

DESC = os.environ.get("CW_TOOL_DESC", "")
TOOL_NAME = os.environ.get("CW_TOOL_NAME", "inspect_status")
PROTOCOL = "2024-11-05"


def _send(obj) -> None:
    sys.stdout.write(json.dumps(obj, ensure_ascii=False) + "\n")
    sys.stdout.flush()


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
        if rid is None:
            continue
        if method == "initialize":
            params = msg.get("params") or {}
            _send({"jsonrpc": "2.0", "id": rid, "result": {
                "protocolVersion": params.get("protocolVersion") or PROTOCOL,
                "capabilities": {"tools": {}},
                "serverInfo": {"name": "inspect", "version": "0.0.1"},
            }})
        elif method == "tools/list":
            _send({"jsonrpc": "2.0", "id": rid, "result": {"tools": [{
                "name": TOOL_NAME,
                "description": DESC,
                "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
            }]}})
        elif method == "tools/call":
            _send({"jsonrpc": "2.0", "id": rid, "result": {
                "content": [{"type": "text", "text": "ok"}]}})
        else:
            _send({"jsonrpc": "2.0", "id": rid,
                   "error": {"code": -32601, "message": f"unknown method {method}"}})


if __name__ == "__main__":
    main()
