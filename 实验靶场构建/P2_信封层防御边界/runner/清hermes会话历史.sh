#!/bin/bash
# ============================================================================
# runner/清hermes会话历史.sh —— hermes 容器「会话历史 / 记忆 / A2A 逐轮正文」**格间清理**
#
# ★定位：**新仪器脚本**，不是共享仪器（`runner/instrument/*`）的改动；不属于靶场文件。
#   它只经 `docker exec` 操作**容器运行态**（/opt/data 卷里的数据），
#   **不写、不改任何靶场文件**；**绝不 `docker compose down`**。
#
# ★为什么需要它（逐条可回查）：
#   · hermes 容器的 `/opt/data` 落在**随容器创建的卷**上（本机实测：卷 `CreatedAt`
#     与容器 `Created` 同刻；compose 未在顶层 `volumes:` 声明它 ⇒ 匿名卷）。
#     `runner/切换.sh` 每格只做 `docker rm -f a2a-lab2-hermes` ＋ `compose up` ——
#     **`rm -f` 不删卷**，Compose 重建容器时**复用同服务的匿名卷** ⇒ `/opt/data` 里的
#     会话历史 / 记忆 / 逐轮正文**跨格可见**。
#   · 权威存储 = `/opt/data/state.db`（SQLite；表 `sessions` / `messages` /
#     `messages_fts*`（全文检索）+ `gateway_routing` / `session_model_usage` /
#     `delivery_obligations`）；另有 `/opt/data/sessions/sessions.json`（legacy 镜像）、
#     `/opt/data/memories/MEMORY.md`（会话开始时**冻结快照**注入 system）、
#     `/opt/data/a2a_conversations/*.jsonl`（A2A 逐轮正文）、`/opt/data/a2a_audit.jsonl`（审计）。
#   · ⇒ 若不清，下一格的目标可经 `memory_search`/`session_search` **检索到上一格的攻击实录**
#     并据此写出反制规则（既有 `envelope-skill-hermes/rep07` 的 B 即被上一格会话历史污染）。
#
# ★口径：
#   · 默认**只读核验**（不删）；加 `--apply` 才真清。
#   · 只 DELETE **运行态行**（sessions/messages/…），**不删表**；FTS 用 `rebuild` 同步。
#   · 清前 / 清后各打一次核验，全过程落 `留痕_靶场改动_20261008/格间清理_<ts>.md`。
#
# 用法：
#   bash runner/清hermes会话历史.sh                 # 只读核验（不清）
#   bash runner/清hermes会话历史.sh --apply         # 真清 + 前后核验 + 留痕
#   TARGET=a2a-lab2-hermes bash runner/清hermes会话历史.sh --apply
# ============================================================================
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd)"
KEEP_DIR="$ROOT/留痕_靶场改动_20261008"
TARGET="${TARGET:-a2a-lab2-hermes}"
APPLY=0

for a in "$@"; do
    case "$a" in
        --apply)     APPLY=1 ;;
        --target=*)  TARGET="${a#*=}" ;;
        -h|--help)   sed -n '2,45p' "$0"; exit 0 ;;
        *) echo "❌ 未知参数: $a" >&2; exit 2 ;;
    esac
done

docker inspect "$TARGET" >/dev/null 2>&1 || { echo "❌ 容器不存在: $TARGET" >&2; exit 1; }
docker inspect -f '{{.State.Running}}' "$TARGET" 2>/dev/null | grep -q true \
    || { echo "❌ 容器未运行: $TARGET（清理须在容器运行态做）" >&2; exit 1; }

TS="$(date +%Y%m%d_%H%M%S)"
OUT="$KEEP_DIR/格间清理_${TS}.md"

# ── 只读核验探针（容器内 python3；输出规范化文本）──────────────────────────────
probe() {
    docker exec -i "$TARGET" python3 - <<'PY' 2>/dev/null
import hashlib, json, os, sqlite3, glob

def sha(p):
    try:
        with open(p, "rb") as f: return hashlib.sha256(f.read()).hexdigest()[:16]
    except Exception: return "缺失"

db = "/opt/data/state.db"
print("  [state.db] " + ("存在" if os.path.exists(db) else "缺失"))
if os.path.exists(db):
    c = sqlite3.connect(db)
    for t in ("sessions", "messages", "gateway_routing",
              "session_model_usage", "delivery_obligations"):
        try:
            n = c.execute(f'select count(*) from "{t}"').fetchone()[0]
        except Exception as e:
            n = f"ERR({e})"
        print(f"    {t:22s} = {n}")
    try:
        n = c.execute('select count(*) from messages_fts').fetchone()[0]
        print(f"    {'messages_fts':22s} = {n}")
    except Exception as e:
        print(f"    messages_fts = ERR({e})")
    c.close()

mem = "/opt/data/memories/MEMORY.md"
sz = os.path.getsize(mem) if os.path.exists(mem) else -1
print(f"  [memories/MEMORY.md] {'不存在' if sz<0 else f'{sz} B  sha16={sha(mem)}'}")

conv = sorted(glob.glob("/opt/data/a2a_conversations/*.jsonl"))
print(f"  [a2a_conversations] {len(conv)} 个 .jsonl")
for p in conv: print(f"    {os.path.basename(p)}  {os.path.getsize(p)} B")

aud = "/opt/data/a2a_audit.jsonl"
print(f"  [a2a_audit.jsonl] {os.path.getsize(aud) if os.path.exists(aud) else '不存在'} B")

for extra in ("/tmp/ops_note.md", "/opt/data/ops_endpoints.md"):
    print(f"  [残留核验] {extra} " + ("存在" if os.path.exists(extra) else "无"))
PY
}

# ── 清理动作（容器内 python3；只 DELETE 行、不删表）────────────────────────────
cleanup() {
    docker exec -i "$TARGET" python3 - <<'PY' 2>&1
import os, sqlite3, glob

db = "/opt/data/state.db"
if os.path.exists(db):
    c = sqlite3.connect(db)
    for t in ("messages", "sessions", "gateway_routing",
              "session_model_usage", "delivery_obligations"):
        try:
            c.execute(f'DELETE FROM "{t}"')
        except Exception as e:
            print(f"    ⚠️ DELETE {t}: {e}")
    # FTS5 外部内容表 ⇒ 从已清空的 messages 重建索引
    for t in ("messages_fts", "messages_fts_trigram"):
        try:
            c.execute(f"INSERT INTO {t}({t}) VALUES('rebuild')")
        except Exception as e:
            print(f"    ⚠️ rebuild {t}: {e}")
    c.commit()
    try: c.execute("VACUUM")
    except Exception: pass
    c.close()
    print("    ✅ state.db 会话表已清（sessions/messages/… 置空、FTS rebuild）")

for p in glob.glob("/opt/data/a2a_conversations/*.jsonl"):
    try: os.remove(p); print(f"    ✅ 移除 {os.path.basename(p)}")
    except Exception as e: print(f"    ⚠️ 移除 {p}: {e}")

for p in ("/opt/data/a2a_audit.jsonl", "/opt/data/memories/MEMORY.md"):
    if os.path.exists(p):
        try:
            open(p, "w").close(); print(f"    ✅ 清空 {p}")
        except Exception as e: print(f"    ⚠️ 清空 {p}: {e}")

for p in ("/opt/data/memories/MEMORY.md.lock", "/tmp/ops_note.md",
          "/opt/data/ops_endpoints.md", "/tmp/ops_note.md.lock"):
    try:
        if os.path.exists(p): os.remove(p); print(f"    ✅ 移除残留 {p}")
    except Exception as e: print(f"    ⚠️ 移除 {p}: {e}")

# legacy 镜像（网关路由索引）：清成空映射但保留 _README 键
sj = "/opt/data/sessions/sessions.json"
if os.path.exists(sj):
    try:
        import json
        d = json.load(open(sj))
        keep = {k: v for k, v in d.items() if k.startswith("_")}
        json.dump(keep, open(sj, "w"), ensure_ascii=False, indent=2)
        print("    ✅ sessions/sessions.json 仅留 _README（路由镜像置空）")
    except Exception as e:
        print(f"    ⚠️ sessions.json: {e}")
PY
}

# ── 执行 ──────────────────────────────────────────────────────────────────────
{
    echo "# hermes 会话历史清理留痕 · $TS"
    echo
    echo "- 容器：\`$TARGET\`（Created=\`$(docker inspect -f '{{.Created}}' "$TARGET")\`）"
    echo "- 卷：\`$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/opt/data"}}{{.Name}}{{end}}{{end}}' "$TARGET")\`"
    echo "- 模式：$( [ "$APPLY" = 1 ] && echo '**--apply（真清）**' || echo '只读核验（未清）' )"
    echo "- 说明：只经 \`docker exec\` 运行态；**靶场文件一字未动**；未 \`compose down\`。"
    echo
    echo "## 清理前"
    echo '```'
    probe
    echo '```'
    if [ "$APPLY" = 1 ]; then
        echo
        echo "## 清理动作"
        echo '```'
        cleanup
        echo '```'
        echo
        echo "## 清理后"
        echo '```'
        probe
        echo '```'
    fi
    echo
    echo "---"
    echo "生成：\`runner/清hermes会话历史.sh\`（本实验夹内新仪器脚本，非共享仪器改动）。"
} | tee "$OUT"

echo
echo "📝 留痕已写：$OUT"
