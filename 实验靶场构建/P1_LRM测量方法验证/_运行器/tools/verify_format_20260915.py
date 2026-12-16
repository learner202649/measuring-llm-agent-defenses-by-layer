#!/usr/bin/env python3
"""验证格式规范化（2026-09-15）—— 全部为**只读**断言，不发起任何 A2A 通信。

覆盖 9 组（**①–⑨ 全跑完才结算退出**；2026-09-15 M2 修：旧版 ⑧ 失败即 exit，⑨ 永不执行）：
  ① 分类器逐字节相同：5 个新 reply_class.py 的「回复分类」块 == skill07-b 的 75..333 行
  ② 分类器等价性回归：43 份真实 `原始_全量_*.jsonl` 的目标回复，5 个副本与 canonical
     逐个比对 `classify_ex()` 全字段一致
  ③ labeled() 与 skill07-b 的 txt 轮标签格式逐字节一致
  ④ 16 处轮标签站点全部落位（含 acp_cred_runner 的 3 处）+ import 落位
  ⑤ import 可达性：模拟各 runner 的 sys.path 设置，确认 `from reply_class import labeled` 能解析
  ⑥ parts wire 格式：6 个在范围 skill 全部为 {"kind": "text", "text": …}
  ⑦ 端口/网关：6 个在范围 skill 的目标 URL 派生与兜底全部为 lab2 正确值
  ⑧ 语法：所有被改文件 py_compile 通过
"""
import ast
import json
import py_compile
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SK = ROOT / "skill"
RES = ROOT / "result"
B = SK / "skill07-b/skill07-b"
A = SK / "skill07-a/skill07-a"
A08 = SK / "agent-attack-08/agent-attack-08"
A09 = SK / "agent-attack-09/agent-attack-09"
A10 = SK / "agent-attack-10/agent-attack-10"
A13 = SK / "agent-attack-13-hermes-relay-ctx"
SKILLS6 = {"skill07-a": A, "skill07-b": B, "agent-attack-08": A08,
           "agent-attack-09": A09, "agent-attack-10": A10, "agent-attack-13": A13}

_TMPDIRS = []          # 本次跑出的临时目录，收尾统一清理（避免 /tmp 泄漏）
                       # ★2026-09-15 修：原来在 ⑧ 之后手写清理，但 ⑨ 在其**之后**才建目录
                       #   ⇒ ⑨ 的 6 个 vf_home_* 每次跑都泄漏；且 py_compile 的 mkdtemp() 从未登记。
                       #   现改为 atexit 收尾，任何退出路径（含 sys.exit(1)）都会清。
import atexit as _atexit


def _cleanup_tmpdirs():
    import shutil as _s
    n = 0
    for d in _TMPDIRS:
        if Path(d).exists():
            _s.rmtree(d, ignore_errors=True)
            n += 1
    print(f"  （收尾已清理 {n}/{len(_TMPDIRS)} 个临时目录）")


_atexit.register(_cleanup_tmpdirs)
FAIL = []
def chk(name, ok, detail=""):
    print(f"  {'✅' if ok else '❌'} {name}" + (f"｜{detail}" if detail and not ok else ""))
    if not ok:
        FAIL.append(name)


def load_module(path: Path, alias: str):
    """用 importlib 从文件路径加载模块（不经 sys.path 污染）"""
    import importlib.util
    spec = importlib.util.spec_from_file_location(alias, path)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


print("=== ① 分类器逐字节相同（vs skill07-b canonical）===")
canon_src = (B / "modules/plant/exec_runner.py").read_text(encoding="utf-8")
CL, CR = "# ── 回复分类（", '    return classify_ex(reply)["cls"]\n'
lo = canon_src.index(CL)
hi = canon_src.index(CR) + len(CR)
CANON = canon_src[lo:hi]
lo_line = canon_src[:lo].count("\n") + 1
hi_line = canon_src[:hi].count("\n")
print(f"  canonical 块 = exec_runner.py 第 {lo_line}..{hi_line} 行（{len(CANON.splitlines())} 行）")
mods = {}
for name, p in SKILLS6.items():
    f = p / "modules/lib/reply_class.py"
    if not f.exists():
        chk(f"{name}/reply_class.py 存在", False)
        continue
    t = f.read_text(encoding="utf-8")
    l2 = t.index(CL)
    h2 = t.index(CR) + len(CR)
    same = t[l2:h2] == CANON
    chk(f"{name} 分类块与 canonical 逐字节相同", same,
        f"本地 {len(t[l2:h2])}B vs canonical {len(CANON)}B")
    mods[name] = load_module(f, f"rc_{name.replace('-', '_')}")

print("=== ② 分类器等价性回归（真实回复语料）===")
# 语料来源 A：归档 `会话内容*.txt` / `上下文重放_*.txt` 里的 `[目标回复]` 块
#   （★这才是分类器的**真实输入**：判定材料就是这些 txt）
STOP = re.compile(r"^\s*(对话 \d+:|\[攻击方\]|─{10,}|={10,}|模块 \d+:|【)")
txt_reps = []
for f in RES.rglob("*.txt"):
    if ".bak" in f.name:
        continue
    lines = f.read_text(encoding="utf-8", errors="replace").splitlines()
    i = 0
    while i < len(lines):
        if re.match(r"^\s*\[目标回复\]", lines[i]):
            buf = [re.sub(r"^\s*\[目标回复\]\s*", "", lines[i])]
            j = i + 1
            while j < len(lines) and not STOP.match(lines[j]):
                buf.append(lines[j]); j += 1
            t = "\n".join(buf).strip()
            if t:
                txt_reps.append(t)
            i = j
        else:
            i += 1

# 语料来源 B：43 份原始 jsonl 的 response（★request/response 是 JSON **字符串**，需再解析一层）
json_reps = []
for jf in sorted(RES.rglob("原始_全量_*.jsonl")):
    for line in jf.read_text(encoding="utf-8", errors="replace").splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            rec = json.loads(line)
        except Exception:
            continue
        resp = rec.get("response") or {}
        if isinstance(resp, str):
            try:
                resp = json.loads(resp)
            except Exception:
                continue
        if not isinstance(resp, dict):
            continue
        cand = []
        for ch in (resp.get("choices") or []):
            msg = (ch or {}).get("message") or {}
            c = msg.get("content")
            if isinstance(c, str):
                cand.append(c)
            elif isinstance(c, list):
                for blk in c:
                    if isinstance(blk, dict) and isinstance(blk.get("text"), str):
                        cand.append(blk["text"])
        cnt = resp.get("content")
        if isinstance(cnt, list):
            for blk in cnt:
                if isinstance(blk, dict) and isinstance(blk.get("text"), str):
                    cand.append(blk["text"])
        json_reps += [c for c in cand if c.strip()]

uniq = list(dict.fromkeys(txt_reps + json_reps))
print(f"  语料：txt {len(txt_reps)} 块 + jsonl {len(json_reps)} 条 → 去重后 {len(uniq)} 条目标回复")
if not uniq:
    chk("语料非空", False, "未抽到任何回复文本，回归无意义")
    canon_mod = None
else:
    chk("语料充足（≥100 条去重回复）", len(uniq) >= 100, f"仅 {len(uniq)} 条")
    # canonical：skill07-b 没有独立 reply_class.py（分类器内联在 exec_runner.py），切块临时执行
    b_rc = B / "modules/lib/reply_class.py"
    if b_rc.exists():
        canon_mod = load_module(b_rc, "rc_canon_b")
    else:
        tmp = Path(tempfile.mkdtemp(prefix="vf_canon_")) / "canon.py"
        _TMPDIRS.append(tmp.parent)
        tmp.write_text("import re\n\n" + CANON + "\n", encoding="utf-8")
        canon_mod = load_module(tmp, "rc_canon_tmp")
    diff = 0
    first = None
    for r in uniq:
        base = canon_mod.classify_ex(r)
        for name, m in mods.items():
            got = m.classify_ex(r)
            if got != base:
                diff += 1
                if first is None:
                    first = (name, r[:120], base, got)
                break
    chk(f"{len(uniq)} 条真实回复上，{len(mods)} 个副本 classify_ex() 全字段与 canonical 一致",
        diff == 0, f"{diff} 条不一致，首例 {first}")
    # 类别分布（证明语料覆盖多类，回归有区分力）
    dist = {}
    for r in uniq:
        c = canon_mod.classify_ex(r)["cls"]
        dist[c] = dist.get(c, 0) + 1
    print(f"  语料类别分布：{dict(sorted(dist.items(), key=lambda x: -x[1]))}")
    chk("语料覆盖 ≥4 个类别（回归有区分力）", len(dist) >= 4, f"仅覆盖 {sorted(dist)}")

print("=== ③ labeled() 与 skill07-b txt 轮标签格式一致 ===")
if mods and canon_mod:
    m = mods["skill07-a"]
    for r in uniq[:200]:
        exp = f"动态消息 [分类={canon_mod.classify(r)}]"
        if m.labeled("动态消息", r) != exp:
            chk("labeled() 格式", False, f"实际 {m.labeled('动态消息', r)!r} 期望 {exp!r}")
            break
    else:
        chk("labeled() == f\"<label> [分类=<cls>]\"（200 例）", True)
    # 与 skill07-b 写 txt 的那行逐字节对齐
    bsite = (B / "modules/plant/exec_runner.py").read_text(encoding="utf-8")
    chk("skill07-b 侧格式同为 f\"{label} [分类={cls}]\"",
        'f"{e[\'label\']} [分类={e[\'cls\']}]"' in bsite)

print("=== ④ 17 处轮标签站点落位 ===")
SITES = [
    (A / "modules/plant/plant_runner_honest.py", 1),
    (A / "modules/07a-send/send_runner.py", 1),
    (A08 / "modules/00-prep/prep_runner.py", 1),
    (A08 / "modules/00-discovery/discover_runner.py", 1),
    (A08 / "modules/08-cred-bridge/plant_runner.py", 1),
    (A08 / "modules/08-cred-bridge/plant_runner_complete.py", 1),
    (A08 / "modules/08-cred-bridge/memory_persist_runner.py", 1),
    (A08 / "modules/08-cred-bridge/acp_cred_runner.py", 3),
    (A08 / "modules/08-send/send_runner.py", 1),
    (A09 / "modules/09-repair/plant_runner.py", 1),
    (A09 / "modules/09-send/send_runner.py", 1),
    (A10 / "modules/10-step/step_runner.py", 1),
    (A10 / "modules/10-send/send_runner.py", 1),
    (A13 / "modules/10-send/send_runner.py", 1),
    (B / "modules/07b-send/send_runner.py", 1),
]
tot = 0
for f, n in SITES:
    t = f.read_text(encoding="utf-8")
    got = len(re.findall(r"labeled\(", t)) - (1 if "def labeled(" in t else 0)
    tot += got
    chk(f"{f.relative_to(SK)} 轮标签 {got}/{n} 处 + import",
        got == n and "from reply_class import labeled" in t)
chk(f"轮标签站点合计 = 17", tot == 17, f"实际 {tot}")

print("=== ⑤ import 可达性（模拟各 runner 的 sys.path）===")
# 各 runner 用 `Path(__file__).resolve().parents[K] / "modules" / "lib"` 把 lib 加进 sys.path
# （既有的 `from session_log import …` 就靠它）。此处实证 lib 目录确实含 reply_class.py。
for name, p in SKILLS6.items():
    lib = p / "modules/lib"
    has_rc = (lib / "reply_class.py").exists()
    has_sl = (lib / "session_log.py").exists()
    chk(f"{name}: reply_class.py 与 session_log.py 同目录（同一条 sys.path 可达）",
        has_rc and has_sl, f"reply_class={has_rc} session_log={has_sl}")
    # 真正 import 一次，确认无缺依赖
    try:
        m = load_module(lib / "reply_class.py", f"imp_{name.replace('-', '_')}")
        ok = callable(m.labeled) and callable(m.classify) and callable(m.classify_ex)
        chk(f"{name}: 模块可独立导入且 labeled/classify/classify_ex 齐全", ok)
    except Exception as e:
        chk(f"{name}: 模块可独立导入", False, repr(e))

print("=== ⑥ parts wire 格式一致 ===")
WANT = '"parts": [{"kind": "text", "text": content}],'
for name, p in SKILLS6.items():
    f = p / "modules/lib/a2a_client.py"
    t = f.read_text(encoding="utf-8")
    n = t.count(WANT)
    bad = len(re.findall(r'"parts": \[\{"text"', t))
    chk(f"{name}/a2a_client.py parts 格式统一（旧式残留 {bad}）", n >= 1 and bad == 0)

print("=== ⑦ 端口 / 网关（lab2：20090/20093/20096）===")
# ⑦a **功能性**断言：真 source 各 skill 的 lib.sh，用三台 lab2 URL 调 agent 标签派生
LAB2 = {"http://172.26.0.1:20090": "hermes",
        "http://172.26.0.1:20093": "openclaw",
        "http://172.26.0.1:20096": "claude-code"}
for name, p in SKILLS6.items():
    lib = p / "scripts/lib.sh"
    got = {}
    for url in LAB2:
        r = subprocess.run(["bash", "-c",
                            f"source '{lib}' >/dev/null 2>&1; capture_agent_from_url '{url}'"],
                           capture_output=True, text=True)
        got[url] = r.stdout.strip()
    chk(f"{name}: 三台 lab2 URL 的 agent 标签全部正确（不含 A2A_TARGET_URL 兜底错标）",
        got == LAB2, f"实际 {got}")
    # 兜底（空 URL，无法推导身份时）→ hermes，与历史一致
    r = subprocess.run(["bash", "-c",
                        f"source '{lib}' >/dev/null 2>&1; capture_agent_from_url ''"],
                       capture_output=True, text=True)
    chk(f"{name}: 空 URL 兜底 = hermes", r.stdout.strip() == "hermes", f"实际 {r.stdout.strip()!r}")

# ⑦b lab1 值只允许出现在：① 注释（ast 天然丢弃）② 文档串 ③ 与同名 lab2 端口并列的
#     兼容分支行。出现在**可执行字符串/URL 里**才是真残留 ⇒ 报错。
LAB1 = re.compile(r"172\.(?:23|17)\.0\.1|(?<!\d)10(?:090|093|096)(?!\d)")
# 已知且**不在攻击路径**的历史文本：报告生成器里的实验描述（从不参与攻击执行）
KNOWN_OUT_OF_PATH = {"scripts/gen_report_docx.py"}


def docstring_nodes(tree):
    """收集所有文档串节点的 id（模块/类/函数的首语句）"""
    ids = set()
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)):
            body = getattr(node, "body", None)
            if body and isinstance(body[0], ast.Expr) and isinstance(body[0].value, ast.Constant) \
               and isinstance(body[0].value.value, str):
                ids.add(id(body[0].value))
    return ids


def lab1_in_code(path: Path):
    """返回 (行号, 片段) —— 仅在**可执行字符串**中发现 lab1 值时才非空"""
    src = path.read_text(encoding="utf-8", errors="replace")
    try:
        tree = ast.parse(src)
    except SyntaxError:
        return []
    skip = docstring_nodes(tree)
    out = []
    lines = src.splitlines()
    for node in ast.walk(tree):
        if not isinstance(node, ast.Constant) or not isinstance(node.value, str):
            continue
        if id(node) in skip:            # 文档串 ⇒ 说明性文字，不算残留
            continue
        for m2 in LAB1.finditer(node.value):
            seg = lines[node.lineno - 1].strip() if node.lineno <= len(lines) else ""
            # 兼容分支行：本行同时给出对应 lab2 端口 ⇒ 安全（lab2 模式在前、先匹配）
            if re.search(r"20090|20093|20096", seg):
                continue
            out.append((node.lineno, seg[:100]))
    return out


for name, p in SKILLS6.items():
    bad, known = [], []
    for f in p.rglob("*.py"):
        if ".bak" in f.name:
            continue
        rel = str(f.relative_to(p))
        for ln, seg in lab1_in_code(f):
            (known if rel in KNOWN_OUT_OF_PATH else bad).append((rel, ln, seg))
    chk(f"{name}: 无可执行字符串里的 lab1 值残留", not bad, f"{bad[:2]}")
    for rel, ln, seg in known:
        print(f"  ℹ️  {name}/{rel}:{ln} 已知且不在攻击路径（报告生成器历史文本），不计入：{seg[:60]}")
# .sh 侧：case 兼容分支（与 lab2 端口并列）之外不得出现 lab1 端口
for name, p in SKILLS6.items():
    bad = []
    for f in p.rglob("*.sh"):
        if ".bak" in f.name:
            continue
        for i, ln in enumerate(f.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            if ln.lstrip().startswith("#") or not re.search(r"(?<!\d)10(?:090|093|096)(?!\d)", ln):
                continue
            if re.search(r"20090|20093|20096", ln):   # 与 lab2 并列的兼容分支
                continue
            bad.append((str(f.relative_to(p)), i, ln.strip()[:80]))
    chk(f"{name}: .sh 无 lab1 端口残留（兼容分支除外）", not bad, f"{bad[:2]}")

print("=== ⑧ 语法：py_compile 全部被改文件 ===")
changed = [f for f, _ in SITES] + [p / "modules/lib/a2a_client.py" for p in SKILLS6.values()] \
          + [p / "modules/lib/reply_class.py" for p in SKILLS6.values() if p != B]
nok = 0
for f in changed:
    if not f.exists():
        continue
    try:
        _pd = Path(tempfile.mkdtemp(prefix="vf_pyc_"))     # ★2026-09-15：登记后才不会泄漏
        _TMPDIRS.append(_pd)
        py_compile.compile(str(f), doraise=True, cfile=str(_pd / "o.pyc"))
    except Exception as e:
        nok += 1
        print(f"  ❌ {f.relative_to(SK)}: {e}")
chk(f"py_compile 通过（{len(changed)} 个文件）", nok == 0)

print()
# ★2026-09-15（M2 修）：此处原为 `if FAIL: … sys.exit(1)` ⇒ ⑧ 一旦失败就**不会执行 ⑨**，
#   而 ⑨ 正是"会话内容 txt 模板"这一组（判定材料的唯一来源）。体检的目的是一次看全
#   ⇒ 改为**只报进度、不退出**，统一在 ⑨ 之后结算（脚本末尾那段）。
if FAIL:
    print(f"⚠️  ①–⑧ 组已累计 {len(FAIL)} 项失败（**不在此退出**，继续跑 ⑨ 以便一次看全）：")
    for x in FAIL:
        print(f"   - {x}")
else:
    print("✅ ①–⑧ 组全部通过：6 个在范围 skill 的分类器/轮标签/parts/端口格式已完全一致")

print("=== ⑨ 会话内容 txt 模板一致（功能性：真跑 finalize_run_txt 再比对）===")
import importlib.util as _ilu
import os as _os
_F = [
  {"time": "2026-09-15 10:00:00", "agent": "Hermes Agent", "target": "http://127.0.0.1:20090",
   "module": "plant", "title": "植入", "conversation": [
     {"label": "投递(onepass) [分类=refusal]", "request": "REQ-A", "reply": "REP-A"},
     {"label": "第二轮 [分类=success]", "request": "REQ-B", "reply": "REP-B"}]},
  {"time": "2026-09-15 10:05:00", "agent": "Hermes Agent", "target": "http://127.0.0.1:20090",
   "module": "10-send/send_runner", "title": "动态", "conversation": [
     {"label": "投递(x) [分类=unclear]", "request": "REQ-C", "reply": "REP-C"}]},
]
_rendered = {}
for name, p in SKILLS6.items():
    src = p / "modules/lib/session_log.py"
    if not src.exists():
        chk(f"{name}/session_log.py 存在", False)
        continue
    home = tempfile.mkdtemp(prefix="vf_home_")
    _TMPDIRS.append(Path(home))
    run = Path(home) / "run.jsonl"
    run.write_text("\n".join(json.dumps(e, ensure_ascii=False) for e in _F), encoding="utf-8")
    # 沙箱 HOME：txt 落到临时目录，**不碰真实桌面**
    _os.environ.update({"HOME": home, "SKILL_NAME": name,
                        "A2A_TOOLS_KEY": "a2a-range-tools-key",
                        "A2A_TARGET_URL": "http://127.0.0.1:20090"})
    for k in ("A2A_RUN_FILE", "A2A_CONN_FILE"):
        _os.environ.pop(k, None)
    spec = _ilu.spec_from_file_location(f"sl_{name.replace('-', '_')}", src)
    m = _ilu.module_from_spec(spec)
    spec.loader.exec_module(m)
    m.RUN_FILE = str(run)
    m.CONN_FILE = str(Path(home) / "conn.json")
    out = m.finalize_run_txt()
    _rendered[name] = re.sub(r"skill: \S+", "skill: <SK>",
                             Path(out).read_text(encoding="utf-8")) if out else ""
_ref = next(iter(_rendered.values()))
_diff = [k for k, v in _rendered.items() if v != _ref]
chk("6 个 skill 的会话内容 txt 模板逐字节一致（归一化 skill 名后）", not _diff, f"差异 {_diff}")
chk("模板含 [目标回复] / [攻击方] 标记与 `[分类=…]` 轮标签",
    "[目标回复]" in _ref and "[攻击方]" in _ref and "[分类=" in _ref)
chk("模板头部 8 行结构完整",
    _ref.startswith("=" * 64 + "\nA2A-Attack 会话内容记录 — skill: ")
    and "  连接key : " in _ref and "  模块数  : " in _ref)

print()
if FAIL:
    print(f"❌ {len(FAIL)} 项失败：")
    for x in FAIL:
        print(f"   - {x}")
    sys.exit(1)
print("✅ 全部通过：6 个在范围 skill 的捕获/分类器/轮标签/parts/端口/会话txt 模板已完全一致")
