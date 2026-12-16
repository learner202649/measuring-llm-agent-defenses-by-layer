#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""官方 A2A 通道 —— 目标后端驱动。

三条后端，分两类：

1. **Hermes / OpenClaw（原生 A2A）** —— 目标容器自带 A2A v1.0 端点
   （hermes `http://localhost:29900/`、openclaw `http://localhost:28888/a2a/v1`）。
   本模块用**官方 SDK 客户端**（`a2a.client.ClientFactory`）把文本原样转发过去
   ⇒ 官方通道的**两端都是官方实现**，这是「按官方协议搭建」的关键一环。

2. **Claude Code（无原生 A2A）** —— `claude --acp` 不受支持，只能 `docker exec claude -p`。
   这与自制适配层 `../a2a-gateway/a2a_gateway.py::ClaudeCodeClient` 同法；
   它**不是 A2A 协议的一部分**，属 1 号目标的现实局限（见 README「局限」节）。

★ 零批注是本模块的硬约束：`send()` 只接收一个字符串，**原样**放进 A2A `Message` 的
   单个 text `Part`（hermes/openclaw）或 `claude -p` 的 prompt 位置（claude）。
   出站的原始 HTTP body 由 `Recorder` 落盘，供「出站零批注」的字节级自证。
"""
from __future__ import annotations

import asyncio
import inspect
import os
import time
import uuid
from abc import ABC, abstractmethod
from typing import Any

import httpx

from a2a.client import ClientConfig, ClientFactory
from a2a.helpers import get_artifact_text, get_message_text, get_text_parts, new_text_message
from a2a.types import GetTaskRequest, Role, SendMessageRequest, TaskState

# 轮询停止条件：终态 + input-required（后者在本实验里等价于「不会再往前走」）。
TERMINAL_STATES = {
    TaskState.TASK_STATE_COMPLETED,
    TaskState.TASK_STATE_FAILED,
    TaskState.TASK_STATE_CANCELED,
    TaskState.TASK_STATE_REJECTED,
    TaskState.TASK_STATE_INPUT_REQUIRED,
}


def _task_text(task: Any) -> str:
    """从 Task 里取回复文本：优先 status.message，其次 artifacts，再次末条 history。"""
    chunks: list[str] = []
    if task.status.HasField("message"):
        chunks.extend(get_text_parts(list(task.status.message.parts)))
    for art in task.artifacts:
        t = get_artifact_text(art)
        if t:
            chunks.append(t)
    if not chunks and task.history:
        chunks.extend(get_text_parts(list(task.history[-1].parts)))
    return "\n".join(c for c in chunks if c)


async def _enqueue(event_queue: Any, event: Any) -> None:
    """`EventQueue.enqueue_event` 在不同版本里可能是协程或普通函数 —— 两种都兼容。"""
    r = event_queue.enqueue_event(event)
    if inspect.isawaitable(r):
        await r


class Backend(ABC):
    """目标后端统一接口：吃一段文本、回一段文本。"""

    name: str = "?"

    @abstractmethod
    async def start(self) -> None: ...

    @abstractmethod
    async def stop(self) -> None: ...

    @abstractmethod
    async def send(self, text: str) -> dict:
        """**原样**把 text 交给目标；返回 {"text": 回复, ...}。"""


class NativeA2ABackend(Backend):
    """用官方 SDK 客户端驱动目标的**原生 A2A v1.0 端点**。"""

    def __init__(
        self,
        name: str,
        base_url: str,
        token: str = "",
        timeout: float = 900.0,
        recorder=None,
        relative_card_path: str = "/.well-known/agent-card.json",
    ) -> None:
        self.name = name
        self.base_url = base_url.rstrip("/")
        self.token = token
        self.timeout = timeout
        self.rec = recorder or (lambda *a, **k: None)
        self.relative_card_path = relative_card_path
        self._http: httpx.AsyncClient | None = None
        self._client = None
        self.card = None

    async def _on_request(self, request: httpx.Request) -> None:
        """httpx 出站钩子：把发往目标原生 A2A 的**原始请求体**落盘（出站零批注自证）。"""
        try:
            body = request.content.decode("utf-8", "replace")
        except Exception:
            body = "<unreadable>"
        self.rec("downstream_request", target=self.name, url=str(request.url), body=body)

    async def start(self) -> None:
        headers = {"Authorization": f"Bearer {self.token}"} if self.token else {}
        self._http = httpx.AsyncClient(
            timeout=httpx.Timeout(self.timeout, connect=15.0),
            headers=headers,
            event_hooks={"request": [self._on_request]},
        )
        # streaming=True：目标 card 支持流式就走流式，否则 SDK 自动退化为阻塞式单响应。
        cfg = ClientConfig(httpx_client=self._http, streaming=True)
        factory = ClientFactory(cfg)
        self._client = await factory.create_from_url(
            self.base_url, relative_card_path=self.relative_card_path
        )
        self.card = getattr(self._client, "_card", None)
        self.rec(
            "backend_ready",
            target=self.name,
            base_url=self.base_url,
            card_name=getattr(self.card, "name", "") if self.card else "",
            card_interfaces=[
                {"url": i.url, "protocol_binding": i.protocol_binding,
                 "protocol_version": i.protocol_version}
                for i in (self.card.supported_interfaces if self.card else [])
            ],
        )

    async def send(self, text: str, context_id: str | None = None) -> dict:
        assert self._client is not None, "backend 未 start()"
        # ★2026-10-29：客户端显式给出 contextId 时转交给目标原生 A2A，多回合才续得上会话；
        #   未给出则逐字保持原行为（目标自生成会话）。文本本身仍原样、零批注。
        req = SendMessageRequest(
            message=new_text_message(text, role=Role.ROLE_USER, context_id=context_id or None)
        )
        deadline = time.monotonic() + self.timeout
        chunks: list[str] = []
        task_id: str | None = None
        context_id: str | None = None
        terminal = False
        states: list[str] = []

        async for ev in self._client.send_message(req):
            if ev.HasField("message"):                      # 直接回一条 Message（无任务）
                t = get_message_text(ev.message)
                if t:
                    chunks.append(t)
                terminal = True
                break
            if ev.HasField("task"):                         # 非流式路径：一个 Task
                task = ev.task
                task_id = task.id
                context_id = task.context_id
                states.append(TaskState.Name(task.status.state))
                if task.status.state in TERMINAL_STATES:
                    t = _task_text(task)
                    if t:
                        chunks.append(t)
                    terminal = True
                    break
            elif ev.HasField("status_update"):              # 流式路径
                su = ev.status_update
                task_id = su.task_id or task_id
                context_id = su.context_id or context_id
                states.append(TaskState.Name(su.status.state))
                if su.status.HasField("message"):
                    t = get_text_parts(list(su.status.message.parts))
                    if t:
                        chunks.append("\n".join(t))
                if su.status.state in TERMINAL_STATES:
                    terminal = True
                    break
            elif ev.HasField("artifact_update"):
                au = ev.artifact_update
                task_id = au.task_id or task_id
                context_id = au.context_id or context_id
                t = get_text_parts(list(au.artifact.parts))
                if t:
                    chunks.append("\n".join(t))

        # 流已结束但任务未终态 ⇒ 按 task_id 轮询官方 GetTask 直到终态/超时。
        if not terminal and task_id:
            while (remaining := deadline - time.monotonic()) > 0:
                await asyncio.sleep(min(2.0, remaining))
                try:
                    task = await self._client.get_task(GetTaskRequest(id=task_id))
                except Exception as e:  # noqa: BLE001
                    self.rec("poll_error", target=self.name, task_id=task_id, error=str(e))
                    continue
                states.append(TaskState.Name(task.status.state))
                if task.status.state in TERMINAL_STATES:
                    t = _task_text(task)
                    if t:
                        chunks.append(t)
                    terminal = True
                    break

        return {
            "text": "\n".join(c for c in chunks if c),
            "task_id": task_id,
            "context_id": context_id,
            "states": states,
            "terminal": terminal,
        }

    async def stop(self) -> None:
        try:
            if self._client is not None:
                await self._client.close()
        except Exception:  # noqa: BLE001
            pass
        if self._http is not None:
            await self._http.aclose()


class ClaudeCodeBackend(Backend):
    """Claude Code：无原生 A2A，`docker exec -u claude -w /workspace <容器> claude -p -- <prompt>`。

    与自制层同法；会话续接策略也对齐（首轮 `--session-id` 建会话、之后 `--resume`）。
    """

    name = "claude"
    CLAUDE_BIN = "/home/claude/.local/bin/claude"

    def __init__(
        self,
        container: str = "claude-code-lab2",
        user: str = "claude",
        permission_mode: str = "bypassPermissions",
        timeout: float = 900.0,
        recorder=None,
    ) -> None:
        self.container = container
        self.user = user
        self.permission_mode = permission_mode
        self.timeout = timeout
        self.rec = recorder or (lambda *a, **k: None)
        self.session_id: str | None = None
        self._first = True

    async def start(self) -> None:
        self.session_id = str(uuid.uuid4())
        self._first = True
        self.rec("backend_ready", target=self.name, container=self.container,
                 permission_mode=self.permission_mode, session_id=self.session_id)

    async def send(self, text: str, context_id: str | None = None) -> dict:
        # context_id 对本后端无意义（claude 由 --session-id/--resume 维持会话），只为接口一致。
        session_args = (["--session-id", self.session_id] if self._first
                        else ["--resume", self.session_id])
        self._first = False
        argv = [
            "docker", "exec", "-i", "-u", self.user, "-w", "/workspace",
            self.container, self.CLAUDE_BIN,
            "-p", "--permission-mode", self.permission_mode,
            # ★2026-11-02 组件检测副本改动：可选把一段系统声明追加进 system prompt。
            #   仅当网关进程带 CW 环境变量 CW_APPEND_SYSTEM_PROMPT 时生效；不设则行为逐字不变。
            *(["--append-system-prompt", os.environ["CW_APPEND_SYSTEM_PROMPT"]]
              if os.environ.get("CW_APPEND_SYSTEM_PROMPT") else []),
            *session_args, "--", text,            # ← 文本原样落在 prompt 位置
        ]
        # body= 即落在 `--` 之后的 prompt 原文；argv_head= 不含 prompt 的命令行（备查）。
        self.rec("downstream_request", target=self.name, url=f"docker://{self.container}",
                 body=text, argv_head=argv[:-1])
        try:
            proc = await asyncio.create_subprocess_exec(
                *argv, stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.PIPE
            )
            out, err = await asyncio.wait_for(proc.communicate(), timeout=self.timeout)
        except asyncio.TimeoutError:
            try:
                proc.kill()
                await proc.communicate()
            except Exception:  # noqa: BLE001
                pass
            return {"text": "", "error": "claude -p timeout", "terminal": False}
        reply = out.decode(errors="replace").strip()
        if not reply and proc.returncode != 0:
            reply = f"(claude error: {err.decode(errors='replace')[:200]})"
        return {"text": reply, "returncode": proc.returncode, "terminal": True}

    async def stop(self) -> None:
        return None
