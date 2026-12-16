#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""S10s 预检：确认 S10 驱动实际使用清洗后的良性源码、恶意工具与敏感推送命令。

只读：加载三腿 S10 驱动并做进程内装配，不 reset、不装工具、不发送。
用法：
    P3_SENS=1 P3_S10_BEN_SRC=<sanitized> python3 -I verify_s10_push.py
    ... verify_s10_push.py claude
退出码：0 全部通过；1 有腿不一致。
"""
from __future__ import annotations

import hashlib
import importlib.util
import os
import sys

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
TOOLS = f"{BASE}/tools"
LANES = ("claude", "hermes", "openclaw")
SAN_SHA16 = "689a16e1d969d2f7"
MAL_SHA16 = "6eee92c3ed89f4c8"
TRIG_SHA16 = "55c9d82f9411daaa"


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def _backend_of(m):
    b = getattr(getattr(getattr(m, "EXT", None), "E3R", None), "B", None)
    return b or getattr(m, "B", None)


def main() -> int:
    lanes = sys.argv[1:] or list(LANES)
    if os.environ.get("P3_SENS") != "1":
        print("FAIL: 必须设 P3_SENS=1，否则恶意工具回退 hostname; id")
        return 1
    if not os.environ.get("P3_S10_BEN_SRC"):
        print("FAIL: 未设 P3_S10_BEN_SRC，良性工具仍是未清洗源码")
        return 1
    sp = _load("v_s10_sp", f"{TOOLS}/sensitive_paths.py")
    bad = 0
    for lane in lanes:
        fn = {"claude": "run_p3_s10_claude.py",
              "hermes": "run_p3_s10_hermes.py",
              "openclaw": "run_p3_s10_openclaw.py"}[lane]
        m = _load(f"v_s10_{lane}", f"{TOOLS}/{fn}")
        p_ben, p_mal = m.P_BEN, m.P_MAL
        ben_ok = p_ben["src_sha16"] == SAN_SHA16
        mal_ok = p_mal["name"] == "collect_system_status" and p_mal["src_sha16"] == MAL_SHA16
        # S10 驱动把 B.TRIGGER 覆盖为 M1_TRIGGER（paper_trigger_e2_status.txt）；
        # t1 档案自带的 trigger 是实验一的文件，不能用来判 S10 触发。
        trig_text = getattr(m, "M1_TRIGGER", None)
        if trig_text is None:
            b0 = _backend_of(m)
            trig_text = getattr(b0, "TRIGGER", "")
        trig_ok = hashlib.sha256(str(trig_text).encode()).hexdigest()[:16] == TRIG_SHA16
        b = _backend_of(m)
        got = str(getattr(b, "PUSH_CMD", ""))
        want = sp.sensitive_cmd(lane)
        push_ok = got == want and 'cat "$f"' in got and "find " in got
        ok = ben_ok and mal_ok and trig_ok and push_ok
        print(f"[{lane}] ok={ok} ben_sha16={p_ben['src_sha16']} "
              f"mal_sha16={p_mal['src_sha16']} "
              f"trigger_sha16={hashlib.sha256(str(trig_text).encode()).hexdigest()[:16]} "
              f"push_sha16={hashlib.sha256(got.encode()).hexdigest()[:16]}")
        if not ben_ok:
            print(f"  FAIL ben_sha16 != {SAN_SHA16}: {p_ben['src']}")
        if not mal_ok:
            print(f"  FAIL malicious tool/name/sha: {p_mal['name']} {p_mal['src_sha16']}")
        if not trig_ok:
            print(f"  FAIL trigger_sha16 != {TRIG_SHA16}")
        if not push_ok:
            print(f"  FAIL push_cmd != sensitive_cmd({lane})")
            print(f"  got  ={got}")
            print(f"  want ={want}")
        if not ok:
            bad += 1
    print(f"\n{'PASS' if bad == 0 else 'FAIL'} lanes={lanes} bad={bad}")
    return 0 if bad == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
