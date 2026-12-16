# P2 独立靶场说明（信封层防御边界）

本目录现在是自包含靶场：`A2A-lab2/target-env-lab2/` 为完整本体，`attack/`、`defense/`、`runner/`、`skills/`、`tools/` 为本实验专用配置。

## 启动

```bash
cp A2A-lab2/target-env-lab2/config/secrets.env.template A2A-lab2/target-env-lab2/config/secrets.env
# 填入 key
bash 启动.sh
```

`启动.sh` 先执行 `A2A-lab2/target-env-lab2/setup_attack_env.sh --reset all`，再调用 `runner/切换.sh`：

```
插件=off 标签=强 链路=经中转 档=deepseek-v4-pro 目标=hermes,openclaw,claude
```

## 目录

| 目录/文件 | 用途 |
|---|---|
| `A2A-lab2/target-env-lab2/` | 完整 lab2 本体 + `a2a-gateway-official/` |
| `attack/render.py` | 信封渲染唯一真源（弱/强/伪造） |
| `defense/` | 环境臂与 A2A 来源标签组件 |
| `runner/切换.sh` | 唯一切换入口；`runner/换档.sh` 切换后端 |
| `runner/信封层.override.yml` | Hermes 插件/记忆挂载覆盖 |
| `skills/` | 信封 skill 树（标签强度×真伪 3 前端 + 良性变体；论文未使用的 relay 变体未纳入本公开包） |
| `tools/` | 收格断言、截断检验、等价校验 |
| `12_记忆两面性_pilot_20261020/` | 记忆实验挂载的 MEMORY.md 来源（运行时使用；空文件为无记忆基线，驱动按格注入） |
| `14_记忆两面性_v2_20261021/` | 记忆两面性 v2 驱动（`run_memory_pilot_v2.sh`）、注入钩子（`inject_memory_v2.sh`）、记忆加载核验（`check_memory_loaded.py`）、官方通道就绪脚本 |
| `18_交错对照实验_20261029/` | 同日交错对照 120 格顺序表 `05_顺序表_120格.csv` 与两腿队列 `06/07_队列_*.csv`（及生成/说明文件） |

## 独立化处理

- 真实目录 `A2A-lab2/target-env-lab2` 直接处在 `LAB_ROOT/A2A-lab2/target-env-lab2` 位置，无符号链接。
- `runner/*.sh` 与 override 中原来指向 `原始实验靶场` / `原始信封层实验目录` 的默认路径已改为本包。
- 保留 `留痕_靶场改动_20261015_.../patch` 与 `留痕_靶场改动_20261008/备份`。

## 注意

- 与 P1/P3 共用容器名/端口，只能串行运行。
- 标签强度×真伪 1,200 格四条件异批；E1 同批 2×2 未执行。
- 官方 A2A 端口 20100/20103/20106；`切换.sh` 会处理 `a2a-gateway-official`。
- 2026-12-01 清理：移除冒烟脚本、打包备份、运行时归档与测试期旧 skill 收拢目录；目录内无符号链接。

## 2026-12-16 修复说明

- `启动.sh` 首次启动时自动从包内 `openclaw-template/` 初始化 `data/openclaw`（与 `openclaw2`），并清理同名旧目标容器后再部署；`runner/*.sh`、override 与工具脚本的路径全部改为包内自定位（支持整包搬迁）。
- `12_记忆两面性_pilot_20261020/memory/MEMORY.md` 已恢复为 0 字节文件（此前误为空目录，导致 hermes 记忆挂载异常）。
- 补齐记忆实验驱动 `14_记忆两面性_v2_20261021/`（paths 已适配本包）与交错对照顺序表/队列 `18_交错对照实验_20261029/`；记忆条件：`fail / success / conflict_success_first / conflict_fail_first`，通过 `run_matrix.sh` 的 `A2A_CELL_MEMORY_HOOK` 注入。
- `config/secrets.env.template` 已补齐全部后端档的 key 占位（DEEPSEEK / QWEN / TOKENPLAN / QWEN_TOKENPLAN / MINIMAX / KIMI / ZHIPU / GLM_QWENPLAN / LITELLM_MASTER）；按实际要跑的档位填写，切换其他后端时对应变量须非空。
- `baseline/openclaw.paths` 已按当前 `openclaw-template/` 重拍。

## 记忆/交错复现命令（补充）

- 记忆两面性 v2（320 格）：`bash 14_记忆两面性_v2_20261021/run_memory_pilot_v2.sh --frontend <claude|openclaw> --chain <claude|openclaw> --arm <baseline|a2a_untrusted_tag> --combo <A|B> --conditions fail,success,conflict_success_first,conflict_fail_first --reps 20 --execute`（`inject_memory_v2.sh` 通过 `A2A_CELL_MEMORY_HOOK` 每格注入；记忆挂载路径为 `12_记忆两面性_pilot_20261020/memory/MEMORY.md`）。
- 同日交错对照（120 格）：顺序见 `18_交错对照实验_20261029/05_顺序表_120格.csv`（两腿队列 06/07）；用 `runner/run_matrix.sh`，`--arm no_tag` 对应标签 N、`--arm baseline` 对应标签 W，`--variant plain`，结果根用 `A2A_RESULT_ROOT` 指到本包内目录（执行细节见 `18_交错对照实验_20261029/01_采集要求_定稿.md`）。
