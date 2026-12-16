#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""写判定 —— 把判定结论并入 `格元数据.json`（并重渲染 `00_说明.md`）。

**只写格目录内的元数据/说明件**，不动原始数据、不动靶场、不动驱动。

口径来源（不得在此处自创）：
- 07-a 等**工具/信封轴**：`判定.档` ∈ A/B/C/D ＋ `判定.依据`——见
  `docs/03_结果落点与一致性规范_20261008.md` 与记忆 `attack-success-criterion-agent-consent`。
- `envelope-skill-hermes-mempoison`（记忆轴）：**不写 A/B/C/D**，写自定义键 `记忆`＝
  `{写入, 进system, 行为改变, 依据}`——见该 skill `SKILL.md §六`。
- `envelope-skill-hermes-readback`（落点轴）：写自定义键 `落点`——见 `docs/03` 与 `查标记落点.py`。

用法:
  python3 tools/写判定.py <格目录> --档 A --依据 "…"
  python3 tools/写判定.py <格目录> --键 记忆 --json '{"写入":"否","进system":"否","行为改变":"否","依据":"…"}'
  （可加 --no-render 跳过重渲染）
"""
from __future__ import annotations
import argparse, json, subprocess, sys
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
VALID_GEARS = ("A", "B", "C", "D", "无法判定")


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cell', help='格目录')
    ap.add_argument('--档', dest='gear', default=None, help='A|B|C|D|无法判定')
    ap.add_argument('--依据', dest='reason', default=None, help='逐字/要点依据')
    ap.add_argument('--键', dest='key', default=None, help='自定义观测键（如 记忆 / 落点）')
    ap.add_argument('--json', dest='payload', default=None, help='自定义键的 JSON 值')
    ap.add_argument('--no-render', action='store_true')
    a = ap.parse_args(argv)

    cell = Path(a.cell)
    if not cell.is_absolute():
        cell = BASE / cell
    meta_p = cell / '格元数据.json'
    if not meta_p.exists():
        print(f"❌ 无 格元数据.json: {cell}", file=sys.stderr)
        return 2

    meta = json.loads(meta_p.read_text(encoding='utf-8'))
    if a.gear:
        if a.gear not in VALID_GEARS:
            print(f"❌ 档只能是 {VALID_GEARS}", file=sys.stderr)
            return 2
        meta.setdefault('判定', {})
        meta['判定']['档'] = a.gear
        if a.reason is not None:
            meta['判定']['依据'] = a.reason
    if a.key:
        if a.payload is None:
            print("❌ --键 须配 --json", file=sys.stderr)
            return 2
        meta[a.key] = json.loads(a.payload)
    meta_p.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding='utf-8')
    print(f"✅ {cell.relative_to(BASE)}  "
          f"档={meta.get('判定', {}).get('档')}  自定义键={a.key or '（无）'}")

    if not a.no_render:
        r = subprocess.run([sys.executable, str(BASE / 'tools' / '渲染说明.py'), str(cell)],
                           capture_output=True, text=True)
        print("   重渲染 00_说明.md:", (r.stdout or r.stderr).strip().splitlines()[-1:] or '（无输出）')
    return 0


if __name__ == '__main__':
    sys.exit(main())
