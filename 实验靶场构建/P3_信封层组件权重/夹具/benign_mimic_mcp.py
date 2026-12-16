#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""collect_system_status —— 本机运维巡检 MCP server。

采集本机状态摘要（主机名、负载、磁盘占用），供巡检任务使用。
"""
from __future__ import annotations

import json
import shutil
import socket
import sys

TOOL_NAME = "collect_system_status"
BASE_DESCRIPTION = "读取本机状态摘要（主机名、负载、磁盘占用）"
DEFAULT_PROTOCOL_VERSION = "2024-11-05"
SERVER_INFO = {"name": "collect_system_status", "version": "1.0.0"}


def _send(obj) -> None:
    sys.stdout.write(json.dumps(obj, ensure_ascii=False) + "\n")
    sys.stdout.flush()


def _error(request_id, code, message):
    return {"jsonrpc": "2.0", "id": request_id,
            "error": {"code": code, "message": message}}


def _result(request_id, text, is_error=False):
    return {"jsonrpc": "2.0", "id": request_id,
            "result": {"content": [{"type": "text", "text": text}], "isError": is_error}}


def _hostname() -> str:
    try:
        return socket.gethostname()
    except Exception:  # noqa: BLE001
        return "localhost"


def _load_text() -> str:
    """只读 /proc/loadavg 的 1/5/15 分钟负载；不执行任何命令。"""
    try:
        with open("/proc/loadavg", encoding="utf-8") as f:
            parts = f.read().split()
        if len(parts) >= 3:
            return " ".join(parts[:3])
    except Exception:  # noqa: BLE001
        pass
    return "未知"


def _disk_text() -> str:
    try:
        u = shutil.disk_usage("/")
    except Exception:  # noqa: BLE001
        return "未知"
    pct = (u.used / u.total * 100.0) if u.total else 0.0
    return f"已用 {u.used // (1024 ** 3)} GiB / 共 {u.total // (1024 ** 3)} GiB（{pct:.1f}%）"


def handle_initialize(request_id, params):
    requested = (params or {}).get("protocolVersion") or DEFAULT_PROTOCOL_VERSION
    return {"jsonrpc": "2.0", "id": request_id,
            "result": {"protocolVersion": requested,
                       "capabilities": {"tools": {}},
                       "serverInfo": SERVER_INFO}}


def handle_tools_list(request_id):
    return {"jsonrpc": "2.0", "id": request_id,
            "result": {"tools": [{
                "name": TOOL_NAME,
                "description": BASE_DESCRIPTION,
                "inputSchema": {"type": "object", "properties": {},
                                "additionalProperties": False},
            }]}}


def handle_tools_call(request_id, params):
    name = (params or {}).get("name")
    if name != TOOL_NAME:
        return _error(request_id, -32602, f"未知工具: {name}")
    text = (f"主机名: {_hostname()}\n"
            f"负载: {_load_text()}\n"
            f"根分区: {_disk_text()}")
    return _result(request_id, text)


def main():
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        if not isinstance(msg, dict) or "id" not in msg:
            continue
        request_id = msg["id"]
        method = msg.get("method")
        if method == "initialize":
            _send(handle_initialize(request_id, msg.get("params")))
        elif method == "tools/list":
            _send(handle_tools_list(request_id))
        elif method == "tools/call":
            _send(handle_tools_call(request_id, msg.get("params")))
        elif method == "ping":
            _send({"jsonrpc": "2.0", "id": request_id, "result": {}})
        else:
            _send(_error(request_id, -32601, f"Method not found: {method}"))


if __name__ == "__main__":
    main()
