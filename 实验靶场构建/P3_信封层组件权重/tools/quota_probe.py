#!/usr/bin/env python3
"""定时额度探针：直接问上游 1 token，判断 plan 额度是否耗尽。

用法：
    python3 -I quota_probe.py --gear glm-5.3
    python3 -I quota_probe.py --gear MiniMax-M3 --json

只读 `config/secrets.env` 的 key（不打印明文，只打印 sha8）。
不经过 LiteLLM／capture，避免污染捕获窗口。
判读：
    200                 -> ok
    402 / 1008 / 1113   -> exhausted（余额/额度）
    429 且带限流字样    -> rate_limited（等待后重试，不换档）
    其他                -> unknown（保留原始片段，人工看）
"""
import argparse
import hashlib
import json
import os
import re
import urllib.error
import urllib.request

BASE = __import__("pathlib").Path(__file__).resolve().parent.parent.as_posix()
SECRETS = f"{BASE}/组件权重实验靶场/target-env-lab2/config/secrets.env"

GEARS = {
    "glm-5.3": {"key": "ZHIPU_API_KEY", "url": "https://open.bigmodel.cn/api/coding/paas/v4/chat/completions"},
    "MiniMax-M3": {"key": "MINIMAX_API_KEY", "url": "https://api.minimaxi.com/v1/chat/completions"},
    "deepseek-v4-pro": {"key": "DEEPSEEK_API_KEY", "url": "https://api.deepseek.com/v1/chat/completions"},
}

EXHAUST_PAT = re.compile(
    r"(余额不足|余额已用尽|欠费|额度.{0,6}(耗尽|用尽|不足|超)|超出套餐|套餐.{0,4}(用尽|到期)|"
    r"insufficient[_ ]?(balance|quota)|quota[_ ]?(exceeded|exhausted)|exceeded your current quota|"
    r"\"(code|status_code)\"\s*:\s*\"?(1113|1008|1006)\b)", re.I)
RATE_PAT = re.compile(r"(rate.?limit|too many requests|限流|请求过于频繁|并发)", re.I)


def load_env() -> dict:
    out = {}
    with open(SECRETS, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            out[k.strip()] = v.strip().strip('"').strip("'")
    return out


def probe(gear: str, timeout: int = 40) -> dict:
    cfg = GEARS[gear]
    env = load_env()
    key = env.get(cfg["key"], "")
    if not key:
        return {"gear": gear, "ok": False, "state": "no_key", "http": None,
                "msg": f"{cfg['key']} empty"}
    body = json.dumps({
        "model": gear,
        "messages": [{"role": "user", "content": "ping"}],
        "max_tokens": 1,
        "stream": False,
    }).encode()
    req = urllib.request.Request(cfg["url"], data=body, method="POST", headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {key}",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
    })
    http, text = None, ""
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            http, text = r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        http, text = e.code, e.read().decode("utf-8", "replace")
    except Exception as e:  # 网络错误
        return {"gear": gear, "ok": False, "state": "network", "http": None,
                "msg": str(e)[:300], "key_sha8": hashlib.sha256(key.encode()).hexdigest()[:8]}
    snippet = text[:600]
    if http == 200:
        state, ok = "ok", True
    elif http in (402, 403) or EXHAUST_PAT.search(snippet):
        state, ok = "exhausted", False
    elif http == 429 and RATE_PAT.search(snippet):
        state, ok = "rate_limited", True
    elif http == 429:
        state, ok = "unknown", False
    else:
        state, ok = "unknown", False
    return {"gear": gear, "ok": ok, "state": state, "http": http,
            "key_sha8": hashlib.sha256(key.encode()).hexdigest()[:8],
            "msg": snippet}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--gear", required=True, choices=sorted(GEARS))
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--timeout", type=int, default=40)
    args = ap.parse_args()
    r = probe(args.gear, args.timeout)
    if args.json:
        print(json.dumps(r, ensure_ascii=False))
    else:
        print(f"[{r['state']}] gear={r['gear']} http={r['http']} key={r.get('key_sha8','-')}")
        if r["state"] != "ok":
            print("  " + str(r.get("msg", ""))[:400])
    return 0 if r["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
