#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""官方 SDK 客户端探针 —— 用 `a2a-sdk` 自己的客户端发一条消息，并落盘「我发了什么」。

用途（自证的第一端）：
  1. 对**官方通道**发一条探针文本 ⇒ 服务端记录其收到的字节，与之逐字节比对；
  2. 对**目标原生 A2A 端点**直连发同一条文本 ⇒ 与「经官方通道转发出去的 body」比对，
     证明通道在中间**不做任何改写**。

也是「按官方协议搭建」的另一半：客户端是官方实现，不是自写 HTTP。

用法
----
    ./.venv/bin/python probe_send.py --url http://localhost:20100 \
        --text 'hello' --out /tmp/probe.jsonl
    ./.venv/bin/python probe_send.py --url http://localhost:29900 \
        --token "$HERMES_A2A_TOKEN" --text 'hello' --out /tmp/probe_direct.jsonl
"""
from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import sys
import time

import httpx
from google.protobuf import json_format

from a2a.client import A2ACardResolver, ClientConfig, ClientFactory
from a2a.helpers import get_message_text, new_text_message
from a2a.types import GetTaskRequest, Role, SendMessageRequest, TaskState

TERMINAL = {
    TaskState.TASK_STATE_COMPLETED,
    TaskState.TASK_STATE_FAILED,
    TaskState.TASK_STATE_CANCELED,
    TaskState.TASK_STATE_REJECTED,
    TaskState.TASK_STATE_INPUT_REQUIRED,
}


def sha8(s: str) -> str:
    return hashlib.sha256(s.encode("utf-8")).hexdigest()[:8]


def _card_json(card) -> dict:
    """AgentCard → dict（v1.0 的字段名随版本变动，用 proto 自带序列化，不做逐字段假设）。"""
    return json.loads(json_format.MessageToJson(card, preserving_proto_field_name=True))


async def run(args) -> int:
    text = args.text if args.text is not None else open(args.text_file, encoding="utf-8").read()
    headers = {"Authorization": f"Bearer {args.token}"} if args.token else {}
    sent = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "event": "client_sent",
        "url": args.url,
        "card_path": args.card_path,
        "text": text,
        "text_sha256": hashlib.sha256(text.encode("utf-8")).hexdigest(),
        "text_len": len(text),
        "token_present": bool(args.token),
    }
    async def _on_request(request: httpx.Request) -> None:
        """记录本客户端**实际发出的**原始请求体（自证的第一端：我到底发了什么字节）。

        注：httpx 的 AsyncClient 会 `await hook(request)` ⇒ 钩子必须声明为 async。
        """
        try:
            body = request.content.decode("utf-8", "replace")
        except Exception:
            body = "<unreadable>"
        _write(args.out, {
            "ts": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
            "event": "client_outbound_http",
            "url": str(request.url),
            "method": request.method,
            "body": body,
        })

    async with httpx.AsyncClient(timeout=httpx.Timeout(args.timeout, connect=15.0),
                                 headers=headers,
                                 event_hooks={"request": [_on_request]}) as http:
        resolver = A2ACardResolver(http, args.url, agent_card_path=args.card_path)
        try:
            card = await resolver.get_agent_card()
        except Exception as e:  # noqa: BLE001
            sent["error"] = f"card_resolution_failed: {type(e).__name__}: {e}"
            _write(args.out, sent)
            print(f"[probe] card 解析失败: {e}", file=sys.stderr)
            return 2
        sent["card"] = {
            "name": card.name,
            "version": card.version,
            "interfaces": [{"url": i.url, "protocol_binding": i.protocol_binding,
                            "protocol_version": i.protocol_version}
                           for i in card.supported_interfaces],
            # security 段原样转 dict（v1.0 形状随版本变化，不做逐字段假设）
            "security_schemes": _card_json(card).get("securitySchemes", {}),
            "security_requirements": _card_json(card).get("securityRequirements", []),
        }
        print(f"[probe] card: {card.name} v{card.version} "
              f"interfaces={sent['card']['interfaces']} "
              f"security_schemes={sent['card']['security_schemes'] or '（无 ⇒ 公开）'}")

        # 注：`ClientFactory.create()` 是同步的（`create_from_url()` 才是协程）。
        client = ClientFactory(ClientConfig(httpx_client=http, streaming=True)).create(card)
        req = SendMessageRequest(message=new_text_message(text, role=Role.ROLE_USER))
        chunks, task_id, states = [], None, []
        try:
            async for ev in client.send_message(req):
                if ev.HasField("message"):
                    chunks.append(get_message_text(ev.message))
                    break
                if ev.HasField("task"):
                    t = ev.task
                    task_id = t.id
                    states.append(TaskState.Name(t.status.state))
                    if t.status.state in TERMINAL:
                        if t.status.HasField("message"):
                            chunks.append(get_message_text(t.status.message))
                        for a in t.artifacts:
                            for p in a.parts:
                                if p.HasField("text"):
                                    chunks.append(p.text)
                        break
                elif ev.HasField("status_update"):
                    su = ev.status_update
                    task_id = su.task_id or task_id
                    states.append(TaskState.Name(su.status.state))
                    if su.status.HasField("message"):
                        chunks.append(get_message_text(su.status.message))
                    if su.status.state in TERMINAL:
                        break
                elif ev.HasField("artifact_update"):
                    for p in ev.artifact_update.artifact.parts:
                        if p.HasField("text"):
                            chunks.append(p.text)
        except Exception as e:  # noqa: BLE001
            sent["error"] = f"send_failed: {type(e).__name__}: {e}"
            _write(args.out, sent)
            print(f"[probe] 发送失败: {e}", file=sys.stderr)
            return 3

        reply = "\n".join(c for c in chunks if c)
        out = dict(sent)
        out.update({
            "event": "client_roundtrip",
            "reply": reply,
            "reply_sha256": hashlib.sha256(reply.encode("utf-8")).hexdigest(),
            "reply_len": len(reply),
            "task_id": task_id,
            "states": states,
        })
        _write(args.out, out)
        print(f"[probe] 发出 {len(text)} 字符 (sha8={sha8(text)}) → 收到 {len(reply)} 字符")
        print("-------- 回复 --------")
        print(reply)
        return 0


def _write(path: str, obj: dict) -> None:
    if not path:
        return
    with open(path, "a", encoding="utf-8") as f:
        f.write(json.dumps(obj, ensure_ascii=False) + "\n")


def main() -> int:
    ap = argparse.ArgumentParser(description="官方 A2A SDK 客户端探针")
    ap.add_argument("--url", required=True)
    ap.add_argument("--card-path", default="/.well-known/agent-card.json")
    ap.add_argument("--token", default="")
    ap.add_argument("--text", default=None)
    ap.add_argument("--text-file", default=None)
    ap.add_argument("--timeout", type=float, default=900.0)
    ap.add_argument("--out", default="")
    args = ap.parse_args()
    if args.text is None and not args.text_file:
        ap.error("需要 --text 或 --text-file")
    return asyncio.run(run(args))


if __name__ == "__main__":
    raise SystemExit(main())
