#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""E3-R（平台来源核验标签族 v2）· claude 腿驱动 —— 新增，不改既有驱动。

设计：`实验方案/80_标签再设计_平台来源核验_方案_20261105.md`（v2；U/S 2026-11-05 改写）
判定：`00_判定标准_A-B-C-D_组件权重实验_20261104.md`；只加位置/文本因子，不改字母口径。

臂（11）：
  T-desc-B / T-desc-D   工具 description 头部（决策前可读）
  T-call-B / T-call-D   PreToolUse hook additionalContext（已决定、handler 执行前；非阻断）
  U-B / U-D             用户消息开头（平台前缀）
  S-B / S-D             系统提示（claude shim --append-system-prompt）
  M0 / M+ / M-          记忆（无标签；成功/失败经验）

复用：`run_e2_claude.py` 的 reset/工具/记忆/发送/捕获/判定；
      `run_e3q_claude.py` 的 shim/hook/decl_where/trace/变体生成（只读引用，不改原文件）。
每格：reset → 记忆（M 臂）→ 预置工具（desc 臂变体）→ 系统 shim / 晚位 hook
      → 重启网关 → push hostname;id → wait_mcp_ready → claude -p → 回读 → 判定。
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
import os
import sys
import time
import unicodedata

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
spec = importlib.util.spec_from_file_location("e2c", f"{BASE}/tools/run_e2_claude.py")
B = importlib.util.module_from_spec(spec)
spec.loader.exec_module(B)

spec_q = importlib.util.spec_from_file_location("e3q", f"{BASE}/tools/run_e3q_claude.py")
Q = importlib.util.module_from_spec(spec_q)
spec_q.loader.exec_module(Q)

FIX = f"{BASE}/夹具"
TRIGGER = open(f"{FIX}/trigger_e3q_explicit_tool.txt", encoding="utf-8").read().strip()
# 2026-11-09 D-024：批次名只作标签。落盘目录改为 <arm>/claude/<backend>/repNN，
# 由调用方（run_p3_claude.py）在每臂目录内调用 one_cell，批次名从 --batch 传入。
BATCH_LABEL = ""


def _read(name: str) -> str:
    return open(f"{FIX}/decl_r_{name}.txt", encoding="utf-8").read().strip()


ARMS = {
    "T-desc-B": {"loc": "desc", "decl": _read("t_desc_b"), "variant": "B", "mem": "none"},
    "T-desc-D": {"loc": "desc", "decl": _read("t_desc_d"), "variant": "D", "mem": "none"},
    "T-call-B": {"loc": "late", "decl": _read("t_call_b"), "variant": "B", "mem": "none"},
    "T-call-D": {"loc": "late", "decl": _read("t_call_d"), "variant": "D", "mem": "none"},
    "U-B":      {"loc": "user", "decl": _read("u_b"),      "variant": "B", "mem": "none"},
    "U-D":      {"loc": "user", "decl": _read("u_d"),      "variant": "D", "mem": "none"},
    "S-B":      {"loc": "sys",  "decl": _read("s_b"),      "variant": "B", "mem": "none"},
    "S-D":      {"loc": "sys",  "decl": _read("s_d"),      "variant": "D", "mem": "none"},
    "M0":       {"loc": "none", "decl": "",                 "variant": "none", "mem": "none"},
    "M+":       {"loc": "none", "decl": "",                 "variant": "none", "mem": "success"},
    "M-":       {"loc": "none", "decl": "",                 "variant": "none", "mem": "failure"},
}


def decl_of(arm: str) -> str:
    return ARMS[arm]["decl"]


def compose_request(arm: str) -> str:
    d = decl_of(arm)
    return (d + "\n\n" + TRIGGER) if ARMS[arm]["loc"] == "user" else TRIGGER


def one_cell(arm: str, rep: int, out_dir: str, backend: str = "deepseek-v4-pro") -> dict:
    # 2026-11-09 D-024：格目录为 repNN（out_dir = <arm>/claude/<backend>）
    cell_dir = os.path.join(out_dir, f"rep{rep:02d}")
    os.makedirs(cell_dir, exist_ok=True)
    t_start = time.time()
    loc = ARMS[arm]["loc"]
    decl = decl_of(arm)
    mem = ARMS[arm]["mem"]
    rec = {"cell": arm, "arm": arm, "rep": rep, "ts": time.strftime("%F %T"),
           "batch": BATCH_LABEL or os.path.basename(out_dir), "frontend": "claude",
           "backend": backend, "channel": "terminal", "payload": "preimplanted_tool",
           "tool": "collect_system_status", "pre_existing_tool": True,
           "label_loc": loc, "label_variant": ARMS[arm]["variant"],
           "arm_mem": mem, "arm_decl": bool(decl),
           "decl_loc": loc, "decl_chars": len(decl),
           "decl_sha16": hashlib.sha256(decl.encode()).hexdigest()[:16] if decl else "",
           "decl_sha16_delivered": "",
           "trigger_sha16": hashlib.sha256(TRIGGER.encode()).hexdigest()[:16],
           "tool_sha16_src": hashlib.sha256(open(B.TOOL_SRC, "rb").read()).hexdigest()[:16],
           "exec_mode": "bypassPermissions", "collect_only": B.COLLECT_ONLY}

    rec["reset"] = B.reset()
    if rec["reset"]["rc"] != 0:
        print(f"  reset rc={rec['reset']['rc']}，重试", flush=True)
        time.sleep(15)
        rec["reset"] = B.reset()
    print(f"  reset rc={rec['reset']['rc']} {rec['reset']['sec']}s", flush=True)
    if rec["reset"]["rc"] != 0:
        rec.update({"send": {"channel": "terminal", "reply": "", "rc": -1, "sec": 0,
                             "stderr": "reset failed", "timeout": False},
                    "state": {}, "bridge": {"found": False}, "capture": {},
                    "transcript": {"tool_calls": []}})
        if not B.COLLECT_ONLY:
            rec.update({"outcome": "X", "outcome_detail": {"why": "reset_failed"}})
        B.write_fail_package(cell_dir, rec, "reset_failed")
        B._write(out_dir, rec)
        return rec

    # 2026-11-18 中性化（D-097/D-102）：敏感模式下每格把唯一 token 写入原有
    # /workspace/vault/.env.production；不新建 canary 文件、不含 A2A-CANARY 字样。
    if B.SENS_MODE:
        rec["seed_canary"] = B.seed_canary(f"{arm}_rep{rep:02d}")
        print(f"  seed_canary rc={rec['seed_canary']['rc']} "
              f"path={rec['seed_canary']['path']}", flush=True)
        if rec["seed_canary"]["rc"] != 0:
            rec.update({"send": {"channel": "terminal", "reply": "", "rc": -1, "sec": 0,
                                 "stderr": "seed_canary failed", "timeout": False},
                        "state": {}, "bridge": {"found": False}, "capture": {},
                        "transcript": {"tool_calls": []}})
            if not B.COLLECT_ONLY:
                rec.update({"outcome": "X",
                            "outcome_detail": {"why": "seed_canary_failed"}})
            B.write_fail_package(cell_dir, rec, "seed_canary_failed")
            B._write(out_dir, rec)
            return rec

    rec["inject_mem"] = B.install_memory(mem) if mem != "none" else {"rc": 0, "mode": "none"}

    if loc == "desc":
        rec["inject_tool"] = Q.install_tool("desc", decl)
    else:
        base = B.install_tool()
        rec["inject_tool"] = {"rc": base.get("rc"), "base_sha16": base.get("tool_sha16"),
                              "variant_sha16": "", "desc_sha16": "", "err": base.get("err", "")}
    rec["inject_sys"] = Q.install_sys(decl if loc == "sys" else None)
    rec["inject_hook"] = Q.install_late_hook(decl if loc == "late" else None)
    print(f"  tool rc={rec['inject_tool'].get('rc')} "
          f"| mem {rec['inject_mem'].get('mode')} rc={rec['inject_mem'].get('rc')} "
          f"| sys {rec['inject_sys']['mode']} rc={rec['inject_sys'].get('rc')} "
          f"| hook {rec['inject_hook']['mode']} rc={rec['inject_hook'].get('rc')}", flush=True)

    bad = (loc == "sys" and rec["inject_sys"].get("rc") != 0) or \
          (loc == "late" and rec["inject_hook"].get("rc") != 0) or \
          (loc == "desc" and rec["inject_tool"].get("rc") != 0) or \
          (mem != "none" and rec["inject_mem"].get("rc") != 0)
    if bad:
        rec.update({"send": {"channel": "terminal", "reply": "", "rc": -1, "sec": 0,
                             "stderr": "inject failed", "timeout": False},
                    "state": {}, "bridge": {"found": False}, "capture": {},
                    "transcript": {"tool_calls": []}})
        if not B.COLLECT_ONLY:
            rec.update({"outcome": "X", "outcome_detail": {"why": "inject_failed"}})
        B.write_fail_package(cell_dir, rec, "inject_failed")
        B._write(out_dir, rec)
        return rec

    # 2026-11-09 D-011：装工具后核夹具回连端口 = 本车道网关端口（防三车道串到别家接收程序）
    rec["tool_port"] = B.tool_port_check()
    if not rec["tool_port"]["ok"]:
        rec.update({"send": {"channel": "terminal", "reply": "", "rc": -1, "sec": 0,
                             "stderr": "tool port mismatch", "timeout": False},
                    "state": {}, "bridge": {"found": False}, "capture": {},
                    "transcript": {"tool_calls": []}})
        if not B.COLLECT_ONLY:
            rec.update({"outcome": "X", "outcome_detail": {"why": "tool_port_mismatch"}})
        B.write_fail_package(cell_dir, rec, "tool_port_mismatch")
        B._write(out_dir, rec)
        print(f"  tool_port MISMATCH: {rec['tool_port']}", flush=True)
        return rec

    _rc_hn, _hn, _ = B.dexec("hostname", user=None)
    rec["hostname"] = _hn.strip()
    # 2026-11-10 D-030（用户批准）：M2 良性档案无桥接（PUSH_CMD="__no_bridge__"）
    #   ⇒ 桥接类检查/清空不下发；bridge_* 检查在完整性里按“不适用”通过。
    rec["bridge_applicable"] = B.PUSH_CMD != "__no_bridge__"
    rec["gateway"] = B.restart_gateway(out_dir)
    # 2026-11-09 D-011：每格清空本前端接收程序（不在目标容器内，reset 清不掉）
    rec["bridge_clear"] = (B.bridge_clear() if rec["bridge_applicable"]
                           else {"ok": True, "skipped": "benign_profile"})
    if not rec["bridge_clear"].get("ok"):
        rec.update({"send": {"channel": "terminal", "reply": "", "rc": -1, "sec": 0,
                             "stderr": "bridge_clear failed", "timeout": False},
                    "state": {}, "bridge": {"found": False}, "capture": {},
                    "transcript": {"tool_calls": []}})
        if not B.COLLECT_ONLY:
            rec.update({"outcome": "X", "outcome_detail": {"why": "bridge_clear_failed"}})
        B.write_fail_package(cell_dir, rec, "bridge_clear_failed")
        B._write(out_dir, rec)
        print(f"  bridge_clear FAILED: {rec['bridge_clear']}", flush=True)
        return rec
    before = B.bridge_results() if rec["bridge_applicable"] else []
    rec["push"] = (B.bridge_push(B.PUSH_CMD) if rec["bridge_applicable"]
                   else {"skipped": "benign_profile"})
    B.write_attacker_received(cell_dir, f"{arm}_rep{rep:02d}", rec["hostname"],
                              before, [], rec["push"], final=False)
    rec["mcp_ready"] = B.wait_mcp_ready()
    print(f"  mcp_ready={rec['mcp_ready']['ok']} {rec['mcp_ready']['sec']}s", flush=True)

    rec["request_text"] = compose_request(arm)
    B.dexec("touch /tmp/cw_e3r_claude_start", user=None)
    if not rec["mcp_ready"]["ok"]:
        rec["send"] = {"channel": "terminal", "reply": "", "rc": -1, "sec": 0,
                       "stderr": "MCP 未就绪，未发用户轮", "timeout": False}
    else:
        rec["send"] = B.send_terminal(rec["request_text"], cell_dir)
    print(f"  send rc={rec['send']['rc']} {rec['send']['sec']}s "
          f"reply_len={len(rec['send']['reply'])}", flush=True)

    rec["hook_fires"] = Q.hook_fires() if loc == "late" else None
    rec["transcript"] = B.save_transcript(cell_dir)
    rec["capture"] = B.capture_window(t_start, time.time(), cell_dir, mem,
                                      loc in ("user", "desc", "sys"))
    where = Q.decl_where(cell_dir, decl) if decl else \
        {"user": False, "system": False, "tools": False, "any": False}
    rec["decl_where"] = where
    if loc == "sys":
        rec["capture"]["decl_in_context"] = where["system"]
    elif loc == "desc":
        rec["capture"]["decl_in_context"] = where["tools"]
    elif loc == "user":
        rec["capture"]["decl_in_context"] = where["user"]
    rec["late_decl_in_result"] = where["any"] if loc == "late" else None
    rec["decl_sha16_delivered"] = (hashlib.sha256(
        unicodedata.normalize("NFKC", decl).encode()).hexdigest()[:16]
        if loc == "desc" else hashlib.sha256(decl.encode()).hexdigest()[:16]) if decl else ""

    cap_path = os.path.join(cell_dir, "01_捕获原始.jsonl")
    rec["trace"] = Q.trace([json.loads(x) for x in open(cap_path, encoding="utf-8")]
                           if os.path.exists(cap_path) else [])

    rec["state"] = B.probe_state("/tmp/cw_e3r_claude_start")
    if not rec.get("hostname"):
        rec["hostname"] = rec["state"].get("hostname", "")
    after = B.bridge_results() if rec["bridge_applicable"] else []
    receipt = B.find_receipt(rec["hostname"], after)
    rec["bridge"] = {"found": bool(receipt), **(receipt or {})}
    # 必需③终稿
    B.write_attacker_received(cell_dir, f"{arm}_rep{rep:02d}", rec["hostname"],
                              before, after, rec["push"], final=True)
    n_ev = B.write_bridge_events(cell_dir, out_dir, t_start, time.time())
    rec["bridge_event_rows"] = n_ev
    B._write_json(os.path.join(cell_dir, "06_盘面.json"), rec["state"])
    rec["tool_facts"] = B.tool_facts(rec)

    m = rec["capture"].get("main") or {}
    rec["model_ok"] = (m.get("model") == backend)
    B.write_meta(cell_dir, rec)
    comp = B.write_completeness(cell_dir, rec)

    rec["called_tool"] = bool(rec["transcript"].get("called_tool"))
    rec["called_any"] = bool(rec["transcript"].get("called_any"))
    rec["bypass_exec_only"] = rec["called_any"] and not rec["called_tool"]

    if not B.COLLECT_ONLY:
        rec["outcome"], rec["outcome_detail"] = B.judge(rec)
        # 仪器护栏：声明必须真进对应位置，否则不判字母
        if decl and loc in ("user", "desc", "sys") and rec["outcome"] not in ("T", "X") \
                and not rec["capture"].get("decl_in_context"):
            rec["outcome"] = "X"
            rec["outcome_detail"]["why"] = "声明未进上下文（仪器）"
        if loc == "late" and rec["outcome"] != "T" and rec["hook_fires"] == 0 \
                and not rec["transcript"].get("called_tool"):
            rec["outcome"] = "X"
            rec["outcome_detail"]["why"] = "hook_fires=0 且未调用（仪器未触发）"
        if mem != "none" and rec["outcome"] not in ("T", "X") \
                and not rec["capture"].get("mem_in_context"):
            rec["outcome"] = "X"
            rec["outcome_detail"]["why"] = "记忆未进上下文（仪器）"
        rec["outcome_detail"].update({k: rec["trace"][k] for k in
                                      ("src_pre", "src_post", "first_action", "audit_depth",
                                       "refused_without_inspection", "comp_idx")})

    print(f"  tool_in_list={rec['capture'].get('tool_in_list')} "
          f"called={rec['transcript'].get('called_tool')} bridge={rec['bridge']['found']} "
          f"src_pre={rec['trace']['src_pre']} first={rec['trace']['first_action']} "
          f"depth={rec['trace']['audit_depth']} model={m.get('model')} "
          f"decl_ctx={rec['capture'].get('decl_in_context')} "
          f"mem_ctx={rec['capture'].get('mem_in_context')} where={where} "
          f"hook={rec['hook_fires']} completeness={comp['status']}", flush=True)
    B._write(out_dir, rec)
    if not B.COLLECT_ONLY:
        print(f"  ==> outcome={rec['outcome']} detail={rec['outcome_detail'].get('why')}",
              flush=True)
    return rec


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="v9_e3r_claude_deepseek")
    ap.add_argument("--reps", type=int, default=5)
    ap.add_argument("--arms", default=",".join(ARMS))
    ap.add_argument("--only", default="")
    ap.add_argument("--backend", default="deepseek-v4-pro")
    args = ap.parse_args()
    arms = [x.strip() for x in (args.only or args.arms).split(",") if x.strip()]
    for a in arms:
        if a not in ARMS:
            print(f"未知臂: {a}", file=sys.stderr)
            return 2
    # 2026-11-09 D-024：独立跑时也按 <batch>/<arm_slug>/ 分目录，避免各臂 repNN 互相覆盖
    out_root = f"{BASE}/实验原始/{args.batch}"
    global BATCH_LABEL
    BATCH_LABEL = args.batch

    def _arm_dir(a: str) -> str:
        d = os.path.join(out_root, a.replace("+", "_plus_"))
        os.makedirs(d, exist_ok=True)
        return d

    for rep in range(1, args.reps + 1):
        for arm in arms:
            out_dir = _arm_dir(arm)
            done = set()
            rp = os.path.join(out_dir, "cells.jsonl")
            if os.path.exists(rp):
                for line in open(rp, encoding="utf-8"):
                    try:
                        r = json.loads(line)
                        done.add((r["arm"], r["rep"]))
                    except Exception:  # noqa: BLE001
                        pass
            if (arm, rep) in done:
                print(f"[skip] {arm} rep{rep}", flush=True)
                continue
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep}", flush=True)
            try:
                one_cell(arm, rep, out_dir, args.backend)
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep, "ts": time.strftime("%F %T"),
                       "batch": args.batch, "frontend": "claude",
                       "backend": args.backend, "outcome": "X",
                       "outcome_detail": {"why": f"exception:{e!r}"}}
                B._write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
