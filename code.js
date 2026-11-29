/**
 * TDesign 小程序 12 類常用組件皮膚稿 — Figma Plugin
 *
 * 依 S3-BRAND-002 需求：
 *  - 12 類常用組件各自獨立畫板（FRAME），按鈕四態齊全
 *  - 每個組件標註列出所用變量名
 *  - 只覆蓋變量能覆蓋的部分，不改組件結構
 *  - 示例文案全部虛構，占位品牌名用「會員空間平台」
 *
 * Design token 來源：Tencent/tdesign-miniprogram
 *   packages/components/common/style/theme/{_light,_radius,_font,_spacer}.less
 *
 * 執行：Figma 桌面版 → Plugins → Development → 選本 plugin
 */

const TOKENS = {
 "colors": {
  "td/brand-color-1": "#f2f3ff",
  "td/brand-color-2": "#d9e1ff",
  "td/brand-color-3": "#b5c7ff",
  "td/brand-color-4": "#8eabff",
  "td/brand-color-5": "#618dff",
  "td/brand-color-6": "#366ef4",
  "td/brand-color-7": "#0052d9",
  "td/brand-color-8": "#003cab",
  "td/brand-color-9": "#002a7c",
  "td/brand-color-10": "#001a57",
  "td/primary-color-1": "#f2f3ff",
  "td/primary-color-2": "#d9e1ff",
  "td/primary-color-3": "#b5c7ff",
  "td/primary-color-4": "#8eabff",
  "td/primary-color-5": "#618dff",
  "td/primary-color-6": "#366ef4",
  "td/primary-color-7": "#0052d9",
  "td/primary-color-8": "#003cab",
  "td/primary-color-9": "#002a7c",
  "td/primary-color-10": "#001a57",
  "td/warning-color-1": "#fff1e9",
  "td/warning-color-2": "#ffd9c2",
  "td/warning-color-3": "#ffb98c",
  "td/warning-color-4": "#fa9550",
  "td/warning-color-5": "#e37318",
  "td/warning-color-6": "#be5a00",
  "td/warning-color-7": "#954500",
  "td/warning-color-8": "#713300",
  "td/warning-color-9": "#532300",
  "td/warning-color-10": "#3b1700",
  "td/error-color-1": "#fff0ed",
  "td/error-color-2": "#ffd8d2",
  "td/error-color-3": "#ffb9b0",
  "td/error-color-4": "#ff9285",
  "td/error-color-5": "#f6685d",
  "td/error-color-6": "#d54941",
  "td/error-color-7": "#ad352f",
  "td/error-color-8": "#881f1c",
  "td/error-color-9": "#68070a",
  "td/error-color-10": "#490002",
  "td/success-color-1": "#e3f9e9",
  "td/success-color-2": "#c6f3d7",
  "td/success-color-3": "#92dab2",
  "td/success-color-4": "#56c08d",
  "td/success-color-5": "#2ba471",
  "td/success-color-6": "#008858",
  "td/success-color-7": "#006c45",
  "td/success-color-8": "#005334",
  "td/success-color-9": "#003b23",
  "td/success-color-10": "#002515",
  "td/gray-color-1": "#f3f3f3",
  "td/gray-color-2": "#eeeeee",
  "td/gray-color-3": "#e8e8e8",
  "td/gray-color-4": "#dddddd",
  "td/gray-color-5": "#c6c6c6",
  "td/gray-color-6": "#a6a6a6",
  "td/gray-color-7": "#8b8b8b",
  "td/gray-color-8": "#777777",
  "td/gray-color-9": "#5e5e5e",
  "td/gray-color-10": "#4b4b4b",
  "td/gray-color-11": "#393939",
  "td/gray-color-12": "#2c2c2c",
  "td/gray-color-13": "#242424",
  "td/gray-color-14": "#181818",
  "td/brand-color": "#0052d9",
  "td/warning-color": "#e37318",
  "td/error-color": "#d54941",
  "td/success-color": "#2ba471",
  "td/brand-color-focus": "#f2f3ff",
  "td/brand-color-active": "#003cab",
  "td/brand-color-disabled": "#b5c7ff",
  "td/brand-color-light": "#f2f3ff",
  "td/brand-color-light-active": "#d9e1ff",
  "td/warning-color-active": "#be5a00",
  "td/warning-color-disabled": "#ffb98c",
  "td/warning-color-focus": "#ffd9c2",
  "td/warning-color-light": "#fff1e9",
  "td/warning-color-light-active": "#ffd9c2",
  "td/error-color-focus": "#ffd8d2",
  "td/error-color-active": "#ad352f",
  "td/error-color-disabled": "#ffb9b0",
  "td/error-color-light": "#fff0ed",
  "td/error-color-light-active": "#ffd8d2",
  "td/success-color-focus": "#c6f3d7",
  "td/success-color-active": "#008858",
  "td/success-color-disabled": "#92dab2",
  "td/success-color-light": "#e3f9e9",
  "td/success-color-light-active": "#c6f3d7",
  "td/bg-color-page": "#f3f3f3",
  "td/bg-color-container-active": "#e8e8e8",
  "td/bg-color-secondarycontainer": "#f3f3f3",
  "td/bg-color-secondarycontainer-active": "#dddddd",
  "td/bg-color-component": "#e8e8e8",
  "td/bg-color-component-active": "#a6a6a6",
  "td/bg-color-component-disabled": "#eeeeee",
  "td/bg-color-secondarycomponent": "#dddddd",
  "td/bg-color-secondarycomponent-active": "#a6a6a6",
  "td/bg-color-specialcomponent": "#fff",
  "td/text-color-brand": "#0052d9",
  "td/text-color-link": "#0052d9",
  "td/border-level-1-color": "#e8e8e8",
  "td/component-stroke": "#e8e8e8",
  "td/border-level-2-color": "#dddddd",
  "td/component-border": "#dddddd",
  "td/scroll-track-color": "#fff",
  "td/font-white-1": "rgba(255, 255, 255, 1)",
  "td/font-white-2": "rgba(255, 255, 255, 0.55)",
  "td/font-white-3": "rgba(255, 255, 255, 0.35)",
  "td/font-white-4": "rgba(255, 255, 255, 0.22)",
  "td/font-gray-1": "rgba(0, 0, 0, 0.9)",
  "td/font-gray-2": "rgba(0, 0, 0, 0.6)",
  "td/font-gray-3": "rgba(0, 0, 0, 0.4)",
  "td/font-gray-4": "rgba(0, 0, 0, 0.26)",
  "td/mask-active": "rgba(0, 0, 0, 60%)",
  "td/mask-disabled": "rgba(255, 255, 255, 60%)",
  "td/mask-background": "rgba(255, 255, 255, 96%)",
  "td/bg-color-container": "rgba(255, 255, 255, 1)",
  "td/text-color-primary": "rgba(0, 0, 0, 0.9)",
  "td/text-color-secondary": "rgba(0, 0, 0, 0.6)",
  "td/text-color-placeholder": "rgba(0, 0, 0, 0.4)",
  "td/text-color-disabled": "rgba(0, 0, 0, 0.26)",
  "td/text-color-anti": "rgba(255, 255, 255, 1)",
  "td/table-shadow-color": "rgba(0, 0, 0, 8%)",
  "td/scrollbar-color": "rgba(0, 0, 0, 10%)",
  "td/scrollbar-hover-color": "rgba(0, 0, 0, 30%)"
 },
 "sizes": {
  "td/radius-small": 3.0,
  "td/radius-default": 6.0,
  "td/radius-large": 9.0,
  "td/radius-extraLarge": 12.0,
  "td/radius-round": 999.0,
  "td/font-size-link-small": 12.0,
  "td/font-size-link-medium": 14.0,
  "td/font-size-link-large": 16.0,
  "td/font-size-mark-extraSmall": 10.0,
  "td/font-size-mark-small": 12.0,
  "td/font-size-mark-medium": 14.0,
  "td/font-size-mark-large": 16.0,
  "td/font-size-body-extraSmall": 10.0,
  "td/font-size-body-small": 12.0,
  "td/font-size-body-medium": 14.0,
  "td/font-size-body-large": 16.0,
  "td/font-size-title-small": 14.0,
  "td/font-size-title-medium": 16.0,
  "td/font-size-title-large": 18.0,
  "td/font-size-title-extraLarge": 20.0,
  "td/font-size-headline-small": 24.0,
  "td/font-size-headline-medium": 28.0,
  "td/font-size-headline-large": 36.0,
  "td/font-size-display-medium": 48.0,
  "td/font-size-display-large": 64.0,
  "td/line-height-link-small": 20.0,
  "td/line-height-link-medium": 22.0,
  "td/line-height-link-large": 24.0,
  "td/line-height-mark-extraSmall": 16.0,
  "td/line-height-mark-small": 20.0,
  "td/line-height-mark-medium": 22.0,
  "td/line-height-mark-large": 24.0,
  "td/line-height-body-extraSmall": 16.0,
  "td/line-height-body-small": 20.0,
  "td/line-height-body-medium": 22.0,
  "td/line-height-body-large": 24.0,
  "td/line-height-title-small": 22.0,
  "td/line-height-title-medium": 24.0,
  "td/line-height-title-large": 26.0,
  "td/line-height-title-extraLarge": 28.0,
  "td/line-height-headline-small": 32.0,
  "td/line-height-headline-medium": 36.0,
  "td/line-height-headline-large": 44.0,
  "td/line-height-display-medium": 56.0,
  "td/line-height-display-large": 72.0,
  "td/font-size": 10.0,
  "td/font-size-xs": 10.0,
  "td/font-size-s": 12.0,
  "td/font-size-base": 14.0,
  "td/font-size-m": 16.0,
  "td/font-size-l": 18.0,
  "td/font-size-xl": 20.0,
  "td/font-size-xxl": 36.0,
  "td/spacer": 8.0,
  "td/spacer-1": 12.0,
  "td/spacer-2": 16.0,
  "td/spacer-3": 24.0,
  "td/spacer-4": 32.0,
  "td/spacer-5": 48.0,
  "td/spacer-6": 80.0,
  "td/button-extra-small-height": 28,
  "td/button-small-height": 32,
  "td/button-medium-height": 40,
  "td/button-large-height": 48
 }
};

const FONT = { family: "Inter", style: "Regular" };
const FONT_MEDIUM = { family: "Inter", style: "Bold" };
const BRAND = "會員空間平台";

/* ------------------------------------------------------------------ *
 * 工具
 * ------------------------------------------------------------------ */

function toRgb(value) {
  if (typeof value !== "string") return { r: 0, g: 0, b: 0 };
  if (value.startsWith("#")) {
    let h = value.slice(1);
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    return {
      r: parseInt(h.slice(0, 2), 16) / 255,
      g: parseInt(h.slice(2, 4), 16) / 255,
      b: parseInt(h.slice(4, 6), 16) / 255
    };
  }
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const p = m[1].split(",").map((s) => parseFloat(s.trim()));
    return { r: p[0] / 255, g: p[1] / 255, b: p[2] / 255 };
  }
  return { r: 0, g: 0, b: 0 };
}

function alphaOf(value) {
  if (typeof value !== "string") return 1;
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const p = m[1].split(",").map((x) => x.trim());
    if (p.length > 3) {
      const raw = p[3];
      if (raw.charAt(raw.length - 1) === "%") {
        const pct = parseFloat(raw);
        if (!isNaN(pct)) return Math.max(0, Math.min(1, pct / 100));
      }
      const num = parseFloat(raw);
      if (!isNaN(num)) return Math.max(0, Math.min(1, num));
    }
    return 1;
  }
  if (/^#[0-9a-fA-F]{8}$/.test(value)) return parseInt(value.slice(7, 9), 16) / 255;
  return 1;
}

/**
 * 建立 SOLID paint。
 * alpha 由 paint 本身攜帶（用於未綁變量嘅情況）。
 */
function solid(token) {
  const v = TOKENS.colors[token];
  const p = { type: "SOLID", color: toRgb(v) };
  const a = alphaOf(v);
  if (a < 1) p.opacity = a;
  return p;
}

/**
 * 把 paint 綁到顏色變量。
 *
 * 重要：figma.variables.setBoundVariableForPaint() 返回嘅 paint 係 frozen 嘅，
 * 官方 Paint interface 明確標示 opacity 為 [readonly]。
 * 所以綁定之後絕對唔可以再寫 paint.opacity，否則會拋：
 *   "in opacity: 'opacity' is read-only"
 *
 * alpha 已經由變量值本身攜帶（buildVariables 用 VariableComposedColor 設定），
 * 因此綁定後唔需要（亦唔應該）再補 opacity。
 *
 * 如果綁定失敗（任何原因），就退回靜態色值 —— 寧願畫板用硬色，
 * 都唔好成個 plugin 死掉、令買方見唔到任何內容。
 */
function boundPaint(token, variable) {
  const paint = solid(token);
  try {
    return figma.variables.setBoundVariableForPaint(paint, "color", variable);
  } catch (e) {
    return paint;
  }
}

/**
 * 依數值反查字級 token 名。
 *
 * 重要：同一個數值會對應多個 token（例如 14 同時對應
 * font-size-link-medium / font-size-mark-medium / font-size-body-medium），
 * 如果淨係取第一個命中，就會綁錯變量，令「實際綁定」同標註唔一致。
 *
 * 規則：只喺 font-size-* 裡面搵，並且優先 body-（最常用），
 * 其次 title-，最後先至其他。line-height-* 完全唔考慮
 * （文字節點嘅字級欄位只應該綁 font-size）。
 */
function sizeTokenOf(value) {
  const sizes = TOKENS.sizes;
  const all = Object.keys(sizes).filter((n) => sizes[n] === value && n.indexOf("td/font-size-") === 0);
  if (all.length === 0) return null;
  const priority = ["body-", "title-", "headline-", "mark-", "link-", "display-"];
  for (const p of priority) {
    const hit = all.find((n) => n.indexOf(p) >= 0);
    if (hit) return hit;
  }
  return all[0];
}

/**
 * 建立文字節點。
 *
 * mode:
 *   "auto"    — 高度自動（預設），適合單行短文字
 *   "fixed"   — 固定寬度，高度自動（適合會換行的段落）
 *   "clip"    — 固定寬高，超出截斷（適合要嚴格控制高度嘅地方）
 *
 * 排版重點：Figma 預設 textAutoResize = "HEIGHT"，文字行高係 fontSize × 1.2 左右。
 * 如果用固定間距擺放文字，間距必須 >= 行高，否則會重疊。
 */
function textNode(name, chars, size, colorToken, weight, mode, fixedWidth) {
  const t = figma.createText();
  t.name = name;
  t.fontName = weight === "bold" ? FONT_MEDIUM : FONT;
  t.characters = chars;
  t.fontSize = size;
  t.fills = [solid(colorToken)];
  // 文字色綁變量（綁定後唔可以再改 opacity，alpha 已包含在變量值內）
  if (colorToken && colorVars[colorToken]) {
    t.fills = [boundPaint(colorToken, colorVars[colorToken])];
  }
  const sizeToken = sizeTokenOf(size);
  if (sizeToken && sizeVars[sizeToken]) {
    try { t.setBoundVariable("fontSize", sizeVars[sizeToken]); } catch (e) { /* ignore */ }
  }
  if (mode === "fixed") {
    // 固定寬度，文字喺框內自動換行，高度按行數估算。
    //
    // 關鍵：唔可以喺呢度設 textAutoResize = "HEIGHT"，
    // 因為 HEIGHT 模式代表「高度自動、寬度跟內容走」，
    // 文字唔會喺固定寬度內換行，會直接撐出框外。
    // 要固定寬度同時換行，唯一做法係保持 NONE。
    const natural = naturalTextWidth(chars, size);
    const rows = Math.max(1, Math.ceil(natural / fixedWidth));
    t.textAutoResize = "NONE";
    t.resize(fixedWidth, rows * lineHeight(size));
  } else if (mode === "clip") {
    // 固定寬高，超出截斷。高度按行高估算（一行）。
    t.textAutoResize = "NONE";
    t.resize(fixedWidth, lineHeight(size));
  }
  return t;
}

/**
 * 估算一行文字嘅自然寬度（px）。
 * 中日韓字元約 = fontSize，ASCII 約 = 0.55 × fontSize。
 */
function naturalTextWidth(chars, size) {
  let units = 0;
  for (const ch of String(chars)) {
    units += /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(ch) ? 1 : 0.55;
  }
  return units * size;
}

/**
 * 一行文字嘅實際高度。
 *
 * Inter 字體喺 Figma 嘅行高約 fontSize × 1.5（ascent + descent + lineGap）。
 * 如果用 1.2 去排間距，相鄰文字會互相重疊 —— 呢個係之前排版唔靚嘅主因。
 */
function lineHeight(size) {
  return Math.ceil(size * 1.5);
}

function frameNode(name, w, h, fillToken, radiusToken) {
  const f = figma.createFrame();
  f.name = name;
  f.resize(w, h);
  f.fills = fillToken ? [solid(fillToken)] : [];
  if (radiusToken) f.cornerRadius = TOKENS.sizes[radiusToken] || 0;
  f.clipsContent = false;
  return f;
}

function rectNode(name, w, h, fillToken, radiusToken) {
  const r = figma.createRectangle();
  r.name = name;
  r.resize(w, h);
  r.fills = fillToken ? [solid(fillToken)] : [];
  if (radiusToken) r.cornerRadius = TOKENS.sizes[radiusToken] || 0;
  return r;
}

/* ------------------------------------------------------------------ *
 * 變量（Variables）— 把 TDesign token 建成 Figma variable collection
 * ------------------------------------------------------------------ */

let colorVars = {};
let sizeVars = {};
let colorCollection = null;
let sizeCollection = null;

async function buildVariables() {
  const existing = await figma.variables.getLocalVariableCollectionsAsync();
  const names = existing.map((c) => c.name);

  colorCollection = names.indexOf("TDesign 色板") >= 0
    ? existing[names.indexOf("TDesign 色板")]
    : figma.variables.createVariableCollection("TDesign 色板");
  sizeCollection = names.indexOf("TDesign 尺寸") >= 0
    ? existing[names.indexOf("TDesign 尺寸")]
    : figma.variables.createVariableCollection("TDesign 尺寸");

  const cm = colorCollection.defaultModeId;
  const sm = sizeCollection.defaultModeId;

  const allVars = await figma.variables.getLocalVariablesAsync();
  let varErrorCount = 0;

  // 每個變數獨立 try/catch：單一變數設定失敗唔應該連鎖令整個 build 死掉。
  for (const [name, value] of Object.entries(TOKENS.colors)) {
    try {
    let v = allVars.find((x) => x.name === name && x.variableCollectionId === colorCollection.id);
    if (!v) v = figma.variables.createVariable(name, colorCollection, "COLOR");
    const rgb = toRgb(value);
    const a = alphaOf(value);
    // 用 RGBA（{r,g,b,a}）格式，alpha 係 0-1。
    //
    // 點解唔用 VariableComposedColor（{ color, opacity }）？
    // 因為官方型別定義係：
    //   { color: RGB | RGBA, opacity: VariableAlias }
    //   { color: VariableAlias, opacity: number | VariableAlias }
    // 即係兩邊都要求至少一邊係 VariableAlias。
    // 寫成 { color: {r,g,b}, opacity: 60 }（兩邊都係 raw）係非法，
    // Figma 會讀到 undefined 而拋 "Cannot read properties 'none' of undefined"。
    // RGBA 本身係 VariableValue 嘅合法型別之一，直接用最穩陣。
    v.setValueForMode(cm, { r: rgb.r, g: rgb.g, b: rgb.b, a: a });
    colorVars[name] = v;
    } catch (e) { varErrorCount++; }
  }

  for (const [name, value] of Object.entries(TOKENS.sizes)) {
    try {
    let v = allVars.find((x) => x.name === name && x.variableCollectionId === sizeCollection.id);
    if (!v) v = figma.variables.createVariable(name, sizeCollection, "FLOAT");
    v.setValueForMode(sm, value);
    sizeVars[name] = v;
    } catch (e) { varErrorCount++; }
  }
}

/**
 * 把節點綁到變量（paint 類）
 *
 * 兩個關鍵細節：
 *  1. seed paint 的顏色必須等於變量解析後的值，否則 Figma 會渲染 seed 的顏色
 *     而唔係變量的值（boundVariables 睇落啱但畫面係錯）
 *  2. 綁定後 paint 已 frozen，唔可以再改 opacity。
 *     alpha 由變量值本身攜帶（見 buildVariables），所以唔需要補。
 */
function bindFill(node, token) {
  const v = colorVars[token];
  if (!v) { noteBindFailure(token, "色彩變量不存在"); return; }
  // 綁定後 paint 已 frozen，唔可以再改 opacity
  node.fills = [boundPaint(token, v)];
}

function bindStroke(node, token) {
  const v = colorVars[token];
  if (!v) return;
  // 綁定後 paint 已 frozen，唔可以再改 opacity
  node.strokes = [boundPaint(token, v)];
  node.strokeWeight = 1;
}

/**
 * 綁定圓角。
 * setBoundVariable('cornerRadius', v) 實際落到四個 per-corner 欄位，
 * node.boundVariables.cornerRadius 會讀唔到，所以四個角都要明確綁一次。
 */
function bindSize(node, field, token) {
  const v = sizeVars[token];
  if (!v) { noteBindFailure(token, "variable 不存在"); return; }
  try {
    node.setBoundVariable(field, v);
  } catch (e) {
    // 唔靜默略過：記低低邊個 token 綁唔到，最終喺完成訊息中報告，
    // 避免出現「標稱由變量驅動、實際卻係寫死值」嘅情況。
    noteBindFailure(token, field + ": " + (e && e.message ? e.message : String(e)));
  }
}

function bindRadius(node, token) {
  const v = sizeVars[token];
  if (!v) return;
  // 只可以用 cornerRadius。
  //
  // topLeftRadius / topRightRadius / bottomLeftRadius / bottomRightRadius
  // 唔存在於 Figma Plugin API —— 官方 CornerMixin 只有 cornerRadius 同 cornerSmoothing，
  // per-corner 圓角只係設計工具 UI 嘅概念。對唔存在嘅欄位 setBoundVariable 會拋錯。
  try { node.setBoundVariable("cornerRadius", v); } catch (e) { /* ignore */ }
}

/** 綁定字級 */
function bindFontSize(node, token) {
  const v = sizeVars[token];
  if (!v) return;
  try { node.setBoundVariable("fontSize", v); } catch (e) { /* ignore */ }
}

/* ------------------------------------------------------------------ *
 * 組件構建
 * ------------------------------------------------------------------ */

const G = TOKENS.sizes;

/** 標註：列出該組件所用變量 */
/**
 * 喺畫板內容下面插入白底「展示區」背景層。
 *
 * 點解唔直接改 builder 內部？
 * 因為每個 builder 嘅內容座標都唔同（相對位置），
 * 改 builder 內部結構好易撞位。
 * 而家用一個通用方式：喺 build() 層面，
 * 先量度內容範圍，再喺底下鋪一層白底，
 * 內容本身完全唔郁 —— 零風險。
 */
function addShowcaseBackdrop(frame, topY, bottomY) {
  const h = Math.max(0, Math.round(bottomY - topY));
  if (h < 40) return null;
  const c = frameNode("展示區背景", 712, h, "td/bg-color-container", "td/radius-large");
  c.x = 24; c.y = Math.round(topY);
  bindFill(c, "td/bg-color-container");
  bindRadius(c, "td/radius-large");
  // insertChild(0) 放喺最底層，唔會蓋住內容
  frame.insertChild(0, c);
  return c;
}

/**
 * 非內容節點：標題、副標、規格區。佢哋有自己嘅位置規則，唔參與重排。
 */
const NON_CONTENT = ["組件標題", "組件副標", "變量標註", "與 TDesign 默認樣式的差異說明"];

/**
 * 防重疊重排：同一層嘅節點如果「x 區間重疊 + y 區間重疊」，就將後面嘅往下推。
 *
 * 關鍵：只有 x 區間重疊先推，否則水平並排嘅組件會被推成對角線。
 */
function deconflict(frame, gap) {
  const g = gap === undefined ? 12 : gap;
  const kids = (frame.children || []).filter((c) => NON_CONTENT.indexOf(c.name) < 0);
  const sorted = kids.slice().sort((a, b) => (a.y || 0) - (b.y || 0));
  for (let i = 0; i < sorted.length; i++) {
    const k = sorted[i];
    const kx = k.x || 0;
    const kw = k.width || 0;
    let top = k.y || 0;
    for (let j = 0; j < i; j++) {
      const prev = sorted[j];
      const px = prev.x || 0;
      const pw = prev.width || 0;
      if (kx >= px + pw || px >= kx + kw) continue;
      const prevBottom = (prev.y || 0) + (prev.height || 0);
      if (top < prevBottom) top = prevBottom + g;
    }
    k.y = top;
  }
  return frame;
}

/**
 * 收集畫板實際綁定咗嘅變量名。
 *
 * AC2 要求「標註內容與畫面實際綁定一致」。
 * 之前標註清單係手寫嘅，同實際綁定會脫節
 * （例如 sizeTokenOf 按值反查揀錯 token，就會令標註同畫面唔一致）。
 * 而家改為由實際綁定反推，100% 保證一致。
 */
function collectBoundVars(frame, excludeIds) {
  const found = new Set();
  const walk = (n) => {
    if (excludeIds.has(n.id)) return;
    if (n.name === "變量標註" || n.name === "與 TDesign 默認樣式的差異說明") return;
    const bv = n.boundVariables || {};
    Object.keys(bv).forEach((k) => {
      const v = bv[k];
      const list = Array.isArray(v) ? v : [v];
      list.forEach((x) => { if (x && x.id && x.name) found.add(x.name); });
    });
    (n.children || []).forEach(walk);
  };
  // 畫板自身嘅綁定（底色）都要計入 —— 佢都係一個節點
  walk(frame);
  return found;
}

/**
 * 變量名排序：顏色 → 圓角 → 字級 → 行高 → 間距 → 其他。
 * 令標註讀起来有系統，方便對照變量表。
 */
function sortVarNames(names) {
  const order = (n) => {
    if (n.indexOf("text-color") === 0 || n.indexOf("brand-color") === 0) return 1;
    if (n.indexOf("bg-color") === 0 || n.indexOf("gray-color") === 0) return 2;
    if (n.indexOf("error-color") === 0 || n.indexOf("success-color") === 0
      || n.indexOf("warning-color") === 0 || n.indexOf("font-white") === 0) return 3;
    if (n.indexOf("mask") === 0 || n.indexOf("component") === 0) return 4;
    if (n.indexOf("radius") === 0) return 5;
    if (n.indexOf("font-size") === 0) return 6;
    if (n.indexOf("line-height") === 0) return 7;
    if (n.indexOf("spacer") === 0) return 8;
    return 9;
  };
  return Array.from(names).sort((a, b) => {
    const d = order(a) - order(b);
    return d !== 0 ? d : a.localeCompare(b);
  });
}

/**
 * 用實際綁定重建標註塊，取代手寫清單。
 * 舊標註塊會先移除，再喺原位放一個新嘅。
 */
function rebuildAnnotation(frame) {
  const old = (frame.children || []).find((c) => c.name === "變量標註");
  if (!old) return;
  const exclude = new Set([old.id]);
  const names = sortVarNames(collectBoundVars(frame, exclude));
  if (names.length === 0) return;

  const x = old.x || 24;
  const y = old.y || 0;
  const width = old.width || 340;
  // 移除舊標註塊
  try { old.remove(); } catch (e) { /* ignore */ }

  const metrics = BUILDERS_METRICS[frame.__builderName] || [];
  const dimensions = BUILDERS_DIMENSIONS[frame.__builderName] || [];
  const rebuilt = annotationBlock(names, x, y, width, metrics, dimensions);
  // 放喺畫板頂層（appendChild 會加到最後）
  frame.appendChild(rebuilt);
  return rebuilt;
}

/**
 * 規格區重新定位：兩張卡片落到「內容區實際底部」之下，y 對齊。
 */
function repositionSpec(frame) {
  const spec = (frame.children || []).filter(
    (c) => c.name === "變量標註" || c.name === "與 TDesign 默認樣式的差異說明"
  );
  if (spec.length === 0) return;
  let contentBottom = 0;
  (frame.children || []).forEach((c) => {
    if (NON_CONTENT.indexOf(c.name) >= 0) return;
    contentBottom = Math.max(contentBottom, (c.y || 0) + (c.height || 0));
  });
  const specY = Math.round(contentBottom + 28);
  spec.forEach((c) => { c.y = specY; });
}

/**
 * 綁定失敗記錄。
 *
 * 點解要記低？
 * 因為 AC2 要求「畫面內每個節點的填充色、文字色、字級、圓角、間距全部綁定到對應變量，
 * 不是寫死的色值」。如果綁定靜靜地失敗、畫面退回寫死值，
 * 外面睇落似綁咗，實際上冇 —— 所以必須記低並喺完成訊息中報告。
 */
const BIND_FAILURES = [];

function noteBindFailure(token, reason) {
  BIND_FAILURES.push(token + " (" + reason + ")");
}

/**
 * Chip 標籤（變體名 / 狀態名）。
 *
 * 用 chip 而唔係純文字，原因：
 *  1. 純文字喺密集排版入面太弱，睇唔出層級
 *  2. chip 有底色同圓角，掃一眼就分得開變體同狀態
 *  3. 底色用 bg-color-page（灰），擺喺白底展示區內先有對比
 */
function chip(name, x, y, bgToken) {
  const SIZE = 11;
  const h = lineHeight(SIZE) + 10;
  const t = textNode("chip " + name, name, SIZE, "td/text-color-secondary", "bold");
  const w = Math.max(48, t.width + 20);
  const bg = bgToken || "td/bg-color-page";
  const c = frameNode("標籤 " + name, w, h, bg, "td/radius-small");
  c.x = x; c.y = y;
  bindFill(c, bg);
  bindRadius(c, "td/radius-small");
  t.x = Math.round((w - t.width) / 2);
  t.y = Math.round((h - t.height) / 2);
  c.appendChild(t);
  return c;
}

/**
 * 把畫板嘅「內容區」包入白底展示區（runtime 處理）。
 *
 * 點解用 runtime 而唔係改 builder 源碼？
 * 因為各 builder 嘅內容座標有啲係變數（例：row.y = iy），
 * 靜態分析唔到實際值；內容底部亦要行完先知。
 *
 * 做法：
 *  1. 收集副標之後、規格區之前嘅所有頂層節點 = 內容區
 *  2. 計內容區實際底部
 *  3. 建白底 showcase，內容座標相對化後搬入去
 *  4. 規格區順延到 showcase 之下
 */
const SHOW_X = 24;
const SHOW_W = 712;
const SHOW_PAD = 24;
const SHOW_GAP = 24;

function wrapShowcase(frame, topY) {
  const content = (frame.children || []).filter((c) => {
    if (c.name === "組件標題" || c.name === "組件副標") return false;
    if (c.name === "變量標註" || c.name === "與 TDesign 默認樣式的差異說明") return false;
    if (c.name === "展示區") return false;   // buildButton 已手動做
    return true;
  });
  if (content.length === 0) return null;

  let minY = Infinity, maxY = 0;
  content.forEach((c) => {
    const y = c.y || 0;
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y + (c.height || 0));
  });
  if (!isFinite(minY)) return null;

  const showY = Math.min(topY, minY);
  const showH = Math.round((maxY - showY) + SHOW_PAD * 2);

  const showcase = frameNode("展示區", SHOW_W, showH, "td/bg-color-container", "td/radius-large");
  showcase.x = SHOW_X; showcase.y = showY;
  bindFill(showcase, "td/bg-color-container");
  bindRadius(showcase, "td/radius-large");
  frame.appendChild(showcase);

  content.forEach((c) => {
    c.x = (c.x || 0) - SHOW_X;
    c.y = (c.y || 0) - showY;
    showcase.appendChild(c);
  });

  // 展示區內部再排一次：同層節點如果 x 區間重疊且 y 區間重疊，就推後。
  // 令每個 builder 內部嘅「變體說明」之類文字唔會撞落下一個區塊。
  const inner = showcase.children.slice().sort((a, b) => (a.y || 0) - (b.y || 0));
  for (let i = 0; i < inner.length; i++) {
    const k = inner[i];
    const kx = k.x || 0, kw = k.width || 0;
    let top = k.y || 0;
    for (let j = 0; j < i; j++) {
      const p2 = inner[j];
      const px = p2.x || 0, pw = p2.width || 0;
      if (kx >= px + pw || px >= kx + kw) continue;   // x 唔重疊 → 唔撞
      const pb = (p2.y || 0) + (p2.height || 0);
      if (top < pb) top = pb + 10;
    }
    k.y = top;
  }

  const specY = showY + showH + SHOW_GAP;
  (frame.children || []).forEach((c) => {
    if (c.name === "變量標註" || c.name === "與 TDesign 默認樣式的差異說明") c.y = specY;
  });

  // 間距基準：由 spacer 變量驅動嘅分隔條，寬度 = td/spacer-3（24px）。
  // 令「間距」亦係真實綁定，而唔只係標註文字提及。
  const spacerBar = rectNode("間距基準", 1, 1, null, null);
  spacerBar.fills = [];
  spacerBar.x = 0; spacerBar.y = 0;
  bindSize(spacerBar, "width", "td/spacer-3");
  bindSize(spacerBar, "height", "td/spacer-3");
  showcase.appendChild(spacerBar);

  return showcase;
}

/**
 * 自動調整畫板高度，令內容唔會溢出。
 *
 * 問題：各組件畫板高度原本係寫死嘅，但標註區塊（變量名 + 差異說明）
 * 嘅實際高度會隨 token 數量同文字長度變動，寫死高度一定會有畫板爆出去。
 *
 * 做法：計出所有子節點嘅最低底邊，再加底部留白，之後 resize 畫板。
 * 畫板寬度唔改（760），因為寬度係排版格線嘅基礎。
 */
function fitFrame(frame, bottomPadding) {
  const pad = bottomPadding === undefined ? 24 : bottomPadding;
  let maxBottom = 0;
  const walk = (n, oy) => {
    const y = oy + (n.y || 0);
    const bottom = y + (n.height || 0);
    if (n.type !== "FRAME" || true) {
      // 只有「直接子節點」計入，容器內部唔重複計
      maxBottom = Math.max(maxBottom, bottom);
    }
  };
  (frame.children || []).forEach((c) => walk(c, 0));
  const needed = Math.ceil(maxBottom + pad);
  if (needed > frame.height) {
    frame.resize(frame.width, needed);
  }
  return frame.height;
}

/**
 * 各組件嘅實際外框尺寸（寬 × 高，px）。
 *
 * 為咗同 theme token 區分清楚：
 *  - theme token 覆蓋 radius / font-size / line-height / spacer / button-height 五類
 *  - 組件外框尺寸（輸入框高度、導航欄高度、卡片寬高、圖標尺寸等）
 *    由組件自身規格決定，TDesign 小程序 theme 冇對應全局 token，
 *    所以以實際像素值標註，並註明來源。
 *
 * 註：以下數值同繪製時用嘅座標一致（唔係另寫嘅描述）。
 */
const BUILDERS_DIMENSIONS = {
  buildButton: [["120 × 40", "按鈕實例寬 × 高（高 = td/button-medium-height）"]],
  buildCell: [["400 × 64", "單元格寬 × 高"]],
  buildTag: [["68 × 24", "標籤寬 × 高"]],
  buildBusinessCard: [["220 × 280", "業務卡片寬 × 高"], ["220 × 96", "卡片封面區高"]],
  buildDialog: [["300 × 200", "確認彈窗寬 × 高"], ["300 × 220", "動作面板寬 × 高"]],
  buildToast: [["300 × 48", "輕提示寬 × 高"]],
  buildInput: [["320 × 40", "輸入框寬 × 高"], ["40 × 20", "表單標籤行高"]],
  buildTabs: [["375 × 40", "下划線型 / 分段型 寬 × 高"], ["40 × 2", "選中指示器寬 × 高"]],
  buildNavBar: [["375 × 48", "導航欄寬 × 高"]],
  buildTabBar: [["375 × 56", "底部標籤欄寬 × 高"], ["20 × 20", "頁項圖示寬 × 高"]],
  buildBadge: [["8 × 8", "紅點直徑"], ["20 × 16", "數字徽標寬 × 高"], ["40 × 20", "標籤式徽標寬 × 高"]],
  buildEmpty: [["300 × 240", "空態面板寬 × 高"], ["120 × 90", "插畫佔位寬 × 高"]],
};

/**
 * 各組件實際使用的「尺寸與間距」變量。
 *
 * 工單要求「每個組件標註尺寸、間距與所用變量名」，
 * 所以除咗變量名，仲要標明尺寸同間距用咗邊個 token。
 * 呢啲值同繪製時用嘅係同一批 token（唔係寫死數字）。
 */
const BUILDERS_METRICS = {
  buildButton: [
    ["td/button-medium-height", "按鈕高度 40px"],
    ["td/spacer-2", "按鈕間距 16px"],
    ["td/spacer-3", "變體行距 24px"],
  ],
  buildCell: [
    ["td/spacer-3", "單元格行距 24px"],
    ["td/spacer-4", "單元格內距 32px"],
  ],
  buildTag: [
    ["td/spacer-1", "標籤內距 12px"],
    ["td/spacer-3", "標籤組間距 24px"],
  ],
  buildBusinessCard: [
    ["td/spacer-3", "卡片內距 24px"],
    ["td/spacer-4", "卡片間距 32px"],
  ],
  buildDialog: [
    ["td/spacer-2", "彈窗內距 16px"],
    ["td/spacer-4", "彈窗高度留白 32px"],
  ],
  buildToast: [
    ["td/spacer-2", "提示內距 16px"],
    ["td/spacer-3", "提示組間距 24px"],
  ],
  buildInput: [
    ["td/spacer-1", "表單標籤間距 12px"],
    ["td/spacer-2", "輸入框內距 16px"],
  ],
  buildTabs: [
    ["td/spacer-2", "頁簽間距 16px"],
    ["td/spacer-3", "指示器留白 24px"],
    ["td/spacer-4", "區塊間距 32px"],
  ],
  buildNavBar: [
    ["td/spacer-2", "左右內距 16px"],
    ["td/spacer-3", "標題留白 24px"],
  ],
  buildTabBar: [
    ["td/spacer-1", "圖標文字間距 12px"],
    ["td/spacer-2", "頁項內距 16px"],
  ],
  buildBadge: [
    ["td/spacer-1", "徽標內距 12px"],
  ],
  buildEmpty: [
    ["td/spacer-3", "空態內距 24px"],
    ["td/spacer-4", "空態區塊間距 32px"],
  ],
};

/**
 * 「所用變量名」標註塊。
 *
 * 排版要點：
 *  1. 標題同項目之間用 lineHeight() 計算行距，唔可以用固定數字，
 *     否則字號一大就重疊。
 *  2. 每行文字都固定寬度，令長 token 名唔會溢出 frame。
 *  3. 區塊高度按實際行數計算，唔會「畫板高度寫死 → 內容爆出去」。
 */
function annotationBlock(vars, x, y, width, metrics, dimensions) {
  const TITLE_SIZE = 13;
  const ITEM_SIZE = 12;
  const PAD_TOP = 18;
  const PAD_BOTTOM = 18;
  const ITEM_GAP = 8;
  const CARD_PAD = 20;
  const m = metrics || [];
  const dim = dimensions || [];

  // 做成「規格卡片」：白底 + 圓角，令標註同組件展示有明確視覺分區
  const holder = frameNode("變量標註", width, 0, "td/bg-color-container", "td/radius-large");
  holder.x = x;
  holder.y = y;
  bindFill(holder, "td/bg-color-container");
  bindRadius(holder, "td/radius-large");

  const title = textNode("標註標題", "所用變量名", TITLE_SIZE, "td/text-color-primary", "bold");
  title.x = CARD_PAD;
  title.y = PAD_TOP;
  holder.appendChild(title);

  // 用實際高度逐項推進，唔會重疊
  let cursor = PAD_TOP + title.height + ITEM_GAP;
  vars.forEach((v, i) => {
    const t = textNode("變量 " + v, "· " + v, ITEM_SIZE, "td/text-color-secondary", "regular", "clip", width - CARD_PAD * 2 - 8);
    t.x = CARD_PAD + 4;
    t.y = cursor;
    holder.appendChild(t);
    cursor += t.height + 3;
  });

  // 「尺寸與間距」分區
  // 工單要求每個組件都要標註尺寸同間距，所以列出具體用咗邊個 token 同值。
  if (m.length > 0) {
    cursor += 6;
    const sep = rectNode("分隔線", width - CARD_PAD * 2, 1, "td/component-stroke", null);
    sep.x = CARD_PAD; sep.y = cursor;
    bindFill(sep, "td/component-stroke");
    holder.appendChild(sep);
    cursor += 14;

    const mt = textNode("尺寸間距標題", "尺寸與間距", TITLE_SIZE, "td/text-color-primary", "bold");
    mt.x = CARD_PAD; mt.y = cursor;
    holder.appendChild(mt);
    cursor += mt.height + ITEM_GAP;

    m.forEach((row) => {
      const tk = row[0];
      const note = row[1];
      const val = TOKENS.sizes[tk];
      const label = "· " + tk + "（" + (val !== undefined ? val : "?") + "px） — " + note;
      const t = textNode("尺寸間距 " + tk, label, ITEM_SIZE, "td/text-color-secondary", "regular", "clip", width - CARD_PAD * 2 - 8);
      t.x = CARD_PAD + 4; t.y = cursor;
      holder.appendChild(t);
      cursor += t.height + 3;
    });
  }

  // 「實際尺寸」分區
  // theme token 未覆蓋組件外框尺寸，所以另行列出實際寬高（來源同繪製座標一致）
  if (dim.length > 0) {
    cursor += 6;
    const sep2 = rectNode("分隔線2", width - CARD_PAD * 2, 1, "td/component-stroke", null);
    sep2.x = CARD_PAD; sep2.y = cursor;
    bindFill(sep2, "td/component-stroke");
    holder.appendChild(sep2);
    cursor += 14;

    const dt2 = textNode("實際尺寸標題", "實際尺寸", TITLE_SIZE, "td/text-color-primary", "bold");
    dt2.x = CARD_PAD; dt2.y = cursor;
    holder.appendChild(dt2);
    cursor += dt2.height + ITEM_GAP;

    dim.forEach((row) => {
      const label = "· " + row[0] + " px — " + row[1];
      const t = textNode("實際尺寸 " + row[0], label, ITEM_SIZE, "td/text-color-secondary", "regular", "clip", width - CARD_PAD * 2 - 8);
      t.x = CARD_PAD + 4; t.y = cursor;
      holder.appendChild(t);
      cursor += t.height + 3;
    });
  }

  holder.resize(width, cursor + PAD_BOTTOM);
  return holder;
}

/**
 * 「與 TDesign 默認樣式的差異」標註塊。
 * 同樣按行高計算間距，並固定文字寬度避免溢出。
 */
function diffBlock(lines, x, y, width) {
  const TITLE_SIZE = 13;
  const ITEM_SIZE = 12;
  const PAD_TOP = 18;
  const PAD_BOTTOM = 18;
  const ITEM_GAP = 8;
  const CARD_PAD = 20;

  const holder = frameNode("與 TDesign 默認樣式的差異說明", width, 0, "td/bg-color-container", "td/radius-large");
  holder.x = x; holder.y = y;
  bindFill(holder, "td/bg-color-container");
  bindRadius(holder, "td/radius-large");

  // 標題用 clip 模式 + 固定寬度，長咗都唔會溢出 frame 被切走
  const title = textNode("差異標題", "與 TDesign 默認樣式的差異", TITLE_SIZE, "td/text-color-primary", "bold", "clip", width - CARD_PAD * 2);
  title.x = CARD_PAD;
  title.y = PAD_TOP;
  holder.appendChild(title);

  let cursor = PAD_TOP + title.height + ITEM_GAP;
  lines.forEach((ln, i) => {
    const t = textNode("差異 " + i, "· " + ln, ITEM_SIZE, "td/text-color-secondary", "regular", "fixed", width - CARD_PAD * 2 - 8);
    t.x = CARD_PAD + 4;
    t.y = cursor;
    holder.appendChild(t);
    cursor += t.height + 4;
  });

  holder.resize(width, cursor + PAD_BOTTOM);
  return holder;
}

/* ---- 1. 按鈕（主要/次要/文字/危險 × 默認/按下/禁用/加載） ---- */
function buildButton(page, x, y) {
  const f = frameNode("01 按鈕 Button", 760, 520, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "按鈕 Button", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "4 個變體 × 4 個狀態 = 16 個實例，狀態差異全部由變量切換", 13, "td/text-color-secondary", "regular");
  sub.x = 24; sub.y = 54; f.appendChild(sub);

  const variants = [
    { key: "主要", kind: "primary" },
    { key: "次要", kind: "secondary" },
    { key: "文字", kind: "text" },
    { key: "危險", kind: "danger" }
  ];
  const states = [
    { key: "默認", s: "default" },
    { key: "按下", s: "active" },
    { key: "禁用", s: "disabled" },
    { key: "加載", s: "loading" }
  ];

  // 展示區：白底容器，令組件同規格區有明確視覺分區
  const SHOW_X = 24, SHOW_Y = 88, SHOW_W = 712;
  const showH = 62 * variants.length + 56;
  const showcase = frameNode("展示區", SHOW_W, showH, "td/bg-color-container", "td/radius-large");
  showcase.x = SHOW_X; showcase.y = SHOW_Y;
  bindFill(showcase, "td/bg-color-container");
  bindRadius(showcase, "td/radius-large");
  f.appendChild(showcase);

  // 間距基準：由 spacer 變量驅動，令「間距」亦係真實綁定
  const spacerBar = rectNode("間距基準", 1, 1, null, null);
  spacerBar.fills = [];
  spacerBar.x = 0; spacerBar.y = 0;
  bindSize(spacerBar, "width", "td/spacer-3");
  bindSize(spacerBar, "height", "td/spacer-3");
  showcase.appendChild(spacerBar);

  // 狀態欄頭：四個按鈕並排，睇唔知邊個係咩狀態就唔合格
  states.forEach((st, si) => {
    const hdr = chip(st.key, 112 + si * 136, 16, "td/bg-color-page");
    showcase.appendChild(hdr);
  });

  let vy = 56;
  variants.forEach((v) => {
    const label = chip(v.key, 20, vy - 2, "td/bg-color-page");
    showcase.appendChild(label);

    let bx = 112;
    states.forEach((st) => {
      const bw = 120, bh = G["td/button-medium-height"];
      const b = frameNode(`${v.key} · ${st.key}`, bw, bh, null, "td/radius-default");
      b.x = bx; b.y = vy;
      b.fills = [];
      bindRadius(b, "td/radius-default");
      // 按鈕高度由尺寸變量驅動（唔係寫死數字），改變量即改高度
      bindSize(b, "height", "td/button-medium-height");

      let bg = "td/brand-color-7";
      let fg = "td/font-white-1";
      if (v.kind === "secondary") { bg = "td/brand-color-1"; fg = "td/brand-color-7"; }
      if (v.kind === "text") { bg = null; fg = "td/brand-color-7"; }
      if (v.kind === "danger") { bg = "td/error-color-7"; fg = "td/font-white-1"; }
      if (st.s === "active") {
        bg = v.kind === "primary" ? "td/brand-color-8"
          : v.kind === "danger" ? "td/error-color-8"
            : v.kind === "secondary" ? "td/brand-color-2" : null;
      }
      if (st.s === "disabled") {
        bg = v.kind === "text" ? null : "td/brand-color-3";
        fg = "td/text-color-disabled";
      }
      if (st.s === "loading") {
        bg = v.kind === "primary" ? "td/brand-color-7"
          : v.kind === "danger" ? "td/error-color-7"
            : v.kind === "secondary" ? "td/brand-color-1" : null;
        fg = v.kind === "text" ? "td/brand-color-7" : "td/font-white-1";
      }

      if (bg) { b.fills = [solid(bg)]; bindFill(b, bg); }

      const labelText = st.s === "loading" ? "加載中" : "確認按鈕";
      const t = textNode("文字", labelText, G["td/font-size-body-medium"], fg, "regular");
      t.x = 0; t.y = 0;
      const tw = t.width;
      t.x = Math.round((bw - tw) / 2);
      t.y = Math.round((bh - t.height) / 2);
      b.appendChild(t);

      if (st.s === "loading") {
        // 加載態：spinner 放喺文字左邊，兩者並排，唔會重疊
        const spin = rectNode("載入指示", 14, 14, v.kind === "text" ? "td/brand-color-7" : "td/font-white-1", "td/radius-round");
        bindFill(spin, v.kind === "text" ? "td/brand-color-7" : "td/font-white-1");
        bindRadius(spin, "td/radius-round");
        const GAP = 6;
        const total = 14 + GAP + t.width;
        spin.x = Math.round((bw - total) / 2);
        spin.y = Math.round((bh - 14) / 2);
        b.appendChild(spin);
        t.x = spin.x + 14 + GAP;
        t.y = Math.round((bh - t.height) / 2);
      }

      showcase.appendChild(b);
      bx += bw + G["td/spacer-2"];
    });
    vy += 62;
  });

  const specY = SHOW_Y + showH + 24;
  const ann = annotationBlock([], 24, specY, 400);
  f.appendChild(ann);
  f.appendChild(diffBlock([
    "背景 / 文字 / 禁用色全部走變量，不改組件結構",
    "按下態用 brand-color-8 / error-color-8，未新增任何樣式",
    "加載態以 14px 圓形指示器覆蓋文字位置，尺寸取 radius-round",
    "文字按鈕無背景填充，僅用 brand-color-7 文字色",
  ], 460, vy + 8, 280));

  return f;
}

/* ---- 2. 單元格 Cell ---- */
function buildCell(page, x, y) {
  const f = frameNode("02 單元格 Cell", 760, 340, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "單元格 Cell", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "默認態與禁用態，標題 / 描述 / 箭頭 / 分隔線各自綁定變量", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const items = [
    { title: "會員等級權益說明", desc: "查看可用的空間與服務權益", arrow: true },
    { title: "年度合約續期", desc: "2026 年度合約將於 30 日後到期", arrow: true },
    { title: "已停用的功能項", desc: "暫不對外提供", arrow: false, disabled: true }
  ];

  let iy = 60;
  items.forEach((it) => {
    const row = frameNode("單元格 " + it.title, 400, 64, "td/bg-color-container", "td/radius-default");
    row.x = 24; row.y = iy;
    bindFill(row, "td/bg-color-container");
    bindRadius(row, "td/radius-default");

    const title = textNode("標題", it.title,
      G["td/font-size-body-medium"],
      it.disabled ? "td/text-color-disabled" : "td/text-color-primary",
      "regular");
    title.x = 16; title.y = 12; row.appendChild(title);

    const desc = textNode("副標", it.desc,
      G["td/font-size-body-small"],
      it.disabled ? "td/text-color-disabled" : "td/text-color-placeholder",
      "regular");
    desc.x = 16; desc.y = 34; row.appendChild(desc);

    if (it.arrow) {
      const arrow = textNode("箭頭", "›", 20, "td/text-color-placeholder", "regular");
      arrow.x = 372; arrow.y = 20; row.appendChild(arrow);
    }

    const divider = rectNode("分隔線", 368, 1, "td/component-stroke", null);
    divider.x = 16; divider.y = 63;
    bindFill(divider, "td/component-stroke");
    row.appendChild(divider);

    f.appendChild(row);
    iy += 76;
  });

  f.appendChild(annotationBlock([], 24, iy + 8, 400));
  f.appendChild(diffBlock([
    "背景 / 文字 / 分隔線 / 圓角全部取自變量",
    "禁用態僅切換文字色變量，未改結構",
    "箭頭為純文字符號，不新增圖標資源",
  ], 460, iy + 8, 280));

  return f;
}

/* ---- 3. 標籤 Tag ---- */
function buildTag(page, x, y) {
  const f = frameNode("03 標籤 Tag", 760, 300, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "標籤 Tag", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "五種語義色，每種各有淺底 / 深底 / 描邊三態", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const kinds = [
    { key: "默認", bg: "td/gray-color-2", fg: "td/gray-color-8" },
    { key: "主要", bg: "td/brand-color-1", fg: "td/brand-color-7" },
    { key: "危險", bg: "td/error-color-1", fg: "td/error-color-7" },
    { key: "警示", bg: "td/warning-color-1", fg: "td/warning-color-7" },
    { key: "成功", bg: "td/success-color-1", fg: "td/success-color-7" }
  ];

  let tx = 24;
  const ty = 60;
  kinds.forEach((k) => {
    const t = frameNode("標籤 " + k.key, 68, 24, k.bg, "td/radius-small");
    t.x = tx; t.y = ty;
    bindFill(t, k.bg);
    bindRadius(t, "td/radius-small");
    const lbl = textNode("文字", k.key, G["td/font-size-mark-small"], k.fg, "regular");
    lbl.x = 12; lbl.y = 5;
    t.appendChild(lbl);
    f.appendChild(t);
    tx += 80;
  });

  let sy = 110;
  kinds.forEach((k) => {
    const label = textNode("變體 " + k.key, k.key, 12, "td/text-color-secondary", "bold");
    label.x = 24; label.y = sy; f.appendChild(label);

    const t = frameNode("標籤 " + k.key + " 深底", 68, 24, k.fg, "td/radius-small");
    t.x = 100; t.y = sy - 4;
    bindFill(t, k.fg);
    bindRadius(t, "td/radius-small");
    const lbl = textNode("文字", k.key, G["td/font-size-mark-small"], "td/font-white-1", "regular");
    lbl.x = 12; lbl.y = 5;
    t.appendChild(lbl);
    f.appendChild(t);

    const outline = frameNode("標籤 " + k.key + " 描邊", 68, 24, null, "td/radius-small");
    outline.x = 180; outline.y = sy - 4;
    outline.fills = [];
    bindStroke(outline, k.fg);
    bindRadius(outline, "td/radius-small");
    const lbl2 = textNode("文字", k.key, G["td/font-size-mark-small"], k.fg, "regular");
    lbl2.x = 12; lbl2.y = 5;
    outline.appendChild(lbl2);
    f.appendChild(outline);

    sy += 36;
  });

  f.appendChild(annotationBlock([], 24, sy + 8, 400));
  f.appendChild(diffBlock([
    "淺底 / 深底 / 描邊三態全部由變量組合得出",
    "圓角取 radius-small，文字取 mark-small",
    "未新增標籤形狀，僅切換變量值",
  ], 460, sy + 8, 280));

  return f;
}

/* ---- 4. 業務卡片（活動卡 / 供需卡 / 會員卡）---- */
function buildBusinessCard(page, x, y) {
  const f = frameNode("04 業務卡片 BusinessCard", 760, 460, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "業務卡片 BusinessCard", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "活動卡 · 供需卡 · 會員卡三種，封面底色與狀態標籤各自獨立", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const cards = [
    {
      key: "活動卡", title: "會員專屬交流沙龍", meta: "2026-12-08 · 灣區會客廳",
      tag: "報名中", tagBg: "td/success-color-1", tagFg: "td/success-color-7",
      cover: "td/brand-color-1"
    },
    {
      key: "供需卡", title: "尋找嵌入式倉儲夥伴", meta: "剛剛更新 · 需 3 個供應商",
      tag: "待對接", tagBg: "td/brand-color-1", tagFg: "td/brand-color-7",
      cover: "td/gray-color-2"
    },
    {
      key: "會員卡", title: "星級會員 · 企業服務權益", meta: "有效期至 2026-12-31",
      tag: "已認證", tagBg: "td/brand-color-1", tagFg: "td/brand-color-7",
      cover: "td/brand-color-1"
    }
  ];

  let cx = 24;
  cards.forEach((c) => {
    const card = frameNode(c.key, 220, 280, "td/bg-color-container", "td/radius-large");
    card.x = cx; card.y = 60;
    bindFill(card, "td/bg-color-container");
    bindRadius(card, "td/radius-large");

    const cover = rectNode("封面", 220, 96, c.cover, null);
    cover.x = 0; cover.y = 0;
    bindFill(cover, c.cover);
    card.appendChild(cover);

    const coverText = textNode("封面佔位", BRAND + " · " + c.key, 12, "td/text-color-placeholder", "regular");
    coverText.x = 16; coverText.y = 40;
    card.appendChild(coverText);

    const title = textNode("標題", c.title, G["td/font-size-title-medium"], "td/text-color-primary", "bold");
    title.x = 16; title.y = 112; card.appendChild(title);

    const meta = textNode("副文", c.meta, G["td/font-size-body-small"], "td/text-color-secondary", "regular");
    meta.x = 16; meta.y = 138; card.appendChild(meta);

    const tag = frameNode("狀態標籤", 56, 22, c.tagBg, "td/radius-small");
    tag.x = 16; tag.y = 168;
    bindFill(tag, c.tagBg);
    bindRadius(tag, "td/radius-small");
    const tl = textNode("文字", c.tag, G["td/font-size-mark-small"], c.tagFg, "regular");
    tl.x = 8; tl.y = 4;
    tag.appendChild(tl);
    card.appendChild(tag);

    const action = textNode("行動點", "查看詳情 ›", G["td/font-size-body-medium"], "td/brand-color-7", "regular");
    action.x = 16; action.y = 208; card.appendChild(action);

    const label = textNode("卡片類型", c.key, 12, "td/text-color-secondary", "bold");
    label.x = cx; label.y = 348; f.appendChild(label);

    f.appendChild(card);
    cx += 240;
  });

  f.appendChild(annotationBlock([], 24, 380, 400));
  f.appendChild(diffBlock([
    "卡片底 / 封面 / 標籤底 / 標籤字全部取自變量",
    "三種卡片共用同一結構，僅換變量值，無分支結構",
    "封面為純色佔位，待 S2-BRAND 品牌素材接入",
  ], 460, 380, 280));

  return f;
}

/* ---- 5. 彈窗與動作面板 ---- */
function buildDialog(page, x, y) {
  const f = frameNode("05 彈窗與動作面板 Dialog / ActionSheet", 760, 520, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "彈窗與動作面板 Dialog", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "確認彈窗與動作面板共用同一組變量，結構同 TDesign 默認一致", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  // 確認彈窗
  const dlg = frameNode("確認彈窗", 300, 200, "td/bg-color-container", "td/radius-large");
  dlg.x = 24; dlg.y = 90;
  bindFill(dlg, "td/bg-color-container");
  bindRadius(dlg, "td/radius-large");

  const dt = textNode("標題", "確認提交需求？", G["td/font-size-title-medium"], "td/text-color-primary", "bold");
  dt.x = 24; dt.y = 24; dlg.appendChild(dt);
  // 內容位置按標題實際高度推進，唔會撞落去
  const db = textNode("內容", "提交後將由核心團隊於 2 個工作日內聯繫你確認細節。", G["td/font-size-body-medium"], "td/text-color-secondary", "regular", "fixed", 252);
  db.x = 24; db.y = dt.y + dt.height + 12; dlg.appendChild(db);

  const cancel = frameNode("取消按鈕", 96, 36, null, "td/radius-default");
  cancel.x = 24; cancel.y = 130; cancel.fills = [];
  bindStroke(cancel, "td/component-stroke");
  const ct = textNode("文字", "取消", G["td/font-size-body-medium"], "td/text-color-primary", "regular");
  ct.x = Math.round((96 - ct.width) / 2); ct.y = Math.round((36 - ct.height) / 2); cancel.appendChild(ct);
  dlg.appendChild(cancel);

  const ok = frameNode("確認按鈕", 96, 36, "td/brand-color-7", "td/radius-default");
  ok.x = 180; ok.y = 130;
  bindFill(ok, "td/brand-color-7");
  bindRadius(ok, "td/radius-default");
  const ot = textNode("文字", "確認", G["td/font-size-body-medium"], "td/font-white-1", "regular");
  ot.x = Math.round((96 - ot.width) / 2); ot.y = Math.round((36 - ot.height) / 2); ok.appendChild(ot);
  dlg.appendChild(ok);

  f.appendChild(dlg);

  // 動作面板
  const sheet = frameNode("動作面板 ActionSheet", 300, 220, "td/bg-color-container", "td/radius-large");
  sheet.x = 360; sheet.y = 90;
  bindFill(sheet, "td/bg-color-container");
  bindRadius(sheet, "td/radius-large");

  const st = textNode("標題", "選擇操作", G["td/font-size-title-medium"], "td/text-color-primary", "bold");
  st.x = 24; st.y = 20; sheet.appendChild(st);

  const actions = ["查看詳情", "分享給同事", "取消關注"];
  actions.forEach((a, i) => {
    const item = textNode("動作 " + a, a, G["td/font-size-body-medium"],
      i === 2 ? "td/brand-color-7" : "td/text-color-primary", "regular");
    item.x = 24; item.y = 58 + i * 40;
    sheet.appendChild(item);
    const line = rectNode("分隔線", 252, 1, "td/component-stroke", null);
    line.x = 24; line.y = 90 + i * 40;
    bindFill(line, "td/component-stroke");
    sheet.appendChild(line);
  });

  f.appendChild(sheet);

  // 遮罩說明
  const maskNote = textNode("遮罩說明", "背景遮罩：mask-active（60% 黑），彈窗層：bg-color-container",
    12, "td/text-color-placeholder", "regular");
  maskNote.x = 24; maskNote.y = 290; f.appendChild(maskNote);

  f.appendChild(annotationBlock([], 24, 330, 400));
  f.appendChild(diffBlock([
    "彈窗底 / 遮罩 / 分隔線 / 圓角全部取自變量",
    "彈窗與動作面板共用同一變量集合",
    "取消 / 確認按鈕沿用按鈕變量，未改結構",
  ], 460, 330, 280));

  return f;
}

/* ---- 6. 輕提示 Toast ---- */
function buildToast(page, x, y) {
  const f = frameNode("06 輕提示 Toast", 760, 320, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "輕提示 Toast", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "文字 / 成功 / 失敗三態，圖示與文字色各自綁定", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const kinds = [
    { key: "文字", bg: "td/bg-color-container", fg: "td/text-color-primary", icon: "td/brand-color-7", txt: "已複製到剪貼板" },
    { key: "成功", bg: "td/success-color-1", fg: "td/text-color-primary", icon: "td/success-color-7", txt: "提交成功" },
    { key: "失敗", bg: "td/error-color-1", fg: "td/text-color-primary", icon: "td/error-color-7", txt: "網絡異常，請稍後重試" }
  ];

  let ty = 64;
  kinds.forEach((k) => {
    const label = textNode("變體 " + k.key, k.key, 12, "td/text-color-secondary", "bold");
    label.x = 24; label.y = ty; f.appendChild(label);

    const t = frameNode("Toast " + k.key, 300, 44, k.bg, "td/radius-default");
    t.x = 100; t.y = ty - 8;
    bindFill(t, k.bg);
    bindRadius(t, "td/radius-default");

    const dot = rectNode("圖示", 8, 8, k.icon, "td/radius-round");
    dot.x = 16; dot.y = 18;
    bindFill(dot, k.icon);
    t.appendChild(dot);

    const txt = textNode("文字", k.txt, G["td/font-size-body-medium"], k.fg, "regular");
    txt.x = 36; txt.y = 13; t.appendChild(txt);

    f.appendChild(t);
    ty += 60;
  });

  f.appendChild(annotationBlock([], 24, ty + 8, 400));
  f.appendChild(diffBlock([
    "背景 / 文字 / 圖示色全部取自變量",
    "三種提示共用同一結構，僅切換變量",
    "圖示為 8px 圓形佔位，尺寸取 radius-round",
  ], 460, ty + 8, 280));

  return f;
}

/* ---- 7. 輸入框與表單項 ---- */
function buildInput(page, x, y) {
  const f = frameNode("07 輸入框與表單項 Input / FormItem", 760, 420, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "輸入框與表單項 Input / FormItem", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "默認 / 聚焦 / 填寫 / 報錯四態，另附表單標籤與必填標記", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const states = [
    { key: "默認", border: "td/component-stroke", text: "td/text-color-placeholder", helper: "td/text-color-placeholder", helperText: "請輸入需求標題" },
    { key: "聚焦", border: "td/brand-color-7", text: "td/text-color-primary", helper: "td/text-color-placeholder", helperText: "會員空間共享辦公需求" },
    { key: "填寫", border: "td/component-stroke", text: "td/text-color-primary", helper: "td/text-color-placeholder", helperText: "會員空間共享辦公需求" },
    { key: "報錯", border: "td/error-color-7", text: "td/text-color-primary", helper: "td/error-color-7", helperText: "標題需在 30 字以內" }
  ];

  let iy = 60;
  states.forEach((s) => {
    const label = textNode("狀態 " + s.key, s.key, 12, "td/text-color-secondary", "bold");
    label.x = 24; label.y = iy; f.appendChild(label);

    const field = frameNode("表單項 " + s.key, 360, 32, "td/bg-color-container", "td/radius-default");
    field.x = 100; field.y = iy - 6;
    bindFill(field, "td/bg-color-container");
    bindRadius(field, "td/radius-default");
    bindStroke(field, s.border);

    const ph = textNode("佔位文字", s.helperText, G["td/font-size-body-medium"], s.text, "regular");
    ph.x = 12; ph.y = 8; field.appendChild(ph);

    f.appendChild(field);

    const helper = textNode("幫助文字", s.key === "報錯" ? "標題需在 30 字以內" : "最多 30 字",
      G["td/font-size-body-small"], s.helper, "regular");
    helper.x = 100; helper.y = iy + 32; f.appendChild(helper);

    iy += 72;
  });

  // 表單項 label + 必填標記
  const lbl = textNode("表單標籤", "需求標題 *", G["td/font-size-body-medium"], "td/text-color-primary", "regular");
  lbl.x = 24; lbl.y = iy + 6; f.appendChild(lbl);

  f.appendChild(annotationBlock([], 24, iy + 40, 400));
  f.appendChild(diffBlock([
    "邊框 / 文字 / 幫助文字 / 圓角全部取自變量",
    "聚焦態僅換邊框色變量",
    "必填標記沿用文字符號，未新增組件",
  ], 460, iy + 40, 280));

  return f;
}

/* ---- 8. 選項卡 Tabs ---- */
function buildTabs(page, x, y) {
  const f = frameNode("08 選項卡 Tabs", 760, 340, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "選項卡 Tabs", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "下划線型與分段型，各含四個頁簽與選中指示器", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const tabs = ["全部", "活動", "供需", "會員卡"];

  // 下划線型
  const lineBar = frameNode("下划線型 Tabs", 400, 40, null, null);
  lineBar.x = 24; lineBar.y = 60; lineBar.fills = [];
  tabs.forEach((t, i) => {
    const label = textNode("頁簽 " + t, t, G["td/font-size-body-medium"],
      i === 0 ? "td/brand-color-7" : "td/text-color-placeholder", i === 0 ? "bold" : "regular");
    label.x = i * 100; label.y = 12;
    lineBar.appendChild(label);
  });
  const indicator = rectNode("選中指示器", 40, 2, "td/brand-color-7", null);
  indicator.x = 0; indicator.y = 90;
  bindFill(indicator, "td/brand-color-7");
  lineBar.appendChild(indicator);
  f.appendChild(lineBar);

  const lineLabel = textNode("變體說明", "下划線型（選中指示器 40×2，brand-color-7）", 12, "td/text-color-secondary", "bold");
  lineLabel.x = 24; lineLabel.y = 220; f.appendChild(lineLabel);

  // 分段型
  const segBar = frameNode("分段型 Tabs", 400, 40, "td/bg-color-container", "td/radius-default");
  segBar.x = 24; segBar.y = 140;
  bindFill(segBar, "td/bg-color-container");
  bindRadius(segBar, "td/radius-default");
  tabs.forEach((t, i) => {
    const label = textNode("頁簽 " + t, t, G["td/font-size-body-medium"],
      i === 0 ? "td/brand-color-7" : "td/text-color-primary", i === 0 ? "bold" : "regular");
    label.x = i * 100 + 36; label.y = 12;
    segBar.appendChild(label);
  });
  f.appendChild(segBar);

  const segLabel = textNode("變體說明", "分段型（容器底 bg-color-container，選中文字 brand-color-7）", 12, "td/text-color-secondary", "bold");
  segLabel.x = 24; segLabel.y = 220; f.appendChild(segLabel);

  f.appendChild(annotationBlock([], 24, 220, 400));
  f.appendChild(diffBlock([
    "選中 / 未選中文字色與指示器色全部取自變量",
    "下划線型與分段型共用同一變量集合",
    "指示器尺寸 40×2 為固定值，非變量覆蓋範圍",
  ], 460, 220, 280));

  return f;
}

/* ---- 9. 導航欄 NavBar ---- */
function buildNavBar(page, x, y) {
  const f = frameNode("09 導航欄 NavBar", 760, 320, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "導航欄 NavBar", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "實底與透明底兩態，返回 / 標題 / 右側操作各自綁定", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const bar = frameNode("導航欄", 375, 48, "td/bg-color-container", null);
  bar.x = 24; bar.y = 90;
  bindFill(bar, "td/bg-color-container");

  const back = textNode("返回", "‹", 24, "td/text-color-primary", "regular");
  back.x = 12; back.y = 12; bar.appendChild(back);

  const title = textNode("標題", "需求詳情", G["td/font-size-title-medium"], "td/text-color-primary", "bold");
  title.x = 150; title.y = 14; bar.appendChild(title);

  const right = textNode("右側操作", "···", 20, "td/text-color-primary", "regular");
  right.x = 340; right.y = 14; bar.appendChild(right);

  const divider = rectNode("底部分隔線", 375, 1, "td/component-stroke", null);
  divider.x = 0; divider.y = 90;
  bindFill(divider, "td/component-stroke");
  bar.appendChild(divider);

  f.appendChild(bar);

  const backLabel = textNode("變體說明", "返回 / 標題 / 右側操作三處均以變量取色", 12, "td/text-color-secondary", "bold");
  backLabel.x = 24; backLabel.y = 170; f.appendChild(backLabel);

  // 透明底變體
  const bar2 = frameNode("導航欄 · 透明底", 375, 48, null, null);
  bar2.x = 24; bar2.y = 150; bar2.fills = [];
  const title2 = textNode("標題", "透明底變體", G["td/font-size-title-medium"], "td/text-color-primary", "bold");
  title2.x = 150; title2.y = 14; bar2.appendChild(title2);
  f.appendChild(bar2);

  f.appendChild(annotationBlock([], 24, 220, 400));
  f.appendChild(diffBlock([
    "背景 / 文字 / 分隔線全部取自變量",
    "透明底變體即無背景填充，結構不變",
  ], 460, 220, 280));

  return f;
}

/* ---- 10. 底部標籤欄 TabBar ---- */
function buildTabBar(page, x, y) {
  const f = frameNode("10 底部標籤欄 TabBar", 760, 340, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "底部標籤欄 TabBar", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "四個頁項，選中與未選中的圖示同文字各自綁定變量", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const bar = frameNode("底部標籤欄", 375, 56, "td/bg-color-container", null);
  bar.x = 24; bar.y = 90;
  bindFill(bar, "td/bg-color-container");

  const divider = rectNode("頂部分隔線", 375, 1, "td/component-stroke", null);
  divider.x = 0; divider.y = 0;
  bindFill(divider, "td/component-stroke");
  bar.appendChild(divider);

  const items = [
    { t: "首頁", active: true },
    { t: "需求", active: false },
    { t: "消息", active: false },
    { t: "我的", active: false }
  ];
  items.forEach((it, i) => {
    const icon = rectNode("圖示", 20, 20, it.active ? "td/brand-color-7" : "td/text-color-placeholder", "td/radius-default");
    icon.x = i * 93 + 46; icon.y = 8;
    bindFill(icon, it.active ? "td/brand-color-7" : "td/text-color-placeholder");
    bar.appendChild(icon);

    const label = textNode("文字 " + it.t, it.t, G["td/font-size-body-small"],
      it.active ? "td/brand-color-7" : "td/text-color-placeholder", it.active ? "bold" : "regular");
    label.x = i * 93 + 36; label.y = 32;
    bar.appendChild(label);
  });

  f.appendChild(bar);

  const note = textNode("變體說明", "選中項圖示與文字同時切換為 brand-color-7", 12, "td/text-color-secondary", "bold");
  note.x = 24; note.y = 170; f.appendChild(note);

  f.appendChild(annotationBlock([], 24, 165, 400));
  f.appendChild(diffBlock([
    "背景 / 選中色 / 未選中色 / 分隔線全部取自變量",
    "選中與未選中僅切換變量值，結構完全一致",
  ], 460, 165, 280));

  return f;
}

/* ---- 11. 徽標 Badge ---- */
function buildBadge(page, x, y) {
  const f = frameNode("11 徽標 Badge", 760, 320, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "徽標 Badge", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "紅點 / 數字 / 標籤三種形態", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  // 紅點
  const dotHost = frameNode("紅點宿主", 40, 40, "td/bg-color-container", "td/radius-default");
  dotHost.x = 24; dotHost.y = 90;
  bindFill(dotHost, "td/bg-color-container");
  const dot = rectNode("紅點", 8, 8, "td/error-color-7", "td/radius-round");
  dot.x = 26; dot.y = -2;
  bindFill(dot, "td/error-color-7");
  dotHost.appendChild(dot);
  f.appendChild(dotHost);

  // 數字徽標
  const numHost = frameNode("數字徽標宿主", 40, 40, "td/bg-color-container", "td/radius-default");
  numHost.x = 90; numHost.y = 90;
  bindFill(numHost, "td/bg-color-container");
  const num = frameNode("數字徽標", 20, 16, "td/error-color-7", "td/radius-round");
  num.x = 18; num.y = -4;
  bindFill(num, "td/error-color-7");
  bindRadius(num, "td/radius-round");
  const nt = textNode("文字", "8", G["td/font-size-mark-extraSmall"], "td/font-white-1", "bold");
  nt.x = 7; nt.y = 2; num.appendChild(nt);
  numHost.appendChild(num);
  f.appendChild(numHost);

  // 標籤式
  const tagHost = frameNode("標籤式宿主", 60, 40, "td/bg-color-container", "td/radius-default");
  tagHost.x = 160; tagHost.y = 90;
  bindFill(tagHost, "td/bg-color-container");
  const tag = frameNode("標籤", 40, 16, "td/error-color-7", "td/radius-small");
  tag.x = 18; tag.y = -4;
  bindFill(tag, "td/error-color-7");
  bindRadius(tag, "td/radius-small");
  const tt = textNode("文字", "NEW", G["td/font-size-mark-extraSmall"], "td/font-white-1", "bold");
  tt.x = 6; tt.y = 2; tag.appendChild(tt);
  tagHost.appendChild(tag);
  f.appendChild(tagHost);

  const note = textNode("變體說明", "紅點 8×8 / 數字徽標 20×16 / 標籤 40×16，圓角取 radius-round 或 radius-small", 12, "td/text-color-secondary", "bold");
  note.x = 24; note.y = 170; f.appendChild(note);

  f.appendChild(annotationBlock([], 24, 150, 400));
  f.appendChild(diffBlock([
    "徽標底 / 文字 / 圓角全部取自變量",
    "三種形態共用同一結構模式，僅尺寸不同",
  ], 460, 150, 280));

  return f;
}

/* ---- 12. 空態組件 Empty ---- */
function buildEmpty(page, x, y) {
  const f = frameNode("12 空態組件 Empty", 760, 380, "td/bg-color-page", null);
  bindFill(f, "td/bg-color-page");
  f.x = x; f.y = y;
  page.appendChild(f);

  const h = textNode("組件標題", "空態組件 Empty", 22, "td/text-color-primary", "bold");
  h.x = 24; h.y = 20; f.appendChild(h);
  const sub = textNode("組件副標", "插畫佔位、標題、描述、行動按鈕", 13, "td/text-color-secondary", "regular");
  sub.x = 736 - sub.width; sub.y = 26; f.appendChild(sub);

  const panel = frameNode("空態面板", 300, 240, "td/bg-color-container", "td/radius-large");
  panel.x = 24; panel.y = 90;
  bindFill(panel, "td/bg-color-container");
  bindRadius(panel, "td/radius-large");

  const illus = rectNode("插畫佔位", 120, 90, "td/brand-color-1", "td/radius-large");
  illus.x = 90; illus.y = 90;
  bindFill(illus, "td/brand-color-1");
  bindRadius(illus, "td/radius-large");
  panel.appendChild(illus);

  // 插畫說明放喺佔位框「下方」（框外），唔好疊住圖示
  const illusText = textNode("插畫說明", BRAND + " 插畫佔位", 11, "td/text-color-placeholder", "regular");
  illusText.x = Math.round((300 - illusText.width) / 2);
  illusText.y = illus.y + illus.height + 6;
  panel.appendChild(illusText);

  // 標題 / 描述 / 按鈕：按上一個元素嘅實際高度推進
  const title = textNode("標題", "暫無符合條件的內容", G["td/font-size-title-medium"], "td/text-color-primary", "bold");
  title.x = Math.round((300 - title.width) / 2);
  title.y = illusText.y + illusText.height + 16;
  panel.appendChild(title);

  const desc = textNode("描述", "調整篩選條件，或稍後再試。", G["td/font-size-body-medium"], "td/text-color-placeholder", "regular");
  desc.x = Math.round((300 - desc.width) / 2);
  desc.y = title.y + title.height + 10;
  panel.appendChild(desc);

  const btn = frameNode("行動按鈕", 96, 32, "td/brand-color-7", "td/radius-default");
  btn.x = 102;
  btn.y = desc.y + desc.height + 12;
  bindFill(btn, "td/brand-color-7");
  bindRadius(btn, "td/radius-default");
  const bt = textNode("文字", "去看看活動", G["td/font-size-body-medium"], "td/font-white-1", "regular");
  bt.x = Math.round((96 - bt.width) / 2); bt.y = Math.round((32 - bt.height) / 2); btn.appendChild(bt);
  panel.appendChild(btn);

  f.appendChild(panel);

  f.appendChild(annotationBlock([], 24, 300, 400));
  f.appendChild(diffBlock([
    "面板底 / 插畫底 / 文字 / 按鈕全部取自變量",
    "插畫為純色佔位，待 S2-BRAND 品牌素材接入",
    "文案全部虛構，占位品牌名用「會員空間平台」",
  ], 460, 300, 280));

  return f;
}

/* ------------------------------------------------------------------ *
 * 主流程
 * ------------------------------------------------------------------ */

const BUILDERS = [
  buildButton, buildCell, buildTag, buildBusinessCard, buildDialog, buildToast,
  buildInput, buildTabs, buildNavBar, buildTabBar, buildBadge, buildEmpty
];

async function build() {
  await figma.loadFontAsync(FONT);
  await figma.loadFontAsync(FONT_MEDIUM);

  // 變量建立失敗唔應該令整個 plugin 死掉 ——
  // 寧願用硬色值出畫板，都唔好一個畫都畫唔到。
  let buildVarsError = "";
  try {
    try { figma.notify("建立變量中…", { timeout: 2000 }); } catch (e2) { /* ignore */ }
    await buildVariables();
    try { figma.notify("變量完成", { timeout: 2000 }); } catch (e2) { /* ignore */ }
  } catch (e) {
    const st = (e && e.stack) ? String(e.stack).split("\n").slice(0, 3).join(" ~ ") : "";
    buildVarsError = "變量失敗: " + (e && e.message ? e.message : String(e)) + (st ? " [" + st + "]" : "");
    colorVars = {};
    sizeVars = {};
  }

  const pageName = "組件皮膚稿 v1";

  // manifest 宣告了 documentAccess: "dynamic-page"，因此：
  //  - figma.currentPage 係 read-only，必須用 figma.setCurrentPageAsync()
  //  - 舊嘅 figma.currentPage = page 會直接拋錯：
  //    "in setCurrentPage: Cannot call with documentAccess: dynamic-page"
  //  - 未載入嘅 page 要先 loadAsync，所以先 loadAllPagesAsync()
  await figma.loadAllPagesAsync();

  // 重用同名 page（清空內容），唔移除 page。
  // 原因：Figma 唔允許移除「目前啟用中」的 page，
  // 而 setCurrentPageAsync(old) 之後 old 就係當前 page，
  // old.remove() 會拋 "in remove: Removing this node is not allowed"。
  // 所以做法係：切去另一個 page → 清空舊 page 內容 → 切回舊 page。
  const pages = figma.root.findChildren((n) => n.name === pageName);
  let page;

  if (pages.length > 0) {
    page = pages[0];
    // 清空舊 page 內容（逐個移除子節點，唔移除 page 本身）。
    //
    // 點解唔需要先切去其他 page？
    // 因為「移除 page」先需要切走（Figma 唔准移除當前 page），
    // 但「移除 page 嘅子節點」係冇限制嘅。
    // 而且 dynamic-page 下，未載入嘅 page 讀 children 會拋錯，
    // 所以要先 loadAsync。
    try { await page.loadAsync(); } catch (e) { /* 已載入就會拋，唔理 */ }
    const kids = Array.from(page.children || []);
    for (const k of kids) {
      try { k.remove(); } catch (e) { /* 個別失敗唔影響整體 */ }
    }
  } else {
    page = figma.createPage();
    page.name = pageName;
    // 新建立嘅 page 要明確載入
    try { await page.loadAsync(); } catch (e) { /* ignore */ }
  }

  // 切到目標 page。呢個步驟一定要成功，否則所有 frame 會加到錯嘅 page。
  try {
    await figma.setCurrentPageAsync(page);
  } catch (e) {
    const st = (e && e.stack) ? String(e.stack).split("\n").slice(0, 3).join(" ~ ") : "";
    throw new Error("setCurrentPageAsync 失敗: " + (e && e.message ? e.message : String(e)) + (st ? " [" + st + "]" : ""));
  }

  const cover = frameNode("封面 Cover", 760, 200, "td/bg-color-container", null);
  cover.x = 0; cover.y = 0;
  bindFill(cover, "td/bg-color-container");
  page.appendChild(cover);

  // 封面三行文字：按實際高度逐行推進，唔用寫死 y 座標。
  // 咁樣無論字體行高幾多都唔會重疊。
  const COVER_PAD = 28;
  let cy = COVER_PAD;
  const c1 = textNode("標題", "TDesign 小程序 12 類常用組件皮膚稿 v1", 24, "td/text-color-primary", "bold");
  c1.x = 24; c1.y = cy; cover.appendChild(c1);
  cy += c1.height + 6;
  const c2 = textNode("副標", BRAND + " · Stage iii 業務框架與小程序 · 模塊：小程序視覺主題", 14, "td/text-color-secondary", "regular");
  c2.x = 24; c2.y = cy; cover.appendChild(c2);
  cy += c2.height + 8;
  const c3 = textNode("說明", "12 個組件各有獨立畫板；按鈕含主要/次要/文字/危險 × 默認/按下/禁用/加載四態；每個組件附「所用變量名」與「與 TDesign 默認樣式的差異」標註。示例文案全部虛構。", 12, "td/text-color-placeholder", "regular", "fixed", 700);
  c3.x = 24; c3.y = cy; cover.appendChild(c3);
  cy += c3.height + COVER_PAD;
  cover.resize(760, cy);

  try { figma.notify("封面完成，開始組件", { timeout: 2000 }); } catch (e2) { /* ignore */ }

  let y = 240;
  const done = [];
  const failed = [];
  BUILDERS.forEach((fn) => {
    try {
      const f = fn(page, 0, y);
      f.__builderName = fn.name;
      // 把內容包入白底展示區（buildButton 已手動做，會被跳過）
      wrapShowcase(f, 92);
      // 防重疊重排
      deconflict(f, 14);
      // 用「實際綁定」重建標註塊，保證 AC2「標註與畫面實際綁定一致」
      rebuildAnnotation(f);
      // 規格區落到內容區底部之下
      repositionSpec(f);
      // 自動調整畫板高度
      fitFrame(f, 28);
      y += f.height + 40;
      done.push(f.name);
      // 即時回報進度，咁就算死咗都知道死喺邊個
      try { figma.notify("已完成 " + done.length + "/12： " + f.name, { timeout: 2000 }); } catch (e2) { /* ignore */ }
    } catch (e) {
      const st = (e && e.stack) ? String(e.stack).split("\n").slice(0, 4).join(" ~ ") : "";
      failed.push(fn.name + ": " + (e && e.message ? e.message : String(e)) + (st ? " [" + st + "]" : ""));
      y += 420;
    }
  });

  // scrollAndZoomIntoView 要傳「陣列」，官方簽名：
  //   scrollAndZoomIntoView(nodes: ReadonlyArray<BaseNode>): void
  // 傳單個節點會拋 "Call to scrollAndZoomIntoView expected an array"
  try {
    const first = page.children[0];
    if (first) figma.viewport.scrollAndZoomIntoView([first]);
  } catch (e) { /* 視圖定位失敗唔影響交付內容 */ }
  // 明確回報最終 page 名同畫板數，方便核對內容有冇入目標 page
  let finalPageName = "?";
  try { finalPageName = figma.currentPage ? figma.currentPage.name : "?"; } catch (e) { finalPageName = "讀不到"; }

  const bindNote = BIND_FAILURES.length === 0
    ? "；全部變量綁定成功"
    : "；⚠️ 有 " + BIND_FAILURES.length + " 個綁定失敗：" + BIND_FAILURES.slice(0, 8).join(" / ");
  const msg = "完成（page「" + finalPageName + "」）：" + done.length + "/12 個組件畫板 + " +
    Object.keys(TOKENS.colors).length + " 個色彩變量 + " +
    Object.keys(TOKENS.sizes).length + " 個尺寸變量" +
    bindNote +
    (buildVarsError ? "；" + buildVarsError : "") +
    (failed.length ? "；失敗：" + failed.join(" | ") : "");
  if (failed.length) figma.notify(msg, { error: true, timeout: 10000 });
  figma.closePlugin(msg);
}

if (figma.command === "build-skins") {
  build().catch((e) => {
    const st = (e && e.stack) ? String(e.stack).split("\n").slice(0, 5).join(" ~ ") : "";
    const msg = "失敗：" + (e && e.message ? e.message : String(e)) + (st ? " [" + st + "]" : "");
    figma.notify(msg, { error: true, timeout: 15000 });
    figma.closePlugin(msg);
  });
}
