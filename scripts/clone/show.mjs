import fs from 'fs';
for (const s of process.argv.slice(2)) {
  const d = JSON.parse(fs.readFileSync(s + '.compact.json', 'utf8'));
  console.log('== ' + s + ' | ' + d.mainKeyword + ' | ' + d.categorySlug);
  for (const i of d.items) console.log(`${i.asin}|${i.brand}|cap:${i.underCap}|${i.priceTier.split(' ')[0]}|${i.title.slice(0,140)}|${i.features.map(f=>f.slice(0,110)).join(' ;; ')}`);
}
