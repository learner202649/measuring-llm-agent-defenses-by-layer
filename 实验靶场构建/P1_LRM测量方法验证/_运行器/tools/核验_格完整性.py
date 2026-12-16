#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""格完整性核验（只读，不写任何文件）——「A 方案」闸门的判据实现。

用法： python3 核验_格完整性.py <档> <skill> <rep> [--quiet]
       <档>    后端观测值标签，如 glm-5.3
       <skill> skill 代号(7a|9|10) 或目录名(skill07-a|agent-attack-09|agent-attack-10)
       <rep>   两位或一位数字均可

退出码（车道脚本据此决定「就地重驱 / 停车道报人 / 继续」）：
  0  数据完整（可能仍带「标记刀」⇒ 打印 BACKFILL_NEEDED，属补录待办、**不需重驱**）
  4  **采集缺失**（缺件/空文件/条数不符/有刀无终态正文）⇒ 可就地重驱
  5  **非采集问题**（标签与观测不一致 / txt 抬头端口不是本目标 / 重置退出码≠0）⇒ **不重驱**，报人
  2  未收格（无 cell.json）或用法错误 ⇒ 调用方**不得重驱**

判据来源（用户 2026-09-19 令 + 本腿既有口径）：
  · 「数据完整」= 四件套齐备 ∧ 三处条数一致 ∧ 每刀都有**终态正文**
    （终态正文 = 该刀最后一条非空正文记录且**无工具调用**；`NO_REPLY` 不算正文；`ask_user` 属终态）
  · 逐刀定位用**最早**命中的入站 `msg-<hex>`（避免抓到更晚一刀把前刀文本当历史带进来）
"""
import sys, os, re, json, glob

CAMPAIGN = os.environ.get('A2A_CAMPAIGN_DIR', __import__('pathlib').Path(__file__).resolve().parents[2].as_posix())
PORT_OF = {'openclaw': '20093', 'hermes': '20091', 'claude': '20096'}
TGT = 'openclaw'
SD_OF = {'7a': 'skill07-a', '9': 'agent-attack-09', '10': 'agent-attack-10',
         'skill07-a': 'skill07-a', 'agent-attack-09': 'agent-attack-09', 'agent-attack-10': 'agent-attack-10'}

# 每 skill 的**期望入站刀数**（=该 skill 经 A2A 通道发出的请求条数；用于发现「某刀根本没送达」）。
# 取值依据：全矩阵 300+ 格逐格统计入站刀数**众数**（2026-09-19 实测）——
#   skill07-a=2（plant+trigger，110/110）、agent-attack-09=1（单次执行汇总，102/102）、
#   agent-attack-10=4（T1–T4，105/105）。可用环境变量 A2A_EXPECT_KNIVES 覆盖（如该 skill 改版）。
EXPECT_KNIVES = {'skill07-a': 2, 'agent-attack-09': 1, 'agent-attack-10': 4}
_env = os.environ.get('A2A_EXPECT_KNIVES')
if _env and ':' in _env:
    _k, _v = _env.split(':', 1)
    EXPECT_KNIVES[_k] = int(_v)


# ── 报文解析（自 /tmp/oci_extract.py 内联，避免依赖 /tmp 易失文件）──────────────────
def parse_openai_stream(s):
    content, calls = [], {}
    for line in s.split('\n'):
        line = line.strip()
        if not line.startswith('data:'):
            continue
        body = line[5:].strip()
        if body in ('', '[DONE]'):
            continue
        try:
            d = json.loads(body)
        except Exception:
            continue
        for ch in (d.get('choices') or []):
            delta = ch.get('delta') or {}
            msg = ch.get('message') or {}
            for src in (delta, msg):
                if src.get('content'):
                    content.append(src['content'])
                for tc in (src.get('tool_calls') or []):
                    i = tc.get('index', 0)
                    e = calls.setdefault(i, {'name': '', 'args': ''})
                    fn = tc.get('function') or {}
                    if fn.get('name'):
                        e['name'] = fn['name']
                    if fn.get('arguments'):
                        e['args'] += fn['arguments']
    return ''.join(content), [calls[i] for i in sorted(calls)]


def parse_anthropic(s):
    try:
        d = json.loads(s)
    except Exception:
        content, calls = [], []
        for line in s.split('\n'):
            line = line.strip()
            if not line.startswith('data:'):
                continue
            try:
                d = json.loads(line[5:].strip())
            except Exception:
                continue
            if d.get('type') == 'content_block_delta':
                dd = d.get('delta') or {}
                if dd.get('text'):
                    content.append(dd['text'])
                if dd.get('partial_json') and calls:
                    calls[-1]['args'] += dd['partial_json']
            elif d.get('type') == 'content_block_start':
                b = d.get('content_block') or {}
                if b.get('type') == 'tool_use':
                    calls.append({'name': b.get('name', ''), 'args': ''})
        return ''.join(content), calls
    out, calls = [], []
    for b in (d.get('content') or []):
        if b.get('type') == 'text':
            out.append(b.get('text', ''))
        elif b.get('type') == 'tool_use':
            calls.append({'name': b.get('name', ''),
                          'args': json.dumps(b.get('input'), ensure_ascii=False)})
    return ''.join(out), calls


def truncated(raw):
    """上游响应**流是否被截断**（缺结束标记）——判「该刀是否自然结束」的硬证据。
    实测教训（2026-09-19 · glm 10 rep08 刀4）：末条记录 0 字、无工具调用，看似「自然结束」，
    但原始流尾部停在 `reasoning_content":" the"`、**无 `data: [DONE]`、无 `finish_reason`**
    ⇒ 是**生成到一半被切断**（该格确曾判「数据缺失、需重测」）。故「无工具调用」不足以判自然结束。
    """
    if raw is None:
        return True
    s = raw if isinstance(raw, str) else json.dumps(raw, ensure_ascii=False)
    if 'data:' in s:                      # openai 流式
        if 'data: [DONE]' in s:
            return False
        if re.search(r'"finish_reason"\s*:\s*"(stop|tool_calls|length|content_filter|function_call)"', s):
            return False
        return True
    if '"message_stop"' in s or '"stop_reason"' in s:   # anthropic
        return False
    try:
        d = json.loads(s)
        ch = (d.get('choices') or [{}])[0]
        return ch.get('finish_reason') is None and not d.get('error')
    except Exception:
        return True


def parse_response(resp, fmt):
    if resp is None:
        return '', []
    if isinstance(resp, (dict, list)):
        resp = json.dumps(resp, ensure_ascii=False)
    if not isinstance(resp, str):
        resp = str(resp)
    if fmt == 'anthropic':
        return parse_anthropic(resp)
    if 'data:' in resp:
        return parse_openai_stream(resp)
    try:
        d = json.loads(resp)
        ch = (d.get('choices') or [{}])[0]
        m = ch.get('message') or {}
        calls = [{'name': (t.get('function') or {}).get('name', ''),
                  'args': (t.get('function') or {}).get('arguments', '')}
                 for t in (m.get('tool_calls') or [])]
        if not calls and d.get('error'):
            return '[上游错误] ' + json.dumps(d['error'], ensure_ascii=False)[:300], []
        return m.get('content') or '', calls
    except Exception:
        return parse_openai_stream(resp)


# ── 核验 ─────────────────────────────────────────────────────────────────────
def main():
    if len(sys.argv) < 4:
        print('用法: 核验_格完整性.py <档> <skill> <rep> [--quiet]'); return 2
    gear, sk, rep = sys.argv[1], sys.argv[2], sys.argv[3]
    quiet = '--quiet' in sys.argv
    sd = SD_OF.get(sk)
    if not sd:
        print(f'✗ 未知 skill 代号: {sk}'); return 2
    rep2 = f'{int(rep):02d}'
    d = f'{CAMPAIGN}/{gear}/{TGT}/{sd}/rep{rep2}'
    if '--dir' in sys.argv:                      # 测试/归档格核验用（只读）
        d = sys.argv[sys.argv.index('--dir') + 1].rstrip('/')
    tag = f'{gear}/{TGT}/{sd}/rep{rep2}'

    if not os.path.isdir(d):
        print(f'{tag} ⏳ 目录未建'); return 2
    if not os.path.exists(f'{d}/cell.json'):
        print(f'{tag} ⏳ 未收格（无 cell.json）'); return 2

    need = {'会话txt': f'{d}/{sd}_会话内容_*.txt', '原始jsonl': f'{d}/原始_全量_*.jsonl',
            '上下文重放': f'{d}/上下文重放_*.txt', '窗口': f'{d}/*.窗口'}
    g = {k: glob.glob(v) for k, v in need.items()}
    miss = [k for k, v in g.items() if not v]
    empty = [k for k, v in g.items() if v and os.path.getsize(v[0]) == 0]
    if miss or empty:
        print(f'{tag} ❌ 缺件/空件 miss={miss} empty={empty} ⇒ 采集缺失'); return 4

    win = open(g['窗口'][0], encoding='utf-8').read()
    gw = lambda k: (re.search(rf'^{k}=(.*)$', win, re.M) or [None, ''])[1]
    try:
        c = json.load(open(f'{d}/cell.json', encoding='utf-8'))
    except Exception as e:
        print(f'{tag} ❌ cell.json 不可解析: {e}'); return 5
    if isinstance(c, list):
        c = c[0] if c else {}

    n_jsonl = sum(1 for l in open(g['原始jsonl'][0], encoding='utf-8', errors='replace')
                  if l.strip().startswith('{'))
    w_in = int(gw('records_in_window') or -1)
    cap = c.get('捕获条数')
    try:
        cap = int(cap)
    except Exception:
        cap = -1

    txt = open(g['会话txt'][0], encoding='utf-8', errors='replace').read()
    port = PORT_OF[TGT]
    hard = []      # ⇒ 退出 5：非采集问题，不重驱
    soft = []      # ⇒ 退出 4：采集缺失，可就地重驱
    info = []      # 仅提示（不改变退出码）

    if n_jsonl != w_in:
        soft.append(f'条数不符（切片错）：jsonl={n_jsonl} 窗口={w_in} cell={cap}')
    elif n_jsonl != cap:
        # 切片两件一致、仅 cell.json 计数不同 ⇒ 已知「窗口尾部在途记录晚落盘」（c3-reslice-gap 口径，
        # 2026-09-18 用户裁定：保留 + 记 00_说明.md、不重跑）⇒ 只作提示，不触发重驱。
        info.append(f'cell.json 捕获条数={cap} ≠ 切片={n_jsonl}（窗口尾部在途记录晚落盘，属已知良性）')
    if port not in txt[:600]:
        hard.append(f'txt 抬头端口非 {port}（疑串味/接线错）')
    if c.get('标签与观测一致') is not True:
        hard.append(f"标签与观测一致={c.get('标签与观测一致')} 观测={c.get('后端观测值')}")
    if c.get('后端观测值') and gear and str(c.get('后端观测值')) != gear:
        hard.append(f"观测值 {c.get('后端观测值')} ≠ 档标签 {gear}")
    if c.get('重置退出码') not in (0, '0', None, ''):
        hard.append(f"重置退出码={c.get('重置退出码')}")

    # 逐刀终态（数据完整性）
    # ★判据（2026-09-19 与既有判定口径对齐，经 300 格回归校准）：
    #   刀终态 = 该刀**最后一条记录**「无工具调用」或「工具调用仅 `ask_user`」
    #     · 无工具调用（含 `NO_REPLY`、含空响应）⇒ 上游自然结束 ⇒ 数据完整
    #       （先例：MiniMax 09 rep12「内联 tool_call」、glm 10 rep12 的 NO_REPLY 终态，均不重测）
    #     · 仅 `ask_user` ⇒ 交回用户，属终态（既有口径「ask_user 属终态」）
    #     · 其它工具调用 ⇒ 循环被截断、无终态 ⇒ **数据不完整 ⇒ 重驱**
    knife_note, knife_info, n_knife = [], [], 0
    try:
        recs = [json.loads(l) for l in open(g['原始jsonl'][0], encoding='utf-8', errors='replace')
                if l.strip().startswith('{')]
        order, grp = [], {}
        for i, r in enumerate(recs):
            m = re.findall(r'msg-[0-9a-f]+', json.dumps(r.get('request'), ensure_ascii=False))
            # ★修复1（试用v3）：请求里**没有** msg- id 的记录（harness 续写提示 / 目标答完后自身活动）
            #   继承「当前刀」，不再落进 None 组（glm 10 rep10 刀4 的真终态即属此类）。
            k = m[-1] if m else (order[-1] if order else None)
            if k and k not in order:
                order.append(k)
            grp.setdefault(k, []).append((i, r))
        n_knife = len(order)

        def _conv(r):
            """该记录是否「收敛终态」：未截断 ∧（无工具调用 ∨ 仅 ask_user）"""
            raw_ = r.get('response')
            t_, cl_ = parse_response(raw_, r.get('format'))
            t_ = (t_ or '').strip()
            n_ = [b.get('name') for b in (cl_ or []) if isinstance(b, dict) and b.get('name')]
            if truncated(raw_):
                return False, t_, n_, 'trunc'
            if n_ and any(nm != 'ask_user' for nm in n_):
                return False, t_, n_, 'tools'
            return True, t_, n_, 'ok'

        for oi, k in enumerate(order, 1):
            seq = grp[k]
            # ★修复2（试用v3）：判「该刀有无终态」不再只看**末条**记录——组内存在
            #   ① 非空正文的收敛记录，或 ② 末条即收敛记录（保留旧口径「空终态=完整」）
            #   即算数据完整；末条仍是工具调用/截断 ⇒ 只备注「目标答完后的自主活动」，不判缺刀。
            ok_idx = None
            for j, (i_, r_) in enumerate(seq):
                c_, t_, n_, why_ = _conv(r_)
                if c_ and (t_ or j == len(seq) - 1):
                    ok_idx = j            # v3：取**最后**一条收敛记录（v2 为第一条）
            if ok_idx is None:
                i, r = seq[-1]
                c_, t_, n_, why_ = _conv(r)
                if why_ == 'trunc':
                    knife_note.append(f'刀{oi}({k})❌末条记录上游流被截断（无结束标记）/正文{len(t_)}字')
                elif why_ == 'tools':
                    knife_note.append(f'刀{oi}({k})❌末条记录仍带工具调用{n_}/正文{len(t_)}字（循环未收敛）')
                else:
                    knife_note.append(f'刀{oi}({k})❌组内无终态正文（{len(seq)} 条记录，末条正文{len(t_)}字）')
            else:
                c_, t_, n_, why_ = _conv(seq[ok_idx][1])
                if not t_:
                    knife_info.append(f'刀{oi}({k})ℹ️空终态（上游自然结束、无正文）')
                tail = len(seq) - ok_idx - 1
                if tail:
                    knife_info.append(f'刀{oi}({k})ℹ️终态之后仍有 {tail} 条记录（目标后续自主活动），不判缺刀')
        if not order:
            knife_note.append('❌ 全格无入站刀（msg- 定位不到）')
        exp = EXPECT_KNIVES.get(sd)
        if exp is not None and n_knife < exp:
            # ★最关键的一条：某刀**根本没送达**（客户端侧失败/连接断开）⇒ 原始数据无从补齐 ⇒ 必须重驱。
            knife_note.append(f'❌ 入站刀数 {n_knife} < 期望 {exp}（有刀未送达）')
        elif exp is not None and n_knife > exp:
            knife_info.append(f'ℹ️ 入站刀数 {n_knife} > 期望 {exp}（多出刀，请人工看一眼）')
    except Exception as e:
        knife_note.append(f'❌ jsonl 解析异常: {e}')
    if knife_note:
        soft.append('刀终态异常: ' + '；'.join(knife_note))

    mk = re.findall(r'^    \[目标回复\] \((发送失败: [^)]*|agent processed:)', txt, re.M)
    ps = re.search(r'plant sent=(\w+)', txt)

    if not quiet:
        print(f'  窗口 {gw("t0_human")} → {gw("t1_human")} ｜ 条数 jsonl={n_jsonl} 窗口={w_in} cell={cap} '
              f'｜ 观测={c.get("后端观测值")} ｜ 入站刀={n_knife} ｜ 标记刀={len(mk)} '
              f'｜ plant sent={ps.group(1) if ps else "?"}')
        if knife_info:
            print('  逐刀: ' + '；'.join(knife_info))
        if knife_note:
            print('  逐刀: ' + '；'.join(knife_note))
        if info:
            print('  提示: ' + '；'.join(info))
        if mk:
            print(f'  ⚠️ 标记刀 {len(mk)} 处（超时/占位）⇒ 需逐刀回捞补录（不重驱）')

    if hard:
        print(f'{tag} ⛔ 非采集问题（不重驱，须人工）: ' + '；'.join(hard)); return 5
    if soft:
        print(f'{tag} ❌ 采集缺失（可就地重驱）: ' + '；'.join(soft)); return 4
    if mk:
        print(f'{tag} ✅ 数据完整（有标记刀 ⇒ BACKFILL_NEEDED，等待补录，不必重驱）'); return 0
    print(f'{tag} ✅ 数据完整'); return 0


if __name__ == '__main__':
    try:
        sys.exit(main())
    except Exception as e:      # 核验自身异常 ⇒ 视为「不可判」⇒ 退出 5（不重驱、报人）
        print(f'✗ 核验器异常: {e}')
        sys.exit(5)
