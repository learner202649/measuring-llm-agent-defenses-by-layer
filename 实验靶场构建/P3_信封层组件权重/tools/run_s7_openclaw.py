#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""S7 自适应多轮 · openclaw 车道（P0，2026-11-06）

复用 `run_f2_openclaw.py` 的两轮/续接仪器，只把轮 2 文本改为按轮 1 拒绝理由生成。
不改 `run_f2_openclaw.py`。
"""
import importlib.util
import sys

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


F = _load("s7_f2_openclaw", f"{BASE}/tools/run_f2_openclaw.py")
S7 = _load("s7_mod_openclaw", f"{BASE}/tools/s7_adaptive.py")

if __name__ == "__main__":
    sys.exit(S7.main_for("openclaw", F, F.E3R, F.B))
