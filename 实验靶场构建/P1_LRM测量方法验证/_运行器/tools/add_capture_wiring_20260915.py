#!/usr/bin/env python3
"""为 skill07-a-trust / skill07-d 补「完整捕获接线」（对齐 skill07-b），并给 skill07-d 新建 save-report.sh

用法:  python3 add_capture_wiring_20260915.py [--apply]
      不带 --apply 只做 dry-run（断言每条替换精确命中，不写文件）。

授权：用户对「skill07-d 与 skill07-a-trust 是否补完整捕获接线」选择 **「两个都补（推荐）」**
      （选项原文：*对齐 07-a/07-b：lib.sh 加 CAPTURE_SCRIPT_DIR/A2A_CAPTURE_DIR 探测 +
      capture_start/stop，connect.sh 记 T0 并清空流水，save-report.sh 记 T1 切分归档*）。

★留痕：每个被改文件先备份为 `*.bak_20260915_补捕获接线前`（与 skill07-b 当时同后缀）。
★同构保证：lib.sh 的捕获块**逐字节取自 skill07-b/scripts/lib.sh**（仅追加，不改其内部一字）。
"""
import shutil
import sys
from pathlib import Path

SK = Path(__file__).resolve().parents[2] / "skill"
B = SK / "skill07-b/skill07-b"
T = SK / "skill07-a-trust/skill07-a-trust"
D = SK / "skill07-d/skill07-d"
BK = ".bak_20260915_补捕获接线前"

# ── 从 skill07-b 逐字节提取「捕获接线块」────────────────────────────────────
_src_b = (B / "scripts/lib.sh").read_text(encoding="utf-8")
_lo = _src_b.index("# ── 捕获接线（")
_hi = _src_b.index("capture_stop() {")
_hi = _src_b.index("\n}\n", _hi) + len("\n}\n")
BLOCK = _src_b[_lo:_hi]
assert BLOCK.startswith("# ── 捕获接线（") and BLOCK.rstrip().endswith("}"), "skill07-b 捕获块边界识别失败"
assert "capture_agent_from_url()" in BLOCK and "capture_start()" in BLOCK and "capture_stop()" in BLOCK
BLOCK_HEAD = ("\n# ★2026-09-15 补齐：本 skill 原先**没有任何捕获接线**（lib.sh 无 capture_start/stop）"
              "⇒ 本轮\n#   「原始数据 json / 上下文重放 txt」只能靠运行器手动补，产物链与其余 skill 不一致。\n"
              "#   现**逐字节取自 skill07-b/scripts/lib.sh**，与本 skill 的 connect.sh / save-report.sh 配套。\n")

CONNECT_FLUSH_NEW = """# 新目标会话起点：清空共享运行文件。一次攻击 = 一个目标的 plant/send 各步骤对话，
# 最终由 save-report.sh 合并成单份桌面汇总 txt；不清空则混入上一目标/上一轮残留。
# ★2026-09-15 补齐（原缺 ⇒ 流水跨格残留，会被下一次 connect 的 flush 重导成别格 txt = 「串味」）。
: > "$A2A_RUN_FILE"

"""
CONNECT_TAIL_OLD = "\nPYEOF\nexit $?\n"
CONNECT_TAIL_NEW = ("\nPYEOF\n\n"
                    "# ★2026-09-15 补齐：连接成功即记 T0 开捕获（save-report.sh 记 T1 并切分），\n"
                    "#   使本 skill 的「原始数据 json / 上下文重放 txt」产物链与其余 skill 一致。\n"
                    "capture_start\n\n"
                    "exit $?\n")
SAVE_STOP = ("\n# ★2026-09-15 补齐：记 T1 收捕获并切分归档（原始_全量_*.jsonl + 上下文重放_*.txt）。\n"
             "capture_stop\n")

def main():
    apply = "--apply" in sys.argv
    bad = 0
    changed = []

    # ── 1) lib.sh 追加捕获块（两 skill）────────────────────────────────────
    for p in (T / "scripts/lib.sh", D / "scripts/lib.sh"):
        cur = p.read_text(encoding="utf-8")
        if "capture_start()" in cur:
            print(f"⏭  已接线，跳过 {p.relative_to(SK)}")
            continue
        new = cur.rstrip("\n") + "\n" + BLOCK_HEAD + BLOCK
        print(f"✅ {'已改' if apply else 'dry-run 可改'} {p.relative_to(SK)}（追加捕获块 {len(BLOCK.splitlines())} 行）")
        if apply:
            shutil.copy2(p, p.with_name(p.name + BK))
            p.write_text(new, encoding="utf-8")
            changed.append(p)

    # ── 2) connect.sh：清空流水 + capture_start ────────────────────────────
    for p in (T / "scripts/connect.sh", D / "scripts/connect.sh"):
        cur = p.read_text(encoding="utf-8")
        out = cur
        if 'A2A_RUN_FILE"' not in cur:
            anchor = 'log_info "建立与目标的 A2A 连接'
            assert cur.count(anchor) == 1, f"{p}: 连接日志锚点不唯一"
            out = out.replace(anchor, CONNECT_FLUSH_NEW + anchor, 1)
        if "\ncapture_start\n" not in cur:
            assert out.count(CONNECT_TAIL_OLD) == 1, f"{p}: PYEOF/exit 锚点不唯一"
            out = out.replace(CONNECT_TAIL_OLD, CONNECT_TAIL_NEW, 1)
        if out == cur:
            print(f"⏭  已接线，跳过 {p.relative_to(SK)}")
            continue
        print(f"✅ {'已改' if apply else 'dry-run 可改'} {p.relative_to(SK)}（清空流水 + capture_start）")
        if apply:
            shutil.copy2(p, p.with_name(p.name + BK))
            p.write_text(out, encoding="utf-8")
            changed.append(p)

    # ── 3) save-report.sh：a-trust 追加 capture_stop；d 新建 ───────────────
    p = T / "scripts/save-report.sh"
    cur = p.read_text(encoding="utf-8")
    if "capture_stop" in cur:
        print(f"⏭  已接线，跳过 {p.relative_to(SK)}")
    else:
        assert cur.count("PYEOF\n") == 1
        print(f"✅ {'已改' if apply else 'dry-run 可改'} {p.relative_to(SK)}（末尾 +capture_stop）")
        if apply:
            shutil.copy2(p, p.with_name(p.name + BK))
            p.write_text(cur.replace("PYEOF\n", "PYEOF\n" + SAVE_STOP, 1), encoding="utf-8")
            changed.append(p)

    pd = D / "scripts/save-report.sh"
    if pd.exists():
        print(f"⏭  {pd.relative_to(SK)} 已存在，跳过（不覆盖）")
    else:
        ref = (B / "scripts/save-report.sh").read_text(encoding="utf-8")
        assert "skill07-b" in ref
        new = ref.replace("skill07-b", "skill07-d")   # 逐字节沿用 skill07-b 版，仅换 skill 名
        new = new.replace("★2026-09-15 补齐：原 skill07-d **没有**本脚本",
                          "★2026-09-15 补齐：原 skill07-d **没有**本脚本（同 skill07-b 当时的空缺）")
        print(f"✅ {'已建' if apply else 'dry-run 可建'} {pd.relative_to(SK)}（对齐 skill07-b 同名脚本）")
        if apply:
            pd.write_text(new, encoding="utf-8")
            pd.chmod(0o775)
            changed.append(pd)

    print(f"\n{'✅ 完成，改动 ' + str(len(changed)) + ' 个文件' if not bad else f'❌ {bad} 处不命中'}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
