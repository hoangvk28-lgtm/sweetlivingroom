# Plan: next 500 best guides (rounds 15 to 24)

Written 2026-11-29. Topic list: `scripts/clone/plan-500.tsv`
(slug, category, mainKeyword, kind, wave). 242 budget + 258 niche.

## Why these topics
- **Budget (242):** a price tier ("under-N") for a product whose general guide is
  already live and has no tier at that price yet. Tiers were picked so they do
  not sit right next to a live sibling (no under-250 beside under-200 and
  under-300). Buying intent is explicit and competition lower than the head term.
- **Niche (258):** style (boho, japandi, farmhouse, mid-century, industrial,
  rattan, fluted), need (sofas for dogs, back pain, tall or short people, seniors,
  hearing impaired TV speakers), feature (with storage, LED, USB, remote, doors,
  wheels), size or room fit (high ceilings, small spaces, sectionals, dining
  rooms) and colour (rugs). Each one names a product the shopper can buy on
  Amazon, so it has an affiliate path.
- Every slug passed `neardup.mjs` with no exact collision against data/guides.ts,
  info-topics.tsv and source-index.json (skips included). Its NEAR hits are the
  parent guide, which is the intended relation.

## Coverage
| Category | Budget | Niche |
|---|---|---|
| sofas-seating | 65 | 48 |
| storage-media | 46 | 50 |
| electronics (TV, audio, air comfort) | 44 | 37 |
| rugs-flooring (incl. floor care) | 23 | 31 |
| lighting | 26 | 34 |
| decor-styling (mirrors, art, curtains, plants, vases) | 31 | 45 |
| decor-textiles | 7 | 13 |

## Waves
Waves r15 to r23: 25 budget + 25 niche each, mixed across categories.
r24: 17 budget + 25 niche. 8 spare niche topics refill waves that lose slugs at
prefilter. Each wave = 1 round = 2 Sonnet writers of ~25 (rows of a wave are
sorted by category, so a head/tail split keeps clusters together).

## Per wave (coordinator)
1. `git pull`, rerun `neardup.mjs` on the wave (rounds may have been published
   elsewhere in between).
2. Add the wave's rows to source-index.json as `todo`, then
   `SLUGS_FILE=<wave list> node scripts/clone/next-batch.mjs 50`, compact, prefilter.
3. Drop topics prefilter or the writer finds thin; pull a spare.
4. Writers per docs/AGENT-WRITER-PLAYBOOK.md section 5. Niche style topics need
   products that really are that style; colour rugs need that colour as the
   dominant field, not an accent.
5. Register, `lineup-overlap.mjs` (pairs at 0.5+ need one side reshuffled when
   they target the same intent), tsc, lint, build, greps, commit, push after
   approval, IndexNow.

## Risks
- Thin Amazon pools for very specific niches (barrister bookcases, art TVs,
  mother-daughter lamps, colour rugs at 9x12). Expect 5 to 10 percent skips.
- High tiers (tvs-under-2000, massage-chairs-under-3000, sectionals-under-1500)
  must lead with items in the upper band, or they copy the lower tier.
- Same-product clusters across a style and a budget guide (e.g. farmhouse
  coffee tables vs coffee-tables-under-200): check lineup overlap every wave.
