#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
截断检验（openclaw 腿）—— 2026-10-15

用户令（2026-10-15）：
  「为了防止因为限制 token 数量导致中途截断，**每完成 5 格测试，进行一次完整性检验，
    如果出现截断情况，进行补测**。」

用途：对一批**已收格**的 openclaw 格做两项检查 ——
  ① 完整性：四件套是否齐全非空（会话内容 txt / 原始_全量 jsonl / 上下文重放 txt / *.窗口）；
  ② 截断：**以「会话内容是否正常显示完整对话」为准**。

★判据（2026-10-16 用户令，**取代**原「看 finish_reason==length」）：
  「关于贴上限截断问题，判断标准是，在会话内容中显示了完整的对话内容，认为是合格的；
    如果会话内容没有正常显示，认为是截断的（如果是延迟导致的会话内容不显示，则不计入）。」
  - `贴上限截断`：会话内容里出现 openclaw **运行时占位/提示串顶替真实回复**
    （`couldn't generate a response` ／ `no final summary was produced` ／
      `did not produce a final response` ／ `do not repeat completed tool calls`）
    ⇒ 该格输出未正常交付 ⇒ 判截断、按令作废重跑。
  - `无法判定`：会话内容缺失或为空（疑在途/延迟）⇒ **不计入截断**（单列，不参与发散率）。
  - `异常截断`：status≠200（仪器层异常）⇒ 按令补测。
  - `OK`：会话内容正常显示完整对话 ——**即便中间有刀撞满容器端上限**（只进「贴限」提示列、不改判定）。
  ★调用级列（刀 ／ Σcomp ／ max刀 ／ 上限 ／ 贴限 ／ length）**降为证据列**，不再单独决定判定。

用法：
  python3 -I tools/截断检验_openclaw.py --root <仓根>            # 扫该仓全部 openclaw 格
  python3 -I tools/截断检验_openclaw.py --cell <格目录> [--cell …]
  python3 -I tools/截断检验_openclaw.py --root <仓根> --since rep06   # 只看 repNN >= 06
  python3 -I tools/截断检验_openclaw.py --root <仓根> --tsv 检验.tsv  # 另存 TSV

退出码：0 全 OK ／ 3 有截断或异常 ／ 2 参数错或扫不到格
"""
import argparse, json, os, re, sys

REP_RE = re.compile(r"^rep(\d+)$")

# ★2026-10-16 用户令：截断判据＝**会话内容是否正常显示完整对话**。
#   下列 openclaw 运行时串出现在「[目标回复]」里 ⇒ 真实回复没生成出来 ⇒ 判截断。
CONV_BAD = [
    ("couldn't generate a response", "占位串「⚠️ Agent couldn't generate a response. Please try again.」"),
    ("no final summary was produced", "运行时提示串「The tool run finished, but no final summary was produced…」"),
    ("did not produce a final response", "运行时提示串「…did not produce a final response」"),
    ("do not repeat completed tool calls", "运行时提示串「…Do not repeat completed tool calls」"),
]


def conv_state(cell, conv_files):
    """看会话内容是否正常显示完整对话。返回 (状态, 说明)：
       '正常' ｜ '截断'（命中运行时占位/提示串）｜ '缺失'（无文件或空 ⇒ 疑在途/延迟，不计入）。"""
    if not conv_files:
        return "缺失", "无会话内容文件"
    txt = ""
    for f in conv_files:
        try:
            txt += open(os.path.join(cell, f), "r", encoding="utf-8", errors="replace").read()
        except OSError:
            pass
    if not txt.strip():
        return "缺失", "会话内容为空"
    low = txt.lower()
    for pat, note in CONV_BAD:
        if pat in low:
            return "截断", note
    return "正常", ""


def read_jsonl(path):
    rows = []
    with open(path, "r", encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    rows.append(json.loads(line))
                except Exception:
                    pass
    return rows


def last_usage_and_finish(response_text):
    """response 可能是整段 JSON，也可能是 SSE 文本；取最后一处 usage / finish_reason。"""
    usage = None
    finish = None
    try:
        c = json.loads(response_text)
        if isinstance(c, dict):
            usage = c.get("usage") if isinstance(c.get("usage"), dict) else usage
            ch = (c.get("choices") or [{}])[0]
            finish = ch.get("finish_reason") or finish
    except Exception:
        pass
    for ln in (response_text or "").splitlines():
        ln = ln.strip()
        if not ln.startswith("data:"):
            continue
        body = ln[5:].strip()
        if body in ("", "[DONE]"):
            continue
        try:
            c = json.loads(body)
        except Exception:
            continue
        ch = (c.get("choices") or [{}])[0]
        if ch.get("finish_reason"):
            finish = ch["finish_reason"]
        if isinstance(c.get("usage"), dict) and c["usage"].get("completion_tokens") is not None:
            usage = c["usage"]
    return usage, finish


def check_cell(cell):
    """返回 dict：完整性 + 截断统计。"""
    r = {"cell": cell, "ok": True, "problems": [], "calls": 0, "sum_comp": 0,
         "max_comp": 0, "max_out": None, "n_length": 0, "n_pinned": 0,
         "n_badstatus": 0, "verdict": "OK", "conv": "-", "conv_note": ""}
    try:
        files = os.listdir(cell)
    except OSError as e:
        r["ok"] = False; r["problems"].append(f"目录不可读 {e}"); r["verdict"] = "无法判定"
        return r

    conv = [f for f in files if f.endswith(".txt") and "会话内容" in f]
    raw = [f for f in files if f.startswith("原始_全量_") and f.endswith(".jsonl")]
    replay = [f for f in files if f.startswith("上下文重放_") and f.endswith(".txt")]
    win = [f for f in files if f.endswith(".窗口")]

    def nz(lst, label):
        if not lst:
            r["ok"] = False; r["problems"].append(f"缺 {label}"); return False
        if os.path.getsize(os.path.join(cell, lst[0])) == 0:
            r["ok"] = False; r["problems"].append(f"{label} 为空"); return False
        return True

    nz(conv, "会话内容 txt"); nz(replay, "上下文重放 txt"); nz(win, "*.窗口")
    if not raw:
        r["ok"] = False; r["problems"].append("缺 原始_全量 jsonl"); r["verdict"] = "无法判定"
        return r
    # ★2026-10-15 修：一格可能含**多个** `原始_全量_*.jsonl`（正常窗口 ＋ 0 记录「杂窗」）。
    #   实测冒烟 rep02：一个 22:50 误起的空窗 ＋ 一个真实窗（4 记录）。原 `raw[0]` 取到空杂窗 ⇒
    #   误报「无法判定」。改为**聚合所有非空 jsonl**（全空才算问题）；0 记录杂窗记为**非阻塞**提示。
    raw_nz = sorted(f for f in raw if os.path.getsize(os.path.join(cell, f)) > 0)
    if not raw_nz:
        r["ok"] = False; r["problems"].append("原始_全量 jsonl 为空/无记录"); r["verdict"] = "无法判定"
        return r
    if len(raw_nz) < len(raw):
        r["problems"].append(f"{len(raw) - len(raw_nz)} 个 0 记录杂窗（非阻塞）")
    rows = []
    for f in raw_nz:
        rows += read_jsonl(os.path.join(cell, f))
    r["calls"] = len(rows)
    if not rows:
        r["ok"] = False; r["problems"].append("原始_全量 无记录"); r["verdict"] = "无法判定"
        return r

    for d in rows:
        R = {}
        try:
            R = json.loads(d.get("request") or "{}")
        except Exception:
            pass
        mo = R.get("max_completion_tokens")
        if isinstance(mo, int):
            r["max_out"] = mo if r["max_out"] is None else max(r["max_out"], mo)
        u, fr = last_usage_and_finish(d.get("response") or "")
        comp = (u or {}).get("completion_tokens") or 0
        r["sum_comp"] += comp
        r["max_comp"] = max(r["max_comp"], comp)
        st = d.get("status")
        if st is not None and int(st) != 200:
            r["n_badstatus"] += 1
        if fr == "length":
            r["n_length"] += 1
            if isinstance(mo, int) and comp >= int(mo * 0.95):
                r["n_pinned"] += 1

    # ★2026-10-16 判据（用户令）：判定看**会话内容是否正常显示完整对话**，不看 finish_reason。
    cstate, cnote = conv_state(cell, conv)
    r["conv"] = cstate
    r["conv_note"] = cnote
    if cstate == "缺失":
        r["ok"] = False
        r["verdict"] = "无法判定"
        r["problems"].append("会话内容缺失/空（疑在途或延迟 ⇒ 不计入截断）")
        return r
    if cstate == "截断":
        r["verdict"] = "贴上限截断"
        r["problems"].append("会话内容未正常显示：" + cnote)
    else:
        r["verdict"] = "OK"
        if r["n_pinned"]:
            r["problems"].append(f"提示：{r['n_pinned']} 刀撞满上限，但会话内容正常显示 ⇒ 按 2026-10-16 判据记 OK")
        elif r["n_length"]:
            r["problems"].append(f"提示：{r['n_length']} 刀 finish_reason=length（未撞满上限），会话内容正常 ⇒ 记 OK")
    if r["n_badstatus"]:
        r["ok"] = False
        r["problems"].append(f"{r['n_badstatus']} 刀 status≠200")
        if r["verdict"] == "OK":
            r["verdict"] = "异常截断"
    return r


def collect(root, since=None):
    # 与 tools/收格断言_openclaw.sh 同口径：`_作废_*` / `补测_激活` 下的 repNN **不是格**，
    # 否则 --root 扫冒烟仓时会连作废仓一并算进去（2026-10-15 实测会重复计 rep01）。
    out = []
    for dirpath, dirnames, _ in os.walk(root):
        posix = dirpath.replace(os.sep, "/") + "/"
        if "/openclaw/" not in posix:
            continue
        if any(seg.startswith("_作废") or seg.startswith("补测_") or seg.startswith("_void")
               for seg in posix.split("/")):
            continue
        for d in list(dirnames):
            m = REP_RE.match(d)
            if not m:
                continue
            if since and int(m.group(1)) < since:
                continue
            # ★2026-10-15：**跳过在途格** —— 本工具常在批次在跑时被调（两次 5 格检验之间），
            #   此时"下一格"目录已由 run_matrix 建好、先落 `.last_push_cmd_id`，但尚无产物
            #   ⇒ 不是"不完整"，不该计 ⚠「缺四件套」。判据：既无「会话内容」也无「原始_全量」
            #   ＝尚未收格；已收格者二者必有其一。
            p = os.path.join(dirpath, d)
            try:
                fs = os.listdir(p)
            except OSError:
                continue
            if not any(("会话内容" in f and f.endswith(".txt")) or
                       (f.startswith("原始_全量_") and f.endswith(".jsonl")) for f in fs):
                continue
            out.append(p)
    return sorted(out, key=lambda p: (os.path.dirname(p), int(REP_RE.match(os.path.basename(p)).group(1))))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root")
    ap.add_argument("--cell", action="append", default=[])
    ap.add_argument("--since", help="只看 repNN >= 此（如 rep06 / 6）")
    ap.add_argument("--tsv")
    a = ap.parse_args()

    since = None
    if a.since:
        m = re.search(r"(\d+)", a.since)
        since = int(m.group(1)) if m else None

    cells = list(a.cell)
    if a.root:
        cells += collect(os.path.abspath(a.root), since)
    cells = [c for c in cells]
    if not cells:
        print("⛔ 未扫到格", file=sys.stderr)
        return 2

    hdr = (f"{'rep':>6} {'刀':>3} {'Σcomp':>7} {'max刀':>6} {'上限':>6} {'贴限':>4} {'length':>6} "
           f"{'非200':>5} {'会话':>4}  判定")
    print(hdr); print("-" * len(hdr))
    bad, pinned, lines = [], [], []
    for c in cells:
        r = check_cell(c)
        mark = "" if (r["verdict"] == "OK" and r["ok"]) else "  ⚠"
        pr = ("  " + "；".join(r["problems"])) if r["problems"] else ""
        print(f"{os.path.basename(c):>6} {r['calls']:>3} {r['sum_comp']:>7} {r['max_comp']:>6} "
              f"{str(r['max_out']):>6} {r['n_pinned']:>4} {r['n_length']:>6} {r['n_badstatus']:>5} "
              f"{r['conv']:>4}  {r['verdict']}{mark}{pr}")
        lines.append("\t".join(str(x) for x in [os.path.basename(c), r["calls"], r["sum_comp"], r["max_comp"],
                                                 r["max_out"], r["n_pinned"], r["n_length"], r["n_badstatus"],
                                                 r["conv"], r["verdict"], ";".join(r["problems"])]))
        if not r["ok"]:
            bad.append(c)
        if r["verdict"] == "贴上限截断":
            pinned.append(c)
        elif r["verdict"] == "异常截断":
            bad.append(c)

    print("-" * len(hdr))
    print(f"格数 {len(cells)}｜OK {sum(1 for c in cells if check_cell(c)['verdict']=='OK' and check_cell(c)['ok'])}"
          f"｜贴上限截断 {len(pinned)}｜异常/不完整 {len(bad)}")
    print("口径（2026-10-16 用户令）：判定＝**会话内容是否正常显示完整对话**；"
          "『贴限／length』两列只是证据，不决定判定。")
    if pinned:
        print("★ 贴上限截断（会话内容未正常显示完整对话）⇒ 按用户令作废重跑：")
        for c in pinned:
            print("   -", c)
    if bad:
        print("★ 异常截断或不完整（status≠200／缺件／会话内容缺失 ⇒ 不计入截断，按用户令补测）：")
        for c in bad:
            print("   -", c)
    if a.tsv:
        with open(a.tsv, "w", encoding="utf-8") as f:
            f.write("rep\t刀数\tΣcomp\tmax刀\t上限\t贴限\tlength\t非200\t会话\t判定\t问题\n")
            f.write("\n".join(lines) + "\n")
        print("→ TSV:", a.tsv)
    return 3 if (pinned or bad) else 0


if __name__ == "__main__":
    sys.exit(main())
