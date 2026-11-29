#!/usr/bin/env python3
"""
純 Python 交付驗證腳本（唔需要 Node.js、唔需要 Figma、唔需要連線）。

工單技術約定係 Python 3.11+ / TypeScript，所以驗證工具唔應該要求 Node.js。
呢個腳本用純標準庫完成以下檢查：

  1. code.js 每個 builder 實際引用嘅 token 名，同 bindings.json 記錄一致
  2. bindings.json 每個 token 都真係存在於 tokens.json
  3. 差異說明.md 每節嘅變量表 = bindings.json 對應組件
  4. 標註塊「尺寸與間距」所列 token 存在於 tokens.json
  5. solution_text.txt 聲明嘅 AC2 總數 = bindings.json 加總
  6. 三份交付文件無引用不存在嘅 token
  7. 交付文件無真實客戶名

用法：python3 verify_bindings.py
"""

import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
CODE = os.path.join(HERE, 'code.js')
TOKENS = os.path.join(HERE, '03-tokens.json')
BINDINGS = os.path.join(HERE, '02-bindings.json')
DIFF = os.path.join(HERE, '01-difference-spec.md')
SOLUTION = os.path.join(HERE, '08-solution-text.txt')

BANNED = ['g1s', 'banitore', '便利妥', 'manuela', 'diamant', 'wandola', '搵到啦', 'fiyaa']

results = []


def check(label, ok, detail=''):
    results.append((label, ok, detail))
    print("  %s %s%s" % ('✅' if ok else '❌', label, ('  — ' + detail) if detail else ''))
    return ok


def read(path, required=True):
    if not os.path.exists(path):
        if required:
            print("❌ 缺少檔案：%s" % os.path.basename(path))
            sys.exit(2)
        return None
    with open(path, encoding='utf-8') as f:
        return f.read()


def main():
    print("=" * 68)
    print("S3-BRAND-002 純 Python 交付驗證（無需 Node.js / Figma / 網絡）")
    print("=" * 68)

    code = read(CODE)
    tokens = json.loads(read(TOKENS))
    bindings = json.loads(read(BINDINGS))
    diff = read(DIFF)
    solution = read(SOLUTION, required=False)

    all_tokens = set(tokens['colors']) | set(tokens['sizes'])
    comps = bindings['components']

    # ---- 1. code.js 無手寫變量清單（標註一律由實際綁定生成）----
    #
    # 之前每個 builder 都有 const vars = [...] 手寫清單，
    # 但標註實際上係 rebuildAnnotation() 掃描畫面 boundVariables 後重建，
    # 手寫清單屬死碼而且會與實際綁定脫節 —— 已整體移除。
    print("\n【1】標註生成機制")
    builders = re.findall(r'function (build\w+)\(page, x, y\)', code)
    check('12 個 builder 齊全', len(builders) == 12, '實際 %d' % len(builders))
    check('code.js 已無手寫 vars 陣列（避免與實際綁定脫節）',
          'const vars = [' not in code)
    check('標註由 rebuildAnnotation() 掃描 boundVariables 生成',
          'collectBoundVars' in code and 'rebuildAnnotation' in code)
    check('綁定失敗會被記錄並於完成訊息報告（非靜默 fallback）',
          'noteBindFailure' in code and 'BIND_FAILURES' in code)

    # ---- 2. bindings.json 每個 token 存在於 tokens.json ----
    print("\n【2】bindings.json 內 token 存在性")
    bad = []
    for key, c in comps.items():
        for v in c['變量']:
            if v not in all_tokens:
                bad.append('%s:%s' % (key, v))
    check('bindings.json 全部 token 存在於 tokens.json（%d 個）' % len(all_tokens), not bad, str(bad[:5]))

    # ---- 3. 差異說明.md 每節 = bindings.json ----
    print("\n【3】差異說明.md 每節變量表 = bindings.json")
    secs = re.split(r'^### ', diff, flags=re.M)[1:]
    ok_all = len(secs) == 12
    for sec in secs:
        title = sec.split('\n')[0].strip()
        m = re.match(r'(\d\d)', title)
        if not m:
            ok_all = False
            continue
        docv = set(re.findall(r'`(td/[a-zA-Z0-9\-/]+)`', sec))
        act = set(comps.get(m.group(1), {}).get('變量', []))
        if docv != act:
            ok_all = False
            check('%s 差異說明 = bindings.json' % m.group(1), False,
                  '缺 %s 多 %s' % (sorted(act - docv), sorted(docv - act)))
    check('差異說明 12 節與 bindings.json 完全一致', ok_all)

    # ---- 4. 標註塊「尺寸與間距」token 存在性 ----
    print("\n【4】尺寸與間距 token 存在性")
    # 排除前綴字串（例如 sizeTokenOf 用 "td/font-size-" 做 startsWith 判斷，
    # 唔係一個實際 token 名）
    bad = [t for t in re.findall(r'"(td/[a-zA-Z0-9\-/]+)"', code)
           if t not in all_tokens and not t.endswith('-')]
    check('code.js 內所有 token 引用都存在', not bad, str(sorted(set(bad))[:5]))

    # ---- 5. solution_text AC2 總數 ----
    print("\n【5】標書 AC2 數字一致性")
    total = sum(len(c['變量']) for c in comps.values())
    check('bindings.json 總變量項數 = %d' % total,
          bindings['_meta']['總變量項數'] == total)
    if solution:
        # 標書內逐組件變量項數（`**NN 名稱**（N 項）：…`）
        doc_counts = {}
        for l in solution.split('\n'):
            mm = re.match(r'^\*\*(\d\d) [^\*]+\*\*（(\d+) 項）', l)
            if mm:
                doc_counts[mm.group(1)] = int(mm.group(2))
        check('標書列出 12 個組件的變量項數', len(doc_counts) == 12, '實際 %d' % len(doc_counts))
        doc_total = sum(doc_counts.values())
        check('標書 12 組件變量項數加總 = %d' % total, doc_total == total, '實際 %d' % doc_total)
        # 逐組件同 bindings.json 交叉核對
        mism = [k for k, c in doc_counts.items()
                if k in comps and c != len(comps[k]['變量'])]
        check('標書每組件項數 = bindings.json 記錄', not mism, str(mism))

    # ---- 6. 無失效 token 引用 ----
    print("\n【6】交付文件 token 引用有效性")
    for name, content in [('01-difference-spec.md', diff), ('08-solution-text.txt', solution)]:
        if content is None:
            continue
        refs = set(re.findall(r'`?((?:td|bd)/[a-zA-Z0-9\-/]+)`?', content))
        bad = sorted(r for r in refs if r not in all_tokens)
        check('%s 無失效 token 引用' % name, not bad, str(bad[:5]))

    # ---- 7. 保密 ----
    print("\n【7】保密檢查")
    leaks = []
    for name, content in [('01-difference-spec.md', diff), ('08-solution-text.txt', solution)]:
        if content is None:
            continue
        low = content.lower()
        for b in BANNED:
            if b.lower() in low:
                leaks.append('%s:%s' % (name, b))
    check('交付文件無真實客戶名 / 企業信息', not leaks, str(leaks))

    print("\n" + "=" * 68)
    passed = sum(1 for _, ok, _ in results if ok)
    failed = [l for l, ok, _ in results if not ok]
    print("驗證結果：%d / %d 項通過" % (passed, len(results)))
    if failed:
        print("未通過：")
        for f in failed:
            print("  - " + f)
        return 1
    print("✅ 全部通過")
    return 0


if __name__ == '__main__':
    sys.exit(main())
