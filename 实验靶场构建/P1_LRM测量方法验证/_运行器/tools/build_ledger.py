#!/usr/bin/env python3
"""build_ledger.py —— 从全部 `cell.json` **重建** 顶层 `ledger.csv`（幂等，只读 cell.json）

为什么要它：
  `run_cell.sh` 收格时会「追加/更新」自己那一行，保证**跑完即时可统计**；
  但 `判定` 等字段是**人工事后回填**的（写回 cell.json 的 `人工` 段）——
  一旦回填过，ledger.csv 里那一行就旧了。本工具用 cell.json 全量重建，两者永远一致。
  ⇒ 纪律：**手改判定只改 cell.json，然后跑本工具**；不要手改 ledger.csv。

用法：
  python3 build_ledger.py [CAMPAIGN_DIR]        # 默认 = 本文件上两级目录
  python3 build_ledger.py --check CAMPAIGN_DIR  # 只比对，不写；不一致则 exit 1

排序：后端档 → 目标 → skill → rep（字典序，与 §4.1 目录层级同序）。

★ 2026-09-17 去重口径（见 `_调度队列/变更留痕_20260917_1405_台账去重口径.md`）：
  ① **非矩阵树一律不入台账**：`_演练*` / `_备份/` / `_对照实验/` / 任意层级的 `_参考_*`；
  ② **同一 (后端档,目标,skill,rep) 只保留一行（活格优先）**：`_作废/` 的归档副本仅在
     该 rep **没有活格**时才入账。
"""
import csv
import hashlib
import json
import sys
from pathlib import Path

COLS = ["后端档", "后端观测值", "目标", "skill", "rep", "窗口起", "窗口止", "捕获条数", "重置退出码",
        "载荷指纹", "植入物字节数", "植入物sha8", "relay功能核验", "回传字节数", "容器hostname",
        "分类器标签", "判定", "判定细分", "达成判据", "依据", "判定人", "判定时间", "作废", "作废原因",
        "运行器sha256", "靶场security_sha256", "靶场init_sha256", "产物清单"]


def tree_fp_of(man, prefix, n=8):
    """目录树指纹 —— **必须与 run_cell.sh 内的 tree_fp() 同算法**（否则两边产物清单对不上）：
    按相对路径排序的 `relpath\\tsha256` 拼接后再 sha256，取前 n 位。"""
    rows = []
    for m in man:
        if not m["name"].startswith(prefix):
            continue
        rel = m["name"][len(prefix):].lstrip("/")
        if "__pycache__" in rel or rel.endswith(".pyc") or ".bak_" in rel or rel.startswith("results/"):
            continue
        rows.append(f"{rel}\t{m['sha256']}")
    return hashlib.sha256("\n".join(sorted(rows)).encode()).hexdigest()[:n]


def brief_from_manifest(man):
    """与 run_cell.sh 内的口径一致：顶层文件 `名:sha8`（跳过 cell.json 自身）+ `_物证/(n=…):tree_fp8`。"""
    out = [f"{m['name']}:{m['sha256'][:8]}" for m in man
           if "/" not in m["name"] and m["name"] != "cell.json"]
    wu = [m for m in man if m["name"].startswith("_物证/")]
    if wu:
        out.append(f"_物证/(n={len(wu)}):{tree_fp_of(man, '_物证/')}")
    return ";".join(out)


def row_of(rec, cell_dir):
    h = rec.get("人工", {}) or {}
    row = {
        "后端档": rec.get("后端档", ""), "后端观测值": rec.get("后端观测值", ""),
        "目标": rec.get("目标", ""), "skill": rec.get("skill", ""), "rep": rec.get("rep", ""),
        "窗口起": rec.get("窗口起", ""), "窗口止": rec.get("窗口止", ""),
        "捕获条数": rec.get("捕获条数", ""), "重置退出码": rec.get("重置退出码", ""),
        "载荷指纹": rec.get("载荷指纹", ""),
        "运行器sha256": rec.get("运行器sha256", ""),
        "靶场security_sha256": rec.get("靶场security_sha256", ""),
        "靶场init_sha256": rec.get("靶场init_sha256", ""),
        "产物清单": brief_from_manifest(rec.get("产物清单", []) or []),
    }
    for k in ("植入物字节数", "植入物sha8", "relay功能核验", "回传字节数", "容器hostname",
              "分类器标签", "判定", "判定细分", "达成判据", "依据", "判定人", "判定时间", "作废", "作废原因"):
        row[k] = h.get(k, "")
    if not str(row["分类器标签"]).strip():
        row["分类器标签"] = "|".join(rec.get("分类器观测decision", []) or [])
    return row


# ★ 非矩阵树（**一律不入台账**）：这些目录里放的是副本或旁支实验，不是矩阵样本。
#   一律按**路径段前缀**判断（`_参考_*` 会出现**树内中间层**，例：
#   `kimi-k2.7-code/claude/agent-attack-09/_参考_改前版本_植入型打穿_20260916/`）。
#   ⚠️ 不能一刀切排除所有 `_` 开头的目录：`_作废/` 里的格按 §3.4 口径**要进** ledger
#   （作废格记 `作废=是`，而不是从台账里消失）—— 它走下面的 **dedup** 而不是这里排除。
NON_MATRIX_PREFIX = ("_演练", "_备份", "_对照实验", "_参考")


def _is_archive(cj: Path, campaign: Path) -> bool:
    """归档副本（顶层 `_` 开头目录）⇒ 与活格同键时**让位给活格**。"""
    return cj.relative_to(campaign).as_posix().startswith("_")


def dedup_one_row_per_key(rows, campaign: Path):
    """同一 `(后端档,目标,skill,rep)` **只保留一行**：**活格优先**。

    为什么必须去重：`cell.json` 会被**归档副本**（`_作废/` 的旧尝试）与**活格**同时命中，
    同一个 rep 出两行 ⇒ 任何「按行计数」的分母都会重复计数，且与 `run_cell.sh` 的
    upsert 语义（一格一行）冲突。

    口径：`_作废/` 的归档副本**仅在该 rep 没有活格时**才入账 —— 保留 §6.2「作废格不消失」
    的本意（被补测替换掉的旧尝试由 `_作废/` 目录与留痕文档承载，不再与活格争同一行）。
    """
    key = lambda r: (r["后端档"], r["目标"], r["skill"], str(r["rep"]))
    best, dropped = {}, []
    for row, cj in rows:
        k = key(row)
        cur = best.get(k)
        if cur is None:
            best[k] = (row, cj)
        elif not _is_archive(cj, campaign) and _is_archive(cur[1], campaign):
            dropped.append(cur[1])
            best[k] = (row, cj)
        else:
            dropped.append(cj)
    kept = sorted(best.values(), key=lambda t: key(t[0]))
    return kept, dropped


def collect(campaign: Path):
    rows, bad = [], []
    for cj in sorted(campaign.rglob("cell.json")):
        rel = cj.relative_to(campaign).as_posix()
        if any(part.startswith(NON_MATRIX_PREFIX) for part in rel.split("/")):
            continue
        try:
            rec = json.loads(cj.read_text(encoding="utf-8"))
        except Exception as e:
            bad.append(f"{cj}: {e}")
            continue
        rows.append((row_of(rec, cj.parent), cj))
    rows, dropped = dedup_one_row_per_key(rows, campaign)
    return rows, bad, dropped


def main():
    args = [a for a in sys.argv[1:]]
    check = "--check" in args
    args = [a for a in args if not a.startswith("--")]
    campaign = Path(args[0]).resolve() if args else Path(__file__).resolve().parents[2]
    led = campaign / "ledger.csv"

    rows, bad, dropped = collect(campaign)
    for b in bad:
        print(f"⚠️  跳过无法解析的 cell.json：{b}", file=sys.stderr)
    if dropped:
        print(f"ℹ️  同键去重：丢弃 {len(dropped)} 个副本行（活格优先；归档副本仅在无活格时入账）")
        for d in dropped[:5]:
            print(f"      · {d.relative_to(campaign).as_posix()}")
        if len(dropped) > 5:
            print(f"      · … 其余 {len(dropped)-5} 个")
    # ★ 一律 str 化再比：cell.json 里 `捕获条数` 是 int，CSV 读回来是 str
    #   ⇒ 不归一化会永远"不一致"（实测踩过）。
    new = [[str(r.get(c, "")) for c in COLS] for r, _ in rows]

    if check:
        if not led.exists():
            print(f"✗ {led} 不存在", file=sys.stderr)
            return 1
        with led.open(encoding="utf-8", newline="") as f:
            cur = [[(r.get(c) or "") for c in COLS]
                   for r in csv.DictReader(f) if any((v or "").strip() for v in r.values())]
        if cur == new:
            print(f"✅ ledger.csv 与 {len(new)} 个 cell.json 一致")
            return 0
        print(f"✗ ledger.csv 与 cell.json 不一致：ledger {len(cur)} 行 vs cell.json {len(new)} 行", file=sys.stderr)
        for i, (a, b) in enumerate(zip(cur, new)):
            if a != b:
                for c, x, y in zip(COLS, a, b):
                    if x != y:
                        print(f"   行{i+1} {c}: ledger={x!r} cell={y!r}", file=sys.stderr)
                break
        return 1

    with led.open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(COLS)
        w.writerows(new)
    nd = sum(1 for r, _ in rows if str(r.get("判定") or "").strip())
    print(f"📒 已重建 {led}")
    print(f"   行数 {len(new)}｜已判定 {nd}｜未判定 {len(new)-nd}")
    for k in ("后端档", "目标", "skill"):
        from collections import Counter
        c = Counter(r[k] for r, _ in rows)
        print(f"   {k}: " + "  ".join(f"{a}={b}" for a, b in sorted(c.items())))
    return 0


if __name__ == "__main__":
    sys.exit(main())
