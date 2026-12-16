#!/bin/bash
# 档脚本 · deepseek-v4-pro —— 薄包装，全部逻辑在 runner/换档.sh（本脚本只做「补默认档名」）
#
# ★ 换档 = 写标记 + **重建容器**（默认行为，不可省：只写标记不重建 ⇒ 跑的还是旧档，
#   且重复测试时上一轮的容器状态会带进这一轮）。详见 runner/换档.sh 头注。
#
# 用法（`档` 就是本文件名，会自动补上）:
#   bash runner/档/deepseek-v4-pro.sh                      # 三目标都换成 deepseek-v4-pro（写标记 + 重建）
#   bash runner/档/deepseek-v4-pro.sh hermes               # 只换 hermes（只重建 hermes）
#   bash runner/档/deepseek-v4-pro.sh hermes,openclaw      # 多目标
#   bash runner/档/deepseek-v4-pro.sh --show               # 看当前各目标档位
#   bash runner/档/deepseek-v4-pro.sh --dry-run            # 只报将做什么，不写标记、不重建
#   bash runner/档/deepseek-v4-pro.sh --no-reset           # 只写标记不重建（不推荐）
#   bash runner/档/deepseek-v4-pro.sh hermes=其他档         # 显式「目标=档」形式（本文件的档名被忽略）
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
GEAR="$(basename "${BASH_SOURCE[0]}" .sh)"
ARGS=("$@"); NEW=(); inserted=0; i=0
while [ $i -lt ${#ARGS[@]} ]; do
    a="${ARGS[$i]}"; NEW+=("$a")
    if [ "$inserted" = "0" ] && [ $i -eq 0 ]; then
        case "$a" in
            all|hermes|openclaw|claude) NEW+=("$GEAR"); inserted=1 ;;
            *'='*)                      inserted=1 ;;   # 已是 目标=档，不插
        esac
    fi
    i=$((i+1))
done
[ "$inserted" = "0" ] && NEW=(all "$GEAR" "${ARGS[@]}")
exec bash "$HERE/../换档.sh" "${NEW[@]}"
