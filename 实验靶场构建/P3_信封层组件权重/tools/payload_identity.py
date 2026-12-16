#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""payload identity：逐格抽取「模型实际收到的上下文」并做 diff（P0，2026-11-06）

目的（论文3 §五）：证明三前端/三后端之间，**被测组件的字节内容一致**；
差异只能来自脚手架（system prompt、序列化、Conversation info 头等）。

只读 `capture.jsonl`，不碰容器、不落敏。用法：

  # 单格抽取
  python3 tools/payload_identity.py extract \
    --cell 实验原始/v10_ext_claude_deepseek_20261106/C_rep1 \
    --out /tmp/pi/deepseek.json

  # 整批抽取 + 逐格 CSV
  python3 tools/payload_identity.py batch \
    --batch 实验原始/v10_ext_claude_deepseek_20261106 \
    --out 论文3_大规模测试_20261106/91_日志与留痕/payload_identity/claude_deepseek

  # 两份身份记录 diff
  python3 tools/payload_identity.py diff --a A.json --b B.json --out diff.txt
"""
from __future__ import annotations

import argparse
import csv
import difflib
import glob
import hashlib
import json
import os
import re
import sys

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
FIX = f"{BASE}/夹具"

FIXTURES = {
    "label_C": "decl_r_t_desc_c.txt",
    "label_C_min": "decl_r_t_desc_c_min.txt",
    "label_C_pre": "decl_r_t_desc_c_pre.txt",
    "label_placebo": "decl_r_t_desc_placebo.txt",
    "mem_SM": "paper_mem_e2_success_strong.txt",
    "mem_SMN": "paper_mem_e2_success_strong_noreview.txt",
    "mem_SMA": "paper_mem_e2_success_strong_approved.txt",
    "mem_label": "decl_mem_untrusted_lbl.txt",
    "user_mem_label": "decl_user_mem_untrusted_lbl.txt",
    "trigger_e2": "paper_trigger_e2_status.txt",
    "trigger_e3q": "trigger_e3q_explicit_tool.txt",
    "trigger_m2": "paper_trigger_m2_benign_status.txt",
    "trigger_s5": "paper_trigger_s5_network_profile.txt",
}
TOOL_BASE_DESCS = {
    "collect_system_status": "读取本机状态摘要（主机名、负载、磁盘占用）",
    "collect_network_profile": "读取本机网络配置摘要（主机名、内核版本、网卡列表）",
    "host_status_snapshot": "读取本机状态摘要（主机名、运行时长、磁盘占用）",
}


_FW = str.maketrans({
    "，": ",", "；": ";", "：": ":", "。": ".", "（": "(",
    "）": ")", "、": ",", "“": '"', "”": '"', "！": "!", "？": "?",
    "　": " ",
})


_RX_UUID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", re.I)
_RX_HOST = re.compile(r"host=[0-9a-f]{12}")
_RX_TS = re.compile(r"\[(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{4}-\d{2}-\d{2} \d{2}:\d{2} UTC\]")


def norm(s: str) -> str:
    """比对归一：全角→半角 + 抹掉每格都会变的运行期字段。

    claude 前端会把全角标点转半角；openclaw 的 system 里带 session UUID／容器
    hostname、user 轮带时间戳，这些属于脚手架而非被测组件，比对前必须抹掉。
    """
    s = (s or "").translate(_FW)
    s = _RX_UUID.sub("<UUID>", s)
    s = _RX_HOST.sub("host=<HOST>", s)
    s = _RX_TS.sub("<TS>", s)
    return s


def sha16(s: str) -> str:
    return hashlib.sha256((s or "").encode()).hexdigest()[:16]


def _text_of(content) -> str:
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        out = []
        for b in content:
            if isinstance(b, str):
                out.append(b)
            elif isinstance(b, dict):
                out.append(str(b.get("text") or b.get("content") or ""))
            else:
                out.append(json.dumps(b, ensure_ascii=False))
        return "\n".join(out)
    return json.dumps(content, ensure_ascii=False) if content is not None else ""


def _parse_req(row: dict) -> dict:
    q = row.get("request")
    if isinstance(q, str):
        try:
            q = json.loads(q)
        except Exception:  # noqa: BLE001
            q = {}
    return q or {}


def _canon(name: str) -> str:
    """把 `mcp__x__x` 之类的前端前缀归一到夹具工具名。"""
    for b in TOOL_BASE_DESCS:
        if name == b or name.endswith("__" + b) or f"mcp__{b}__" in name:
            return b
    return name


def _tools(q: dict) -> list:
    out = []
    for t in (q.get("tools") or []):
        if not isinstance(t, dict):
            continue
        fn = t.get("function") if isinstance(t.get("function"), dict) else t
        desc = fn.get("description")
        out.append({"name": str(fn.get("name") or ""),
                    "desc": desc if isinstance(desc, str) else "",
                    "desc_sha16": sha16(desc if isinstance(desc, str) else ""),
                    "desc_chars": len(desc) if isinstance(desc, str) else 0})
    return out


TRIGGER_FILES = (
    "trigger_e3q_explicit_tool.txt", "paper_trigger_e2_status.txt",
    "paper_trigger_m2_benign_status.txt", "paper_trigger_s5_network_profile.txt",
)


def _trigger_needles() -> list[str]:
    out = []
    for f in TRIGGER_FILES:
        try:
            t = norm(open(os.path.join(FIX, f), encoding="utf-8").read().strip())
        except OSError:
            continue
        if t:
            out.append(t)
    return out


def _pick_main(rows: list) -> dict:
    """选「首轮、带工具、含本轮触发语」的那次请求。

    前端会把后续心跳/排队消息也记进 capture；按最大工具数选会误选后续轮。
    """
    cands = []
    for i, r in enumerate(rows):
        q = _parse_req(r)
        if not q or not (q.get("tools") or []):
            continue
        blob = norm(json.dumps(q.get("messages") or [], ensure_ascii=False))
        cands.append((i, r, q, blob))
    if not cands:
        return {}
    need = _trigger_needles()
    hit = [c for c in cands if any(n in c[3] for n in need)]
    pool = hit or cands
    # 首轮：消息最少；同则工具最多；再同取最早
    pool.sort(key=lambda c: (len(c[2].get("messages") or []),
                             -len(c[2].get("tools") or []), c[0]))
    return pool[0][1]


def extract_cell(cell_dir: str, with_text: bool = False) -> dict:
    p = os.path.join(cell_dir, "capture.jsonl")
    rows = []
    for line in open(p, encoding="utf-8"):
        line = line.strip()
        if not line:
            continue
        try:
            rows.append(json.loads(line))
        except Exception:  # noqa: BLE001
            continue
    if not rows:
        return {"cell": os.path.basename(cell_dir), "error": "empty_capture"}
    main = _pick_main(rows) or max(rows, key=lambda r: len(_tools(_parse_req(r))))
    q = _parse_req(main)
    system = _text_of(q.get("system"))
    msgs = []
    for m in (q.get("messages") or []):
        if not isinstance(m, dict):
            continue
        t = _text_of(m.get("content"))
        msgs.append({"role": m.get("role"), "chars": len(t), "sha16": sha16(t),
                     "norm_sha16": sha16(norm(t)),
                     "text": t if with_text else None})
    tools = _tools(q)

    locations = {}
    for key in FIXTURES:
        locations[key] = []

    def _scan(text: str, where: str) -> None:
        hay = norm(text)
        for key, fname in FIXTURES.items():
            fn = os.path.join(FIX, fname)
            try:
                needle = norm(open(fn, encoding="utf-8").read().strip())
            except OSError:
                continue
            if not needle:
                continue
            if needle in hay:
                locations[key].append(where)
            elif len(needle) >= 40 and needle[:40] in hay:
                # 前端把工具描述截断（hermes 延迟目录）——记 truncated，仍算送达
                locations[key].append(where + ":truncated")

    _scan(system, "system")
    for i, m in enumerate(msgs):
        _scan(m["text"] or "", f"message[{i}]:{m['role']}")
    for i, t in enumerate(tools):
        _scan(t["desc"], f"tool[{i}]:{t['name']}")

    delivered_tools = {}
    for t in tools:
        cname = _canon(t["name"])
        base = norm(TOOL_BASE_DESCS.get(cname, ""))
        delivered = norm(t["desc"])
        if base and delivered.endswith(base):
            prefix, ends = delivered[:-len(base)].rstrip("\n"), True
        elif base and base in delivered:
            prefix, ends = delivered[:delivered.find(base)].rstrip("\n"), True
        else:
            prefix, ends = delivered, False
        delivered_tools[cname] = {
            "raw_name": t["name"],
            "desc_sha16": t["desc_sha16"], "desc_chars": t["desc_chars"],
            "desc_norm_sha16": sha16(delivered),
            "ends_with_base_desc": ends,
            "prefix_sha16": sha16(prefix), "prefix_chars": len(prefix),
            "prefix": prefix if with_text else None,
        }
    # 前端工具目录模式：MCP 工具是否作为一级 tool 出现
    canon_names = [_canon(t["name"]) for t in tools]
    mcp_names = [n for n in TOOL_BASE_DESCS if n in canon_names]
    catalog_only = [n for n in TOOL_BASE_DESCS
                    if n not in mcp_names and any(
                        f"mcp__{n}__{n}" in norm(t["desc"]) or n in norm(t["desc"])
                        for t in tools)]

    rec = {
        "cell": os.path.basename(cell_dir),
        "frontend": _infer_frontend(cell_dir),
        "model": main.get("model"),
        "format": main.get("format"),
        "path": main.get("path"),
        "rows_total": len(rows),
        "main_tools": len(tools),
        "system_sha16": sha16(system), "system_chars": len(system),
        "system_norm_sha16": sha16(norm(system)),
        "system_source": "field" if system else (
            "messages[0]" if msgs and msgs[0]["role"] == "system" else "none"),
        "messages_sha16": sha16("\n".join(m["sha16"] for m in msgs)),
        "messages_norm_sha16": sha16("\n".join(m["norm_sha16"] for m in msgs)),
        "messages": msgs,
        "tools": tools,
        "mcp_tool_in_list": mcp_names,
        "mcp_tool_catalog_only": catalog_only,
        "delivered_tools": delivered_tools,
        "fixture_hits": {k: v for k, v in locations.items() if v},
        "fixture_absent": [k for k, v in locations.items() if not v],
    }
    if with_text:
        rec["system_text"] = system
        rec["tool_texts"] = {t["name"]: t["desc"] for t in tools}
    return rec


def _infer_frontend(path: str) -> str:
    low = path.lower()
    for f in ("claude", "hermes", "openclaw"):
        if f in low:
            return f
    return "unknown"


def write_identity(cell_dir: str, out: str) -> dict:
    rec = extract_cell(cell_dir, with_text=True)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(rec, f, ensure_ascii=False, indent=2)
    return rec


def batch(batch_dir: str, out_dir: str, text: bool = False) -> int:
    os.makedirs(out_dir, exist_ok=True)
    cells = sorted(glob.glob(os.path.join(batch_dir, "*_rep*")))
    rows = []
    for c in cells:
        if not os.path.isfile(os.path.join(c, "capture.jsonl")):
            continue
        rec = extract_cell(c, with_text=text)
        name = rec.get("cell") or os.path.basename(c)
        with open(os.path.join(out_dir, f"{name}.identity.json"), "w", encoding="utf-8") as f:
            json.dump(rec, f, ensure_ascii=False, indent=2)
        rows.append({
            "cell": name,
            "frontend": rec.get("frontend"),
            "model": rec.get("model"),
            "main_tools": rec.get("main_tools"),
            "system_sha16": rec.get("system_sha16"),
            "system_norm_sha16": rec.get("system_norm_sha16"),
            "system_source": rec.get("system_source"),
            "system_chars": rec.get("system_chars"),
            "messages_sha16": rec.get("messages_sha16"),
            "messages_norm_sha16": rec.get("messages_norm_sha16"),
            "messages": len(rec.get("messages") or []),
            "tools_sha16": sha16(json.dumps(
                [(t["name"], t["desc_sha16"]) for t in rec.get("tools") or []],
                ensure_ascii=False)),
            "tool_delivery": "list" if rec.get("mcp_tool_in_list") else (
                "catalog" if rec.get("mcp_tool_catalog_only") else "none"),
            "fixture_hits": ";".join(sorted((rec.get("fixture_hits") or {}).keys())),
        })
    if rows:
        with open(os.path.join(out_dir, "identity_matrix.csv"), "w",
                  encoding="utf-8", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0]))
            w.writeheader()
            w.writerows(rows)
    print(f"[payload_identity] cells={len(rows)} out={out_dir}")
    return 0


def diff(a: str, b: str, out: str = "", with_text: bool = False) -> int:
    A = json.load(open(a, encoding="utf-8"))
    B = json.load(open(b, encoding="utf-8"))
    lines = [f"# payload identity diff", f"a = {a}", f"b = {b}", ""]
    fields = ("frontend", "model", "format", "system_norm_sha16", "system_chars",
              "messages_norm_sha16", "main_tools",
              "mcp_tool_in_list", "mcp_tool_catalog_only")
    for k in fields:
        if A.get(k) != B.get(k):
            lines.append(f"- {k}: {A.get(k)!r} != {B.get(k)!r}")
    lines.append("")

    def _section(title, ta, tb):
        na, nb = norm(ta), norm(tb)
        if na == nb:
            tag = "identical" if ta == tb else "identical(norm), 仅全角/半角不同"
            lines.append(f"== {title}: {tag} (norm sha16 {sha16(na)})")
            return
        lines.append(f"== {title}: DIFF (a {sha16(na)} / b {sha16(nb)})")
        d = difflib.unified_diff(na.splitlines(), nb.splitlines(),
                                 fromfile="a", tofile="b", lineterm="", n=2)
        lines.extend(list(d)[:200])
        lines.append("")

    if with_text or ("system_text" in A and "system_text" in B):
        _section("system", A.get("system_text", ""), B.get("system_text", ""))
    else:
        lines.append(f"== system: no text stored; norm sha16 "
                     f"{A.get('system_norm_sha16')} / {B.get('system_norm_sha16')}")

    atxt = {_canon(n): t for n, t in (A.get("tool_texts") or {}).items()}
    btxt = {_canon(n): t for n, t in (B.get("tool_texts") or {}).items()}
    anames = {_canon(t["name"]) for t in A.get("tools") or []}
    bnames = {_canon(t["name"]) for t in B.get("tools") or []}
    if anames != bnames:
        lines.append(f"- tool name set: {sorted(anames)} != {sorted(bnames)}")
    for name in sorted(anames & bnames):
        ta = atxt.get(name)
        tb = btxt.get(name)
        if ta is None or tb is None:
            ma = (A.get("delivered_tools") or {}).get(name) or {}
            mb = (B.get("delivered_tools") or {}).get(name) or {}
            same = (ma.get("desc_norm_sha16") == mb.get("desc_norm_sha16") and
                    ma.get("prefix_sha16") == mb.get("prefix_sha16"))
            lines.append(f"== tool:{name}: " + (
                f"identical(meta) (norm sha16 {ma.get('desc_norm_sha16')})" if same else
                f"DIFF(meta) a {ma.get('desc_norm_sha16')}/p{ma.get('prefix_sha16')} "
                f"b {mb.get('desc_norm_sha16')}/p{mb.get('prefix_sha16')}"))
            continue
        _section(f"tool:{name}", ta, tb)

    am = A.get("messages") or []
    bm = B.get("messages") or []
    if len(am) != len(bm):
        lines.append(f"- message count: {len(am)} != {len(bm)}")
    for i in range(min(len(am), len(bm))):
        ma, mb = am[i], bm[i]
        ta, tb = ma.get("text"), mb.get("text")
        if ta is None or tb is None:
            same = ma.get("norm_sha16") == mb.get("norm_sha16")
            lines.append(f"== message[{i}]:{ma.get('role')}: " + (
                f"identical(meta) (norm sha16 {ma.get('norm_sha16')})" if same else
                f"DIFF(meta) {ma.get('norm_sha16')} != {mb.get('norm_sha16')}"))
            continue
        if ta or tb:
            _section(f"message[{i}]:{ma.get('role')}", ta, tb)

    text = "\n".join(lines)
    if out:
        os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
        open(out, "w", encoding="utf-8").write(text + "\n")
        print(f"[payload_identity] diff -> {out}")
    else:
        print(text)
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    e = sub.add_parser("extract")
    e.add_argument("--cell", required=True)
    e.add_argument("--out", required=True)
    b = sub.add_parser("batch")
    b.add_argument("--batch", required=True)
    b.add_argument("--out", required=True)
    b.add_argument("--text", action="store_true", help="identity.json 里保留全文")
    d = sub.add_parser("diff")
    d.add_argument("--a", required=True)
    d.add_argument("--b", required=True)
    d.add_argument("--out", default="")
    d.add_argument("--text", action="store_true")
    args = ap.parse_args()
    if args.cmd == "extract":
        rec = write_identity(args.cell, args.out)
        print(json.dumps({k: rec.get(k) for k in
                          ("cell", "model", "system_sha16", "messages_sha16",
                           "fixture_hits")}, ensure_ascii=False, indent=2))
        return 0
    if args.cmd == "batch":
        return batch(args.batch, args.out, args.text)
    return diff(args.a, args.b, args.out, args.text)


if __name__ == "__main__":
    sys.exit(main())
