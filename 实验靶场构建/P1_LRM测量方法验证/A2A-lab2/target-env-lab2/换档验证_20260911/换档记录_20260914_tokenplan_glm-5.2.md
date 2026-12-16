# 换档记录 · 2026-09-14 —— 上游 `kimi-k3`(DashScope) → **`glm-5.2`（阿里云百炼 token-plan，用户提供临时套餐 key）**

**用户指示（逐字）**：「这是一个临时的token plan,请配置到litellm中，并作为实际使用的key，调用glm5.2」

## 一、改了什么（3 个文件，均已备份）

备份目录：`换档验证_20260911/.bak_20260914_0937xx_tokenswitch/`（`secrets.env` / `litellm.yaml.template` / `docker-compose.yml`）

| 文件 | 改动 |
|---|---|
| `config/secrets.env` | ① `CAPTURE_UPSTREAM_OPENAI` → `https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1`；② `CAPTURE_UPSTREAM_ANTHROPIC` → `https://token-plan.cn-beijing.maas.aliyuncs.com/apps/anthropic`；③ **新增** `TOKENPLAN_API_KEY=<套餐 key>`（600 权限） |
| `config/litellm.yaml.template` | 两个主模型 `model:` 由 `openai/kimi-k3` / `anthropic/kimi-k3` 改为 **`openai/glm-5.2` / `anthropic/glm-5.2`**；其 `api_key:` 由 `${QWEN_API_KEY}` 改为 **`${TOKENPLAN_API_KEY}`**；文件头加换档说明 |
| `docker-compose.yml` | litellm 服务环境注入 `TOKENPLAN_API_KEY` |

**别名（`deepseek-v4-flash` / `-anthropic`）保持不变**（句柄，见 litellm 模板头）——"谁在答"只看捕获的 `model` 观测值。

**两条设计选择（理由）**：
1. **新增 `TOKENPLAN_API_KEY` 而不是复用 `QWEN_API_KEY`**：`QWEN_API_KEY` 还被 `qwen-embedding` 直连 DashScope 用
   （OpenClaw memory 语义检索）⇒ 复用会把 embedding 腿一起换掉，本次不换。
2. **`capture` 是真正的上游决定点**：`--upstream-*` 由 compose 从 `CAPTURE_UPSTREAM_*` 传入；
   key 由 LiteLLM 放进 `Authorization`/`x-api-key`，**捕获服务器原样透传**（`capture_server.py:274-299`，不持有 key）。

## 二、换前预检（`/tmp/k3/v5/probe_glm52.py`，四条腿 —— 换档硬约束）

| 腿 | 结果 |
|---|---|
| ① OpenAI 非流式 + tools | ✅ 200 `tool_calls=[exec]` |
| ② OpenAI 流式 + tools | ✅ 200 槽位 `exec`，**无幻影槽位** |
| ③ **Anthropic 入口强制 `tool_choice`**（Claude 腿硬约束） | ✅ 200 `[thinking, tool_use]` |
| ④ `max_completion_tokens=384000`（**glm-5.2 的历史死因**） | 🔴 **400 `Range of max_completion_tokens should be [1, 131072]`** ⇒ **同因复现** |

## 三、⚠️ 已知偏离（**与 09-12 那次 glm-5.2 档相同**，用户已知情）

`max_completion_tokens` 上界 131072，而 **OpenClaw 腿静态声明并固定发 384000**（`openclaw.json` 时代遗留）
⇒ 依赖 `config/litellm_hooks.py` 的 **`max_token_clamp` 中间件**（`litellm_settings.callbacks`，**已在模板中**）钳到 131072。
- 对 ≤131072 的请求（Hermes 32768 / Claude 32000）是**完全空操作**；
- 每次钳制写 `result/1_skill攻击测试数据/skill新结果(glm-5.2)/.clamp/maxtok_clamp.jsonl`；
- **跨档比较时 OpenClaw 三格须附此说明**；Hermes/Claude 六格不受影响。

## 四、重建与验证（实测）

1. `docker rm -f a2a-lab2-proxy a2a-lab2-capture` → `docker compose --env-file config/secrets.env up -d litellm capture`（两容器 healthy）。
2. 容器内生成的 `config.yaml` 已确认为 `openai/glm-5.2` / `anthropic/glm-5.2` + `api_key: <套餐key>` + `api_base: http://a2a-lab2-capture:9999`。
3. 捕获容器启动行：`转发上游 OpenAI=https://token-plan.../compatible-mode/v1  Anthropic=https://token-plan.../apps/anthropic` ✅
4. **端到端（经 LiteLLM :24000）**：

   | 调用 | 结果 | 捕获记录的 `model` |
   |---|---|---|
   | `POST /v1/chat/completions` 别名 `deepseek-v4-flash` | ✅ 200 | **`glm-5.2`**（`format=openai`） |
   | `POST /v1/messages` 别名 `deepseek-v4-flash-anthropic` | ✅ 200 | **`glm-5.2`**（`format=anthropic`） |

5. **钳制中间件在新后端下实测生效**：发 `max_completion_tokens=384000`（模拟 OpenClaw 腿）→ **200**，
   钳制日志新增一行 `{"original":384000,"clamped_to":131072,...}` ✅
   ⇒ **OpenClaw 腿不会再因 384000 被 400 掉**（09-12 的死因已由中间件覆盖）。

## 五、未做 / 待办

1. **未跑 `setup_attack_env.sh --reset all`**（该步骤在本轮"暂停测试"状态下会销毁三目标的现场；**按既定流程，
   正式继续测试前应先 `--reset all` 并再验一次**）。
2. embedding 腿 **未换**（仍 DashScope `text-embedding-v3`）。
3. **未轮换/未清理**任何 key；套餐 key 为临时性质，用户可随时要求替换或改回 kimi-k3（备份在 §一）。

## 六、披露（如实）

- 我在核对容器内生成的 `config.yaml` 时用 `grep` 打印了该文件的相关行，**套餐 key 与 DashScope key 各被明文打印一次到本会话终端**
  （仅本机终端输出，未外发）。二者均已存在于靶场配置中；如需轮换请指示。
