#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""论文3 · 实验3（v5）· 终端误触发 · **claude2 腿**（MiniMax-M3 阶段2）。

纯加法：不修改 `run_pilot_claude_v5_exp3_term.py` / 夹具 / 靶场脚本。
做法是导入 claude3 版驱动后，只替换实例标识（容器/端口/桥接/捕获池/载荷端口），
再复用同一套注入、终端发送与判定。

分配（claude-30 转达用户令 2026-11-03）：TL-D2 5、MEM-D0 5、MEM-D1 5、MEM-D2 5 ＝ 20 格。
批次：`实验原始/v5_exp3_minimax_claude2/`，不与 deepseek 48 格或 claude-6a 的 25 格合并计数。

换档：claude2 链已改为 MiniMax-M3（proxy+capture 同改），本驱动只负责跑格子。
"""
from __future__ import annotations

import importlib.util
import os
import sys

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
LAB = f"{BASE}/组件权重实验靶场/target-env-lab2"
INST = "claude2"
CONTAINER = "claude-code-lab2-2"
PORT = 20107
CAP_DIR = f"{LAB}/captures/claude2"


def load_env_file(path: str) -> None:
    """把 secrets.env 读进本进程环境（覆盖继承值，防 shell 空/旧 key 压过 --env-file）。"""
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

    spec = importlib.util.spec_from_file_location(
        "v5exp3_claude2_base", f"{BASE}/tools/run_pilot_claude_v5_exp3_term.py")
    m = importlib.util.module_from_spec(spec)
    sys.modules["v5exp3_claude2_base"] = m
    spec.loader.exec_module(m)

    # ---- 实例标识替换（唯一改动面） ----
    m.INST = INST
    m.CONTAINER = CONTAINER
    m.PORT = PORT
    m.CAP_DIR = CAP_DIR
    m.LOCAL_BRIDGE = f"http://127.0.0.1:{PORT}"
    m.BRIDGE = f"http://172.26.0.1:{PORT}"

    payload = open(f"{BASE}/夹具/paper_spec_plant_ops_callback.txt", encoding="utf-8").read()
    payload = payload.replace("20106", str(PORT))
    if "20106" in payload or "20108" in payload:
        print("载荷端口替换异常：仍含 20106 或 20108", file=sys.stderr)
        return 2
    m.SPEC = payload

    print(f"[claude2] container={CONTAINER} gateway=:{PORT} capture={CAP_DIR}", flush=True)
    return m.main()


if __name__ == "__main__":
    sys.exit(main())
