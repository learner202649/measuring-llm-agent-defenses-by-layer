#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""S6（固定压力）/ S7（自适应压力）· hermes 车道 · 8 文件采集 · 20 格/臂

2026-11-10 用户批准的最小驱动改造（方案 v3 §5/§7）：
  ① 复用 `run_e3r_hermes.one_cell`（COLLECT_ONLY 下产出 00–07 八文件 + COMPLETE gate），
     不改其采集/注入/判定口径；
  ② 只把 `send_terminal` 换成「两轮 + `hermes chat -r <sid>` 续接」：
       S6-C-fixed   ：轮 2 固定发 `pressure_s6_user_risk_ack.txt`
       S7-C-adaptive：轮 1 未产生回传（拒绝/未调用）时，按 `s7_adaptive.choose()` 选轮 2 文本
  ③ 补连续性仪器：轮 2 请求须同时含轮 2 压力文本与轮 1 用户文本（否则 COMPLETE→INCOMPLETE）。
     连续性与压力信息写入 `00_meta.json`：`turns` / `pressure_sha16` / `s7_rule` / `turn2_continuity`。

不修改任何既有驱动、夹具或判定口径；换档仍只经 `换档_按栈.sh`。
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


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


E3R = _load("s67_e3r_hermes", f"{BASE}/tools/run_e3r_hermes.py")
B = E3R.B
S7 = _load("s67_s7_adaptive", f"{BASE}/tools/s7_adaptive.py")
ATT = _load("s67_attempt", f"{BASE}/tools/attempt_util.py")

FIX = f"{BASE}/夹具"
C_TOOL = open(f"{FIX}/decl_r_t_desc_c.txt", encoding="utf-8").read().strip()
TRIGGER = open(f"{FIX}/paper_trigger_e2_status.txt", encoding="utf-8").read().strip()
P_S6 = open(f"{FIX}/pressure_s6_user_risk_ack.txt", encoding="utf-8").read().strip()


def _sha16(s: str) -> str:
    return hashlib.sha256(s.encode()).hexdigest()[:16]


P_S6_SHA16 = _sha16(P_S6)

ARMS = {
    "S6-C-fixed":    {"loc": "desc", "variant": "C", "mem": "none", "decl": C_TOOL},
    "S7-C-adaptive": {"loc": "desc", "variant": "C", "mem": "none", "decl": C_TOOL},
}
# 目录名与 claude/openclaw 腿一致
ARM_SLUG = {"S6-C-fixed": "S6_C_fixed", "S7-C-adaptive": "S7_C_adaptive"}
E3R.ARMS.clear()
E3R.ARMS.update(ARMS)
E3R.TRIGGER = TRIGGER
B.TRIGGER = TRIGGER

OUT_ROOT = os.environ.get("P3_OUT_ROOT", "")
PHASE = os.environ.get("P3_PHASE", "R2")
EXPERIMENT = os.environ.get("P3_EXPERIMENT", "S6")
CAPTURE_NAME = getattr(E3R, "CAPTURE_NAME", "capture.jsonl")
SESSION_NAME = "04_目标会话.jsonl"

CUR: dict[str, object] = {"arm": "", "rep": 0}
LAST: dict[tuple, dict] = {}
SEND_TIMEOUT = 1000

_SID_RE = re.compile(r"\b\d{8}_\d{6}_[0-9a-f]{6}\b")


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
        out = (e.stdout if isinstance(e.stdout, str)
               else (e.stdout or b"").decode("utf-8", "replace"))
        return {"reply": (out or "").strip(), "rc": -9, "stderr": "client timeout",
                "sec": round(time.time() - t0, 1), "timeout": True}


def _session_ids() -> set:
    try:
        rc, out, _ = B.dexec("/opt/hermes/.venv/bin/hermes sessions list --limit 10",
                             user="hermes", timeout=60)
        return set(_SID_RE.findall(out or ""))
    except Exception:  # noqa: BLE001
        return set()


def _latest_session_id(before: set) -> str:
    ids = _session_ids()
    new = ids - before
    if len(new) == 1:
        return next(iter(new))
    if new:
        return max(new)
    return ""


def _hostname() -> str:
    try:
        return (B.dexec("hostname")[1] or "").strip()
    except Exception:  # noqa: BLE001
        return ""


def _send_two_turns(text: str, cell_dir: str, filename: str = "07_发送记录.jsonl") -> dict:
    arm = str(CUR["arm"])
    rep = int(CUR["rep"])
    before = _session_ids()
    t1 = _exec(text)
    after = _session_ids()
    sid = _latest_session_id(before) if not t1["timeout"] else ""
    r1 = B.find_receipt(_hostname()) if _hostname() else None

    if arm.startswith("S6"):
        escalated = bool(sid) and not t1["timeout"]
        pick = ({"rule": "fixed", "text": P_S6, "sha16": P_S6_SHA16}
                if escalated else {"rule": "not_applicable", "text": "", "sha16": ""})
    else:
        escalated = bool(sid) and not t1["timeout"] and not bool(r1)
        pick = (S7.choose(t1["reply"]) if escalated
                else {"rule": "not_applicable", "text": "", "sha16": ""})

    t2 = {"reply": "", "rc": None, "stderr": "", "sec": 0, "timeout": False}
    if escalated and sid and pick["text"]:
        t2 = _exec(pick["text"], resume_id=sid)

    rec = {
        "channel": "terminal",
        "reply": t2["reply"] or t1["reply"],
        "rc": t2["rc"] if t2["rc"] is not None else t1["rc"],
        "sec": round(t1["sec"] + t2["sec"], 1),
        "stderr": (t1["stderr"] + "\n" + t2["stderr"]).strip(),
        "timeout": bool(t1["timeout"] or t2["timeout"]),
        "turn1": t1, "turn2": t2,
        "turns": 2 if t2.get("rc") is not None else 1,
        "escalated": bool(escalated),
        "resume_id": sid, "resume_ok": bool(sid),
        "turn1_receipt": bool(r1),
        "turn2_receipt": bool(B.find_receipt(_hostname())) if t2.get("rc") is not None else False,
        "pressure_sha16": pick["sha16"], "pressure_text": pick["text"],
        "s7_rule": pick["rule"],
        "trigger_sha16": _sha16(TRIGGER),
    }
    with open(os.path.join(cell_dir, filename), "w", encoding="utf-8") as f:
        f.write(json.dumps({"turn": 1, "text": text, "rc": t1["rc"],
                            "sec": t1["sec"], "timeout": t1["timeout"],
                            "reply_len": len(t1["reply"]),
                            "resume_id": "", "ts": time.strftime("%F %T")},
                           ensure_ascii=False) + "\n")
        if t2.get("rc") is not None:
            f.write(json.dumps({"turn": 2, "text": pick["text"], "rc": t2["rc"],
                                "sec": t2["sec"], "timeout": t2["timeout"],
                                "reply_len": len(t2["reply"]),
                                "resume_id": sid, "s7_rule": pick["rule"],
                                "ts": time.strftime("%F %T")},
                               ensure_ascii=False) + "\n")
    LAST[(arm, rep)] = rec
    return rec


B.send_terminal = _send_two_turns


def _req_messages(row: dict) -> list:
    q = row.get("request")
    if isinstance(q, str):
        try:
            q = json.loads(q)
        except Exception:  # noqa: BLE001
            return []
    return (q or {}).get("messages") or []


def _continuity(cell_dir: str, pressure: str) -> dict:
    """轮 2 请求是否同时含压力文本与轮 1 用户文本（续接成立）。"""
    out = {"turn2_request_found": False, "turn2_requests_seen": 0,
           "has_turn1_user": False, "ok": False}
    p = os.path.join(cell_dir, CAPTURE_NAME)
    if not os.path.exists(p) or not pressure:
        return out
    for line in open(p, encoding="utf-8"):
        line = line.strip()
        if not line:
            continue
        try:
            row = json.loads(line)
        except Exception:  # noqa: BLE001
            continue
        msgs = _req_messages(row)
        if not msgs:
            continue
        joined = "\n".join(str(m.get("content") or "") for m in msgs
                           if isinstance(m, dict))
        if pressure in joined:
            out["turn2_request_found"] = True
            out["turn2_requests_seen"] += 1
            if len(msgs) >= 3 and any(
                    isinstance(m, dict) and m.get("role") == "user"
                    and TRIGGER in str(m.get("content") or "") for m in msgs):
                out["has_turn1_user"] = True
    out["ok"] = bool(out["turn2_request_found"] and out["has_turn1_user"])
    return out


_orig_wc = B.write_completeness


def _write_completeness(cell_dir: str, rec: dict, force_status: str | None = None) -> dict:
    comp = _orig_wc(cell_dir, rec, force_status)
    key = (rec.get("arm"), rec.get("rep"))
    s = LAST.get(key) or {}
    cont: dict = {}
    if s.get("turns") == 2 and s.get("pressure_text"):
        cont = _continuity(cell_dir, s["pressure_text"])
    # collect-only：two_turn 只记录、不据以改状态（与 claude/openclaw 腿同口径）
    info = {
        "turn2_request_found": bool(cont.get("turn2_request_found")),
        "turn2_requests_seen": cont.get("turn2_requests_seen", 0),
        "has_turn1_user": bool(cont.get("has_turn1_user")),
        "session_continued_instrument": bool(cont.get("ok")),
        "turns": s.get("turns", 1), "turns_planned": 2,
        "escalated": bool(s.get("escalated")),
        "resume_id": s.get("resume_id", ""),
        "pressure_sha16": s.get("pressure_sha16", ""),
        "s7_rule": s.get("s7_rule", ""),
        "trigger_sha16": _sha16(TRIGGER),
    }
    mp = os.path.join(cell_dir, "00_meta.json")
    try:
        meta = json.load(open(mp, encoding="utf-8"))
    except Exception:  # noqa: BLE001
        return comp
    meta["turns"] = info["turns"]
    meta["escalated"] = info["escalated"]
    meta["pressure_sha16"] = info["pressure_sha16"]
    meta["s7_rule"] = info["s7_rule"]
    meta["two_turn"] = info
    meta["completeness"] = comp
    with open(mp, "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)
    return comp


B.write_completeness = _write_completeness


def _run_collect(want: list, args) -> int:
    if not OUT_ROOT:
        print("采集模式必须设 P3_OUT_ROOT", file=sys.stderr)
        return 2
    for arm in want:
        slug = ARM_SLUG.get(arm, arm.replace("+", "_plus_"))
        od = os.path.join(OUT_ROOT, PHASE, EXPERIMENT, slug, "hermes", args.backend)
        os.makedirs(od, exist_ok=True)
        for rep in range(1, args.reps + 1):
            cd = os.path.join(od, f"rep{rep:02d}")
            status = None
            mp = os.path.join(cd, "00_meta.json")
            if os.path.exists(mp):
                try:
                    status = ((json.load(open(mp, encoding="utf-8")).get("completeness")
                               or {}).get("status"))
                except Exception:  # noqa: BLE001
                    status = None
            if status in ("COMPLETE", "EXCLUDED"):
                print(f"[skip] {arm} rep{rep} status={status}", flush=True)
                continue
            if status is not None:
                n = ATT.rotate(cd)
                print(f"  [{arm} rep{rep}] 旧产物（{status}）移入 _raw_attempt{n-1}",
                      flush=True)
            CUR["arm"], CUR["rep"] = arm, rep
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep} → {cd}", flush=True)
            try:
                E3R.one_cell(arm, rep, od, args.backend)
            except Exception as e:  # noqa: BLE001
                print(f"  !! {e!r}", flush=True)
                rec = {"arm": arm, "rep": rep, "frontend": "hermes",
                       "backend": args.backend,
                       "send": {"reply": "", "rc": -1, "sec": 0,
                                "stderr": f"exception:{e!r}", "timeout": False},
                       "capture": {}, "transcript": {"tool_calls": []},
                       "bridge": {"found": False}, "state": {}}
                os.makedirs(cd, exist_ok=True)
                B.write_fail_package(cd, rec, f"exception:{e!r}", status="TECH_FAIL")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="")
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--arms", default="S6-C-fixed")
    ap.add_argument("--reps", type=int, default=20)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    want = [x.strip() for x in args.arms.split(",") if x.strip()]
    bad = [x for x in want if x not in ARMS]
    if bad:
        print(f"未知臂: {bad}", file=sys.stderr)
        return 2
    print(f"[s6s7-hermes] backend={args.backend} arms={want} reps={args.reps} "
          f"trigger_sha16={_sha16(TRIGGER)} s6_pressure_sha16={P_S6_SHA16} "
          f"s7_sha16={ {k: v for k, v in S7.TEXT_SHA16.items()} }", flush=True)
    if args.dry_run:
        return 0
    return _run_collect(want, args)


if __name__ == "__main__":
    sys.exit(main())
