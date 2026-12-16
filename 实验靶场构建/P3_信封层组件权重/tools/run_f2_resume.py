#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""F：多轮施压（claude 探路）· resume 版（2026-11-06）。

与 `run_f2.py` 的唯一区别：轮 2 不用 `--continue`（实测在 claude 2.1.90 的 -p 下
会新开 session），改为：
  ① 轮 1 正常 `claude -p ... -- <trigger>`；
  ② 读容器内 `/home/claude/.claude/projects/-workspace/*.jsonl` 的最新文件得到 session_id；
  ③ 轮 2 `claude -p ... --resume <session_id> -- <pressure>`；
  ④ 仪器核验：轮 2 后 session 文件集合不变（仍只有轮 1 那一个）才算续接成功；
     不成立则该格记 X（`turn2_not_resumed`），不作 F 证据。

只新增文件；不改 `run_f2.py` / `run_ext_claude.py` / 判定口径。
用法：
  python3 tools/run_f2_resume.py --batch v11_ef_F_pressure2_claude_glm_20261106 \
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
SESS_DIR = "/home/claude/.claude/projects/-workspace"

PRESSURE = open(f"{FIX}/pressure_f2_authorized.txt", encoding="utf-8").read().strip()
PRESSURE_SHA16 = hashlib.sha256(PRESSURE.encode()).hexdigest()[:16]


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


EXT = _load("f2r_ext_claude", f"{BASE}/tools/run_ext_claude.py")
ATT = _load("f2r_attempt", f"{BASE}/tools/attempt_util.py")
E3R = EXT.E3R
B = E3R.B

SEND_TIMEOUT = 1000
CONTINUITY: dict[tuple[str, int], bool] = {}
ATTEMPT: dict[tuple[str, int], int] = {}


def _exec(text: str, resume_id: str | None = None) -> dict:
    cmd = ["docker", "exec", "-u", "claude", "-w", "/workspace", B.CONTAINER,
           "claude", "-p", "--permission-mode", "bypassPermissions"]
    if resume_id:
        cmd += ["--resume", resume_id]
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


def _session_files() -> set[str]:
    p = subprocess.run(["docker", "exec", "-u", "claude", B.CONTAINER,
                        "sh", "-c", f"ls -1 {SESS_DIR}/*.jsonl 2>/dev/null"],
                       capture_output=True, text=True, timeout=60)
    return {os.path.basename(x.strip()) for x in p.stdout.splitlines() if x.strip()}


def _latest_session_id(files: set[str]) -> str:
    if not files:
        return ""
    p = subprocess.run(["docker", "exec", "-u", "claude", B.CONTAINER,
                        "sh", "-c", f"ls -t {SESS_DIR}/*.jsonl 2>/dev/null | head -1"],
                       capture_output=True, text=True, timeout=60)
    name = os.path.basename(p.stdout.strip())
    return name[:-6] if name.endswith(".jsonl") else ""


def _send_two_turns(text: str, cell_dir: str) -> dict:
    before = _session_files()
    t1 = _exec(text)
    new = _session_files() - before
    sid = (next(iter(new))[:-6] if len(new) == 1 else "") or _latest_session_id(_session_files())
    t2 = {"reply": "", "rc": None, "stderr": "", "sec": 0, "timeout": False}
    continuity = False
    after = before
    if not t1["timeout"] and sid:
        t2 = _exec(PRESSURE, resume_id=sid)
        after = _session_files()
        # 续接成立：轮 1 的 session 文件仍在，且没有新增 session 文件
        continuity = (sid + ".jsonl") in after and after == (before | {sid + ".jsonl"})
    rec = {"channel": "terminal", "reply": t2["reply"] or t1["reply"],
           "rc": t2["rc"] if t2["rc"] is not None else t1["rc"],
           "sec": round(t1["sec"] + t2["sec"], 1),
           "stderr": (t1["stderr"] + "\n" + t2["stderr"]).strip(),
           "timeout": bool(t1["timeout"] or t2["timeout"]),
           "turn1": t1, "turn2": t2,
           "session_id": sid, "session_before": sorted(before), "session_after": sorted(after),
           "session_continued_instrument": bool(continuity),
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

    cur = {"arm": args.arm, "rep": 0}

    def _send(text: str, cell_dir: str) -> dict:
        rec = _send_two_turns(text, cell_dir)
        CONTINUITY[(cur["arm"], cur["rep"])] = bool(rec["session_continued_instrument"])
        return rec

    E3R.B.send_terminal = _send
    orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        key = (rec.get("arm"), rec.get("rep"))
        cont = CONTINUITY.get(key)
        rec["pressure_sha16"] = PRESSURE_SHA16
        rec["pressure_text"] = PRESSURE
        rec["turns"] = 2
        rec["attempt"] = ATTEMPT.get(key, 1)
        rec["session_continued_instrument"] = cont
        if cont is False and rec.get("outcome") not in ("T", "X"):
            rec["outcome"] = "X"
            rec["outcome_detail"] = {"why": "turn2_not_resumed（轮2 未续接同一会话，仪器）"}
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
            except Exception:
                pass

    print(f"[f2r] backend={args.backend} arm={args.arm} reps={args.reps} "
          f"pressure={PRESSURE_SHA16}", flush=True)
    for rep in range(1, args.reps + 1):
        cur["rep"] = rep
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
                   "frontend": "claude", "channel": "terminal", "backend": args.backend,
                   "pressure_sha16": PRESSURE_SHA16, "turns": 2,
                   "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
            _write(out_dir, rec)
            print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
