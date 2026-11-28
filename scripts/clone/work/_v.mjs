import fs from 'fs';
for (const s of process.argv.slice(2)) { const j=JSON.parse(fs.readFileSync(`scripts/clone/work/${s}.compact.json`,'utf8'));
console.log('##',s,j.categorySlug,'|',j.mainKeyword);
for(const i of j.items) console.log(i.asin,i.brand,'|',i.title.slice(0,110),'|',i.priceTier.split(' ')[0],i.underCap,'|',(i.features||[]).map(f=>f.slice(0,90)).join(' ~ '),'| hero:',i.imageUrl.slice(-30));
}
