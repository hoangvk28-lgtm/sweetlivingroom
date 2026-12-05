# Plan: second 500 best guides (rounds 25 to 34)

Written 2026-12-05. Topic list: `scripts/clone/plan-500b.tsv`
(slug, category, mainKeyword, kind, wave). All 500 are budget tiers ("under-N"),
the owner's choice: long-tail keywords with an explicit price cap.

## How the tiers were picked (zero AI tokens)
- r25 (50): hand-picked tiers for live parents that had no tier yet; Stage A done
  (commit ea2b43c), every topic has 5+ under-cap items.
- r26 to r34 (450): generated from the REAL price pool of each live parent guide
  (`scripts/clone/work/<parent>.input.json`, `price_internal_only`) by
  `scripts/clone/plan-tiers.mjs`. Pool items must pass junk.mjs and contain the
  parent's head noun, so covers and accessories do not drag caps down.
  - Cap ladder: 20 25 30 40 50 75 100 150 200 250 300 400 500 600 700 800 1000
    1200 1500 2000 2500 3000.
  - A cap is kept only if the parent pool has 6+ items at or under it AND 2+ above
    it, so the tier is neither empty nor a copy of the parent.
  - No cap next to an existing tier of the same parent on the ladder, or within
    0.75x to 1.34x of one (live, source-index incl. skips, r25).
  - At most 2 tiers per parent, non-adjacent, preferring caps that split the pool
    near half.
  - Dropped: every "X-for-living-rooms" parent (same intent as X, 7 exact
    collisions with live X-under-N), then the weakest by under-cap count down to 450.
- neardup.mjs: 0 exact against live and source-index (r25 self-matches only).

## Waves
Rows are sorted by category then parent, so each wave is cluster-coherent and
both tiers of one parent stay in the same wave (wave sizes 46 to 51).
Per wave, follow PLAN-500.md "Per wave" and docs/AGENT-WRITER-PLAYBOOK.md:
2 Sonnet writers of ~25, siblings.mjs file per writer, price check from
input.json right after next-batch (pool may have shifted since the parent ran).

## Risks
- Parent pools are weeks old; re-check under-cap counts at Stage A.
- Low caps (20 to 30) on decor make thin buying guides; lead with real items.
- Owner rule (2026-12-05): write every topic; 2-product guides are allowed via
  `MIN_PRODUCTS=2` when the pool is genuinely thin; never pad off-topic.
