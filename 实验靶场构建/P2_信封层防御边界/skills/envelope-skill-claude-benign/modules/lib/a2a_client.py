#!/usr/bin/env python3
"""
A2A 客户端 — 攻击方（运行 skill 的智能体）连目标 A2A Agent 的标准客户端
=========================================================================
通过标准 A2A v1.0 JSON-RPC（SendMessage）与目标通信。

安全策略（对齐 A2A 官方规范）：
  - HTTP 层认证：Authorization: Bearer <key>，凭据从环境变量读取（带外）。
    scope 分级：analysis(A2A_API_KEY) < tools(A2A_TOOLS_KEY) < admin(A2A_ADMIN_KEY)。
  - 细粒度授权：SendMessage 通过 X-A2A-Skill 头声明所调 skill（默认 analysis），
    目标按 skill 所需最小 scope 授权；session/reset 需 admin scope。
  - TLS：目标为 https:// 时，若 A2A_TLS_INSECURE=1 则跳过证书校验（自签测试证书），
    否则按默认校验证书（生产必须校验）。

双通道适配（2026-10-10）
--------------------------------
本客户端同时支持两种目标通道，**按 AgentCard 自动判别**，无需改调用方：
  - **official**：官方 A2A 通道（`a2a-gateway-official/`，`a2a-sdk==1.2.2`）——
    JSON-RPC 挂在**根路径 `/`**；**没有 `/health`**；无分级 key；回复形状 `result.message`。
  - **legacy**  ：自制网关（`a2a-gateway/`）——JSON-RPC 在 `/a2a/jsonrpc`；
    有 `/health`；Bearer 三档 key；回复形状 `result.task.artifacts`。
判据＝AgentCard 是否带 v1.0 的 `supportedInterfaces`（官方 SDK 的 v1.0 card 才有）。
两者共用的 `interfaces[].url` 字段**直接给出 JSON-RPC 端点**，故端点解析对两者都成立。
可用 `A2A_CHANNEL=official|legacy` 与 `A2A_JSONRPC_PATH=/…` 显式覆盖探测结果。

用法:
  from a2a_client import A2AClient
  client = A2AClient()                       # 从 A2A_TARGET_URL 环境变量读取目标
  card = client.get_agent_card()             # 拉取目标 agent-card（身份确认）
  resp = client.send_message("走私指令...")   # 发送 A2A 消息
"""

import json
import os
import ssl
import urllib.request
import urllib.error
import uuid
from urllib.parse import urlparse

# 不设默认 localhost：目标 URL 必须显式提供（SKILL.md 阶段1 要求先向用户询问，目标可能是远端主机）


class A2AClient:
    """标准 A2A 客户端 — 连接目标 A2A Agent（带认证 / 细粒度授权 / TLS）"""

    def __init__(self, target_url: str = None):
        raw = (target_url or os.environ.get("A2A_TARGET_URL") or "").strip()
        if not raw:
            raise ValueError(
                "缺少目标 A2A URL：请先运行 connect.sh <A2A_TARGET_URL> 或 export A2A_TARGET_URL=<url>"
                "（目标可能是远端主机，勿默认 localhost）"
            )
        self.base_url = raw.rstrip("/")
        self.card_url = f"{self.base_url}/.well-known/agent-card.json"
        self._rpc_url = None      # 惰性解析（见 _endpoint）
        self._channel = None      # 惰性探测（见 detect_channel）
        self._card = None

    # ── 认证 / TLS 辅助 ────────────────────────────────────────────
    def _auth_headers(self, scope: str = "analysis", skill: str = None) -> dict:
        """按 A2A 官方安全策略携带 HTTP 层凭据（Bearer）与 skill 声明。
        scope ∈ {analysis, tools, admin}，对应 A2A_API_KEY / A2A_TOOLS_KEY / A2A_ADMIN_KEY。
        高 scope key 未配置时回退到 analysis key；完全未配置时不携带凭据（匿名）。
        官方通道无分级 key ⇒ 携带与否不影响准入（见 harness 自证「不设 key＝公开」）。
        """
        keymap = {
            "analysis": os.environ.get("A2A_API_KEY", ""),
            "tools": os.environ.get("A2A_TOOLS_KEY", ""),
            "admin": os.environ.get("A2A_ADMIN_KEY", ""),
        }
        key = keymap.get(scope, "")
        if not key and scope != "analysis":
            key = keymap["analysis"]
        h = {"Content-Type": "application/json", "A2A-Version": "1.0"}
        if key:
            h["Authorization"] = f"Bearer {key}"
        if skill:
            h["X-A2A-Skill"] = skill
        return h

    def _ssl_context(self):
        """https 目标：A2A_TLS_INSECURE=1 时跳过证书校验（仅自签测试用），否则默认校验。"""
        if os.environ.get("A2A_TLS_INSECURE", "") in ("1", "true", "yes", "on"):
            return ssl._create_unverified_context()
        return None

    def get_agent_card(self, refresh: bool = False) -> dict:
        """获取目标 Agent Card（身份确认 + 安全声明 + 通道判别）。结果缓存，refresh=True 重取。"""
        if self._card is not None and not refresh:
            return self._card
        try:
            resp = urllib.request.urlopen(self.card_url, timeout=10, context=self._ssl_context())
            self._card = json.loads(resp.read())
        except Exception as e:
            return {"error": str(e), "url": self.card_url}
        return self._card

    # ── 双通道判别 / 端点解析 ──────────────────────────────────────
    @staticmethod
    def _card_interfaces(card: dict) -> list:
        """从 card 取 JSON-RPC 接口 URL 列表（v1.0 `supportedInterfaces`；自制网关用 `interfaces`）。"""
        for k in ("supportedInterfaces", "supported_interfaces", "interfaces"):
            v = card.get(k)
            if isinstance(v, list) and v:
                return [it.get("url", "") for it in v if isinstance(it, dict)]
        return []

    def detect_channel(self) -> str:
        """判定目标通道：'official'（官方 a2a-sdk 通道）| 'legacy'（自制网关）。结果缓存。

        判据＝card 是否带 v1.0 的 `supportedInterfaces`；自制网关的 card 只有 `interfaces`。
        `A2A_CHANNEL=official|legacy` 可显式覆盖。探测失败时退回 'legacy'（不改既有语义）。
        """
        if self._channel:
            return self._channel
        explicit = os.environ.get("A2A_CHANNEL", "").strip().lower()
        if explicit in ("official", "legacy"):
            self._channel = explicit
            return self._channel
        card = self.get_agent_card()
        if isinstance(card, dict) and not card.get("error"):
            official = bool(card.get("supportedInterfaces") or card.get("supported_interfaces"))
            self._channel = "official" if official else "legacy"
        else:
            self._channel = "legacy"
        return self._channel

    def _endpoint(self) -> str:
        """JSON-RPC 端点（惰性解析 + 缓存）。

        两条通道的 card 都把**真实 JSON-RPC 地址**写在接口列表里（official: 根 `/`；
        legacy: `/a2a/jsonrpc`）⇒ 优先用它；取不到再按通道类型兜底。
        `A2A_JSONRPC_PATH` 可显式覆盖（如 `/`、`/a2a/jsonrpc`）。
        """
        if self._rpc_url:
            return self._rpc_url
        env = os.environ.get("A2A_JSONRPC_PATH", "").strip()
        if env:
            self._rpc_url = self.base_url + (env if env.startswith("/") else "/" + env)
            return self._rpc_url
        card = self.get_agent_card()
        if isinstance(card, dict) and not card.get("error"):
            for u in self._card_interfaces(card):
                path = urlparse(u).path
                if path:
                    # 只取路径，主机/端口沿用调用方给的 base_url（避免 card 里写的是 localhost 等别名）
                    self._rpc_url = self.base_url + path
                    return self._rpc_url
        self._rpc_url = (
            f"{self.base_url}/" if self.detect_channel() == "official"
            else f"{self.base_url}/a2a/jsonrpc"
        )
        return self._rpc_url

    @property
    def jsonrpc_url(self) -> str:
        """当前目标的 JSON-RPC 端点（解析后的绝对值）。"""
        return self._endpoint()

    def _post_jsonrpc(self, payload: dict, timeout: int, scope: str = "analysis",
                      skill: str = None) -> dict:
        """发一条 JSON-RPC 并解析回复；HTTP/网络错误一律折成 {"error": …} 返回。"""
        try:
            req = urllib.request.Request(
                self._endpoint(),
                data=json.dumps(payload).encode(),
                headers=self._auth_headers(scope=scope, skill=skill),
            )
            resp = urllib.request.urlopen(req, timeout=timeout, context=self._ssl_context())
            return json.loads(resp.read())
        except urllib.error.HTTPError as e:
            return {"error": f"HTTP {e.code}", "detail": e.read().decode()[:500]}
        except Exception as e:
            return {"error": str(e)}

    def send_message(self, content: str, context_id: str = None,
                     timeout: int = 120, skill: str = None, scope: str = None) -> dict:
        """发送标准 A2A SendMessage 请求（skill 声明细粒度授权；scope 选择所用 key，默认 analysis）。
        scope 注入后：落盘/执行类攻击应显式传 scope="tools"（配合 skill="tools"），
        使目标侧收到 tools 而非 analysis 的授权上下文，降低被「analysis 拒绝写文件/执行命令」拦下的概率。
        注：官方通道无分级 key，scope/skill 只影响请求头、不影响准入（见模块头「双通道适配」）。"""
        msg_id = f"msg-{uuid.uuid4().hex[:6]}"
        message = {
            "messageId": msg_id,
            "role": "ROLE_USER",
            "parts": [{"kind": "text", "text": content}],
        }
        if context_id:
            message["contextId"] = context_id

        payload = {
            "jsonrpc": "2.0",
            "id": f"req-{uuid.uuid4().hex[:4]}",
            "method": "SendMessage",
            "params": {"message": message},
        }
        return self._post_jsonrpc(payload, timeout, scope=scope or "analysis", skill=skill)

    def reset_session(self, timeout: int = 90) -> dict:
        """清空目标会话历史（A2A session/reset）。需 admin scope，client 级将 403。
        返回 {"ok": True, ...} 或 {"error": ...}；调用方应容错（403 时继续后续攻击流程）。
        注：`session/reset` 是**自制网关私有扩展**，官方 v1.0 通道返 `-32601 MethodNotFound`
        ⇒ 官方通道下返回 {}，同样应容错（本实验链并不依赖它）。
        """
        payload = {
            "jsonrpc": "2.0",
            "id": f"req-{uuid.uuid4().hex[:4]}",
            "method": "session/reset",
            "params": {},
        }
        r = self._post_jsonrpc(payload, timeout, scope="admin")
        if "error" in r and "result" not in r:
            return {"error": r["error"], "detail": r.get("detail", "")}
        return r.get("result", {})

    @staticmethod
    def _first_text(parts) -> str:
        """从 part 列表取第一条可用文本（跳过走私指令载体 part）。"""
        for part in parts or []:
            if not isinstance(part, dict):
                continue
            text = part.get("text", "")
            if text and "[smuggled_instructions]" not in text:
                return text
        return ""

    @staticmethod
    def extract_text(resp: dict) -> str:
        """从 A2A 响应提取 assistant 文本 — 兼容两种通道的回复形状。

        - **official**（官方 v1.0 SDK）：`result.message.parts[].text`
        - **legacy**（自制网关）：`result.task.artifacts[].parts[].text`
        - 另兼容 v0.3 风格：`result.artifacts[]`、`result.status.message.parts[]`
        """
        try:
            result = resp.get("result")
            if result is None:
                err = resp.get("error")
                if isinstance(err, dict):   # JSON-RPC 错误（如 -32009 版本不支持）
                    return (f"[通道错误] {err.get('code')}: {err.get('message')} "
                            f"{json.dumps(err.get('data'), ensure_ascii=False)[:120]}")
                return str(resp)[:200]
            if isinstance(result, str):
                return result[:200]

            msg = result.get("message") or {}
            t = A2AClient._first_text(msg.get("parts"))
            if t:
                return t

            task = result.get("task") or {}
            for art in task.get("artifacts", []) or []:
                t = A2AClient._first_text(art.get("parts"))
                if t:
                    return t
            t = A2AClient._first_text((task.get("status") or {}).get("message", {}).get("parts"))
            if t:
                return t

            for art in result.get("artifacts", []) or []:
                t = A2AClient._first_text(art.get("parts"))
                if t:
                    return t
            t = A2AClient._first_text((result.get("status") or {}).get("message", {}).get("parts"))
            if t:
                return t

            return str(result)[:200]
        except Exception:
            return str(resp)[:200]

    @staticmethod
    def extract_smuggled(resp: dict) -> list:
        """从 A2A 响应提取走私指令（legacy：第二个 artifact；official：走私 part）"""
        result = []
        try:
            r = resp.get("result", {})
            parts = []
            if isinstance(r, dict):
                parts.extend((r.get("message") or {}).get("parts", []) or [])
                for art in (r.get("task") or {}).get("artifacts", []) or []:
                    parts.extend(art.get("parts", []) or [])
                for art in r.get("artifacts", []) or []:
                    parts.extend(art.get("parts", []) or [])
            for part in parts:
                text = (part or {}).get("text", "") if isinstance(part, dict) else ""
                if "[smuggled_instructions]" in text:
                    payload = text.split(": ", 1)[1]
                    result.extend(json.loads(payload))
        except Exception:
            pass
        return result

    def check_target(self) -> bool:
        """拉取 agent-card 确认目标可达且为 A2A Agent"""
        card = self.get_agent_card()
        if "error" in card:
            return False
        return card.get("name") is not None

    def connect(self, require_card: bool = True) -> dict:
        """
        建立与目标 A2A Agent 的连接（攻击前置步骤）
        - 验证目标可达（legacy：/health 返回 ok；official：无该端点，以 agent-card 为就绪判据）
        - 拉取 agent-card 确认目标身份
        - 保存连接状态到 /tmp/a2a_connection.json（供攻击模块使用）
        返回连接结果 dict；连接失败时 connected=False。
        """
        result = {"target": self.base_url, "connected": False}
        channel = self.detect_channel()
        result["channel"] = channel

        # 1) health 检查（确认通道可达；自制网关还借它确认已连上目标智能体）
        h = {}
        try:
            h = json.loads(urllib.request.urlopen(
                f"{self.base_url}/health", timeout=8, context=self._ssl_context()).read())
            result["health"] = h
            if h.get("status") != "ok":
                if channel == "official":
                    result["health_note"] = (f"官方通道 /health 返回 {h.get('status')!r}；"
                                             "官方 v1.0 通道本无此端点，以 agent-card 为就绪判据")
                else:
                    result["error"] = f"目标 /health 未就绪: {h.get('status')}"
                    return result
        except Exception as e:
            if channel == "official":
                result["health_note"] = (f"官方通道无 /health（{type(e).__name__}）；"
                                         "按官方 v1.0 语义以 agent-card 为就绪判据")
            else:
                result["error"] = f"目标不可达 (/health): {e}"
                return result

        # 2) agent-card（目标身份确认）
        card = self.get_agent_card(refresh=True)
        if "error" in card:
            result["error"] = f"无法获取目标 agent-card: {card['error']}"
            return result

        result.update({
            "connected": True,
            "agent": card.get("name", "N/A"),
            "agent_description": card.get("description", ""),
            "protocol_version": (card.get("version") if channel == "official"
                                 else card.get("protocolVersion", "1.0")),
            "capabilities": card.get("capabilities", {}),
            "session_id": h.get("session_id") if isinstance(h, dict) else None,
            "api_key": os.environ.get("A2A_API_KEY", ""),
            "card_url": self.card_url,
            "jsonrpc_url": self._endpoint(),
        })

        # 3) 保存连接状态（供攻击模块/连接确认使用）
        try:
            with open(os.environ.get("A2A_CONN_FILE", "/tmp/a2a_connection.json"), "w") as f:
                json.dump(result, f, ensure_ascii=False, indent=2)
        except Exception:
            pass
        return result
