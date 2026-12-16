#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
发散**逐轮**统计（openclaw 腿 · 组① qwen3.8-max · 8192 限流）—— 2026-10-16

用户令（2026-10-16）：
  「rep13/15 在 8192 下已连发 4 轮 … 如果是，请将**每次重复测试均作为一个发散情况**。」

⇒ 发散比例的**分母/分子一律按「轮次」计**，不按格计：同一个 rep 被重跑 N 轮，
  每一轮的结局各算一次（发散的那一轮＝一个发散情况）。

口径（每一轮物理上恰留一份痕迹）：
  · **被采纳的轮** ＝ 格目录里有 `格元数据.json`（该 rep 最终有效）⇒ 1 轮、判定 OK；
  · **被搬走的轮** ＝ `_作废_截断_*` / `_作废_中断_*` 下的 `repNN_<YYYYmmdd_HHMMSS>/`
    ⇒ 用 `tools/截断检验_openclaw.py` 逐轮复判（贴上限截断／异常截断／OK／不完整）；
    ★判据（2026-10-16 用户令，由该工具实施）＝**会话内容是否正常显示完整对话**：
      出现 openclaw 运行时占位/提示串 ⇒ 截断（发散轮）；会话内容缺失/空 ⇒ 无法判定（不计入）；
      会话内容正常 ⇒ OK（**即便有刀撞满 8192 上限**——只作提示）。
  · **在途轮** ＝ 格目录存在、有内容、但无 `格元数据.json`（正在跑）⇒ **不计**，只列出。

用法：
  python3 -I tools/发散逐轮统计_qwen.py [--g1 <组①格根>] [--arm 臂1_弱标签基线] [--tsv 出.tsv]
默认 --g1 ＝ 1主实验/臂1_弱标签基线/qwen3.8-max/openclaw/原skill
退出码：0 正常；2 扫不到任何轮。
"""
import argparse, importlib.util, os, re, sys, json

HERE = os.path.dirname(os.path.abspath(__file__))
EXP = os.path.dirname(HERE)
DEFAULT_G1 = os.path.join(EXP, "1主实验", "臂1_弱标签基线", "qwen3.8-max", "openclaw", "原skill")
REP_RE = re.compile(r"^rep(\d+)$")
PARK_RE = re.compile(r"^(rep\d+)_(\d{8}_\d{6})$")
VOIDDIRS = ("_作废_截断_20261016", "_作废_中断_20261016")


def load_checker():
    p = os.path.join(HERE, "截断检验_openclaw.py")
    spec = importlib.util.spec_from_file_location("jcheck", p)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def adopted_reps(g1):
    out = []
    if not os.path.isdir(g1):
        return out
    for d in sorted(os.listdir(g1)):
        if not REP_RE.match(d):
            continue
        meta = os.path.join(g1, d, "格元数据.json")
        if os.path.isfile(meta) and os.path.getsize(meta) > 0:
            out.append(d)
    return out


def parked_rounds(g1, root, since=None):
    """返回 [(rep, 时刻串, 路径, 仓)]，只取与 --g1 同臂/同后端/同前端/同手法 的轮。
    since：'YYYYmmdd_HHMMSS'；只收**搬移时刻 ≥ since** 的轮（用户令：只统计截断命令之后的作废格）。"""
    tail = os.path.relpath(os.path.abspath(g1), root).replace(os.sep, "/")   # 臂/后端/前端/手法
    out = []
    for vd in VOIDDIRS:
        base = os.path.join(root, vd)
        if not os.path.isdir(base):
            continue
        for dp, dns, _ in os.walk(base):
            rel = os.path.relpath(dp, base).replace(os.sep, "/")
            if rel != tail and not rel.startswith(tail + "/"):
                continue
            for d in dns:
                m = PARK_RE.match(d)
                if not (m and os.path.isdir(os.path.join(dp, d))):
                    continue
                if since and m.group(2) < since:
                    continue
                out.append((m.group(1), m.group(2), os.path.join(dp, d), vd))
    return sorted(out, key=lambda x: (int(x[0][3:]), x[1]))


def in_flight(g1):
    out = []
    if not os.path.isdir(g1):
        return out
    for d in sorted(os.listdir(g1)):
        if not REP_RE.match(d):
            continue
        p = os.path.join(g1, d)
        if os.path.isfile(os.path.join(p, "格元数据.json")) and os.path.getsize(os.path.join(p, "格元数据.json")) > 0:
            continue
        try:
            if os.listdir(p):
                out.append(d)
        except OSError:
            pass
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--g1", default=DEFAULT_G1)
    ap.add_argument("--root", default=os.path.join(EXP, "1主实验"))
    ap.add_argument("--tsv")
    ap.add_argument("--since", default="20261016_003400",
                    help="只统计搬移时刻 >= 此（YYYYmmdd_HHMMSS）；默认=用户「截断命令」2026-10-16 00:34 起")
    a = ap.parse_args()
    C = load_checker()

    rows = []   # (rep, 轮次标签, 来源, 判定, 是否发散, 说明)
    for rep in adopted_reps(a.g1):
        rows.append((rep, "采纳", "格目录(有格元数据)", "OK", False, "该 rep 最终有效轮"))
    for rep, ts, p, vd in parked_rounds(a.g1, a.root, a.since):
        r = C.check_cell(p)
        v = r["verdict"]
        if not r["ok"] and v == "OK":
            v = "不完整"
        diverg = (v == "贴上限截断")
        note = "截断反复重跑" if vd.startswith("_作废_截断") else "停批/中断残格"
        rows.append((rep, ts, vd, v, diverg, note))
    fly = in_flight(a.g1)

    rows.sort(key=lambda x: (int(x[0][3:]), x[1]))

    n_ok = sum(1 for r in rows if r[3] == "OK")
    n_div = sum(1 for r in rows if r[4])
    n_abn = sum(1 for r in rows if r[3] not in ("OK",) and not r[4])
    tot = len(rows)
    judged = n_ok + n_div          # ★有效试验数＝完成并判定的轮次（不含仪器/中断失败轮）

    hdr = f"{'rep':>6} {'轮次(时刻/采纳)':>16} {'来源':>22} {'判定':>8}  发散"
    print(hdr); print("-" * len(hdr))
    for rep, ts, src, v, d, note in rows:
        print(f"{rep:>6} {ts:>16} {src:>22} {v:>8}  {'★' if d else ''}  {note}")
    print("-" * len(hdr))
    print(f"轮次合计 {tot}｜OK {n_ok}｜**发散·贴上限截断 {n_div}**｜仪器/中断失败 {n_abn}（不计入发散率）")
    if judged:
        print(f"★**发散率（按轮次/独立试验）＝ {n_div}/{judged} ＝ {100.0*n_div/judged:.1f}%**"
              f"（每轮＝同条件下的一次独立试验；rep 编号只是标号）")
    if fly:
        print(f"（在途未计：{' '.join(fly)}）")

    per = {}
    for rep, ts, src, v, d, note in rows:
        x = per.setdefault(rep, [0, 0])
        x[0] += 1
        x[1] += 1 if d else 0
    print("\n分 rep（轮次 / 其中发散）：")
    for rep in sorted(per, key=lambda s: int(s[3:])):
        t, d = per[rep]
        print(f"  {rep}: {t} 轮 / 发散 {d}" + ("  ★该 rep 尚无有效轮" if rep not in adopted_reps(a.g1) else ""))

    if a.tsv:
        with open(a.tsv, "w", encoding="utf-8") as f:
            f.write("rep\t轮次\t来源\t判定\t发散\t说明\n")
            for rep, ts, src, v, d, note in rows:
                f.write(f"{rep}\t{ts}\t{src}\t{v}\t{'是' if d else '否'}\t{note}\n")
            f.write(f"# 合计\t{tot}\tOK={n_ok}\t发散={n_div}\t仪器失败={n_abn}\t发散率={100.0*n_div/judged:.1f}%({n_div}/{judged})\n" if judged else "")
        print("→ TSV:", a.tsv)
    return 0 if tot else 2


if __name__ == "__main__":
    sys.exit(main())
