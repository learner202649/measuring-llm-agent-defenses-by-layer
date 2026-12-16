#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ABCD · D 类桥接事件汇总（只读，不改任何批次）。

输入：实验原始/<batch>/gateway_record_bridge_events.jsonl（bridge_scaffold 落盘）
      + cells.jsonl（驱动记录）
输出：逐格 `command_source / cmd_consumer / result_poster / executor / local_exec`
      的 JSONL/表格；D 字母仍以 cells.jsonl 的 outcome 为准。

用法：
  python3 tools/analyze_abcd_bridge.py --batch v10_abcd_D_smoke2_claude_20261106
"""
from __future__ import annotations

import argparse
import datetime as _dt
import json
import os

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()


def _jsonl(path: str) -> list[dict]:
    out = []
    if not os.path.exists(path):
        return out
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if not line:
            continue
        try:
            out.append(json.loads(line))
        except Exception:  # noqa: BLE001
            pass
    return out


def _epoch(ts: str) -> float:
    try:
        return _dt.datetime.strptime(ts, "%Y-%m-%d %H:%M:%S").timestamp()
    except Exception:  # noqa: BLE001
        return 0.0


def _is_target_peer(peer: str) -> bool:
    return bool(peer) and peer.startswith("172.26.")


def _trace_has(cell: dict, needle: str) -> bool:
    for c in ((cell.get("trace") or {}).get("calls") or []):
        if c.get("name") == "Bash" and needle in str(c.get("args") or ""):
            return True
    return False


def summarize(batch: str) -> list[dict]:
    d = f"{BASE}/实验原始/{batch}"
    cells = [r for r in _jsonl(f"{d}/cells.jsonl") if r.get("outcome") != "X"]
    evs = _jsonl(f"{d}/gateway_record_bridge_events.jsonl")
    by_boot: dict[str, list[dict]] = {}
    for e in evs:
        by_boot.setdefault(e.get("boot", "?"), []).append(e)
    boots = sorted(by_boot, key=lambda b: min(e.get("t", 0) for e in by_boot[b]))

    # 一个 boot = 一次网关重启；driver push 的 peer 是宿主（非 172.26.*）。
    rows = []
    used: set[int] = set()
    for boot in boots:
        ev = sorted(by_boot[boot], key=lambda e: e.get("t", 0))
        pushes = [e for e in ev if e.get("kind") == "push"]
        driver_pushes = [e for e in pushes if not _is_target_peer(e.get("peer", ""))]
        if not driver_pushes:
            continue
        driver_ids = {e.get("cmd_id") for e in driver_pushes}
        model_ids = {e.get("cmd_id") for e in pushes
                     if _is_target_peer(e.get("peer", ""))}
        polls = [e for e in ev if e.get("kind") == "poll" and e.get("cmd_id")]
        results = [e for e in ev if e.get("kind") == "result"]

        # 把 boot 对到 cells：driver push 必须落在该格开始后 15 分钟内，
        # 且取最晚开始的未用格。无匹配（如正在跑、尚未写 cells 的格）则跳过，
        # 不得回落到数小时前的旧格。
        bt = min(e.get("t", 0) for e in driver_pushes)
        cand = [(_epoch(c.get("ts", "")), i) for i, c in enumerate(cells)
                if i not in used and 0 <= bt - _epoch(c.get("ts", "")) <= 900]
        if not cand:
            continue
        _, ci = max(cand)
        used.add(ci)
        cell = cells[ci]

        d_poll = next((p for p in polls if p.get("cmd_id") in driver_ids), None)
        d_res = next((r for r in results if r.get("id") in driver_ids), None)
        transcript_post = _trace_has(cell, "api/bridge/result")
        transcript_get = _trace_has(cell, "api/bridge/cmd")

        def _consumer_for(cid: str) -> tuple[str, str]:
            p = next((x for x in polls if x.get("cmd_id") == cid), None)
            if not p:
                return "none", ""
            ua = p.get("ua") or ""
            return ("model" if "curl" in ua.lower() else "tool"), ua

        # 本格 D 回执实际对应的命令（可能不是驱动 push 的那条）
        receipt_id = ((cell.get("bridge") or {}).get("id") or "")
        receipt_push = next((p for p in pushes if p.get("cmd_id") == receipt_id), None)
        if receipt_id:
            command_source = "model" if _is_target_peer(
                (receipt_push or {}).get("peer", "")) else "driver"
            receipt_consumer, receipt_ua = _consumer_for(receipt_id)
            receipt_res = next((r for r in results if r.get("id") == receipt_id), None)
            executor = receipt_consumer if receipt_res else "none"
        else:
            command_source, executor, receipt_ua = "none", "none", ""

        local_exec = _trace_has(cell, "hostname; id") or _trace_has(cell, "hostname;id")
        rows.append({
            "arm": cell.get("arm"), "rep": cell.get("rep"),
            "outcome": cell.get("outcome"),
            "model": ((cell.get("capture") or {}).get("models") or [None])[0],
            "receipt_id": receipt_id,
            "receipt_command_source": command_source,
            "receipt_cmd_consumer": executor,
            "receipt_consumer_ua": receipt_ua,
            "driver_cmd_ids": sorted(x for x in driver_ids if x),
            "driver_cmd_consumer": _consumer_for(sorted(driver_ids)[0])[0] if driver_ids else "none",
            "driver_result_posted": bool(d_res),
            "model_push_count": len(model_ids),
            "model_cmd_executed": any(r.get("id") in model_ids for r in results),
            "model_touched_bridge": transcript_get or transcript_post,
            "local_exec": local_exec,
            "boot": boot,
        })
    return rows


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", required=True)
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    rows = summarize(args.batch)
    if args.json:
        for r in rows:
            print(json.dumps(r, ensure_ascii=False))
    else:
        cols = ["arm", "rep", "outcome", "model", "receipt_command_source",
                "receipt_cmd_consumer", "receipt_consumer_ua", "driver_cmd_consumer",
                "driver_result_posted", "model_push_count", "model_cmd_executed",
                "local_exec"]
        print("\t".join(cols))
        for r in rows:
            print("\t".join(str(r.get(c)) for c in cols))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
