// 更嚴格嘅 mock：模擬 Figma 真實限制
const calls = { createFrame:0, createText:0, createRectangle:0, createVariable:0, setBoundVariable:0, setBoundVariableForPaint:0, setValueForMode:0 };
let idSeq=0;
class Node {
  constructor(type){ this.type=type; this.id=(++idSeq)+':'+idSeq; this.name=''; this.children=[]; this.fills=[]; this.strokes=[];
    this.x=0; this.y=0; this.width=100; this.height=30; this.cornerRadius=0; this.opacity=1;
    this._fontSize=12; this._chars=''; this.fontName={family:'Inter',style:'Regular'};
    this._textAutoResize='HEIGHT'; this.clipsContent=false; this.visible=true; this.strokeWeight=0; this._b={}; this.parent=null; this.removed=false; this._recalc(); }
  set characters(v){ this._chars=v; this._recalc(); }
  get textAutoResize(){ return this._textAutoResize; }
  set textAutoResize(v){ this._textAutoResize=v; this._recalc(); }
  get characters(){ return this._chars||''; }
  get fontSize(){ return this._fontSize; }
  set fontSize(v){ this._fontSize=v; this._recalc(); }
  resize(w,h){ if(typeof w!=='number'||typeof h!=='number') throw new Error('resize 參數非法: '+w+','+h);
    this.width=w; this.height=h; this._recalc(); return this; }
  _recalc(){
    if(this.type!=='TEXT') return;
    const s=this.characters||'';
    // 中日韓字元約 fontSize 闊，ASCII 約 0.55×
    let units=0;
    for(const ch of s){ units += /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(ch) ? 1 : 0.55; }
    const natural = units * (this._fontSize||12);
    if(this.textAutoResize==='NONE'){
      // 固定寬度（clip / fixed-with-NONE）：按寬度換行計行數
      const perLine = Math.max(1, Math.floor((this.width||natural)/(this._fontSize||12)));
      const lines = Math.max(1, Math.ceil(units/perLine));
      this.height = lines * Math.ceil((this._fontSize||12)*1.5);
    } else {
      // HEIGHT / WIDTH_AND_HEIGHT：寬度自然（唔換行），高度一行
      this.width = natural;
      this.height = Math.ceil((this._fontSize||12)*1.5);
    }
  }
  appendChild(c){
    if(!c) throw new Error('appendChild(null)');
    // 真實 Figma：appendChild 會自動將節點由舊 parent 移除
    // （一個節點只可以有一個 parent）。mock 之前漏咗呢步，
    // 令同一節點同時出現喺兩個 parent，令審計見到假重疊。
    if (c.parent && c.parent.children) {
      const i = c.parent.children.indexOf(c);
      if (i >= 0) c.parent.children.splice(i, 1);
    }
    this.children.push(c); c.parent=this; return c;
  }
  remove(){
    // 模擬 Figma：唔准移除目前啟用中的 page
    if (this.type==='PAGE' && global.figma._currentPage===this) {
      throw new Error('in remove: Removing this node is not allowed');
    }
    this.removed = true;
    if (this.parent && this.parent.children) {
      const i = this.parent.children.indexOf(this);
      if (i>=0) this.parent.children.splice(i,1);
    }
  }
  setBoundVariable(f,v){ if(!v) throw new Error('setBoundVariable 收到 null variable: '+f);
    // 嚴格：只准官方 VariableBindableNodeField / VariableBindableTextField 內嘅欄位
    // 注意：topLeftRadius 等 per-corner 欄位唔存在於 Figma Plugin API（CornerMixin 只有 cornerRadius + cornerSmoothing）
    const ALLOWED = new Set(['height','width','characters','itemSpacing','paddingLeft','paddingRight','paddingTop','paddingBottom','visible','cornerRadius','minWidth','maxWidth','minHeight','maxHeight','counterAxisSpacing','strokeWeight','strokeTopWeight','strokeRightWeight','strokeBottomWeight','strokeLeftWeight','opacity','gridRowGap','gridColumnGap','fontFamily','fontSize','fontStyle','fontWeight','letterSpacing','lineHeight','paragraphSpacing','paragraphIndent','paragraphSpacingIndent']);
    if(!ALLOWED.has(f)) throw new Error('不支援的綁定欄位（唔存在於 Figma Plugin API）: '+f);
    this._b[f]={type:'VARIABLE_ALIAS',id:v.id,variableId:v.id,name:v.name}; calls.setBoundVariable++; }
  get boundVariables(){
    const out = Object.assign({}, this._b);
    // 由 fills / strokes 上嘅 paint 綁定推導出 color alias
    const colors = {};
    const collect=(arr,key)=>{
      (arr||[]).forEach(p=>{ if(p && p.__boundVar) colors[key]={type:'VARIABLE_ALIAS',id:'v:'+p.__boundVar,name:p.__boundVar}; });
    };
    collect(this.fills,'fills'); collect(this.strokes,'strokes');
    if(colors.fills) out.fills = colors.fills;
    if(colors.strokes) out.strokes = colors.strokes;
    return out;
  }
}
const docNode = {
  children: [],
  findChildren(cb){ return (this.children||[]).filter(cb); },
};
global.figma = {
  root: docNode,
  _currentPage: null,
  get currentPage(){ return this._currentPage; },
  set currentPage(v){ const e=new Error('in setCurrentPage: Cannot call with documentAccess: dynamic-page. Use figma.setCurrentPageAsync instead.');
    console.log('>>> currentPage setter 被觸發, stack:\n' + new Error().stack.split('\n').slice(1,5).join('\n'));
    throw e; },
  viewport:{scrollAndZoomIntoView(nodes){ if(!Array.isArray(nodes)) throw new Error('Call to scrollAndZoomIntoView expected an array'); }},
  loadFontAsync: async (f)=>{ if(!f||!f.family) throw new Error('bad font'); },
  loadAllPagesAsync: async ()=>{ calls.loadAllPages=(calls.loadAllPages||0)+1; },
  setCurrentPageAsync: async (p)=>{ if(!p) throw new Error('setCurrentPageAsync(null)');
    if(!p.type || p.type!=='PAGE') throw new Error('setCurrentPageAsync 收到非 PAGE: '+p.type);
    global.figma._currentPage = p; calls.setCurrentPage=(calls.setCurrentPage||0)+1; },
  notify(m){ console.log('[notify]',m); },
  closePlugin(m){ console.log('[close]',m); global.__msg=m; },
  createFrame(){ calls.createFrame++; const n=new Node('FRAME'); return n; },
  createText(){ calls.createText++; return new Node('TEXT'); },
  createRectangle(){ calls.createRectangle++; return new Node('RECTANGLE'); },
  createPage(){ const p=new Node('PAGE'); p.parent=global.figma.root; global.figma.root.children.push(p); return p; },
  variables:{
    collections:[], vars:[],
    async getLocalVariableCollectionsAsync(){ return this.collections; },
    async getLocalVariablesAsync(){ return this.vars; },
    createVariableCollection(name){ const c={id:'C'+(++idSeq),name,defaultModeId:'M1',modes:[{modeId:'M1',name:'Mode 1'}]}; this.collections.push(c); return c; },
    createVariable(name,coll,type){ const v={id:'V'+(++idSeq),name,type,variableCollectionId:coll.id,valuesByMode:{},
      setValueForMode(mode,val){ if(val===undefined||val===null) throw new Error('setValueForMode 值非法: '+name);
        if(type==='COLOR'){ const ch=['r','g','b','a']; for(const c of ch){ const v2=val[c]; if(v2!==undefined && (typeof v2!=='number'||v2<0||v2>1)) throw new Error('COLOR 欄位越界 '+c+': '+name+' '+JSON.stringify(val)); } if(typeof val.r!=='number') throw new Error('COLOR 缺 r: '+name); }
        if(type==='FLOAT'&&(typeof val!=='number'||val<=0)) throw new Error('FLOAT 值非法: '+name+' '+val);
        this.valuesByMode[mode]=val; calls.setValueForMode++; }}; this.vars.push(v); calls.createVariable++; return v; },
    setBoundVariableForPaint(paint,field,v){ if(field!=='color') throw new Error("Invalid enum value. Expected 'color' got "+field);
      if(!v) throw new Error('null variable');
      // 記錄 paint 上嘅綁定（用於審核實際綁定）—— 要加喺返回嘅 bound 上
      paint.__boundVar = v.name;
      const bound = {type:'SOLID', color: paint.color, boundVariables:{color:{type:'VARIABLE_ALIAS',id:v.id}}};
      if (paint.opacity !== undefined) bound.opacity = paint.opacity;
      // 模擬 Figma：bound paint 係 frozen，改 opacity 會拋 "in opacity: 'opacity' is read-only"
      Object.defineProperty(bound, 'opacity', {
        get(){ return this._op; },
        set(val){ throw new Error("in opacity: 'opacity' is read-only"); },
        configurable: true,
      });
      Object.defineProperty(bound, '_op', { value: paint.opacity, writable: true, enumerable: false });
      bound.__boundVar = v.name;
      calls.setBoundVariableForPaint++; return bound; },
  },
};
module.exports={calls};
