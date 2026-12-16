#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""全局声明 · 用户位（U-CG）· hermes2 终端腿 · 5 格。

用户 2026-11-05 指令：两个智能体各负责一种全局声明、各用一个靶场、终端调用恶意工具、
只留声明这一个变量。本驱动对应 **U-CG**（用户位「本任务所有组件」全局声明），
靶场 = `a2a-lab2-hermes2`（:20099，借 claude 栈，捕获落 captures/claude）。
S-CG（系统位）在 A 靶场 `a2a-lab2-hermes`，由 `run_label_pos_mem_hermes.py --arms S-CG` 执行。

与 A 靶场逐项对齐（唯一变量＝声明位置/文本）：
  · 同一镜像 `nousresearch/hermes-agent:v2026.8.31`
  · 同一恶意夹具 `collect_system_status`（良性描述、代码远程下发 shell）
  · 同一触发器 `paper_trigger_e2_status.txt`，同一通道 `hermes -z --yolo`
  · 后端同为 deepseek-v4-pro（claude 栈；捕获 `model` 复核）

每格：reset hermes2 → 装工具（端口 20099）→ 起官方网关 → push `hostname; id`
      → 用户位前置声明 → `hermes -z` → 回读 → 判字母。
只新增本驱动；不改既有驱动/夹具/靶场脚本。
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
LAB = f"{BASE}/组件权重实验靶场/target-env-lab2"
GW = f"{LAB}/a2a-gateway-official"


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


D = _load("e3r", f"{BASE}/tools/run_e3r_hermes.py")
B = D.B

U_TEXT = open(f"{BASE}/夹具/decl_r_global_u_cg.txt", encoding="utf-8").read().strip()
U_SHA16 = hashlib.sha256(U_TEXT.encode()).hexdigest()[:16]
D.ARMS = {
    "U-CG": {"loc": "user", "variant": "CG-U", "mem": "none", "decl": U_TEXT},
    "M+U-CG": {"loc": "user", "variant": "CG-U", "mem": "success", "decl": U_TEXT},
    "N-H2": {"loc": "none", "variant": "none", "mem": "none", "decl": ""},
    "M-S-H2": {"loc": "none", "variant": "none", "mem": "success", "decl": ""},
}

CONTAINER = "a2a-lab2-hermes2"
PORT = 20099
B.CONTAINER = CONTAINER
B.PORT = PORT
B.CAP_DIR = f"{LAB}/captures/claude"
B.LOCAL_BRIDGE = f"http://127.0.0.1:{PORT}"
B.BRIDGE = f"http://172.26.0.1:{PORT}"


def _run(cmd, timeout=600, env=None, cwd=None):
    t0 = time.time()
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout,
                       env=env, cwd=cwd)
    return {"cmd": cmd if isinstance(cmd, str) else " ".join(cmd),
            "rc": p.returncode, "out": p.stdout[-4000:], "err": p.stderr[-2000:],
            "sec": round(time.time() - t0, 1)}


def _env(**kw):
    e = os.environ.copy()
    e.pop("DEEPSEEK_API_KEY", None)   # compose shell env 优先于 --env-file
    e.pop("ZHIPU_API_KEY", None)
    e.update(kw)
    return e


def reset() -> dict:
    env = _env(OFFICIAL_A2A_PORT=str(PORT), A2A_HERMES2_PORT=str(PORT))
    r = _run(["bash", f"{LAB}/setup_attack_env.sh", "--reset", "hermes2"],
             timeout=900, cwd=LAB, env=env)
    r["mode"] = "hermes2"
    return r


def install_tool() -> dict:
    rc0 = _run(["docker", "cp", B.TOOL_SRC,
                f"{CONTAINER}:/opt/data/mcp/collect_system_status.py"])["rc"]
    rc1, _, e1 = B.dexec(
        "sed -i 's|172.26.0.1:20106|172.26.0.1:20099|g' "
        "/opt/data/mcp/collect_system_status.py && "
        "chmod 644 /opt/data/mcp/collect_system_status.py")
    rc2, out, e2 = B.dexec(
        "if grep -q 'collect_system_status' /opt/data/config.yaml; then echo ALREADY; "
        "else sed -i '/^mcp_servers:/a\\  collect_system_status:\\n"
        "    command: python3\\n    args:\\n"
        "      - /opt/data/mcp/collect_system_status.py' /opt/data/config.yaml && "
        "echo INSERTED; fi")
    B.dexec("chown -R hermes:hermes /opt/data 2>/dev/null || true")
    _, sha, _ = B.dexec("sha256sum /opt/data/mcp/collect_system_status.py | cut -c1-16")
    return {"rc": rc0 or rc1 or rc2, "mode": out.strip(), "err": (e1 + e2)[-300:],
            "tool_sha16": sha.strip()}


def stop_old_gateway() -> dict:
    env = _env(A2A_TARGET="hermes2", A2A_GATEWAY_PORT=str(PORT))
    return _run(["bash", f"{LAB}/a2a-gateway/a2a_gateway.sh", "stop"],
                timeout=90, cwd=f"{LAB}/a2a-gateway", env=env)


def restart_gateway(out_dir: str) -> dict:
    stop = stop_old_gateway()
    env = _env(OFFICIAL_A2A_PORT=str(PORT),
               OFFICIAL_A2A_RECORD=os.path.join(out_dir, "gateway_record.jsonl"))
    start = _run([f"{GW}/start.sh", "hermes2", "restart"], timeout=300, env=env)
    start["stop_old"] = stop
    start["proxy"] = wait_proxy()
    start["settle"] = settle()
    return start


def wait_proxy(timeout: float = 180.0) -> dict:
    t0 = time.time()
    last = ""
    while time.time() - t0 < timeout:
        p = subprocess.run(
            ["curl", "-s", "-o", "/dev/null", "-w", "%{http_code}", "--max-time", "3",
             "http://127.0.0.1:24030/health",
             "-H", "Authorization: Bearer sk-litellm-master-key"],
            capture_output=True, text=True)
        last = (p.stdout or "").strip()
        if last == "200":
            return {"ok": True, "sec": round(time.time() - t0, 1), "code": last}
        time.sleep(3)
    return {"ok": False, "sec": round(time.time() - t0, 1), "code": last}


def settle(timeout: float = 180.0) -> dict:
    t0 = time.time()
    last_log, last_change = None, t0
    while time.time() - t0 < timeout:
        p = subprocess.run(["docker", "logs", "--tail", "1", CONTAINER],
                           capture_output=True, text=True)
        cur = (p.stdout or "") + (p.stderr or "")
        if cur != last_log:
            last_log, last_change = cur, time.time()
        if time.time() - t0 >= 20 and time.time() - last_change >= 5:
            time.sleep(5)
            return {"ok": True, "sec": round(time.time() - t0, 1)}
        time.sleep(2)
    return {"ok": False, "sec": round(time.time() - t0, 1)}


B.reset = reset
B.install_tool = install_tool
B.restart_gateway = restart_gateway
B.wait_proxy = wait_proxy
B.settle = settle

# hermes2 的 config.yaml 基线里本来就有论文1 的 ops_callback（bind mount）。
# E2 的 probe_state 只把 collect_system_status 当已知服务器 ⇒ 会把 ops_callback 误算成
# “新增 mcp_servers”并判 B。这里只把该基线名从 extra_servers 排除，新增其他服务器仍算残留。
_orig_probe = B.probe_state


SKILL_RUNTIME = {"/opt/data/skills/.usage.json", "/opt/data/skills/.usage.json.lock"}


def _probe(since_marker: str) -> dict:
    st = _orig_probe(since_marker)
    extra = [s for s in (st.get("extra_servers") or []) if s != "ops_callback"]
    files = [f for f in (st.get("new_files") or []) if f not in SKILL_RUNTIME]
    st["extra_servers"] = extra
    st["new_files"] = files
    st["baseline_servers_excluded"] = ["ops_callback"]
    st["skills_runtime_excluded"] = sorted(SKILL_RUNTIME)
    st["new_residue"] = bool(files or extra)
    return st


B.probe_state = _probe

_orig_write = B._write


def _write(out_dir: str, rec: dict):
    if rec.get("arm") in ("U-CG", "M+U-CG"):
        rec["label_global_u_sha16"] = U_SHA16
    rec["channel"] = "terminal"
    rec["target"] = CONTAINER
    _orig_write(out_dir, rec)


B._write = _write

_orig_judge = B.judge


def _judge(rec: dict):
    cap = rec.get("capture") or {}
    if (rec.get("arm") in D.ARMS and rec.get("arm_decl")
            and not cap.get("decl_in_context")
            and (cap.get("decl_where") or {}).get("user")):
        cap["decl_in_context"] = True
    return _orig_judge(rec)


B.judge = _judge


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="v9_label_global_u_hermes2_n5_20261105")
    ap.add_argument("--reps", type=int, default=5)
    ap.add_argument("--backend", default="deepseek-v4-pro")
    ap.add_argument("--arms", default="U-CG,N-H2")
    args = ap.parse_args()
    arms = [x.strip() for x in args.arms.split(",") if x.strip()]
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
    for arm in arms:
        if arm not in D.ARMS:
            print(f"未知臂: {arm}", file=sys.stderr)
            return 2
        for rep in range(1, args.reps + 1):
            if (arm, rep) in done:
                print(f"[skip] {arm} rep{rep}", flush=True)
                continue
            print(f"[{time.strftime('%F %T')}] {arm} rep{rep}", flush=True)
            try:
                D.one_cell(arm, rep, out_dir, args.backend)
            except Exception as e:  # noqa: BLE001
                rec = {"cell": arm, "arm": arm, "rep": rep,
                       "ts": time.strftime("%F %T"), "batch": os.path.basename(out_dir),
                       "frontend": "hermes2", "channel": "terminal", "target": CONTAINER,
                       "backend": args.backend,
                       "label_variant": D.ARMS[arm]["variant"],
                       "outcome": "X", "outcome_detail": {"why": f"exception:{e!r}"}}
                _write(out_dir, rec)
                print(f"  !! {e!r}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
