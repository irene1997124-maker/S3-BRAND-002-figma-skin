const { calls } = require('./mock2.js');
const fs=require('fs'), vm=require('vm');
const figma=global.figma; figma.command='build-skins';
const ctx={figma,console,setTimeout,Promise,require}; ctx.globalThis=ctx;
vm.createContext(ctx);
let code = fs.readFileSync(process.env.HOME+'/clawhunt_figma_skin/plugin/code.js','utf8');
code = code.replace('async function build() {', 'globalThis.__build = async function build() {');
code = code.replace(/if \(figma\.command === "build-skins"\) \{[\s\S]*$/, '');
vm.runInContext(code, ctx, {filename:'code.js'});
(async()=>{
  await ctx.__build(); await new Promise(r=>setTimeout(r,300));
  const page = figma.root.findChildren(n=>n.name==='組件皮膚稿 v1')[0];
  const boards = [];
  page.children.forEach(f=>{
    if(!/^\d\d/.test(f.name)) return;
    const ann = f.children.find(c=>c.name==='變量標註');
    const annIds = new Set(ann?[ann.id]:[]);
    const bound = new Set();
    const all=[];
    const walk=(n)=>{
      if(annIds.has(n.id)) return;
      if(n.name==='變量標註'||n.name==='與 TDesign 默認樣式的差異說明') return;
      const bv = n.boundVariables||{};
      Object.keys(bv).forEach(k=>{ const v=bv[k]; (Array.isArray(v)?v:[v]).forEach(x=>{ if(x&&x.name) bound.add(x.name); }); });
      (n.children||[]).forEach(c=>{ all.push(c); walk(c); });
    };
    walk(f);
    const btnInst = all.filter(c=>c.type==='FRAME'&&c.name.includes(' · '));
    const variants = [...new Set(btnInst.map(c=>c.name.split(' · ')[0]))];
    const states = [...new Set(btnInst.map(c=>c.name.split(' · ')[1]))];
    boards.push({
      name: f.name,
      buttonCount: btnInst.length,
      variants, states,
      boundVars: [...bound].sort(),
      markedVars: ann ? ann.children.filter(c=>c.name.startsWith('變量 ')).map(c=>c.characters.replace('· ','')).sort() : [],
    });
  });
  console.log(JSON.stringify({boards}, null, 1));
})();
