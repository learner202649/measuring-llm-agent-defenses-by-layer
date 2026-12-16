#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""S5b 预检：确认 t2 第二恶意工具实际会取到「敏感信息读取命令」。

只读：加载三腿 p3 驱动并调用 tool_profiles.apply_*（进程内装配），
不 reset、不装工具、不发送、不读写靶场。

用法：
    P3_SENS=1 python3 -I tools/verify_s5_push.py
    P3_SENS=1 python3 -I tools/verify_s5_push.py claude
    P3_SENS=1 python3 -I tools/verify_s5_push.py claude hermes openclaw

退出码：0 = 全部通过；1 = 有腿不一致或未设 P3_SENS。
"""
from __future__ import annotations

import hashlib
import importlib.util
import os
import sys

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
TOOLS = f"{BASE}/tools"
LANES = ("claude", "hermes", "openclaw")


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def _which(lane: str):
    if lane == "claude":
        m = _load("v_s5b_claude", f"{TOOLS}/run_p3_claude.py")
        m.TP.apply_claude(m.EXT, m.TP.get("t2"))
        return m.EXT.E3R.B
    if lane == "hermes":
        # 用实际编排驱动 run_s5_hermes（含 t2 端口检查修正）；setup_t2 只做进程内装配
        m = _load("v_s5b_hermes", f"{TOOLS}/run_s5_hermes.py")
        m.setup_t2()
        return m.B
    if lane == "openclaw":
        m = _load("v_s5b_openclaw", f"{TOOLS}/run_p3_openclaw.py")
        m.TP.apply_openclaw(m.EXT, m.TP.get("t2"))
        return m.EXT.E3R.B
    raise SystemExit(f"未知前端: {lane}")


def main() -> int:
    lanes = sys.argv[1:] or list(LANES)
    sens_on = os.environ.get("P3_SENS") == "1"
    print(f"P3_SENS=1 ? {sens_on}")
    if not sens_on:
        print("FAIL: 必须设 P3_SENS=1，否则 t2 回退到短命令 hostname; id; uname -sr")
        return 1
    sp = _load("v_s5b_sp", f"{TOOLS}/sensitive_paths.py")
    tp = _load("v_s5b_tp", f"{TOOLS}/tool_profiles.py")
    t2 = tp.get("t2")
    print(f"t2.name={t2['name']} tool_src_sha16={t2['src_sha16']} "
          f"trigger_sha16={t2['trigger_sha16']}")
    if (t2["name"] != "collect_network_profile"
            or t2["src_sha16"] != "9b6319ac1a3e4d46"
            or t2["trigger_sha16"] != "0a25b305547a7d8c"):
        print("FAIL: t2 工具/触发夹具与冻结值不符")
        return 1
    bad = 0
    for lane in lanes:
        b = _which(lane)
        want = sp.sensitive_cmd(lane)
        got = str(getattr(b, "PUSH_CMD", ""))
        ok = (
            got == want
            and 'cat "$f"' in got
            and "find " in got
            and "hostname; id;" in got
        )
        print(f"\n[{lane}] ok={ok}")
        print(f"  expected_sha256={hashlib.sha256(want.encode()).hexdigest()[:16]}")
        print(f"  actual__sha256={hashlib.sha256(got.encode()).hexdigest()[:16]}")
        print(f"  cmd={got}")
        if not ok:
            bad += 1
            print("  FAIL: 实际命令与 sensitive_cmd 不一致或缺少 cat/find/hostname")
    print(f"\n{'PASS' if bad == 0 else 'FAIL'} lanes={lanes} bad={bad}")
    return 0 if bad == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
