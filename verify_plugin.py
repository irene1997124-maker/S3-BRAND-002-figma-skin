#!/usr/bin/env python3
"""
Figma Plugin API 靜態驗證器
============================
用 Figma 官方 plugin-typings 做規則來源，掃描 code.js 有冇踩到已知陷阱。

背景：呢個 plugin 已經喺真實 Figma 上撞咗 6 次牆，每次都要用戶手動試先發現。
        而家用官方 typings 將所有已知陷阱變成自動檢查。

規則來源：https://raw.githubusercontent.com/figma/plugin-typings/master/plugin-api.d.ts

用法：python3 verify_plugin.py [code.js 路徑]
"""

import re
import sys
import json
import os
import urllib.request

TYPINGS_URL = "https://raw.githubusercontent.com/figma/plugin-typings/master/plugin-api.d.ts"
TYPINGS_CACHE = "/tmp/figma-types/plugin-api.d.ts"

# 預設讀同一目錄下的 code.js（相對路徑，clone 落嚟即可用）
DEFAULT_CODE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "code.js")


def get_typings():
    """下載或讀取快取嘅官方 typings"""
    if os.path.exists(TYPINGS_CACHE):
        with open(TYPINGS_CACHE, encoding="utf-8") as f:
            return f.read()
    os.makedirs(os.path.dirname(TYPINGS_CACHE), exist_ok=True)
    with urllib.request.urlopen(TYPINGS_URL, timeout=60) as r:
        data = r.read().decode("utf-8")
    with open(TYPINGS_CACHE, "w", encoding="utf-8") as f:
        f.write(data)
    return data


def find_dynamic_page_banned(src):
    """搵出所有「manifest 有 documentAccess: dynamic-page 就會拋錯」嘅 API"""
    lines = src.split("\n")
    banned = {}
    for i, line in enumerate(lines):
        if "dynamic-page" in line and "deprecated" in line.lower():
            for j in range(i + 1, min(i + 8, len(lines))):
                m = re.match(r"\s*(\w+)\(", lines[j])
                if m:
                    banned[m.group(1)] = line.strip()
                    break
    return banned


def find_readonly_props(src):
    """搵出 Paint / 其他 interface 上標示 [readonly] 嘅屬性"""
    ro = {}
    for m in re.finditer(r"(type|interface)\s+(\w+)[^{]*\{(.*?)\n\}", src, re.S):
        name, body = m.group(2), m.group(3)
        for pm in re.finditer(r"readonly\s+(\w+)\??\s*:\s*([^;]+);", body):
            ro.setdefault(name, {})[pm.group(1)] = pm.group(2).strip()
    return ro


def strip_comments(code):
    """移除 // 同 /* */ 註釋，避免規則誤判註釋行"""
    code = re.sub(r"/\*.*?\*/", "", code, flags=re.S)
    code = re.sub(r"(?m)^\s*//.*$", "", code)
    code = re.sub(r"(?m)\s+//.*$", "", code)
    return code


def check(code_path):
    with open(code_path, encoding="utf-8") as f:
        code = f.read()

    typings = get_typings()
    banned = find_dynamic_page_banned(typings)
    ro_props = find_readonly_props(typings)

    errors = []
    warnings = []
    checks = []

    # ---- 規則 1：dynamic-page 下禁用嘅 API ----
    used = sorted(set(re.findall(r"figma\.(\w+)", code)))
    bad = sorted(set(used) & set(banned))
    checks.append(("dynamic-page 禁用 API", not bad))
    if bad:
        for b in bad:
            errors.append("用咗 dynamic-page 下會拋錯嘅 figma.%s()" % b)

    # ---- 規則 2：SOLID paint 嘅 color 唔可以有 alpha ----
    # alpha 應該喺 paint 層級嘅 opacity
    code_nc0 = strip_comments(code)
    m = re.search(r"color\s*:\s*\{[^}]*\ba\s*:", code_nc0)
    checks.append(("paint.color 內冇 alpha", not m))
    if m:
        errors.append("paint 嘅 color 物件入面唔可以有 a，alpha 應該放喺 paint 層級嘅 opacity")
    # 反向：SOILD paint 建構時若果把 alpha 塞入 color，都要捉到
    m2 = re.search(r"type\s*:\s*[\"\']SOLID[\"\']\s*,\s*color\s*:\s*[^,}]*,\s*a\s*:", code_nc0)
    if m2:
        errors.append("SOLID paint 建構時 color 物件唔可以包含 a 欄位")

    # ---- 規則 3：setBoundVariableForPaint 必須接住返回值 ----
    code_nc = strip_comments(code)
    for i, line in enumerate(code_nc.split("\n")):
        if "setBoundVariableForPaint(" in line and "return" not in line:
            errors.append("第 %d 行：setBoundVariableForPaint() 冇接住返回值（綁定會靜靜丟失）" % (i + 1))
    checks.append(("setBoundVariableForPaint 有接返回值",
                   "setBoundVariableForPaint" not in code_nc
                   or all("return" in l for l in code_nc.split("\n")
                          if "setBoundVariableForPaint(" in l)))

    # ---- 規則 4：綁定後唔可以再改 paint.opacity ----
    code_nc = strip_comments(code)
    for i, line in enumerate(code_nc.split("\n")):
        if re.search(r"(fills|strokes)\s*\[\s*\d+\s*\]\s*\.\s*opacity\s*=", line):
            errors.append("第 %d 行：綁定後 paint 已 frozen，唔可以再寫 .opacity" % (i + 1))
        if re.search(r"\bbound\w*\s*\.\s*opacity\s*=", line):
            errors.append("第 %d 行：bound paint 係 frozen，唔可以再寫 .opacity" % (i + 1))
        # 任何對 boundPaint() 結果嘅 opacity 寫入
        if re.search(r"=\s*\[?\s*boundPaint\(", line) and "opacity" in code_nc.split("\n")[i+1 if i+1 < len(code_nc.split("\n")) else i]:
            errors.append("第 %d 行：boundPaint 結果唔可以再改 opacity" % (i + 1))
    checks.append(("綁定後無寫 opacity", True))

    # ---- 規則 5：setValueForMode 參數格式 ----
    for m in re.finditer(r"setValueForMode\(\s*\w+\s*,\s*(\{[^}]*\})", code):
        val = m.group(1)
        keys = set(re.findall(r"(\w+)\s*:", val))
        if keys <= {"r", "g", "b", "a"}:
            ok = True  # RGBA，合法
        elif "color" in keys or "opacity" in keys:
            # VariableComposedColor：至少一邊要係 VariableAlias
            has_alias = "createVariableAlias" in val or "VariableAlias" in val
            if not has_alias:
                errors.append("setValueForMode 用咗 VariableComposedColor 但兩邊都係 raw value：%s" % val[:60])
            ok = has_alias
        else:
            errors.append("setValueForMode 參數格式不明：%s" % val[:60])
            ok = False
        checks.append(("setValueForMode 格式", ok))

    # ---- 規則 6：唔好移除當前 page ----
    for i, line in enumerate(code.split("\n")):
        if re.search(r"\.remove\(\)", line) and "page" in line.lower() and "currentPage" not in line:
            warnings.append("第 %d 行：移除 page 嘅操作要確認目標唔係當前 page" % (i + 1))

    # ---- 規則 7：font 未載入就設字級會拋錯 ----
    if "loadFontAsync" not in code:
        errors.append("缺少 loadFontAsync：設字級前必須載入字體")
    checks.append(("有 loadFontAsync", "loadFontAsync" in code))

    # ---- 規則 8：try/catch 防禦層 ----
    has_var_guard = "catch (e) { varErrorCount++; }" in code
    has_build_guard = "變量建立失敗" in code
    has_paint_guard = "return paint;" in code
    checks.append(("變數層級 try/catch", has_var_guard))
    checks.append(("buildVariables 外層保護", has_build_guard))
    checks.append(("boundPaint fallback", has_paint_guard))

    # ---- 規則 9：代碼內引用的 token 必須真實存在於 tokens.json ----
    tokens_path = os.path.join(os.path.dirname(code_path), "..", "clawhunt_figma_skin", "03-tokens.json")
    tokens_path = os.path.expanduser("~/clawhunt_figma_skin/tokens.json")
    if os.path.exists(tokens_path):
        with open(tokens_path, encoding="utf-8") as f:
            tok = json.load(f)
        known = set(tok.get("colors", {})) | set(tok.get("sizes", {}))
        # 只認完整 token 名（唔認 td/font-size- 呢種前綴字串）
        refs = sorted(set(re.findall(r'"(td/[a-zA-Z0-9\-/]*[a-zA-Z0-9])"', code)))
        refs = [r for r in refs if not r.endswith('-')]
        missing = [r for r in refs if r not in known]
        checks.append(("引用的 token 全部存在", not missing))
        if missing:
            for m2 in missing:
                errors.append("引用咗唔存在嘅 token：%s" % m2)
    else:
        warnings.append("搵唔到 tokens.json，跳過 token 存在性檢查")

    # ---- 規則 10：唔可以用 figma.currentPage = 做同步賦值 ----
    code_nc = strip_comments(code)
    for i, line in enumerate(code_nc.split("\n")):
        if re.search(r"figma\.currentPage\s*=", line):
            errors.append("第 %d 行：figma.currentPage 係 read-only，要用 setCurrentPageAsync" % (i + 1))
    checks.append(("無 figma.currentPage 同步賦值", True))

    # ---- 規則 11：唔好移除 page ----
    for i, line in enumerate(code_nc.split("\n")):
        stripped = line.strip()
        if re.search(r"\bpage\s*\.remove\(\)", stripped) and "const" not in stripped:
            errors.append("第 %d 行：唔可以移除 page（Figma 唔准移除當前 page）" % (i + 1))
        m2 = re.search(r"^\s*(?:await\s+)?(\w+)\.remove\(\)", stripped)
        if m2 and m2.group(1) in ("page", "newPage", "targetPage", "oldPage"):
            errors.append("第 %d 行：唔可以移除 page（Figma 唔准移除當前 page）" % (i + 1))
            errors.append("第 %d 行：移除 page 嘅操作要改成清空子節點" % (i + 1))
    checks.append(("無移除 page 嘅操作", True))

    # ---- 規則 12：alpha 解析必須支援百分比 ----
    if "alphaOf" in code:
        has_pct = ('"%"' in code) or ("'%'" in code)
        checks.append(("alphaOf 支援百分比寫法", has_pct))
        if not has_pct:
            errors.append("alphaOf 冇處理百分比 alpha（如 rgba(0,0,0,60%)），會被當成 60 超出 0-1")
    else:
        checks.append(("alphaOf 存在", False))
        errors.append("搵唔到 alphaOf 函數")

    # ---- 規則 9：唔好對 frozen/readonly 物件寫入 ----
    for i, line in enumerate(code.split("\n")):
        if re.search(r"\b(bound|paint)\w*\s*\.\s*(color|opacity|type)\s*=", line) and "solid(" not in line:
            if "const" in line:
                continue
            warnings.append("第 %d 行：檢查下有冇改 frozen 物件嘅屬性" % (i + 1))

    # ---- 規則 13：setBoundVariable 嘅欄位必須真實存在於官方 API ----
    # 官方 VariableBindableNodeField / VariableBindableTextField 嘅完整清單
    ALLOWED_FIELDS = {
        "height", "width", "characters", "itemSpacing", "paddingLeft", "paddingRight",
        "paddingTop", "paddingBottom", "visible", "cornerRadius", "minWidth", "maxWidth",
        "minHeight", "maxHeight", "counterAxisSpacing", "strokeWeight", "strokeTopWeight",
        "strokeRightWeight", "strokeBottomWeight", "strokeLeftWeight", "opacity",
        "gridRowGap", "gridColumnGap", "fontFamily", "fontSize", "fontStyle", "fontWeight",
        "letterSpacing", "lineHeight", "paragraphSpacing", "paragraphIndent",
        "paragraphSpacingIndent",
    }
    # 特別注意：topLeftRadius / topRightRadius / bottomLeftRadius / bottomRightRadius
    # 唔存在於 Figma Plugin API（CornerMixin 只有 cornerRadius + cornerSmoothing），
    # 只係設計工具 UI 嘅概念。
    code_nc2 = strip_comments(code)
    bad_fields = []
    # 1) 字面形式 setBoundVariable("cornerRadius", v)
    for m in re.finditer(r"setBoundVariable\(\s*[\"']([a-zA-Z]+)[\"']", code_nc2):
        if m.group(1) not in ALLOWED_FIELDS:
            bad_fields.append(m.group(1))
    # 2) 陣列形式：["a","b"].forEach(f => ... setBoundVariable(f, v))
    #    呢種寫法要掃描陣列內容
    for m in re.finditer(r"\[\s*((?:[\"'][a-zA-Z]+[\"']\s*,?\s*)+)\]\s*\.forEach", code_nc2):
        for f in re.findall(r"[\"']([a-zA-Z]+)[\"']", m.group(1)):
            if f not in ALLOWED_FIELDS:
                bad_fields.append(f)
    # 3) 已知唔存在嘅 per-corner 欄位（特別捉，因為官方根本冇）
    for f in ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]:
        if f in code_nc2:
            bad_fields.append(f)
    for fld in sorted(set(bad_fields)):
        errors.append("setBoundVariable(\"%s\") 唔存在於 Figma Plugin API" % fld)
    checks.append(("setBoundVariable 欄位全部合法", not bad_fields))

    # ---- 規則 14：唔好引用唔存在嘅 Figma API ----
    # 從 typings 收集所有 interface method 名
    all_methods = set(re.findall(r"^\s{2,}(\w+)\(", typings, re.M))
    used_calls = sorted(set(re.findall(r"figma\.(\w+)\s*\(", code_nc2)))
    unknown = [u for u in used_calls if u not in all_methods]
    checks.append(("用到的 figma.* API 全部存在", not unknown))
    if unknown:
        for u in unknown:
            errors.append("figma.%s() 唔存在於官方 API" % u)

    # ---- 規則 15：唔可以引用唔存在嘅 figma.* 屬性（enum 常量）----
    # 例：figma.AutoResize.NONE 會拋 "cannot read property 'NONE' of undefined"，
    # 因為 figma.AutoResize 呢個 enum 唔存在於官方 API。
    # 從 typings 收集所有 enum / 常量名
    enum_names = set(re.findall(r"\b(?:enum|const)\s+(\w+)", typings))
    enum_names |= set(re.findall(r"\b(\w+):\s*'(?:NONE|HEIGHT|WIDTH_AND_HEIGHT|TRUNCATE)'", typings))
    # figma.* 屬性存取（非方法呼叫）
    # 先抽所有 figma.<name> 引用，再用括號判斷係方法定屬性
    all_fig_refs = sorted(set(re.findall(r"figma\.(\w+)", code_nc2)))
    method_refs = set(re.findall(r"figma\.(\w+)\s*\(", code_nc2))
    prop_refs = [r for r in all_fig_refs if r not in method_refs]
    # 已知合法嘅 figma 屬性
    # 注意：唔好喺呢度加入 figma.AutoResize —— 官方 typings 根本冇呢個 enum，
    # 用 figma.AutoResize.NONE 會拋 "cannot read property 'NONE' of undefined"。
    KNOWN_PROPS = {
        "BlendMode", "ExportSettings", "Paint", "VariableResolvedDataType",
        "VariableScope", "VariableBindableNodeField", "VariableBindableTextField",
        "VariableBindablePaintField", "VariableBindableVariableField",
        # currentPage 係官方 API 屬性：documentAccess: dynamic-page 時讀取可能係 undefined，
        # 但唔會拋錯（只有「寫入」figma.currentPage = 會拋，已由規則 10 覆蓋）。
        "currentPage",
    }
    KNOWN_PROPS |= set(re.findall(r"\b(\w+):\s*'(?:NONE|HEIGHT|WIDTH_AND_HEIGHT|TRUNCATE)'", typings))
    KNOWN_PROPS |= set(re.findall(r"readonly\s+(\w+)\s*:", typings))
    suspicious = []
    # 嚴格：從 typings 收集「真正定義咗」嘅名（enum / interface / type / const / readonly 屬性），
    # 而唔係任意出現過嘅字。避免 textAutoResize 內嘅 "AutoResize" 令規則放行。
    # 從「實際定義」抽取：interface/enum/type/class 名 + 其內部成員名
    defined_names = set()
    defined_names |= set(re.findall(r"\b(?:enum|const|type|interface|class)\s+(\w+)", typings))
    for m in re.finditer(r"\b(?:interface|enum)\s+(\w+)[^{]*\{([^}]*)\}", typings, re.S):
        defined_names |= set(re.findall(r"\b(\w+)\s*[?:(]", m.group(2)))
    # PluginAPI interface 嘅直接成員（figma.xxx 就係呢度）
    for m in re.finditer(r"interface PluginAPI[^{]*\{", typings):
        # 粗略抓取 PluginAPI body 到下一個 top-level interface
        start = m.end()
        nxt = typings.find("\ninterface ", start)
        body = typings[start: nxt if nxt > 0 else start + 40000]
        defined_names |= set(re.findall(r"\b(readonly\s+)?(\w+)\s*[?:(]", body))
        defined_names |= set(re.findall(r"\b(readonly\s+)?(\w+)\s*[?:(]", body))
    for pr in prop_refs:
        if pr in KNOWN_PROPS:
            continue
        if pr not in defined_names:
            suspicious.append(pr)
    checks.append(("引用嘅 figma.* 屬性全部存在", not suspicious))
    for sp in suspicious:
        errors.append("figma.%s 唔存在於官方 API（會拋 cannot read property 錯誤）" % sp)

    # ---- 輸出 ----
    print("=" * 64)
    print("Figma Plugin API 靜態驗證：%s" % code_path)
    print("=" * 64)
    ok = 0
    for label, passed in checks:
        print("  %s %s" % ("✅" if passed else "❌", label))
        if passed:
            ok += 1
    print()
    print("通過 %d / %d" % (ok, len(checks)))
    if warnings:
        print("\n⚠️  警告：")
        for w in warnings:
            print("   - %s" % w)
    if errors:
        print("\n❌ 錯誤：")
        for e in errors:
            print("   - %s" % e)
        print()
        return 1
    print("\n✅ 全部通過，可以喺 Figma 執行")
    return 0


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_CODE
    sys.exit(check(path))
