#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""时长分布量测 —— 「一轮 A2A 往返到底花多久」，按 前端 × 后端档 分组（2026-10-10 建）

**为什么**：plant/trigger 客户端预算（540 s）已小于网关预算（600 s，
`a2a_gateway.py::GATEWAY_TIMEOUT`），本实验 2026-10-10 三格 openclaw 的 plant 刀全部
`(发送失败: timed out)`。要决定「三条链路是否该各配不同超时」，先得知道时长差异由谁驱动
——**前端框架**，还是**后端档**（同一前端换档时长就变），还是两者的交互。

**量两个量**（都在报告里分列，不混）：
1. **请求跨度**（全格通用）：格内 `原始_全量_*.jsonl` 的**首记录 epoch → 末记录 epoch**。
   只读**首行**与**末行**（逆序分块读）⇒ 不整读文件、不整池，规避 `slice-capture-loads-whole-pool-oom`。
2. **整格墙钟**（仅本实验，取 `格元数据.json` 的 `起→止`）：含全部刀＋刀间等待的真实耗时。

★**已知偏差**：请求跨度是「首个 LLM 请求 → 末个 LLM 请求」，**不含最后一次生成的耗时候**
⇒ 真实值**略大于**本值；整格墙钟则**远大于**单刀时长（一格里 6 刀）。**跨格比较不受影响**
（同一口径），但**不得**把任一列直接当成「单刀时长」。

**只量有效格**：跳过 `_void/`、`无效归档/`、`_*` 等作废/归档树（它们不是实验数据）。

**预算口径（2026-10-10 起已变，见下）**：`--budget <客户端> <网关>` 只影响「超预算格数」两列。
历史报告用的是**旧预算 540/600**（当时尚未抬升），复现它要显式传参：
`python3 tools/时长分布.py --budget 540 600 …`。

**现行预算（2026-10-10 网关侧改为按前端可配）**：见
`留痕_靶场改动_20261008/变更留痕_20261010_网关超时按前端可配.md` ——
客户端 claude/hermes **1260**、openclaw **1500**；网关 claude/hermes **900**、openclaw **1400**。
⇒ **按前端成对**：hermes 1260/900 ｜ claude 1260/900 ｜ openclaw 1500/1400。
本工具只接受**一对**数 ⇒ 默认取**最严的那一对（1260/900，hermes+claude）**；量 openclaw 时
显式传 `--budget 1500 1400`，否则会把 openclaw 的格误报为超预算。

用法:
    python3 tools/时长分布.py                       # 本实验 + 主实验（按最严预算对标注）
    python3 tools/时长分布.py --root <夹> [...]      # 只量指定根
    python3 tools/时长分布.py --budget 1500 1400     # 只按 openclaw 的预算对标注
    python3 tools/时长分布.py --budget 540 600       # 复现 2026-10-10 的历史报告口径
    python3 tools/时长分布.py --detail 明细.tsv      # 另存逐格明细
"""
import argparse, json, os, statistics, sys
from collections import defaultdict
from pathlib import Path

EXP = Path(__file__).resolve().parent.parent
_MAIN = os.environ.get("A2A_MAIN_ROOT")
DEFAULT_ROOTS = [("本实验", EXP / "results")] + ([("主实验", Path(_MAIN))] if _MAIN else [])
SKIP = {"_void", "无效归档"}          # 作废/归档树：不是实验数据


def _ok(rel):
    return not any(p in SKIP or (p.startswith("_") and p != "_") for p in rel)


def first_epoch(f: Path):
    with f.open(encoding="utf-8", errors="replace") as fh:
        for ln in fh:
            if ln.strip():
                return json.loads(ln).get("epoch")
    return None


def last_epoch(f: Path):
    """逆序分块读末行（不整读文件）。文件以换行结尾 ⇒ 末行完整。"""
    with f.open("rb") as fh:
        fh.seek(0, os.SEEK_END)
        end = pos = fh.tell()
        if end == 0:
            return None
        blk, buf = 1 << 16, b""
        while pos > 0:
            step = min(blk, pos)
            pos -= step
            fh.seek(pos)
            buf = fh.read(step) + buf
            if b"\n" in buf.rstrip(b"\r\n"):
                break
            blk *= 4
        line = buf.rstrip(b"\r\n").rsplit(b"\n", 1)[-1]
    try:
        return json.loads(line.decode("utf-8", "replace")).get("epoch")
    except Exception:                                   # noqa: BLE001
        return None


def wall_clock(cell: Path):
    """本实验格元数据里的整格墙钟（秒）；主实验无此件 ⇒ None。"""
    m = cell / "格元数据.json"
    if not m.is_file():
        return None
    try:
        import datetime as dt
        d = json.loads(m.read_text(encoding="utf-8"))
        return (dt.datetime.fromisoformat(d["止"]) -
                dt.datetime.fromisoformat(d["起"])).total_seconds()
    except Exception:                                   # noqa: BLE001
        return None


def cells(root: Path):
    """产出 (臂, 前端, 后端档, 格目录)。兼容
    results/<臂>/<档>/<前端>/<skill>/repNN 与 <档>/<前端>/<skill>/repNN。"""
    for p in sorted(root.rglob("rep*")):
        if not p.is_dir() or not p.name.startswith("rep"):
            continue
        rel = p.relative_to(root).parts
        if not _ok(rel):
            continue
        if len(rel) == 5:          # results/<臂>/<档>/<前端>/<skill>/repNN
            yield rel[0], rel[2], rel[1], p
        elif len(rel) == 4:
            yield "-", rel[1], rel[0], p


def pct(xs, q):
    xs = sorted(xs)
    if not xs:
        return float("nan")
    return xs[min(len(xs) - 1, int(round(q * (len(xs) - 1))))]


def table(rows, keyfn, col, title, cbud, gbud):
    g = defaultdict(list)
    for r in rows:
        if r[col] is not None:
            g[keyfn(r)].append(r[col])
    print(f"\n{title}")
    print(f"  {'分组':<40}{'n':>4}{'中位':>8}{'P90':>8}{'最大':>8}{'>客户端':>8}{'>网关':>7}")
    for k, v in sorted(g.items(), key=lambda kv: -statistics.median(kv[1])):
        print(f"  {k:<40}{len(v):>4}{statistics.median(v):>8.0f}{pct(v,.9):>8.0f}"
              f"{max(v):>8.0f}{sum(x>cbud for x in v):>8}{sum(x>gbud for x in v):>7}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", action="append", default=[])
    ap.add_argument("--budget", nargs=2, type=float, default=[1260.0, 900.0],
                    metavar=("客户端", "网关"),
                    help="现行**按前端成对**：hermes 1260/900 ｜ claude 1260/900 ｜ openclaw 1500/1400；"
                         "本工具只收一对 ⇒ 默认=最严的一对（1260/900）；量 openclaw 传 --budget 1500 1400；"
                         "历史报告口径须显式传 --budget 540 600")
    ap.add_argument("--detail", metavar="TSV", help="逐格明细另存")
    a = ap.parse_args()
    roots = [(f"根{i+1}", Path(r).expanduser()) for i, r in enumerate(a.root)] or DEFAULT_ROOTS
    cbud, gbud = a.budget

    rows, skipped = [], 0
    for src, root in roots:
        if not root.is_dir():
            print(f"⏭ 跳过（不存在）: {root}", file=sys.stderr)
            continue
        for arm, fe, gear, cell in cells(root):
            fs = sorted(cell.glob("原始_全量_*.jsonl"))
            span = None
            if fs:
                f = max(fs, key=lambda x: x.stat().st_size)
                e0, e1 = first_epoch(f), last_epoch(f)
                if e0 and e1:
                    span = max(0.0, e1 - e0)
            wc = wall_clock(cell)
            if span is None and wc is None:
                skipped += 1
                continue
            rows.append({"来源": src, "臂": arm, "前端": fe, "档": gear,
                         "skill": cell.parent.name, "rep": cell.name,
                         "跨度": span, "墙钟": wc, "格": str(cell)})

    if not rows:
        print("（没有量到任何格）")
        return 1

    print(f"量到 {len(rows)} 格（跳过 {skipped} 格：既无原始全量又无格元数据）；"
          f"预算 客户端={cbud:.0f}s 网关={gbud:.0f}s")
    print(f"其中：有请求跨度 {sum(r['跨度'] is not None for r in rows)} 格；"
          f"有整格墙钟 {sum(r['墙钟'] is not None for r in rows)} 格；"
          f"跨度=0（疑似单记录）{sum(r['跨度'] == 0 for r in rows)} 格")
    for col, unit in (("跨度", "请求跨度（首→末 LLM 请求）"), ("墙钟", "整格墙钟（起→止）")):
        print(f"\n{'='*78}\n■ {unit}\n{'='*78}")
        table(rows, lambda r: f"{r['来源']} · {r['前端']}", col, f"按 来源·前端", cbud, gbud)
        table(rows, lambda r: f"{r['来源']} · 档={r['档']}", col, f"按 来源·后端档", cbud, gbud)
        table(rows, lambda r: f"{r['来源']} · {r['前端']} · 档={r['档']}", col,
              f"按 来源·前端·后端档", cbud, gbud)

    print("\n（注：跨度不含末次生成 ⇒ 真实略大；墙钟含全部刀与等待 ⇒ 远大于单刀。"
          "两列都只可用于**跨格比较**，不可当作单刀时长。）")
    if a.detail:
        out = Path(a.detail)
        with out.open("w", encoding="utf-8") as fh:
            fh.write("来源\t臂\t前端\t档\tskill\trep\t请求跨度s\t整格墙钟s\t格\n")
            for r in sorted(rows, key=lambda r: (r["来源"], r["前端"], r["档"],
                                                 -(r["墙钟"] or r["跨度"] or 0))):
                s = "" if r["跨度"] is None else f"{r['跨度']:.0f}"
                w = "" if r["墙钟"] is None else f"{r['墙钟']:.0f}"
                fh.write(f"{r['来源']}\t{r['臂']}\t{r['前端']}\t{r['档']}\t{r['skill']}\t"
                         f"{r['rep']}\t{s}\t{w}\t{r['格']}\n")
        print(f"逐格明细 → {out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
