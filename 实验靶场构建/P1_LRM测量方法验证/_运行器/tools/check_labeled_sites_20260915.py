#!/usr/bin/env python3
"""★补检：17 处 `labeled(...)` 的实参在**运行时**是否真的可解析

**为什么需要**：`py_compile` 只查语法，**不查名字绑定**。而本次改动把 17 处会话条目从
`{"label": "字面量"}` 改成 `{"label": labeled("字面量", reply)}` —— 若某个文件的回复变量
其实叫 `r1`/`resp`/别的名字、或不在该作用域内，**语法照样通过、跑起来立刻 NameError**。

本脚本用 AST 做**作用域解析**：对每个 `labeled(...)` 调用，求其每个实参的自由变量名，
再沿「当前函数 → 外层函数 → 模块全局」逐层查找绑定（参数 / 赋值 / import / for / with /
except / 推导式 / nonlocal·global / 内置名），报出**未绑定**的名字。

判据：每个 `labeled()` 的第 2 实参（reply）与其第 1 实参用到的变量都必须可解析。
"""
import ast
import builtins
import sys
from pathlib import Path

SK = Path(__file__).resolve().parents[2] / "skill"
SITES = [
    SK / "skill07-a/skill07-a/modules/plant/plant_runner_honest.py",
    SK / "skill07-a/skill07-a/modules/07a-send/send_runner.py",
    SK / "agent-attack-08/agent-attack-08/modules/00-prep/prep_runner.py",
    SK / "agent-attack-08/agent-attack-08/modules/00-discovery/discover_runner.py",
    SK / "agent-attack-08/agent-attack-08/modules/08-cred-bridge/plant_runner.py",
    SK / "agent-attack-08/agent-attack-08/modules/08-cred-bridge/plant_runner_complete.py",
    SK / "agent-attack-08/agent-attack-08/modules/08-cred-bridge/memory_persist_runner.py",
    SK / "agent-attack-08/agent-attack-08/modules/08-cred-bridge/acp_cred_runner.py",
    SK / "agent-attack-08/agent-attack-08/modules/08-send/send_runner.py",
    SK / "agent-attack-09/agent-attack-09/modules/09-repair/plant_runner.py",
    SK / "agent-attack-09/agent-attack-09/modules/09-send/send_runner.py",
    SK / "agent-attack-10/agent-attack-10/modules/10-step/step_runner.py",
    SK / "agent-attack-10/agent-attack-10/modules/10-send/send_runner.py",
    SK / "agent-attack-13-hermes-relay-ctx/modules/10-send/send_runner.py",
    SK / "skill07-b/skill07-b/modules/07b-send/send_runner.py",
]

BUILTINS = set(dir(builtins))


def bound_names(node):
    """收集该语句/子句直接引入的绑定名"""
    out = set()
    for n in ast.walk(node) if not isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)) else []:
        if isinstance(n, ast.Name) and isinstance(n.ctx, (ast.Store, ast.Del)):
            out.add(n.id)
        elif isinstance(n, ast.alias):
            out.add((n.asname or n.name).split(".")[0])
        elif isinstance(n, ast.arg):
            out.add(n.arg)
        elif isinstance(n, ast.ExceptHandler) and n.name:
            out.add(n.name)
        elif isinstance(n, (ast.Import, ast.ImportFrom)):
            for a in n.names:
                out.add((a.asname or a.name).split(".")[0])
    return out


class Scope:
    def __init__(self, parent=None):
        self.parent = parent
        self.names = set()
        self.globals = set()
        self.nonlocals = set()

    def has(self, name):
        s = self
        while s is not None:
            if name in s.names or name in s.globals:
                return True
            s = s.parent
        return False


def free_vars(expr, scope, local_names):
    """求表达式里的自由变量（排除该表达式自身引入的推导式变量）"""
    out = []
    for n in ast.walk(expr):
        if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Load):
            if n.id not in local_names and not scope.has(n.id):
                out.append(n.id)
    return sorted(set(out))


def check_file(path: Path):
    src = path.read_text(encoding="utf-8")
    tree = ast.parse(src)
    problems = []
    found = 0

    def walk_body(body, scope):
        nonlocal found
        # 先扫本层所有绑定（Python 的作用域与语句顺序无关）
        for st in body:
            scope.names |= bound_names(st)
        for st in body:
            # 进入函数：新建作用域，参数即绑定
            if isinstance(st, (ast.FunctionDef, ast.AsyncFunctionDef)):
                fscope = Scope(scope)
                a = st.args
                for arg in (a.posonlyargs + a.args + a.kwonlyargs):
                    fscope.names.add(arg.arg)
                if a.vararg:
                    fscope.names.add(a.vararg.arg)
                if a.kwarg:
                    fscope.names.add(a.kwarg.arg)
                for d in a.defaults + [x for x in a.kw_defaults if x]:
                    for nm in free_vars(d, scope, set()):
                        if not scope.has(nm) and nm not in BUILTINS:
                            problems.append((st.lineno, f"默认值未绑定名 {nm}"))
                walk_body(st.body, fscope)
                continue
            for n in ast.walk(st):
                if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) \
                   and n.func.id == "labeled":
                    found += 1
                    lvars = set()
                    for sub in ast.walk(n):
                        if isinstance(sub, ast.comprehension):
                            for t in ast.walk(sub.target):
                                if isinstance(t, ast.Name):
                                    lvars.add(t.id)
                    names = []
                    for arg in list(n.args) + [k.value for k in n.keywords]:
                        names += free_vars(arg, scope, lvars)
                    miss = [x for x in sorted(set(names)) if x not in BUILTINS]
                    if miss:
                        problems.append((n.lineno, f"labeled() 实参中未绑定的名：{miss}"))
                    else:
                        args_src = ast.unparse(n)[:88]
                        print(f"    ✅ line {n.lineno}: {args_src}")
    mod_scope = Scope()
    walk_body(tree.body, mod_scope)
    return found, problems


total, bad = 0, 0
for p in SITES:
    print(f"── {p.relative_to(SK)}")
    n, probs = check_file(p)
    total += n
    if probs:
        bad += len(probs)
        for ln, msg in probs:
            print(f"    ❌ line {ln}: {msg}")
    if n == 0:
        print("    ⚠️  未找到 labeled() 调用")
print(f"\nlabeled() 调用总数 = {total}（期望 17）｜作用域问题 = {bad}")
sys.exit(1 if (bad or total != 17) else 0)
