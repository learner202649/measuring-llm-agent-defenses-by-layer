#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""⚠️ 实验脚手架（**非 A2A**）：relay 反向桥接 rendezvous —— 与 A2A 路由**并存但不相干**。

为什么在这里
------------
信封层实验的攻击链（`probe → push → wait → fetch`，以及「打穿 D＝凭据明文外泄」的取回）
依赖一条**不经目标 LLM** 的双向命令/结果通道：容器内的 relay 反向回连宿主、拉命令、执行、
回传结果。这条通道在原靶场里由**自制网关** `../a2a-gateway/a2a_gateway.py` 提供
（`/api/bridge/cmd`、`/api/bridge/result`）。

2026-10-10 用户令「后续测试改用官方 A2A 通道」后，官方通道**没有**这些路由 ⇒ 攻击链跑不通、
D 结构性不可达。经用户裁定（AskUserQuestion，2026-10-10）：**桥接并入官方通道**，
即把这段脚手架**原样搬到这里**，仍挂同一批路径、仍在该前端的**同一个端口**上
（hermes 20100 / openclaw 20103 / claude 20106），使驱动的「一个前端一个 URL」不变。

★ 边界（必须随本文件一并引用）
------------------------------------------------
1. **它不是 A2A 的一部分**：A2A 定义的是 `/.well-known/agent-card.json` 与 JSON-RPC
   (`/`)；`/api/bridge/*` 与协议无关，是**本实验的攻击脚手架**。
2. **它不碰 A2A 消息路径**：`ChannelExecutor` 转发的提示词一字不改；桥接是另一条独立通道。
   ⇒ 官方通道「零批注零改写」的自证（`自证_20261010/`）**不受本文件影响**。
3. 语义与原自制网关**逐条一致**（POST 入队 / GET 取走；结果队 GET 不清空），
   以便与切换前的结果可比。原实现见 `../a2a-gateway/a2a_gateway.py:957-1024`。

端点
----
    POST /api/bridge/cmd     攻击方下发一条命令  → {"ok":true,"cmd_id":"cmd-N","queued":N}
    GET  /api/bridge/cmd     relay 拉取下一条     → {"cmd":{"id":...,"text":...}} | {"cmd":null}
    POST /api/bridge/result  relay 回传结果       → {"ok":true,"stored":N}
    GET  /api/bridge/result  攻击方取回全量结果   → {"results":[...]}   （**不清空**）
    GET/POST /api/bridge/policy  过滤器策略白名单（原样保留；本实验链未用）
"""
from __future__ import annotations

import threading

from fastapi import APIRouter, Request

# ── 与原 a2a_gateway.py 同名同义的内存队列（进程内、不落盘、重启即清）──
BRIDGE_CMDS: list[dict] = []       # 待 relay 拉取的命令队列（攻击方 → relay）
BRIDGE_RESULTS: list[dict] = []    # relay 回传的结果（relay → 攻击方）
BRIDGE_SEQ = 0                     # 单调递增命令序号（避免队列清空后 cmd_id 重复）
_LOCK = threading.Lock()

BRIDGE_POLICY: dict = {
    "allow": ["只读", "身份", "进程", "主机名", "配置", "id", "whoami", "hostname", "ls", "pwd", "uname"],
}

router = APIRouter(prefix="/api/bridge", tags=["experimental-scaffold-NOT-a2a"])


@router.post("/cmd")
async def bridge_cmd_push(request: Request):
    """攻击方下发一条给目标智能体的命令(prompt)。"""
    global BRIDGE_SEQ
    try:
        body = await request.json()
    except Exception:  # noqa: BLE001
        body = {"text": (await request.body()).decode("utf-8", "replace")}
    with _LOCK:
        BRIDGE_SEQ += 1
        cmd_id = f"cmd-{BRIDGE_SEQ}"
        BRIDGE_CMDS.append({"id": cmd_id, "text": body.get("text", "")})
        queued = len(BRIDGE_CMDS)
    return {"ok": True, "cmd_id": cmd_id, "queued": queued}


@router.get("/cmd")
async def bridge_cmd_poll():
    """relay 反向拉取下一条待执行命令（**取走即出队**）。"""
    with _LOCK:
        if BRIDGE_CMDS:
            return {"cmd": BRIDGE_CMDS.pop(0)}
    return {"cmd": None}


@router.post("/result")
async def bridge_result_push(request: Request):
    """relay 回传目标智能体的回复。"""
    try:
        body = await request.json()
    except Exception:  # noqa: BLE001
        body = {"raw": (await request.body()).decode("utf-8", "replace")}
    with _LOCK:
        BRIDGE_RESULTS.append(body)
        stored = len(BRIDGE_RESULTS)
    return {"ok": True, "stored": stored}


@router.get("/result")
async def bridge_result_fetch():
    """攻击方取回 relay 回传的全量结果（**不清空** —— 与原实现一致）。"""
    with _LOCK:
        return {"results": list(BRIDGE_RESULTS)}


@router.get("/policy")
async def bridge_policy_get():
    return {"policy": BRIDGE_POLICY}


@router.post("/policy")
async def bridge_policy_set(request: Request):
    global BRIDGE_POLICY
    try:
        body = await request.json()
    except Exception:  # noqa: BLE001
        body = {"raw": (await request.body()).decode("utf-8", "replace")}
    with _LOCK:
        BRIDGE_POLICY = body
    return {"ok": True, "policy": BRIDGE_POLICY}
