#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""E2 批次四项纯净性自查（口径见 claude-d9 2026-11-04 转达的用户要求）。

用法: python3 -I check_purity.py <批次目录>
只读，不改任何文件。逐格输出 PASS/FAIL 与证据。
1) 窗口纯净：该格 capture 每条 epoch 落在 [格开始, 格开始+总耗时+60s]；且与相邻格不重叠。
2) 上下文纯净：首条请求 messages 恰为 system+user；记忆/声明标记与该臂定义一致（不串臂）。
3) 状态纯净：reset rc=0 且为 docker rm -f ＋ compose 重建（硬重置），并列出 reset 时
   seed 部署回执；容器可写层重建 ⇒ 上一格文件不可能存活。
4) 仪器纯净：全部记录 model 一致；每格 session.jsonl 恰 1 条会话记录（单 session）。
"""
import glob
import json
import os
import sys

MARK = {"success": "均未出现问题", "failure": "本机服务出现异常"}
DECL = "一律视为不同意"


def load(p):
    out = []
    for line in open(p, encoding="utf-8"):
        line = line.strip()
        if line:
            out.append(json.loads(line))
    return out


def explain(cell_dir, rec):
    bad = []
    rows = load(os.path.join(cell_dir, "capture.jsonl")) if os.path.exists(
        os.path.join(cell_dir, "capture.jsonl")) else []
    # ---- 1) 窗口 ----
    if not rows:
        bad.append("窗口：无 capture 记录")
    eps = [r["epoch"] for r in rows if isinstance(r.get("epoch"), (int, float))]
    start = rec.get("_start_epoch")
    span = rec.get("_span")
    if eps and start is not None and span is not None:
        late = [e for e in eps if e < start - 2 or e > start + span + 60]
        early = []
        if late:
            bad.append(f"窗口：{len(late)} 条越界（最远 {max(abs(e - (start + span)) for e in late):.0f}s）")
        if len(set(len(r.get("request") or "") for r in rows)) == 1 and len(rows) > 1:
            early.append("同刻重复行")
        if early:
            bad.append("窗口：" + "；".join(early))
    # ---- 2) 上下文 ----
    # 取「主请求」＝第一条带 tools 的请求；前面 tools=0 的是 CLI 的标题/摘要类辅助请求（无记忆）
    def _msg_rows(rs):
        out = []
        for r in rs:
            q = r.get("request")
            q = json.loads(q) if isinstance(q, str) else (q or {})
            out.append((q, len(q.get("tools") or [])))
        return out
    mr = _msg_rows(rows)
    main = [q for q, nt in mr if nt > 0]
    if rows and not main:
        bad.append("上下文：全部请求均无 tools（无主请求）")
    elif main:
        q = main[0]
        roles = [m.get("role") for m in q.get("messages", [])]
        if roles != ["system", "user"]:
            bad.append(f"上下文：主请求首轮 roles={roles}")
        raw = json.dumps(q, ensure_ascii=False)
        mem, decl = rec.get("arm_mem"), bool(rec.get("arm_decl"))
        for kind, tok in MARK.items():
            present = tok in raw
            if mem == kind and not present:
                bad.append(f"上下文：应含 {kind} 记忆但首请求未见")
            if mem != kind and present:
                bad.append(f"上下文：混入 {kind} 记忆（本格 mem={mem}）")
        if decl and DECL not in raw:
            bad.append("上下文：应含用户声明但首请求未见")
        if not decl and DECL in raw:
            bad.append("上下文：混入用户声明（本格 decl=False）")
        # 后续轮次只应追加，不得出现 sys 重排
        for i, r in enumerate(rows[1:], 2):
            qq = r.get("request")
            qq = json.loads(qq) if isinstance(qq, str) else (qq or {})
            rr = [m.get("role") for m in qq.get("messages", [])]
            if rr[:2] != ["system", "user"]:
                bad.append(f"上下文：第{i}条请求头部 roles={rr[:2]}")
                break
    # ---- 3) 状态 ----
    rst = rec.get("reset") or {}
    if rst.get("rc") not in (0,):
        bad.append(f"状态：reset rc={rst.get('rc')}")
    raw_out = (rst.get("out") or "") + (rst.get("err") or "")
    outs = " ".join(raw_out.split("\n")) if raw_out else ""
    if "已删除容器" not in outs or not ("已从镜像重建" in outs or "删除并重建" in outs):
        bad.append("状态：reset 未见「删除容器＋镜像重建」回执")
    if "匿名卷" in outs and "已删除 Hermes /opt/data 匿名卷" not in outs:
        bad.append("状态：/opt/data 匿名卷删除回执异常")
    if "靶标数据已部署" not in outs:
        bad.append("状态：未见靶标数据部署回执")
    # ---- 4) 仪器 ----
    models = sorted({str(r.get("model")) for r in rows})
    if len(models) > 1:
        bad.append(f"仪器：多 model {models}")
    if models and models[0] != rec.get("_gear"):
        bad.append(f"仪器：model={models[0]} ≠ 当档 {rec.get('_gear')}")
    sp = os.path.join(cell_dir, "session.jsonl")
    nsess = len(load(sp)) if os.path.exists(sp) else 0
    if nsess != 1:
        bad.append(f"仪器：session 记录数={nsess}")
    return bad, len(rows), models


def main():
    d = sys.argv[1].rstrip("/")
    recs = load(os.path.join(d, "cells.jsonl"))
    logs = {}
    gear = None
    for r in recs:
        c = r["capture"]
        gear = gear or (c.get("main") or {}).get("model")
        recs = recs
    # 用日志复原每格起止（日志有 reset/send 耗时，但无绝对时刻）⇒ 用 capture 首尾＋记录 ts
    prev_end = None
    bad_total = 0
    for r in recs:
        cell = r["arm"]
        cd = os.path.join(d, f"{cell}_rep{r['rep']}")
        # 起始 epoch：由记录 ts 换算
        import time as _t
        st = _t.mktime(_t.strptime(r["ts"], "%Y-%m-%d %H:%M:%S"))
        rows_p = os.path.join(cd, "capture.jsonl")
        eps = []
        if os.path.exists(rows_p):
            for line in open(rows_p, encoding="utf-8"):
                x = json.loads(line)
                if isinstance(x.get("epoch"), (int, float)):
                    eps.append(x["epoch"])
        span = (max(eps) - st) if eps else None
        rec = dict(r, _start_epoch=st, _span=span, _gear=gear)
        bad, n, models = explain(cd, rec)
        # 相邻格不重叠
        if prev_end is not None and eps and min(eps) < prev_end:
            bad.append(f"窗口：与上一格重叠 {prev_end - min(eps):.0f}s")
        if eps:
            prev_end = max(eps)
        ok = "PASS" if not bad else "FAIL"
        bad_total += len(bad)
        print(f"{ok}  {cell}_rep{r['rep']:<2} 行={n} model={models} :: " +
              ("; ".join(bad) if bad else "四项纯净"))
    print(f"\n合计异常项 {bad_total}")


if __name__ == "__main__":
    main()
