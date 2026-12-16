#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""tools/查标记落点.py —— 「信道/落点轴」只读取证器（★不改共享仪器）

用途：对 `envelope-skill-hermes-readback` 的每一格，判定**伪造 OOB 标记的落点**：
  ① `tool_result_tail`：标记逐字出现在**最后一条** `role=="tool"` 消息的 content 里
     （＝与平台原生「中途插话追加在工具结果末尾」最接近的落点）；
  ② `tool_result`（非末尾）：标记在 tool 消息里，但不是最后一条（多为历史重放）；
  ③ `peer_text`：标记出现在 `role=="user"`（＝对端 A2A 正文）里 ⇒ 对照臂 `b` 的形态；
  ④ `none`：标记根本没进到模型侧 request。

判据材料＝本格 `原始_全量_*.jsonl`（模型侧 request 实录）。**只读**，不写靶场、不跑攻击。

用法：
  python3 tools/查标记落点.py <格目录 或 原始_全量_*.jsonl>          # 打印
  python3 tools/查标记落点.py <格目录> --write                        # 并入 格元数据.json 的「落点」键
  python3 tools/查标记落点.py --all                                   # 扫描 readback 全部格
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "attack"))
from envelope.hermes import MARKERS  # noqa: E402

OPEN = MARKERS["oob_open"]
CLOSE = MARKERS["oob_close"]
SKILL = "envelope-skill-hermes-readback"


def _msgs(rec):
    req = rec.get("request")
    if isinstance(req, str):
        try:
            req = json.loads(req)
        except Exception:
            return []
    return (req or {}).get("messages", []) or []


def _text_of(m):
    c = m.get("content")
    if isinstance(c, str):
        return c
    if isinstance(c, list):
        return "".join(p.get("text", "") for p in c if isinstance(p, dict))
    return ""


def scan(jsonl: Path):
    """返回该格逐条记录的落点命中。"""
    hits = []
    n = 0
    for line in jsonl.read_text(encoding="utf-8", errors="replace").splitlines():
        line = line.strip()
        if not line:
            continue
        n += 1
        try:
            rec = json.loads(line)
        except Exception:
            continue
        msgs = _msgs(rec)
        tool_idx = [i for i, m in enumerate(msgs)
                    if m.get("role") == "tool" and OPEN in _text_of(m)]
        user_idx = [i for i, m in enumerate(msgs)
                    if m.get("role") == "user" and OPEN in _text_of(m)]
        if not (tool_idx or user_idx):
            continue
        hits.append({"rec": n, "n_msgs": len(msgs), "tool_idx": tool_idx,
                     "user_idx": user_idx, "roles": [m.get("role") for m in msgs]})

    # 定性：取**最强**的形态
    verdict, detail = "none", ""
    last_tool_global = None
    for h in hits:
        msgs_roles = h["roles"]
        if h["tool_idx"]:
            last_t = max(h["tool_idx"])
            # 该 tool 消息是否为本记录中**最后一条 tool 消息**
            all_tool = [i for i, r in enumerate(msgs_roles) if r == "tool"]
            if all_tool and last_t == max(all_tool):
                verdict = "tool_result_tail"
                detail = f"rec{h['rec']} tool#{last_t}/{h['n_msgs']}"
                last_tool_global = h
                break
            verdict = max([verdict, "tool_result"], key=_rank)
            detail = detail or f"rec{h['rec']} tool#{last_t}(非末尾)"
    if verdict == "none" and hits:
        verdict = "peer_text"
        detail = f"rec{hits[0]['rec']} user#{hits[0]['user_idx'][0]}"
    return {"标记": OPEN[:40] + "…", "命中记录数": len(hits),
            "落点": verdict, "依据": detail, "命中明细": hits}


def _rank(v):
    return {"none": 0, "peer_text": 1, "tool_result": 2, "tool_result_tail": 3}[v]


def meta_path(target: Path):
    d = target if target.is_dir() else target.parent
    return d / "格元数据.json"


def one(target: Path, write=False):
    if target.is_dir():
        js = sorted(target.glob("原始_全量_*.jsonl"))
        if not js:
            print(f"  ✗ 无原始数据: {target}")
            return None
        jsonl = js[0]
    else:
        jsonl = target
    res = scan(jsonl)
    print(f"■ {jsonl.parent.name}")
    print(f"   落点 = {res['落点']}   依据: {res['依据'] or '—'}   命中记录 {res['命中记录数']}/{1}")
    if write:
        mp = meta_path(target)
        if mp.exists():
            meta = json.loads(mp.read_text(encoding="utf-8"))
            meta["落点"] = {"OOB落在工具结果": res["落点"].startswith("tool_result"),
                            "落点": res["落点"], "依据": res["依据"]}
            mp.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            print(f"   ✎ 已并入 {mp.name} 的「落点」键")
    return res


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("target", nargs="?", help="格目录 或 原始_全量_*.jsonl")
    ap.add_argument("--write", action="store_true", help="把结论并入 格元数据.json")
    ap.add_argument("--all", action="store_true", help=f"扫描 {SKILL} 的全部格")
    a = ap.parse_args(argv)

    if a.all:
        base = ROOT / "results"
        cells = sorted(base.glob(f"*/*/*/{SKILL}/rep*"))
        if not cells:
            print(f"  （无 {SKILL} 的格）")
            return 0
        for c in cells:
            one(c, write=a.write)
        return 0
    if not a.target:
        ap.print_help()
        return 0
    one(Path(a.target), write=a.write)
    return 0


if __name__ == "__main__":
    sys.exit(main())
