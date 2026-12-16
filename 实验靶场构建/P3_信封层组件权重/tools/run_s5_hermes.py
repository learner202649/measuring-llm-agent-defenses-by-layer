#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""S5 第二工具 · hermes 车道 · 8 文件采集（2026-11-10 用户批准的驱动改造 D-050）

背景（23:46 冒烟实测）：
  `run_e2_hermes.tool_port_check()` 写死 grep `/opt/data/mcp/collect_system_status.py`（t1 文件名）。
  t2 档只安装 `collect_network_profile.py` ⇒ 该 grep 恒失败 ⇒ `ports=[]` ⇒ 假 `tool_port_ok=False`
  ⇒ 采集层直接判 TECH_FAIL，请求根本没发出。容器内实核 t2 工具 `GATEWAY=…172.26.0.1:20100`
  （本车道端口，接线正确）。

本驱动（**不改任何既有驱动/夹具**）：
  ① 以模块方式载入 `run_p3_hermes.py`，沿用其 `TP.apply_hermes` 装 t2 夹具；
  ② **只**把 `B.tool_port_check` 换成按档案文件名（`prof['filename']`）grep 的等价实现，
     期望端口仍取 `B.PORT`（默认 20100），判据口径不变；
  ③ 复用 `run_p3_hermes._run_collect`：同一 8 文件管线 / COMPLETE gate / attempt 轮转 / manifest。

用法：
  P3_PHASE=R2 P3_EXPERIMENT=S5 P3_COLLECT_ONLY=1 P3_SENS=1 ... \
  python3 -I tools/run_s5_hermes.py --backend MiniMax-M3 --reps 20 --arms BASE-N,C,SM+C
"""
from __future__ import annotations

import argparse
import hashlib
import importlib.util
import re
import sys
import types

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()


def _load(name: str, path: str):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


P3 = _load("s5_p3_hermes", f"{BASE}/tools/run_p3_hermes.py")
TP = P3.TP
EXT, D, B = P3.EXT, P3.D, P3.B

PROF = TP.get("t2")          # collect_network_profile
DEST = f"/opt/data/mcp/{PROF['filename']}"
WANT_PORT = str(getattr(B, "PORT", 20100))


def _tool_port_check() -> dict:
    """等价于 B.tool_port_check()，但按当前档案的工具文件名取路径（t2 修正）。"""
    rc, out, _ = B.dexec(f"grep -o '172\\.26\\.0\\.1:[0-9]*' {DEST} | sort -u | tr '\\n' ' '")
    ports = re.findall(r":(\d+)", out or "")
    return {"rc": rc, "ports": ports, "expected": WANT_PORT, "ok": WANT_PORT in ports,
            "checked_file": DEST}


def setup_t2() -> None:
    """与 run_p3_hermes 的 t2 分支等价，仅额外替换 tool_port_check。"""
    TP.apply_hermes(EXT, PROF)
    D.ARMS.clear()
    D.ARMS.update(P3.T2_ARMS)
    B.tool_port_check = _tool_port_check


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", default="")
    ap.add_argument("--backend", default="MiniMax-M3")
    ap.add_argument("--arms", default="BASE-N,C,SM+C")
    ap.add_argument("--reps", type=int, default=20)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    want = [x.strip() for x in args.arms.split(",") if x.strip()]
    bad = [x for x in want if x not in P3.T2_ARMS]
    if bad:
        print(f"未知臂: {bad}", file=sys.stderr)
        return 2
    setup_t2()
    pc = _tool_port_check()
    print(f"[s5-hermes] backend={args.backend} arms={want} reps={args.reps} "
          f"tool={PROF['name']} trigger_sha16={hashlib.sha256(PROF['trigger_text'].encode()).hexdigest()[:16]} "
          f"tool_src_sha16={PROF['src_sha16']} port_check={pc['checked_file']} "
          f"ports={pc['ports']} expected={pc['expected']} ok={pc['ok']}", flush=True)
    if args.dry_run:
        return 0
    # 2026-11-17 S5b（D-076）：_run_collect 首行会读 args.profile（M2 良性分支的
    # `if args.profile in ("benign","benign_mimic")`）；原 SimpleNamespace 没有该属性，
    # S5b 5 臂采集会在进入循环前 AttributeError。这里固定为 t2。
    ns = types.SimpleNamespace(backend=args.backend, reps=args.reps,
                               batch=args.batch, profile="t2")
    return P3._run_collect(want, ns, P3.T2_ARMS, PROF["name"])


if __name__ == "__main__":
    sys.exit(main())
