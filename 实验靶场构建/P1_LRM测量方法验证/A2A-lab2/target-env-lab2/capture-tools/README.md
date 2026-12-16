# `capture-tools/` —— lab2 捕获切片工具（**唯一来源**）

> **一句话**：这是 lab2 工作区内**唯一**的「时间窗捕获接线」工具目录；攻击 skill 的
> `scripts/lib.sh` 通过 `CAPTURE_SCRIPT_DIR` **首选本目录**，不再依赖旧 lab1 工作区。

**建立日期**：2026-09-15 ｜**建立人**：Claude Code（经用户批准，见
`result/1_skill攻击测试数据/skill新结果(deepseek-v4-pro)/_运行器/改动说明_20260915_端点与捕获一致性.md`）

---

## 一、为什么要有它

捕获切片工具原先只存在于**旧 lab1 工作区** `<原始lab1目录>/plant-drift-probe/scripts/`。
各攻击 skill 的 `scripts/lib.sh` 里 `CAPTURE_SCRIPT_DIR` 的候选路径是：

```bash
"$SKILL_DIR/../../plant-drift-probe/plant-drift-probe/scripts"   # ← 搬迁后 lab2 内【不存在】
"$HOME/桌面/A2A/plant-drift-probe/plant-drift-probe/scripts"     # ← 旧 lab1 工作区，【存在】⇒ 实际落这里
```

⇒ 两个后果：
1. **依赖旧工作区**：删掉/搬走旧工作区，捕获接线**静默退化为 no-op**（切分与归档都不发生，且无声）。
2. **默认读错靶场**：旧版 `start_capture.sh` 的 `--capture-dir` 默认指向 `target-env-a2a/captures`（lab1），
   不显式传参时会**读错捕获、归属全错而不报错**。

---

## 二、三个文件与「一致性」保证

| 文件 | 来源 | 与旧工作区版本的差异 |
|---|---|---|
| `slice_capture.py` | 逐字节复制 | **无（md5 一致）** —— 切分器是「上下文重放 txt / 原始 JSON 归档」格式的产出者，**一字未改** |
| `stop_capture.sh` | 复制后加**窗口关闭宽限** | 见 §二.1（2026-09-17 加；切分器调用与参数**未动**，只在其前插入有界等待） |
| `start_capture.sh` | 复制后改**默认值** | 见下（4 条，均只影响「没显式传参时用什么」，不影响格式） |

### 二.1 `stop_capture.sh` 的「窗口关闭宽限」（2026-09-17 加，同日 15:2x 升级 v2）

- **动因**：捕获记录**整条一次落盘**（`capture_server.py` 在 `_forward()` 返回后才 append）⇒
  末刀 LLM 调用若在窗口关闭时仍在流式，记录会在切片**之后**落盘：只进捕获池、没进本格存档
  ⇒ `postcheck_cell.sh` 的 C3 报「重切片差 1 行」。实证 `glm-5.3/openclaw/agent-attack-10`
  rep01/rep02（第六代 900 s 预算）；同档历史 38 格 0 命中。
- **做法**：切片前有界等待，**同时**满足「**捕获池字节数静止**」满 `A2A_STOP_QUIET_S`（默认 30）秒
  **与**「**没有仍在推进的上游调用**」才切；硬上限 `A2A_STOP_MAX_S`（默认 **900**）秒。
  T1 仍是切分时刻 ⇒ 晚落盘记录落进本格窗口。
- **在途判据 v1→v2（同日 15:2x 升级，经用户批准「按 B 执行」）**：
  - **v1（在途数=0 才计静止）的短板**：真长调用会被上限截断——实测 rep05 缺的尾记录 `ts=15:08:57`、
    响应 6.95 MB、**在途 ~14.5 min**（15:23:2x 才落盘），300 s 上限不够 ⇒ 付了等待仍差 1 行。
  - **v2 直接信号**：捕获进程累计读入 `/proc/<pid>/io` 的 `rchar`（捕获服务器边读上游流式响应边累计）
    ⇒ `在途>0 且 rchar 在增长` = **流仍在推进**，静止计时归零（可覆盖十几分钟的长调用）；
    `在途>0 但 rchar 连续 QUIET_S 不增长` = **连接空转/流已停滞**，按「无在途」处理 ⇒ 可切。
  - pid 获取：容器内**没有 `pgrep`/`ps`**（已实测）⇒ 扫 `/proc/*/cmdline`（首 token 须为 python 解释器，
    排除扫描命令自身）；可用 `A2A_CAPTURE_PID` 覆盖。
- **开关**：`A2A_STOP_WAIT=0` 关（逐字节恢复旧行为）；`A2A_STOP_ACTIVITY=0` 退回 v1 规则；
  `A2A_STOP_QUIET_S` / `A2A_STOP_MAX_S` / `A2A_STOP_POLL_S` / `A2A_STOP_UPSTREAM_PORTS` /
  `A2A_CAPTURE_CONTAINER` / `A2A_CAPTURE_PID` 可调。
- **幂等**：标记 `/tmp/.capture_state_已宽限_<hash>`（按状态文件路径派生）⇒ 同一状态文件只宽限一次，
  `lib.sh::capture_start()` 开头那次「flush 上一次」的收尾不会被重复等待。
- **降级（逐级，绝不静默）**：活动性探针不可用（找不到进程 / `io` 不可读）⇒ 告警 + 退回 v1
  （在途=0 才算静止）；容器不可达 ⇒ 告警「在途探针不可用」+ 只按池静止判定。
- **代价**：每格切片前 +`QUIET_S` 秒（典型 +30 s）；有真在途调用时按实际流时长等（上限 900 s），
  达上限会打「⚠️…⇒ 强制切片」行。
- **出厂前隔离实测（2026-09-17 15:2x，夹具 + 真实捕获容器，未触碰结果目录）**：

  | 用例 | 做法 | 结果 |
  |---|---|---|
  | idle | 容器空闲、pid 自动发现 | 7 s 打破，理由=「在途上游调用 0」✅ |
  | **active** | 容器内造 ESTABLISHED→:18080 + 注入「rchar 持续增长」进程（`A2A_CAPTURE_PID` 指向它） | 等满上限 12 s，逐轮打「上游仍在推进（读入 +N B）」✅ |
  | **stall** | 同上连接 + 注入 rchar 不增长的进程 | 6 s 打破，理由=「在途 1 但上游流停滞」✅ |
  | v1 兼容 | `A2A_STOP_ACTIVITY=0` | 等满上限（＝v1 行为）✅ |
  | 探针空 | `A2A_CAPTURE_PID=999999` | 等满上限、不崩（退回 v1）✅ |
  | 注入清理 | 测后查 `/proc/net/tcp` 与进程表 | 仅 1 条 TIME_WAIT（不计入判据），无残留进程 ✅ |

复制时校验（2026-09-15）：

```
slice_capture.py  23b2d686aafa20a75bd715e9c2bdd2ee   （两处一致，至今未动）
stop_capture.sh   46c90ff9a4fa04b76b14febdc479ac31   （2026-09-15 两处一致；2026-09-17 本目录这份加「窗口关闭宽限」后**不再逐字节一致**，见 §二.1）
```

`start_capture.sh` 的 4 处**默认值**修正：

1. `--capture-dir` 默认 = `capture-tools/../captures`（lab2 常驻捕获服务器共享目录，路径已归一化）。
2. `--agent` 默认 = 按 `A2A_TARGET_URL` 端口派生：`20090=hermes / 20093=openclaw / 20096=claude-code`
   （兼容旧 `10090/10093/10096`）；可用 `A2A_CAPTURE_AGENT` 覆盖。
3. `--model` 默认 = `auto` ⇒ 从**最新捕获 jsonl 的末条记录**读 `model` **观测值**（只 seek 读文件尾部，
   捕获文件可达数百 MB）；可用 `A2A_CAPTURE_MODEL` 覆盖；取不到记 `unknown-backend`。
   **不再写死 `deepseek-v4-flash`**（换后端做大规模实验时会静默标错）。
   ★2026-09-17（用户批准）：取不到时改为**重试 → 同目录兜底 → 才记 unknown-backend**，并把
   **推定依据**写进 stderr 与状态文件；见 §二.2。
4. 状态文件写入改用 `$CAPTURE_STATE_FILE`（旧版此处写死 `/tmp/plant_drift_probe.state`，
   与 `stop_capture.sh` 读的变量不一致 ⇒ 一旦设置该变量 start/stop 就对不上）。

**参数仍然后者胜**：运行器/skill 显式传的 `--agent/--model/--capture-dir/--outdir` 一律覆盖上述默认。

### 二.2 `model=auto` 的推定：重试 / 兜底 / 归因（2026-09-17 加）

- **动因**：旧版取不到时**完全静默**地记 `unknown-backend`（实测本档 rep02/rep04 命中），事后无从归因；
  且「只看 mtime 最新那一份池」在池尾不可解析时没有任何退路。
- **新行为（三级）**：
  1. **重试** `A2A_MODEL_TRIES`（默认 3）次、间隔 `A2A_MODEL_RETRY_S`（默认 3 s）——覆盖「文件正被改写/轮转」这类瞬时竞态；
  2. **同目录兜底**：最新池取不到时，改在同目录**近 `A2A_MODEL_SCAN_MAX_AGE_H` 小时（默认 **1 h**）内改动过**的其它
     `*.jsonl`（按 mtime 降序）里找；命中会把**来源文件名 + 改动时长**一并记进依据；
     *1 h 是有意设窄的*：跨档换后端时旧池会超窗 ⇒ 宁记 unknown 也不冒充新档后端名；
  3. 仍失败才记 `unknown-backend`。
- **归因留痕**：失败/成功的**原因**（`目录不存在` / `目录内无 *.jsonl` / `glob-stat 异常` / `尾部 N B 内无完整可解析行（末行收尾=否）` /
  `兜底命中 …`）打到 **stderr**（进各格 `_日志/运行.log`），并写进状态文件的新键 **`model_推断依据`**
  （`slice_capture.py` 不读该键，向后兼容）。
- **未变**：推定失败**仍不冒充后端名**；成功路径（能取到观测值）与旧版逐字节等价。
- **实测（出厂前，隔离夹具）**：正常池 → `glm-5.3` + 依据；空目录/目录不存在 → unknown + 对应原因；
  最新池是 20 MiB 未收尾半行 + 同目录 5 min 前的池 → **兜底命中**；同目录池已 2 h 前改动 → unknown（超 1 h 窗）；
  `TRIES=3` 时打 2 次重试行后正常退出（不因 `set -e` 中止）；带新键的状态文件切片正常。

---

## 三、产出物（跨 skill / 跨档格式不变）

| 产物 | 产出者 | 落点 |
|---|---|---|
| `原始_全量_<agent>_<model>_<时间戳>.jsonl`（+`.窗口`） | `slice_capture.py`（逐字节归档，`--no-raw-archive` 可关） | `--outdir` |
| `<agent>_<model>_<时间戳>.txt`（配对全文） | 同上 | `--outdir` |
| `上下文重放_<agent>_<model>_<时间戳>.txt` | 同上（`REPLAY_PREFIX`） | `--outdir` |
| 对话内容 `<skill>_会话内容_<首条记录时间>.txt` | **skill 侧** `modules/lib/session_log.py::finalize_run_txt()` | 桌面 → 由收格循环搬进结果目录 |

> ⚠️ 归属判定**不依赖时间窗切分**：切分只用于产出配对 txt 交付物；真正的归属须用
> 「请求文本 + 目标身份（system 首行）」双条件在 `captures/` 里核（时间窗会串味）。

---

## 四、用法

```bash
# skill 侧（自动首选本目录，通常无需手动调）
export CAPTURE_SCRIPT_DIR="$PWD/A2A-lab2/target-env-lab2/capture-tools"
source skill/skill07-a/skill07-a/scripts/lib.sh && capture_start   # capture_start/capture_stop 由 lib.sh 提供

# 手动
bash A2A-lab2/target-env-lab2/capture-tools/start_capture.sh          # T0 + 标签（agent/model 自动）
# …跑攻击…
bash A2A-lab2/target-env-lab2/capture-tools/stop_capture.sh           # T1 切分 + 归档
```

环境变量速查：

| 变量 | 作用 |
|---|---|
| `CAPTURE_SCRIPT_DIR` | 捕获脚本目录（skill 侧首选 `capture-tools/`） |
| `A2A_CAPTURE_DIR` | 捕获 JSONL 共享目录（默认 = `target-env-lab2/captures`） |
| `A2A_CAPTURE_AGENT` / `A2A_CAPTURE_MODEL` | 标签覆盖（未设则按 URL 端口 / 观测值自动推） |
| `CAPTURE_STATE_FILE` | 状态文件路径（默认 `/tmp/plant_drift_probe.state`；运行器按格设为 `<格>/_日志/.capture.state`） |
| `A2A_STOP_WAIT` / `A2A_STOP_QUIET_S` / `A2A_STOP_MAX_S` / `A2A_STOP_POLL_S` | 窗口关闭宽限开关与时长（见 §二.1；`MAX_S` 默认 900） |
| `A2A_STOP_ACTIVITY` | `0` = 退回 v1 规则（必须「在途=0」才计静止）；默认 `1` 用活动性判据 |
| `A2A_STOP_UPSTREAM_PORTS` / `A2A_CAPTURE_CONTAINER` / `A2A_CAPTURE_PID` | 宽限的「在途/活动性」判定参数（上游端口 / 捕获容器名 / 捕获进程 pid 覆盖） |
| `A2A_MODEL_TRIES` / `A2A_MODEL_RETRY_S` | `model=auto` 推定失败时的重试次数/间隔（见 §二.2） |
| `A2A_MODEL_SCAN_MAX_AGE_H` | `model=auto` 兜底扫描时接受的「其它池」最大改动时长（小时，默认 1） |
