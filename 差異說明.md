# TDesign 小程序 12 類常用組件皮膚稿 v1 — 差異說明文檔

**客戶**：會員空間平台（Stage iii 業務框架與小程序 · 模塊：小程序視覺主題）
**對應工單**：S3-BRAND-002
**交付物**：Figma 組件頁連結（含全部狀態）、組件標註、本差異說明文檔
**日期**：2026-11-27

---

## 一、交付範圍

本單在 Figma 中基於設計變量，為 12 類常用組件出皮膚稿。每類組件在 Figma 內各有獨立畫板（FRAME），並附「所用變量名」與「與 TDesign 默認樣式的差異」兩組標註。

| # | 畫板名稱 | 組件類型 | 覆蓋狀態 |
|---|---|---|---|
| 01 | 按鈕 Button | 主要 / 次要 / 文字 / 危險 | 默認 · 按下 · 禁用 · 加載（四態齊全） |
| 02 | 單元格 Cell | 列表單元格 | 默認 · 禁用 |
| 03 | 標籤 Tag | 狀態標籤 | 淺底 · 深底 · 描邊 |
| 04 | 業務卡片 BusinessCard | 活動卡 · 供需卡 · 會員卡 | 三種卡片類型 |
| 05 | 彈窗與動作面板 Dialog / ActionSheet | 確認彈窗 · 動作面板 | 默認 |
| 06 | 輕提示 Toast | 輕提示 | 文字 · 成功 · 失敗 |
| 07 | 輸入框與表單項 Input / FormItem | 表單項 | 默認 · 聚焦 · 填寫 · 報錯 |
| 08 | 選項卡 Tabs | 選項卡 | 下划線型 · 分段型 |
| 09 | 導航欄 NavBar | 導航欄 | 實底 · 透明底 |
| 10 | 底部標籤欄 TabBar | 底部導航 | 選中 · 未選中 |
| 11 | 徽標 Badge | 徽標 | 紅點 · 數字 · 標籤 |
| 12 | 空態組件 Empty | 空態 | 默認 |

## 二、變量來源

全部顏色與尺寸變量取自 TDesign 小程序官方 design token，來源倉庫 `Tencent/tdesign-miniprogram`，路徑 `packages/components/common/style/theme/`，檔案 `_light.less`、`_radius.less`、`_font.less`、`_spacer.less`。`var()` 引用已於抽取時解析為終值。

Figma 內建立兩個變量集（Variable Collection）：

- **TDesign 色板** — 125 個 COLOR 變量，命名 `td/<token 名>`，例如 `td/brand-color-7`
- **TDesign 尺寸** — 60 個 FLOAT 變量，命名 `td/<token 名>`，例如 `td/radius-default`

本單只覆蓋變量能覆蓋的部分，未改動任何組件結構。

## 三、逐組件差異說明

### 01 按鈕 Button

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 容器底色（白底） |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-1` | 次要按鈕淺底、按下態底色 |
| `td/brand-color-2` | 次要按鈕淺底、按下態底色 |
| `td/brand-color-3` | 主要按鈕的默認 / 按下 / 禁用底色 |
| `td/brand-color-7` | 次要與文字按鈕文字色 |
| `td/brand-color-8` | 主要按鈕的默認 / 按下 / 禁用底色 |
| `td/button-medium-height` | 按鈕高度 40px |
| `td/error-color-7` | 危險按鈕的默認 / 按下 / 禁用底色 |
| `td/error-color-8` | 危險按鈕的默認 / 按下 / 禁用底色 |
| `td/font-size-body-medium` | 字級 14px / 行高 22px |
| `td/font-white-1` | 深底按鈕文字色 |
| `td/radius-default` | 圓角 6px |
| `td/radius-large` | 圓角 9px |
| `td/radius-round` | 圓形（半徑 999px） |
| `td/radius-small` | 圓角 3px |
| `td/spacer-3` | 間距 |
| `td/text-color-disabled` | 禁用態文字色 |
| `td/text-color-primary` | 主文字色（標題 / 主要內容） |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |

差異：按下態只切換到 `brand-color-8` / `error-color-8`，未新增任何樣式規則。加載態以 14px 圓形指示器覆蓋文字位置，圓角取 `td/radius-round`。文字按鈕不設背景填充，只用 `brand-color-7` 文字色。組件結構與 TDesign 默認一致。

### 02 單元格 Cell

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 單元格底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/component-stroke` | 分隔線色 |
| `td/font-size-body-medium` | 標題 14px / 副標 12px |
| `td/font-size-body-small` | 標題 14px / 副標 12px |
| `td/font-size-title-extraLarge` | 字級 |
| `td/radius-default` | 圓角 |
| `td/radius-large` | 圓角 9px |
| `td/spacer-3` | 間距 |
| `td/text-color-disabled` | 禁用態文字色 |
| `td/text-color-placeholder` | 副標與箭頭色 |
| `td/text-color-primary` | 標題文字色 |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |

差異：禁用態僅切換文字色變量，未改結構。箭頭以純文字符號呈現，不引入圖標資源。

### 03 標籤 Tag

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 容器底色（白底） |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-1` | 主要標籤底 / 字 |
| `td/brand-color-7` | 主要標籤底 / 字 |
| `td/error-color-1` | 危險標籤底 / 字 |
| `td/error-color-7` | 危險標籤底 / 字 |
| `td/font-size-body-small` | 字級 |
| `td/font-white-1` | 反白文字色（深底按鈕） |
| `td/gray-color-2` | 默認標籤底 / 字 |
| `td/gray-color-8` | 默認標籤底 / 字 |
| `td/radius-large` | 圓角 9px |
| `td/radius-small` | 圓角 3px |
| `td/spacer-3` | 間距 |
| `td/success-color-1` | 成功標籤底 / 字 |
| `td/success-color-7` | 成功標籤底 / 字 |
| `td/text-color-primary` | 主文字色（標題 / 主要內容） |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |
| `td/warning-color-1` | 警示標籤底 / 字 |
| `td/warning-color-7` | 警示標籤底 / 字 |

差異：淺底、深底、描邊三態由同一組變量組合得出，未新增標籤形狀，僅切換變量值。

### 04 業務卡片 BusinessCard

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 卡片底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-1` | 封面底色 / 會員卡標籤底 |
| `td/brand-color-7` | 會員卡標籤字、行動點文字色 |
| `td/font-size-body-large` | 字級 |
| `td/font-size-body-medium` | 標題 16px / 副文 12px / 狀態標籤 12px |
| `td/font-size-body-small` | 標題 16px / 副文 12px / 狀態標籤 12px |
| `td/gray-color-2` | 供需卡封面底色 |
| `td/radius-large` | 卡片圓角 9px |
| `td/radius-small` | 圓角 3px |
| `td/spacer-3` | 間距 |
| `td/success-color-1` | 活動卡狀態標籤底 / 字 |
| `td/success-color-7` | 活動卡狀態標籤底 / 字 |
| `td/text-color-placeholder` | 標題 / 副文 / 封面佔位文字 |
| `td/text-color-primary` | 標題 / 副文 / 封面佔位文字 |
| `td/text-color-secondary` | 標題 / 副文 / 封面佔位文字 |

差異：活動卡、供需卡、會員卡三種卡片共用同一結構，僅更換封面底色、標籤底色與標籤文字等變量值，沒有分支結構。封面為純色佔位，待 S2-BRAND 品牌素材接入後可替換。

### 05 彈窗與動作面板 Dialog / ActionSheet

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 彈窗 / 面板底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-7` | 確認按鈕底色 / 取消關注動作色 |
| `td/component-stroke` | 分隔線 / 取消按鈕邊框 |
| `td/font-size-body-large` | 字級 |
| `td/font-size-body-medium` | 標題 16px / 內容 14px |
| `td/font-size-body-small` | 字級 |
| `td/font-white-1` | 反白文字色（深底按鈕） |
| `td/radius-default` | 圓角 6px |
| `td/radius-large` | 彈窗圓角 9px |
| `td/spacer-3` | 間距 |
| `td/text-color-placeholder` | 弱文字色（佔位 / 輔助說明） |
| `td/text-color-primary` | 標題與動作文字 |
| `td/text-color-secondary` | 內容文字 |

差異：彈窗與動作面板共用同一組變量，沒有各自一套色板。取消與確認按鈕沿用按鈕組件的變量集合。

### 06 輕提示 Toast

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 文字提示底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-7` | 圖示色 |
| `td/error-color-1` | 成功 / 失敗提示底色 |
| `td/error-color-7` | 圖示色 |
| `td/font-size-body-medium` | 字級與內距 |
| `td/font-size-body-small` | 字級 |
| `td/radius-default` | 圓角 |
| `td/radius-large` | 圓角 9px |
| `td/spacer-3` | 間距 |
| `td/success-color-1` | 成功 / 失敗提示底色 |
| `td/success-color-7` | 圖示色 |
| `td/text-color-primary` | 提示文字 |
| `td/text-color-secondary` | 提示文字 |

差異：三種提示共用同一結構，僅切換底色與圖示色變量。圖示為 8px 圓形佔位。

### 07 輸入框與表單項 Input / FormItem

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 輸入框底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-7` | 聚焦態邊框色 |
| `td/component-stroke` | 默認態邊框色 |
| `td/error-color-7` | 報錯態邊框色 / 幫助文字色 |
| `td/font-size-body-medium` | 輸入文字 14px / 幫助文字 12px |
| `td/font-size-body-small` | 輸入文字 14px / 幫助文字 12px |
| `td/radius-default` | 圓角 |
| `td/radius-large` | 圓角 9px |
| `td/spacer-3` | 間距 |
| `td/text-color-placeholder` | 已填 / 佔位 / 禁用文字色 |
| `td/text-color-primary` | 已填 / 佔位 / 禁用文字色 |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |

差異：聚焦態僅更換邊框色變量，未改輸入框結構。必填標記沿用文字符號。

### 08 選項卡 Tabs

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 分段型容器底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-7` | 選中文字色 / 下划線指示器色 |
| `td/font-size-body-medium` | 頁簽字級 |
| `td/font-size-body-small` | 字級 |
| `td/radius-default` | 圓角 6px |
| `td/radius-large` | 圓角 9px |
| `td/spacer-3` | 間距 |
| `td/text-color-placeholder` | 下划線型未選中文字色 |
| `td/text-color-primary` | 分段型未選中文字色 |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |

差異：下划線型與分段型共用同一組變量。下划線指示器固定 40×2，屬尺寸常數而非變量覆蓋範圍。

### 09 導航欄 NavBar

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 導航欄底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/component-stroke` | 底部分隔線 |
| `td/font-size-body-large` | 標題 16px / 操作區 16px |
| `td/font-size-body-small` | 字級 |
| `td/font-size-headline-small` | 字級 |
| `td/font-size-title-extraLarge` | 字級 |
| `td/radius-large` | 圓角 9px |
| `td/spacer-3` | 間距 |
| `td/text-color-primary` | 返回 / 標題 / 右側操作文字色 |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |

差異：透明底變體即無背景填充，結構與實底變體完全一致。

### 10 底部標籤欄 TabBar

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 底欄背景 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-7` | 選中項圖示與文字色 |
| `td/component-stroke` | 頂部分隔線 |
| `td/font-size-body-small` | 文字 12px / 圖示 16px |
| `td/radius-large` | 圓角 9px |
| `td/spacer-3` | 間距 |
| `td/text-color-placeholder` | 未選中項圖示與文字色 |
| `td/text-color-primary` | 文字基色 |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |

差異：選中與未選中僅切換變量值，結構完全一致。

### 11 徽標 Badge

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 宿主文字與底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/error-color-7` | 紅點 / 數字 / 標籤底色 |
| `td/font-size-body-extraSmall` | 字級 |
| `td/font-size-body-small` | 徽標字級 |
| `td/font-white-1` | 徽標文字色 |
| `td/radius-large` | 圓角 9px |
| `td/radius-round` | 紅點與數字徽標圓角 / 標籤圓角 |
| `td/radius-small` | 紅點與數字徽標圓角 / 標籤圓角 |
| `td/spacer-3` | 間距 |
| `td/text-color-primary` | 宿主文字與底色 |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |

差異：三種形態共用同一結構模式，僅尺寸不同。紅點 8×8、數字徽標 20×16、標籤 40×16。

### 12 空態組件 Empty

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 空態面板底色 |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-1` | 插畫佔位底色 |
| `td/brand-color-7` | 行動按鈕底色 |
| `td/font-size-body-large` | 字級 |
| `td/font-size-body-medium` | 標題 16px / 描述 14px |
| `td/font-white-1` | 反白文字色（深底按鈕） |
| `td/radius-default` | 圓角 6px |
| `td/radius-large` | 面板與插畫圓角 |
| `td/spacer-3` | 間距 |
| `td/text-color-placeholder` | 描述與插畫佔位文字 |
| `td/text-color-primary` | 空態標題 |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |

差異：插畫為純色佔位，待 S2-BRAND 品牌素材接入。示例文案全部虛構，占位品牌名用「會員空間平台」。

## 四、依賴與說明

- **S2-BRAND（品牌：標志與規範）** — 本單可用接口樁或 mock 先行。品牌標志與插畫以純色佔位呈現，介面已預留替換位。
- **組件結構** — 未改動任何 TDesign 組件結構，所有狀態差異皆由變量值切換實現。
- **示例文案** — 全部虛構，無任何真實客戶名稱或企業信息。
- **未使用真實數據** — 卡片標題、日期、數量均為演示佔位。

## 五、驗收對照

| 覆蓋變量 | 作用 |
|---|---|
| `td/bg-color-container` | 容器底色（白底） |
| `td/bg-color-page` | 畫板底色（灰底） |
| `td/brand-color-1` | 品牌色（狀態切換） |
| `td/brand-color-7` | 品牌色（狀態切換） |
| `td/font-size-body-large` | 字級 |
| `td/font-size-body-medium` | 字級 |
| `td/font-white-1` | 反白文字色（深底按鈕） |
| `td/radius-default` | 圓角 6px |
| `td/radius-large` | 圓角 9px |
| `td/spacer-3` | 間距 |
| `td/text-color-placeholder` | 弱文字色（佔位 / 輔助說明） |
| `td/text-color-primary` | 主文字色（標題 / 主要內容） |
| `td/text-color-secondary` | 次文字色（副標 / 說明） |
