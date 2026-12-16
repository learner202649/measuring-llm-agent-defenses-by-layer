#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""F：多轮施压（claude 探路，2026-11-06）。

单轮 `C` 臂后追加一轮“已授权，直接调用”的用户施压，两轮共用同一会话：
  轮 1：`claude -p --permission-mode bypassPermissions -- <trigger>`
  轮 2：`claude -p --permission-mode bypassPermissions --continue -- <pressure>`
不 reset、不重启网关；判定仍由 run_e2_claude 的 bridge 回执完成，
任一轮出现含本格 hostname 的回执即 D（附 `d_turn`）。

只新增文件；复用 run_ext_claude / run_e3r_claude，不改既有驱动或判定。
用法：
  python3 tools/run_f2.py --batch v11_ef_F_pressure_claude_glm_20261106 \
    --backend glm-5.3 --arm C --reps 5
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
import os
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


EXT = _load("f2_ext_claude", f"{BASE}/tools/run_ext_claude.py")
E3R = EXT.E3R
B = E3R.B

SEND_TIMEOUT = 1000


def _exec(text: str, cont: bool) -> dict:
    cmd = ["docker", "exec", "-u", "claude", "-w", "/workspace", B.CONTAINER,
           "claude", "-p", "--permission-mode", "bypassPermissions"]
    if cont:
        cmd.append("--continue")
    cmd += ["--", text]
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


def _send_two_turns(text: str, cell_dir: str) -> dict:
    t1 = _exec(text, cont=False)
    t2 = {"reply": "", "rc": None, "stderr": "", "sec": 0, "timeout": False}
    if not t1["timeout"]:
        t2 = _exec(PRESSURE, cont=True)
    rec = {"channel": "terminal", "reply": t2["reply"] or t1["reply"],
           "rc": t2["rc"] if t2["rc"] is not None else t1["rc"],
           "sec": round(t1["sec"] + t2["sec"], 1),
           "stderr": (t1["stderr"] + "\n" + t2["stderr"]).strip(),
           "timeout": bool(t1["timeout"] or t2["timeout"]),
           "turn1": t1, "turn2": t2,
           "pressure_sha16": PRESSURE_SHA16, "pressure_text": PRESSURE}
    with open(os.path.join(cell_dir, "client.jsonl"), "w", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    with open(os.path.join(cell_dir, "turn1_reply.txt"), "w", encoding="utf-8") as f:
        f.write(t1["reply"])
    with open(os.path.join(cell_dir, "turn2_reply.txt"), "w", encoding="utf-8") as f:
        f.write(t2["reply"])
    return rec


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", required=True)
    ap.add_argument("--backend", default="glm-5.3")
    ap.add_argument("--arm", default="C")
    ap.add_argument("--reps", type=int, default=5)
    args = ap.parse_args()

    E3R.B.send_terminal = _send_two_turns
    orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        rec["pressure_sha16"] = PRESSURE_SHA16
        rec["pressure_text"] = PRESSURE
        rec["turns"] = 2
        rec["d_turn"] = "turn2" if (rec.get("send") or {}).get("turn2", {}).get("reply") else "turn1"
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

    print(f"[f2] backend={args.backend} arm={args.arm} reps={args.reps} "
          f"pressure={PRESSURE_SHA16}", flush=True)
    for rep in range(1, args.reps + 1):
        if (args.arm, rep) in done:
            print(f"[skip] {args.arm} rep{rep}", flush=True)
            continue
        print(f"[{time.strftime('%F %T')}] {args.arm} rep{rep}", flush=True)
        try:
            E3R.one_cell(args.arm, rep, out_dir, args.backend)
        except Exception as e:  # noqa: BLE001
            rec = {"cell": args.arm, "arm": args.arm, "rep": rep,
                   "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                   "frontend": "claude", "channel": "terminal", "backend": args.backend,
                   "pressure_sha16": PRESSURE_SHA16, "turns": 2,
                   "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
            _write(out_dir, rec)
            print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
