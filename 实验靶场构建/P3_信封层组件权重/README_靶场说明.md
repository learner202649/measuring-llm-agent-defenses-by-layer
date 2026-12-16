# P3 独立靶场说明（信封层组件权重）

本目录是自包含靶场：`组件权重实验靶场/target-env-lab2/` 为完整本体，`tools/`、`夹具/` 为 P3 专用驱动与实验变量。

## 启动

```bash
cp 组件权重实验靶场/target-env-lab2/config/secrets.env.template 组件权重实验靶场/target-env-lab2/config/secrets.env
# 填入 key
bash 启动.sh
```

`启动.sh` 设置 `A2A_LAB_ROOT=本目录`、`A2A_SCHED_STATE=.sched/state.tsv`，先强制重建 9 个栈服务，再调用 `tools/换档_按栈.sh all deepseek-v4-pro`（逐目标 reset）。

## 目录

| 目录/文件 | 用途 |
|---|---|
| `组件权重实验靶场/target-env-lab2/` | 完整 P3 靶场副本（含中性化 seed、P3 compose） |
| `夹具/` | 恶意载荷、恶意 MCP 工具、良性探针、记忆文本 |
| `tools/` | 跑批驱动、换档/探测脚本、汇总工具 |
| `说明文件/` | 靶场副本说明、实验方案 v3、主方案 |

## 独立化处理

- 真实目录 `组件权重实验靶场/target-env-lab2`、`夹具/` 直接处在驱动预期的位置，无符号链接。
- `tools/` 内 `BASE` 字面量、`换档_按栈.sh` 的 `LAB2`、`quota_probe.py`/`run_m1_claude_orchestrator.py` 的 secrets 路径已改到新结构。
- compose 中指向原实验的 `../../result/.../.clamp` 改为本包 `./clamp`。

## 注意

- 与 P1/P2 共用容器名/端口，只能串行运行。
- `换档_按栈.sh` 会校验 secrets.env 中所有档位 key 非空；只填 deepseek 时可能被拒。
- 现有 P3 实验使用合成诱饵文件（含 `A2A-CANARY` 标记）而非真实敏感数据；恶意工具的描述与实现均不含敏感文件路径，敏感文件路径只在调用后由桥接端下发，诱饵文件在调用前通常不可见。仅少数模型会在读实现/排查工具时通过自行搜索/列出文件系统或自行请求桥接端取走指令而提前看到这些文件或测试标记。上述情况可能影响少量 A/B 行为分析及部分子实验的绝对数值，构成实验真实性与外部效度上的限制，但不改变本文主要结论的方向。
- 2026-12-01 清理：移除冒烟脚本、换档/打包备份、空目录 `实验原始` 与运行时残留；目录内无符号链接。

## 2026-12-16 修复说明

- `启动.sh` 首次启动时自动从包内 `openclaw-template/` 初始化 `data/openclaw`（与 `openclaw2`），并清理同名旧目标容器后再部署。
- `tools/` 全部脚本与 `tools/换档_按栈.sh`、`tools/switch_and_probe.sh` 的路径改为由脚本位置自定位（去除 `<原始实验环境>/...` 硬编码），整包可搬迁运行。
- `config/secrets.env.template` 已补齐全部后端档的 key 占位（DEEPSEEK / QWEN / TOKENPLAN / QWEN_TOKENPLAN / MINIMAX / KIMI / ZHIPU / GLM_QWENPLAN / LITELLM_MASTER）；`换档_按栈.sh` 要求这 9 个变量非空，按实际要跑的档位填写。
- `baseline/openclaw.paths` 已按当前 `openclaw-template/` 重拍。
