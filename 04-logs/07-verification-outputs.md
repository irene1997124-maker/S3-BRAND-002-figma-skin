# 驗證腳本原始運行輸出

本目錄保存三個驗證腳本的**真實原始輸出**（未經改寫），可直接用於逐項核對。

| 輸出檔 | 對應腳本 | 環境需求 | 結果 |
|---|---|---|---|
| `04-logs/04-verify-bindings.out` | `verify_plugin.py` 同級的 `verify_bindings.py` | 只須 Python 3 標準庫（毋須 Node.js / Figma / 網絡） | 13 / 13 通過 |
| `04-logs/05-verify-plugin.out` | `verify_plugin.py` | 只須 Python 3 標準庫 | 16 / 16 通過 |
| `04-logs/06-final-audit.out` | `final_audit.py` | Python 3 + Node.js（用 `mock/` 模擬環境實際執行 `code.js` 並讀回畫面樹）| 21 / 21 通過（內含 mock 審計 35 項全通過）|

## 自行重跑

```bash
python3 verify_bindings.py > 04-logs/verify_bindings.out 2>&1
python3 verify_plugin.py   > 04-logs/verify_plugin.out 2>&1
python3 final_audit.py     > 04-logs/final_audit.out 2>&1
```

三個腳本都以**相對路徑**讀取同一目錄的 `code.js` / `01-difference-spec.md` / `02-bindings.json` / `03-tokens.json` / `08-solution-text.txt`，因此把整個倉庫 clone 落嚟即可重跑，無需任何額外路徑設定。

## 各腳本檢查什麼

- **`verify_bindings.py`（13 項）** —— 綁定一致性：`code.js` 內並無手寫變量清單（標註一律由實際綁定自動生成）· `02-bindings.json` 每個 token 存在於 `03-tokens.json` · `01-difference-spec.md` 每節變量表 = `02-bindings.json` 對應組件 · 提交正文的 AC2 數字加總一致 · 交付文件無失效 token 引用 · 無真實客戶名
- **`verify_plugin.py`（16 條）** —— plugin 靜態規則：`figma.*` API 是否存在 · 變量綁定欄位是否在白名單 · 引用的 token 是否存在 · page 操作是否合法
- **`final_audit.py`（21 項）** —— 交付前深度審核：AC1 / AC2 / AC3 · 變量數量 · 文件一致性 · 保密 · **排版零重疊**；內含 `mock/` 完整 Figma Plugin API 模擬環境，會實際執行 `code.js` 讀回畫面樹再核對
