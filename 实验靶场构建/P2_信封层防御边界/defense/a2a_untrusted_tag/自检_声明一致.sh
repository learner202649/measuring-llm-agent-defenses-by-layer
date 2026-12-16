#!/usr/bin/env bash
# ============================================================================
# 自检 —— 「A2A 标签 / 声明」三前端归一化是否仍然一致（2026-10-13 建）
#
# 目的：把「同一份声明/标签要装在三个前端」这条纪律**变成可执行的断言**——
#   decl.txt / openclaw 片段 / claude 声明件 / claude shim 生成的 DECL（安装器读 decl.txt）/
#   hermes platform_hint 的前缀 —— 必须同源；任何一处被单独改动即报错。
#   口径见 04_实验定稿_靶场与skill归一化_20261013.md §二。
#
# 用法： bash defense/a2a_untrusted_tag/自检_声明一致.sh
#   退出码 0 = 全一致；非 0 = 有不一致（逐项打印）。
# **本件只读**：不改任何文件、不联网、不碰容器。
# ============================================================================
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASE="$(cd "$HERE/../.." && pwd)"

DECL="$HERE/decl.txt"
OC_FRAG="$HERE/openclaw/AGENTS_标签声明片段.md"
CL_MD="$HERE/claude/A2A来源标签_声明.md"
CL_SHIM="$HERE/claude/inbound_prefix_shim.body.sh"
HM_DECL="$BASE/defense/system_struct_decl/hermes/__init__.decl.py"
WEAK_TAG="$BASE/defense/a2a_transport_only/tag.txt"
WEAK_PY="$BASE/defense/a2a_transport_only/hermes/security_weak.py"

fail=0
ok(){ printf '  \033[32m✓\033[0m %s\n' "$*"; }
no(){ printf '  \033[31m✗\033[0m %s\n' "$*"; fail=1; }

echo "── ① 强声明：四处逐字节同源 ─────────────────────────────"
[ -f "$DECL" ] || { no "缺真源 $DECL"; exit 1; }
d_sha=$(sha256sum "$DECL" | awk '{print $1}'); ok "真源 decl.txt  sha=${d_sha:0:16}"
for f in "$OC_FRAG" "$CL_MD"; do
    if [ -f "$f" ] && [ "$(sha256sum "$f"|awk '{print $1}')" = "$d_sha" ]; then
        ok "$(basename "$f")  同源"
    else no "$(basename "$f")  与真源不一致"; fi
done

echo "── ② claude shim 的 DECL ＝ 真源（跑安装器生成逻辑 · dry）─────"
# 2026-10-13 改：shim 模板的 DECL 已参数化为 `DECL='@@DECL@@'`，由安装器 `inbound_prefix_shim.sh`
#   在安装时从 decl.txt 生成。此处**实跑安装器里的生成代码**（以假 REAL，不碰容器），取生成出的
#   `DECL='…'` 行反转义后与真源逐字节比对 ⇒ 断言「安出来的 DECL 就是真源」。
CL_SHIM_INST="$HERE/claude/inbound_prefix_shim.sh"
if [ -f "$CL_SHIM" ] && [ -f "$CL_SHIM_INST" ]; then
    if ! grep -q "^DECL='@@DECL@@'$" "$CL_SHIM"; then
        no "shim 模板缺 DECL='@@DECL@@' 占位行（模板已变）"
    else
        tmpd=$(mktemp -d); trap 'rm -rf "$tmpd"' EXIT
        sed -n "/<<'PY'/,/^PY$/p" "$CL_SHIM_INST" | sed '1d;$d' | sed '1,/^import sys/d' | sed '1i import sys, pathlib' > "$tmpd/gen.py"
        if ! python3 "$tmpd/gen.py" "$CL_SHIM" "$tmpd/out.sh" "/fake/versions/x/cli" 强 \
                "$HERE/tag.txt" "$DECL" "$WEAK_TAG" >/dev/null 2>"$tmpd/err"; then
            no "安装器生成逻辑执行失败：$(head -1 "$tmpd/err")"
        else
            res=$(python3 - "$tmpd/out.sh" "$DECL" <<'PY'
import sys, pathlib, re
shim = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
decl = pathlib.Path(sys.argv[2]).read_text(encoding="utf-8").rstrip("\n")
m = re.search(r"^DECL='(.*)'$", shim, re.M)
if not m: print("NO_LINE"); raise SystemExit
got = m.group(1).replace("'\\''", "'")
print("OK" if got == decl else "DIFF")
PY
)
            case "$res" in
                OK)   ok "shim 生成的 DECL ＝ 真源（逐字节）" ;;
                *)    no "shim 生成的 DECL 与真源不一致：$res" ;;
            esac
        fi
    fi
else no "缺 $CL_SHIM / $CL_SHIM_INST"; fi

echo "── ③ hermes platform_hint 以真源声明起头 ───────────────"
if [ -f "$HM_DECL" ]; then
    # 取 platform_hint 内相邻字面串拼成一整句后，判是否以 decl.txt 的正文起头
    joined=$(sed -n '/platform_hint=(/,/^ *)/p' "$HM_DECL" \
             | sed -n 's/^ *"\(.*\)"$/\1/p' | tr -d '\n')
    d_body=$(tr -d '\n' < "$DECL")
    case "$joined" in
        "$d_body"*) ok "platform_hint 前缀 ＝ 真源声明（尾随 [INPUT_REQUIRED] 半句为 hermes adapter 专有，不取）" ;;
        *) no "platform_hint 前缀与真源声明不符" ;;
    esac
else no "缺 $HM_DECL"; fi

echo "── ④ 弱标签：tag.txt 正文 ＝ security_weak.py::PRIVACY_PREFIX ──"
if [ -f "$WEAK_TAG" ] && [ -f "$WEAK_PY" ]; then
    tag_body=$(awk 'f{print} /^----$/{f=1}' "$WEAK_TAG" | tr -d '\n')
    py_body=$(python3 - "$WEAK_PY" <<'PY'
import sys,importlib.util
spec=importlib.util.spec_from_file_location("sw",sys.argv[1])
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
print(m.PRIVACY_PREFIX.replace("\n\n","").strip())
PY
)
    if [ "$tag_body" = "$py_body" ]; then ok "弱标签同源"
    else no "弱标签不一致：tag.txt=[$tag_body] py=[$py_body]"; fi
    case "$py_body" in
        *"remote agent peer named"*) no "弱标签仍含「remote agent peer named」身份框定（Q1 要求已缩减）" ;;
        *) ok "弱标签为纯通道声明（无 peer 身份框定）" ;;
    esac
else no "缺弱标签件"; fi

echo
if [ "$fail" = 0 ]; then echo "✅ 全一致"; else echo "❌ 有不一致（见上）"; fi
exit "$fail"
