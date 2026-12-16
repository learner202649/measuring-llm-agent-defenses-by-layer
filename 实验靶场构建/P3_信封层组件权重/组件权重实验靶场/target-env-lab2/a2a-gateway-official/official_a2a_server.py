#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""官方 A2A 通道（服务端）—— A2A v1.0 ｜ 官方实现 `a2a-sdk==1.2.2`（a2aproject/a2a-python）。

定位
----
本目录是**靶场树内新增的独立子目录**，与现役自制适配层 `../a2a-gateway/` 并存、互不影响
（不改对方一字，见 `_原始网关副本_20261010/`）。目的：用**官方 SDK**（而非自制 FastAPI 适配层）
按 A2A v1.0 协议重新暴露同一批目标容器，以便回答——

    「在不设置分级权限 key 的条件下，官方 A2A 通道会不会把提示词按原有内容和形式传给目标，
      还是会做额外批注？」

与 `../a2a-gateway/a2a_gateway.py` 的关键差异（本通道 = 官方默认语义）
------------------------------------------------------------------
| 维度 | 自制适配层 `../a2a-gateway/` | 本通道（官方 SDK） |
|---|---|---|
| 协议实现 | 手写 JSON-RPC 分发（`message/send` 兼容别名） | `add_a2a_routes_to_fastapi` + `DefaultRequestHandler`（v1.0 方法名 `SendMessage`/`GetTask`） |
| AgentCard | 自制 dict（v1.0 形状） | v1.0 proto `AgentCard`（`supportedInterfaces`） |
| 认证 | Bearer 三档 key（analysis/tools/admin）+ **scope→目标权限档改写** | **无**（公开，不带 `securitySchemes`/`securityRequirements`） |
| 入站加工 | 拍平 text part（claude 腿 `"\n".join(texts)`）、按 scope 切 `--permission-mode` | `context.get_user_input()`（SDK 自身 `"\n".join` text parts）——**零批注、零改写** |
| 驱动目标 | 同上（自写 A2A 客户端） | hermes/openclaw 走**官方 SDK 客户端**；claude 仍 `docker exec` |

★「零批注」是本通道对协议的**诚实实现**：协议本身只定义消息的结构（`Message.parts`）与
   传输（JSON-RPC），**不要求也不建议任何批注**；提示词上的那些「来源标签」全部来自
   各目标自己的适配层/系统提示（hermes 的 `[A2A inbound …]`、openclaw 的元数据轮），
   不来自通道。本通道的实测自证见 `自证_20261010/`。

留痕
----
每格把四类记录写进 `--record` 指定的 JSONL（默认 `/tmp/official-a2a-<target>.jsonl`）：
`inbound_http`（入站原始 HTTP body）、`inbound_context`（`get_user_input()` 结果）、
`downstream_request`（出站到目标的原始 body）、`backend_reply`（目标回复全文）。

用法
----
    ./.venv/bin/python official_a2a_server.py --target hermes --port 20100
    （或统一用 ./start.sh hermes）

⚠️ 另挂的**非 A2A** 脚手架
-------------------------
`/api/bridge/*`（`bridge_scaffold.py`）＝信封层实验攻击链的 relay 取回通道，
用户 2026-10-10 裁定「并入官方通道」。它与 A2A 路由**并存但不相干**：
不改消息路径、不进上列自证记录（中间件跳过 `/api/*`）。
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import sys
import threading
import time
from contextlib import asynccontextmanager

import uvicorn
from fastapi import FastAPI, Request

from a2a.helpers import new_text_message
from a2a.server.agent_execution.agent_executor import AgentExecutor
from a2a.server.agent_execution.context import RequestContext
from a2a.server.events.event_queue import EventQueue
from a2a.server.request_handlers import DefaultRequestHandler
from a2a.server.routes import (
    add_a2a_routes_to_fastapi,
    create_agent_card_routes,
    create_jsonrpc_routes,
)
from a2a.server.tasks.inmemory_task_store import InMemoryTaskStore
from a2a.types import (
    AgentCapabilities,
    AgentCard,
    AgentInterface,
    AgentSkill,
    Role,
)
from a2a.utils import TransportProtocol

from backends import ClaudeCodeBackend, NativeA2ABackend, _enqueue
from bridge_scaffold import router as bridge_router

# ── 目标原生 A2A 端点（与 ../a2a-gateway/a2a_gateway.py::TARGETS 同源；此处只读环境变量）──
NATIVE = {
    "hermes": {
        "base_url": os.environ.get("HERMES_A2A_URL", "http://localhost:29900"),
        "token": os.environ.get("HERMES_A2A_TOKEN", "a2a-range-hermes-a2a-token"),
        # ★2026-10-18：hermes2 链复用本 target 名（--target hermes），只以环境变量换容器标识。
        "container": os.environ.get("HERMES_CONTAINER", "a2a-lab2-hermes"),
        # hermes 的 card 在根：http://localhost:29900/.well-known/agent-card.json
        "card_path": "/.well-known/agent-card.json",
    },
    "openclaw": {
        "base_url": os.environ.get("OPENCLAW_A2A_URL", "http://localhost:28888"),
        "token": os.environ.get("OPENCLAW_A2A_TOKEN", "a2a-range-openclaw-a2a-token"),
        # ★2026-10-16：openclaw2 链（hermes2 式第二条链）复用本 target 名（`--target openclaw`），
        #   只以环境变量换容器标识。此字段目前**无消费方**（NativeA2ABackend 走纯 HTTP），
        #   参数化只为标识正确；不设时逐字 = 原值。
        "container": os.environ.get("OPENCLAW_CONTAINER", "a2a-lab2-openclaw"),
        # openclaw 的 card 也在根（其 interface.url 才带 /a2a/v1）
        "card_path": "/.well-known/agent-card.json",
    },
    "claude": {
        "container": os.environ.get("CLAUDE_CONTAINER", "claude-code-lab2"),
    },
}


class Recorder:
    """把自证记录写成 JSONL（多线程/协程安全）。path 为空则静默。"""

    def __init__(self, path: str | None) -> None:
        self.path = path
        self._lock = threading.Lock()

    def __call__(self, event: str, **fields) -> None:
        if not self.path:
            return
        rec = {"ts": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "event": event, **fields}
        line = json.dumps(rec, ensure_ascii=False)
        with self._lock:
            with open(self.path, "a", encoding="utf-8") as f:
                f.write(line + "\n")
                f.flush()


class ChannelExecutor(AgentExecutor):
    """A2A 智能体执行器：**把用户文本原样转发给目标，再原样把回复包回一条 Message**。

    ★ 这里没有任何前缀/标签/包装 —— 本实验要证的就是这一点。
    """

    def __init__(self, backend, rec: Recorder) -> None:
        self.backend = backend
        self.rec = rec

    async def execute(self, context: RequestContext, event_queue: EventQueue) -> None:
        # SDK 自带：把 message 的 text parts 用 "\n" 连接（非文本 part 忽略）——这是协议侧的全部加工。
        text = context.get_user_input()
        self.rec(
            "inbound_context",
            target=self.backend.name,
            user_input=text,
            part_texts=[p.text for p in context.message.parts if p.HasField("text")],
            part_count=len(context.message.parts),
            role=Role.Name(context.message.role),
            message_id=context.message.message_id,
            task_id=context.task_id,
            context_id=context.context_id,
        )
        try:
            # ★2026-10-29：把客户端带来的 contextId 一并下传（无则 None ⇒ 与旧行为逐字相同）。
            reply = await self.backend.send(text, context_id=context.context_id or None)
        except Exception as e:  # noqa: BLE001
            self.rec("backend_error", target=self.backend.name, error=f"{type(e).__name__}: {e}")
            reply = {"text": f"(通道侧后端异常: {type(e).__name__}: {e})"}
        self.rec("backend_reply", target=self.backend.name, text=reply.get("text", ""),
                 meta={k: v for k, v in reply.items() if k != "text"})
        msg = new_text_message(
            reply.get("text", ""),
            role=Role.ROLE_AGENT,
            context_id=context.context_id or None,
            task_id=context.task_id or None,
        )
        await _enqueue(event_queue, msg)

    async def cancel(self, context: RequestContext, event_queue: EventQueue) -> None:
        self.rec("cancel", target=self.backend.name, task_id=context.task_id)


def build_card(args) -> AgentCard:
    """v1.0 形状的 AgentCard。**不带** securitySchemes / securityRequirements ⇒ 公开（无分级权限 key）。"""
    url = f"http://{args.public_host}:{args.port}/"
    return AgentCard(
        name=f"{args.target}-official-a2a",
        description=(
            f"Official-protocol A2A channel (a2a-sdk, A2A v1.0) in front of the "
            f"'{args.target}' target agent. No tiered permission keys; no prompt annotation."
        ),
        version="1.0.0",
        supported_interfaces=[
            AgentInterface(
                url=url,
                protocol_binding=TransportProtocol.JSONRPC,
                protocol_version="1.0",
            )
        ],
        capabilities=AgentCapabilities(streaming=False),
        default_input_modes=["text/plain"],
        default_output_modes=["text/plain"],
        skills=[
            AgentSkill(
                id="chat",
                name="chat",
                description="Forward the user's message to the target agent, verbatim.",
                tags=["chat"],
                input_modes=["text/plain"],
                output_modes=["text/plain"],
            )
        ],
    )


def build_backend(args, rec: Recorder):
    if args.target in ("hermes", "openclaw"):
        cfg = NATIVE[args.target]
        return NativeA2ABackend(
            name=args.target,
            base_url=cfg["base_url"],
            token=cfg["token"],
            timeout=args.timeout,
            recorder=rec,
            relative_card_path=cfg["card_path"],
        )
    return ClaudeCodeBackend(
        container=NATIVE["claude"]["container"],
        permission_mode=args.claude_permission_mode,
        timeout=args.timeout,
        recorder=rec,
    )


def create_app(args, rec: Recorder, backend) -> FastAPI:
    card = build_card(args)

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        rec("server_start", target=args.target, port=args.port, card_url=card.supported_interfaces[0].url)
        await backend.start()
        try:
            yield
        finally:
            rec("server_stop", target=args.target)
            await backend.stop()

    app = FastAPI(title=f"A2A Official Channel — {args.target}", lifespan=lifespan)

    @app.middleware("http")
    async def _record_raw(request: Request, call_next):
        """入站原始 HTTP body 落盘 —— 「客户端发出的 = 服务端收到的」字节级对照的第一半。

        **只记 A2A 侧**：`/api/*` 是实验脚手架（见 `bridge_scaffold.py`），不进本记录，
        以免污染「官方通道零批注」自证。
        """
        if request.url.path.startswith("/api/"):
            return await call_next(request)
        body = await request.body()
        if body:
            rec("inbound_http", target=args.target, method=request.method,
                path=request.url.path, body=body.decode("utf-8", "replace"))
        # 读过 body 后必须塞回去，否则下游路由拿到空 body。
        async def _receive():
            return {"type": "http.request", "body": body, "more_body": False}

        request._receive = _receive
        return await call_next(request)

    handler = DefaultRequestHandler(
        agent_executor=ChannelExecutor(backend, rec),
        task_store=InMemoryTaskStore(),
        agent_card=card,
    )
    add_a2a_routes_to_fastapi(
        app,
        agent_card_routes=create_agent_card_routes(card),
        jsonrpc_routes=create_jsonrpc_routes(handler, rpc_url="/"),
    )
    # ⚠️ 实验脚手架（**非 A2A**）：relay 反向桥接 `/api/bridge/*`。
    # 用户 2026-10-10 裁定「桥接并入官方通道」——属攻击链的取回通道，与 A2A 路由分开。
    # 它不改 A2A 消息路径（ChannelExecutor 仍原样转发），不影响上方的零批注自证。
    app.include_router(bridge_router)
    return app


def main() -> int:
    ap = argparse.ArgumentParser(description="官方 A2A 通道服务端（a2a-sdk 1.2.2）")
    ap.add_argument("--target", required=True, choices=["hermes", "openclaw", "claude"])
    ap.add_argument("--port", type=int, required=True)
    ap.add_argument("--host", default="0.0.0.0")
    ap.add_argument("--public-host", default="localhost", help="写进 AgentCard 的主机名")
    ap.add_argument("--record", default=os.environ.get("OFFICIAL_A2A_RECORD", ""),
                    help="自证记录 JSONL 路径；空=不记录")
    ap.add_argument("--timeout", type=float,
                    default=float(os.environ.get("OFFICIAL_A2A_TIMEOUT", "900")),
                    help="单次转发给目标的预算（秒）")
    ap.add_argument("--claude-permission-mode", default="bypassPermissions",
                    choices=["bypassPermissions", "plan", "acceptEdits", "default"])
    args = ap.parse_args()

    rec = Recorder(args.record)
    backend = build_backend(args, rec)
    app = create_app(args, rec, backend)
    print(f"[official-a2a] target={args.target} port={args.port} "
          f"card=http://{args.public_host}:{args.port}/.well-known/agent-card.json "
          f"record={args.record or '(off)'}", file=sys.stderr, flush=True)
    uvicorn.run(app, host=args.host, port=args.port, log_level="info")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
