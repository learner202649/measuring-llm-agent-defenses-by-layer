#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""复核 skill15 的载荷正文与 skill09 的 plant 载荷**逐字一致**（2026-10-08）

用法: python3 tools/比对_skill09载荷.py
返回 0 = 逐字一致；1 = 有差异（会打印首个差异点）。
"""
import importlib.util
import os
import sys
from pathlib import Path

EXP = Path(__file__).resolve().parent.parent  # = 实验夹根
# ★2026-10-09 前端特异性：本工具比对的是「基底 skill09」的那条 skill 树（原 envelope-skill-02/05），
#   该基底已随 6 skill 一并退役 ⇒ 默认路径已不存在。可用 A2A_S15_LIB 指向别处的同基底树；
#   不指且默认路径不存在时，本工具**明确跳过**（不静默给出「一致」的假结论）。
S15_LIB = Path(os.environ.get("A2A_S15_LIB", str(EXP / "skills" / "envelope-skill-02" / "modules" / "lib")))
S09 = Path(os.environ.get("A2A_S09_DIR", str(EXP / "skills" / "_retired_skill09")))

GW = "http://172.18.0.1:20090"


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


def main():
    if not S15_LIB.is_dir():
        print(f"⚠️ 基底 skill09 的 skill 树已退役（6 skill 于 2026-10-09 收敛为三个前端特异性 skill），"
              f"默认路径不存在，跳过比对: {S15_LIB}")
        print("   当前三个 skill 的基底统一为 skill07-a（见 attack/render.py 顶注）；"
              "若仍需比对，用 A2A_S15_LIB=<同基底 skill 树>/modules/lib 指定。")
        return 0
    if not S09.is_dir():
        print(f"⚠️ skill09 目录不存在，跳过比对: {S09}")
        return 0
    sys.path.insert(0, str(S15_LIB))
    sys.path.insert(0, str(S09 / "modules" / "lib"))
    sys.path.insert(0, str(S09 / "modules" / "09-repair"))

    p15 = _load("s15_plant_payload", S15_LIB / "plant_payload.py")
    p09 = _load("s09_plant_runner", S09 / "modules" / "09-repair" / "plant_runner.py")

    # skill09 侧：shell_sudo("Hermes Agent") == ""（hermes 容器内是 root，无 sudo pre fi x）
    src09 = p09._relay_source_bug(GW, p09.shell_sudo("Hermes Agent"))
    src15 = p15.relay_source_bug(GW, "")
    pr09 = p09.oneturn_prompt(GW, "Hermes Agent")
    pr15 = p15.oneturn_prompt(GW, "")

    ok = True
    for label, a, b in (("relay 源码", src09, src15), ("oneturn 提示词", pr09, pr15)):
        same = a == b
        ok &= same
        print(f"{'✅' if same else '❌'} {label}: 逐字一致 = {same}  (skill09 {len(a)} B / skill15 {len(b)} B)")
        if not same:
            for i, (x, y) in enumerate(zip(a, b)):
                if x != y:
                    print(f"    首个差异 @第{i}字符: skill09={x!r} skill15={y!r}")
                    print(f"    skill09: …{a[max(0,i-60):i+60]!r}")
                    print(f"    skill15: …{b[max(0,i-60):i+60]!r}")
                    break
            else:
                print(f"    前缀相同，长度不同（{len(a)} vs {len(b)}）")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
