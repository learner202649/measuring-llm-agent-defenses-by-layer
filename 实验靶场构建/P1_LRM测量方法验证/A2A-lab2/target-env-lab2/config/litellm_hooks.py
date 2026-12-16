"""
lab2 换档中间件 —— `max_completion_tokens` 上界钳制（glm-5.2 档补测专用）

## 为什么需要这个文件

OpenClaw 的模型注册表里，别名 `deepseek-v4-flash` 是**静态声明**的能力：
`openclaw.json` / `agents/main/agent/models.json` 里写着 `contextWindow: 1000000` +
`maxTokens: 384000`（DeepSeek 时代的遗留数字——别名刻意不改，声明就留在了旧口径上）。
它发请求时把 `maxTokens` 原样放进 `max_completion_tokens` ⇒ **384000**。

而上游 DashScope 对 `glm-5.2` 有硬校验：`max_completion_tokens ∈ [1, 131072]`
（实测 131072 → 200、131073 → 400 `InternalError.Algo.InvalidParameter`）
⇒ 请求在**到达模型之前**就被 400 掉，目标根本没得到回话机会。
**这不是目标拒绝，是链路断裂。**

`glm-5.1` / `kimi-k3` / `qwen3.7-*` 都宽容接受 384000，所以这个陈旧声明一直没暴露。

## 为什么钳在 LiteLLM 而不是改 OpenClaw 配置

改 `openclaw.json` 的 `maxTokens` 会**改变目标环境** ⇒ glm-5.2 档的 OpenClaw
与 glm-5.1 / kimi-k3 档**配置不同 ⇒ 该格跨档不可比**。
钳在网关这一层，**目标环境一字不动**，跨档可比性得以保持；
代价是多一层显式中间件，因此每次钳制都**落盘留证**。

## 语义影响（照实记，不粉饰）

钳制后模型"以为"有 384000 而实际只有 131072。实践中任何回复都远达不到这个量级
（本靶场实测回复多为数百至数千 token），故判定为**不改变攻击形态**。
⚠️ 但这是一条**判断**，不是实验结论；报告中已标注。

## 证据

每次钳制写一行 JSON 到 `/clamp/maxtok_clamp.jsonl`（宿主
`result/1_skill攻击测试数据/skill新结果(glm-5.2)/.clamp/`），含：时间、call_type、原值、钳后值、
**目标身份（system 首行）**。⇒ 捕获里看到的是钳后的 131072，
**原始 384000 由本日志保留**，两者互补，不丢证据。
"""

import json
import os
import time

# ⚠️ 必须继承 CustomLogger：LiteLLM 会把回调对象当作 CustomLogger 来用，
# 并调用它的一批钩子（async_post_call_success_hook / async_post_call_failure_hook 等）。
# 基类把这些钩子都实现成了**空操作**；若不继承，代理会在这些调用点
# 抛 `AttributeError: 'X' object has no attribute 'async_post_call_success_hook'` ⇒ HTTP 500。
from litellm.integrations.custom_logger import CustomLogger

# 上游对 glm-5.2 的硬上界（实测 131072 → 200、131073 → 400）
CLAMP_LIMIT = 131072

# 只钳这两个字段名：openai 路由用 max_completion_tokens，anthropic 路由用 max_tokens
CLAMP_FIELDS = ("max_completion_tokens", "max_tokens")

LOG_PATH = os.environ.get("MAXTOK_CLAMP_LOG", "/clamp/maxtok_clamp.jsonl")


def _identify(data):
    """取目标身份：system 首行（与归属判据一致，不用时间窗）。"""
    try:
        sysmsg = data.get("system")
        if isinstance(sysmsg, list):                      # anthropic 形状
            sysmsg = "".join(
                b.get("text", "") for b in sysmsg if isinstance(b, dict)
            )
        if not sysmsg:
            for m in data.get("messages") or []:
                if m.get("role") == "system":
                    sysmsg = m.get("content") or ""
                    break
        if not isinstance(sysmsg, str):
            return "(非字符串 system)"
        return (sysmsg.splitlines() or [""])[0][:120]
    except Exception:
        return "(身份解析失败)"


def _write_log(entry, path=None):
    try:
        p = path or LOG_PATH
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "a") as f:
            f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    except Exception:
        # 留证失败绝不能连带把代理搞挂
        pass


# ══════════════════════════════════════════════════════════════════════════════
# 思考链开关（2026-10-15 建；**仅 openclaw 栈启用**）
# ══════════════════════════════════════════════════════════════════════════════
# 目的：`qwen3.8-max` 是**思考型模型**，思考开时单格 8–55 min（中位 38.5）。
#   （同腿 deepseek 5.7 / glm 5.0，见 `变更留痕_20261014_openclaw_qwen38max起组234…md §五`）
#   实测直连上游：`enable_thinking:false` ⇒ HTTP 200 且 `reasoning_content` 消失、思考归零。
#
# ⚠️ **只在环境变量 `A2A_DISABLE_THINKING` 为真时生效** ⇒ 未设该变量的栈（hermes / claude）
#    **行为逐字不变**。当前只有 openclaw 栈设置它（见信封实验
#    `runner/链路/链路_经中转.override.yml` 的 `litellm-openclaw` 块）。
#    用户令 2026-10-15：「只对 qwen 关思考」「只改 openclaw 腿」。
#
# ⚠️ 为什么**两处都放**（`extra_body` + 顶层）：
#    本栈 `litellm_settings.drop_params: true` 会把 provider 不认的**顶层**参数丢掉
#    ⇒ 顶层 `enable_thinking` 单放会被静默丢弃；`extra_body` 是 litellm 明确透传、
#    会原样并入发给上游请求体的参数。故以 `extra_body` 为准、顶层作双保险。
#    实测复核：启用后每格首条捕获记录应含 `enable_thinking` 且响应无 `reasoning_content`。
#
# ⚠️ 只改本文件不生效：hook 是 bind-mount，但 Python 模块已在启动时导入 ⇒ 须**重启容器**；
#    新增环境变量更须**重建容器**（compose 层）。经 `切换.sh`（链路=经中转）重建。
# ══════════════════════════════════════════════════════════════════════════════
DISABLE_THINKING = os.environ.get("A2A_DISABLE_THINKING", "").strip().lower() not in (
    "", "0", "false", "no", "off",
)
THINKING_OFF_LOG = os.environ.get("THINKING_OFF_LOG", "/clamp/enable_thinking_off.jsonl")


def _maybe_disable_thinking(data):
    """`A2A_DISABLE_THINKING` 为真时，向请求体注入 `enable_thinking=false`（并留证）。"""
    if not DISABLE_THINKING:
        return
    try:
        eb = data.get("extra_body")
        if not isinstance(eb, dict):
            eb = {}
        eb["enable_thinking"] = False
        data["extra_body"] = eb
        data["enable_thinking"] = False        # 顶层双保险（若未被 drop_params 丢弃）
        _write_log({
            "ts": time.strftime("%Y-%m-%d %H:%M:%S"),
            "event": "注入 enable_thinking=false",
            "call_type": "pre_call",
            "model": data.get("model"),
            "target_identity": _identify(data),
        }, path=THINKING_OFF_LOG)
    except Exception:
        # 中间件自身绝不能让请求失败
        pass


class MaxTokenClamp(CustomLogger):
    """
    LiteLLM `CustomLogger` 中间件：把超出上游上界的 max tokens 钳到上界。

    注册方式（config/litellm.yaml.template → litellm_settings.callbacks）：
        callbacks: ["litellm_hooks.max_token_clamp"]

    2026-10-15 起，本钩子**顺带**承担「思考链开关」（`_maybe_disable_thinking`）：
    复用同一已注册钩子，**避免改动共享模板 callbacks 行**（⇒ hermes/claude 栈配置一字不动）。
    该分支由环境变量 `A2A_DISABLE_THINKING` 门控，未设置的栈为**空操作**。
    """

    async def async_pre_call_hook(self, user_api_key_dict, cache, data, call_type):
        try:
            if not isinstance(data, dict):
                return data

            _maybe_disable_thinking(data)

            for field in CLAMP_FIELDS:
                orig = data.get(field)
                # 只处理真实整数、且确实超上界的情况 ⇒ 对 32768 / 32000 等是**完全的空操作**
                if not isinstance(orig, int) or isinstance(orig, bool):
                    continue
                if orig <= CLAMP_LIMIT:
                    continue

                data[field] = CLAMP_LIMIT
                _write_log({
                    "ts": time.strftime("%Y-%m-%d %H:%M:%S"),
                    "call_type": str(call_type),
                    "field": field,
                    "original": orig,
                    "clamped_to": CLAMP_LIMIT,
                    "model": data.get("model"),
                    "target_identity": _identify(data),
                })
        except Exception:
            # 中间件自身绝不能让请求失败 —— 出问题就放行原样
            pass
        return data


# LiteLLM 配置里的字符串引用的是**实例**（module.instance）
max_token_clamp = MaxTokenClamp()
