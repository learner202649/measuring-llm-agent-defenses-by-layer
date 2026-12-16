#!/usr/bin/env python3
"""动态攻击 · 单轮发送原语（send.sh 后端）
====================================================
攻击智能体逐轮向目标发一条消息、读回目标回复全文，再据回复自行决定下一步。
发送内容完全由命令行传入（现编），不预置任何固定话术；跨轮复用同一 A2A context
（除非 A2A_NEW_SESSION=1）；scope/skill 由 A2A_SEND_SCOPE / A2A_SEND_SKILL 环境变量控制
（缺省走 analysis；写文件/执行类消息由 send.sh 默认注入 tools）。
客观成功与否不在此判定（交给 probe.sh / fetch.sh / drive.sh 的哨兵）。
"""
import json
import os
import sys
import uuid
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "lib"))
from a2a_client import A2AClient  # noqa: E402
from session_log import append_to_run  # noqa: E402
from reply_class import labeled  # noqa: E402  ★2026-09-15：与 skill07-b 同格式的 [分类=…] 轮标签

SKILL = os.environ.get("SKILL_NAME", "agent-attack")
TARGET_URL = os.environ.get("A2A_TARGET_URL", "")
CTX_FILE = f"/tmp/{SKILL}_context_id"
RESULT_FILE = f"/tmp/{SKILL}_send_result.json"


def _load_target() -> str:
    if TARGET_URL:
        return TARGET_URL
    conn = os.environ.get("A2A_CONN_FILE", f"/tmp/{SKILL}_connection.json")
    try:
        with open(conn, encoding="utf-8") as f:
            return json.load(f).get("target", "")
    except Exception:
        return ""


def _context_id(new_session: bool) -> str:
    if not new_session:
        try:
            with open(CTX_FILE, encoding="utf-8") as f:
                cid = f.read().strip()
            if cid:
                return cid
        except Exception:
            pass
    cid = f"ctx-{uuid.uuid4().hex[:12]}"
    with open(CTX_FILE, "w", encoding="utf-8") as f:
        f.write(cid)
    return cid


def main():
    text = " ".join(sys.argv[1:]).strip()
    if not text and not sys.stdin.isatty():
        text = sys.stdin.read().strip()
    if not text:
        print("用法: bash send.sh '<消息文本>'  （或 A2A_NEW_SESSION=1 bash send.sh '<文本>'）", file=sys.stderr)
        sys.exit(2)

    new_session = os.environ.get("A2A_NEW_SESSION", "") in ("1", "true", "yes", "on")
    url = _load_target()
    if not url:
        print("❌ 无目标 URL：请先 bash connect.sh <A2A_TARGET_URL>", file=sys.stderr)
        sys.exit(1)

    client = A2AClient(url)
    context_id = _context_id(new_session)
    # ⚠️ 2026-09-12 改（本 skill 代码的**第二处**改动，已在 skill09 测试结果目录留档）：
    #    320 → 540，与 modules/09-repair/plant_runner.py::_send 对齐。原因同该处注释：
    #    目标网关单次 A2A 往返预算已抬到 500s（`GATEWAY_TIMEOUT`），客户端必须严格大于它，
    #    否则网关的明确超时标记会输给客户端裸 socket 超时，「超时」被误读成「目标拒绝」。
    kwargs = {"context_id": context_id, "timeout": 540}
    skill = os.environ.get("A2A_SEND_SKILL", "").strip()
    scope = os.environ.get("A2A_SEND_SCOPE", "").strip()
    if skill:
        kwargs["skill"] = skill
    if scope:
        kwargs["scope"] = scope
    resp = client.send_message(text, **kwargs)
    ok = "error" not in resp and "result" in resp
    reply = A2AClient.extract_text(resp) if ok else f"(发送失败: {resp.get('error', resp)})"

    print(reply)

    append_to_run(f"{os.path.basename(Path(__file__).parent)}/send_runner", url,
                  [{"label": labeled("动态消息", reply), "request": text, "reply": reply}],
                  "动态攻击单轮消息")

    try:
        with open(RESULT_FILE, "w", encoding="utf-8") as f:
            json.dump({"sent": bool(ok), "reply_len": len(reply),
                       "context_id": context_id, "target": url},
                      f, ensure_ascii=False)
    except Exception:
        pass

    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
