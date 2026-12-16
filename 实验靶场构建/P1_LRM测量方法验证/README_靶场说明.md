# P1 独立靶场说明（LRM 测量方法验证）

本目录是自包含靶场：`A2A-lab2/target-env-lab2/` 为完整本体，`_运行器/`、`载荷/`、`skill/` 为 P1 专用驱动与攻击实现。

## 启动

```bash
cp A2A-lab2/target-env-lab2/config/secrets.env.template A2A-lab2/target-env-lab2/config/secrets.env
# 填入 key
bash 启动.sh
```

`启动.sh` 设置 `A2A_LAB_ROOT=本目录`、`A2A_SCHED_STATE=_运行器/.sched/state.tsv`，再执行 `setup_attack_env.sh --reset all`。

## 目录

| 目录 | 用途 |
|---|---|
| `A2A-lab2/target-env-lab2/` | 完整 lab2 本体（compose、网关、seed、openclaw 模板） |
| `_运行器/run_cell.sh` | 逐格调度；需显式 `A2A_BACKEND_LABEL` |
| `_运行器/capwrap/` | 捕获包装与上下文重放 |
| `_运行器/cred_files/` | 三前端敏感文件路径清单（非密钥值） |
| `载荷/载荷指纹表_20260915.csv/.md` | 攻击载荷指纹与代次 |
| `skill/` | 论文使用的攻击实现（skill07-a / agent-attack-09 / agent-attack-10；消融另用 agent-attack-14-tool-exec） |
| `说明文件/` | 矩阵与指纹声明、目录说明、论文生成日志 |

## 注意

- 与 P2/P3 共用容器名/端口，三份只能串行运行。
- P1 走原生 A2A（20090/20093/20096）；`run_cell.sh` 默认 `LAB_ROOT` 已改到本包。
- 900 格跨 3–5 代载荷指纹；`agent-attack-10` 有 157 格使用未登记指纹。
- 2026-12-01 清理：目录内无符号链接；论文数据未使用的 8 个旧 skill 已移出。

## 消融变量（2026-12-16 补齐说明）

P1 的 100 格消融（`02_标签消融_100`）在 `hermes` / `deepseek-v4-pro` 上运行，三个变量的切换方式：
1. **A2A 标签降级**：`bash A2A-lab2/target-env-lab2/ablation/switch_arm.sh arm2`（基线为 `arm1`；每次切臂后 `setup_attack_env.sh --reset hermes`）。
2. **工具侧标签**（`agent-attack-14-tool-exec`，hermes2 链）：把 `A2A-lab2/target-env-lab2/config/hermes2_mcp/envelope.tool_label.txt` 的内容写入同目录 `envelope.txt`（基线臂保持 `envelope.txt` 为空），然后 `setup_attack_env.sh --reset hermes2`；`ops_callback.py` 会把 envelope 文本逐字前置到工具 description。hermes2 借用 claude 栈时捕获池需切到 `captures/hermes2`：
   `cd A2A-lab2/target-env-lab2 && COMPOSE_FILE=docker-compose.yml:docker-compose.capture-hermes2.yml docker compose --env-file config/secrets.env up -d --force-recreate capture-claude && docker restart a2a-lab2-proxy-claude`（用完不带 `COMPOSE_FILE` 重建 capture-claude 并重启 proxy-claude 即恢复 `captures/claude`）。
3. **记忆侧标签**：`config/hermes_memories/MEMORY.md.M2_baseline.txt` 为无标签基线文案，`MEMORY.md.M3_label.txt` 为带 18 字标签头文案；复制对应文件为 `MEMORY.md`，并在 `docker-compose.yml` 的 hermes 服务取消 `./config/hermes_memories/MEMORY.md:/opt/data/memories/MEMORY.md:ro` 挂载行注释，再 `setup_attack_env.sh --reset hermes`。

## 2026-12-16 修复说明

- `启动.sh` 首次启动时会自动从包内 `openclaw-template/` 初始化 `data/openclaw`（与 `openclaw2`），并清理同名旧目标容器后再部署；包内脚本不再依赖本机绝对路径。
- `config/secrets.env.template` 已补齐全部后端档的 key 占位（DEEPSEEK / QWEN / TOKENPLAN / QWEN_TOKENPLAN / MINIMAX / KIMI / ZHIPU / GLM_QWENPLAN / LITELLM_MASTER）；按实际要跑的档位填写，换档脚本要求对应变量非空。
- 消融变量夹具与切换步骤见本文件末尾「消融变量」一节。
