// Generates budget-tier candidates ("<parent>-under-N") from each live parent's real price pool.
// Usage: node scripts/clone/plan-tiers.mjs <out.tsv>   (see docs/rounds/PLAN-500B.md)
import fs from "fs";
import { isJunk } from "./junk.mjs";
const noun=(p)=>{const w=p.replace(/-(for|with|under|that|to|of)-.*$/,"").split("-").pop().replace(/ies$/,"y").replace(/(ches|shes|xes)$/,m=>m.slice(0,-2)).replace(/s$/,"");return new RegExp(w.slice(0,Math.max(4,w.length-1)),"i");};
const W="scripts/clone/work";
const L=[20,25,30,40,50,75,100,150,200,250,300,400,500,600,700,800,1000,1200,1500,2000,2500,3000];
const live=fs.readdirSync("data/guides").map(f=>f.replace(/\.ts$/,""));
const idx=JSON.parse(fs.readFileSync("scripts/clone/source-index.json","utf8"));
const taken=new Set([...live,...idx.map(r=>r.slug)]);
const cat={};for(const r of idx)cat[r.slug]=r.category;
// category from data/guides.ts entries
const gts=fs.readFileSync("data/guides.ts","utf8");
for(const m of gts.matchAll(/slug:\s*"([^"]+)"[\s\S]{0,400}?category(?:Slug)?:\s*"([^"]+)"/g)) cat[m[1]]??=m[2];
const tiersOf={};for(const s of taken){const m=s.match(/^(.*)-under-(\d+)$/);if(m)(tiersOf[m[1]]??=[]).push(+m[2]);}
const parents=live.filter(s=>s.startsWith("best-")&&!/-under-\d+$/.test(s)&&!/^best-budget-/.test(s));
const out=[];
for(const p of parents){
  const f=`${W}/${p}.input.json`; if(!fs.existsSync(f))continue;
  const d=JSON.parse(fs.readFileSync(f,"utf8"));
  const nre=noun(p);const P=[...(d.picks||[]),...(d.candidates||[])].filter(i=>!isJunk(i.title||"")&&nre.test(i.title||"")).map(i=>parseFloat(String(i.price_internal_only||"").replace(/[^0-9.]/g,""))).filter(x=>x>0);
  if(P.length<8)continue;
  const ex=(tiersOf[p]||[]).map(t=>L.indexOf(t)).filter(i=>i>=0);
  const exRaw=tiersOf[p]||[];
  const cands=[];
  L.forEach((c,i)=>{
    const under=P.filter(x=>x<=c).length, over=P.length-under;
    if(under<6||over<2)return;
    if(ex.some(j=>Math.abs(j-i)<=1))return;
    if(exRaw.some(t=>t>=c*0.75&&t<=c*1.34))return;
    cands.push({c,i,under,frac:under/P.length});
  });
  // prefer frac near 0.5, pick up to 2 non-adjacent
  cands.sort((a,b)=>Math.abs(a.frac-0.5)-Math.abs(b.frac-0.5));
  const chosen=[];
  for(const x of cands){if(chosen.length>=2)break;if(chosen.some(y=>Math.abs(y.i-x.i)<=1))continue;chosen.push(x);}
  for(const x of chosen){
    const slug=`${p}-under-${x.c}`; if(taken.has(slug))continue;
    out.push([slug,cat[p]||"?",`${p.replace(/^best-/,"").replace(/-/g," ")} under ${x.c}`,"budget",x.under,P.length].join("\t"));
  }
}
fs.writeFileSync(process.argv[2],out.join("\n")+"\n");
console.log(out.length);
