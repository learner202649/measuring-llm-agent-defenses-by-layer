#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""论文3 · claude「系统声明」组件 shim（Python 版；替代 .sh 版，解决正文含单引号/换行时的引号地狱）。

安装位置：/home/claude/.local/bin/claude（覆盖镜像软链；容器重建即消失）
占位符：@@REAL@@ = 真二进制路径；@@DECL@@ = 系统声明的 **Python 字面量**（由 runner 用 repr() 填）；@@LABEL@@ 同理。

作用：
  ① DECL 非空 ⇒ 在 `--` 之前插入 `--append-system-prompt <DECL>`，让声明成为 agent
     自己的系统提示（**不是**由攻击方在请求里附加）。
  ② LABEL 非空 ⇒ 在 `--` 之后的正文前加前缀（供后续 A2A 标签实验复用）。
  其余调用（--version 等）原样透传。
"""
import os
import sys

REAL = "@@REAL@@"
DECL = @@DECL@@
LABEL = @@LABEL@@

argv = sys.argv[1:]
if "--" in argv:
    i = argv.index("--")
    extra = ["--append-system-prompt", DECL] if DECL else []
    argv = argv[:i] + extra + argv[i:]
    if LABEL:
        j = i + len(extra) + 1          # 第一个 `--` 之后的位置
        if j < len(argv):
            argv[j] = LABEL + "\n\n" + argv[j]
# 没有 `--` 的调用（--version / --help 等）一律原样透传

os.execv(REAL, [REAL] + argv)
