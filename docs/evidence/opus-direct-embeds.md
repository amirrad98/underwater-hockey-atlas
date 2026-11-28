# Opus rater scorecard: direct video embeds (candidate 8ac8e9b)

Rater: Claude Opus. Date: 2026-11-27. Rubric: docs/PLANS.md §Direct video embeds amendment.
- Points: Function 35, Performance 20, Regressions 20, Docs/traceability 15, Design 10.
- Caps: failing command ≤ 69; all players loading eagerly on a large page ≤ 79; guardian FAIL/BLOCKED ≤ 89.

**Score: 99 / 100. No cap applies. Verdict: PASS.**

## 1. Validation (rater's clean run)

`git archive 8ac8e9b` was exported to a 6 GB RAM volume `/Volumes/OpusRate4`, with TMPDIR and the npm cache on that volume.

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 76 pass, 0 fail |
| `npm run build` | exit 0; 241 entry chunks; 281,617 gzip bytes (limit 379,203) |
| `npm run test:ui` | 161 passed, 1 skipped (pre-existing) |
| `npm run test:offline` | 10 passed |

- Guardian report 91 is PASS.
- TRACEABILITY has no row that is NOT STARTED, IN PROGRESS, IMPLEMENTED, BLOCKED or FAILED.
- DECISIONS D-4, SPEC R-COV-6, R-MEDIA-2 and R-EMBED-1 to R-EMBED-6 (with the 9921c9c axe-scope clarification) agree with the code.

## 2. Code review

The new `VideoCard` (src/wiki/PageMedia.tsx) renders the iframe directly, with:
- `loading="lazy"`;
- `allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"`, with no autoplay;
- `allowFullScreen`;
- `referrerPolicy="strict-origin-when-cross-origin"`;
- `title`;
- the "Watch on…" link and the rule line.

`VideoGroup` keeps closed groups' frames unmounted, so a closed group makes no requests at all. Online state is lifted to the list, and offline replaces each frame with "Video requires a connection". The tests were replaced, not weakened:
- the activation test now asserts no button, lazy loading, the accessible name and keyboard focus;
- the offline test toggles offline → online → offline;
- the request-count test aborts provider requests and counts attempts, with ceilings of 0 for Match broadcasts and UWH NEWS and 6 for the 21-video fouls article, at both widths;
- the axe helper always scans the host iframe elements and excludes only the provider documents' `body`.

## 3. Rater's network and layout walk (production build, real network)

Provider frame documents (youtube-nocookie.com/embed, player.vimeo.com/video) requested at each stage:

| Route | Width | On load | After scrolling the whole page | After opening 2 groups |
|---|---|---:|---:|---:|
| Match broadcasts (289) | 1440 / 390 | 0 / 0 | 0 / 0 | 9 / 9 |
| UWH NEWS (232) | 1440 / 390 | 0 / 0 | 0 / 0 | 4 / 4 |
| Rules & refereeing (21, grouped) | 1440 / 390 | 0 / 0 | 0 / 0 | 11 / 12 |
| Stirling (70, grouped) | 1440 / 390 | 0 / 0 | 0 / 0 | 9 / 9 |
| Fouls article (21) | 1440 / 390 | 6 / 6 | 21 / 21 | — |
| WUHA L1 course (20) | 1440 / 390 | 4 / 1 | 20 / 20 | — |
| Puck control (20) | 1440 | 3 | 20 | — |
| #/join (1) | 1440 | 1 | 1 | — |
| #/, #/about, #/gallery, #/atlas | both | 0 | 0 | — |

- On every walked route there is no "Load video" button.
- Every frame is lazy, titled, has `allowFullScreen` set, and has no autoplay.
- Every frame is 16:9 within ±0.02 and inside its card. The maximum width is 660 px at 1440 and 358 px at 390.
- No horizontal overflow, one h1 per page, no page errors.
- The phone pass ended on puck-control only because the rater's harness waited for "network idle" while 20 YouTube players kept the network busy. This is not a product defect; the builder's ledger-wide geometry test covers that route.

The builder's six screenshots (docs/screenshots/progress/103-direct-embeds/) show real YouTube players. The fouls 390 capture shows a frame still loading, which is the provider's own rendering. The opened "China Cup" group frame sits in the reading column at 1440.

The provider-internal axe findings (aria-allowed-attr, aria-prohibited-attr, button-name inside YouTube's player) are recorded in STATUS. They are out of scope under the R-EMBED-6 clarification, and the "Watch on…" link remains.

## 4. Findings

| ID | Dim | Finding |
|---|---|---|
| E-1 | Performance | **Players load before they are needed.** On ungrouped pages, Chromium's native lazy-loading distance loads players well before they are seen. At 390 px the fouls article requests 6 YouTube players on load, although at most one is near the screen; each embed pulls the provider's player scripts. This is within the planned ceiling and documented, but it costs mobile data. A tighter IntersectionObserver margin would reduce it. Not blocking. |

## 5. Scores

| Dim | Score | Justification |
|---|---:|---|
| Function | 35 / 35 | Frames render directly on every video route; offline fallback with live online and offline transitions; other platforms remain watch cards. |
| Performance | 19 / 20 | 0 requests on large grouped pages before groups open, even after a full scroll; budgets held; counts tested at both widths. E-1. |
| Regressions | 20 / 20 | All six commands pass from a clean export; club and atlas routes load with no errors or overflow; the only club change is the intended frame on #/join. |
| Docs / traceability | 15 / 15 | D-4 verbatim; SPEC, PLANS and TRACEABILITY amended; wording updated in README, PROVENANCE and RIGHTS; guardian reports 87 (FAIL) → 88–91 (PASS). |
| Design | 10 / 10 | Normal 16:9 YouTube frame in the card, inside the reading column, aligned with the group dividers, no overflow at 390. |
| **Total** | **99** | **PASS** |
