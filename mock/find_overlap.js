const { calls } = require('./mock2.js');
const fs=require('fs'), vm=require('vm');
const figma=global.figma; figma.command='build-skins';
const ctx={figma,console,setTimeout,Promise,require}; ctx.globalThis=ctx;
vm.createContext(ctx);
let code = fs.readFileSync(process.env.HOME+'/clawhunt_figma_skin/plugin/code.js','utf8');
code = code.replace('async function build() {', 'globalThis.__build = async function build() {');
code = code.replace(/if \(figma\.command === "build-skins"\) \{[\s\S]*$/, '');
vm.runInContext(code, ctx, {filename:'code.js'});
(async ()=>{
  await ctx.__build();
  await new Promise(r=>setTimeout(r,300));
  const page = figma.root.findChildren(n=>n.name==='組件皮膚稿 v1')[0];
  console.log('=== 所有畫板 y 座標 ===');
  page.children.forEach(f=>console.log(`  ${f.name.padEnd(40)} y=${f.y} h=${f.height} bottom=${f.y+f.height}`));
  // 搵所有 text 節點，重疊檢查（同一 page 上，跨畫板）
  const all=[];
  const walk=(n,ox,oy,owner)=>{
    const x=ox+(n.x||0), y=oy+(n.y||0);
    if(n.type==='TEXT') all.push({name:n.name, text:(n.characters||'').slice(0,28), x, y, w:n.width, h:n.height, owner});
    (n.children||[]).forEach(c=>walk(c,x,y,owner));
  };
  page.children.forEach(f=>walk(f,0,0,f.name));
  console.log('\n=== 文字重疊（跨畫板 + 同畫板）===');
  for(let i=0;i<all.length;i++) for(let j=i+1;j<all.length;j++){
    const a=all[i], b=all[j];
    const ov = a.x < b.x+b.w-2 && b.x < a.x+a.w-2 && a.y < b.y+b.h-2 && b.y < a.y+a.h-2;
    if(ov) console.log(`  ❌ "${a.text}" [${a.owner}] ↔ "${b.text}" [${b.owner}]`);
  }
})();
