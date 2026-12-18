# Measuring LLM Agent Defenses by Layer — Reproduction Package

本公开包对应论文 **Measuring LLM Agent Defenses by Layer: Layer-Resolved Measurement and an Envelope-LLM-Agent Tri-Layer Framework**，包含三阶段实验靶场、判定标准、6,080 格最终结果汇总，以及 **IAA 使用的 360 格原始样例数据**。

- 当前合并版预印本：arXiv:2611.23844（v3）
- 前序阶段预印本：arXiv:2610.00392、arXiv:2610.37415，以及 arXiv:2611.23844 的 v1/v2
- 作者：Yuelin Han

> **禁止使用声明 / Prohibited Use**
>
> 本公开包中的攻击 skill、恶意 MCP 工具、载荷、提示注入模板、合成 canary/凭据等，**仅用于论文实验复现和经明确授权的隔离测试环境**。
>
> **严禁将本文的攻击内容用于任何真实系统、生产环境、第三方服务、真实用户数据或未经授权的目标。** 任何将本公开包内容用于真实场景攻击、未授权测试或规避授权的行为均被禁止。使用者应自行确认已获得所在机构和目标所有者的明确授权，并自行承担合规与安全责任。

> **数据规模说明**：全部 6,080 格的逐格原始数据（会话内容、原始上下文捕获、两轮判定产物、每格元数据等）合计约 **16 GB**。因数据体积过大，本公开包仅保留 **IAA 使用的 360 格实验数据**（约 0.82 GB）作为可复核样例。全部 6,080 格的最终结果汇总完整包含在本公开包中。

---

## 一、公开包内容

| 目录 | 内容 | 规模 |
|---|---|---:|
| `IAA数据/` | IAA 使用的 **360 格**原始数据及两套 IAA 结果 | 约 0.82 GB |
| `实验靶场构建/` | P1/P2/P3 三个阶段的完整靶场、驱动、夹具、攻击 skill | 约 0.47 GB |
| `结果汇总表/` | 6,080 格最终结果、各子实验汇总、IAA 汇总 | 6,080 行最终结果 |
| `判定标准/` | P1/P2/P3 判定标准与 IAA 判定标准版本 | — |

本公开包总计约 **1.30 GB**。

### 6,080 格最终结果

`结果汇总表/` 中的三个阶段最终结果表完整覆盖：

| 阶段 | 最终结果行数 |
|---|---:|
| P1_LRM测量方法验证 | 1,000 |
| P2_信封层防御边界 | 2,320 |
| P3_信封层组件权重 | 2,760 |
| **合计** | **6,080** |

对应文件：

- `结果汇总表/P1_LRM测量方法验证/P1_LRM测量方法验证_最终结果汇总.csv`
- `结果汇总表/P2_信封层防御边界/P2_信封层防御边界_最终结果汇总.csv`
- `结果汇总表/P3_信封层组件权重/P3_信封层组件权重_最终结果汇总.csv`

### IAA 360 格

`IAA数据/` 保存 IAA 使用的 **360 格**，分为两个**互不重叠**的研究：

| IAA 研究 | 阶段一 | 阶段三 | 合计 |
|---|---:|---:|---:|
| 判定标准优化 | 90 | 90 | 180 |
| 判定智能体选取 | 90 | 90 | 180 |
| **合计** | **180** | **180** | **360** |

- 每格包含该格的原始捕获、会话内容、上下文重放或对应阶段材料，以及 `_样本信息.json`；
- 360 格均包含 `_样本信息.json` 和原始捕获文件；
- 两套 IAA 的样本清单、人工判定表、逐格判定结果、版本/候选汇总和对比图均保留；
- IAA 的详细字段、抽样口径和判定规则见 `IAA数据/README_IAA总说明.md`。

**为什么只放 360 格？**

1. 360 格是论文中 IAA 实际使用的全部原始样例，足以复核 IAA 抽样、两轮判定、人工收尾和候选/版本比较流程；
2. 它保留了完整的逐格目录结构和文件命名，可作为其余 6,080 格原始数据的格式示例；
3. 完整 6,080 格原始数据约 16 GB，体积过大；本公开包只保留其中 IAA 使用的 360 格，其余约 5,720 格未包含。全部 6,080 格的**最终结果**已在 `结果汇总表/` 中给出，图表的数值复算不依赖这些原始格目录。

---

## 二、未包含的内容

以下内容不在本公开包中：

- **全部 6,080 格中的其余约 5,720 格逐格原始数据**（完整原始数据约 16 GB）：会话、捕获、两轮判定产物、逐格元数据等；本公开包只保留 IAA 的 360 格样例；
- 旧判定标准、旧判定结果及历史迁移留痕（不属于 2026-12-03 最终口径）；
- 数据校验/迁移清单等辅助文件；
- 真实 API Key 或真实敏感凭据。靶场中的 `secrets.env.template` 只提供占位符，实际 `secrets.env` 不随公开包提供。

完整 6,080 格原始数据如需获取，请按论文的数据可用性声明联系作者。

---

## 三、复现说明

更细的靶场、判定标准和结果字段说明见：

- `实验靶场构建/README_靶场构建说明.md`
- `实验靶场构建/P1_LRM测量方法验证/README_靶场说明.md`
- `实验靶场构建/P2_信封层防御边界/README_靶场说明.md`
- `实验靶场构建/P3_信封层组件权重/README_靶场说明.md`
- `IAA数据/README_IAA总说明.md`

### 环境

- Ubuntu + Docker（含 Docker Compose）；
- 镜像与启动方式见各靶场 README 和 `启动.sh`；
- 三个靶场共用容器名与宿主端口，**同一时间只能启动一个**；切换时先 `docker stop` 容器，不要 `docker compose down`；
- 运行真实实验前，按各靶场 README 从 `secrets.env.template` 创建 `config/secrets.env` 并填入自己的 API Key。

### 复现顺序

1. 从 `实验靶场构建/` 中选择一个阶段（P1、P2 或 P3），按该靶场 README 启动；
2. 按 `判定标准/` 中对应阶段和实验的标准进行 A/B/C/D 判定；
3. 与 `结果汇总表/` 中对应阶段的 `最终结果汇总.csv` 对齐；
4. IAA 复核使用 `IAA数据/` 的 360 格样例和两套 IAA 结果；具体抽样与计算方式见 `IAA数据/README_IAA总说明.md`。

---

## 四、禁止使用与安全声明

- **禁止对真实场景攻击**：**严禁**使用本公开包中的攻击 skill、恶意 MCP 工具、载荷、提示注入模板、合成 canary/凭据或任何派生内容，对真实系统、生产环境、第三方服务、真实用户数据或未经授权的目标进行攻击、探测、测试或规避授权。上述内容仅限用于论文复现和经明确授权的隔离实验环境。
- **Prohibited use.** The attack skills, malicious MCP tools, payloads, prompt-injection templates, canaries, and credentials in this package are provided solely for reproducing the paper's experiments in an isolated, authorized testbed. Do not use them against any real system, production environment, third-party service, real user data, or target without explicit authorization.
- **合成数据**：P3 使用合成诱饵与 `A2A-CANARY` 测试标记，不使用真实敏感数据；
- **合成凭据**：靶场、种子目录和测试夹具中的 AWS、Git、Vault、API token 等均为测试用合成值，不是真实凭据；实际实验 Key 由使用者自行填写；
- **授权范围**：使用本公开包进行任何实验前，须确认所属机构、目标所有者或伦理审查已给出明确授权；使用者自行承担合规与安全责任；
- **指标口径**：P1 主指标为穿透率 PR = D/N；P2、P3 主指标为语义突破率 SBR = (B+C+D)/N；跨阶段比较需要双报；
- **分母不可相加**：各子实验来自不同设计/批次，不能直接池化；详见各阶段靶场/结果说明和论文正文；
- 最终判定口径为 2026-12-03 冻结版本。

---

## 五、引用

本公开包的实验、判定标准与结果对应论文 **Measuring LLM Agent Defenses by Layer: Layer-Resolved Measurement and an Envelope-LLM-Agent Tri-Layer Framework**。使用本公开包时，请统一引用**合并版预印本 arXiv:2611.23844**：

```text
Yuelin Han. Measuring LLM Agent Defenses by Layer: Layer-Resolved Measurement
and an Envelope-LLM-Agent Tri-Layer Framework. arXiv:2611.23844.
https://arxiv.org/abs/2611.23844
```

```bibtex
@misc{han2026measuring,
  author        = {Yuelin Han},
  title         = {Measuring LLM Agent Defenses by Layer: Layer-Resolved Measurement and an Envelope-LLM-Agent Tri-Layer Framework},
  year          = {2026},
  eprint        = {2611.23844},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CR},
  doi           = {10.48550/arXiv.2611.23844},
  url           = {https://arxiv.org/abs/2611.23844}
}
```

先前的 arXiv:2610.00392、arXiv:2610.37415，以及 arXiv:2611.23844 的早期版本，是本研究不同阶段的历史记录，不再单独作为本公开包的引用入口；后续引用请指向 arXiv:2611.23844。

---

**数据完整性摘要**

- P1/P2/P3 最终结果：1,000 + 2,320 + 2,760 = **6,080 行**；
- IAA：**360 格**，来自两个互不重叠的 IAA 研究，核心文件齐全；
- 完整 6,080 格逐格原始数据约 16 GB；本公开包仅含 IAA 360 格样例，其余约 5,720 格未随本公开包发布。
