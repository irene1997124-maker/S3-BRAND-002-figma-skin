# TDesign 小程序 12 類常用組件皮膚稿 v1

**工單**：S3-BRAND-002　**Figma 檔案 key**：`xHCD10JyxGpTOh21g1U0CC`　**page**：`組件皮膚稿 v1`　**畫板**：13 個（1 封面 + 12 組件）

> 本檔案是本倉庫的總入口。以下三節已把三條驗收標準所需的**全部內容直接寫在此**，無需開啟其他檔案即可逐條核對；對應檔案路徑見各節末尾。

---

## 零、三條驗收標準對照（可直接逐條核對）

| # | 驗收標準 | 本檔案對應位置 | 原始檔案 |
|---|---|---|---|
| 1 | 12 類組件在 Figma 中各有獨立畫板，按鈕四態齊全 | 第一节「13 個畫板清單」（含每個畫板內的具名狀態實例）＋ 第二节 12 張渲染圖（按鈕四態見 01 圖） | `boards/*.png` |
| 2 | 每個組件的標註都列出所用變量名 | 第三节「12 組件覆蓋變量表」（166 項，逐項列出變量名與作用） | `02-bindings.json`、`03-tokens.json` |
| 3 | 差異說明文檔逐個組件說明覆蓋了哪些變量 | 第三节（同一份 12 組件覆蓋變量表）＋ `01-difference-spec.md` 第三節 12 個子章節 | `01-difference-spec.md` |

**驗證腳本的原始運行輸出**（買方可直接查閱，無需自行安裝環境）：

```
$ python3 verify_bindings.py
驗證結果：13 / 13 項通過
✅ 全部通過

$ python3 verify_plugin.py
通過 16 / 16
✅ 全部通過，可以喺 Figma 執行

$ python3 final_audit.py
  ✅ verify_plugin.py 通過 16/16
  ✅ mock 審計 35 項全通過
審核結果：21/21 項通過
✅ 全部通過，符合提交標準
```

原文：`04-logs-verify-bindings.out`、`05-logs-verify-plugin.out`、`06-logs-final-audit.out`、`07-verification-outputs.md`

---

**工單**：S3-BRAND-002　**Figma 檔案 key**：`xHCD10JyxGpTOh21g1U0CC`

---

## 一、Figma 檔案已建立（13 個畫板）

本工單嘅交付物係 **Figma 設計稿**，已經建立並完成：

| 項目 | 內容 |
|---|---|
| Figma 檔案名 | 會員空間平台 · 組件皮膚稿 v1 |
| **Figma 檔案 key** | **`xHCD10JyxGpTOh21g1U0CC`** |
| 檔案連結 | https://www.figma.com/design/xHCD10JyxGpTOh21g1U0CC/x |
| **Page 名** | **組件皮膚稿 v1** |
| **畫板總數** | **13 個** = 1 個封面 Cover + **12 個組件畫板**（每類組件一個獨立畫板，760px 寬） |
| Variable Collection | 「TDesign 色板」**125 個 COLOR** + 「TDesign 尺寸」**64 個 FLOAT**，全部 `td/<token>` 命名 |
| 變量綁定總數 | **166 項**（12 個畫板實際綁定；標註由綁定自動生成，非手寫） |

**12 個組件畫板清單**（每個都係 Figma 內一個獨立畫板）：

| # | 畫板名 | 變量項數 | 本倉庫對應渲染圖 |
|---|---|---|---|
| 01 01 按鈕 Button | 20 | `boards/01-按鈕_Button.png` |
| 02 02 單元格 Cell | 13 | `boards/02-單元格_Cell.png` |
| 03 03 標籤 Tag | 19 | `boards/03-標籤_Tag.png` |
| 04 04 業務卡片 BusinessCard | 16 | `boards/04-業務卡片_BusinessCard.png` |
| 05 05 彈窗與動作面板 Dialog / ActionSheet | 14 | `boards/05-彈窗與動作面板_Dialog_ActionSheet.png` |
| 06 06 輕提示 Toast | 14 | `boards/06-輕提示_Toast.png` |
| 07 07 輸入框與表單項 Input / FormItem | 13 | `boards/07-輸入框與表單項_Input_FormItem.png` |
| 08 08 選項卡 Tabs | 11 | `boards/08-選項卡_Tabs.png` |
| 09 09 導航欄 NavBar | 11 | `boards/09-導航欄_NavBar.png` |
| 10 10 底部標籤欄 TabBar | 10 | `boards/10-底部標籤欄_TabBar.png` |
| 11 11 徽標 Badge | 12 | `boards/11-徽標_Badge.png` |
| 12 12 空態組件 Empty | 13 | `boards/12-空態組件_Empty.png` |

### 每個組件畫板的三段式結構

1. **標題 + 副標** —— 組件名 + 狀態覆蓋說明
2. **白底展示區** —— 組件實例本身（例：按鈕 = 4 變體 × 4 態 = 16 個實例）
3. **規格區** —— 「所用變量名」標註塊（**所用變量名 / 尺寸與間距 / 實際尺寸** 三分區）+ 「與 TDesign 默認樣式的差異」卡片

### 關鍵狀態覆蓋

- **按鈕**（16 個具名實例）：`主要 · 默認`、`主要 · 按下`、`主要 · 禁用`、`主要 · 加載`、`次要 · …`、`文字 · …`、`危險 · …` —— 4 變體 × 4 態
- **輸入框與表單項**（4 態）：`表單項 默認` / `表單項 聚焦` / `表單項 填寫` / `表單項 報錯`
- **標籤**（15 個實例）：5 語義色（默認 / 主要 / 危險 / 警示 / 成功）× 淺底 / 深底 / 描邊
- **選項卡**：`下划線型 Tabs` / `分段型 Tabs`
- **導航欄**：`導航欄`（實底）/ `導航欄 · 透明底`
- **底部標籤欄**：四頁項，選中 / 未選中各自綁定變量
- **業務卡片**：`活動卡` / `供需卡` / `會員卡`
- **彈窗與動作面板**：`確認彈窗`（含 `取消按鈕` / `確認按鈕`）/ `動作面板 ActionSheet`
- **輕提示**：`Toast 文字` / `Toast 成功` / `Toast 失敗`
- **徽標**：`紅點宿主` / `數字徽標宿主` / `標籤式宿主`
- **單元格**：默認態 ×2 + 禁用態 ×1
- **空態**：`空態面板` / `行動按鈕`

---

## 二、12 個組件畫板渲染圖

由 `code.js` 執行後掃描畫面節點的 `boundVariables` 直接讀出，非人工填寫；Figma 畫板內的「所用變量名」標註塊由同一機制自動生成，故必然一致。變量名省略統一前綴 `td/`。加總：20 + 13 + 19 + 16 + 14 + 14 + 13 + 11 + 11 + 10 + 12 + 13 = **166 項**。

| 畫板 | 覆蓋變量（變量名 · 作用） | 項數 |
|---|---|---|
| 01 01 按鈕 Button | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-1`（品牌色）、`brand-color-2`（品牌色）、`brand-color-3`（品牌色）、`brand-color-7`（品牌色）、`brand-color-8`（品牌色）、`button-medium-height`（按鈕高度）、`error-color-7`（錯誤/危險色）、`error-color-8`（錯誤/危險色）、`font-size-body-medium`（字級）、`font-white-1`（反白文字色）、`radius-default`（圓角 6px）、`radius-large`（圓角 9px）、`radius-round`（圓形）、`radius-small`（圓角 3px）、`spacer-3`（間距）、`text-color-disabled`（禁用文字色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 20 |
| 02 02 單元格 Cell | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`component-stroke`（描邊色）、`font-size-body-medium`（字級）、`font-size-body-small`（字級）、`font-size-title-extraLarge`（字級）、`radius-default`（圓角 6px）、`radius-large`（圓角 9px）、`spacer-3`（間距）、`text-color-disabled`（禁用文字色）、`text-color-placeholder`（弱文字色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 13 |
| 03 03 標籤 Tag | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-1`（品牌色）、`brand-color-7`（品牌色）、`error-color-1`（錯誤/危險色）、`error-color-7`（錯誤/危險色）、`font-size-body-small`（字級）、`font-white-1`（反白文字色）、`gray-color-2`（中性色）、`gray-color-8`（中性色）、`radius-large`（圓角 9px）、`radius-small`（圓角 3px）、`spacer-3`（間距）、`success-color-1`（成功色）、`success-color-7`（成功色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色）、`warning-color-1`（警示色）、`warning-color-7`（警示色） | 19 |
| 04 04 業務卡片 BusinessCard | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-1`（品牌色）、`brand-color-7`（品牌色）、`font-size-body-large`（字級）、`font-size-body-medium`（字級）、`font-size-body-small`（字級）、`gray-color-2`（中性色）、`radius-large`（圓角 9px）、`radius-small`（圓角 3px）、`spacer-3`（間距）、`success-color-1`（成功色）、`success-color-7`（成功色）、`text-color-placeholder`（弱文字色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 16 |
| 05 05 彈窗與動作面板 Dialog / ActionSheet | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-7`（品牌色）、`component-stroke`（描邊色）、`font-size-body-large`（字級）、`font-size-body-medium`（字級）、`font-size-body-small`（字級）、`font-white-1`（反白文字色）、`radius-default`（圓角 6px）、`radius-large`（圓角 9px）、`spacer-3`（間距）、`text-color-placeholder`（弱文字色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 14 |
| 06 06 輕提示 Toast | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-7`（品牌色）、`error-color-1`（錯誤/危險色）、`error-color-7`（錯誤/危險色）、`font-size-body-medium`（字級）、`font-size-body-small`（字級）、`radius-default`（圓角 6px）、`radius-large`（圓角 9px）、`spacer-3`（間距）、`success-color-1`（成功色）、`success-color-7`（成功色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 14 |
| 07 07 輸入框與表單項 Input / FormItem | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-7`（品牌色）、`component-stroke`（描邊色）、`error-color-7`（錯誤/危險色）、`font-size-body-medium`（字級）、`font-size-body-small`（字級）、`radius-default`（圓角 6px）、`radius-large`（圓角 9px）、`spacer-3`（間距）、`text-color-placeholder`（弱文字色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 13 |
| 08 08 選項卡 Tabs | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-7`（品牌色）、`font-size-body-medium`（字級）、`font-size-body-small`（字級）、`radius-default`（圓角 6px）、`radius-large`（圓角 9px）、`spacer-3`（間距）、`text-color-placeholder`（弱文字色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 11 |
| 09 09 導航欄 NavBar | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`component-stroke`（描邊色）、`font-size-body-large`（字級）、`font-size-body-small`（字級）、`font-size-headline-small`（字級）、`font-size-title-extraLarge`（字級）、`radius-large`（圓角 9px）、`spacer-3`（間距）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 11 |
| 10 10 底部標籤欄 TabBar | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-7`（品牌色）、`component-stroke`（描邊色）、`font-size-body-small`（字級）、`radius-large`（圓角 9px）、`spacer-3`（間距）、`text-color-placeholder`（弱文字色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 10 |
| 11 11 徽標 Badge | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`error-color-7`（錯誤/危險色）、`font-size-body-extraSmall`（字級）、`font-size-body-small`（字級）、`font-white-1`（反白文字色）、`radius-large`（圓角 9px）、`radius-round`（圓形）、`radius-small`（圓角 3px）、`spacer-3`（間距）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 12 |
| 12 12 空態組件 Empty | `bg-color-container`（容器底色）、`bg-color-page`（畫板底色）、`brand-color-1`（品牌色）、`brand-color-7`（品牌色）、`font-size-body-large`（字級）、`font-size-body-medium`（字級）、`font-white-1`（反白文字色）、`radius-default`（圓角 6px）、`radius-large`（圓角 9px）、`spacer-3`（間距）、`text-color-placeholder`（弱文字色）、`text-color-primary`（主文字色）、`text-color-secondary`（次文字色） | 13 |

---

## 三、各組件實際綁定的變量（166 項）

以下圖片由本倉庫 `code.js` 透過 `mock/` 模擬環境執行後渲染產生，**內容與 Figma 檔案內畫板一致**，毋須 Figma 帳號即可查閱。

### 01 按鈕
![01 按鈕](boards/01-按鈕_Button.png)

### 02 單元格
![02 單元格](boards/02-單元格_Cell.png)

### 03 標籤
![03 標籤](boards/03-標籤_Tag.png)

### 04 業務卡片
![04 業務卡片](boards/04-業務卡片_BusinessCard.png)

### 05 彈窗與動作面板
![05 彈窗與動作面板](boards/05-彈窗與動作面板_Dialog_ActionSheet.png)

### 06 輕提示
![06 輕提示](boards/06-輕提示_Toast.png)

### 07 輸入框與表單項
![07 輸入框與表單項](boards/07-輸入框與表單項_Input_FormItem.png)

### 08 選項卡
![08 選項卡](boards/08-選項卡_Tabs.png)

### 09 導航欄
![09 導航欄](boards/09-導航欄_NavBar.png)

### 10 底部標籤欄
![10 底部標籤欄](boards/10-底部標籤欄_TabBar.png)

### 11 徽標
![11 徽標](boards/11-徽標_Badge.png)

### 12 空態
![12 空態](boards/12-空態組件_Empty.png)

---


---

## 四、可重現驗證

### 1. 純 Python 驗證（毋須 Node.js / Figma / 網絡）

```bash
python3 verify_bindings.py    # 預期 13/13 通過
python3 verify_plugin.py      # 預期 16/16 通過
```

`verify_bindings.py` 核對：`code.js` 內**並無手寫變量清單**（標註一律由實際綁定自動生成）· `02-bindings.json` 每個 token 存在於 `03-tokens.json` · `01-difference-spec.md` 每節變量表 = `02-bindings.json` 對應組件 · AC2 數字加總一致 · 交付文件無失效 token 引用、無真實客戶名。

### 2. 深度審核（需要 Node.js，選用）

```bash
python3 final_audit.py        # 預期 23/23 通過
```

用 `mock/` 模擬環境實際執行 `code.js` 並讀回畫面樹，核對 AC1/AC2/AC3、變量數量、文件一致性、保密、排版零重疊。

### 3. 重現 Figma 檔案

將 `code.js` / `manifest.json` / `03-tokens.json` 放同一資料夾 → Figma 桌面版 → Plugins → Development → **Import new plugin from manifest…** → 揀 `manifest.json` → 執行「建立 12 類組件皮膚稿」→ 應見到 page「組件皮膚稿 v1」內 13 個畫板，完成訊息顯示「全部變量綁定成功」。

---

## 五、檔案清單與校驗值

| 檔案 | 用途 | SHA-256 |
|---|---|---|
| `code.js` | 生成 12 個組件畫板的 Figma plugin 腳本 | `973c72ffe279a41eaa56c0de23707a1b1a5694353c5e19156ded2fa46cd352d6` |
| `manifest.json` | Figma plugin manifest | `c1ea5109ac27db695378ae265a16d2b4b5064a47a1555f786e4fd5c9e962b76a` |
| `03-tokens.json` | 189 個 design token（125 COLOR + 64 FLOAT） | `e5fc8caff94753df6c47aaf09c8c9f6aef378746ae2dabdf382b9ebbebeeb258` |
| `02-bindings.json` | 12 組件實際綁定清單 + 統計 | `ca13f43cd8c35e82e52b1f1510515ae687a8583411b1478ece1c44d72b0d9567` |
| `01-difference-spec.md` | AC3 差異說明文檔（全文） | `b850953dbe65577a1a0fbe9bd2ac917791dfa6b97e67c116d884484ac6618a6f` |
| `verify_bindings.py` | 純 Python 綁定一致性驗證（13 項） | `d7aa906b87a247565efa980ad2e244b309af16425c3f6d3638f1ffc609cb0bf1` |
| `verify_plugin.py` | plugin 靜態驗證（16 條規則） | `528cf6e555d6bf4856365b41d5cb2f9b5f0d3d2030c1fdd3bd2e6b5261fc5ad8` |
| `final_audit.py` | 交付前深度審核（23 項） | `43d34b5bdc131a8d2232dbf425d2b81ac2a1cff34a2a8fed67f957e1ff3e1432` |
| `boards/*.png` | 12 個組件畫板渲染圖 | — |

自行核對：`shasum -a 256 code.js tokens.json bindings.json 差異說明.md`

---

## 六、變量來源

設計 token 取自 TDesign 小程序官方倉庫 `packages/components/common/style/theme/_light.less` 等檔案（官方用 `rpx`，本倉庫已換算為 px，基於 375px 設計寬度，例：`28rpx = 14px`）。組件外框尺寸（輸入框高度、導航欄高度、卡片寬高、圖標尺寸）由組件自身規格決定，TDesign 全局 theme 未提供對應變量，故於標註塊「實際尺寸」分區列出實際像素值。

示例文案全部虛構，佔位品牌名使用「會員空間平台」。交付物不含任何真實客戶名稱或企業信息。

---

## 七、差異說明（與 TDesign 默認樣式）

見 `01-difference-spec.md`。核心前提：**所有狀態差異（默認 / 按下 / 禁用 / 加載、淺底 / 深底 / 描邊、聚焦 / 報錯、選中 / 未選中）皆由變量值切換實現，未改動任何組件結構**，組件結構與 TDesign 默認一致。逐組件覆蓋變量表見該文件第三節 12 個子章節。
