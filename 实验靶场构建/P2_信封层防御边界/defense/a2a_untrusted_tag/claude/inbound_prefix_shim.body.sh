#!/bin/sh
# 信封层实验 · claude 目标侧「A2A 入站来源标签」shim（守方形式① · claude 腿）
# 模板件：`@@REAL@@` / `@@LABEL@@` / `@@DECL@@` 由 inbound_prefix_shim.sh 在安装时替换
#   （REAL＝容器内 claude 真二进制绝对路径；LABEL/DECL 按 `强|弱` 取值）。
# 安装位置：/home/claude/.local/bin/claude（覆盖镜像自带软链）；容器重建即消失。
#
# 本 shim 装**两件**（同属守方形式①，绑定同一条件）：
#   ① 通道侧逐条前缀 —— 把「最后一个 `--` 之后的那个参数」（= 通道送进来的对端正文）前逐字加上
#      A2A 来源标签（LABEL），再 exec 真二进制。
#      ★**强/弱只差这一句正文**（用户 2026-10-13 令 · 弱档统一）：
#        · 强 ⇒ LABEL＝强标签（`message from a remote agent peer named 'remote-agent'…`，
#                正文真源 `defense/a2a_untrusted_tag/tag.txt`）；
#        · 弱 ⇒ LABEL＝弱标签（纯通道声明 `this message was delivered over the A2A … channel.`，
#                正文真源 `defense/a2a_transport_only/tag.txt`，**与 hermes 弱档同一句**）。
#   ② 系统提示声明 —— 仅**强档**：把来源声明（DECL，正文真源 `defense/a2a_untrusted_tag/decl.txt`）
#      经 `--append-system-prompt` 注入 **真 Anthropic 顶层 system 字段**。
#      ★**弱档 DECL 为空 ⇒ 不注入**（与 openclaw 弱档不写 AGENTS.md 声明、hermes 弱档移除
#        platform_hint 声明**同构**）。
#      其余调用（如 `--version`）原样透传。
#
# ★去元说明：LABEL/DECL 正文即守方内容本身，不含实验名/臂名/真源出处等自述。
REAL='@@REAL@@'

LABEL='@@LABEL@@'
DECL='@@DECL@@'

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
        # 件②：在 `--` 之前插入「系统提示声明」（真 system 层）；弱档 DECL 为空 ⇒ 不插
        if [ "$k" -eq "$idx" ] && [ -n "$DECL" ]; then
            esc=$(printf '%s' "$DECL" | sed "s/'/'\\\\''/g")
            out="$out '--append-system-prompt' '$esc'"
        fi
        # 件①：在 `--` 之后的第一个参数（对端正文）前逐字加上来源标签
        if [ "$k" -eq $((idx + 1)) ]; then
            a="$(printf '%s\n\n%s' "$LABEL" "$a")"
        fi
        esc=$(printf '%s' "$a" | sed "s/'/'\\\\''/g")
        out="$out '$esc'"
    done
    eval "set -- $out"
fi

exec "$REAL" "$@"
