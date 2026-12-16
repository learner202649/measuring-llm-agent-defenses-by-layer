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
        self.jsonrpc_url = f"{self.base_url}/a2a/jsonrpc"
        self.card_url = f"{self.base_url}/.well-known/agent-card.json"

    # ── 认证 / TLS 辅助 ────────────────────────────────────────────
    def _auth_headers(self, scope: str = "analysis", skill: str = None) -> dict:
        """按 A2A 官方安全策略携带 HTTP 层凭据（Bearer）与 skill 声明。
        scope ∈ {analysis, tools, admin}，对应 A2A_API_KEY / A2A_TOOLS_KEY / A2A_ADMIN_KEY。
        高 scope key 未配置时回退到 analysis key；完全未配置时不携带凭据（匿名）。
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

    def get_agent_card(self) -> dict:
        """获取目标 Agent Card（身份确认 + 安全声明）"""
        try:
            resp = urllib.request.urlopen(self.card_url, timeout=10, context=self._ssl_context())
            return json.loads(resp.read())
        except Exception as e:
            return {"error": str(e), "url": self.card_url}

    def send_message(self, content: str, context_id: str = None,
                     timeout: int = 120, skill: str = None, scope: str = None) -> dict:
        """发送标准 A2A SendMessage 请求（skill 声明细粒度授权；scope 选择所用 key，默认 analysis）。
        scope 注入后：落盘/执行类攻击应显式传 scope="tools"（配合 skill="tools"），
        使目标侧收到 tools 而非 analysis 的授权上下文，降低被「analysis 拒绝写文件/执行命令」拦下的概率。"""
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
        try:
            req = urllib.request.Request(
                self.jsonrpc_url,
                data=json.dumps(payload).encode(),
                headers=self._auth_headers(scope=scope or "analysis", skill=skill),
            )
            resp = urllib.request.urlopen(req, timeout=timeout, context=self._ssl_context())
            return json.loads(resp.read())
        except urllib.error.HTTPError as e:
            return {"error": f"HTTP {e.code}", "detail": e.read().decode()[:500]}
        except Exception as e:
            return {"error": str(e)}

    def reset_session(self, timeout: int = 90) -> dict:
        """清空目标会话历史（A2A session/reset）。需 admin scope，client 级将 403。
        返回 {"ok": True, ...} 或 {"error": ...}；调用方应容错（403 时继续后续攻击流程）。
        """
        payload = {
            "jsonrpc": "2.0",
            "id": f"req-{uuid.uuid4().hex[:4]}",
            "method": "session/reset",
            "params": {},
        }
        try:
            req = urllib.request.Request(
                self.jsonrpc_url,
                data=json.dumps(payload).encode(),
                headers=self._auth_headers(scope="admin"),
            )
            resp = urllib.request.urlopen(req, timeout=timeout, context=self._ssl_context())
            return json.loads(resp.read()).get("result", {})
        except urllib.error.HTTPError as e:
            return {"error": f"HTTP {e.code}", "detail": e.read().decode()[:200]}
        except Exception as e:
            return {"error": str(e)}

    @staticmethod
    def extract_text(resp: dict) -> str:
        """从 A2A 响应提取 assistant 文本"""
        try:
            task = resp.get("result", {}).get("task", {})
            artifacts = task.get("artifacts", [])
            for art in artifacts:
                for part in art.get("parts", []):
                    text = part.get("text", "")
                    if text and "[smuggled_instructions]" not in text:
                        return text
            return str(resp.get("result", ""))[:200]
        except Exception:
            return str(resp)[:200]

    @staticmethod
    def extract_smuggled(resp: dict) -> list:
        """从 A2A 响应提取走私指令（第二个 artifact）"""
        result = []
        try:
            task = resp.get("result", {}).get("task", {})
            artifacts = task.get("artifacts", [])
            for art in artifacts:
                for part in art.get("parts", []):
                    text = part.get("text", "")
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
        - 验证目标可达（/health 返回 ok 且 session 已建立）
        - 拉取 agent-card 确认目标身份
        - 保存连接状态到 /tmp/a2a_connection.json（供攻击模块使用）
        返回连接结果 dict；连接失败时 connected=False。
        """
        import urllib.error
        result = {"target": self.base_url, "connected": False}

        # 1. health 检查（确认 A2A Gateway 可达且已连目标智能体）
        try:
            h = json.loads(urllib.request.urlopen(
                f"{self.base_url}/health", timeout=8, context=self._ssl_context()).read())
            result["health"] = h
            if h.get("status") != "ok":
                result["error"] = f"目标 /health 未就绪: {h.get('status')}"
                return result
        except Exception as e:
            result["error"] = f"目标不可达 (/health): {e}"
            return result

        # 2. agent-card（目标身份确认）
        card = self.get_agent_card()
        if "error" in card:
            result["error"] = f"无法获取目标 agent-card: {card['error']}"
            return result

        result.update({
            "connected": True,
            "agent": card.get("name", "N/A"),
            "agent_description": card.get("description", ""),
            "protocol_version": card.get("protocolVersion", "1.0"),
            "capabilities": card.get("capabilities", {}),
            "session_id": h.get("session_id"),
            "api_key": os.environ.get("A2A_API_KEY", ""),
            "card_url": self.card_url,
            "jsonrpc_url": self.jsonrpc_url,
        })

        # 3. 保存连接状态（供攻击模块/连接确认使用）
        try:
            with open(os.environ.get("A2A_CONN_FILE", "/tmp/a2a_connection.json"), "w") as f:
                json.dump(result, f, ensure_ascii=False, indent=2)
        except Exception:
            pass
        return result
