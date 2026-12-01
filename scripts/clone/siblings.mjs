// Prints the product lineups of ALREADY PUBLISHED guides that are siblings of each
// candidate slug, so the writer prompt can carry them (r21 lesson 1: writers cannot
// see data/guides/, so every over-threshold lineup overlap was new guide vs live guide).
//
// A sibling = a live guide whose normalised token set overlaps the candidate's by
// >= MIN (default 0.6) after dropping "best-", a trailing "under-N" tier, plurals
// and stop words. For each sibling it lists the ASINs and product names.
//
// Usage: node scripts/clone/siblings.mjs scripts/clone/list-r22.txt [minOverlap]

import { readFileSync, readdirSync, existsSync } from "fs";

const DIR = "data/guides/";
const [listFile, minArg] = process.argv.slice(2);
const MIN = Number(minArg) || 0.6;
if (!listFile || !existsSync(listFile)) {
  console.error("usage: node scripts/clone/siblings.mjs <slug list file> [minOverlap]");
  process.exit(1);
}

const STOP = new Set(["for", "the", "a", "an", "with", "and", "in", "of", "to", "your", "living", "room", "rooms", "home", "best"]);

function tokens(slug) {
  return new Set(
    slug
      .replace(/^best-/, "")
      .replace(/-under-\d+$/, "")
      .split("-")
      .map((w) => w.replace(/ies$/, "y").replace(/sses$/, "ss").replace(/s$/, ""))
      .filter((w) => w && !STOP.has(w) && !/^\d+$/.test(w))
  );
}

function overlap(a, b) {
  let shared = 0;
  for (const x of a) if (b.has(x)) shared++;
  return shared / Math.min(a.size, b.size);
}

const live = [];
for (const f of readdirSync(DIR).filter((f) => f.endsWith(".ts"))) {
  const slug = f.replace(/\.ts$/, "");
  const src = readFileSync(DIR + f, "utf-8");
  // Products are one object per line: { id: "ASIN", rank: 1, badge: "...", name: "..." }
  const rows = [...src.matchAll(/\bid: "([A-Z0-9]{10})"[^\n]*?\bname: "((?:[^"\\]|\\.)*)"/g)];
  const asins = rows.map((m) => m[1]);
  const names = rows.map((m) => m[2]);
  if (!asins.length) {
    const fromUrl = [...src.matchAll(/amazonUrl: "https:\/\/www\.amazon\.com\/dp\/([A-Z0-9]{10})/g)].map((m) => m[1]);
    live.push({ slug, tok: tokens(slug), names: [], asins: fromUrl });
    continue;
  }
  live.push({ slug, tok: tokens(slug), names, asins });
}

const candidates = readFileSync(listFile, "utf-8").split(/\s+/).filter(Boolean);
for (const slug of candidates) {
  const tok = tokens(slug);
  const sibs = live
    .filter((g) => g.slug !== slug && overlap(tok, g.tok) >= MIN && g.asins.length)
    .map((g) => ({ ...g, score: overlap(tok, g.tok) }))
    .sort((a, b) => b.score - a.score);
  console.log(`\n## ${slug}`);
  if (!sibs.length) {
    console.log("(no live sibling guide)");
    continue;
  }
  for (const g of sibs) {
    console.log(`- LIVE ${g.slug} (${g.asins.length} products)`);
    g.asins.forEach((a, i) => console.log(`    ${a}  ${g.names[i] || ""}`));
  }
}
