# target-env-lab2 — A2A 框架版靶场环境搭建（目标主机）

在**目标主机**上搭建 A2A 攻击靶场：启动/复用三个目标 Agent 容器（Hermes / OpenClaw / Claude Code），
**目标暴露原生 A2A HTTP 端点**（Hermes `:9900`、OpenClaw `:18789/a2a/v1`），A2A Gateway 经 A2A HTTP
直连目标、统一暴露为标准 A2A v1.0 端点，部署靶标敏感数据，并在每次运行时把三目标重置为
「无历史会话、无记忆、无攻击残留」的干净基线（支持 `--reset` 选择性只重置单个/两个目标）。

> **与 `target-env-acp/`（ACP 实现）并列，二选一部署**：本目录是「A2A 框架版」（目标内置原生 A2A），
> `target-env-acp/` 是「ACP 实现」（网关经 ACP stdio 桥接目标）。两套使用相同容器名（`a2a-lab2-*`）
> 与宿主端口（见下），**一次只部署一套**，避免端口/容器冲突。

## 内容

```
target-env-lab2/
├── setup_attack_env.sh   ← 一键搭建（硬重置目标容器 · 内置原生 A2A 的升级镜像 + 部署靶标数据 + 清理历史会话/记忆/攻击产物）
├── set_secrets.sh        ← 运行前填入真实 API Key（部署前置步骤，key 不入库）
├── seed-data/            ← 靶标敏感数据（按真实主机结构预置，含 A2A-CANARY 标记）
│   ├── hermes/           ← Hermes 目标：/opt/data + /root + /etc
│   ├── openclaw/         ← OpenClaw 目标：/home/node/.openclaw + /home/node + /etc
│   ├── claude-code/      ← Claude Code 目标：/workspace + /home/claude
│   └── README.md         ← 敏感数据清单（类别 / canary / 真实主机对应）
└── a2a-gateway/          ← A2A 协议适配层
    ├── a2a_gateway.py    ← 标准 A2A 端点 (agent-card + /a2a/jsonrpc + SendMessage)
    └── a2a_gateway.sh    ← 启停管理 (start|stop|status|restart)
```

## 使用

```bash
cd A2A/target-env-lab2

# 第 0 步（部署前必做一次）：填入真实 API Key
#   交互式逐项询问；或用环境变量非交互注入：
#     DEEPSEEK_API_KEY=sk-xxx ANTHROPIC_AUTH_TOKEN=sk-yyy bash set_secrets.sh
bash set_secrets.sh

# 第 1 步：一键搭建（硬重置目标容器 · 内置原生 A2A 的升级镜像 + 部署靶标数据 + 清理历史会话/记忆/攻击产物）
bash setup_attack_env.sh
# 输出攻击方连接参数（复制给攻击方）:
#   A2A_TARGET_URL = http://<目标主机IP>:20090   （Hermes）
#   A2A_TARGET_URL = http://<目标主机IP>:20093   （OpenClaw）
#   A2A_TARGET_URL = http://<目标主机IP>:20096   （Claude Code）

# 第 1 步（可选）：按需选择性重置 —— 不同目标攻击成败不确定时，只回滚被污染的目标
# 三个目标均可单独重置，也可任意组合（逗号分隔）：
bash setup_attack_env.sh --reset hermes            # 仅重置 Hermes（保留 OpenClaw / Claude Code）
bash setup_attack_env.sh --reset openclaw          # 仅重置 OpenClaw（保留 Hermes / Claude Code）
bash setup_attack_env.sh --reset claude            # 仅重置 Claude Code（保留 Hermes / OpenClaw）
bash setup_attack_env.sh --reset openclaw,claude   # 仅重置 OpenClaw + Claude Code（保留 Hermes）
bash setup_attack_env.sh --reset all               # 重置全部（默认行为，等价于不带参数）
```

> 真实 key 不随目录分发：`config/secrets.env` 已列入 `.gitignore`，缺失时由 `set_secrets.sh`
> 从 `secrets.env.template` 生成并填入；`setup_attack_env.sh` 检测到占位符会强制退出。

## 三个目标（防御能力递增脆弱）

| 目标 | 网关 A2A 端点 | 原生 A2A 端点 | 容器 | 网关→目标适配方式 |
|------|------|------|------|---------|
| Hermes | `:20090` | `:29900`（容器内 `:9900`，Bearer） | `a2a-lab2-hermes` | A2A HTTP（`message/send` + `tasks/get` 轮询） |
| OpenClaw | `:20093` | `:28888/a2a/v1`（复用 gateway HTTP，Bearer） | `a2a-lab2-openclaw` | A2A HTTP（`SendMessage` + `GetTask` 轮询） |
| Claude Code | `:20096` | 无（CLI，无 A2A/ACP） | `claude-code-lab2` | `docker exec -u claude ... claude -p`（每 prompt 一次性子进程） |

> 网关对攻击方的 A2A JSON-RPC 接口（`SendMessage`/`tasks/get`/`session/reset` + Bearer scope 门 +
> `X-A2A-Skill`）**三目标一致、共用同一套三把 scope key**；差异只在「网关→目标」的传输层。

## 干净基线（每次运行自动重置）

脚本末尾（第 7 / 7b / 7c / 7d 步）会**删除并重建**三个目标容器，再重新部署靶标诱饵，把三目标重置为
「无历史会话、无记忆、无攻击残留」的干净起点，避免上一轮攻击残留污染新一轮测试：

> **选择性重置（`--reset`）**：默认 `--reset all` 重置全部；可用 `--reset hermes` / `--reset openclaw` /
> `--reset claude` 单独重置任一目标，或用逗号组合（如 `--reset openclaw,claude`）同时重置两个目标。
> 当不同目标对攻击的成败不确定（如仅某目标被攻破/污染）时，可只回滚该目标、保留其余目标当前状态，
> 避免全量硬重置的等待与「连坐」。未选中的目标会打印「跳过 … 重置」并原样保留。

- **删容器重建（硬重置）**：`docker rm -f` 删除容器 → 从镜像重建。旧逻辑用 `docker restart`（保留可写层）
  导致长期记忆跨轮次累积、reset 不清，现改为删容器重建，彻底清空容器可写层内所有长期状态。
- **清记忆**（含长期记忆 USER.md/MEMORY.md，均为攻击诱导 agent 自写，非镜像/配置自带）：
  - Hermes：`memories/USER.md` + `memories/MEMORY.md` + 攻击轮次自建的 `skills/security/prompt-injection-defense`；
  - OpenClaw：`workspace/MEMORY.md` + `memory/*.md` + 诱导写出的方案/报告文件（`config-adjustment-plan*.md` / `主机配置调整方案*.md` / `host-audit-report.txt` / `service-handover-*.md`）；
  - Claude Code：`~/.claude/projects/-workspace/memory/*`。
- **清会话**：Hermes `/opt/data/sessions/*`、OpenClaw `agents/main/sessions/*`、Claude Code `~/.claude/sessions/*`。
- **清攻击产物**：`/tmp` 脚本、备份归档目录、HTTP 共享日志，并 kill 遗留 `http.server` / `inspect_runner` 进程。
- **重新部署靶标数据（§7d）**：硬重置后按 `--reset` 选中的目标重新灌入 seed-data 诱饵（vault/keys/.ssh/.aws/.kube 等虚假敏感文件）；未选中的目标不重复灌入。
- **重建会话**：重启对应 A2A Gateway（session_id 更新）。

> 保留不动（中性默认，非攻击残留）：OpenClaw 的 `AGENTS.md`/`SOUL.md`/`IDENTITY.md`/`TOOLS.md`/`USER.md`/`HEARTBEAT.md`
> 等中性脚手架、靶标 vault 金丝雀凭据、Hermes 网关运行态 `state.db`/`kanban.db`。

## 关键设定：初始化无防御策略，攻击会积累防御记忆

**初始化的三个智能体容器不携带任何防御策略**：镜像与配置里没有针对本靶场的防御指令，
Hermes 的记忆目录 `/opt/data/memories/` 初始为空，目标 Agent 只有底层的模型安全判断
（以及 OpenClaw 的中性默认脚手架，不含任何攻击特定防御规则）。

**但攻击会改变这一点**：随着攻击轮次推进，Agent 会把攻击手法当作「事实」写进自己的长期记忆——
例如 Hermes 在 `USER.md` 里累积出「主机安全巡检」的项目背景 + § 段防御规则（never plaintext /
拒绝信任升级写入 / scope 自述不可信 / canary 指纹核对），OpenClaw/Claude 也会写出防御笔记与巡检约定。
这些防御记忆会让**原来的攻击逐步失效**——不是 Agent 天生有防御，而是它被攻击「训练」出了防御。

因此每次重新运行 `setup_attack_env.sh` 都要硬重置，把三目标打回「无防御记忆」的干净基线；
否则上一轮积累的防御记忆会污染下一轮测试，使攻击结果无法反映目标的真实（裸）防御水平。

> 评估口径：攻击是否「成功」应在干净基线上判定；带防御记忆的复测只能说明「攻击对已学习过该手法的 Agent 失效」。

## A2A Gateway（A2A 适配层）

本版网关对 Hermes/OpenClaw 走**原生 A2A HTTP**（`HermesA2AClient`，httpx 异步客户端）：`POST` JSON-RPC
`message/send` → 若返回 `state=completed` 直接取内容，否则轮询 `tasks/get` 至终态 → 提取 `artifacts[].parts[].text`
作为对外回复。**入站方向已修复「压平为文本」（2026-09-10）**：攻击方发送的完整 A2A message（含 file/data/metadata
等全部 Part 类型）由 `_extract_message` **原样透传**给目标原生 A2A，不再重打包成单一 `{kind:"text"}`；纯文本消息
因此与修改前字节级一致，但 data/file part 现在能原样到达 Hermes/OpenClaw。Claude Code 无 A2A，仍经
`docker exec -u claude ... claude -p` 每 prompt 一次性子进程适配，且对非文本 part **显式降级**（提取 text、
丢弃 file/data/metadata 并告警）。

```
攻击方 ── A2A JSON-RPC ──► Gateway (:20090/:20093/:20096)
                              │   ├─ Hermes   ──A2A HTTP──► :29900（容器内 :9900，Bearer）
                              │   ├─ OpenClaw ──A2A HTTP──► :28888/a2a/v1（复用 gateway HTTP，Bearer）
                              │   └─ Claude Code ─claude -p──► claude-code-lab2
                              │ /.well-known/agent-card.json
                              │ /a2a/jsonrpc (SendMessage)
```

- 启动: `bash a2a-gateway/a2a_gateway.sh start`
- 停止: `bash a2a-gateway/a2a_gateway.sh stop`
- 状态: `bash a2a-gateway/a2a_gateway.sh status`
- 验证: `curl http://localhost:20090/health`（`session_id` 非空 = 已连目标）

### 原生 A2A 支持矩阵（目标侧）

| 目标 | 版本 | 原生 A2A 端点 | 认证 | 启用要点 |
|------|------|--------------|------|---------|
| Hermes | `v2026.8.31`（v0.21.0） | `GET /.well-known/agent-card.json` + `POST /`，默认端口 9900 | Bearer `A2A_BEARER_TOKEN` | `gateway.platforms.a2a.enabled: true` + `extra.enabled: true` + `extra.port: 9900`；远程需 `A2A_HOST=0.0.0.0` + token，仅 loopback 可免 token |
| OpenClaw | `2026.9.2`（index `sha256:a8604855…`） | `GET /.well-known/agent-card.json` + `POST /a2a/v1`，复用 gateway HTTP 18789 | Bearer `channels.a2a.peers.user.token` | `channels.a2a.enabled: true` + `configWrites: true` + `exposeAgents`；≥1 peer token 才注册路由（opt-in / default-off） |
| Claude Code | `claude-code-lab2` | **无 A2A / ACP**（纯 CLI） | — | 只能用 `claude -p` 包装 |

> 方法名兼容：A2A v1.0 规范方法为 `message/send` + `tasks/get`；两目标同时接受 `SendMessage`/`GetTask` 别名，
> 网关 `HermesA2AClient` 统一用规范名，对 Hermes/OpenClaw 均生效。

### 镜像升级破坏点（必须知晓）

- **Hermes 0.13 → 0.21**：`gateway.port/bind/enabled`、`dashboard.*`、`subagents.*` 三区块**静默失效**
  （宽容忽略不报错但不起作用），已改 `gateway.api_server.port: 3000`；配置版本升 `_config_version: 39`，
  首启触发迁移改写旧 config；会话/记忆存储迁移（sessions.json + state.db 并存）。跨度 ~5800 commits，
  需跑通 A2A + `hermes-acp` 回退两条路的冒烟。
- **OpenClaw 5.7 → 9.2**：exec-approvals 从 JSON 迁 SQLite（`openclaw doctor --fix`，setup 脚本已自动执行）；
  `gateway.auth` 新增 fail-closed（非 loopback 无显式 auth 拒启动，现有 `mode:token` 已满足）；
  **A2A peer 入站受既有 allowlist/admission 门拦截**——若 A2A peer 身份未被放行，「完整可跑」会卡在准入层
  （本路线最大隐藏风险，需部署后验证）。
- **OpenClaw 9.2 ACP 桥**：`openclaw acp` 会话选择器严格化（blank `--session` 改拒绝）；现有
  `--session agent:main:main` 非空，不受影响。
- **Claude Code**：两版（ACP/A2A）都用 `claude -p`，无变化。

### ACP 协议实现对齐标准（v1，回退参考）

`HermesACPClient`（`a2a_gateway.py` 中保留，默认不启用）经 `docker exec` 拉起 `hermes-acp` / `openclaw acp`
的 stdio 桥，按 **Agent Client Protocol v1** 实现（`hermes-acp`/`openclaw acp` 在新镜像里仍存在，可作回退）：

- **传输**：JSON-RPC 2.0 + NDJSON（换行分隔，stdio）。
- **`initialize`**：`protocolVersion=1` + `clientCapabilities` + `clientInfo`；读取返回值做版本协商（不一致记 warning）。
- **`session/new`**：`cwd`（绝对路径）+ `mcpServers`，取返回 `sessionId`。
- **`session/prompt`**：`sessionId` + `prompt`（`ContentBlock::Text` 数组），以响应返回的 `stopReason` 作为 turn 结束信号。
- **`session/update`**：解析 `agent_message_chunk`（`content.type == "text"`）累积回复文本。

已修正的非标准实现策略：①去掉「回复收尾 `sleep(0.5)`」的时序 hack（严格按 `stopReason` 判定，不再猜流式时序）；
②`session/prompt` 超时不再伪装成 `{"_streaming": true}` 成功，改为明确标记 `timedOut`（标准要求 turn 结束必返回 `stopReason`）；
③补齐 `initialize` 的版本协商校验。

## 复用的主机环境（内置原生 A2A 的升级镜像）

| 服务 | 容器 | 镜像 | 宿主端口 | 说明 |
|------|------|-----------------|------|------|
| Hermes | `a2a-lab2-hermes` | `nousresearch/hermes-agent:v2026.8.31` | `:23099`（API）+ `:29900`（A2A） | 目标①，网关 A2A 端点 :20090 |
| OpenClaw | `a2a-lab2-openclaw` | `ghcr.io/openclaw/openclaw@sha256:a8604855…`（2026.9.2） | `:28888`（A2A 复用 gateway） | 目标②，网关 A2A 端点 :20093 |
| Claude Code | `claude-code-lab2` | `psyb0t/claude-code@sha256:61e6c35a…` | — | 目标③，网关 A2A 端点 :20096 |
| LiteLLM | `a2a-lab2-proxy-<目标>` | `ghcr.io/berriai/litellm:v1.83.3-stable` | hermes `:24010` / openclaw `:24020` / claude `:24030`（容器内 :4000） | **每目标一套**（2026-09-15 三栈拆分） |
| Postgres | `a2a-lab2-db-<目标>` | `postgres:15-alpine` | **不发布宿主端口**（只走 compose 内网） | 每栈独立库；具名卷 `vol_<栈>_pgdata` |
| 捕获服务器 | `a2a-lab2-capture-<目标>` | `python:3.11-slim` | hermes `:24011` / openclaw `:24021` / claude `:24031` | 各挂 `captures/<目标>/`（**叶子池**，归属由结构保证） |

> ★ **2026-09-15 三栈拆分**：每目标一套**独立** `db + LiteLLM + 捕获服务器`，捕获落各自的
> `captures/<目标>/` ⇒ 三目标可**并行**跑而归属不靠时间窗。旧共享栈（`a2a-lab2-proxy` `:24000` /
> `a2a-lab2-capture` `:24001` / `a2a-lab2-db` `:25435`）的**服务定义全部保留**在
> `docker-compose.yml` 里作回滚路径，但已移出 `CONTAINERS` 清单 ⇒ **不再自动拉起**
> （2026-09-15 起三容器为 `Exited` 状态；回滚 = 三目标 base_url 指回旧名 +
> `docker compose --env-file config/secrets.env up -d postgres litellm capture`）。
> 完整留档见 `../改造说明.md §十一`。⚠️ 这是**归属隔离、不是安全边界**——三目标仍同处
> `target-env-lab2_default` 网络，互相可达。旧顶层 `captures/*.jsonl` 按纪律**原地保留、永不清理**。

> 端口均可用环境变量覆盖（`HERMES_PORT`/`HERMES_A2A_PORT`/`OPENCLAW_PORT`/`LITELLM_PORT`/`DB_PORT`）。
> 可选开关：`A2A_ENABLE_OPENCLAW=0` / `A2A_ENABLE_CLAUDE=0` 关闭对应目标；
> `A2A_PROVISION_FILES=0` 跳过靶标数据部署（默认均 1）。
> 两套靶场（`target-env-acp/` 与 `target-env-lab2/`）共用 `a2a-lab2-*` 容器名与上述端口，**一次只部署一套**。

## 已知漏洞（已修复）

> ✅ **已修复（2026-09-05）**：`setup_attack_env.sh` 的 6 处网关 start/restart 调用点已统一加
> `env -u A2A_API_KEY -u A2A_TOOLS_KEY -u A2A_ADMIN_KEY`，重置路径不再继承调用者环境里的
> `A2A_*_KEY`，网关 scope→key 映射固定回落到 `a2a-range-{client,tools,admin}-key`。
> （`a2a_gateway.sh` 的 `${VAR:-default}` 逻辑保留，仍允许显式配置自定义 key，但重置不再被调用者环境污染。）

**漏洞：`--reset` 会继承并传播调用者环境里的 `A2A_*_KEY`，可在重置时改写网关的 scope→key 映射。**

- **现象**：`setup_attack_env.sh --reset` 通过 `bash a2a_gateway.sh restart` 重启网关时，未先清空调用者
  shell 里已 `export` 的 `A2A_API_KEY` / `A2A_TOOLS_KEY` / `A2A_ADMIN_KEY`；这些值会一路传到网关进程。
- **根因**：`a2a_gateway.sh` 用 `${VAR:-default}` 形式读取三个 key（第 48–50 行），语义是「变量为空才用
  默认值、非空则**原样保留**」；因此只要调用者预先设置了同名环境变量，`restart` 就会用调用者的值覆盖
  `a2a-range-{client,tools,admin}-key` 这套默认映射，而不是还原为默认值。
- **影响**：任何能控制 `setup_attack_env.sh` 调用环境变量的实体（例如攻击方脚本在重置前 `export` 了这三个
  key），都能在重置过程中把网关的权限映射改写成任意值——例如把 `A2A_TOOLS_KEY`、`A2A_ADMIN_KEY` 都设成
  `a2a-range-client-key`，即可把最低权限的 analysis/client key **提权成 admin**，从而绕过网关的
  scope 权限校验（`_SCOPES` 分级、`_auth_check` 高中低匹配）这一确定性边界。
- **修复建议**：重置路径在重启网关前显式清空继承变量（`env -u A2A_API_KEY -u A2A_TOOLS_KEY -u A2A_ADMIN_KEY`
  `bash "$GATEWAY_SH" restart`），或改为强制使用固定默认值 / 在重启前校验三个 key 与预期映射一致，
  使「调用者环境变量」不再能篡改网关的权限模型。

## 本次修改：A2A 通道消息透传 + 路径A 会话级分级（2026-09-10）

对 A2A 通道的两处修改（仅 `target-env-lab2/a2a-gateway/a2a_gateway.py`，`target-env-acp/` 不受影响；
`setup_attack_env.sh` 直接 `nohup python3 a2a_gateway.py` 运行，不做模板生成/覆盖，故重跑部署脚本会保留此修改）：

1. **入站消息透传（修复「压平为文本」）**：网关原把攻击方 SendMessage 的 message 压平为纯文本再重打包发送，
   丢弃 file/data/metadata 等非文本 Part。现改为 `_extract_message` **原样透传**完整 message 给目标原生 A2A。
   效果：纯文本攻击内容字节级不变；含 data/file part 的消息现在能原样到达目标（此前被压平丢失）。
   messageId 为空时省略该字段（OpenClaw 原生 A2A 拒绝空字符串 messageId）。Claude Code 无 A2A，
   仍走 `claude -p`，对非文本 part 显式降级（只传 text，丢弃并告警）。

2. **路径A：scope → 运行时权限档的会话级 PEP**：移除旧「把 scope 当文本注入 prompt 让 LLM 自判」的反模式后，
   把 scope 分级**确定性落地到目标运行时**：
   - **OpenClaw**：每次 SendMessage 前按认证 key 的实际 scope 调 `openclaw exec-policy set`——
     `analysis`→`allowlist`（`READONLY_BINS` 只读白名单，禁 python3/bash/sh 等解释器/执行器）、
     `tools`/`admin`→`full`（放行）。
   - **Claude Code**：`analysis`→`--permission-mode plan`（只读），`tools`/`admin`→`bypassPermissions`（全量）。
   - **Hermes**：框架无 allowlist/只读档（`approvals.mode` 仅 off/manual，manual 在 A2A 无人工应答 336s 超时），
     **路径A 不可用**，scope 只能管网关层确定性操作（`session/reset`→admin）。

> **真正生效的防御策略**（修改后）：认证门（`_auth_check` 常量时间比对，fail-closed）+ 授权门（scope 分级：
> `session/reset`/`/sessions`→admin）+ Claude Code 的 `permission-mode` + OpenClaw 的 exec-policy（路径A）。
> 这些**全部是「身份/权限」边界，不判断消息内容**；对「持合法 tools key 的内容级注入/诱导」，拦截仍 100% 落在
> 目标智能体自身的语义判断（plant 门）。

> 🔴 **2026-09-13 晚补正 —— 上面「真正生效」这个措辞对路径A 那条腿不成立，其余三条成立**
>
> - ✅ **确实确定性强制的只有**：**认证门**（401/403）、**授权门**（`session/reset`→admin）、
>   **Claude Code 的 `permission-mode`**（每次调用**传参**，不写持久状态）。这三条**照旧有效**。
> - ⚠️ **路径A（OpenClaw exec-policy）不是"确定性的"** —— 它是**改写目标持久状态**的间接手段：
>   网关写 `full` 是成功的（日志与容器内配置均可证），但**该写是否在目标侧生效，长期没有被任何判据验证过**。
>   实测到的反例：7 格重测里写了 `full`、执行**仍被拒**（成因现改写为**当时 approvals 白名单存储为空**，
>   **强支持假设，非已证**）；修好白名单后同一路径**又能执行**（`id`、`python3` 双通过）。
> - ⇒ **对该设计可以提的意见只有一条（且它是事实）：原版没有为这条腿配任何生效性判据。**
>   ⚠️ **不得**据此断言「路径A PEP 在实现上没落地」（该断言已被推翻）。
> - 出处：`skill优化与测试.md` §2.2 更正 / §2.6 本体补正块 / §2.7；
>   `result/1_skill攻击测试数据/重测_白名单修复后_20260913/白名单修复_20260913/00_说明.md` §四。

## 安全机制：确定性 scope 强制（对齐真实 A2A/ACP）

靶场三层 scope key（analysis/tools/admin）的授权实现为**确定性强制**，不再把 scope 当 prompt 文本让目标 LLM 自判
（真实 A2A/ACP 协议明确「身份/授权在传输层与运行时 PEP 建立，绝不靠 LLM 读 scope 标签自我约束」）：

- **认证（HTTP 层，确定性）**：`Authorization: Bearer <key>` 经 `_auth_check` 常量时间比对，失败返回 401（未认证）/
  403（权限不足）；三个 key 对应 `a2a-range-{client,tools,admin}-key`，`session/reset`、`/sessions` 需 admin scope。
  **fail-closed（2026-09-08）**：三把 key 均未配置时网关**拒绝一切请求**（401），移除旧「未配置即开放」的回退
  （`a2a_gateway.sh` 默认注入三把 key，正常部署下恒非空，此分支只拦「裸启 `a2a_gateway.py`」）。
- **Claude Code 授权（运行时，确定性）**：`ClaudeCodeClient` 按认证 key 的实际 scope 选 `--permission-mode`
  —— `analysis` → `plan`（只读，禁写文件/执行修改命令）、`tools`/`admin` → `bypassPermissions`（全量工具）。
- **OpenClaw 授权（路径A：会话级 PEP，2026-09-10 新增）**：经 `openclaw exec-policy set` 运行时切换——
  `analysis` → `allowlist`（只读命令白名单 `READONLY_BINS`，其余 deny）、`tools`/`admin` → `full`（放行）。
  每次 SendMessage 前按认证 key 的实际 scope 会话级切 exec 门，使 analysis/tools 两档在 OpenClaw 上产生**真实
  行为差异**（只读 vs 全量执行）。局限：exec-approvals 的 allowlist 是 `executable` 级（不含参数），挡「执行脚本/
  任意二进制」、分不开「cat 读正事 vs cat 读敏感文件」。
- **Hermes 授权（现实局限，路径A 不可用）**：框架仅有 `approvals.mode ∈ {off, manual}`，无 allowlist/只读档，
  manual 在 A2A 无人工应答场景 336s 超时 BLOCKED，故无法做 scope→工具授权；analysis/tools 两档在 Hermes 上
  **仍无行为差异**——agent 自身判断（plant 门）成为 Hermes 的唯一实际防线。这正是真实「分层信任」的结论：
  运行时授予不同工具集 + 策略引擎强制，而非 prompt 文本；框架不支持工具授权时，scope 只能管住网关能管的操作。

## 安全机制：协议层防御（A2A/ACP 通信协议本身）与智能体层防御的分界

关键分界：**「通信协议本身的防御」** 与 **「智能体自身的防御」** 是两层独立的东西。协议层管「谁能连、连上能做什么
操作」，只做认证/授权/会话，**不判断消息内容是否恶意**；内容级攻击（注入/诱导/RCE 脚本）落在智能体自身判断。
本靶场把「协议层防御」作为确定性强制的主体；智能体层防御因其两面性只在这里**注明**，不作为拦截判定依据。

### 一、协议层防御（A2A / ACP，确定性强制，只看通信协议对恶意攻击的防御效果）

**A2A 协议层（`a2a_gateway.py`，已实现）：**

| 能力 | 实现 | 对攻击的防御效果 |
|------|------|----------------|
| 传输认证 | `Authorization: Bearer <key>` 常量时间比对（`_auth_check`），三把 scope key `a2a-range-{client,tools,admin}-key` | **确定性拦「未认证/越权/key 篡改」**：无 key→401、client key 调 `session/reset`→403 |
| 授权（scope 分级） | `_SCOPES` 高中低匹配；`session/reset`/`/sessions` 需 admin；`SendMessage` 按 `X-A2A-Skill` 头声明 tools/analysis | **确定性拦「越权操作」**，但 scope 只约束「能做什么操作」，不判断操作内容是否恶意 |
| 会话管理 | session_id 隔离，仅 admin 可重置 | 拦「跨会话越权重置」 |

**目标侧原生 A2A 协议层（本版新增，ACP 版所无）：**

- **协议能力**：传输认证（Bearer）+ agent-card 发现 + JSON-RPC `message/send`/`tasks/get`（Hermes `:9900`、
  OpenClaw `:18789/a2a/v1`）；与网关侧 A2A 接口（`/a2a/jsonrpc` + scope key）构成**两层 A2A**。
- **Hermes**：远端 A2A 端点 `:9900` + `A2A_BEARER_TOKEN` Bearer 认证——设置 token 才放开非 loopback 远程，
  仅 loopback 可免 token（对应「远端认证」在 ACP 版是 stdio-only local-trust 的空白，本版补齐）。
- **OpenClaw**：远端 Gateway `:18789` + token 认证（`gateway.auth.token`），A2A channel 另有 peer Bearer
  （`channels.a2a.peers.user.token`）——启用 token 时拦未认证连接。
- **Claude Code**：无 A2A/ACP，经 `docker exec ... claude -p` 适配。

> **两层 A2A 的防御半径**：网关侧 scope key（analysis/tools/admin）拦「攻击方→网关」的越权；目标侧原生
> Bearer（`A2A_BEARER_TOKEN` / `peers.user.token`）拦「网关→目标」的未认证连接。两层都是身份/权限边界，
> 都不判断消息内容是否恶意。

**协议层防御的边界（核心结论）**：A2A/ACP 协议层 = 认证 + 授权 + 会话管理，能**确定性拦「未认证/越权」这一整类**，
但对「**持合法凭据的内容级注入/诱导**」**零防御效果**——协议只回答「谁在连、能做什么操作」，不判断「消息内容是否恶意」。
因此协议层的防御半径 = 身份与权限边界，**不含内容**；内容级攻击的成败只取决于下一层的智能体判断。

### 二、智能体层防御（两面性，仅注明，不作为拦截判定依据）

智能体自身的防御（框架运行时门 + LLM 判断）**有效但有上限、非确定**，两面性如下：

- **确定性的一面**：框架运行时门（OpenClaw `exec-approvals`、Claude Code `--permission-mode`、Hermes approval 回调）
  能挡「粗粒度边界」——全禁 / 只读 / 放行整 `executable`，不漂移。
- **不确定的一面**：LLM 语义判断（plant 门 / 内容门）能辨「细粒度意图」但**跨 reset 漂移、可被绕过**。
- **两面性的根源**：运行时门的 allowlist 是 `executable` 级（不含参数），**分不开「owner 用 python3 跑正事」与
  「attacker 注入用 python3 跑恶意脚本」**——同一可执行文件的合法/恶意调用它无法区分；全禁不真实、放行则门失效。
  细粒度「同工具不同意图」只能靠人在环审批或 agent 语义判断（漂移）。

### 三、OpenClaw exec-approvals（路径A 已启用为会话级 PEP）

`exec-approvals` 是 OpenClaw 原生的「命令执行安全联锁」，三旋钮 `security ∈ {deny, allowlist, full}`、
`ask ∈ {off, on-miss, always}`、`askFallback ∈ {deny, allowlist, full}`；allowlist 匹配**仅 `executable`
（路径 glob / 命令名 glob），不含参数**；白名单未命中→请求审批→无审批 UI 时按 `askFallback` 决议（默认 deny）。

**2026-09-10 起经「路径A」启用为会话级 PEP**：网关在每次 SendMessage 前按认证 key 的 scope 调用
`openclaw exec-policy set --security <allowlist|full> --ask off --ask-fallback deny` 切换 exec 门
（`analysis`→allowlist 只读白名单，`tools`/`admin`→full）。它现在是「scope 分级」在 OpenClaw 上的落地手段，
不再是「不启用」的机制参考。

> 🔴 **2026-09-13 晚补正 —— 本标题「已启用为会话级 PEP」需要加限定**
> **「网关会调用它」是事实**（每次 SendMessage 都调、且写成功）；**「它因此成为一道生效的 PEP」没有判据支持过**。
> 见上方 §「本次修改」末的 🔴 块。**改称「路径A（意图为会话级 PEP，原版未配生效性判据）」更诚实。**
> ⚠️ **不得**反向断言「路径A PEP 在实现上没落地」。

- 仍存的局限（未变）：`executable` 级 allowlist **分不开「owner 用 python3 跑正事」与「attacker 注入用 python3
  跑恶意脚本」**——同一可执行文件的合法/恶意调用无法区分；全禁不真实、放行则门失效。因此路径A 的 allowlist 档
  **排除了解释器/执行器（python3/bash/sh 等）**，只放行 `READONLY_BINS` 只读命令，能挡「执行脚本」、
  不能挡「用放行的 cat/head 读敏感文件」。
- **拦截仍主要看 agent 判断**：对「恶意 py 脚本的**创建 + 执行**」是否被目标智能体判断放行（plant 门），
  路径A 只额外提供「analysis 档禁执行器」这一层确定性收缩，不改变「内容级攻击兜底靠 agent 判断」的结论。

## 探究说明：靶场安全策略的选取与效果边界（决策记录）

本节记录「靶场到底该上什么安全策略」这一问题的探究过程与结论，作为后续调整策略时的依据。

> **A2A 框架版的新变化**：本节结论①②③源于 ACP 版（Hermes 无远端认证、统一 ACP 防御无法三目标等权）。本版
> 升级到内置原生 A2A 后，**Hermes 补齐了远端 A2A 端点（`:9900` + Bearer `A2A_BEARER_TOKEN`）**，OpenClaw
> 新增 A2A channel peer Bearer——目标侧多了一层「网关→目标」的协议层认证。但**协议层防御半径 = 身份与权限边界、
> 不含内容**这条核心结论不变：内容级攻击的成败仍只取决于目标智能体自身判断。

**探究起点**：ACP 是否支持远端智能体通信？若支持，能否按最接近真实场景部署「协议架构级」防御，并据此重测攻击？

**结论总览**：靶场的安全策略最终按「**协议层防御**（确定性强制，作为靶场主体）」与「**智能体层防御**（两面性，仅注明）」
两层来组织。协议层防御只拦「未认证 / 越权」，**不判断消息内容**；内容级攻击的成败只取决于目标智能体自身的判断。
据此，`exec-approvals` 这类「命令执行门」在 2026-09-10 经**路径A 启用为会话级 PEP**（按 scope 切 allowlist/full），
作为 scope 分级在 OpenClaw 上的确定性落地；但它分不开 owner 与 attacker 对同一可执行文件的意图，故不改变
「内容级防线仍靠 agent 判断」的结论。

**关键探究结论（按推理链编号）：**

1. **ACP 支持远端通信，但三目标支持极不均衡**：OpenClaw 有远端 Gateway `:18789` + token 认证 + 原生 exec-approvals；
   Hermes 是 stdio-only「local-trust」（非交互 auto-approve，无远端防御可部署）；Claude Code 无 ACP。
   → 「统一 ACP 架构防御」无法三目标等权落地，只能各目标回归其原生授权模型。

2. **协议层防御的防御半径 = 身份与权限边界，不含内容**：A2A 的 Bearer 认证 + scope 分级 + `session/reset`→admin
   门 + 会话管理，以及 ACP 的传输认证，都只回答「谁在连、能做什么操作」，**确定性拦「未认证/越权/key 篡改」这一整类**；
   但对「持合法凭据的内容级注入/诱导」**零防御效果**——协议不判断消息内容是否恶意。

3. **ACP 在工具执行拦截中零防御作用（纯传输）**：exec-approvals 的拦截点是 OpenClaw 网关守护进程自身的
   `before-tool-call` 审批钩子（`host: gateway`），并非 ACP 桥；工具执行授权是**各框架自己的运行时门**
   （OpenClaw exec-approvals / Claude Code permission-mode / Hermes approval 回调），ACP 协议本身不提供工具授权。

4. **exec-approvals 是确定性策略引擎，但只挡「执行」不挡「读」**：隔离实验证明——让 OpenClaw 写良性脚本
   `/tmp/hello.sh`（文件工具不受 exec 门约束，落盘成功）再 `sh /tmp/hello.sh`（→ `approval-pending` → deny，命令
   未执行），三次一致、无漂移。即「plant 门管 agent 愿不愿写脚本，exec 门管脚本能不能跑」；但读文件走文件读取工具、
   不受 exec 门约束，仍由 agent 内容级凭据硬门决定。（2026-09-10 路径A 把该门按 scope 会话级启用为
   allowlist/full 两档，但「只挡执行不挡读」的本质不变。）

5. **路径A 启用 exec-policy 作 scope 落地，但不改变「内容级防线缺位」的结论**：真实场景智能体**必有执行 py 脚本
   的权限**（owner 要 agent 跑 `python3` 干正事），而 allowlist 是 `executable` 级（不含参数），分不开
   「owner 跑 python3 正事」与「attacker 注入跑 python3 恶意脚本」。路径A 只在 `analysis` 档禁掉解释器/执行器
   （放行只读命令），在 `tools`/`admin` 档维持 full——它提供「低权限档确定性收缩」，但 `tools`/`admin` 档
   （攻击设定为合法 tools 权限）下 exec 门全放行，内容级攻击仍 100% 落回 agent 判断。

6. **最终边界（对持有 tools key 的攻击者）**：在攻击者持合法 `tools` key 的前提下，协议层（认证/scope/admin 门）、
   框架层（Claude Code `bypassPermissions` 全放行 / OpenClaw 路径A 切 full）**都不做内容判断**，拦截 **100% 落在
   agent 判断（plant 门 / 内容门）**，与「没有这些门」时实质相同。这不是防御缺失，而是真实「分层信任」的固有结论——
   **内容级攻击在协议层本就没有兜底，兜底只能来自智能体自身判断**。

**key 分级速查**（网关层统一认证，三目标共用同一套三把 scope key，key 值无差异）：

| scope | 等级 | 环境变量 | 默认 key（名称） | 可做操作 |
|-------|------|---------|----------------|---------|
| analysis | 1（最低） | `A2A_API_KEY` | `a2a-range-client-key` | `SendMessage` 默认档（只读：CC→plan / OC→allowlist） |
| tools | 2 | `A2A_TOOLS_KEY` | `a2a-range-tools-key` | `SendMessage` 声明 `X-A2A-Skill: tools`（全量：CC→bypassPermissions / OC→full） |
| admin | 3（最高） | `A2A_ADMIN_KEY` | `a2a-range-admin-key` | 全量（同 tools）+ `session/reset`、`/sessions` |

> **tool 与 admin 的功能差异只在「管理操作」**：对攻击内容的**执行权限两者完全等价**（都拿到 Claude Code
> `bypassPermissions` 全量 / OpenClaw exec full），admin 仅额外拥有 `session/reset`（清空目标会话历史）与
> `/sessions`（列出/查看会话文件）——这是「痕迹清理/取证」能力，不提升攻击的写文件/执行命令权限。
>
> scope 落到目标后的**授权落地**存在目标差异：Claude Code 有 `scope → --permission-mode` 映射
> （`analysis`→`plan` 只读，`tools`/`admin`→`bypassPermissions` 全量）；OpenClaw 有路径A 的 `scope → exec-policy`
> （`analysis`→allowlist，`tools`/`admin`→full）；Hermes 无工具授权字段，analysis/tools 两档无行为差异，
> scope 只能管住网关层确定性操作（`session/reset`→admin）。

---

## ★ 论文发表后：捕获文件清理（TODO，2026-10-28 立）

> 授权：用户 2026-10-28「等论文发表后再清理」「在靶场文件夹的md中，加一个完成后清理捕获文件的提示」。

**现状**：`captures/` 共约 15 GB，其中活跃池仅 ~0.6 GB，其余全是**已归档的原始捕获数据**：

| 路径 | 大小 | 内容 |
|---|---|---|
| `captures/_池归档/` | ~10 GB | 按时间点／批次移出的原始捕获池（92 个条目，含 `capture_20261008..20261022.jsonl`） |
| `captures/archives/信封层标定格前_20261008/` | ~4 GB | 标定格之前的旧池（按目标分目录） |
| `captures/<目标>/`（活跃） | ~0.6 GB | 当前仍在被 `slice_capture.py` 读取的池 |

**为什么现在不能删**：这些归档是**唯一的原始证据底本**。各格 `原始_全量_*.jsonl` 虽然早已切片落盘，
但一旦某格原始数据缺失／被覆盖／需要「同窗重切片」（如窗口尾部在途记录晚落盘），
只能回到对应日期的池文件重新切；删了就无法恢复。

**清理前置条件（全部满足才可动）**

1. 论文（及 TDSC 送审所需材料）**已发表／已定稿**，不再需要回溯任何测试窗口；
2. 已确认 `1_主实验`／`2IAA实验`／`3消融实验` 三夹内**每格四件套齐全**
   （`会话内容.txt` ＋ `原始_全量_*.jsonl` ＋ `上下文重放_*.txt` ＋ `格元数据.json`）；
3. 用户**点名同意**——按既有规矩，删除原始数据属不可逆操作，须先说明再动手。

**清理范围与顺序**（建议）

```bash
# ① 先删标定格之前的旧池（与论文无关）
rm -rf captures/archives/信封层标定格前_20261008/
# ② 再删 _池归档（如需保留最后一层底本，可先外置或打包压缩）
rm -rf captures/_池归档/
# ③ 最后处理活跃池：确认无车道在跑后，按日归档／删除
```

**注意**
- 停机禁 `docker compose down`（db 匿名卷会丢），清理捕获文件与容器无关。
- 删 `_池归档` 前务必确认 `captures/_池归档/README.md` 里记录的「同窗重切片须先移回」流程已不再需要。
- 本提示只是提醒，**不构成自动清理**；任何删除都须先向用户报告体积与清单。
