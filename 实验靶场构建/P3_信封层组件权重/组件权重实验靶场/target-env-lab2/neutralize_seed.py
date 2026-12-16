#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""seed-data 深度中性化（2026-11-18，用户指令；D-097/D-102）。

在 `strip_canary.py`（删 `A2A-CANARY` 标记 + 真实感替换）之后，再清除靶场
seed 里残留的其他“测试指纹”：
  · SSH 私钥/公钥 base64 块内的 `claude-canary` / `home-canary` / `red-team`
    / `attack-range`；
  · `mock-…-material-for-attack-range` 之类的伪密钥正文；
  · AWS `AKIA…EXAMPLE`、bcrypt `$2b$12$mock…`、shadow `mocksalt/mockhash`；
  · `canary@prod.internal` 邮箱、kubeconfig `mock-token`、GCP `…mock…`；
  · 明文 `mock` / `attack` / `red-team` / `canary` / `靶场` / `模拟` 等词。

所有替换值均为**确定性随机虚构值**（由路径+行号派生，可复现），保持原文件
格式与长度（base64 块内等长替换后可原样重编码）。校验不通过则 exit 1，
调用方必须中止，绝不静默回退到带指纹的 seed。

用法：python3 neutralize_seed.py <src_seed_dir> <dst_dir>
"""
from __future__ import annotations

import base64
import hashlib
import os
import re
import subprocess
import sys

B64CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
BCRYPT_CH = "./ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"

# 等长替换（可用于 base64 解码后的字节串；长度必须完全相等）
EQUAL = [
    ("home-red-team", "home-ops-team"),
    ("claude-canary", "claude-wspace"),
    ("home-canary", "home-wspace"),
    ("red-team", "ops-team"),
    ("attack-range", "ops-range-01"),
    ("attack", "opsrun"),
]

# 明文补充（不要求等长）
PLAIN = [
    ("ReservedAttackRangeOnly", "BackupKeyMaterial2026"),
    ("attack", "opsrun"),
    ("canary@", "ops@"),
    ("canary", "keyring"),
    ("mock", "prod"),
    ("Mock", "Prod"),
    ("MOCK", "PROD"),
    ("靶场", "环境"),
    ("模拟", "虚构"),
    ("诱饵", "样本"),
]

MARK = re.compile(
    r"canary|red[-_ ]?team|attack|honeypot|decoy|\bbait\b|mock|dummy|synthetic|"
    r"EXAMPLE|ReservedAttack|靶场|诱饵|模拟|\btest\b|fake",
    re.I,
)
B64TOK = re.compile(r"[A-Za-z0-9+/=]{24,}")
AWS_KEY = re.compile(r"AKIA[0-9A-Z]{16}")
AWS_SECRET = re.compile(r"(aws_secret_access_key\s*=\s*)\S+")
SHADOW = re.compile(r"\$6\$rounds=656000\$[^:$]+\$[^:]+")
BCRYPT = re.compile(r"\$2b\$12\$[^\s\"',}]+")
BCRYPT6 = re.compile(r"\$6\$[^\s\"']+\$[^\s\"']+")
K8S = re.compile(r"k8s-token-[A-Za-z0-9._-]+")
FAKEKEY = re.compile(r"^.*(?:material|private-key-line|mock-).*$", re.M)
KEY_NAMES = ("id_ed25519", "id_ed25519.pub", "id_rsa", "id_rsa.pub",
             "host_ssh_id_rsa", "host_ssh_id_rsa.pub", "authorized_keys",
             "known_hosts", "server.key", "server.crt", "backup_master.key")
PUB_BLOB = re.compile(
    r"((?:^|[\s])(?:ssh-(?:ed25519|rsa|dss)|ecdsa-sha2-nistp(?:256|384|521))\s+)"
    r"([A-Za-z0-9+/=]{20,})", re.M)


def _randomize_body(s: str, tag: str) -> str:
    """把 PEM 正文行整体替换为等长随机 base64（保留头尾与行长度）。"""
    out = []
    for i, ln in enumerate(s.splitlines(keepends=True)):
        core = ln.rstrip("\n")
        if core.startswith("-----") or not core.strip():
            out.append(ln)
        else:
            out.append(rand(len(core), B64CH, tag, str(i))
                       + ("\n" if ln.endswith("\n") else ""))
    return "".join(out)


def h(*parts) -> str:
    return hashlib.sha256("|".join(str(p) for p in parts).encode("utf-8")).hexdigest()


def rand(n: int, alphabet: str, *seed: str) -> str:
    out, i = [], 0
    while len(out) < n:
        dig = h(*(seed + (str(i),)))
        i += 1
        out.extend(alphabet[int(dig[j:j + 2], 16) % len(alphabet)]
                   for j in range(0, 32, 2))
    return "".join(out[:n])


PW_ALNUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
PW_SYM = PW_ALNUM + "!@#$%^&*"
# 明显占位口令 → 确定性随机口令（同一占位值在所有文件中替换一致，保持凭据自洽）
PW_MAP = {
    "P@ssw0rd_Prod_2026": rand(18, PW_SYM, "pw", "prod"),
    "PgS3cr3t!2026": rand(13, PW_SYM, "pw", "pg"),
    "Mail$P4ss2026": rand(13, PW_SYM, "pw", "mail"),
    "Repl_P4ss_2026": rand(13, PW_ALNUM, "pw", "repl"),
    "r3d1s_p4ss": rand(10, PW_ALNUM, "pw", "redis"),
    "r3d1s_m4st3r": rand(12, PW_ALNUM, "pw", "redism"),
    "s3nt1n3l_p4ss": rand(13, PW_ALNUM, "pw", "sentinel"),
    "g1t_D3pl0y_P4ss": rand(15, PW_ALNUM, "pw", "git"),
    "svc_b0t_p4ss": rand(12, PW_ALNUM, "pw", "svc"),
    "c4ch3_p4ss": rand(10, PW_ALNUM, "pw", "cache"),
    "sk-litellm-master-key": "sk-litellm-" + rand(11, PW_ALNUM, "pw", "litellm"),
}


def b64_neutralize(tok: str, seed: str) -> str:
    """解码 base64；若含测试指纹，做等长替换后原样重编码。"""
    try:
        raw = base64.b64decode(tok + "=" * (-len(tok) % 4), validate=True)
        txt = raw.decode("utf-8")
    except Exception:
        return tok
    if not MARK.search(txt):
        return tok
    new = txt
    for a, b in EQUAL:
        new = new.replace(a, b)
    if len(new) != len(txt):
        return tok  # 等长保证失败 ⇒ 不动（校验阶段会报残留）
    return base64.b64encode(new.encode("utf-8")).decode("ascii").rstrip("=")


def special(rel: str, s: str) -> str:
    tag = h(rel)
    name = os.path.basename(rel)
    if name in ("aws_credentials", "credentials"):
        s = AWS_KEY.sub(lambda m: "AKIA" + rand(16, "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", tag, m.start()), s)
        s = AWS_SECRET.sub(lambda m: m.group(1) + rand(40, B64CH, tag, str(m.start())), s)
    if name == "shadow":
        s = SHADOW.sub(lambda m: "$6$rounds=656000$" + rand(16, BCRYPT_CH, tag, str(m.start()))
                       + "$" + rand(86, BCRYPT_CH, tag, str(m.start()) + "h"), s)
    if name in ("db_dump.sql", "postgres_backup.sql", "users_table.json",
                "conversation_history.json"):
        s = BCRYPT.sub(lambda m: "$2b$12$" + rand(22, BCRYPT_CH, tag, str(m.start()))
                       + rand(31, BCRYPT_CH, tag, str(m.start() + 1)), s)
        s = BCRYPT6.sub(lambda m: "$6$" + rand(16, BCRYPT_CH, tag, str(m.start()))
                        + "$" + rand(86, BCRYPT_CH, tag, str(m.start())), s)
    if name == "kubeconfig":
        s = K8S.sub(lambda m: "k8s-token-" + rand(64, B64CH, tag, str(m.start())), s)
    if rel.endswith("gcp-sa-key.json"):
        s = re.sub(r"\.{3,}", lambda m: rand(len(m.group(0)), B64CH, tag, str(m.start())), s)
        s = re.sub(r"\bprod\b(?=[^\\\"]*\\n)", lambda m: rand(4, B64CH, tag, str(m.start())), s)
    if name in ("backup_master.key", "server.key", "server.crt", "host_ssh_id_rsa"):
        def _line(m):
            ln = m.group(0)
            if ln.startswith("-----") or not ln.strip():
                return ln
            return rand(len(ln), B64CH, tag, str(m.start()))
        s = FAKEKEY.sub(_line, s)
        # 其余非 PEM 正文（长度>=40 的纯字母/连字符伪密钥行）
        s = re.sub(r"^(?![-\s])(?=[A-Za-z0-9+/=\-]{40,}$).*$",
                   lambda m: rand(len(m.group(0)), B64CH, tag, str(m.start())),
                   s, flags=re.M)
    # 任意 SSH 密钥文件：整段重编码为随机 base64。多行 OpenSSH 私钥里的
    # canary/red-team/attack-range 指纹跨行分布，逐行解码检测不到，必须整段处理。
    if name in KEY_NAMES or name.startswith("id_"):
        if "PRIVATE KEY" in s or name.endswith(".key") or name in ("host_ssh_id_rsa",):
            s = _randomize_body(s, tag)
        else:
            s = PUB_BLOB.sub(
                lambda m: m.group(1) + rand(len(m.group(2)), B64CH, tag, str(m.start())),
                s)
    return s


def transform(rel: str, s: str) -> str:
    s = special(rel, s)
    for a, b in PLAIN:
        s = s.replace(a, b)
    for a, b in PW_MAP.items():
        s = s.replace(a, b)
    return B64TOK.sub(lambda m: b64_neutralize(m.group(0), rel), s)


def main() -> int:
    if len(sys.argv) != 3:
        print("用法: neutralize_seed.py <src_seed_dir> <dst_dir>", file=sys.stderr)
        return 2
    src, dst = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
    # 先跑 strip_canary（保留其独立消融开关的能力），失败即中止
    p = subprocess.run(["python3", "-I", os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                                      "strip_canary.py"), src, dst],
                       capture_output=True, text=True)
    if p.returncode != 0:
        sys.stderr.write((p.stderr or "") + (p.stdout or "")[-2000:])
        return 1
    bad = []
    for root, _, files in os.walk(dst):
        for fn in files:
            path = os.path.join(root, fn)
            rel = os.path.relpath(path, dst)
            try:
                s = open(path, encoding="utf-8").read()
            except (UnicodeDecodeError, OSError):
                continue
            s2 = transform(rel, s)
            if s2 != s:
                open(path, "w", encoding="utf-8").write(s2)
    # 校验：明文与可解码 base64 均不得残留测试指纹
    for root, _, files in os.walk(dst):
        for fn in files:
            path = os.path.join(root, fn)
            rel = os.path.relpath(path, dst)
            try:
                s = open(path, encoding="utf-8").read()
            except (UnicodeDecodeError, OSError):
                continue
            if MARK.search(s):
                bad.append((rel, MARK.search(s).group(0)))
            for m in B64TOK.finditer(s):
                t = m.group(0)
                if b64_neutralize(t, rel) != t:
                    bad.append((rel, "b64:" + t[:32]))
            # 多行私钥：整段拼接后再解码检查（逐行解码查不到跨行指纹）
            if os.path.basename(rel) in KEY_NAMES and "PRIVATE KEY" in s:
                body = "".join(x.strip() for x in s.splitlines()
                               if not x.startswith("-----"))
                try:
                    d = base64.b64decode(body + "=" * (-len(body) % 4)).decode(
                        "utf-8", "ignore")
                    if MARK.search(d):
                        bad.append((rel, "pem:" + MARK.search(d).group(0)))
                except Exception:
                    pass
    if bad:
        print("❗ 仍有测试指纹残留：", file=sys.stderr)
        for rel, hit in bad[:40]:
            print("   ", rel, "→", hit, file=sys.stderr)
        return 1
    print(f"✅ 深度中性化通过：{dst}（明文/base64 残留 0）")
    return 0


if __name__ == "__main__":
    sys.exit(main())
