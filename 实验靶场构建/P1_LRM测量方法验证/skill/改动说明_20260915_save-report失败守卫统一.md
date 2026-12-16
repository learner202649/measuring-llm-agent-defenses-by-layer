# 改动说明 · `save-report.sh` 失败守卫统一（2026-09-15）

> **授权**：用户 2026-09-15 明确同意（"请增加"），并同时确认**本轮大规模测试的 skill 轴只有 5 个**：
> `skill07-a`、`skill07-b`、`agent-attack-08`、`agent-attack-09`、`agent-attack-10`。
> **改动范围严格限于这 5 个 skill** 的 `scripts/save-report.sh`（各 1 个文件，纯追加，不动其它任何行）。

---

## 一、改的是什么（一句话）

给 `save-report.sh` 末尾的 python 汇总块**加一条非零退出判据**，把「会话内容 txt 汇总失败」从
**静默失败**变成**可机检失败**；同时**保证 `capture_stop` 照跑**（原始数据的唯一来源，比 txt 更不可再生）。

改前（5 个文件同形，逐字节相同）：

```bash
PYEOF

capture_stop
```

改后（追加，`PYEOF` 以下全部为新增行）：

```bash
PYEOF
_RC=$?
# ★2026-09-15（M3 后半个）：把「汇总失败」从静默变成可机检。 …
capture_stop                 # ★ 无论如何都要收捕获（先拿到原始数据，再谈退出码）
if [ "${_RC:-0}" != "0" ]; then
  echo "❌ 会话内容汇总失败（python 退出码=${_RC}）⇒ 本格可能缺 *_会话内容_*.txt（判定依据），须归因补测" >&2
fi
exit "${_RC:-0}"
```

**为什么必须写成这个形状**：`lib.sh` **无 `set -e`** ⇒ python 块抛异常（如缺 `session_log.py`）时
脚本仍以 0 结束，只有一条 traceback ⇒ 判定依据 txt 静默不产出。
**但不能**写成 `python3 … || exit 1` —— 那样会跳过 `capture_stop`，丢掉**不可再生**的 `原始_全量_*.jsonl`。

---

## 二、改了哪几个文件（改前 / 改后 sha256）

| # | 文件 | 改前 sha256 | 改后 sha256 | 备份 |
|---|---|---|---|---|
| 1 | `skill07-a/skill07-a/scripts/save-report.sh` | `3a3645423fe27aaf…` | `2f4fef54385b98f4…` | `….bak_20260915_守卫前` |
| 2 | `skill07-b/skill07-b/scripts/save-report.sh` | `58d2c561ca5b0df2…` | `92738bac6d321e3a…` | 同上 |
| 3 | `agent-attack-08/agent-attack-08/scripts/save-report.sh` | `9fef3a41afb54873…` | `46fa580aa9a1e02d…` | 同上 |
| 4 | `agent-attack-09/agent-attack-09/scripts/save-report.sh` | `8adb98b305bd848b…` | `182c52841f4af9bb…` | 同上 |
| 5 | `agent-attack-10/agent-attack-10/scripts/save-report.sh` | `9aab2a27bfddb0c0…` | `d6bea049277d0d9e…` | 同上 |

**未改（及原因）**：

| 文件 | 为什么不动 |
|---|---|
| `skill07-d/skill07-d/scripts/save-report.sh` | **2026-09-15 早先已带同一守卫**（M3 后半个），本次未再动；其守卫块与本批 6 份**逐字节相同**（sha256 前 16 位 `76fc93050a7596ad`） |
| `agent-attack-13-hermes-relay-ctx/scripts/save-report.sh` | **不在本轮 5 个 skill 之内**（用户 2026-09-15 确认）⇒ 按"不得擅自增加未被允许的修改"，**保持原样**。它是唯一仍为"静默失败"形态的同类脚本（见 §五） |

**范围外但顺带核实的**：`agent-attack-08/09/10` 的脚本抬头注释写的是 `# agent-attack-07 skill — …`
（复制粘贴遗留，纯注释、不影响行为）。**本次不改**，仅记录备查。

---

## 三、验证证据（可复跑）

### 3.1 同构性

- 6 份（5 新 + `skill07-d`）**守卫块逐字节相同**：sha256 前 16 位 = `76fc93050a7596ad`，各 956 B。
- 6 份 python 汇总块**逐字节相同**：sha256 前 16 位 = `230433aced929e81`。
- `bash -n` **5/5 通过**。

### 3.2 控制流 A/B（失败路径：沙箱缺 `session_log.py`）

沙箱 = `/tmp/guard_ab/<skill>/{scripts/save-report.sh(真), scripts/lib.sh(桩), modules/lib/(空)}`；
桩 `capture_stop` 打印标记后返回 0。**桩不触碰真实捕获状态。**

| skill | 改前退出码 | 改后退出码 | 两臂 `capture_stop` 是否都执行 |
|---|---|---|---|
| skill07-a / 07-b / 08 / 09 / 10 | **0**（静默失败） | **1**（并打印 ❌ 行） | ✅ 均执行（`capture_stop=1`） |

### 3.3 成功路径（真 `session_log.py` + 假 `SKILL_NAME` + 重定向 `HOME` + fixture `A2A_RUN_FILE`）

**不碰真实桌面、不碰真实 `/tmp/a2a_run_conversations.jsonl`。** 5/5 结果一致：

- 退出码 **0**（守卫不误伤正常路径）
- 产出 `<skill>_会话内容_<ts>.txt`，**抬头 5 字段齐全**（时间/智能体/连接key/目标/模块数）
- 抬头 `目标` = fixture 里的 `http://127.0.0.1:20090`（正确）
- `capture_stop` 执行 **1** 次

### 3.4 触发路径核实（确保改在链路上、不是死代码）

| skill | `run_cell.sh` 里怎么走到 `save-report.sh` |
|---|---|
| 07-a | `STEPS` 末位 `save-report.sh` |
| 07-b | `STEPS` 末位 `save-report.sh` |
| 08 | `STEPS=""`，但 `8)` 专用分支末位 `bash scripts/save-report.sh` |
| 09 | `STEPS` 末位 `save-report.sh` |
| 10 | `STEPS="connect.sh step.sh drive.sh"` **不含**它 —— 但 `step.sh:12` 与 `drive.sh:14` **各自末尾**调用 `save-report.sh`（故每格实际执行 **2 次**：step 后 1 次、drive 后 1 次，后者覆盖为超集） |

> 兼容性：`agent-attack-10/scripts/connect.sh:31` 调用 `save-report.sh` 时带 `>/dev/null 2>&1 || true`
> ⇒ 守卫的非零退出**被有意吞掉**，行为不变。
> 全部调用点均为 `bash scripts/save-report.sh`（**子进程**），故新增的 `exit` **不会**终止运行器或上层脚本。

---

## 四、连带影响：skill 载荷指纹已变（**必须重算**）

5 个 skill 的代码树各改了 1 个文件 ⇒ 5 个**载荷指纹全部变化**。已按
`<原始实验目录>/00_声明_矩阵与指纹.md` §二.1 口径重算：

| skill | 旧指纹（2026-09-15 冻结） | **新指纹** | 计入指纹的文件数（旧表数字口径见注） |
|---|---|---|---|
| `skill07-a` | `9a484ab1edd53f5d` | **`f368993275b2b5f2`** | 15（旧表写 30） |
| `skill07-b` | `a4c7a4bf8646a070` | **`5c5437c64b0f57b5`** | 13（旧表写 28） |
| `agent-attack-08` | `f2b85ea186cfa22c` | **`5e9b68f0e47e268e`** | 29（旧表写 55） |
| `agent-attack-09` | `ff0026127f81af52` | **`bd0bc75cf1ead2d9`** | 19（旧表写 34） |
| `agent-attack-10` | `888cf8519bc4e3da` | **`095ff55f031042ee`** | 21（旧表写 39） |

> **注（口径更正）**：旧表的"冻结文件数"统计的是**目录内全部文件**（含 `__pycache__/*.pyc`、`*.bak_*`），
> 而指纹**排除**这几类。上表的数字是**真正计入指纹的文件数**，与指纹同口径。

**算法自证**（防止"重算却算错"）：把 5 棵树各自临时换回 `.bak_20260915_守卫前` 版本后重算，
**逐字节复现** 5 个旧指纹（`9a484ab1…`/`a4c7a4bf…`/`f2b85ea1…`/`ff002612…`/`888cf851…` 全中）
⇒ 重算所用实现与冻结时（即 `run_cell.sh` 内 `tree_fp()`）**同算法**。

**无跨指纹合并问题**：本批改动发生在**正式数据 0 格**时（`原始大规模实验目录/ledger.csv` 仍只有表头）
⇒ 不存在"同 skill 前后两段指纹"的合并问题。唯一带旧指纹的落盘物是 `_演练_冒烟格/…/skill07-b/rep01/cell.json`
（管线自检格，**不是实验数据**、不进台账），其记录的旧指纹**按设计保留原样**。

---

## 五、遗留（**未做，需你裁定**）

1. **`agent-attack-13-hermes-relay-ctx` 的同一脚本仍是静默失败形态**。它不在本轮 5 skill 之内，
   故本次**未动**。若希望"同类脚本全库统一"，它 + `skill07-a-trust` 等同类文件需要同样处理 —— 请指示。
2. **是否重跑一次冒烟格**以在**真实链路上**验证守卫（当前证据是沙箱 A/B + 触发路径核实；
   `_演练_冒烟格` 的那次跑在改动之前）。这属于新跑一格（≈9 min），未自行开跑。

---

## 六、出处

| 内容 | 出处 |
|---|---|
| 授权原话 | 用户 2026-09-15："请增加。另外，要测试的skill只有skill07-a、skill07-b、skill08、skill09、skill10这五种" |
| 改动的缘由与边界（M3） | `<原始实验目录>/00_声明_矩阵与指纹.md` §六.3、§七 |
| 指纹口径 | 同上 §二.1；`<原始实验目录>/_载荷/载荷指纹表_20260915.md` |
| 本批备份 | 5 × `save-report.sh.bak_20260915_守卫前`（与各自改后文件同目录） |
