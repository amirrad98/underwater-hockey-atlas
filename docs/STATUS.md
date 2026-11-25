# Status

## 2026-11-25 Planning (planner/rater)

- Branch `feat/embedded-wiki` created from `main` at edd2e8c.
- Baseline validation run by the rater: typecheck, lint, `npm test` (15 pass), build, `test:ui`
  (47 pass, 1 pre-existing mobile-only skip), `test:offline` (6 pass): all PASS.
- Inventory generated: 301 records / 241 canonical keys (`research/resource-inventory.json`,
  `scripts/build_inventory.py`, `tests/inventory.test.ts`).
- SPEC r1, PLANS r1 (with rubric), DECISIONS (D-1..D-3) and TRACEABILITY seed written.
- Next gate: implementation agent runs plan_guardian plan-completeness audit (AGENTS.md gate 1).

## Guardian findings log

(The implementation agent records every guardian report verdict and every FAIL finding here.)

## Rater scorecards

(The rater appends one scorecard per round.)

## 2026-11-25 implementation round 1

Gate 1 FAIL. Full report in [01-plan-all](evidence/guardian/01-plan-all.md). G1-01 identified insufficient mapping and field validation. G1-02 found missing reading and media reconciliation. G1-03 found incomplete supplementary membership, club citations and safety checks. G1-04 identified navigation, state and search coverage gaps. G1-05 identified responsive, keyboard and offline omissions. G1-06 required reproducible checks of all generators. G1-07 required a feasible independent rating sequence. Revision 2 adds AC-M1-7..9, AC-M2-8..9, AC-M3-8 and AC-M4-1 and links each to the matrix. Product work remains unverified. Web access confirmed with live Atlantis wiki pages and the Australian-hosted CMAS v13 PDF.

Gate 1 re-audit PASS and Gate 2 pre-M1 PASS. [Full combined report](evidence/guardian/02-plan-and-start-m1.md). No product requirement verified. Baseline rerun passed typecheck, lint, 16 unit tests, build, 47 UI tests (one existing skip) and six offline tests.

M1 work in progress. Every canonical key has an HTTP attempt in [the retrieval observations](evidence/wiki-retrieval.json), separately from editorial reading status. The coverage test checks actual entries against all 301 rows and deliberately fails while entries are missing. Mutation fixtures cover short and copied bodies, repeated sentences, link-only pages, quote length, malformed dates and incorrect mappings. No milestone completion has been claimed.

M1 candidate ready for guardian audit. All 301 records map to 241 local files. The gap register records 200 read, 22 partial, nine restricted and ten unavailable. Retrieval observations and the official player discovery register are in docs/evidence. Source-writing used the actual host, a current alternate or an indexed copy of the publisher page as recorded for each entry. The M1 content and tests await independent approval.

An additional diagnostic recovered the 7 April 2019 Octopush Central directory. Hockeysub returned an unrelated hosting notice and Bentfish timed out. Revised counts are 201 read, 22 partial, nine restricted and nine unavailable. The three additional connection results are in the retrieval register.

M1 completion/mark/commit and M2 readiness FAIL at c9e43bf. [Full report](evidence/guardian/03-m1-completion.md). M1-F01 exposed three invalid mutations accepted by the validator: excessive inline quotation, repeated sentence with a closing quotation mark, and a reading date in the future. M1-F02 found the direct URL for the long committee referee code missing from its evidence trail. The guardian also flagged a grammatical error and repetitive Level 1 referee video descriptions. No requirement moved to VERIFIED.

Revision 3 addresses the M1 findings with independent negative cases and traceable document URLs. The 17-page committee code is identified separately from the Worlds form, including PDF pages 2, 8 and 14. Checked linked-document notes for the two Canadian national events, South African junior classification, Italian regulation, scientific abstracts and remaining CMAS documents. The twenty Wellington media notes were edited. Post-correction validation passed: typecheck, lint, 28 unit tests, build, 47 UI tests plus one pre-existing skip, six offline tests.

Plan revision 3, M1 completion/mark/commit and pre-M2 PASS at 9019a19. [Independent report](evidence/guardian/04-m1-pass-start-m2.md). All eleven M1 criteria passed. Updated the seven eligible trace rows. R-COV-5 still awaits independent scoring. M1 screenshot pair in docs/screenshots/progress/01-source-corpus shows the pre-interface library. M2 can now begin.

M2 candidate implemented. The source library and nine category pages use the canonical source index. The wiki now has two site/view switches, responsive category navigation, breadcrumbs, per-entry Reading and Evidence views, full-text search, opt-in players, and 25 local research collections. Screenshot updates for the switches, entry views, search, library, all nine categories, collections and videos went to the owner thread with desktop and phone paths. The browser suite opened every entry on both devices, checked category membership, every filter, source groups, raw evidence, local search and provider activation. The six commands passed: 29 unit tests, 59 browser tests with one pre-existing skip, and six offline tests. M2 approval pending.

M2 completion/mark/commit and M3 readiness PASS at 58d3a0c. [Independent M2 report](evidence/guardian/05-m2-pass-start-m3.md). All nine M2 criteria passed, including 25 collections and 257 records. The final M2 checks include the original catalogue URL controls and nested tool navigation across all Atlas routes. Full suite: 29 unit, 63 UI passed plus one pre-existing skip, 6 offline. Updated eleven eligible requirement rows. Remaining work includes citation integration, production offline and bundle measurements, accessibility, clean validation and the independent rating.

M3 implementation candidate. The [clean verification record](VERIFICATION.md) documents an isolated git-archive export, fresh npm ci, 30 unit passes, 69 UI passes with one pre-existing skip, and 10 production offline passes. Both devices requested one initial JS file of 278,016 gzip bytes. All 241 entry assets were precached. Source citations now resolve within article, lesson and profile pages. Five legacy starter references outside the seven audited catalogues have separately labelled local notes. Accessibility, phone/desktop layout, offline fallback and citation screenshot updates are in docs/screenshots/progress. Guardian decision pending.

The guardian identified two gallery citations still pointing off-site. Both now open distinct local season records. A new clean export of 3af88b0 passed all six validation commands after npm ci, including all 23 profile citation targets. It recorded 30 unit passes, 69 UI passes plus one existing skip, 10 offline passes and 278,304 initial JavaScript gzip bytes on both devices. See [gallery progress screenshots](screenshots/progress/22-club-gallery-citations).

M3 completion, marking and commit gates passed at 518968d. The affected M2 requirements passed re-audit. Gate 2 for M4 also passed. The [full guardian report](evidence/guardian/06-m3-pass-start-m4.md) authorizes nine trace rows, bringing the verified count to 27 of 32. The editorial, design and final process decisions now pass to the independent rating and final review.

## Rater scorecard: round 1 (Opus, 2026-11-25, candidate 283f448)

Full scorecard: [opus-round-1](evidence/opus-round-1.md). **Total 89/100: FAIL (pass requires ≥ 90 and a final guardian PASS).**

| D1 Coverage | D2 Accuracy | D3 Nav/search | D4 Design | D5 Technical | D6 Provenance | D7 Regressions | Total |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 19/20 | 23/25 | 12/15 | 10/12 | 8/10 | 9/10 | 8/8 | 89 |

All six validation commands pass in the rater's clean run. 68 entries sampled (28 read + all 40 non-read): 59 accurate,
9 minor issues, 0 major, no fabrication or copying found. Sent back for: F1 coverage test accepts nonsense/repetition;
F2 research collections rendered as raw field dumps; F3 incoherent subcategories; F4 thin coverage of major
rulebooks/manuals; F5 title-only video summaries; F6 "does not say" padding; F7 avoidable gaps (Amazon ES/FR,
FFESSM v14 successor, faas-podiums); F8 minor accuracy notes.
