# Next rounds brief

## RESUME 2026-11-21 (round 4, 58 best guides)

- Round 3 (100 best guides) published in 9255fe0.
- Round 4 topics: `scripts/clone/list-r4.tsv` (60 picked, near-dup checked). Stage A done (`.compact.json` exist, do NOT rerun). Dropped before writing: best-decorative-throw-pillows (lineup is pillow inserts), best-memory-foam-rugs (overlaps washable rugs); both `skip` in source-index.
- Writers (Sonnet, background): A = `scripts/clone/list-r4-A.txt` (29), B = `scripts/clone/list-r4-B.txt` (29). Skips in `scripts/clone/work/skips-r4-{A,B}.txt`.
- Unfinished slugs:
  `for s in $(cat scripts/clone/list-r4.txt); do [ -f data/guides/$s.ts ] || echo $s; done`
- Remaining: relaunch writers on unfinished slugs if needed; register (`node scripts/register-dynamic-guide.mjs <slugs>` + `node scripts/register-new-guides.mjs <slugs>`); lineup overlap check; tsc, lint, build, dash/price grep, 404 check; report; push on approval.


## DONE 2026-11-21 (round 3, 100 best guides)

- Round 2 (40 best guides) published in cce8890.
- Round 3 topics: `scripts/clone/list-r3.txt` (100 slugs, near-dup checked against data/guides.ts, info topics and earlier skips). Stage A done (`.compact.json` exist, do NOT rerun Stage A).
- Writers (Sonnet, background): A = `scripts/clone/list-r3-A.txt` (48, sofas/rugs/lighting), B = `scripts/clone/list-r3-B.txt` (52, storage/media/decor). Skips logged in `scripts/clone/work/skips-r3-{A,B}.txt`.
- Brief now has step 3b: per-slug competitor scan (1 WebSearch, snippets only) into `docs/research/serp-<cluster>.md`.
- Unfinished slugs:
  `for s in $(cat scripts/clone/list-r3.txt); do [ -f data/guides/$s.ts ] || echo $s; done`
- Remaining coordinator steps: relaunch writers on unfinished slugs if a session died; register (`node scripts/register-dynamic-guide.mjs <slugs>` + `node scripts/register-new-guides.mjs <slugs>`); lineup overlap check; tsc, lint, build, dash/price grep, 404 check; report to user; push only on approval.

## RESUME 2026-11-23 (round 5, 61 best guides)

- Round 4 (58 best guides) published in 48338da. Round 5 is NOT yet committed or pushed.
- Round 5 topics: `scripts/clone/list-r5.tsv` (62 picked). `source-index.json` had no `todo`
  rows left, so the 62 were appended as new rows. Stage A is DONE for all of them
  (`.compact.json` exist, do NOT rerun Stage A).
- Near-dup check: new `node scripts/clone/neardup.mjs <list.tsv>` implements section 4c
  (strip `best-`, singularise, drop stop words, sort, plus token overlap) against
  `data/guides.ts`, `docs/info-topics.tsv` and every `source-index.json` row including
  `skip`. 8 candidates were dropped before Stage A: best-sofa-slipcovers,
  best-bean-bag-chairs, best-rug-grippers, best-throw-pillow-covers and best-cord-covers
  collided with earlier `skip` rows; best-tufted-rugs duplicated best-hand-tufted-rugs;
  best-shoe-storage-benches is entryway furniture; best-replacement-sofa-cushions is in
  the replacement-part family that was already skipped.
- Writers (Sonnet, background): A = `scripts/clone/list-r5-A.txt` (32, all audit ok),
  B = `scripts/clone/list-r5-B.txt` (30, 29 audit ok). Cost was about 17.5k tokens per
  guide for both writers.
- Skipped: best-bluetooth-transmitters-for-tv, only 2 distinct on-topic products after
  the one allowed extra search (`scripts/clone/work/skips-r5-B.txt`).
- All 61 built guides are registered in both `data/dynamic-guides-registry.ts` and
  `data/guides.ts` (443 guides, registry and files and guides.ts all agree).
- Gates run: `npx tsc --noEmit` 0 errors (after removing a stray empty string in the
  `howToChoose` cards of best-coasters.ts), `npm run lint` 0 errors and 4 warnings,
  no dashes, no `$` figures, no bracket ad copy in `data/guides/`. `npm run build` was
  started at handoff; confirm `Compiled successfully` and `Finished TypeScript` before
  pushing.
- Unfinished slugs:
  `for s in $(cat scripts/clone/list-r5.txt); do [ -f data/guides/$s.ts ] || echo $s; done`
- Remaining: confirm the build, run the 404 check from CLAUDE.md section 5, report, push
  on approval.

### Demo slugs sourced but not written

`scripts/clone/list-r5-demo.txt` holds 5 audience-qualifier slugs with Stage A done.
Only `best-sofas-for-cat-owners` was written (by the coordinator, as a cost experiment)
and it is registered and audit ok. The other four have `.compact.json` and no spec:
best-rugs-for-dog-owners, best-recliners-for-tall-people, best-rugs-for-high-traffic-areas,
best-accent-chairs-for-small-spaces.

### Findings worth carrying forward

1. **Audience-qualifier keywords source badly.** Stage A on "sofa for cat owners" returned
   cat couches and dog beds, because Amazon reads the audience word as the product. Give
   these slugs product-type queries (`boucle sofa 3 seater`, `top grain leather sofa`) via
   `scripts/clone/search.mjs` before writing. `junk.mjs` now has a PET_FURNITURE phrase
   list for this; it flags none of the 1,719 published product names.
2. **`junk.mjs` had a bare `/\bfilament\b/`** for 3D printing stock, which silently
   dropped real Edison filament bulbs. Now tied to the printing materials.
3. **`scripts/register-new-guides.mjs` could not run**: it imported `data/guides/<slug>.ts`
   directly, which needs a TypeScript loader this repo's Node does not have. It now parses
   the generated file instead. Its hardcoded author was also changed to Elena Hart.
4. **`author: "James Miller"` on 238 rows of `data/guides.ts` is dead data**, not a live
   bug. There is no such entry in `data/authors.ts`, but a full build was checked and the
   string appears on zero pages: all 449 built guides link to `/author/elena-hart`, so the
   rendered byline does not come from that field. Worth tidying for consistency, nothing
   more. `scripts/register-new-guides.mjs` now writes Elena Hart so new rows stay clean.
5. **Writing a guide at the coordinator instead of a Sonnet writer cost roughly twice the
   tokens at a much higher per-token price**, almost all of it spent converging on the
   3,000 to 3,800 word window. Writers aim just over the floor (3,001 to 3,094) and land
   first time; the coordinator aimed near 3,800 and needed nine `finish.mjs` runs.
   Keep the writer-agent split.

## RESUME 2026-11-25 (round 7, 59 best guides) - built and committed locally, NOT pushed

- Rounds 1 to 6 published through 2d0520e. Round 7 is committed locally only.
- Theme (user instruction): competitive niche long-tails plus price-intent keywords.
  18 `-under-N` budget guides and 41 qualifier niches (materials, styles, sizes).
  User explicitly chose numeric caps in slug and title over "budget/cheap" wording;
  `selfcheck.mjs` already allowed exactly the slug's cap and nothing else, so there is
  no conflict with CLAUDE.md section 3.
- Topics: `scripts/clone/list-r7.tsv` / `.txt` (60). Stage A DONE for all, do not rerun.
- Dropped before writing after eyeballing lineups: best-camelback-sofas (1 to 2 real
  camelback items, the rest sleepers and house paint), best-apartment-size-sofas
  (generic small sectionals, overlaps the published small-space guides). Both `skip`.
  Replaced by best-fluted-coffee-tables and best-arched-bookshelves, both clean.
- Near-dup check dropped best-curtain-liners (only 2 items in Stage A) and
  best-furniture-sliders (already a `skip` row); replaced by best-stain-resistant-rugs
  and best-low-profile-tv-stands.
- Writer: ONE Sonnet agent over all 60 in a continuous run, about 937k agent tokens.
- Skipped by the writer: best-led-light-bars (keyword resolves to truck light bars),
  reason in `scripts/clone/work/skips-r7.txt`, row set to `skip`.
- Two coordinator fix rounds sent back to the same agent (cheap, it kept its context):
  10 specs failed `audit-guides.mjs` on "intro has spec numbers" (the audit allows at
  most ONE spec figure in introParagraphs; selfcheck does not check this, so writers
  keep hitting it). Worth adding to the brief. Also de-overlapped
  best-accent-chairs-under-200, which shared 3 of 5 picks with best-accent-chairs.
- Gates all green: 59/59 `finish.mjs` ok/built/audit ok, `lineup-overlap.mjs` shows no
  round-7 pair at or above 0.5, `npx tsc --noEmit` 0 errors, `npm run lint` 0 errors
  (4 pre-existing warnings), `npx next build` Compiled successfully + Finished
  TypeScript, 571 static pages, 1617 files in out/, asset 404 check clean, no dashes,
  no brackets, and the only dollar figures in round-7 guides are the slugs' own caps.
- Registry, files and data/guides.ts all agree: 532 guides.
- Remaining: push on the user's explicit approval only.

## RESUME 2026-11-25b (round 8, 54 of 60 done) - pushed

Round 8 part B: 34 of the 40 slugs in `scripts/clone/list-r8-B.txt` are written,
registered and pushed together with the earlier 20 (commit 75e8581, which had never
reached origin). Total guides in both registries: 586.

Gates at push time: tsc 0 errors, lint 0 errors (4 pre-existing warnings), build
Compiled successfully + Finished TypeScript, 1776 pages under out/guide, asset 404
check clean, no em/en dashes and no dollar figures in any of the 34 new guide files.

### Remaining 6 (Stage A already done, do NOT rerun it)
best-fabric-protector-sprays, best-wood-furniture-polish, best-sleeper-sofa-mattresses,
best-faux-fur-throw-blankets, best-velvet-ottomans, best-rotating-bookshelves

Each already has `scripts/clone/work/<slug>.compact.json` with 7 to 14 real on-topic
items, and its `source-index.json` row is `inprogress`. Never rerun next-batch.mjs or
compact.mjs for them. Leave the sofa-bed "support board" item out of the
best-sleeper-sofa-mattresses lineup, it is the only off-topic entry in the set.

List unfinished slugs:
  for s in $(cat scripts/clone/list-r8-B.txt); do [ -f data/guides/$s.ts ] || echo $s; done

New research files written this round and reusable: `docs/research/cleaning.md`
(covers the two polish/protector slugs) and `docs/research/record-care.md`.
So the 6 leftovers need ZERO new web searches.

### Confirmed again this round
One Sonnet writer, one continuous run, reusing docs/research/serp-*.md instead of
searching per slug: 34 guides, 2 new cluster research files, zero audit failures and
zero coordinator fix cycles. The intro rule (max one spec number with a unit, no
model/bulb codes, no brand names in introParagraphs) belongs in the writer prompt.

## RESUME 2026-11-25 (round 8, 20 of 60 done) - committed locally, NOT pushed

Round 7 (59 guides) is pushed as 4e9712c and pinged to IndexNow. Round 8 was cut to
20 guides because the session neared its limit; the user will run the remaining 40 on
a new account.

### Done (20, lines 1 to 20 of scripts/clone/list-r8-A.txt)
best-sectionals-under-500, best-loveseats-under-300, best-accent-chairs-under-100,
best-ottomans-under-100, best-side-tables-under-100, best-coffee-tables-under-100,
best-tv-stands-under-100, best-area-rugs-under-50, best-curtains-under-100,
best-wall-art-under-50, best-floor-lamps-under-50, best-soundbars-under-100,
best-projectors-under-500, best-tvs-under-500, best-massage-chairs-under-1000,
best-electric-fireplaces-under-300, best-low-profile-sofas,
best-english-roll-arm-sofas (only 4 products, all that exist on topic),
best-down-filled-sofas, best-sofas-with-storage.
All registered in both registries (552 guides). Gates green: audit ok on all 20,
tsc 0 errors, lint 0 errors (4 pre-existing warnings), build Compiled successfully +
Finished TypeScript, 1657 files in out/, asset 404 check clean, no dashes, no brackets,
only the slugs' own caps as dollar figures, lineup-overlap has no round-8 pair at 0.5.

### Remaining (40) - STAGE A IS ALREADY DONE, DO NOT RERUN IT
`scripts/clone/list-r8-B.txt` holds all 40 in order. Every one has a
`scripts/clone/work/<slug>.compact.json`. The `source-index.json` rows are already
`inprogress`. Running Stage A again would waste Amazon API calls and change nothing.

Unfinished slugs:
  for s in $(cat scripts/clone/list-r8-B.txt); do [ -f data/guides/$s.ts ] || echo $s; done

### Findings from round 8 worth carrying forward

1. **A cap number that doubles as a spec number poisons Stage A.** Dropped before
   writing: best-recliners-under-1000 (Amazon returned 1000 lb lazy susans and 1000 N
   actuators, 4 items, no chairs) and best-bookshelves-under-200 ("200 lbs per shelf"
   kits, 3 items under cap, plus a book). Check a cap against common load ratings
   before adding it. best-hooked-rugs was dropped too: all 2x3 accent mats.
   Replacements with clean lineups: best-faux-fur-throw-blankets, best-velvet-ottomans,
   best-rotating-bookshelves (all three are in list-r8-B.txt).
2. **One WebSearch per cluster instead of per slug cost nothing in quality.** The
   writer did ZERO new searches for these 20, reusing docs/research/serp-*.md from
   rounds 3 to 7, and every guide passed audit. Round 7 spent 60 searches on this.
   Cost: round 7 about 16k agent tokens per guide, round 8 about 16k with no searches.
3. **Put the intro rule in the writer prompt.** Round 7 lost 10 coordinator fix cycles
   to `audit-guides.mjs` rejecting intros with more than one spec figure, a model code
   or a brand name; `selfcheck.mjs` does not check this. Round 8's prompt stated the
   rule and had zero intro failures. Better still: add the check to selfcheck.mjs.
4. **Having the writer run `finish.mjs` itself, not just selfcheck**, removed the
   coordinator's rework loop entirely.

## RESUME 2026-11-26 (round 9, 78 of 78 done) - committed locally, NOT pushed

Commit 807fd51. 72 new topics plus the 6 leftovers from round 8. Both registries
now hold 664 guides. One Sonnet writer, one continuous run, zero new web searches
(reused docs/research/serp-*.md), zero skipped slugs, one coordinator fix cycle
(best-sherpa-blankets lineup overlapped best-throw-blankets at 0.50).

Gates at commit time: tsc 0 errors, lint 0 errors (4 pre-existing warnings), build
Compiled successfully + Finished TypeScript, 2010 pages under out/guide, asset 404
check clean, no em/en dashes, no dollar figures, no \x08 in the 78 new guide files.
lineup-overlap: 4 pairs at or above 0.5, all pre-existing, none from round 9.

### Still to do
- Push 807fd51 after the user approves, then ping IndexNow (scripts/indexnow.mjs).
- best-sherpa-blankets ships with 4 products: the compact pool had only colour and
  size variants of one Bedsure line beyond the overlapping ASINs.
- best-sleeper-sofa-mattresses ships with 6 products (the "support board" item was
  dropped as off topic).

### Findings worth carrying forward
1. **Check the lineup, not just the slug, for thin pools.** Eyeballing titles after
   compact dropped 8 of the 80 round-9 candidates before any writing: 4 had fewer
   than 5 items, and 4 returned the wrong product entirely (best-shelf-dividers
   returned closet organizers, best-under-sofa-storage returned under-bed bins,
   best-wall-washer-lights returned stage lights, best-chair-pads returned office
   seat cushions). Those 8 are marked skip in source-index.json.
2. Colour and size modifiers on a saturated head term (area rugs, coffee tables,
   side tables, pendant lights) are the cheapest remaining long-tail supply: all
   trip neardup as NEAR against the parent slug, which is expected and fine.
3. Round 9 cost about 200k agent tokens for 78 guides with zero web searches, in
   line with round 8.

## RESUME 2026-11-29 (rounds 17 + 18) - committed locally, NOT pushed

r17: 47 of 50 published (skips in scripts/clone/skip-r17-b.txt: jute-rugs-under-200,
recliners-under-700, swivel-chairs-under-500). Lineup fixes: table-lamps-under-200,
knitted-throw-blankets, sheer-curtains-under-50 reshuffled to 0.25 or below.
r18: 46 of 50 published (skips in scripts/clone/skip-r18-coord.txt: waterproof-couch-blankets,
chandeliers-under-500 before writing; subwoofers-under-200 and av-receivers-under-1000
dropped after writing for 1.00 and 0.75 lineup overlap, files kept in scripts/clone/work/_dropped).
Registries hold 1020 guides. Gates: tsc 0, lint 0 errors, build Compiled successfully +
Finished TypeScript, asset 404 clean, no dashes, no stray dollar figures.

### Still to do
- Push after the user approves, then IndexNow (scripts/indexnow.mjs).
- Next wave: r19 rows in scripts/clone/plan-500.tsv.

### Findings
1. Writers drafting at 3,000 land short; draft at about 3,300.
2. A cap that matches a spec number (500 vs 500LM) poisons Stage A again.
3. Thin budget tiers duplicate the next tier up; check overlap before writing, not after.

## RESUME 2026-11-29 (round 19) - committed locally, NOT pushed

r19: 47 of 50 published. Skips before writing in scripts/clone/skip-r19-coord.txt
(oversized-chairs-under-500, club-chairs-under-500: cap matched 500 lbs load ratings;
record-players-under-500: pool was stands only). best-robot-vacuums-under-500 was
finished by the coordinator (draft landed at 2,924 words, FAQ answers extended).
Registries hold 1068 guides. source-index rows for r19 marked done/skip.
Gates: tsc 0, lint 0 errors, build Compiled successfully + Finished TypeScript,
asset 404 clean, no dashes, dollar figures only the slugs' own caps.
lineup-overlap: r19 pairs top out at 0.50, none above.

### Still to do
- Push r17, r18 and r19 after the user approves, then IndexNow (scripts/indexnow.mjs).
- Next wave: r20 rows in scripts/clone/plan-500.tsv.

## RESUME 2026-11-29 (round 20) - committed locally, NOT pushed

r20: 41 of 50 published, two Sonnet writers (A 20, B 23), zero writer skips.
Skips in scripts/clone/skip-r20-coord.txt: 7 before writing (thin or poisoned pools:
lamp-shades-under-30, universal-remotes-for-seniors, entertainment-centers-under-500,
artificial-trees-under-200, string-lights-under-20, lounge-chairs-under-500,
media-consoles-under-1000) and 2 after writing for lineup overlap
(himalayan-salt-lamps-under-30 0.75, smart-light-bulbs-under-30 0.67; files in
scripts/clone/work/_dropped). Registries hold 1109 guides.
Gates: tsc 0, lint 0 errors, build Compiled successfully + Finished TypeScript,
asset 404 clean, no dashes, dollar figures only the slugs' own caps.

### Still to do
- Push after the user approves, then `node scripts/indexnow.mjs --diff 0ba3253`.
- Next wave: r21 rows in scripts/clone/plan-500.tsv.

### Findings
1. Sub-$30 tiers of small items (salt lamps, smart bulbs) copy the parent guide;
   run lineup-overlap against the parent BEFORE writing.
2. Writer B drafts landed at about 2,700 words; push the target to about 3,600.
3. introParagraphs must not name a brand that starts a product name; "IPX7 ratings"
   trips the rating regex (use the singular).

## RESUME 2026-11-30 (round 21, 48 of 50) - committed locally, NOT pushed

Wave r21 of docs/rounds/PLAN-500.md. Topics: `scripts/clone/list-r21.tsv` / `.txt`.
Stage A is DONE for all of them, do NOT rerun next-batch.mjs or compact.mjs.
Two Sonnet writers per docs/AGENT-WRITER-PLAYBOOK.md section 3:
A = `scripts/clone/list-r21-A.txt` (25: chairs, recliners, shelving, TV stands, rugs),
B = `scripts/clone/list-r21-B.txt` (25: air purifiers, air comfort, ceiling fans,
lighting, wall decor, candles, window treatments). Both registries hold 1156 guides.

### Dropped (2, reasons in scripts/clone/skip-r21-coord.txt and skip-r21-b.txt)
- best-air-purifiers-under-300: dropped BEFORE writing. Pool topped out at $169.98,
  so the tier did not separate from best-air-purifiers-under-50; pool overlap was
  0.70 with under-50 and 0.70 with for-smoke. Replaced by the spare
  best-toy-storage-cabinets, which sourced clean.
- best-smart-displays-under-100: writer B skip, pool held zero smart displays
  (smartwatches, phones, a soundbar, voltage protectors, a baby monitor screen).
- best-ladder-shelves-under-50: dropped AFTER writing. Only 5 distinct under-cap
  products in the pool (two ASINs are the same Lavish Home shelf) and 3 of them are
  the live best-ladder-shelves-under-100 lineup, so 0.60 could not be reshuffled
  below 0.5. Spec kept in `scripts/clone/work/_dropped`.

### Coordinator fix cycle (one, sent back to both writers, they kept their context)
Four r21 pairs were above 0.5 against ALREADY PUBLISHED siblings:
floating-shelves-under-100 vs under-50 (0.75 to 0.25), smart-light-switches-under-50
vs the parent (0.67 to 0.33), wall-clocks-under-100 vs under-50 (0.60 to 0.17), and
ladder-shelves-under-50 (dropped). After the fix every r21 pair tops out at exactly
0.50; 59 pairs at or above 0.5 site-wide, the rest pre-existing.

### Gates at commit time
tsc 0 errors, lint 0 errors (4 pre-existing warnings), `npx next build`
Compiled successfully + Finished TypeScript, 1195 static pages generated,
12366 files in out/, all 48 new pages present in out/guide, asset 404 check clean,
no em/en dashes, no brackets, no testing claims, no rating schema, meta lengths ok,
and the only dollar figures are the slugs' own caps.

### Still to do
- Push after the user approves, then `node scripts/indexnow.mjs --diff 857c822`.
- Next wave: r22 rows in scripts/clone/plan-500.tsv.

### Findings worth carrying forward
1. **The writer prompt must carry the lineups of the already published siblings,
   not just a carve within the round.** Writers cannot see data/guides/, so all four
   over-threshold pairs this round were new guide vs live guide. Generate the live
   sibling lineups for every candidate slug at Stage A and paste them in.
2. **Run lineup-overlap against live siblings BEFORE writing, not after.** The
   ladder-shelves topic would have been dropped at zero writing cost; instead it cost
   a full article.
3. `node scripts/clone/compact.mjs --all` returned a different item count than
   compacting a single slug (cuddle-chairs: 4 items vs 13 on a rerun). Compact the
   round's own slug list explicitly, then eyeball counts.
4. Prices live in `price_internal_only`, and `compact.mjs` strips it, leaving only
   `underCap` and `priceTier`. Judge a cap-poisoned pool from the input.json, not the
   compact file, or a real tier looks fake.
5. First drafts still land short: writer A had 20 of 25 under the 3,000 floor even
   when told to aim at 3,600. Product descriptions are capped at 6 to 11 sentences,
   so the extra length has to be budgeted into the other sections up front.

## RESUME 2026-12-01 (round 22, 45 of 50) - committed locally, NOT pushed

Wave r22 of docs/rounds/PLAN-500.md. Topics: `scripts/clone/list-r22.tsv` / `.txt`.
Stage A is DONE, do NOT rerun next-batch.mjs or compact.mjs for these slugs.
Commits: `376d0c4` (Stage A + siblings.mjs), `1f9b60e` (the 45 guides).
Two Sonnet writers, zero writer skips: A = `scripts/clone/list-r22-A.txt` (22:
rattan and wicker chairs, recliners, accent chairs, sideboards and cabinets,
storage benches, TV furniture), B = `scripts/clone/list-r22-B.txt` (23: media
consoles, dehumidifier, portable AC, electric fireplaces, tower fans, space
heaters, rug pads, wet dry vacuums, wall sconces, reed diffusers, tapestries,
shades, faux plants, entryway shoe storage). Both registries hold 1201 guides.

### New tool (round 21 lesson 1, now standard)
`node scripts/clone/siblings.mjs <slug list> [minOverlap]` prints the product
lineups (ASIN + name) of the ALREADY PUBLISHED sibling guides for each candidate
slug. Run it at Stage A, split it per writer into
`scripts/clone/work/siblings-<round>-<A|B>.md` and name the file in the writer
prompt as mandatory reading before any lineup is chosen. It worked: no r22 pair
reaches 0.5 overlap, where r21 had four to fix after writing.

### Dropped (5, reasons in scripts/clone/skip-r22-coord.txt)
Before Stage A, at neardup:
- best-smart-led-strip-lights: 1.00 against live best-smart-light-strips.
- best-non-slip-rug-pads: 1.00 against live best-rug-pads, and would have cloned
  best-rug-pads-for-hardwood-floors in the same wave.
After Stage A, from the input.json prices (compact strips them):
- best-portable-air-conditioners-under-500: pool tops at $369.99, live under-400
  owns that band.
- best-electric-fireplaces-under-1000: every "1000" is a 1,000 sq ft heating
  claim, top price $239.99.
- best-sideboards-under-1000: pool tops at $399.99, repeats the under-300 lineup.
After writing:
- best-wall-hugger-recliners-under-400: only 3 items under the cap, 2 of them the
  live best-wall-hugger-recliners lineup, so 0.67 with no fourth product to
  reshuffle. Spec and guide file in `scripts/clone/work/_dropped`.
Replacement: best-entryway-shoe-storage, the only spare row still unpublished.
**The spare pool is now empty.** A later round that loses slugs has no refill, so
r23 should pick replacements from the unused rows of plan-500.tsv instead.

### Gates at commit time
tsc 0 errors, lint 0 errors (4 pre-existing warnings), `npm run build`
Compiled successfully + Finished TypeScript, 1240 static pages, 1207 files in
out/guide, all 45 new pages present, asset 404 check clean, audit-guides ok for
all 45, no em/en dashes, no brackets, no testing claims, no rating or review
data. In visible prose the only dollar figures are each guide's own cap; the
`$1`/`$14`-style hits in out/*.html are React Flight payload references, so grep
the data files or strip `<script>` blocks before judging that check.

### Still to do
- Push after the user approves, then `node scripts/indexnow.mjs --diff d2780fd`.
- Next wave: r23 rows in scripts/clone/plan-500.tsv (`awk -F'\t' '$5=="r23"'`).
- Unfinished r22 slugs (should print nothing):
  `for s in $(cat scripts/clone/list-r22.txt); do [ -f data/guides/$s.ts ] || echo $s; done`

### Findings worth carrying forward
1. siblings.mjs before writing removed the whole r21 fix cycle. Keep it in the
   per-wave checklist, and keep the per-writer split so the file stays readable.
2. Judge a price tier from `input.json`, not the compact file, and do it right
   after next-batch. Three tiers died at zero writing cost this round that way.
   A "1000" in a heater or fireplace pool is almost always sq ft, not dollars.
3. A tier whose pool has exactly 3 under-cap items is still a trap: if 2 of them
   are the live parent's picks, the overlap cannot be fixed. Check the 3 against
   siblings.mjs output before handing the topic to a writer.
4. Writer B put "We do not publish ratings or review counts." in all 23 guides.
   It is honest and allowed, but it is identical boilerplate; tell the next
   writers to vary that line or leave it out.
5. "weight ratings" and "pint ratings" are legitimate and must not be confused
   with star ratings when grepping for `ratings`.
6. Writer drafts still land at 3,000 to 3,400 with the 3,400 target, so keep
   asking for 3,400.
