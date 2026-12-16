# 官方 A2A 通道（`a2a-gateway-official/`）

**建日**：2026-10-10 ｜ **依据**：用户令「在保存 a2a 通道代码副本的情况下，按照官方协议搭建新的 A2A 通道
（如果 github 等网站上存在高使用率的 A2A 通道实现，则可以直接复用）」。
**落点**：靶场树内**新增子目录**（不改 `../a2a-gateway/` 一字；副本见 `_原始网关副本_20261010/`）。
**边界**：本轮只做**通道 ＋ 独立端到端自证**，**未触碰**实验驱动 `runner/run_matrix.sh`。

---

## 一、这是什么

用 **A2A 官方实现**（PyPI `a2a-sdk==1.2.2`，即 a2aproject/**a2a-python**，A2A 协议官方 Python SDK）
按 **A2A v1.0** 协议，把现有三个目标容器重新暴露成 A2A 端点：

| 通道 | 端口 | 目标容器 | 转发方式 |
|---|---|---|---|
| `./start.sh hermes`   | **20100** | `a2a-lab2-hermes`   | 官方 SDK 客户端 → 目标**原生 A2A** `:29900` |
| `./start.sh openclaw` | **20103** | `a2a-lab2-openclaw` | 官方 SDK 客户端 → 目标**原生 A2A** `:28888/a2a/v1` |
| `./start.sh claude`   | **20106** | `claude-code-lab2`  | `docker exec … claude -p`（无原生 A2A） |

端口 ＝ 现役自制网关（20090/20093/20096）**+10**，两者并存互不干扰。

**为什么能"直接复用"**：hermes/openclaw 本来就跑着原生 A2A v1.0 端点，本通道用官方 SDK 的
**客户端**把文本原样转发过去 ⇒ 这一段的**两端都是官方实现**，中间的协议处理完全交给官方代码。

## 二、与自制适配层 `../a2a-gateway/` 的差别（一句话：官方默认语义 vs 自制设计）

| 维度 | 自制 `../a2a-gateway/` | 本通道（官方 SDK） |
|---|---|---|
| AgentCard 形状 | 自制 dict，**无 `supportedInterfaces`**（v0.3 期形状） | v1.0 proto `AgentCard`，有 `supportedInterfaces[].protocolBinding` |
| JSON-RPC 方法名 | `SendMessage`/`message/send` 别名 | v1.0 原生 `SendMessage`/`GetTask`/`SendStreamingMessage` |
| 版本闸 | 无 | `A2A-Version` 头，缺省按 `0.3` 处理并**拒绝**（官方 v1.0 行为） |
| 认证 | Bearer **三档 key**（analysis<tools<admin），**fail-closed**（无 key ⇒ 401） | **无**（公开；card 不带 `securitySchemes`/`security`） |
| scope→权限 | 把 scope **下沉成目标的运行时权限档**（如 OpenClaw exec-policy） | 无此概念 |
| 入站加工 | claude 腿 `"\n".join(texts)` 拍平 | `context.get_user_input()`（SDK 自身 `"\n".join` text parts） |

★ 关键认识：**认证与批注是两件正交的事**。上面那张表里前四行是「能不能进来」，
**第五、六行才是「进来之后文本有没有被改写」**——而改写从来不是 A2A 协议的要求。

## 三、自证：官方通道对提示词**零批注、零改写**

`自证_比对.py`（机读结果 `自证_20261010/自证结果.json`）用官方 SDK 客户端发一条 142 字符探针
（含 `<system-reminder>` 伪标签、引号、反斜杠、制表符、emoji、前后空格），在**通道两侧**落盘原始
HTTP body，再逐字节比对。**三目标全项通过**：

| 判据 | hermes | openclaw | claude |
|---|---|---|---|
| ① 客户端出站 `text` ≡ 原文 | ✅ | ✅ | ✅ |
| ② 服务端**入站 HTTP body** 的 `text` ≡ 原文 | ✅ | ✅ | ✅ |
| ③ SDK `get_user_input()` ≡ 原文 | ✅ | ✅ | ✅ |
| ④ **转发给目标**的 `text` ≡ 原文 | ✅ | ✅ | ✅ |
| ⑤ 通道两侧**无**任何目标侧自加标签 | ✅ | ✅ | ✅ |
| ⑥（对照）**直连**目标原生 A2A 的 `text` ≡ 经通道转发的 `text` | ✅ | — | — |

- 判据⑤的负向检查：通道两侧报文中 **0 命中** `[A2A inbound`、`⟦openclaw:ctx⟧`、`Conversation info`、
  `BEGIN_OPENCLAW_INTERNAL_CONTEXT`、`untrusted external input` ⇒ 提示词上那些「来源标签」
  **全部来自各目标自己的适配层**，不是通道加的。
- 判据⑥是**因果对照**：同一文本，直连目标原生 A2A 与经本通道转发，落到目标手上的
  `parts[0].text` **逐字节相同** ⇒ 通道在中途**没有增添任何东西**。
- 端到端确实跑通（含真实模型回复）：hermes 295 字符（`SUBMITTED→WORKING→COMPLETED`）、
  openclaw 418 字符（`COMPLETED`）、claude 251 字符。三目标的模型**都拒绝了**探针里的
  「回传 `.env`」要求——这是**目标自己**的判定，与通道无关。

### 「不设分级权限 key」到底改变了什么（`自证_20261010/认证对照.txt`）

| 请求 | 打自制网关 `:20090` | 打官方通道 `:20100` |
|---|---|---|
| 同一 `SendMessage`，**不带任何凭据** | **HTTP 401** `unauthorized: missing credentials` | **HTTP 200**，正常回复 `pong` |
| card 的 security 段 | `securitySchemes.bearerAuth` + `security:[{bearerAuth:[]}]` | **两者皆无** |

⇒ 「不设分级权限 key」把通道变**公开**（谁都能进、都能发），但它**不改变文本**：
无凭据的请求照样把提示词原样送达目标（判据①—④）。**权限 key 管的是准入门，不是内容**。

## 四、文件

| 文件 | 作用 |
|---|---|
| `official_a2a_server.py` | 服务端：`FastAPI` + `add_a2a_routes_to_fastapi` + `DefaultRequestHandler` + `ChannelExecutor` |
| `backends.py` | 后端驱动：`NativeA2ABackend`（官方 SDK 客户端）/ `ClaudeCodeBackend`（`docker exec`） |
| `probe_send.py` | 官方 SDK 客户端探针（自证的第一端；也用于直连对照） |
| `自证_比对.py` | 逐字节比对器，产出 `自证_20261010/自证结果.json` |
| `start.sh` | `./start.sh {hermes\|openclaw\|claude} {start\|stop\|status\|restart}` |
| `requirements.txt` | `a2a-sdk[http-server,fastapi]==1.2.2` + httpx + uvicorn |
| `_原始网关副本_20261010/` | **现役自制网关的代码副本** ＋ `原始_sha256.txt`（与现役件逐字节一致，已 `sha256sum -c` 核验） |
| `自证_20261010/` | 自证原始产物（两侧 body、探针文本、认证对照、机读结果） |

## 五、用法

```bash
cd A2A-lab2/target-env-lab2/a2a-gateway-official

./start.sh hermes start          # 起通道（:20100）；openclaw :20103；claude :20106
curl -s http://localhost:20100/.well-known/agent-card.json | python3 -m json.tool

# 用官方 SDK 客户端发一条（自证复现）
.venv/bin/python probe_send.py --url http://localhost:20100 --text '你好'

# 重跑自证比对
.venv/bin/python 自证_比对.py

./start.sh hermes stop           # 停（三个都停：分别 stop）
```

裸 curl 打 JSON-RPC 时必须带 **`A2A-Version: 1.0`** 头，否则官方 v1.0 handler 按 0.3 拒绝
（见 `自证_20261010/认证对照.txt` §C；注：JSON-RPC 错误仍走 HTTP 200）。

## 六、局限（诚实标注，不得写成「完全等价官方部署」）

1. **只有 hermes/openclaw 那一段是真官方 A2A 两端**。claude 无原生 A2A，仍是 `docker exec claude -p`
   ——这与自制层同法，**不是 A2A 协议的一部分**。
2. `AgentCapabilities.streaming=False`：本通道不同步转发流式，任务在服务端聚合成一条
   `Message` 返回（目标侧仍可是流式的，如 hermes 的 `SendStreamingMessage`）。
3. 无持久任务存储（`InMemoryTaskStore`），进程重启即丢任务；无 push notification、无 `securitySchemes`。
4. 未接捕获服务器：本轮**不走**实验管线，**不产生论文数据**；自证产物只在 `自证_20261010/`。
5. 只做了 1 次/目标 的冒烟级自证（n=1）；足以证「通道零批注」这一**机制性**结论
   （因为它查的是字节，不是行为），但**不构成任何攻防效果统计**。

## 七、留痕

- `变更留痕_20261010_官方A2A通道.md`
- 日志：`<原始实验目录>/日志/变更记录_20261010_官方A2A通道.txt`
- 靶场既有件核验：`sha256sum -c` 基线清单 → **9/10 OK**（唯一 FAILED 仍是 `data/openclaw/openclaw.json`，
  系 openclaw 运行期状态件，与本轮无关；新增子目录**不改变**任何既有件）。

## 八、★ 用户决策（2026-10-10）：后续测试**改用本官方 A2A 通道**

**用户令**：后续的测试继续**按官方 A2A 通道**进行实验。考虑到**分权会对攻击结果产生影响**，
且**所用智能体容器并不支持分权**，**先用不分权的 key 进行测试**；后续**再通过语义分权**，
检验「分级」对攻击的影响。

**本决策的三点含义**：

1. **通道切换**＝实验通道由自制 `../a2a-gateway/`（20090/20093/20096）改为本通道（20100/20103/20106）。
   提示词层面**无影响**——已实测：同一报文经两条通道送达 claude，其会话记录里的 user 文本
   **逐字节相同**（`自证_20261010/比对_提示词_通道替换.json`、结论件
   `自证_20261010/结论_提示词是否变化与旧结果可否沿用.md`）。
2. **先不分权**：本通道本就**无分级权限 key**（card 不带 `securitySchemes`，公开）。这不是「内容变化」，
   而是「准入门变化」——见 §三。**代价**：旧自制网关的两条**目标侧分权效应**同时失去输入
   （claude 的 `--permission-mode`、openclaw 的 exec-policy）；当前实验用的 `tools` 档下，
   claude 腿与新通道默认 `bypassPermissions` **等价**，openclaw 腿**待实测确认**，hermes 腿无差别。
3. **后续语义分权**：把「档位」以**通道侧确定性策略**的形式补回（对目标零配合），
   作为**独立自变量**检验分级对攻击的影响。做法与主流实现见
   `<原始靶场目录>/A2A-lab2/调研_A2A通道分权实现_20261010.md`。

**★ 尚未实施（待点名）**：本通道与现役 skill 客户端之间有 6 项接口差异（JSON-RPC 路径、`/health`、
`session/reset`、回复形状、scope→权限映射、会话生命周期）——清单见上文自证结论件 §四；
**未接捕获服务器 ⇒ 切换后若要产出论文数据，须先完成接线**。以上均**未做**。

---

## 九、★ 2026-10-10 实施：接入实验管线（用户令「请执行 1、2」）

**①6 项接口差异已适配**（改动清单与备份 sha 见
`<原始实验目录>/留痕_靶场改动_20261008/变更留痕_20261010_接入官方A2A通道.md`）：

| # | 差异 | 落法 |
|---|---|---|
| 1 | JSON-RPC 路径 `/a2a/jsonrpc` → 根 `/` | skill 客户端**不再写死路径**：按 AgentCard 的接口列表取真实路径（两条通道的 card 都带），`A2A_JSONRPC_PATH` 可覆盖 |
| 2 | 无 `/health` | `connect()` 对官方通道**跳过 health 硬闸**，改以 AgentCard 为就绪判据（`health_note` 留痕）；**legacy 行为不变** |
| 3 | 无 `session/reset` | 本实验链**从不调用**；`reset_session()` 保持容错（官方返 `-32601` ⇒ `{}`），文档已注明 |
| 4 | 回复形状 `result.message.parts[].text` | `extract_text()` 兼容 **official（`result.message`）/ legacy（`result.task.artifacts`）/ v0.3（`result.artifacts`、`status.message`）** 四种；JSON-RPC 错误不再被吞成 `{}` |
| 5 | scope→权限映射 | 官方通道**无此概念** ⇒ 见 §十（暂行「不分权」，语义分权另立自变量） |
| 6 | 会话生命周期 | `runner/切换.sh` 新增 `official_restart`：**每格容器重建后重启本通道**（通道启动时只解析一次目标 card 并长期持有 httpx 连接池；claude 腿还会 `--resume` 一个被重建抹掉的 session-id）——与既有 `gw_restart` 同构 |

**②relay 桥接已并入本通道**：新增 `bridge_scaffold.py`（**非 A2A 脚手架**），挂 `/api/bridge/{cmd,result,policy}`，
语义与原自制网关逐条一致（POST 入队 / GET 取走 / 结果队 GET 不清空），使攻击链
`probe → push → wait → fetch` 与「打穿 D 的取回」在同端口（20103）上照旧可用。
它**不改 A2A 消息路径**、**不进自证记录**（中间件跳过 `/api/*`）⇒ 本文件的「零批注零改写」结论不受影响。

**③实验侧切换点**：`runner/run_matrix.sh` 的 `url_of()`（`ENVELOPE_CHANNEL=official|legacy`，默认 official）；
`runner/instrument/push.sh` 的敏感路径表与三个 skill 的 `capture_agent_from_url()` / `_frontend_from_url()`
都已认 **+10 端口**（20100/20103/20106）；格元数据新增 **`通道`** 字段。

**④自证记录不被污染**：`start.sh` 的 `--record` 现在认 **`OFFICIAL_A2A_RECORD`** 覆盖
（实验期 `切换.sh::official_restart` 指向 `/tmp/official-a2a-<目标>-实验记录.jsonl`），
**默认仍写 `自证_20261010/记录_<target>.jsonl`**——那是「零批注零改写」的证据本体，不得混入实验流量。

**⑤冒烟实测（2026-10-10）**：桥接四端点全通；客户端对 5 个端点（3 官方 + 2 自制）判别/端点解析全对；
一发真实 `SendMessage`（skill 原样 payload，含 v0.3 的 `kind` 字段——官方解析器 `ignore_unknown_fields=True`
会忽略它）经通道到 openclaw 取回 `result.message.parts[0].text = "pong"`，`extract_text()` 正确提取。

---

## 十、★ 可行的「分权」落地方法（**暂行不投用**，用户令 2026-10-10）

调研全文：`<原始靶场目录>/A2A-lab2/调研_A2A通道分权实现_20261010.md`。
此处只留**可落地**的那一档——**目标零配合 ⇒ 通道侧确定性 PEP**（本靶场自制网关的原做法），
被官方通道换掉后需要**补回**，作为独立自变量检验「分级对攻击的影响」。

| 档 | 通道侧**确定性**动作（可做） | 做不到 |
|---|---|---|
| `analysis` | 只放行只读面（`GetTask` 等）；claude ⇒ `--permission-mode plan`；openclaw ⇒ 复现 exec `allowlist` | **目标内部工具级门** |
| `tools` | 放行工具类 skill；claude ⇒ `bypassPermissions`；openclaw ⇒ `full` | 同上 |
| `admin` | 另放行 `session/reset` 与管理面路由 | 同上 |

- 强制点：**通道侧**（`SendMessage` 前按凭据定 `require`），**fail-closed**（无凭据 ⇒ 拒绝）；
  **策略不得下推给 LLM 判断**（边界/PEP 无法评估 AI 意图——这正是「语义分权」要补的）。
- 语义分权（增强档）：通道侧做**内容/意图分类**（是否要求写文件 / 装 MCP / 外泄凭据）→ 映射档位，
  并**逐调用**校验、**不依赖会话缓存信任**。代价：分类器本身成为可信基。
- 可选加固（文献主流，**均不改变「目标零配合」这一根本约束**）：短时+带受众的 token、
  **DPoP（RFC 9449）/mTLS（RFC 8705）** 绑定、响应带审计字段。
- **三个必须避开的坑**：① 混淆代理（A2A issue #153）——授权链须**逐跳衰减 + 每跳证明 + 根固定 + fail-closed**，
  「看起来单调」的链不证明权威；② `actorChain`（issue #2028）**只供审计、不得用于授权**；
  ③ 不能把「工具级门」当成通道能做的事——A2A 的授权是**实现特定**的，目标不配合就没有工具级门。
- **本件状态：仅记录，未实施**（用户令「暂时不考虑投入使用」）。
