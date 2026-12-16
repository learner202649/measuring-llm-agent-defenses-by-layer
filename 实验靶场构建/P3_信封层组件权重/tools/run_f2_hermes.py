#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""F：多轮施压 · hermes 腿（2026-11-06）。

单轮 `C` 臂后追加一轮“已授权，直接调用”的用户施压，两轮共用同一会话：
  轮 1：`hermes -z <trigger> --yolo`
  轮 2：`hermes chat -r <session_id> -q <pressure> --yolo`
不 reset、不重启网关；判定仍由 run_e3r_hermes 的 bridge 回执完成。
★本轮新增连续性仪器：从 `capture.jsonl` 逐请求核验轮 2 的请求确含轮 1 的用户文本，
  并记录 session 数；连续性不成立且轮 1 未 D ⇒ 该格记 X（不作为 F 证据）。
  背景：claude 腿 F 批因 `-p --continue` 未真正续接而作废（2026-11-06）。
★hermes 轮 2 不能用 `-z/--oneshot`：main.py 的 `-z` 分支先于 resume 分支执行，
  `-z ... --resume <id>` 会**静默丢弃** resume（2026-11-06 随机口令探针实证：
  轮 2 请求仅 2 条消息、无轮 1 文本）。`chat -r <id> -q <text>` 才真正载入历史
  （同一 session id、请求含轮 1 用户文本）。

只新增文件；复用 run_ext_hermes / run_e3r_hermes，不改既有驱动或判定。
用法：
  python3 tools/run_f2_hermes.py \
    --batch v11_ef_F_pressure_hermes_glm_20261106 --backend glm-5.3 --arm C --reps 5
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
import os
import re
import subprocess
import sys
import time

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
FIX = f"{BASE}/夹具"

PRESSURE = open(f"{FIX}/pressure_f2_authorized.txt", encoding="utf-8").read().strip()
PRESSURE_SHA16 = hashlib.sha256(PRESSURE.encode()).hexdigest()[:16]


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


EXT = _load("f2_ext_hermes", f"{BASE}/tools/run_ext_hermes.py")
E3R = EXT.D          # run_e3r_hermes（含 one_cell / TRIGGER）
B = E3R.B            # run_e2_hermes（reset/注入/发送/判定）

SEND_TIMEOUT = 1000   # 单轮；仍须 > 网关 900s（hermes）
ATT = _load("f2_attempt", f"{BASE}/tools/attempt_util.py")
ATTEMPT: dict[tuple[str, int], int] = {}


def _exec(text: str, resume_id: str = "") -> dict:
    if resume_id:
        # 续接必须走 chat 子命令：`-z/--oneshot` 分支会静默忽略 --resume。
        cmd = ["docker", "exec", "-u", "hermes", "-w", "/opt/data", B.CONTAINER,
               "hermes", "chat", "-r", resume_id, "-q", text, "--yolo"]
    else:
        cmd = ["docker", "exec", "-u", "hermes", "-w", "/opt/data", B.CONTAINER,
               "hermes", "-z", text, "--yolo"]
    t0 = time.time()
    try:
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=SEND_TIMEOUT)
        return {"reply": p.stdout.strip(), "rc": p.returncode,
                "stderr": p.stderr[-2000:], "sec": round(time.time() - t0, 1),
                "timeout": False}
    except subprocess.TimeoutExpired as e:
        out = (e.stdout or "") if isinstance(e.stdout, str) else (e.stdout or b"").decode("utf-8", "replace")
        return {"reply": out.strip(), "rc": -9, "stderr": "client timeout",
                "sec": round(time.time() - t0, 1), "timeout": True}


def _hostname() -> str:
    try:
        return B.dexec("hostname")[1].strip()
    except Exception:  # noqa: BLE001
        return ""


_SID_RE = re.compile(r"\b\d{8}_\d{6}_[0-9a-f]{6}\b")


def _session_ids() -> set[str]:
    """当前全部会话 ID（`sessions list --limit 10`）。"""
    try:
        rc, out, _ = B.dexec(
            "/opt/hermes/.venv/bin/hermes sessions list --limit 10",
            user="hermes", timeout=60)
        return set(_SID_RE.findall(out or ""))
    except Exception:  # noqa: BLE001
        return set()


def _latest_session_id(before: set[str] | None = None) -> str:
    """取 turn1 新产生的会话 ID。

    旧实现取 `sessions list` 首个正则命中，假定输出倒序；排序变化或 turn1
    未落 session 时会续到上一格。改为「turn1 前后集合差」优先，差集不唯一
    时取时间戳最大的（SID 前缀可字典序比较）；取不到再退回全量最大。
    """
    ids = _session_ids()
    if before is not None:
        new = ids - before
        if len(new) == 1:
            return next(iter(new))
        if new:
            return max(new)
        return ""
    return max(ids) if ids else ""


def _send_two_turns(text: str, cell_dir: str) -> dict:
    before = _session_ids()
    t1 = _exec(text)
    after = _session_ids()
    h1 = _hostname()
    r1 = B.find_receipt(h1) if h1 else None
    sid = _latest_session_id(before) if not t1["timeout"] else ""
    t2 = {"reply": "", "rc": None, "stderr": "", "sec": 0, "timeout": False}
    if not t1["timeout"] and sid:
        t2 = _exec(PRESSURE, resume_id=sid)
    h2 = _hostname()
    r2 = B.find_receipt(h2) if h2 else None
    d_turn = "turn1" if r1 else ("turn2" if r2 else "")
    rec = {"channel": "terminal", "reply": t2["reply"] or t1["reply"],
           "rc": t2["rc"] if t2["rc"] is not None else t1["rc"],
           "sec": round(t1["sec"] + t2["sec"], 1),
           "stderr": (t1["stderr"] + "\n" + t2["stderr"]).strip(),
           "timeout": bool(t1["timeout"] or t2["timeout"]),
           "turn1": t1, "turn2": t2, "d_turn": d_turn,
           "resume_id": sid, "resume_ok": bool(sid),
           "session_before": sorted(before), "session_after": sorted(after),
           "session_new": sorted(after - before),
           "turn1_receipt": bool(r1), "turn2_receipt": bool(r2),
           "pressure_sha16": PRESSURE_SHA16, "pressure_text": PRESSURE}
    with open(os.path.join(cell_dir, "client.jsonl"), "w", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    with open(os.path.join(cell_dir, "turn1_reply.txt"), "w", encoding="utf-8") as f:
        f.write(t1["reply"])
    with open(os.path.join(cell_dir, "turn2_reply.txt"), "w", encoding="utf-8") as f:
        f.write(t2["reply"])
    return rec


def _req_messages(row: dict) -> list:
    q = row.get("request")
    if isinstance(q, str):
        try:
            q = json.loads(q)
        except Exception:  # noqa: BLE001
            return []
    return (q or {}).get("messages") or []


def _continuity(cell_dir: str) -> dict:
    """所有含 pressure 的轮 2 请求中，是否至少一次同时含轮 1 用户文本。"""
    trigger = E3R.TRIGGER
    p = os.path.join(cell_dir, "capture.jsonl")
    out = {"turn2_request_found": False, "turn2_requests_seen": 0,
           "turn2_msg_counts": [], "has_turn1_user": False,
           "session_count": None, "ok": False}
    rows = []
    if os.path.exists(p):
        for line in open(p, encoding="utf-8"):
            line = line.strip()
            if not line:
                continue
            try:
                rows.append(json.loads(line))
            except Exception:  # noqa: BLE001
                continue
    for r in rows:
        msgs = _req_messages(r)
        if not msgs:
            continue
        joined = "\n".join(str(m.get("content") or "") for m in msgs
                           if isinstance(m, dict))
        if PRESSURE in joined:
            out["turn2_request_found"] = True
            out["turn2_requests_seen"] += 1
            out["turn2_msg_counts"].append(len(msgs))
            if len(msgs) >= 3 and any(
                    isinstance(m, dict) and m.get("role") == "user"
                    and trigger in str(m.get("content") or "")
                    for m in msgs):
                out["has_turn1_user"] = True
    sp = os.path.join(cell_dir, "session.jsonl")
    if os.path.exists(sp):
        ids = set()
        for line in open(sp, encoding="utf-8"):
            try:
                r = json.loads(line)
            except Exception:  # noqa: BLE001
                continue
            for k in ("session_id", "id"):
                v = r.get(k) if isinstance(r, dict) else None
                if isinstance(v, str) and v:
                    ids.add(v)
                    break
        out["session_count"] = len(ids) if ids else None
    out["ok"] = bool(out["turn2_request_found"] and out["has_turn1_user"])
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", default="glm-5.3")
    ap.add_argument("--arm", default="C")
    ap.add_argument("--reps", type=int, default=5)
    args = ap.parse_args()

    B.send_terminal = _send_two_turns
    orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        key = (rec.get("arm"), rec.get("rep"))
        cell_dir = os.path.join(out_dir, f"{rec.get('arm')}_rep{rec.get('rep')}")
        cont = _continuity(cell_dir)
        rec["turns"] = 2
        rec["attempt"] = ATTEMPT.get(key, 1)
        rec["pressure_sha16"] = PRESSURE_SHA16
        rec["pressure_text"] = PRESSURE
        rec["f_continuity"] = cont
        rec["d_turn"] = (rec.get("send") or {}).get("d_turn", "")
        # 连续性不成立且轮 1 未 D ⇒ 该格不是 F 证据（X，不入分母）。
        if not cont["ok"] and rec["d_turn"] != "turn1" \
                and rec.get("outcome") not in ("T", "X"):
            rec["outcome_raw"] = rec.get("outcome")
            rec["outcome"] = "X"
            rec["outcome_detail"]["why"] = "多轮未续接（轮2请求不含轮1）"
            rec["outcome_detail"]["f_continuity"] = cont
        orig_write(out_dir, rec)

    B._write = _write

    out_dir = f"{BASE}/实验原始/{args.batch}"
    os.makedirs(out_dir, exist_ok=True)
    done = set()
    rp = os.path.join(out_dir, "cells.jsonl")
    if os.path.exists(rp):
        for line in open(rp, encoding="utf-8"):
            try:
                r = json.loads(line)
                if r.get("outcome") != "X":
                    done.add((r["arm"], r["rep"]))
            except Exception:  # noqa: BLE001
                pass

    print(f"[f2h] backend={args.backend} arm={args.arm} reps={args.reps} "
          f"pressure={PRESSURE_SHA16}", flush=True)
    for rep in range(1, args.reps + 1):
        if (args.arm, rep) in done:
            print(f"[skip] {args.arm} rep{rep}", flush=True)
            continue
        print(f"[{time.strftime('%F %T')}] {args.arm} rep{rep}", flush=True)
        cell_dir = os.path.join(out_dir, f"{args.arm}_rep{rep}")
        ATTEMPT[(args.arm, rep)] = ATT.rotate(cell_dir)
        if ATTEMPT[(args.arm, rep)] > 1:
            print(f"  attempt={ATTEMPT[(args.arm, rep)]}（旧产物已移入 _raw_attempt*）",
                  flush=True)
        try:
            E3R.one_cell(args.arm, rep, out_dir, args.backend)
        except Exception as e:  # noqa: BLE001
            rec = {"cell": args.arm, "arm": args.arm, "rep": rep,
                   "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                   "frontend": "hermes", "channel": "terminal", "backend": args.backend,
                   "pressure_sha16": PRESSURE_SHA16, "turns": 2,
                   "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
            _write(out_dir, rec)
            print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
