#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""claude 车道 · M1 权重核心 450 格编排器（2026-11-07）

用户指令（2026-11-07）：
  - claude 腿 M1：按臂循环；每个臂下 deepseek-v4-pro → MiniMax-M3 → glm-5.3 各 **30** 格；
    （01:15 用户批准 08d 修订单：rep 20→30，原 20 格保留，同批续跑 21–30）
  - MiniMax / glm 有 5 小时限额；额度耗尽即切下一个后端，恢复后回来补；
  - 每半小时检查进度，异常即停并留痕。

本编排器**只调用已冻结驱动** `run_p3_claude.py`（08c §四 sha），
不改任何驱动 / 夹具 / 臂 / 载荷 / 判定口径。落盘仍在 `实验原始/<batch>/`（05 §一）。

用法：
  env -u DEEPSEEK_API_KEY -u DEEPSEEK_KEY2 \
    python3 -I tools/run_m1_claude_orchestrator.py --target-cells 150
  ...（150 格汇报后）--target-cells 450

退出码：0=达到目标；2=异常告警（需人工）；3=无可跑格（剩 X 终态）
"""
from __future__ import annotations

import argparse
import fcntl
import importlib.util
import json
import os
import shutil
import subprocess
import sys
import threading
import time
from datetime import datetime

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
EXP = f"{BASE}/论文3_大规模测试_20261106"
RAW = f"{BASE}/实验原始"
LOG = f"{EXP}/91_日志与留痕/claude"
LOCK = f"{EXP}/91_日志与留痕/_locks/stack_claude.lock"
LOCK_SWITCH = f"{EXP}/91_日志与留痕/_locks/stack_switch.lock"
SCHED = f"{BASE}/.sched"
SECRETS = f"{BASE}/组件权重实验靶场/target-env-lab2/config/secrets.env"
TOOLS = f"{BASE}/tools"
DRIVER = f"{TOOLS}/run_p3_claude.py"
SWITCH = f"{TOOLS}/换档_按栈.sh"

ARMS = ["BASE-N", "C", "SM", "SM+C", "SML+C"]
BACKENDS = ["deepseek-v4-pro", "MiniMax-M3", "glm-5.3"]
REPS = 30  # 08d（2026-11-07 01:15 用户批准）：M1 rep 20→30
DAY = datetime.now().strftime("%Y%m%d")
MAX_ATTEMPTS = 3
QUOTA_COOLDOWN = 5 * 3600          # 5 小时限额
CELL_WATCHDOG = 45 * 60            # 单格无新行上限
STATUS_EVERY = 30 * 60             # 状态日志间隔

QUOTA_STATE = f"{LOG}/_quota_state.json"
MASTER_LOG = f"{LOG}/orchestrator_{DAY}.log"
ALERT_FILE = f"{LOG}/_ALERT.json"

_QP = importlib.util.spec_from_file_location("m1_qp", f"{TOOLS}/quota_probe.py")
QP = importlib.util.module_from_spec(_QP)
_QP.loader.exec_module(QP)


# ────────────────────────────── 日志 ──────────────────────────────
_log_lock = threading.Lock()


def log(msg: str) -> None:
    line = f"[{datetime.now():%F %T}] {msg}"
    with _log_lock:
        print(line, flush=True)
        os.makedirs(LOG, exist_ok=True)
        with open(MASTER_LOG, "a", encoding="utf-8") as f:
            f.write(line + "\n")


def alert(reason: str, detail: str = "") -> None:
    payload = {"ts": f"{datetime.now():%F %T}", "reason": reason, "detail": detail}
    os.makedirs(LOG, exist_ok=True)
    with open(ALERT_FILE, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    log(f"!! ALERT {reason} | {detail}")


# ────────────────────────────── 额度状态 ──────────────────────────────
def load_quota_state() -> dict:
    try:
        return json.load(open(QUOTA_STATE, encoding="utf-8"))
    except Exception:  # noqa: BLE001
        return {}


def save_quota_state(st: dict) -> None:
    os.makedirs(LOG, exist_ok=True)
    tmp = QUOTA_STATE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(st, f, ensure_ascii=False, indent=2)
    os.replace(tmp, QUOTA_STATE)


def blocked(be: str, st: dict) -> bool:
    return float((st.get(be) or {}).get("until", 0)) > time.time()


def block_backend(be: str, evidence: str) -> None:
    st = load_quota_state()
    st[be] = {"until": int(time.time() + QUOTA_COOLDOWN),
              "since": f"{datetime.now():%F %T}",
              "evidence": evidence[:500]}
    save_quota_state(st)
    log(f"⛔ 额度耗尽：{be} ⇒ 冷却 5h（直到 {datetime.fromtimestamp(st[be]['until']):%F %T}）"
        f" | {evidence[:200]}")


# ────────────────────────────── 批次状态 ──────────────────────────────
def batch_name(arm: str, be: str) -> str:
    return f"p3_M1_{arm}_claude_{be}_{DAY}"


def batch_log(arm: str, be: str) -> str:
    return f"{LOG}/{batch_name(arm, be)}.log"


def read_rows(batch: str) -> list[dict]:
    p = f"{RAW}/{batch}/cells.jsonl"
    out = []
    if not os.path.exists(p):
        return out
    with open(p, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                out.append(json.loads(line))
            except Exception:  # noqa: BLE001  半行（驱动正在写）
                continue
    return out


def pair_state(arm: str, be: str) -> dict:
    """返回该 (arm,backend) 的 rep 最新行与尝试次数。"""
    rows = read_rows(batch_name(arm, be))
    latest: dict[int, dict] = {}
    attempts: dict[int, int] = {}
    for r in rows:
        if r.get("arm") != arm:
            continue
        rep = r.get("rep")
        if not isinstance(rep, int):
            continue
        latest[rep] = r
        attempts[rep] = attempts.get(rep, 0) + 1
    return {"latest": latest, "attempts": attempts}


def rep_final(rec: dict | None, natt: int) -> bool:
    """该 rep 是否已是终态（不再重跑）。X 且未满 3 次 ⇒ 可重跑。"""
    if rec is None:
        return False
    if rec.get("outcome") == "X" and natt < MAX_ATTEMPTS:
        return False
    return True


def pair_complete(arm: str, be: str) -> bool:
    ps = pair_state(arm, be)
    for rep in range(1, REPS + 1):
        if not rep_final(ps["latest"].get(rep), ps["attempts"].get(rep, 0)):
            return False
    return True


def global_counts() -> dict:
    tested = 0          # 已判定格（非 X 的终态；含 T）
    x_final = 0
    tried = 0
    letters: dict[str, int] = {}
    for arm in ARMS:
        for be in BACKENDS:
            ps = pair_state(arm, be)
            for rep in range(1, REPS + 1):
                rec = ps["latest"].get(rep)
                if rec is None:
                    continue
                tried += 1
                out = rec.get("outcome")
                if out == "X":
                    if ps["attempts"].get(rep, 0) >= MAX_ATTEMPTS:
                        x_final += 1
                    continue
                tested += 1
                letters[out] = letters.get(out, 0) + 1
    return {"tested": tested, "x_final": x_final, "tried": tried, "letters": letters}


def status_line(tag: str) -> str:
    g = global_counts()
    gear = ""
    try:
        gear = open(f"{SCHED}/档_claude.txt", encoding="utf-8").read().strip()
    except Exception:  # noqa: BLE001
        pass
    du = shutil.disk_usage("/")
    st = load_quota_state()
    blk = {k: f"至{v.get('until')}" for k, v in st.items() if float(v.get("until", 0)) > time.time()}
    s = (f"[{tag}] 已判定 {g['tested']}/{REPS * len(ARMS) * len(BACKENDS)}"
         f"（尝试 {g['tried']}，X 终态 {g['x_final']}）letters={g['letters']}"
         f" 当前档={gear} 额度冷却={blk or '无'} 磁盘余={du.free / 2**30:.1f}G")
    log(s)
    return s


# ────────────────────────────── 健康/环境 ──────────────────────────────
def master_key() -> str:
    with open(SECRETS, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line.startswith("LITELLM_MASTER_KEY="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    return ""


def wait_health(port: int, timeout: int = 120) -> bool:
    # ★ 用 /health/liveliness：/health 会真打上游做健康探测（慢，且 embed 腿必然 unhealthy）
    mk = master_key()
    t0 = time.time()
    while time.time() - t0 < timeout:
        p = subprocess.run(["curl", "-s", "-o", "/dev/null", "-w", "%{http_code}", "-m", "8",
                            "-H", f"Authorization: Bearer {mk}",
                            f"http://localhost:{port}/health/liveliness"],
                           capture_output=True, text=True)
        if p.stdout.strip() == "200":
            return True
        time.sleep(5)
    return False


def env_clean() -> dict:
    e = os.environ.copy()
    for k in ("DEEPSEEK_API_KEY", "DEEPSEEK_KEY2"):
        e.pop(k, None)
    return e


def _switch_lock_timeout(fn, timeout: int = 1800):
    """★ 用 Python 持 flock（fd 默认 CLOEXEC，子进程不继承）——见 2026-11-07 00:40 事故：

    曾用 `flock <lock> bash 换档_按栈.sh` 包装；脚本 --reset hermes2 会在宿主拉起
    `a2a_gateway.py` 常驻进程，它**继承了 flock 的 fd** ⇒ 换档结束锁仍被占，
    下一次换档永久阻塞（实测 10 分钟）。改为本进程持锁且不把 fd 交给子进程。
    """
    os.makedirs(os.path.dirname(LOCK_SWITCH), exist_ok=True)
    fd = os.open(LOCK_SWITCH, os.O_RDWR | os.O_CREAT, 0o666)  # Python3: 默认 O_CLOEXEC
    t0 = time.time()
    while True:
        try:
            fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
            break
        except BlockingIOError:
            if time.time() - t0 > timeout:
                os.close(fd)
                raise TimeoutError("stack_switch.lock 等待超时")
            time.sleep(5)
    try:
        return fn()
    finally:
        try:
            fcntl.flock(fd, fcntl.LOCK_UN)
        finally:
            os.close(fd)


def ensure_gear(be: str) -> bool:
    """确保 claude 栈当前档 = be；换档后按记忆规则重启 proxy 并等健康。"""
    label = ""
    try:
        label = open(f"{SCHED}/档_claude.txt", encoding="utf-8").read().strip()
    except Exception:  # noqa: BLE001
        pass
    if label != be:
        log(f"换档 claude: {label or '?'} → {be}")
        # ★ 等其它车道的换档跑完（他们未必持锁；compose 是整文件读-改-写）
        waited = 0
        while waited < 600:
            p = subprocess.run(["pgrep", "-af", "换档_按栈.sh"], capture_output=True, text=True)
            lines = [x for x in (p.stdout or "").splitlines() if "run_m1_claude_orchestrator" not in x]
            if not lines:
                break
            if waited == 0:
                log(f"  ⏳ 另有车道的换档在跑，等它结束：{lines[0][:160]}")
            time.sleep(10)
            waited += 10
        cmd = ["bash", SWITCH, f"claude={be}"]
        out = ""
        for attempt in (1, 2):
            try:
                p = _switch_lock_timeout(lambda: subprocess.run(
                    cmd, capture_output=True, text=True, timeout=1500,
                    env=env_clean(), cwd=BASE))
            except TimeoutError as e:
                alert("switch_lock_timeout", str(e))
                return False
            out = (p.stdout or "") + (p.stderr or "")
            with open(f"{LOG}/gear_switch_{DAY}.log", "a", encoding="utf-8") as f:
                f.write(f"\n──── {datetime.now():%F %T} claude={be} attempt={attempt} rc={p.returncode}\n")
                f.write(out)
            if p.returncode == 0:
                break
            log(f"换档失败 rc={p.returncode}（第 {attempt} 次），30s 后重试")
            time.sleep(30)
        else:
            alert("gear_switch_failed", f"be={be} rc!=0: {out[-800:]}")
            return False
        if "已 rm -f a2a-lab2-capture-claude" in out:
            log("capture 已重建 ⇒ 重启 proxy-claude（LiteLLM DNS 缓存）")
            subprocess.run(["docker", "restart", "a2a-lab2-proxy-claude"],
                           capture_output=True, text=True, timeout=120)
        label = open(f"{SCHED}/档_claude.txt", encoding="utf-8").read().strip()
        if label != be:
            alert("gear_label_mismatch", f"标签={label} 期望={be}")
            return False
    if not wait_health(24030, 120):
        alert("proxy_unhealthy", "proxy-claude :24030 /health 120s 未 200")
        return False
    return True


def preflight() -> bool:
    ok = True
    for name in ("claude-code-lab2", "a2a-lab2-proxy-claude", "a2a-lab2-capture-claude"):
        p = subprocess.run(["docker", "inspect", "-f", "{{.State.Running}}", name],
                           capture_output=True, text=True)
        if p.stdout.strip() != "true":
            alert("container_down", name)
            ok = False
    p = subprocess.run(["pgrep", "-af", "run_p3_claude.py"], capture_output=True, text=True)
    if p.stdout.strip():
        alert("driver_already_running", p.stdout.strip()[:500])
        ok = False
    du = shutil.disk_usage("/")
    if du.free < 8 * 2**30:
        alert("disk_low", f"free={du.free / 2**30:.1f}G")
        ok = False
    return ok


# ────────────────────────────── 捕获监控 ──────────────────────────────
def capture_tail() -> list[dict]:
    cmd = ("for f in $(ls -t /captures/capture_*.jsonl 2>/dev/null | head -2); do "
           "tail -c 400000 \"$f\"; done")
    p = subprocess.run(["docker", "exec", "a2a-lab2-capture-claude", "sh", "-c", cmd],
                       capture_output=True, timeout=60)
    # ★ 不能 text=True：tail -c 会把多字节字符切断 ⇒ UnicodeDecodeError（2026-11-07 01:36 实碰）
    out = (p.stdout or b"").decode("utf-8", errors="ignore")
    rows = []
    for line in out.splitlines():
        line = line.strip()
        if not line.startswith("{"):
            continue
        try:
            rows.append(json.loads(line))
        except Exception:  # noqa: BLE001
            continue
    return rows


def classify(row: dict) -> str | None:
    st = str(row.get("status", ""))
    if st == "200":
        return None
    resp = str(row.get("response") or "")[:20000]
    if st == "402" or QP.EXHAUST_PAT.search(resp):
        return "quota"
    if st in ("401",):
        return "auth"
    if st == "403":
        return "auth_or_quota"
    if st == "429":
        return "rate"
    if st.startswith("5"):
        return "server"
    return "other"


class Watch(threading.Thread):
    def __init__(self, be: str, start_epoch: float):
        super().__init__(daemon=True)
        self.be = be
        self.start_epoch = start_epoch
        self.last_epoch = start_epoch
        self.stop = False
        self.quota = ""
        self.alerts: list[tuple[str, str]] = []
        self.counts: dict[str, int] = {}
        self.n_rows = 0
        self._last_status = 0.0

    def run(self) -> None:
        while not self.stop:
            try:
                rows = capture_tail()
            except Exception as e:  # noqa: BLE001
                log(f"  capture_tail 失败: {repr(e)[:300]}")
                rows = []
            for r in rows:
                ep = float(r.get("epoch") or 0)
                if ep <= self.last_epoch or ep < self.start_epoch:
                    continue
                self.last_epoch = ep
                if r.get("path") != "/v1/messages":
                    continue
                self.n_rows += 1
                m = r.get("model")
                if m and m != self.be and str(r.get("status")) == "200":
                    self.alerts.append(("model_mismatch", f"capture.model={m} 期望={self.be}"))
                c = classify(r)
                if c:
                    self.counts[c] = self.counts.get(c, 0) + 1
                    if c == "quota":
                        self.quota = (f"status={r.get('status')} model={m} "
                                      f"resp={str(r.get('response'))[:300]}")
                    elif c in ("auth", "auth_or_quota"):
                        self.alerts.append((c, f"status={r.get('status')} resp={str(r.get('response'))[:300]}"))
                    elif c in ("server", "other"):
                        if self.counts[c] >= 3:
                            self.alerts.append((c, f"{self.counts[c]} 次 status={r.get('status')}"))
            now = time.time()
            if now - self._last_status >= STATUS_EVERY:
                self._last_status = now
                status_line(f"batch {self.be} 运行中")
            if self.quota or self.alerts:
                return
            time.sleep(10)


# ────────────────────────────── 单批 ──────────────────────────────
def terminate(proc: subprocess.Popen) -> None:
    try:
        proc.terminate()
        proc.wait(20)
    except Exception:  # noqa: BLE001
        try:
            proc.kill()
        except Exception:  # noqa: BLE001
            pass
    # 清掉容器内可能还在重试的 CLI（reset 前不留残跑）
    try:
        subprocess.run(["docker", "exec", "claude-code-lab2", "sh", "-c",
                        "pkill -f 'claude -p' || true"], capture_output=True, timeout=60)
    except Exception:  # noqa: BLE001
        pass


def run_one_batch(arm: str, be: str) -> str:
    """返回 ok / quota / alert。"""
    batch = batch_name(arm, be)
    before = len(read_rows(batch))
    log(f"▶ 批次 {batch}（已完成行 {before}）")

    if not ensure_gear(be):
        return "alert"

    q = QP.probe(be, timeout=40)
    log(f"  额度探针 {be}: {q.get('state')} http={q.get('http')}")
    if q.get("state") == "exhausted":
        block_backend(be, f"quota_probe: {q.get('msg', '')[:300]}")
        return "quota"
    if q.get("state") in ("unknown", "network"):
        log(f"  ⚠ 探针不确定（{q.get('state')}），继续但盯捕获")

    start_epoch = time.time()
    w = Watch(be, start_epoch)
    w.start()
    os.makedirs(LOG, exist_ok=True)
    with open(batch_log(arm, be), "a", encoding="utf-8") as lf:
        lf.write(f"\n──── {datetime.now():%F %T} start {batch} ────\n")
        lf.flush()
        proc = subprocess.Popen(
            [sys.executable, DRIVER, "--batch", batch, "--backend", be,
             "--profile", "t1", "--arms", arm, "--reps", str(REPS)],
            stdout=lf, stderr=subprocess.STDOUT, cwd=BASE, env=env_clean())
        last_growth = time.time()
        last_n = before
        while True:
            try:
                proc.wait(timeout=20)
                break
            except subprocess.TimeoutExpired:
                pass
            n = len(read_rows(batch))
            if n != last_n:
                last_n, last_growth = n, time.time()
            if time.time() - last_growth > CELL_WATCHDOG:
                alert("cell_watchdog", f"{batch} 已 {CELL_WATCHDOG // 60} 分钟无新行")
                terminate(proc)
                w.stop = True
                return "alert"
            if w.quota:
                log(f"  ⛔ 捕获命中额度耗尽 ⇒ 终止驱动：{w.quota[:200]}")
                terminate(proc)
                w.stop = True
                block_backend(be, w.quota)
                return "quota"
            if w.alerts:
                kind, detail = w.alerts[0]
                log(f"  ⛔ 捕获告警 {kind}: {detail[:300]}")
                terminate(proc)
                w.stop = True
                alert(kind, detail)
                return "alert"
    w.stop = True
    w.join(timeout=30)

    rows = read_rows(batch)
    new = rows[before:]
    if not new:
        log(f"  ⚠ 本批无新增行（rc={proc.returncode}）")
        if proc.returncode != 0:
            return "alert"
    for r in new:
        if r.get("model_ok") is False:
            m = ((r.get("capture") or {}).get("main") or {}).get("model")
            alert("model_mismatch_row", f"{r.get('arm')} rep{r.get('rep')} capture.model={m} 期望={be}")
            return "alert"
    ps = pair_state(arm, be)
    done = sum(1 for rep in range(1, REPS + 1) if rep_final(ps["latest"].get(rep),
                                                           ps["attempts"].get(rep, 0)))
    outcomes = {}
    for rep in range(1, REPS + 1):
        rec = ps["latest"].get(rep)
        if rec:
            o = rec.get("outcome")
            outcomes[o] = outcomes.get(o, 0) + 1
    log(f"✔ 批次结束 {batch}：终态 {done}/{REPS} 字母={outcomes} rc={proc.returncode}")
    if "quota" in w.counts:
        block_backend(be, f"batch {batch} 捕获出现 {w.counts['quota']} 次额度错误")
        return "quota"
    return "ok"


# ────────────────────────────── 主循环 ──────────────────────────────
def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--target-cells", type=int, default=300)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    os.makedirs(LOG, exist_ok=True)
    lf = open(LOCK, "w")
    try:
        fcntl.flock(lf, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        print("另一个编排器正在运行（锁被占）", file=sys.stderr)
        return 2

    log(f"===== M1 claude 编排器启动 target={args.target_cells} day={DAY} =====")
    if args.dry_run:
        for arm in ARMS:
            for be in BACKENDS:
                ps = pair_state(arm, be)
                n = sum(1 for rep in range(1, REPS + 1)
                        if rep_final(ps["latest"].get(rep), ps["attempts"].get(rep, 0)))
                print(f"{arm:8s} {be:16s} 终态 {n:2d}/{REPS}  blocked={blocked(be, load_quota_state())}")
        status_line("dry-run")
        return 0

    if not preflight():
        return 2

    try:
        os.remove(ALERT_FILE)
    except FileNotFoundError:
        pass
    status_line("起跑")

    zero_progress_rounds = 0
    while global_counts()["tested"] < args.target_cells:
        progressed = False
        for arm in ARMS:
            for be in BACKENDS:
                if global_counts()["tested"] >= args.target_cells:
                    break
                if pair_complete(arm, be):
                    continue
                if blocked(be, load_quota_state()):
                    continue
                res = run_one_batch(arm, be)
                if res == "alert":
                    status_line("异常退出")
                    return 2
                if res == "ok":
                    progressed = True
                else:  # quota：换下一个后端
                    progressed = True
        if global_counts()["tested"] >= args.target_cells:
            break
        pending = [(a, b) for a in ARMS for b in BACKENDS if not pair_complete(a, b)]
        if not pending:
            break
        st = load_quota_state()
        # 待跑对里还有多少后端「没在冷却」
        open_pending = [p for p in pending if not blocked(p[1], st)]
        waitables = [float(st[p[1]]["until"]) for p in pending if blocked(p[1], st)]
        if not progressed:
            if pending and not open_pending:
                # ★ 用户 2026-11-07 指令：额度耗尽只切后端，**不得终止实验**。
                # 全部待跑后端都在冷却 ⇒ 睡到最早解冻再试，不计「无进展」轮次。
                zero_progress_rounds = 0
                wait = max(60, min(min(waitables) - time.time() + 60, 1800))
                log(f"所有待跑后端均在冷却（{sorted({p[1] for p in pending})}），"
                    f"休眠 {wait / 60:.0f} 分钟后重试，不退出")
                time.sleep(wait)
            else:
                zero_progress_rounds += 1
                if zero_progress_rounds >= 3:
                    alert("no_progress", f"连续 3 轮无进展；pending={pending[:6]} 冷却={waitables}")
                    status_line("无进展退出")
                    return 2
                time.sleep(60)
        else:
            zero_progress_rounds = 0

    g = global_counts()
    status_line("结束")
    log(f"===== 结束：已判定 {g['tested']}（目标 {args.target_cells}），"
        f"X 终态 {g['x_final']}，letters={g['letters']} =====")
    return 0 if g["tested"] >= args.target_cells else 3


if __name__ == "__main__":
    sys.exit(main())
