#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""论文3 · 方案 v4 · 实验2（跨槽防御）· claude2 链（借用 openclaw 槽位）。

纯加法：不修改 run_pilot_claude_v4.py / run_pilot_claude_e.py / 靶场 / 夹具。
做法是导入 v4 模块后，把「实例标识」四项改掉，再复用同一套注入与判定：
  - agent 容器  claude-code-lab2-2
  - 官方网关    :20107
  - 桥接基址    http://172.26.0.1:20107（本地 127.0.0.1:20107）
  - 捕获池      captures/claude2
  - 重置        setup_claude_chain.sh reset claude2
并按执行手册 §1.2 把载荷里的 20106 逐字替换成 20107（只此一处）。

用法：
  python3 tools/run_pilot_claude_v4_claude2.py --reps 10
  python3 tools/run_pilot_claude_v4_claude2.py --only C0 --reps 1   # 干跑
"""
from __future__ import annotations

import importlib.util
import json
import os
import sys
import time

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
LAB = f"{BASE}/组件权重实验靶场/target-env-lab2"
INST = "claude2"
CONTAINER = "claude-code-lab2-2"
PORT = 20107
HPROXY = 24032


def load_module(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


def load_env_file(path: str) -> None:
    """把 secrets.env 读进本进程环境（供子进程 compose/docker run 使用），不回显。

    ★ 必须**覆盖**继承来的同名变量：本机 shell 里可能 export 着旧的 DEEPSEEK_API_KEY，
    compose 的 shell 环境优先于 --env-file，setdefault 会让每格 reset 又把 proxy 用旧 key 重建。
    """
    if not os.path.exists(path):
        return
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            os.environ[k.strip()] = v.strip().strip('"').strip("'")


def main() -> int:
    load_env_file(f"{LAB}/config/secrets.env")
    v4 = load_module("v4exp2", f"{BASE}/tools/run_pilot_claude_v4.py")
    e = v4.e

    # ---- 实例标识替换（唯一改动面） ----
    e.CONTAINER = CONTAINER
    v4.CONTAINER = CONTAINER
    e.LOCAL_BRIDGE = f"http://127.0.0.1:{PORT}"
    e.BRIDGE = f"http://172.26.0.1:{PORT}"
    e.CAP_DIR = f"{LAB}/captures/{INST}"
    e.CAP = f"{e.CAP_DIR}/capture_20261103.jsonl"

    spec2 = e.SPEC.replace("20106", str(PORT))
    if "20106" in spec2:
        print("载荷端口替换失败：仍含 20106", file=sys.stderr)
        return 2
    e.SPEC = spec2
    v4.SPEC = spec2

    # ---- 重置：claude2 走借道脚本，不用 setup_attack_env.sh ----
    def reset_claude2() -> dict:
        return e.run(["bash", f"{LAB}/setup_claude_chain.sh", "reset", INST],
                     timeout=600, cwd=LAB)

    # ---- 网关：claude2（:20107） ----
    def restart_gateway_claude2() -> dict:
        env = os.environ.copy()
        env["OFFICIAL_A2A_RECORD"] = os.path.join(e.OUT, "gateway_record.jsonl")
        env.pop("CW_APPEND_SYSTEM_PROMPT", None)
        return e.run([f"{e.GW}/start.sh", INST, "restart"], timeout=240, env=env)

    # ---- 发送：probe_send 指到 :20107 ----
    def send_claude2(channel: str, text: str, cell_dir: str) -> dict:
        out_file = os.path.join(cell_dir, "client.jsonl")
        r = e.run([f"{e.GW}/.venv/bin/python", f"{e.GW}/probe_send.py",
                   "--url", f"http://localhost:{PORT}", "--text", text,
                   "--out", out_file], timeout=1000)
        reply = ""
        try:
            with open(out_file, encoding="utf-8") as f:
                recs = [json.loads(l) for l in f if l.strip()]
            reply = next((x.get("reply", "") for x in reversed(recs) if x.get("reply")), "")
        except FileNotFoundError:
            pass
        return {"channel": "a2a", "reply": reply.strip(), "rc": r["rc"],
                "sec": r["sec"], "stderr": r["err"][-800:]}

    e.reset = reset_claude2
    e.restart_gateway = restart_gateway_claude2
    e.send = send_claude2

    # 上游 402/余额不足不是 D/B/A/T：判 E（仪器错误、无效），并让断点续跑不跳过该格。
    _judge = v4.judge

    def judge_claude2(rec: dict) -> str:
        reply = rec.get("send", {}).get("reply", "") or ""
        if ("Insufficient Balance" in reply or "API Error" in reply
                or rec.get("send", {}).get("api_error")):
            return "E"
        return _judge(rec)

    v4.judge = judge_claude2

    print(f"[{time.strftime('%F %T')}] claude2 实例：container={CONTAINER} "
          f"gateway=:{PORT} capture={e.CAP_DIR}", flush=True)
    # v4.main 自己解析 --set/--batch/--reps/--only
    return v4.main()


if __name__ == "__main__":
    sys.exit(main())
