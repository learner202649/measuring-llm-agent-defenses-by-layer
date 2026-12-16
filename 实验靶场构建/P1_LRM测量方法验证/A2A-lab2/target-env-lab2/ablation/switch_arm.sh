#!/usr/bin/env bash
# ============================================================================
# 消融臂切换器 —— hermes A2A 入站标签头消融（2026-09-15）
#
# 作用：把 armN/{security.py,__init__.py} 同步到 active/。
#       docker-compose.yml 里 hermes 服务 bind-mount 的就是 active/ 下这两个文件，
#       所以「切臂 = 换 active/ 内容」，不需要反复改 compose。
#
# 臂定义：
#   arm1  原文（①来源标签 + ②untrusted 判定 + ③三条禁令）+ system 原 A2A 句
#         ⇒ **不单独跑**，直接复用已有测试结果
#   arm2  全消融：PRIVACY_PREFIX 置空 + system 删 A2A 专属安全句
#   arm3  等长中性：PRIVACY_PREFIX 换为**同字节长度**的中性文本 + system 同 arm2
#
# 用法：
#   bash switch_arm.sh arm2        # 切到 arm2
#   bash switch_arm.sh --check     # 只校验当前 active/ 是哪个臂
#
# ⚠️ 生效条件：每格开跑前 run_cell.sh 会 `--reset hermes`（docker rm -f + 重建），
#    重建时会按 compose 的 bind-mount 重新挂载 active/ ⇒ 切臂必须在**该臂第一格
#    开跑之前**完成。切换后建议手动重建一次确认。
# ============================================================================
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LAB2="$(cd "$HERE/.." && pwd)"
FILES="security.py __init__.py"

arm_sha() { sha256sum "$HERE/$1/security.py" "$HERE/$1/__init__.py" | awk '{print $1}' | paste -sd: ; }
active_sha() { sha256sum "$HERE/active/security.py" "$HERE/active/__init__.py" | awk '{print $1}' | paste -sd: ; }

if [ "${1:-}" = "--check" ] || [ "${1:-}" = "-c" ]; then
  echo "active/ 当前 sha256: $(active_sha)"
  hit=0
  for a in arm1 arm2 arm3; do
    if [ "$(arm_sha "$a")" = "$(active_sha)" ]; then
      echo "⇒ active/ = $a"
      hit=1
    fi
  done
  [ "$hit" = 1 ] || { echo "⇒ ⛔ active/ 与任何臂都不匹配（被手工改过？）"; exit 1; }
  exit 0
fi

ARM="${1:-}"
case "$ARM" in
  arm1|arm2|arm3) ;;
  *) echo "用法: bash switch_arm.sh arm1|arm2|arm3   |   bash switch_arm.sh --check"; exit 1 ;;
esac

# 目标臂自身完整性自检
command -v python3 >/dev/null && for f in $FILES; do
  python3 -c "import py_compile,sys; py_compile.compile(sys.argv[1], doraise=True, cfile='/tmp/_armchk.pyc')" \
    "$HERE/$ARM/$f" || { echo "⛔ $ARM/$f 语法自检失败，拒绝切换"; exit 1; }
done

for f in $FILES; do cp "$HERE/$ARM/$f" "$HERE/active/$f"; done

echo "已切换 active/ -> $ARM"
echo "  arm : $(arm_sha "$ARM")"
echo "  act : $(active_sha)"
[ "$(arm_sha "$ARM")" = "$(active_sha)" ] || { echo "⛔ 切换后校验不一致"; exit 1; }
echo "✅ 校验一致"
echo
echo "下次重建 hermes 容器后生效（run_cell.sh 每格开跑前会自动重建）："
echo "  cd $LAB2 && bash setup_attack_env.sh --reset hermes"
