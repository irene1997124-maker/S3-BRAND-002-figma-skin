const { calls } = require('./mock2.js');
const fs=require('fs'), vm=require('vm');
const figma=global.figma; figma.command='build-skins';
const ctx={figma,console,setTimeout,Promise,require}; ctx.globalThis=ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.env.HOME+'/clawhunt_figma_skin/plugin/code.js','utf8'),ctx,{filename:'code.js'});
setTimeout(()=>{
  const V=figma.variables.vars;
  const allPages=figma.root.findChildren(()=>true);
  const frames=[]; allPages.forEach(pg=>(pg.children||[]).forEach(c=>{ if(c.type==='FRAME' && /^\d\d /.test(c.name)) frames.push(c); }));
  const pages=figma.root.findChildren(()=>true);
  let pass=0, fail=[];
  const chk=(c,l)=>{ if(c) pass++; else fail.push(l); };

  chk(V.filter(v=>v.type==='COLOR').length===125,'125 COLOR 變量');
  chk(V.filter(v=>v.type==='FLOAT').length===64,'64 FLOAT 變量');
  chk(V.every(v=>Object.keys(v.valuesByMode).length>0),'所有變量有值');
  // alpha 全部合法
  let badAlpha=0;
  V.filter(v=>v.type==='COLOR').forEach(v=>{ const val=v.valuesByMode['M1'];
    if(val.a!==undefined && (val.a<0||val.a>1)) { badAlpha++; console.log('  ❌ alpha 越界:',v.name,val.a); } });
  chk(badAlpha===0,'所有 alpha 喺 0-1');
  chk(frames.length===12,'12 個組件畫板');
  chk(pages.length===1,'1 個 page');
  // 按鈕 16 實例
  const btn=frames.find(f=>f.name.startsWith('01'));
  const allKids=[]; (function walk(n){ (n.children||[]).forEach(c=>{ allKids.push(c); walk(c); }); })(btn);
  const inst=allKids.filter(c=>c.type==='FRAME'&&c.name.includes(' · '));
  chk(inst.length===16,'按鈕 16 實例');
  chk(new Set(inst.map(c=>c.name.split(' · ')[0])).size===4,'按鈕 4 變體');
  chk(new Set(inst.map(c=>c.name.split(' · ')[1])).size===4,'按鈕 4 態');
  // 每畫板標註
  frames.forEach(f=>{
    const a=f.children.find(c=>c.name==='變量標註');
    const d=f.children.find(c=>c.name==='與 TDesign 默認樣式的差異說明');
    chk(!!a&&a.children.filter(c=>c.name.startsWith('變量 ')).length>0, f.name+' 有變量標註');
    chk(!!d&&d.children.filter(c=>c.name.startsWith('差異 ')).length>0, f.name+' 有差異說明');
  });
  // 標註引用嘅變量全部存在
  const names=new Set(V.map(v=>v.name));
  let bad=0;
  frames.forEach(f=>{ const a=f.children.find(c=>c.name==='變量標註'); if(!a) return;
    a.children.filter(c=>c.name.startsWith('變量 ')).forEach(c=>{ const nm=c.characters.replace('· ','');
      if(!names.has(nm)){bad++;console.log('  ❌ 引用不存在變量:',nm);} }); });
  chk(bad===0,'標註引用全部真實存在');
  // 零未綁定（文字型按鈕刻意留白）
  let raw=0, rawNames={};
  const walk=n=>{ if(Array.isArray(n.fills)&&n.fills.length) n.fills.forEach(p=>{ if(!p.boundVariables){raw++;rawNames[n.name]=(rawNames[n.name]||0)+1;} });
    (n.children||[]).forEach(walk); };
  frames.forEach(walk);
  const intentional=Object.entries(rawNames).filter(([k])=>!k.startsWith('文字 · '));
  chk(intentional.length===0,'除文字型按鈕外全部綁定變量');
  if(intentional.length) console.log('  未綁:',JSON.stringify(intentional));

  console.log('\n=== 最終審計 ===');
  console.log('通過', pass, '項 |', fail.length? '失敗: '+fail.join(', ') : '✅ 全部通過');
  console.log('變量:', calls.createVariable, '| 綁定:', calls.setBoundVariable, '+', calls.setBoundVariableForPaint);
}, 900);
