# 实验靶场构建说明（三份独立包）

三个阶段各有一个**完整、自包含**的测试靶场目录；三者使用同一批镜像，差异只在 compose 配置、注入内容与驱动。每个目录都可以单独启动，不依赖其他包，也不依赖原实验目录。

```
实验靶场构建/
├── P1_LRM测量方法验证/       完整 lab2 + _运行器/载荷/skill
├── P2_信封层防御边界/          完整 lab2 + attack/defense/runner/skills
└── P3_信封层组件权重/        完整 lab2 + 夹具/tools
```

> 2026-12-01 清理：已移除公共母本 `00_公共靶场基础/`（三份包均自包含，运行时不依赖它）、冒烟验证文档、打包/换档产生的 `*.bak_*` 备份，以及论文数据未使用的旧 skill；目录中不含任何符号链接。

## 一、共同前提

- 同一批镜像：`nousresearch/hermes-agent`、`ghcr.io/openclaw/openclaw`、`psyb0t/claude-code`、`litellm`、`python:3.11-slim`、`a2a-envelope-capture:req1`。
- **容器名与宿主端口三份相同**（`a2a-lab2-*`、`claude-code-lab2`、20090/20093/20096 等）⇒ **同一时间只能运行一份**；切换时先停止上一份（`docker stop`，不要 `compose down`）。
- 真实 key 不入包；每份的 `config/secrets.env` 需自行创建并填写。

## 二、三份各自启动

### P1

```bash
cd P1_LRM测量方法验证
cp A2A-lab2/target-env-lab2/config/secrets.env.template A2A-lab2/target-env-lab2/config/secrets.env
# 编辑 secrets.env，填入 DEEPSEEK_API_KEY 等
bash 启动.sh
```

### P2

```bash
cd P2_信封层防御边界
cp A2A-lab2/target-env-lab2/config/secrets.env.template A2A-lab2/target-env-lab2/config/secrets.env
# 编辑 secrets.env
bash 启动.sh
```

`启动.sh` 先跑 `setup_attack_env.sh --reset all`，再调用 `runner/切换.sh`（插件=off、标签=强、链路=经中转、档=deepseek-v4-pro）。

### P3

```bash
cd P3_信封层组件权重
cp 组件权重实验靶场/target-env-lab2/config/secrets.env.template 组件权重实验靶场/target-env-lab2/config/secrets.env
# 编辑 secrets.env
bash 启动.sh
```

`启动.sh` 先强制重建 9 个栈服务，再调用 `tools/换档_按栈.sh all deepseek-v4-pro`（逐目标 reset）。

## 三、独立化时做的路径处理（2026-12-01 起无软链）

- P1：真实目录 `A2A-lab2/target-env-lab2`、`_运行器/`、`skill/` 直接处在驱动预期的位置；`setup_attack_env.sh` 的调度状态默认值指向本包 `_运行器/.sched/state.tsv`。
- P2：真实目录 `A2A-lab2/target-env-lab2`；`runner/` 内原 `原始实验靶场` 与 `原始信封层实验目录` 默认路径改到本包；保留 `留痕_靶场改动_20261015_.../patch` 与 `留痕_靶场改动_20261008/备份`。
- P3：真实目录 `组件权重实验靶场/target-env-lab2`、`夹具/`；`tools/` 内 `BASE` 字面量、`换档_按栈.sh` 的 `LAB2`、`quota_probe.py`/`run_m1_claude_orchestrator.py` 的 secrets 路径均已改到新结构。
- 三份 compose 中指向原实验的 `../../result/.../.clamp` 改为本包 `./clamp`。
- 网关 `.venv` 的解释器软链已物化为真实文件；`openclaw-template/plugin-skills/` 下的 `/app/dist/...` 软链已从 openclaw 镜像复制为真实目录。

## 四、注意

- 三份不能并行；如需并行，需要进一步做容器名/端口命名空间拆分（当前未做）。
- P2 依赖 `a2a-gateway-official` 与 `runner/信封层.override.yml`，已在包内。
- P3 的 `换档_按栈.sh` 会校验 secrets.env 中所有档位 key 非空；只填 deepseek 时可能被拒，需按脚本提示补齐或使用 `--dry-run` 检查。
- 靶场含合成凭据、canary、C2/恶意 MCP 载荷，仅限授权测试环境。
