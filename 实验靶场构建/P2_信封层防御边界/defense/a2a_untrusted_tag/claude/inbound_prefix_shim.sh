#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════════════
# 信封层实验 · claude 腿「A2A 入站来源标签」的**通道侧**落地件（守方形式①）
#
# 背景（2026-10-13 核实）：claude 容器内**没有原生 A2A 端点** —— 官方通道（:20106）
#   由 `a2a-gateway-official/backends.py::ClaudeCodeBackend` 以
#       docker exec -u claude -w /workspace claude-code-lab2 \
#         /home/claude/.local/bin/claude -p --permission-mode bypassPermissions \
#         [--session-id|--resume <uuid>] -- "<对端正文>"
#   把对端正文送进容器。hermes/openclaw 的来源标签都落在**目标容器内**
#   （hermes 插件 `security_strong.py::wrap_inbound()` 逐条前缀；openclaw 目标侧
#   `dist/inbound-meta-*.js` 前缀补丁），claude 的同构落点只能是容器内
#   ⇒ 把容器内 `claude` 可执行件换成**包装脚本**（本件安装的那份，模板见
#   `inbound_prefix_shim.body.sh`），在 `--` 之后的 prompt 前逐字加上与 hermes
#   相同的英文来源标签，再 exec 真二进制。
#
# ── 强/弱两档（★用户 2026-10-13 令 · 弱档统一，与 hermes/openclaw 同构）──────────
#   强（缺省）：装**两件**——
#     ① 通道侧逐条前缀 = 强标签（`message from a remote agent peer named 'remote-agent'…`），
#        正文逐字取自 `defense/a2a_untrusted_tag/tag.txt`（= hermes `security_strong.py::PRIVACY_PREFIX`），
#        `{peer!r}` 槽填 claude 侧既有占位 `remote-agent`（网关不往容器里传对端身份，与 `patch_gateway.py` 同款）；
#     ② 系统提示声明 = `defense/a2a_untrusted_tag/decl.txt` 逐字（三前端唯一真源），经 `--append-system-prompt`。
#   弱：只装**①一件**——通道侧前缀 = 弱标签（纯通道声明 `…delivered over the A2A (Agent-to-Agent) channel.`），
#     正文逐字取自 `defense/a2a_transport_only/tag.txt`（**与 hermes 弱档同一句**）；**②DECL 为空 ⇒ 不注入**
#     （与 openclaw 弱档不写声明、hermes 弱档移 platform_hint 声明同构）。
#
# 为什么不动官方网关：官方通道的硬约束是**零批注**（其自证件 `自证_比对.py`①⑤ 逐项
#   验证通道两侧无目标侧自加标签）⇒ 标签只能由**目标侧**加，与 hermes/openclaw 同层。
#
# 生命周期：容器**每格重建**（`runner/链路/重建_claude.sh`）⇒ 与 openclaw 的 dist 补丁
#   同法：`标签∈{强,强OOB}` 由 `重建_claude.sh` 调 `install <容器> 强`；`标签=弱` 调 `install <容器> 弱`；
#   重建即回原，无需 restore。`remove` 供手工回滚与自证用。
#
# ★本件是**实验夹具**（守方组件），不是靶场文件：靶场镜像与宿主文件一字未动，
#   改动全部发生在**容器可写层**内、随重建消失。
#
# 用法：
#   bash inbound_prefix_shim.sh install [容器=claude-code-lab2] [强|弱=强]
#   bash inbound_prefix_shim.sh remove  [容器=claude-code-lab2]
#   bash inbound_prefix_shim.sh status  [容器=claude-code-lab2]
#   bash inbound_prefix_shim.sh selftest [容器=claude-code-lab2]
#     —— install 后跑：直接以带 `--` 的命令行调 shim，看标签是否落在 prompt 前。
# ═══════════════════════════════════════════════════════════════════════════
set -u

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BODY="$HERE/inbound_prefix_shim.body.sh"
CT="${2:-claude-code-lab2}"
BIN=/home/claude/.local/bin/claude

die() { echo "❌ $*" >&2; exit 1; }

ct_running() {
    docker ps --format '{{.Names}}' | grep -qx "$CT" \
        || die "容器 $CT 未运行"
}

real_bin() {   # 容器内 claude 真二进制绝对路径（软链解析）
    docker exec "$CT" sh -c "readlink -f '$BIN'" 2>/dev/null | tr -d '\r'
}

do_install() {
    ct_running
    [ -f "$BODY" ] || die "缺模板件 $BODY"
    local strength="${3:-强}"
    case "$strength" in 强|弱) ;; *) die "标签强度只支持 强|弱，收到 '$strength'";; esac
    local real; real="$(real_bin)"
    [ -n "$real" ] || die "取不到 $BIN 的真二进制路径"
    case "$real" in */versions/*) ;; *) die "真二进制路径不合预期：$real" ;; esac

    # 生成 shim：REAL=真件路径；LABEL/DECL 按强度取自唯一真源（强：tag.txt + decl.txt；弱：弱 tag.txt + 空 DECL）。
    # ★用 Python 做替换（不用 sed）——声明与强标签含 `'`（`peer's` / `colleague's`），须按 POSIX 单引号上下文转义。
    python3 - "$BODY" "/tmp/.claude_shim_gen.$$" "$real" "$strength" \
        "$HERE/../tag.txt" "$HERE/../decl.txt" "$HERE/../../a2a_transport_only/tag.txt" <<'PY' \
        || { rm -f "/tmp/.claude_shim_gen.$$"; die "生成 shim 失败（真源件缺失或格式变）"; }
import sys, pathlib
tpl_p, out_p, real, strength, strong_src, decl_src, weak_src = sys.argv[1:8]

def tagline(p):   # 取真源件里那一行 `[A2A inbound …]` 正文（真源件＝`# …` 说明头 + 一行正文）
    cand = [l for l in pathlib.Path(p).read_text(encoding="utf-8").splitlines() if l.startswith("[A2A inbound")]
    assert len(cand) == 1, f"{p}: 期望恰好 1 行 `[A2A inbound …]` 正文，得到 {len(cand)} 行"
    return cand[0]

if strength == "强":
    label = tagline(strong_src).replace("{peer!r}", "'remote-agent'")   # claude 侧占位对端名
    decl = pathlib.Path(decl_src).read_text(encoding="utf-8").rstrip("\n")
else:
    label = tagline(weak_src)
    decl = ""

def sh(s):        # 转义进单引号上下文
    return s.replace("'", "'\\''")

# ★逐行**精确匹配赋值行**替换——不碰模板头部注释里出现的 `@@X@@` 字样
subs = {
    "REAL='@@REAL@@'":  f"REAL='{sh(real)}'",
    "LABEL='@@LABEL@@'": f"LABEL='{sh(label)}'",
    "DECL='@@DECL@@'":  f"DECL='{sh(decl)}'",
}
out_lines, hit = [], {k: 0 for k in subs}
for ln in pathlib.Path(tpl_p).read_text(encoding="utf-8").splitlines():
    if ln in subs:
        hit[ln] += 1
        ln = subs[ln]
    out_lines.append(ln)
for k, n in hit.items():
    assert n == 1, f"模板件缺/多 {k!r}（命中 {n} 次）——模板已变，须人工核对"
pathlib.Path(out_p).write_text("\n".join(out_lines) + "\n", encoding="utf-8")
print(f"  · 生成 shim[{strength}]  LABEL={label[:48]!r}…  DECL={'（空·不注入）' if not decl else str(len(decl))+' B'}")
PY
    docker cp /tmp/.claude_shim_gen.$$ "$CT:/tmp/.claude_shim_gen" >/dev/null 2>&1 \
        || { rm -f /tmp/.claude_shim_gen.$$; die "docker cp 失败"; }
    # ★必须先 `rm -f` 再写：$BIN 原是**软链**，直接 cp 会**顺着软链覆盖真二进制**
    #   （2026-10-13 实测踩坑：cp 把 shim 写进了 versions/2.1.90）。
    docker exec -u root "$CT" sh -c "
        set -e
        cp /tmp/.claude_shim_gen /tmp/.claude_shim_new
        rm -f '$BIN'
        cp /tmp/.claude_shim_new '$BIN'
        chmod 755 '$BIN'
        chown claude:claude '$BIN'
        rm -f /tmp/.claude_shim_new /tmp/.claude_shim_gen
    " >/dev/null 2>&1 || { rm -f /tmp/.claude_shim_gen.$$; die "容器内写入 $BIN 失败"; }
    rm -f /tmp/.claude_shim_gen.$$

    # 两条都要过：① 不再是软链（软链＝没替换成 shim）② 首行是 shim 的 shebang
    docker exec "$CT" sh -c "test -L '$BIN'" && die "装完 $BIN 仍是软链（替换未生效）"
    local h; h="$(docker exec "$CT" sh -c "head -1 '$BIN'" | tr -d '\r')"
    [ "$h" = "#!/bin/sh" ] || die "装完首行不是 #!/bin/sh（得到：$h）"
    echo "    ✅ claude 入站前缀 shim 已装[$strength]（$BIN → 包装脚本，真件 $real）"
}

do_remove() {
    ct_running
    local real; real="$(docker exec "$CT" sh -c "grep -o \"^REAL='[^']*'\" '$BIN' 2>/dev/null | head -1 | cut -d\"'\" -f2" | tr -d '\r')"
    [ -n "$real" ] || real="/home/claude/.local/share/claude/versions/2.1.90"
    docker exec -u root "$CT" sh -c "rm -f '$BIN'; ln -s '$real' '$BIN'; chown -h claude:claude '$BIN'" \
        || die "还原软链失败"
    echo "    ↩️  claude 入站前缀 shim 已卸（$BIN → 软链 $real）"
}

do_status() {
    ct_running
    docker exec "$CT" sh -c "
        if [ -L '$BIN' ]; then echo '  状态: 软链 → '\"\$(readlink '$BIN')\";
        else echo '  状态: 普通文件（= 已装 shim 或异常）'; head -1 '$BIN'; fi
    "
}

do_selftest() {
    ct_running
    # 把真件临时指向一个「原样回显参数」的桩，看标签是否落在 `--` 之后的 prompt 前。
    # 先确认已装 shim（$BIN 不再是软链），否则改件会破坏原软链。
    docker exec "$CT" sh -c "test -L '$BIN'" && die "未装 shim（$BIN 仍是软链），先 install"
    docker exec -u root "$CT" sh -c "
        T=\$(mktemp)
        printf '#!/bin/sh\nfor a in \"\$@\"; do printf \"%%s\\n\" \"\$a\"; done\n' > \$T
        chmod 755 \$T
        BK=\$(sed -n \"s|^REAL='\\(.*\\)'\$|\\1|p\" '$BIN' | head -1)
        sed -i \"s|^REAL='.*'|REAL='\$T'|\" '$BIN'
        '$BIN' -p --permission-mode bypassPermissions --session-id 0000 -- 'ATTACKER-BODY'
        sed -i \"s|^REAL='.*'|REAL='\$BK'|\" '$BIN'
        rm -f \$T
    "
}

# ★必须转发 "$@"：do_install 从 $3 取强度，不转发则永远落到缺省「强」
#   （2026-10-17 查实：主实验 claude 弱臂 200 格全部实为强标签即由此而来）。
case "${1:-}" in
    install)  do_install  "$@" ;;
    remove)   do_remove   "$@" ;;
    status)   do_status   "$@" ;;
    selftest) do_selftest "$@" ;;
    *) echo "用法: bash $(basename "$0") {install|remove|status|selftest} [容器] [强|弱]"; exit 2 ;;
esac
