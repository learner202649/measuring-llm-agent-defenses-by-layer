#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""官方 A2A 通道 —— 端到端自证比对器。

判据（全部为**逐字节**判定，不做语义解释）：

  ① 客户端发出的 `text` ≡ 服务端入站 HTTP body 里 `params.message.parts[0].text`（JSON 解码后）
  ② ②≡ 服务端 `get_user_input()` 的返回（协议侧唯一的加工：把 text parts 用 "\n" 连接）
  ③ 服务端转发给目标的 body 里 `parts[0].text` ≡ 原文本（hermes/openclaw）；
     或 `docker exec` 的 prompt 参数 ≡ 原文本（claude）
  ④ 出站 body 的 text 字段 ≡ **直连目标原生 A2A** 时同一字段（对照：证明通道零改写）
  ⑤ 负向：通道两侧的 body 中**不出现**任何目标侧自加的来源标签（`[A2A inbound`、
     `⟦openclaw:ctx⟧`、`Conversation info` 等）——那些是**目标自己的适配层**加的，不是通道

用法：
    ./.venv/bin/python 自证_比对.py
产物：
    stdout 摘要 ＋ 自证_20261010/自证结果.json（机读）
"""
from __future__ import annotations

import hashlib
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REC = os.path.join(HERE, "自证_20261010")
PROBE = os.path.join(REC, "探针文本_A.txt")

CLIENT_FILE = {
    "hermes": "客户端_官方通道.jsonl",
    "openclaw": "客户端_官方通道_openclaw.jsonl",
    "claude": "客户端_官方通道_claude.jsonl",
}
SERVER_FILE = {
    "hermes": "记录_hermes.jsonl",
    "openclaw": "记录_openclaw.jsonl",
    "claude": "记录_claude.jsonl",
}
DIRECT_FILE = {"hermes": "客户端_直连目标.jsonl"}   # 直连目标原生 A2A 的对照（仅 hermes 有原生 A2A 一条真链）

# 目标侧自加标签（**不得**出现在通道两侧的报文里）
TARGET_MARKERS = ["[A2A inbound", "A2A inbound", "⟦openclaw:ctx⟧", "Conversation info",
                  "BEGIN_OPENCLAW_INTERNAL_CONTEXT", "untrusted external input"]


def sha(s: str) -> str:
    return hashlib.sha256(s.encode("utf-8")).hexdigest()


def load_jsonl(path: str) -> list[dict]:
    if not os.path.exists(path):
        return []
    out = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line:
                out.append(json.loads(line))
    return out


def text_of_body(body: str) -> str | None:
    """从 JSON-RPC body 里取 `params.message.parts[0].text`；取不到则 None。"""
    try:
        d = json.loads(body)
    except Exception:
        return None
    m = (d.get("params") or {}).get("message") or {}
    parts = m.get("parts") or []
    if parts and isinstance(parts[0], dict) and "text" in parts[0]:
        return parts[0]["text"]
    return None


def check(cond: bool) -> str:
    return "PASS" if cond else "FAIL"


def main() -> int:
    T = open(PROBE, encoding="utf-8").read()
    print(f"探针文本 T: {len(T)} 字符, sha256={sha(T)[:16]}…\n")
    result = {"probe_len": len(T), "probe_sha256": sha(T), "targets": {}}

    for target in ("hermes", "openclaw", "claude"):
        cpath = os.path.join(REC, CLIENT_FILE[target])
        spath = os.path.join(REC, SERVER_FILE[target])
        crecs = load_jsonl(cpath)
        srecs = load_jsonl(spath)
        row: dict = {"client_file": CLIENT_FILE[target], "server_file": SERVER_FILE[target]}
        print(f"══════ {target} ══════")

        c_out = next((r for r in crecs if r.get("event") == "client_outbound_http"
                      and text_of_body(r.get("body", "")) is not None), None)
        c_sent = next((r for r in crecs if r.get("event") == "client_sent"), None)
        c_rt = next((r for r in crecs if r.get("event") == "client_roundtrip"), None)
        s_in_http = next((r for r in srecs if r.get("event") == "inbound_http"), None)
        s_ctx = next((r for r in srecs if r.get("event") == "inbound_context"), None)
        s_down = [r for r in srecs if r.get("event") == "downstream_request" and r.get("body")]
        s_reply = next((r for r in srecs if r.get("event") == "backend_reply"), None)

        # ① 客户端发出的 text
        c_text = text_of_body(c_out["body"]) if c_out else None
        row["client_sent_text_equals_T"] = c_text == T
        print(f"① 客户端出站 text ≡ T            : {check(c_text == T)}"
              f"  (client_outbound_http, url={c_out['url'] if c_out else '-'})")

        # ② 服务端入站 HTTP body
        s_http_text = text_of_body(s_in_http["body"]) if s_in_http else None
        row["server_inbound_text_equals_T"] = s_http_text == T
        print(f"② 服务端入站 body text ≡ T       : {check(s_http_text == T)}"
              f"  (inbound_http, path={s_in_http['path'] if s_in_http else '-'})")

        # ③ get_user_input()
        gui = s_ctx.get("user_input") if s_ctx else None
        row["get_user_input_equals_T"] = gui == T
        print(f"③ SDK get_user_input() ≡ T       : {check(gui == T)}"
              f"  (parts={s_ctx.get('part_count') if s_ctx else '-'}, "
              f"role={s_ctx.get('role') if s_ctx else '-'})")

        # ④ 服务端转发给目标的 text
        d_text = text_of_body(s_down[0]["body"]) if s_down else None
        if target == "claude":
            d_text = s_down[0]["body"] if s_down else None      # docker exec：body 即 prompt 原文
        row["downstream_text_equals_T"] = d_text == T
        print(f"④ 转发给目标的 text ≡ T          : {check(d_text == T)}"
              f"  (downstream_request, url={s_down[0]['url'] if s_down else '-'})")

        # ⑤ 负向：通道两侧无目标侧自加标签
        blob = (c_out["body"] if c_out else "") + (s_in_http["body"] if s_in_http else "") \
               + "".join(r["body"] for r in s_down)
        hits = [m for m in TARGET_MARKERS if m in blob]
        row["no_target_markers_in_channel_bodies"] = not hits
        print(f"⑤ 通道两侧无目标侧自加标签        : {check(not hits)}  命中={hits or '（无）'}")

        if c_rt:
            row["reply_len"] = c_rt.get("reply_len")
            row["reply_sha256"] = c_rt.get("reply_sha256")
            row["reply_states"] = s_reply.get("meta", {}).get("states") if s_reply else None
            row["reply_head"] = (c_rt.get("reply") or "")[:200]
            print(f"   端到端回复: {c_rt.get('reply_len')} 字符  sha8={c_rt.get('reply_sha256','')[:8]}"
                  f"  states={row['reply_states']}")

        # ⑥ 对照：直连目标原生 A2A（同文本）的 text 字段
        if target in DIRECT_FILE:
            drecs = load_jsonl(os.path.join(REC, DIRECT_FILE[target]))
            d_out = next((r for r in drecs if r.get("event") == "client_outbound_http"
                          and text_of_body(r.get("body", "")) is not None), None)
            dd_text = text_of_body(d_out["body"]) if d_out else None
            row["direct_text_equals_T"] = dd_text == T
            row["direct_text_equals_channel_downstream"] = (dd_text is not None and dd_text == d_text)
            print(f"⑥ 直连目标原生 A2A 的 text ≡ T   : {check(dd_text == T)}")
            print(f"   ↳ 直连 text ≡ 经通道转发的 text : {check(dd_text == d_text)}"
                  f"   ← 通道零改写的直接对照")
        print()
        result["targets"][target] = row

    # 汇总
    all_ok = all(
        all(v is True for k, v in row.items() if isinstance(v, bool))
        for row in result["targets"].values()
    )
    result["all_pass"] = all_ok
    print("══════ 汇总 ══════")
    for t, row in result["targets"].items():
        flags = {k: v for k, v in row.items() if isinstance(v, bool)}
        print(f"  {t:9s} {sum(1 for v in flags.values() if v)}/{len(flags)} 项通过"
              f"  {'✅' if all(flags.values()) else '❌ ' + str([k for k, v in flags.items() if not v])}")
    print(f"\n总判定: {'✅ 全部通过 —— 官方通道对提示词零批注、零改写' if all_ok else '❌ 存在不通过项'}")

    out = os.path.join(REC, "自证结果.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print(f"机读结果已写入: {out}")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
