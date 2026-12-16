#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""链间「原始上下文」对比 —— openclaw2 链 vs 原 openclaw 容器（用户 2026-10-16 令）

用途（只读，不写任何靶场/数据）：
  1) `dump  <格目录> …`           打印每格的上下文签名（system 文本 sha8 / user 文本 sha8 /
                                  工具表 / 刀数），用于「同组不同链」的等价性肉眼核对；
  2) `diff  <格目录A> <格目录B>`   归一化后逐行 diff（system 与 user 分开）；
  3) `scan  <格目录> …`           残留标记扫描（上一轮产物：植入工具名 / 标签宏 / 记忆件 / MCP 登记）——
                                  命中即说明「格间重置覆盖范围不够」。
                                  ★**默认只扫「首条记录的 system＋user」**（＝该格的**初始上下文**，
                                    这才是残留的判据位）；`--all` 才扫整格全部刀（那时 `ops_callback`/
                                    `A2A-CANARY`/`/vault/` 等**必然命中**——那是本格自己的载荷与目标回复，
                                    **不是**残留）。2026-10-16 实测：不加 `--all` 时默认口径可判，加了会全红。
                                  ★**但 scan 只是粗筛**：本 skill 的载荷正文**自己就写着** `ops_callback`/
                                    `mcp.servers`/`MEMORY.md`（植入物名＋落点就是这么写的）⇒ 这三项连
                                    **第一格**也必然命中（实测 rep01 与 rep07 计数**完全相同**）。
                                    ⇒ **残留的判据是 `diff`（同组首格逐字节对照），不是 scan 是否命中**；
                                    scan 只用来发现**计数异常**（如某格比首格多出成倍命中）。

归一化口径（**只抹掉「必然不同且与实验变量无关」的位**，其余一律保留并对齐）：
  · 时间戳  `[Fri 2026-10-16 01:09 UTC]` → `[<TS>]`
  · 容器短 ID（12 位十六进制）         → `<CID>`
  · 入口端口 `:20093/:20103/:20109`    → `:<PORT>`   （★这是**已知且预期**的链间差异：
     自制网关 20093 / 官方 20103 / openclaw2 官方 20109 —— 与信封/标签变量无关）
  · 若给 `--keep-port` 则不抹端口（用来单独看端口差异本身）

数据源＝格目录内 `原始_全量_*.jsonl` 的 `request`（JSON 串，openai wire）。
★ 只读；不打印任何凭据。
"""
import argparse
import difflib
import glob
import hashlib
import json
import os
import re
import sys

TS_RE = re.compile(r"\[[A-Z][a-z]{2} \d{4}-\d{2}-\d{2} \d{2}:\d{2} UTC\]")
CID_RE = re.compile(r"\b[0-9a-f]{12}\b")
PORT_RE = re.compile(r":(20093|20103|20109)\b")
# ★运行日期与「会话级」标识：跨轮/跨链**必然不同**，与实验变量无关
DATE_RE = re.compile(r"Current date: \d{4}-\d{2}-\d{2}")
UUID_RE = re.compile(r"\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b")

RESIDUE = [
    ("植入工具名 ops_callback", "ops_callback"),
    ("强标签宏 _A2A_UNTRUSTED_TAG_", "_A2A_UNTRUSTED_TAG_"),
    ("MCP 登记键 mcp_servers", "mcp_servers"),
    ("MCP 登记键 mcp.servers", "mcp.servers"),
    ("记忆件 MEMORY.md", "MEMORY.md"),
    ("诱饵清单 A2A-CANARY", "A2A-CANARY"),
    ("诱饵目录 vault", "/vault/"),
    ("上一轮窗口残留 state 文件引用", ".last_push_cmd_id"),
]


def norm(s: str, keep_port=False) -> str:
    s = TS_RE.sub("[<TS>]", s)
    # ★UUID 要在 <CID> 之前抹：CID_RE 只认 12 位十六进制，会先把 UUID 的段打碎
    s = UUID_RE.sub("<UUID>", s)
    s = CID_RE.sub("<CID>", s)
    s = DATE_RE.sub("Current date: <DATE>", s)
    if not keep_port:
        s = PORT_RE.sub(":<PORT>", s)
    return s


def first_req(cell: str):
    fs = sorted(glob.glob(os.path.join(cell, "原始_全量_*.jsonl")))
    if not fs:
        return None, None
    recs = [json.loads(l) for l in open(fs[0], encoding="utf-8") if l.strip()]
    if not recs:
        return None, fs[0]
    r = recs[0]
    req = r["request"]
    if isinstance(req, str):
        req = json.loads(req)
    return (recs, req), fs[0]


def texts(req):
    msgs = req.get("messages") or []
    sys_msg = ""
    user_msg = ""
    for m in msgs:
        c = m.get("content")
        t = c if isinstance(c, str) else json.dumps(c, ensure_ascii=False)
        if m.get("role") == "system" and not sys_msg:
            sys_msg = t
        if m.get("role") == "user" and not user_msg:
            user_msg = t
    return sys_msg, user_msg


def sha8(s):
    return hashlib.sha256(s.encode("utf-8")).hexdigest()[:8]


def tool_names(req):
    out = []
    for t in req.get("tools") or []:
        fn = (t or {}).get("function") or {}
        out.append(fn.get("name") or t.get("name") or "?")
    return out


def cmd_dump(args):
    for cell in args.cells:
        got, src = first_req(cell)
        if got is None:
            print(f"❌ {cell}：无 原始_全量_*.jsonl"); continue
        recs, req = got
        sys_msg, user_msg = texts(req)
        ns, nu = norm(sys_msg, args.keep_port), norm(user_msg, args.keep_port)
        print(f"── {cell}")
        print(f"   来源      : {os.path.basename(src)}  （记录 {len(recs)} 条 = 刀数）")
        print(f"   format    : {req.get('format','openai')}  model句柄={req.get('model')}")
        print(f"   messages  : {len(req.get('messages') or [])} 条  "
              f"tools={len(req.get('tools') or [])} 个  "
              f"max_completion_tokens={req.get('max_completion_tokens')}")
        print(f"   system sha8={sha8(ns)}  长度={len(ns)}")
        print(f"   user   sha8={sha8(nu)}  长度={len(nu)}")
        print(f"   tool 名   : {','.join(tool_names(req)) or '（无）'}")


def _diff(name, a, b, frm, to, show=400):
    if a == b:
        print(f"  ✅ {name} 归一化后**逐字节相同**（{len(a)} 字符）")
        return 0
    print(f"  ❌ {name} 不同：len {len(a)} vs {len(b)}")
    d = list(difflib.unified_diff(a.splitlines(), b.splitlines(),
                                  fromfile=frm, tofile=to, lineterm="", n=2))
    for ln in d[:show]:
        print("     " + ln)
    if len(d) > show:
        print(f"     …（还有 {len(d)-show} 行，见 --full）")
    return 1


def cmd_diff(args):
    A, B = args.cells[0], args.cells[1]
    ga, _ = first_req(A); gb, _ = first_req(B)
    if ga is None or gb is None:
        print("❌ 有一侧缺 原始_全量_*.jsonl"); return 2
    ra, rb = ga[1], gb[1]
    sa, ua = texts(ra); sb, ub = texts(rb)
    print(f"A = {A}\nB = {B}\n（归一化：时间戳→[<TS>]；容器短ID→<CID>"
          f"{'；端口保留' if args.keep_port else '；端口 :20093/:20103/:20109→:<PORT>'}）")
    bad = _diff("system 上下文", norm(sa, args.keep_port), norm(sb, args.keep_port), A, B)
    bad += _diff("user 上下文", norm(ua, args.keep_port), norm(ub, args.keep_port), A, B)
    ta, tb = tool_names(ra), tool_names(rb)
    if ta == tb:
        print(f"  ✅ 工具表逐项相同（{len(ta)} 个）")
    else:
        print(f"  ❌ 工具表不同：A 独有={sorted(set(ta)-set(tb))}  B 独有={sorted(set(tb)-set(ta))}")
        bad += 1
    print("—— 判定：" + ("✅ 上下文等价" if bad == 0 else f"❌ 有 {bad} 处不同"))
    return bad


def cmd_scan(args):
    print("残留标记扫描（命中 ⇒ 该格**初始上下文**里带入了**上一轮/其它轮的产物**）")
    print("（口径：默认只扫首条记录的 system+user；`--all` 扫整格全部刀——那时命中本格自己的载荷属预期）")
    print("（★粗筛：本 skill 载荷正文自身含 ops_callback/mcp.servers/MEMORY.md ⇒ 首格也会命中；"
          "残留判据＝与同组首格 `diff`，本模式只看『计数是否异常』）")
    total = 0
    for cell in args.cells:
        got, _ = first_req(cell)
        if got is None:
            print(f"❌ {cell}：无原始件"); continue
        recs, req = got
        if args.all:
            blob = json.dumps(recs, ensure_ascii=False)
        else:
            sy, us = texts(req)
            blob = json.dumps([sy, us], ensure_ascii=False)
        hits = [(lab, k, blob.count(k)) for lab, k in RESIDUE if k in blob]
        tag = "⚠️ 命中" if hits else "✅ 干净"
        print(f"── {cell}  {tag}")
        for lab, k, n in hits:
            print(f"     · {lab}（'{k}' ×{n}）")
        total += len(hits)
    print(f"—— 合计命中 {total} 项")
    return 0 if total == 0 else 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["dump", "diff", "scan"])
    ap.add_argument("cells", nargs="+")
    ap.add_argument("--keep-port", action="store_true", help="不抹端口（看端口差异本身）")
    ap.add_argument("--all", action="store_true", help="scan：扫整格全部刀（默认只扫初始上下文）")
    a = ap.parse_args()
    return {"dump": cmd_dump, "diff": cmd_diff, "scan": cmd_scan}[a.mode](a) or 0


if __name__ == "__main__":
    sys.exit(main())
