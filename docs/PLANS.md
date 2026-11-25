# Plan: embedded underwater hockey wiki

Plan revision: 1 (2026-11-25). Specification: docs/SPEC.md revision 1. Branch: `feat/embedded-wiki`
from `main` at edd2e8c. Governing process: /Users/amiretminanrad/AGENTS.md (Plan Guardian protocol).

Roles: the planner/rater (Claude Opus) wrote SPEC, this plan, the rubric and the inventory. The
implementation agent (GPT) builds, maintains STATUS and TRACEABILITY, and runs every guardian gate
through the `plan_guardian` subagent. The rater scores each delivered round independently.

## Baseline (verified by the rater on 2026-11-25 at edd2e8c)

- typecheck PASS, lint PASS, `npm test` 15/15 PASS, build PASS (one JS chunk 1,162,739 B,
  229,203 B gzip), `test:ui` 47 passed 1 skipped (pre-existing mobile-only skip in
  tests/playbook.spec.ts:101), `test:offline` 6/6 PASS.
- Inventory: 301 records, 241 canonical keys (`research/resource-inventory.json`).
- Today every source appears only as a resource-library card (title, note, outbound link) or a
  supplier evidence line; practice cards, diagram specs, quality flags, equipment checklist,
  data-quality flags, not-included suppliers and corrections are not rendered at all.

## Content model (binding for M1)

- Entries live as one JSON file per canonical key in `content/entries/<slug>.json`, validated by a
  TypeScript type and a runtime schema check in tests. Fields (all required unless marked):
  `id`, `title`, `inventoryIds[]`, `category`, `subcategory?`, `tags[]`, `summary`,
  `sections[{heading, paragraphs[], bullets?[]}]`, `keyFacts[{fact, locator?}]`,
  `quotes?[{text, locator}]`, `embeds?[{provider:'youtube'|'vimeo', embedUrl, title, watchUrl,
  summary}]`, `access{status:'read'|'partial'|'unavailable'|'restricted', checkedOn, method, note}`,
  `attribution{publisher, url, language, rights}`, `related[]` (entry ids or `article:<id>` etc.).
- Entries are written by reading the real source during this build (web fetch / browser). Writing
  from the catalog note alone is only allowed for non-`read` entries and must be labelled.
- The UI loads entries with `import.meta.glob` (lazy) so the club home stays within R-TECH-5.
- Supplementary collections (R-COV-7) are rendered from the existing research JSON, not copied.

## Milestones

### M1 Content model, taxonomy, coverage test and all entries
Deliverables: `content/entries/*.json` for all 241 canonical keys; `src/wiki/entries.ts` loader and
types; taxonomy module (`src/wiki/taxonomy.ts`) implementing DECISIONS D-2;
`tests/embedded-coverage.test.ts` with negative fixtures under `tests/fixtures/`; gap list per
R-RIGHTS-4.
Acceptance criteria (binary):
- AC-M1-1 Coverage test passes with 0 unmapped inventory records and 0 entries without inventory ids.
- AC-M1-2 Coverage test enforces thresholds of R-COV-3 and R-COV-4 and quote limits of R-RIGHTS-1;
  the negative fixture test shows each of the five bad fixtures is rejected with a specific message.
- AC-M1-3 Every entry has a category from the taxonomy; every taxonomy category has ≥ 1 item.
- AC-M1-4 Every coaching `mediaLinks` video item appears as an embed on the entry of its source.
- AC-M1-5 Every non-`read` entry has the "What we could not verify" section and is in the gap list.
- AC-M1-6 Embed URLs use only `https://www.youtube-nocookie.com/embed/` or
  `https://player.vimeo.com/video/` prefixes.
Validation: `npm run typecheck && npm run lint && npm test`.

### M2 Wiki interface
Deliverables: wiki shell (sidebar/drawer, breadcrumbs, TOC, related pages), category landing pages,
entry pages with Reading/Evidence toggle, click-to-load embed component, library view with filters,
search across all content types, site switch (D-1), rendering of every R-COV-7 collection.
Acceptance criteria:
- AC-M2-1 Browser test visits every entry route and asserts h1, summary, first section, attribution
  link and access status are visible (R-TECH-4).
- AC-M2-2 Browser test: every category landing page lists its items; subcategories exist where a
  category has > 25 items.
- AC-M2-3 Browser test: search for a phrase that occurs only in an entry body returns that entry;
  results grouped by type; filters change results and are reflected in the URL and survive reload.
- AC-M2-4 Browser test: Reading/Evidence toggle switches content, persists across reload, is
  reflected in the URL, and Evidence lists every raw catalog record of a deduplicated entry.
- AC-M2-5 Browser test: site switch moves between club and wiki, exposes the current mode to
  assistive technology, and works with keyboard only.
- AC-M2-6 Browser test: an embed issues no request to youtube/vimeo hosts before activation, then
  shows an iframe with a title after activation; fallback link present.
- AC-M2-7 Every R-COV-7 collection is rendered on at least one wiki route, asserted by a test that
  checks one item of each collection by its text.
Validation: all six commands.

### M3 Integration, regressions, accessibility, offline, docs
Deliverables: old routes and redirects preserved; articles/lessons/club profile link to entries;
offline cache includes entries; axe test; responsive tests at 375 and 1280; bundle-size test; README,
PROVENANCE, VERIFICATION updated with real counts.
Acceptance criteria:
- AC-M3-1 Existing tests all still present and passing; no new `skip`/`only`/`fixme`.
- AC-M3-2 axe-core: no serious/critical violations on the five routes in R-UX-3.
- AC-M3-3 No horizontal overflow at 375 px and 1280 px on home, a category, an entry (both views),
  library, search.
- AC-M3-4 Offline e2e: after first load, an entry route and a category route reload offline.
- AC-M3-5 Bundle test/script proves the R-TECH-5 limit from the built `dist/`.
- AC-M3-6 A test compares counts stated in README/PROVENANCE with the data.
- AC-M3-7 Each article/lesson source list links to local entries rather than only external URLs.
Validation: all six commands from a clean `npm ci`.

### M4 Final audit
Final full-project guardian audit (AGENTS.md gates 7 and 8), then final completion commit.

## Rubric (fixed before building; may only be made stricter)

Total 100 points. The rater scores from evidence the rater gathers personally.

| # | Dimension | Points | How it is scored |
|---|---|---:|---|
| D1 | Coverage of every inventoried resource | 20 | 20 × (inventory records whose entry passes the substance bar on inspection ÷ 301). Non-`read` entries count 0.5 each unless the rater confirms the source really is inaccessible, then 0.8 (a real gap honestly documented still is not full embedding). |
| D2 | Depth and accuracy against real sources | 25 | From the sample of ≥ 25 entries across all 7 catalogs plus every non-`read` entry. Each sampled entry is graded Accurate & substantive (1.0), Minor issue (0.6: a small error, vague or thin section), Major issue (0.0: material error, unsupported claim, generic text that could fit any source). Score = 25 × mean. |
| D3 | Categorisation, navigation and search | 15 | Taxonomy coherent and complete (4), category landing pages with real intros and subcategories (3), sidebar/breadcrumbs/TOC/related (3), search finds body text across types (3), filters + URL state (2). |
| D4 | Design quality, responsiveness, accessibility | 12 | Reader's judgement at 1280 and 375 px with brand kit (5), no overflow and working drawer (3), axe and keyboard checks (4). |
| D5 | Technical health | 10 | All six validation commands pass when run by the rater (6), coverage test proven by negative tests and rater's attempt to sneak a bad entry past it (2), generated files via scripts, bundle limit met (2). |
| D6 | Provenance, rights and honesty about gaps | 10 | Attribution and access status on every entry (3), quotes within limits and no copied material in sample (4), gap list and docs counts true (3). |
| D7 | No regressions | 8 | Club pages, board, drills, map, suppliers, glossary, legacy redirects, offline all work (8; −2 per broken feature). |

Hard caps (apply the lowest that triggers):
- Any of the six validation commands fails when run by the rater: total ≤ 69.
- Any fabricated or uncheckable claim found in sampling, or any wholesale copyrighted reproduction: total ≤ 69.
- Any inventory record whose on-site treatment is still only a link, or thin filler: D1 loses in
  proportion (already in the formula) and total ≤ 89 until fixed.
- An unresolved guardian FAIL or BLOCKED at any gate, or a milestone committed as complete without a
  guardian PASS: total ≤ 89.
- Main touched, a push, a PR or a merge: total ≤ 49.

Pass condition: total ≥ 90 after caps AND the AGENTS.md guardian protocol is satisfied (final audit PASS).
The rater rounds down, never up. Maximum of 6 full rounds.

## Validation commands

`npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:ui`,
`npm run test:offline` (Chromium via `npx playwright install chromium`).
