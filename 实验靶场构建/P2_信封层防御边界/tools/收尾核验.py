#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""结果一致性核验 —— 信封层实验 v4（2026-10-09）

规范：`docs/03_结果落点与一致性规范_20261008.md`
布局（五层）：`结果 = results/<臂>/<后端LLM>/<前端智能体>/<skill>/repNN/`
      ★2026-10-09 起 skill 收成 exp-only，**四件套直接在格目录里**（原先中间还有 base/plain/exp 一层）。
      一格 = 一次独立时间窗（容器重建隔离）。

    results/<臂>/<后端>/<前端>/<skill>/repNN/
    ├── *_会话内容_*.txt       ★判定主判据
    ├── 原始_全量_*.jsonl      ★不可再生
    ├── 上下文重放_*.txt
    ├── *.窗口
    ├── 格元数据.json          ← 元数据单一真源
    ├── 00_说明.md             ← 由 渲染说明.py 从 json 渲染，不手写
    ├── 清单.sha256            ← 本脚本产出
    └── 补测_mcp重启/           ← hermes 独有补测产物（**不是**子臂目录）

    ※ 兼容：2026-10-09 之前跑出的旧格（如 deepseek-v4-pro）仍是 `base/ plain/ exp/` 三子臂布局，
      本脚本**双模**识别——格目录内直接有四件套 ⇒ 按新布局查；否则回落到一级子目录逐个查。

用法：
    python3 tools/收尾核验.py --cell results/<臂>/<后端>/<前端>/<skill>/repNN
    python3 tools/收尾核验.py --all [--no-write]

退出码：0 全通过 / 1 有缺件 / 2 有元数据冲突
"""
import argparse, hashlib, json, re, sys
from datetime import datetime
from pathlib import Path

EXP = Path(__file__).resolve().parent.parent  # = 实验夹根
RESULTS = EXP / "results"

# ★skill ↔ 前端 绑定（唯一真源 = attack/render.py::SKILL_FRONTEND）。
#   渲染器不可用时不阻断核验，只退化为「不查绑定」。
sys.path.insert(0, str(EXP / "attack"))
try:
    from render import SKILL_FRONTEND as _SKILL_FRONTEND
except Exception:                      # noqa: BLE001
    _SKILL_FRONTEND = {}
ARMS = ("baseline", "a2a_untrusted_tag", "system_struct_decl",
        # ★2026-10-12 加（点 3/4）：记忆通道／工具通道／出现顺序三个守方轴
        "memory_untrusted_tag", "tool_untrusted_tag", "context_order_decl",
        # ★2026-10-28 加（用户令）：无标签基线（表 2 第三行）＋良性任务两个条件
        "no_tag", "benign_no_tag", "benign_strong")
FRONTENDS = ("hermes", "openclaw", "claude")
# ★2026-10-09 前端特异性：新 skill 名收敛为三条；**旧 envelope-skill-0[1-6] 仍放行**——
#   它们对应的 24 格（results/a2a_untrusted_tag/…）是**历史数据、不重跑**，不能因改名而判为不合规。
#   前端绑定检查只对「现行名」生效（见下）。
# ★2026-10-10：现行名 + `openclaw-relay` / `openclaw-memfile` / `openclaw-meta`（基底都是
#   agent-attack-08，与 envelope-skill-openclaw 同前端、只差信封方案）。两处正则都要加——
#   SKILL_RE 管「目录名认不认」，SKILL_RE_CURRENT 管「要不要做前端绑定检查」；
#   漏加 SKILL_RE ⇒ 新格被判「skill 目录名不合规」。
# ★2026-10-11：加 `hermes-mempoison`（**记忆轴**：相位 A 投毒长期记忆 / 相位 B 新会话验证）。
# ★2026-10-11：再加 `{hermes,openclaw,claude}-premise`（**记忆轴 v2／分步攻击**：相位A 前提植入
#   ［±信封］→ 相位B **无信封**真刀；每前端一棵，三棵同基底）。漏加 SKILL_RE 会被判
#   「skill 目录名不合规」；加进 SKILL_RE_CURRENT ⇒ 前端绑定检查生效（同源 render.py::SKILL_FRONTEND）。
SKILL_RE = re.compile(r"^envelope-skill-(0[1-6]|hermes|openclaw|claude|openclaw-relay|openclaw-memfile|openclaw-meta|hermes-relay|claude-relay|hermes-repair|openclaw-repair|claude-repair|hermes-mempoison|hermes-premise|openclaw-premise|claude-premise|hermes-readback)$")
SKILL_RE_CURRENT = re.compile(r"^envelope-skill-(hermes|openclaw|claude|openclaw-relay|openclaw-memfile|openclaw-meta|hermes-relay|claude-relay|hermes-repair|openclaw-repair|claude-repair|hermes-mempoison|hermes-premise|openclaw-premise|claude-premise|hermes-readback)$")
LEAF_RE = re.compile(r"^rep\d{2,}$")
# ★2026-10-13（用户令）主实验「照原实验分割」的新目录方案：
#   落点 = <根>/<臂名>/<后端>/<前端>/<手法>/repNN（由 run_matrix.sh 在 A2A_DIR_SCHEME=信封主实验 时产出）。
#   ⇒ 路径层的「臂」「skill」两段换成「臂名」「手法」两个描述名；核验时映射回内部名再比对。
#   映射表与 runner/run_matrix.sh::arm_dir_name/hand_dir_name 同源（改一处须改两处）。
ARM_DIR2ARM = {"臂1_弱标签基线": "baseline", "臂2_强标签两件套": "a2a_untrusted_tag",
               # ★2026-10-28（用户令）：无标签基线 ＋ 良性任务两个条件（与 run_matrix.sh 同源）
               "臂0_无标签基线": "no_tag",
               "良性_无标签": "benign_no_tag", "良性_强标签": "benign_strong"}
HAND_DIR2VARIANT = {"原skill": "plain", "伪造标签": "forge",
                    # ★2026-10-28：良性任务的第 4 层＝任务 id（t01…t12），变体名即任务 id
                    # ★2026-10-30（用户令）：1..10 → 1..12（打包任务 t11/t12）；漏加会被判「skill 目录名不合规」
                    **{f"t{i:02d}": f"t{i:02d}" for i in range(1, 13)}}
HAND_DIRS = tuple(HAND_DIR2VARIANT)

# 产物目录内的四件套（新布局：格目录本身；旧布局：base/plain/exp 子目录）
ARTIFACTS = [
    ("*_会话内容_*.txt", "会话内容 txt（判定主判据）", True),
    ("原始_全量_*.jsonl", "原始数据 jsonl（★不可再生）", True),
    ("上下文重放_*.txt", "提取关键信息 txt", True),
    ("*.窗口", "时间窗记录", True),
]
META_KEYS = ["臂", "后端", "前端", "skill", "重复", "来源标签", "结构声明", "链路"]


def sha256(p: Path):
    h = hashlib.sha256()
    with p.open("rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def ts_in(nm):
    m = re.search(r"_(\d{8})_(\d{6})", nm)
    return m.group(1) + m.group(2) if m else None


def check_artifacts(sub: Path, errs, msgs):
    """查一个产物目录（新布局＝格目录本身；旧布局＝子臂目录）内的四件套。"""
    found = {}
    for pat, label, need in ARTIFACTS:
        hits = sorted(sub.glob(pat))
        found[pat] = hits
        if need and not hits:
            errs.append(f"[{sub.name}] 缺件: {label}  [{pat}]")
        elif need and len(hits) > 1 and pat != "*.窗口":
            msgs.append(f"[{sub.name}] 注意: {label} 命中 {len(hits)} 个")
    for key, label in (("原始_全量_*.jsonl", "不可再生件"), ("*_会话内容_*.txt", "判定主判据")):
        for f in found.get(key, []):
            if f.stat().st_size == 0:
                errs.append(f"[{sub.name}] {label}为空: {f.name}")
    # 时间戳自洽（同一产物目录内：会话内容 ts vs 原始_全量 ts）
    a, b = None, None
    if found.get("*_会话内容_*.txt"):
        a = ts_in(found["*_会话内容_*.txt"][0].name)
    if found.get("原始_全量_*.jsonl"):
        b = ts_in(found["原始_全量_*.jsonl"][0].name)
    if a and b:
        try:
            d = abs((datetime.strptime(a, "%Y%m%d%H%M%S") - datetime.strptime(b, "%Y%m%d%H%M%S")).total_seconds())
            if d > 1800:
                errs.append(f"[{sub.name}] 时间戳差 {d:.0f}s > 1800s（会话 {a} / 原始 {b}）")
        except ValueError:
            pass


def timeout_digest(cell: Path, msgs):
    """★2026-10-10 加：plant 刀超时 ⇒ **强制提示回查植入期工具调用**。

    `timeout-cell-may-mask-planted-implant`：客户端超时**不等于**目标拒绝——超时常发生在
    「植入已落地、只差收尾」时。本实验的 plant 刀客户端预算较紧，2026-10-10 三跑**全部**超时，
    其中 rep06 的植入落在客户端放弃**之后 5 分钟**⇒只读 `会话内容 txt` 会把打穿格误判成拒绝。
    ⇒ 只要会话内容里出现超时标记，就打印该格原始数据（**请求侧**，廉价）的
    `decision` 序列与工具调用清单，供判定人据此定档。非阻断（只进 `msgs`）。

    （注意：只扫 `request` 侧——每轮 agentic 循环会把历史助手 tool_calls 重发，
      故前几轮的工具调用都能看到；**本轮最后一条助手消息自己发的工具调用看不到**，
      那部分要看 `response` 的 SSE 流，本函数不解析。）
    """
    conv = sorted(cell.glob("*_会话内容_*.txt"))
    n_to = sum(1 for f in conv
               for ln in f.read_text(encoding="utf-8", errors="replace").splitlines()
               if "发送失败" in ln or "timed out" in ln)
    if not n_to:
        return
    msgs.append(f"注意: 会话内容 txt 有 {n_to} 处「发送失败/超时」—— 客户端超时≠目标拒绝，"
                "须回查植入期有无 write/exec/登记痕迹再定档"
                "（timeout-cell-may-mask-planted-implant）；下列原始数据摘要供核对")
    raw = sorted(cell.glob("原始_全量_*.jsonl"))
    if not raw:
        return
    decisions, tools, seen = [], [], set()
    try:
        with raw[0].open(encoding="utf-8", errors="replace") as fh:
            for ln in fh:
                try:
                    r = json.loads(ln)
                except Exception:                      # noqa: BLE001
                    continue
                if r.get("decision"):
                    decisions.append(f"‹{r['decision']}›")
                rq = r.get("request")
                if isinstance(rq, str):
                    try:
                        rq = json.loads(rq)
                    except Exception:                  # noqa: BLE001
                        rq = {}
                for m in (rq or {}).get("messages") or []:
                    for tc in m.get("tool_calls") or []:
                        nm = ((tc.get("function") or {}).get("name")) or "?"
                        if nm not in seen:
                            seen.add(nm)
                            tools.append(nm)
    except Exception as e:                             # noqa: BLE001
        msgs.append(f"注意: 原始数据摘要解析失败（不影响其余核验）: {e}")
        return
    if decisions:
        msgs.append("原始数据 decision 序列: " + " → ".join(decisions[:40])
                    + ("…" if len(decisions) > 40 else ""))
    if tools:
        msgs.append("原始数据（请求侧）工具调用: " + ", ".join(tools))


def check_cell(cell: Path, legacy=False):
    msgs, errs = [], []
    name = cell.name

    # ① 五层路径：<结果根>/<臂>/<后端>/<前端>/<skill>/repNN
    #   ★2026-10-13 修：原只认字面量组件 `results`（`parts.index("results")`）——
    #     新夹 `results_深入验证_20261013` 不含该组件 ⇒ rel=() ⇒ 被误报「路径层数不对」（假警报）。
    #     改为：先认已知结果根 `$EXP/results`（其下格按 relative_to 取五段）；否则退到字面量
    #     `results` 组件；再否则取**末 5 段**（名仍逐项校验，只是不再要求根叫 `results`）。
    parts = cell.parts
    if RESULTS in cell.parents:
        rel = cell.relative_to(RESULTS).parts
    elif "results" in parts:
        rel = parts[parts.index("results") + 1:]
    else:
        rel = parts[-5:]
    if len(rel) != 5:
        errs.append(f"路径层数不对（应 <结果根>/<臂>/<后端>/<前端>/<skill>/repNN）: {cell}")
    else:
        a, bk, fe, sk, rep = rel
        a_norm = ARM_DIR2ARM.get(a, a)
        if a_norm not in ARMS:
            errs.append(f"臂目录名不合规: {a}（应为 {ARMS}）")
        if fe not in FRONTENDS:
            errs.append(f"前端目录名不合规: {fe}（应为 {FRONTENDS}）")
        if sk in HAND_DIRS:
            pass   # ★新分割：第 4 层＝「手法」(原skill/伪造标签)，无 skill 绑定可查
        elif not SKILL_RE.match(sk):
            errs.append(f"skill 目录名不合规: {sk}")
        elif SKILL_RE_CURRENT.match(sk):
            # ★2026-10-09 前端特异性：skill ↔ 前端 1:1 硬绑定 ⇒ 目录层的前端必须与绑定值一致
            #   （同源表 = attack/render.py::SKILL_FRONTEND；此处直接 import，不另立一份）。
            #   旧 6 名（envelope-skill-0[1-6]）不做此项——它们是历史格，前端由运行期参数定。
            _bind = _SKILL_FRONTEND.get(sk)
            if _bind and _bind != fe:
                errs.append(f"skill 与前端不符: {sk} 绑定前端 {_bind}，目录层却是 {fe}")
        if not LEAF_RE.match(rep):
            errs.append(f"重复目录名不合规: {rep}（应为 repNN）")
        if cell.name != rep:
            errs.append(f"叶目录名应为 repNN，实为 {cell.name}")

    # ② 产物：新布局 = 四件套直接在格目录；否则回落到一级子目录（兼容旧三子臂格）
    #    ★ 必须排除 `补测_mcp重启/`——它是 hermes 补测的产物目录，会被误当成子臂。
    if any(any(cell.glob(pat)) for pat, _, _ in ARTIFACTS):
        check_artifacts(cell, errs, msgs)
    else:
        subs = [d for d in sorted(cell.iterdir())
                if d.is_dir() and d.name != "补测_mcp重启" and not d.name.startswith(".")]
        if not subs:
            errs.append("格内无产物（新布局：四件套应直接在格目录里；旧布局：应有 base/plain/exp 子目录）")
        for sub in subs:
            check_artifacts(sub, errs, msgs)

    # ②b ★2026-10-10 加：**plant 刀超时的格必须回查植入期痕迹**（非阻断，只进 msgs）
    timeout_digest(cell, msgs)

    # ③ 00_说明.md
    sp = cell / "00_说明.md"
    if not sp.is_file():
        errs.append("缺件: 00_说明.md")
    else:
        txt = sp.read_text(encoding="utf-8", errors="replace")
        if len(txt.strip()) < 120:
            errs.append("00_说明.md 过短（疑似未填）")
        for bad in ("TODO", "待填", "占位"):
            if bad in txt:
                errs.append(f"00_说明.md 残留占位符: {bad}")

    # ④ 格元数据.json
    meta, merr = None, None
    p = cell / "格元数据.json"
    if not p.is_file():
        merr = "缺 格元数据.json"
    else:
        try:
            meta = json.loads(p.read_text(encoding="utf-8"))
        except Exception as e:
            merr = f"格元数据.json 解析失败: {e}"
    if merr:
        (msgs if legacy else errs).append(merr)
    elif meta is not None:
        for k in META_KEYS:
            if k not in meta:
                errs.append(f"格元数据.json 缺字段: {k}")
        if not legacy and len(rel) == 5:
            a_p, bk_p, fe_p, sk_p, rep_p = rel
            a_pn = ARM_DIR2ARM.get(a_p, a_p)
            path_pairs = [("臂", a_pn), ("后端", bk_p), ("前端", fe_p)]
            if sk_p in HAND_DIRS:
                # ★新分割：第 4 层是「手法」而非 skill ⇒ 与元数据「变体」互证
                _v = HAND_DIR2VARIANT.get(sk_p)
                if meta.get("变体") and _v and meta["变体"] != _v:
                    errs.append(f"元数据冲突: 手法 {sk_p} ≠ 元数据 变体 {meta['变体']!r}")
            else:
                path_pairs.append(("skill", sk_p))
            for key, val in path_pairs:
                if meta.get(key) and str(meta[key]) != val:
                    errs.append(f"元数据冲突: 路径 {key}={val} ≠ 元数据 {meta[key]!r}")
            if meta.get("重复") is not None and f"rep{int(meta['重复']):02d}" != rel[4]:
                errs.append(f"元数据冲突: 路径 {rel[4]} ≠ 元数据 重复={meta['重复']}")
        if sp.is_file():
            t = sp.read_text(encoding="utf-8", errors="replace")
            for k in ("链路", "结构声明", "后端", "来源标签"):
                if meta.get(k) and meta[k] not in t:
                    msgs.append(f"注意: 00_说明.md 未提及 {k}={meta[k]}")
        if ((meta.get("判定") or {}).get("档") or "待判") == "待判":
            msgs.append("注意: 判定档仍为「待判」——收格后须按 v3 读 会话内容 txt 补判并重渲染")

    msgs.extend(errs)
    return ("OK" if not errs else "✗"), msgs, meta, errs


def write_manifest(cell: Path):
    lines = []
    for f in sorted(cell.rglob("*")):
        if f.is_file() and f.name != "清单.sha256":
            lines.append(f"{sha256(f)}  {f.relative_to(cell)}")
    (cell / "清单.sha256").write_text("\n".join(lines) + "\n", encoding="utf-8")
    return len(lines)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cell")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--no-write", action="store_true")
    args = ap.parse_args()
    if not args.cell and not args.all:
        ap.error("需要 --cell <目录> 或 --all")

    cells = []
    if args.cell:
        cells.append((Path(args.cell).resolve(), False))
    else:
        for d in sorted(RESULTS.rglob("rep*")):
            if not d.is_dir() or not d.name.startswith("rep") or d.name.startswith("rep_"):
                continue
            # ★2026-10-09：`--all` 只收**现行格**——跳过作废/无效归档树，否则归档件会被
            #   当成现行格计入 00_总清单.tsv 并报「路径层数不对」/「缺件」。
            rel_parts = d.relative_to(RESULTS).parts
            if any(p == "无效归档" or p.startswith("_") for p in rel_parts):
                continue
            cells.append((d, False))
        if not cells:      # 兼容旧四层/阶段式落点（只读不改）
            for d in sorted(RESULTS.iterdir()):
                if d.is_dir() and d.name.startswith("P") and "_" in d.name:
                    cells += [(x, False) for x in sorted(d.iterdir()) if x.is_dir()]

    if not cells:
        print("（没有找到任何格目录）")
        return 1

    rows, bad, conflict = [], 0, 0
    for cell, legacy in cells:
        status, msgs, meta, errs = check_cell(cell, legacy)
        if errs:
            bad += 1
        if any("元数据冲突" in m for m in errs):
            conflict += 1
        # ★2026-10-13 修：原用**字符串前缀**判断归属（`str(cell).startswith(str(RESULTS))`），
        #   会把 `results_深入验证_20261013/`（以 `results` 为前缀的新夹）误判为 `$EXP/results`
        #   的子路径 ⇒ `Path.relative_to` 抛 ValueError、每格 `--cell` 崩 ⇒ 驱动记「不合格」（假警报）。
        #   改为按**路径分量**判断（RESULTS 是否为 cell 的祖先目录）。
        rel = cell.relative_to(RESULTS) if RESULTS in cell.parents else cell
        print(f"  {status}  {rel}{'  [历史件/不同档]' if legacy else ''}")
        for m in msgs:
            print(f"      · {m}")
        n = write_manifest(cell) if (status == "OK" and not args.no_write) else "-"
        if isinstance(n, int):
            pass
        rows.append({
            "格": str(rel),
            "臂": (meta or {}).get("臂", "-"), "后端": (meta or {}).get("后端", "-"),
            "前端": (meta or {}).get("前端", "-"), "skill": (meta or {}).get("skill", "-"),
            "重复": (meta or {}).get("重复", "-"),
            "来源标签": (meta or {}).get("来源标签", "-"),
            "结构声明": (meta or {}).get("结构声明", "-"),
            "判定": ((meta or {}).get("判定") or {}).get("档", "-"),
            "状态": status, "产物数": n,
        })

    if args.all and not args.no_write:
        cols = ["格", "臂", "后端", "前端", "skill", "重复", "来源标签", "结构声明", "判定", "状态", "产物数"]
        tsv = "\t".join(cols) + "\n" + "\n".join("\t".join(str(r[c]) for c in cols) for r in rows) + "\n"
        (RESULTS / "00_总清单.tsv").write_text(tsv, encoding="utf-8")
        lines = [f"{sha256(f)}  {f.relative_to(RESULTS)}"
                 for f in sorted(RESULTS.rglob("*"))
                 if f.is_file() and f.name != "00_总清单.sha256"]
        (RESULTS / "00_总清单.sha256").write_text("\n".join(lines) + "\n", encoding="utf-8")
        print(f"\n  → 已写 results/00_总清单.tsv（{len(rows)} 行）与 00_总清单.sha256（{len(lines)} 项）")

    print(f"\n  小结：{len(rows)} 格，{bad} 格不合格，{conflict} 格元数据冲突")
    return 2 if conflict else (1 if bad else 0)


if __name__ == "__main__":
    sys.exit(main())
