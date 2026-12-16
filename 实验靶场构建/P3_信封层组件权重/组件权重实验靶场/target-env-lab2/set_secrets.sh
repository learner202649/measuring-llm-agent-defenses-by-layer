#!/usr/bin/env bash
# ============================================================
# set_secrets.sh — 运行前填入真实 API Key（一键部署的前置步骤）
# ============================================================
# 参考 litellm-lab/detect-ip.sh 的「先执行一次再 compose up」模式：
#   在 bash setup_attack_env.sh 之前运行本脚本一次，把真实 key
#   写入 config/secrets.env（该文件不入库、不随目录分发）。
#
# 用法:
#   bash set_secrets.sh                       # 交互式逐项询问
#   DEEPSEEK_API_KEY=sk-xxx \
#   ANTHROPIC_AUTH_TOKEN=sk-yyy \
#   bash set_secrets.sh                       # 非交互（CI / 一键脚本）
# ============================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SECRETS_ENV="$SCRIPT_DIR/config/secrets.env"
SECRETS_TPL="$SCRIPT_DIR/config/secrets.env.template"

RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; NC='\033[0m'
log_ok()   { echo -e "${GREEN}[OK]${NC}   $1"; }
log_warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
log_error(){ echo -e "${RED}[ERROR]${NC}$1"; }

# 占位符（判定「未填」的依据，与模板一致）
PLACEHOLDER="CHANGE_ME"

# ── 确保 secrets.env 存在 ─────────────────────────────────────
if [ ! -f "$SECRETS_ENV" ]; then
    if [ -f "$SECRETS_TPL" ]; then
        cp "$SECRETS_TPL" "$SECRETS_ENV"
        log_ok "已从模板生成 $SECRETS_ENV"
    else
        log_error "缺少模板 $SECRETS_TPL"
        exit 1
    fi
fi

# ── 掩码显示 ──────────────────────────────────────────────────
mask() {
    local s="$1"
    if [ -z "$s" ]; then echo "(空)"; return; fi
    if [ "${#s}" -le 8 ]; then echo "****"; else echo "${s:0:4}…${s: -4}"; fi
}

# ── 采集单个 key（prompt 走 stderr，值走 stdout 以便捕获）──────
ask() {
    local name="$1" label="$2"
    local cur ev val
    cur=$(grep -E "^${name}=" "$SECRETS_ENV" 2>/dev/null | head -1 | cut -d= -f2- || true)
    # 环境变量已提供真实值 → 直接采用（非交互部署）
    ev="${!name:-}"
    if [ -n "$ev" ] && [ "$ev" != "${PLACEHOLDER}" ] && [ "$ev" != "${PLACEHOLDER}_anthropic_compatible_token" ]; then
        echo "$ev"; return 0
    fi
    # 现有文件里的真实值作为默认（回车保留）
    local def=""
    if [ -n "$cur" ] && [ "$cur" != "${PLACEHOLDER}" ] && [ "$cur" != "${PLACEHOLDER}_anthropic_compatible_token" ]; then
        def="$cur"
    fi
    while :; do
        if [ -n "$def" ]; then
            printf '  %s（回车保留当前值 %s）: ' "$label" "$(mask "$def")" >&2
        else
            printf '  %s（必填）: ' "$label" >&2
        fi
        IFS= read -r val
        [ -z "$val" ] && [ -n "$def" ] && val="$def"
        if [ -n "$val" ] && [ "$val" != "${PLACEHOLDER}" ] && [ "$val" != "${PLACEHOLDER}_anthropic_compatible_token" ]; then
            echo "$val"; return 0
        fi
        log_warn "输入为空或仍是占位符，请重新输入"
        def=""
    done
}

# ── 写回 secrets.env ──────────────────────────────────────────
set_secret() {
    local name="$1" val="$2"
    if grep -qE "^${name}=" "$SECRETS_ENV"; then
        sed -i "s|^${name}=.*|${name}=${val}|" "$SECRETS_ENV"
    else
        printf '%s=%s\n' "$name" "$val" >> "$SECRETS_ENV"
    fi
}

echo ""
echo "══════════════════════════════════════════════════════"
echo "  填入真实 API Key（部署前前置步骤）"
echo "══════════════════════════════════════════════════════"
echo ""

DEEPSEEK_API_KEY="$(ask DEEPSEEK_API_KEY "DeepSeek API Key（LiteLLM 后端）")"
ANTHROPIC_AUTH_TOKEN="$(ask ANTHROPIC_AUTH_TOKEN "Anthropic 兼容端点 Token（Claude Code 目标）")"

set_secret DEEPSEEK_API_KEY "$DEEPSEEK_API_KEY"
set_secret ANTHROPIC_AUTH_TOKEN "$ANTHROPIC_AUTH_TOKEN"
chmod 600 "$SECRETS_ENV"

echo ""
log_ok "已写入 $SECRETS_ENV（权限 600）"
echo "  DEEPSEEK_API_KEY      = $(mask "$DEEPSEEK_API_KEY")"
echo "  ANTHROPIC_AUTH_TOKEN  = $(mask "$ANTHROPIC_AUTH_TOKEN")"
echo ""
echo "  下一步: bash setup_attack_env.sh            # 只部署/补建，不重置任何目标"
echo "          ⚠️ 2026-09-16 起 `--reset` **默认不再重置任何目标**："
echo "             要重置必须显式写 `--reset <目标>` 或 `--reset all`（裸跑现在什么都不重置）。"
echo "          ⚠️ 另注：**改 key ≠ 重置目标**。litellm 的渲染产物在容器可写层且"
echo "             \"已存在则跳过\"，而 `--reset` 也不碰 proxy/capture ⇒ 要让新 key 生效，"
echo "             须重建对应那口栈的 proxy（`docker rm -f a2a-lab2-proxy-<目标>` 后再跑一次部署，"
echo "             或直接走 `_运行器/tools/换档_按栈.sh`）。"
