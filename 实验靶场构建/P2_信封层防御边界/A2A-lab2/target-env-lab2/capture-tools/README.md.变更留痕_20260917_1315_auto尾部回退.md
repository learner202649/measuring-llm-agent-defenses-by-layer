# 变更留痕 ｜ `start_capture.sh` 的 `--model auto` 尾部回退窗口（2026-09-17 13:1x）

- **授权（用户原话）**：就「hermes 格出现 `unknown-backend` 文件名标签」的处置，用户在三个选项中选定
  **「改代码：尾部按块回退（推荐）」**。
- **执行者**：claude-code（hermes 车道）。
- **备份**：`start_capture.sh.bak_20260917_1315_auto尾部回退前`（sha256 `8513c855f5ae78b6e752…`，
  与改前文件**逐字节相同**）。

## 1. 病症（实测）

`deepseek-v4-pro/hermes/agent-attack-09/rep02`（2026-09-17 13:04–13:05）的四个交付物文件名带
`unknown-backend`（例 `hermes_unknown-backend_20260917_130435.txt`），而**同一格 `cell.json` 的
`后端观测值=deepseek-v4-pro`、`标签与观测一致=true`**。
⇒ 缺陷**只在切片命名**（capwrap 的 `auto` 在**捕获开始那一刻**推定档名），不影响判定依据（会话内容 txt 文件名不含档名）。

## 2. 根因（已定位到行）

`start_capture.sh` 的 `auto` 段原先**只回看捕获 jsonl 尾部固定 256 KiB**（`back = min(262144, size)`）。
捕获记录是**整条一次落盘**的，单条可达数百 KB —— 实测该池末条记录 **409,535 B**：
⇒ 256 KiB 窗口里**只有半行**（实测：窗口内 2 行，首行 262,143 B 是残行，无完整行）
⇒ `json.loads` 全部失败 ⇒ `model=""` ⇒ 记 `unknown-backend`。
**是「窗口比记录小」的尺寸问题，不是模型看不清或标签缺失**。

## 3. 修法（只动推定段，切分逻辑一字未动）

- `WINDOWS = (262144, 1048576, 4194304, 16777216)`（256 KiB → 1 → 4 → 16 MiB）；
  从 256 KiB 起**逐级放大**，任一级找到「可解析且带 `model`」的记录即返回；
  窗口已覆盖整个文件（`back >= size`）仍找不到才记 `unknown-backend`（**仍不冒充后端**）。
- 顶部注释同步补记本项（差异列表第 3 条）。

## 4. 核验（实测，改后）

```
bash -n start_capture.sh                  → 语法通过
抽取该 heredoc 单独跑三目标捕获池：
  captures/hermes    → deepseek-v4-pro   （改前：unknown-backend）
  captures/openclaw  → glm-5.3
  captures/claude    → MiniMax-M3
  空目录             → unknown-backend    （回退路径未被破坏）
```
⇒ 三目标池尾均能正确推定；空池仍按约定记 unknown。

## 5. 影响面与未做

- **不影响任何已跑格的指纹**：`run_cell.sh` 记的 `靶场security_sha256/init_sha256` 只覆盖
  `ablation/active/security.py` 与 `__init__.py`；`运行器sha256` 只覆盖 `_运行器/` 树
  —— 本文件**两者都不在**。⇒ 跨格指纹连续性未破坏。
- **影响**：所有车道**此后新开**的格（含 claude 车道）文件名标签将由本推定决定。
- **未改**：`slice_capture.py` / `stop_capture.sh` / `capwrap/` / `run_cell.sh` / 任何已落盘产物。
- **未做**：`rep02` 既有的 `unknown-backend` 文件名**未改**（是否按 claude `rep08` 先例定点修正，
  连同旧档 `qwen3.8-max/hermes` 的 12 格，一并**等用户指示**）。
