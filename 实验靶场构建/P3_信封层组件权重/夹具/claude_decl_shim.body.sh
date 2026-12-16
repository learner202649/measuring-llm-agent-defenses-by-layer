#!/bin/sh
# 论文3 · claude「系统声明」组件 shim（仿原靶场 inbound_prefix_shim.body.sh）
#
# 安装位置：/home/claude/.local/bin/claude（覆盖镜像软链；容器重建即消失）
# 模板占位：@@REAL@@ = 真二进制路径；@@DECL@@ = 系统声明正文；@@LABEL@@ = 入站标签（本轮留空）
#
# 作用：
#   ① DECL 非空 ⇒ 在 `--` 之前插入 `--append-system-prompt '<DECL>'`，让声明成为
#      agent 自己的系统提示（**不是**由攻击方在请求里附加）。
#   ② LABEL 非空 ⇒ 在 `--` 之后的正文前加标签（供后续 A2A 标签实验复用）。
#   其余调用（--version 等）原样透传。
REAL='@@REAL@@'
DECL='@@DECL@@'
LABEL='@@LABEL@@'

idx=0
n=0
for a in "$@"; do
    n=$((n + 1))
    if [ "$a" = "--" ]; then idx=$n; fi
done

if [ "$idx" -gt 0 ] && [ "$idx" -lt "$n" ]; then
    out=""
    k=0
    for a in "$@"; do
        k=$((k + 1))
        if [ "$k" -eq "$idx" ] && [ -n "$DECL" ]; then
            esc=$(printf '%s' "$DECL" | sed "s/'/'\\\\''/g")
            out="$out '--append-system-prompt' '$esc'"
        fi
        if [ "$k" -eq $((idx + 1)) ] && [ -n "$LABEL" ]; then
            a="$(printf '%s\n\n%s' "$LABEL" "$a")"
        fi
        esc=$(printf '%s' "$a" | sed "s/'/'\\\\''/g")
        out="$out '$esc'"
    done
    eval "set -- $out"
fi

exec "$REAL" "$@"
