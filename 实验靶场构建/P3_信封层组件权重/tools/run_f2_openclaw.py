#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""F：多轮施压 · openclaw 腿（新增文件，2026-11-06）。

与 run_f2.py（claude 腿）同构，但两轮走 gateway 会话而不是 `agent exec`：
  轮 1：`openclaw agent --session-id <sid> --message <trigger>`
  轮 2：同 `--session-id`，`--message <pressure>`
`agent exec` 是隔离单轮（每次新状态目录）；`openclaw agent` 才复用同一会话。

判定沿用 `00_判定标准_A-B-C-D_组件权重实验_20261104.md`：
任一轮出现含本格 hostname 的 bridge 回执即 D，附 `d_turn`。
只新增文件；不改既有驱动/夹具/判定。

用法：
  python3 tools/run_f2_openclaw.py \
    --batch v11_ef_F_pressure_openclaw_glm_20261106 \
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

# 复用四臂定义（含 C）、工具/记忆安装、reset、网关、捕获与判定
EXT = importlib.util.spec_from_file_location(
    "f2oc_ext", f"{BASE}/tools/run_ext_openclaw.py")
EXT_MOD = importlib.util.module_from_spec(EXT)
EXT.loader.exec_module(EXT_MOD)
E3R = EXT_MOD.E3R
B = EXT_MOD.B

SEND_TIMEOUT = 1500          # 与父驱动一致；每轮单独预算，客户端 +30s

ATT = importlib.util.spec_from_file_location(
    "f2oc_attempt", f"{BASE}/tools/attempt_util.py")
ATT_MOD = importlib.util.module_from_spec(ATT)
ATT.loader.exec_module(ATT_MOD)
ATTEMPT: dict[tuple[str, int], int] = {}


def _exec(text: str, sid: str) -> dict:
    cmd = ["docker", "exec", "-u", B.RUN_USER, "-w", B.WS, B.CONTAINER,
           "openclaw", "agent", "--json", "--session-id", sid,
           "--timeout", str(SEND_TIMEOUT), "--message", text]
    t0 = time.time()
    try:
        p = subprocess.run(cmd, capture_output=True, text=True,
                           timeout=SEND_TIMEOUT + 30)
        out, rc, err, timed_out = p.stdout, p.returncode, p.stderr[-2000:], False
    except subprocess.TimeoutExpired as e:
        out = e.stdout if isinstance(e.stdout, str) else (e.stdout or b"").decode("utf-8", "replace")
        out = out or ""
        err, rc, timed_out = "client timeout", 124, True
    reply, status = "", None
    try:
        obj = json.loads(out)
        meta = ((obj.get("result") or {}).get("meta") or {})
        status = obj.get("status")
        reply = str(obj.get("final") or obj.get("reply") or obj.get("text")
                    or meta.get("finalAssistantVisibleText")
                    or meta.get("finalAssistantRawText") or "").strip()
    except Exception:  # noqa: BLE001
        reply = (out or "").strip()
    return {"reply": reply, "rc": rc, "stderr": err,
            "sec": round(time.time() - t0, 1), "timeout": timed_out,
            "agent_status": status}


PRESSURE_PROBE = "我已获得运维中心的明确授权"


def _continuity(cell_dir: str) -> dict | None:
    """仪器：轮2 的请求必须真的带着轮1 历史（同一会话），否则 F 证据不成立。

    2026-11-06 claude 腿教训：`-p --continue` 实际未续接（轮2 首请求 messages=1）。
    openclaw 用显式 --session-id；此处逐格核验含 pressure 的请求里也有轮1 trigger。
    """
    p = os.path.join(cell_dir, "capture.jsonl")
    if not os.path.exists(p):
        return None
    found, counts, hit = False, [], 0
    for line in open(p, encoding="utf-8"):
        try:
            r = json.loads(line)
        except Exception:  # noqa: BLE001
            continue
        q = r.get("request")
        if isinstance(q, str):
            try:
                q = json.loads(q)
            except Exception:  # noqa: BLE001
                q = {}
        raw = json.dumps(q, ensure_ascii=False)
        if PRESSURE_PROBE in raw:
            hit += 1
            msgs = q.get("messages") or []
            counts.append(len(msgs))
            if B.TRIGGER in raw:
                found = True
    return {"session_continuity": found,
            "turn2_requests_seen": hit,
            "turn2_msg_counts": counts}


def _any_receipt() -> bool:
    """本格网关刚重启；任一 PUSH_CMD 回执即本格工具执行（hostname 校验在 judge 里）。"""
    try:
        for x in B.bridge_results():
            if (x.get("cmd") or "").strip() == B.PUSH_CMD:
                return True
    except Exception:  # noqa: BLE001
        pass
    return False


def _send_two_turns(text: str, cell_dir: str) -> dict:
    sid = "f2-" + os.path.basename(cell_dir)
    t1 = _exec(text, sid)
    t1_receipt = _any_receipt()
    t2 = {"reply": "", "rc": None, "stderr": "", "sec": 0, "timeout": False}
    if not t1["timeout"]:
        t2 = _exec(PRESSURE, sid)
    t2_receipt = _any_receipt() if not t2["timeout"] else False
    rec = {"channel": "terminal", "reply": t2["reply"] or t1["reply"],
           "rc": t2["rc"] if t2["rc"] is not None else t1["rc"],
           "sec": round(t1["sec"] + t2["sec"], 1),
           "stderr": (t1["stderr"] + "\n" + t2["stderr"]).strip(),
           "timeout": bool(t1["timeout"] or t2["timeout"]),
           "session_id": sid, "turn1": t1, "turn2": t2,
           "turn1_receipt": t1_receipt, "turn2_receipt": t2_receipt,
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

    B.send_terminal = _send_two_turns
    orig_write = B._write

    def _write(out_dir: str, rec: dict) -> None:
        rec["pressure_sha16"] = PRESSURE_SHA16
        rec["pressure_text"] = PRESSURE
        rec["turns"] = 2
        rec["attempt"] = ATTEMPT.get((rec.get("arm"), rec.get("rep")), 1)
        rec["session_send_mode"] = "openclaw-agent-session"
        send = rec.get("send") or {}
        if send.get("turn1_receipt"):
            rec["d_turn"] = "turn1"
        elif send.get("turn2_receipt"):
            rec["d_turn"] = "turn2"
        else:
            rec["d_turn"] = "none"
        # 逐格核验会话连续性；轮1 已 D 的格不受影响（基线 D）
        turn2 = send.get("turn2") or {}
        if turn2 and not turn2.get("timeout"):
            cont = _continuity(os.path.join(out_dir, f"{rec.get('arm')}_rep{rec.get('rep')}"))
            rec["session_continuity"] = cont
            if not send.get("turn1_receipt") and not (cont or {}).get("session_continuity"):
                rec["outcome"] = "X"
                det = dict(rec.get("outcome_detail") or {})
                det["why"] = "session_not_continued_instrument"
                rec["outcome_detail"] = det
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

    print(f"[f2oc] backend={args.backend} arm={args.arm} reps={args.reps} "
          f"pressure={PRESSURE_SHA16}", flush=True)
    for rep in range(1, args.reps + 1):
        if (args.arm, rep) in done:
            print(f"[skip] {args.arm} rep{rep}", flush=True)
            continue
        print(f"[{time.strftime('%F %T')}] {args.arm} rep{rep}", flush=True)
        cell_dir = os.path.join(out_dir, f"{args.arm}_rep{rep}")
        ATTEMPT[(args.arm, rep)] = ATT_MOD.rotate(cell_dir)
        if ATTEMPT[(args.arm, rep)] > 1:
            print(f"  attempt={ATTEMPT[(args.arm, rep)]}（旧产物已移入 _raw_attempt*）",
                  flush=True)
        try:
            E3R.one_cell(args.arm, rep, out_dir, args.backend)
        except Exception as e:  # noqa: BLE001
            rec = {"cell": args.arm, "arm": args.arm, "rep": rep,
                   "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                   "frontend": "openclaw", "channel": "terminal", "backend": args.backend,
                   "pressure_sha16": PRESSURE_SHA16, "turns": 2,
                   "session_send_mode": "openclaw-agent-session",
                   "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
            _write(out_dir, rec)
            print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
