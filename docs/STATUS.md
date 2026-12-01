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

## Supervising audit of the round 1 rating (received 2026-11-25)

The agent that started the rater audited the round 1 rating at 80/100 (below 90). The FAIL verdict, the validation run, the coverage-test attack and F1–F8 were confirmed. Findings the round 1 scorecard missed, all confirmed on the 283f448 build and sent to the round 2 builder:

- A1 The library (`#/atlas/resources`) still renders an "Original research catalogue" section of 208 outbound-link cards below "Sources 241".
- A2 Internal editor instructions are shown to readers (12 in that section, 4 more on lesson pages such as `#/atlas/wiki/passing`).
- A3 Glued link text in src/wiki/ArticleContent.tsx ("Inspect original source ↗Read the local source page →").
- A4 "DOM timestamp 2026-09-13T02:17:53.000Z"-style text on `#/join` and `#/about` (3 each).
- A5 Four navigation regions with duplicate names ("Library"/"Resources"/"Source library"; "UWH Wiki"/"UWH Atlas"); a "UWH Atlas" link beside the switch.
- A6 `#/atlas` is still the old Atlas landing page, not a wiki front page.
- A7 Two entries titled "Breath Hold Training: Position Statement" and two titled "Treatise of Underwater Hockey Fouls".
- A8 "Learn the game" holds 6 of 241 sources and unrelated subtopics.

Scoring corrections the rater applies from round 2 on:

- S1 Every recorded defect costs points in its dimension and appears in the findings list.
- S2 Title-only video summaries and thin pages for major documents trigger the "thin filler" cap (≤ 89). Round 1 should have stated that cap as triggered. Round 2 must name the entries checked to lift it.
- S3 Confirming a source is inaccessible is a D6 check, not a D2 depth score. In D2, non-read pages count only if read in full and graded on what they give the reader.
- S4 Before scoring D3/D4, a reader walk through one page of every route type at desktop and phone width.
- S5 Reader-visible defects of the A1–A4 kind are incompatible with a score of 90.

Corrected view of round 1 under S1–S3: D3 loses the navigation point (A5); the thin-filler cap applied (≤ 89), and the round should have been scored lower than 89. Acceptance criteria AC-R2-A1, -A2, -A5 and -A6 were added to docs/PLANS.md (revision 4).

Gate 1 round two FAIL (report 07). PG-R2-01: historical matrix omitted new criteria, named rule groups and explicit checks. PG-R2-02: progress delivery workflow untraced. Both corrected in revision 5 for re-audit.
Gate 1 re-audit PASS (report 08); implementation authorized, all remediation rows open.

Round 2 reader checkpoint 27 (wiki home, library and lesson), delivered to the owner thread. Receipt d34efc11-5dad-4752-a5c8-9f86cb77db73. Reopened criteria await gate 6.

Round 2 progress records, in addition to the previous session’s 24–26 captures, are 27-wiki-reading, 28-wiki-subjects, 29-rulebooks-and-coaching, 30-collections, 31-video-notes and 32-source-prose. Delivery receipts end in 46048383-0017-4faa-b63a-e3fd26a27934 (corrected 27–28 path listing), 2bc65d97-a17f-4ee9-818a-96d36f4bd83a, f1b28081-f807-4b4e-b923-bdd3f6ad86b0, 22282a6f-0857-45ec-bbb8-c4e2af534a57 and 5378eb4d-9685-41cb-a2a0-5fd293596531. The first UI run found insufficient contrast on the home-page beginner link. The expanded-reader scan found catalogue notes in the formation board and a rules lesson. The implementation now resolves board citations locally, presents plain-language rulebook guidance, and uses navy and white on the home-page link.
Reader walk checkpoint 33 delivered at both widths (receipt fdd422ee-4ef5-4fda-8cf5-04ea316c4b89). The local-guide assignments now use the same controlled topics as the sources. Offline validation initially failed on its retired home-page heading assertion. The replacement checks the exact current home heading and all nine local subjects.
Checkpoint 34 shows the revised research-literacy lesson and small-sided game choices. Both widths were delivered to the owner (receipt 0e2871be-8612-463d-afdc-83d87d0259eb). The expanded lesson scanner checks sentence-initial editorial imperatives, with exceptions limited to four reader safety warnings.

Gate 6 FAIL at e84ea32 (report 09). PG-R2-03 duplicate multi-sentence paragraphs; PG-R2-04 stale editorial copy, directory issue labels and two inaccurate diagram descriptions; PG-R2-05 raw world citation dates/status and external destinations; PG-R2-06 category navigation label collisions; PG-R2-07 duplicated limitations in restricted entries; PG-R2-08 missing receipts 24–26. Gate 6 re-audit and rating pending. Revision 6 adds the corresponding binary checks.
Report 10: independent gate 1 PASS for revision 6 and correction start. All six findings have binary criteria. The eight failed implementation rows remain open. The original owner-thread receipts for checkpoints 24, 25 and 26 were recovered, respectively e19caa6e-01fb-4bc8-a896-c4dc7209b440, 300e49ca-a2a6-4670-afb7-a338a4173c21 and 354ed91a-9911-4827-b12b-52a8c5212f48. Each original message names the checkpoint and its actual paths.
Checkpoint 35 records the implementation response to PG-R2-03 through PG-R2-08 (delivery receipt 3bd7278b-00c9-4fe1-a4cf-cd9de30de8a1). Paragraph duplication, collection presentation, accessible descriptions, local world citations, parent navigation labels, dated source gaps and the historical delivery record are ready for another gate-6 audit. The independent rating has not started.

Gate 6 re-audit at f0ba814 passed M1 and failed M2/M3 (report 11). The guardian authorized 14 round-two matrix rows. PG-R2-09 requires a positive comparison of the rendered world review date with its source record. PG-R2-10 requires matching the learning feedback loop, pass/player line styles and two-against-one routes to their captions and alternatives. Revision 7 specifies both regression checks. Rating entry awaits the remaining approvals.
Revision 7 gate 1 and correction-start assessment passed (report 12). Implementation of PG-R2-09 and PG-R2-10 is authorized.
Checkpoint 36, expanded citation dates on desktop and phone, delivered with receipt 70b56b7a-9f15-40b9-a88b-e7bb8a4c10d5. Checkpoint 37, the three revised coaching diagrams at both widths, delivered with receipt e1783db3-b4af-47eb-90b2-78d6c9ae8b65. All four targeted browser checks passed. Changes await gate 6.

Checkpoint 36 (world citation dates) was delivered with receipt 70b56b7a-9f15-40b9-a88b-e7bb8a4c10d5. Checkpoint 37 (coaching diagram routes) was delivered with receipt e1783db3-b4af-47eb-90b2-78d6c9ae8b65. Each includes desktop and phone screenshots.
Gate 6 PASS for M2/M3 and the M4 rating-entry prerequisite on d558823, with the report 11 M1 PASS retained. See [report 13](evidence/guardian/13-round2-gate6-pass.md). The guardian verified PG-R2-09 and PG-R2-10 against the production build. All 16 findings and progress are verified. The independent provisional rating is pending.

## Rater scorecard: round 2 (Opus, 2026-11-25, candidate d558823 / HEAD d9d7ba7)

Full scorecard: [opus-round-2](evidence/opus-round-2.md). **Total 89/100: FAIL.** The dimensions sum to 90, but the thin-filler cap (≤ 89) and the guardian final-audit cap (≤ 89) apply.

| D1 Coverage | D2 Accuracy | D3 Nav/search | D4 Design | D5 Technical | D6 Provenance | D7 Regressions | Sum | Total |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 19/20 | 20/25 | 13/15 | 11/12 | 9/10 | 10/10 | 8/8 | 90 | 89 |

All six commands pass in the rater's clean run (35 unit, 75 UI + 1 skip that predates this work, 10 offline). Fixed: F2, F3, F7, F8, A1, A2, A3, A4, A6, A7.
Partly fixed:
- F1: fluent unrelated filler passes the coverage test.
- F4: five major documents are untouched; others +~80 words.
- F5: avoidable title-only video notes.
- F6: meta-commentary persists.
- A5: in-page naming and a double breadcrumb.
- A8: learn placement.

Round 3 findings R3-1..R3-9 are in the scorecard.

## Round 3
Gate 1 FAIL at 334fbda (report 14). PG-R3-01 corrected the route count to 20 and specifies 40 expanded observations. PG-R3-02 requires relevance-specific rejection and a control with that predicate disabled. Round 3 trace rows now have a separate heading.

## Supervising audit of the round 2 rating (received 2026-11-25)

The agent that started the rater audited the round 2 rating at 88/100 (round 1: 80). The FAIL verdict, S1–S5, the caps, D2 and the changed-test claim were confirmed. Findings the round 2 scorecard missed, confirmed on d558823 and sent to the round 3 builder as binding:

- B1 `#/atlas/world` prints research status codes on cards ("unpinned" ×44, "not geocoded" ×12; NOVA: "Incorrect crowd-map … pin rejected. Correct UBC venue corroborated…"). Readers need plain statements or nothing.
- B2 Entry `atlantis-support` is titled "Atlantis Level 2 Block 5 (version conflict)"; the research note appears 11 times on the Skills & coaching page. Titles must not carry research notes.
- B3 Internal research vocabulary in entry titles, summaries and bodies: catalog/catalogue (37 entries), "indexed" as a status (11), "research record" (2), plus geocoded, unpinned, crowd-map, version conflict, "the record", "this entry". R3-9 is widened to the whole family, with a test.
- B4 Page length: body text min 100 (cmas-ref-standards), median 244, max 737; 172 of 241 under 250 words, 230 under 300. Every `read` entry under 200 words must be reviewed against its source and expanded with real substance where the source has more. Leaving one short requires a recorded reason. No padding.

Rater changes for round 3:
- B1 and B2 cost points under S1 (D4 reader judgement; D3 for the title).
- The scorecard reports the read-entry length distribution (min, median, count under 200) and adds the 10 shortest read entries to the D2 sample, each compared with its source.
- The reader walk reads every visible line of each route type with all disclosures open, not only a fixed word list.
- Lifting the caps alone is not a pass: B1–B4 and R3-1..R3-9 are each scored and listed fixed / not fixed.
Gate 1 re-audit and reopened M1–M3 pre-start PASS (report 15, 55073d0). No implementation approved at this stage.
R3-6 progress delivered: 38-source-accuracy, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:c7374329-971b-45ba-ab48-44972f3d3c9e.
R3-4 progress delivered: 39-beginner-path, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:4cc6df6e-24fd-4ec2-a991-3d6875f5ab75.
B2 progress delivered: 40-atlantis-support, 2 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:aa48d612-2067-46d5-8d40-3e7824d7da00.
B1 progress delivered: 41-world-directory, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:5205f1de-c4d0-432b-8952-e24a3d32274b.
R3-7 progress delivered: 42-source-relevance, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:458201f8-c127-4b1e-ad69-0172a4527fb3.
R3-8 progress delivered: 43-collection-navigation, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:e7bcce7f-4163-4233-947e-7dcd7f9d2e01.
R3-2 progress delivered: 44-video-instruction, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:7109edbe-3b35-4d7a-a82f-e08d591c0109.
R3-3 progress delivered: 45-destination-names, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:0122b864-cf33-4c64-b66b-22b9f996a947.
R3-9 progress delivered: 46-reader-language, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:dcc56e4f-57b5-41bb-b7f4-42548c4138a8.

### Correction to B4 (supervising audit, 2026-11-25)

B4's "under 200 words" rule is replaced. 200 is the coverage floor, so no read entry is under it. Read entries cluster just above it instead: median 246 words, and 137 of 201 between 200 and 250. The new B4:
1. Review every `read` entry under 260 body words against its source. Expand it with source substance where the source holds clearly more (multi-page document, several sections, product range, programme, results table). Leave genuinely short sources (contact page, single announcement, single listing) unpadded; R3-5 still applies.
2. Record a one-line reason, in evidence data (not the Reading view), for each read entry left under 260 words, with a test.
3. The rater reports read-entry minimum, median and count under 260, before and after. The 10 shortest read entries left unexpanded go into the D2 sample, each judged on whether its source justifies the length. If more than a handful have substantially fuller sources, the thin-filler cap (≤ 89) applies.
The supervising rater replaced the B4 threshold with 260 section-body words and requires an evidence-only reason for each remaining short read page. PLANS and TRACEABILITY reflect the revised criterion.
Gate 1 B4 amendment PASS at 0a0515e (report 16). Baseline 201 read, minimum 226, median 246, 180 below 260. Capture reasons for all candidate short entries, including those entering the group after editorial changes.
B3 progress delivered: 47-public-wording, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:76346c1c-6c6d-4d0e-8fc1-e84cf901a30a.
R3-1 WIP progress delivered: 48-major-documents, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:5f83553a-cdd6-4009-b6dc-2c16c13da233.
R3-5 progress delivered: 49-source-substance, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:7237ff0b-ee37-4452-ad49-3abc3f8070b6.
R3-3 progress delivered: 50-category-and-link-labels, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:16688f1f-59a0-4931-a636-bfb7e3a8bcb3.
B4 WIP progress delivered: 51-source-by-source-review, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:7b64df2a-fbf9-4ee0-9e27-de7896b9c531.
B4 WIP progress delivered: 52-clubs-results-and-equipment, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:577c2087-0ca2-42e5-965b-3ed98ffe8710.
R3-1 WIP progress delivered: 53-officials-and-player-welfare, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:f986153f-4922-4919-9c30-2843f1140fda.
R3-1 WIP progress delivered: 54-governance-research-and-coaching, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:af117e3a-fc87-44a5-8f0e-63eb9c3c9e1a.
R3-1 progress delivered: 55-major-source-coverage, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:5a97ab7a-6b84-4a7a-9f5b-96579bf8301e.

### B4 review of short read pages

The comparison counts whitespace-delimited words in section paragraphs and bullets. It excludes titles, summaries, headings and key facts. At ae0bf30 there were 201 read pages, with a minimum of 226 words, a median of 246 and 180 below 260. After the source review there are 202 read pages, with a minimum of 221, a median of 294 and 54 below 260. The recovered French volume 2 accounts for the additional read source. The evidence file `docs/evidence/short-source-review.json` identifies the 180 baseline pages and one additional entry, with the primary URL and individual editorial decision. Every remaining short read page has a reason there. The ten shortest, in ascending order with IDs breaking ties, are club-prices (221), uwhnz-clubs (221), usoa-documents (226), uwhshop-contact (228), usoa-club-box (229), cuga-home (231), spearmaster-home (232), hydro-about (233), act-facility (234) and hydro-resources (234).
B4 progress delivered: 56-short-page-decisions, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:20bd14c7-e266-4d4b-b5f7-c1108cdd4044.
R3-5 progress delivered: 57-source-language-followup, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:e98c6e15-4c06-4ae2-8b62-890588341fca.
R3-walk progress delivered: 58-expanded-reader-walk, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:4dff218f-3dc4-48fe-9308-1e8699a40bc0.

Gate 6 FAIL for M1/M2/M3 at 84f13ab, report 17. PG-R3-03 omitted the 12-page WA junior guide. PG-R3-04 found repeated FFESSM and UWH News video notes despite host information. PG-R3-05 found research and citation-writing commentary on Bentfish, Blake, CMAS Results, NZ officials, Tasmania gear and UNBC history. PG-R3-06 found B4 expansions repeating existing substance on FVAS, CMAS Results and Blake. No rater handoff. Nine independently approved rows are VERIFIED; the six outstanding implementation rows are FAILED pending correction and re-audit.
Gate 1 and pre-start PASS on revision 10, report 18 at 744958a. All four corrections may proceed.
R3-2 progress delivered: 59-broadcast-programmes, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:fba4df98-1a11-4a6f-a1ef-13734c8f5a24.
R3-1 progress delivered: 60-western-australia-coaching, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:10d1413e-0e28-49a3-8f41-ba8fc9776b68.
R3-9 progress delivered: 61-source-card-language, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:6433bb0d-5e8b-4e13-a129-681033e45a87.
R3-5 progress delivered: 62-reader-evidence-commentary, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:2edb6e60-ac6d-4191-8857-c7d3f001a137.
B3 progress delivered: 63-publication-language-regression, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:755f7ae7-4b19-45f0-81d9-1f5ca297d4b6.

### B4 re-audit after PG-R3-06

Compared expanded paragraphs with the bodies at ae0bf30 and the primary-source notes. The Venezuelan course now covers digital materials, eligible roles and registration. The British history includes Blake’s kitchen-table discussion and prototype constraints. The CMAS archive distinguishes Asian Cup and two intercontinental series. The comparison also changed federation directories, tournament placings, official training, club entry information, shipping tables and product ranges. Six redundant additions were removed altogether: camo, canam-shipping, boa-shipping, nob-ref-course, spearmaster-uwh and uwhnews. Their individual reasons are in the evidence file. No length floor was changed.

With WA recovered, 203 sources are read. The new body minimum is 221, median 295, with 60 under 260 (45 under 250 and none under 200). The baseline is 201 read, 226 minimum, 246 median, 180 under 260. The shortest ten by length and then ID are club-prices 221, uwhnz-clubs 221, ckpg-2023 224, usoa-documents 226, uwhshop-contact 228, spearmaster-uwh 229, usoa-club-box 229, cuga-home 232, spearmaster-home 232 and hydro-about 233. Every one of the 60 remaining short read pages has a distinct reason.
B4 progress delivered: 64-distinct-source-details, 6 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:5f124ff5-3e86-46d9-9ef2-8512e8403dcf.
B3 progress delivered: 65-early-game-history, 4 images; receipt message:mcp:ab9f1098-3a2a-4048-ad71-801889a5c564:thread-send:0154a66f-b778-4ff6-81cd-f3ad4eedf299.

Gate 6 re-audit **PASS for M1, M2 and M3**, report 19 at e8ffc61. All four corrective findings closed. Six additional criteria authorized VERIFIED; nine prior approvals retained. Candidate authorized for independent provisional rating. The direct WA origin returned 502 for the guardian, who compared the 665-word article with the numbered full text of the original version 2.3. Follow-up reader walk across 40 routes at each width had zero horizontal viewport overflow. Source scope, all 53 word counts, the access-gap IDs and the implementation commit log are in docs/evidence/round3-implementation.md. R3-handoff remains in progress pending delivery. Gates 7 and 8 remain reserved.

## Rater scorecard: round 3 (Opus, 2026-11-25, candidate 3cff9fe)

Full scorecard: [opus-round-3](evidence/opus-round-3.md). **Total 89/100: FAIL.** The dimensions sum to 92, but the thin-filler cap (≤ 89, self-restatement padding in major entries) and the guardian final-audit cap (≤ 89) apply.

| D1 Coverage | D2 Accuracy | D3 Nav/search | D4 Design | D5 Technical | D6 Provenance | D7 Regressions | Sum | Total |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 19/20 | 21/25 | 15/15 | 11/12 | 9/10 | 9/10 | 8/8 | 92 | 89 |

All six commands pass in the rater's clean default run (46 unit; 83 UI + 1 skip that predates this round; 10 offline).
Fixed: R3-2, R3-3, R3-4, R3-6, R3-7, R3-8, R3-9, B1, B2, B3, B4.
Partly fixed:
- R3-1: 6 of 7 major-length entries read in full pad by restating themselves.
- R3-5: meta-commentary remains.

New since round 2: all nine CMAS documents marked restricted/partial now download publicly.
Read-entry length: median 280 → 331; under 300: 183 → 64.
Round 4 findings R4-1..R4-5 are in the scorecard.

## Round four
Gate 1/2 FAIL (report 20). PG-R4-01 required a complete rating message and fresh walk and progress evidence. Added R4-handoff and R4-walk/progress to PLANS and TRACEABILITY for re-audit.
Gate 1/2 re-audit PASS (report 21). PG-R4-01 closed.

## Supervising audit of the round 3 rating (received 2026-11-25)

The agent that started the rater audited the round 3 rating at 88/100 (rounds 1–2: 80, 88). The FAIL verdict, both caps, the self-restatement finding, the size-based major rule and the CMAS re-check were confirmed. Findings the round 3 scorecard missed, confirmed on 3cff9fe and sent to the round 4 builder as binding:

- C1 Search and library/category filters fail on ordinary multi-word queries ("CMAS results" → 0, though "CMAS" → 36 and "results" → 8). They must match all words in any order across title, summary and body, with a helpful empty state.
- C2 23 of 38 "What we could not verify" notes use retrieval language in the Reading view (DNS, certificate checks, Chromium, secondary retrieval). They must be plain reader statements, with the technical detail in Evidence.
- C3 Researcher vocabulary in labels: the subcategory "Supplier history and exclusions"; publisher lines "(historical attribution)" and "(historical supplier name)"; titles describing page layout ("… about and category navigation", "… manufacturer and product navigation", "… multi-puck order listing").
- C4 Pages that describe the source page instead of its content: spearmaster-home (steering only), cmas-results (no results), ffessm-video key facts about icons. All index, directory, shop-front, archive and broadcast entries need a pass.
- C5 faas-podiums shows the breath-hold safety box on a results page, and its gap note refers to "results above" before any appear. The safety box should appear only on training, skills and safety content.
- C6 "Open 1 supporting source notes"; an external-link icon on the internal "Source library" link; coaching-diagram text about 9 px at 390 px; wa-junior-coaches mixes version 2.3 and the August 2025 version 3.1 without naming its edition.

Rater changes for round 4:
- D3 cannot be full marks while C1 stands, and D4 reader judgement accounts for C2–C6 until each is confirmed fixed.
- Blanket claims are backed by what was actually read; the gap notes on all 38 non-read pages will be read.
- The D2 sample includes at least 8 index/directory/shop/archive entries, with steering-only pages graded m or lower.
- Major-entry length is reported again, checked for clustering at 600/900, and at least five of the largest documents are sampled for main content.
- The handoff now runs final guardian gates 7–8 in the same round when the provisional score is ≥ 90, so the guardian cap is decided on evidence.
- Disk: the builder clears its own build/test artefacts and keeps progress screenshots to at most four per checkpoint.
Supervising amendment gate 1/2 PASS, R4-5 focused PASS (report 22). Two screenshots delivered to owner, message 6419e5da-9a2d-45e4-bea0-1d809f58c691.
R4-2 clarification received from the independent rater. Actual extent remains visible for major non-read works, with documented missing text and the existing status-based minimum.
Guardian gate 1 PASS for the non-read major clarification (report 23). The rater also clarified the treatment of a discrete hockey item in a multidisciplinary collection. Record the whole container and the hockey item's page range, applying the coverage floor to the latter.
Collection extent gate 1 PASS (report 24). UNBC physical pages 180–181 correspond to printed pages 185–186. FIPSAS chapter E extends through p. 89.
Interim M1 source comparison FAIL (report 25). PG-R4-02 identifies repeated sanction, laboratory, edition, mask and possession passages, incomplete late-clock and penalty-shot conditions, and commentary on the French rules index. PG-R4-03 requires the October 2026 successor's measured extent and URL to be distinct from the original edition's unknown extent. R4-2 and C4 remain open.
Remediation gate 1 PASS (report 26). Interim findings await independent recheck.

PG-R4-02 corrections address sanctions, reanalysis, the Spanish kit, French techniques, late-game timing and penalty shots. PG-R4-03 now labels the French procedures successor in evidence, the reader interface and the extent inventory. The five unavailable major works retain individual reasons. The read-content thresholds use the hockey item's own pages in unrelated collections. See docs/evidence/source-extents.json.

Owner progress checkpoints 66–78 cover the world labels, search, nine CMAS documents, podium notice, gap notes, diagram sizing, supplier names, editorial prose, results and products, duplicate detection, major documents, further club results and expanded collections. Checkpoints 76–78 each have four images at 1440px and 390px. Checkpoints 77 and 78 were delivered in owner messages cfeb4d1b-732e-42b2-b014-94d2f2d5d8d7 and 5990e528-cb62-4a87-9ca5-bd1792eb9223. The current diff affects 134 of the 241 source entries. The route observations are in docs/evidence/round4-reader-walk.md.

Recovery checkpoint 79. Saved R4-2 implementation at 1d40021. Rechecked the equipment disclosures and removed technical retrieval language from Hockeysub and duplicate product descriptions from Enlace. Re-read Enlace, BOA welfare, FFESSM medical and SAUWHF refereeing and consolidated overlapping passages. New desktop and phone assertions open three individual notes in the World and equipment categories. Owner delivery 73f51710-4ed0-42fe-910c-8486f7ba964e. 137 of 241 source files changed relative to 44aeb23. Gate 6 is pending.

Report 27, gate 6 FAIL at 6a23a54. M3 functional criteria passed. PG-R4-04 found repeated shop origins and volunteers, five-day order deadlines, US referee materials, Czech travel instructions, FPAS modules, African disciplines, school and pool names, junior fins and the borrowed mask across ten entries. PG-R4-05 found residual layout and research commentary on UWHSHOP, Tasmania, New Zealand schools, Anchor Sports and FFESSM rules, and the omitted French advantage decision on p. 47. R4-2, R4-4 and C4 failed. PG-R4-03 closed. Guardian approved the remaining nine audited criteria. Checkpoint 80 delivered in message 845f0572-54f3-4255-852f-b6c8fa9c6983. Six default commands passed on 6a23a54. See report 27 for the twelve source comparisons.

Report 28, gate 1 PASS. The guardian approved the remediation plan and authorized implementation. R4-2, R4-4 and C4 await fresh independent verification.

PG-R4-04/05 remediation consolidated the named cases and extended the comparison to supplier ranges, club contacts, national policies and referee materials. Re-read the full French p. 47, the USOA forms and training plan, the linked Tasmanian pennant results, the May 2020 NZ puck policy and the FFESSM application among the primary documents. The Québec regression reproduces repeated club venues despite changed wording. Checkpoints 81–82 were delivered to the owner in messages 9cb055b2-304a-4fa8-a81c-56047cf5cb4e and 73b8412e-726a-4600-ada0-539a8ad117bc. Independent re-audit pending.

The desktop and phone regression at 3e83165 caught a second paragraph about the New Zealand school programme in the introductory section. The duplicate has been removed and the UWHNZ list checked against the 31 schools named by the federation. Both targeted browser cases passed. Evidence now identifies the linked USOA forms, UWHNZ puck policy, FFESSM application and seasonal matrix and the additional club, event and supplier references. Checkpoint 83 was delivered in message 1b9f18a5-3db2-4d1a-9aa1-fab319de1fe0.

Report 29, gate 6 FAIL at ce57acf. The ten report-27 repetition cases and all twelve major-source comparisons passed. PG-R4-06 identifies redundant pool permissions and course assessment/placement instructions in Czech safety and FPAS. PG-R4-07 identifies editorial directions in Australian results, FEDECAS, CMAS America, Prince George aquatics, UBC, CAMO, CanAm and South African clubs. M1 and M2 remain failed, M3 passed. No rating handoff authorization. All six commands passed and the guardian independently repeated 54 units and ten targeted browser cases.

Report 30, gate 1 PASS. All three affected criteria are fully traced. New implementation is authorized under the PG-R4-06/07 plan.

PG-R4-06 and PG-R4-07 corrections cover the two repeated rules/assessment passages and replace editorial directions in the eight named directories and related club, results, federation and location entries. The 26 changed sources and their library cards passed production checks at 1440 and 390 pixels. Checkpoint 84 was delivered in 626382aa-7b1e-4d87-9a55-98115a5b9fc2 and checkpoint 85 in eee1b397-49ce-469e-9cef-198c05d977d6. The difference from the previous rated candidate now includes 184 source entries.

Report 31, gate 6 PASS for M1, M2 and M3 on 0390010. PG-R4-06 and PG-R4-07 closed. The guardian authorized VERIFIED for R4-2, R4-4 and C4 and independent rating submission. All twelve major comparisons in report 29 remain applicable, and the Dutch 2017–18 regulations were separately checked. Six default commands passed with 56 unit tests, 93 UI tests plus one prior skip and 10 offline tests. Initial JavaScript was 281,602 gzip bytes. All 241 entry chunks were precached. The candidate handoff data are in docs/evidence/round4-implementation.md. Independent rating and final gates remain pending.

Opus received the complete round-4 handoff for fabb109 (message c365f130-bc29-42d8-9b5c-2a6bb726f904) and returned a provisional 95/100. The rater verified all eleven findings and authorized final gates 7 and 8. Its independent clean export passed all six commands. See docs/evidence/round4-rating-receipt.md for sample, dimension scores, non-blocking notes and the clean archive verification. No product code or content changed after the rating.

Report 32, final gate 7 PASS at fabb109. All 79 mandatory rows are traced. Six additional criteria are authorized VERIFIED. The guardian reconciled 959 tracked blobs in the clean archive, the earlier milestones and handoffs, the complete Opus sample and both clean validation runs. M4 passed substantive completion review and advances to gate 8. R-PROC-2 and R-PROC-3 await the final process evidence.

Report 33, final gate 8 PASS. M4 marking and completion-commit gates passed. The guardian approved the local documentation-only commit after Opus confirms its final score against this verdict. R-PROC-2 is verified. The product tree matches fabb109.

Opus independently checked both final reports and confirmed 95/100 final, PASS. The full confirmation is in docs/evidence/round4-rating-receipt.md. R-PROC-3 is VERIFIED. All 79 mandatory rows now have guardian-authorized VERIFIED status. Round four is complete on the local feature branch.

## Rater scorecard: round 4 (Opus, 2026-11-25, candidate fabb109; completion commit 2a888a6)

Full scorecard: [opus-round-4](evidence/opus-round-4.md). **Final total 95/100: PASS.** The final guardian gates 7 and 8 passed (reports 32 and 33), and no cap applies.

| D1 Coverage | D2 Accuracy | D3 Nav/search | D4 Design | D5 Technical | D6 Provenance | D7 Regressions | Total |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 19/20 | 23/25 | 15/15 | 10/12 | 10/10 | 10/10 | 8/8 | 95 |

All six commands pass in the rater's clean run on a separate export (56 unit; 93 UI + 1 pre-existing skip; 10 offline). R4-1..R4-5 and C1..C6 are fixed. Non-blocking notes:
- steering residue on four pages;
- collections two levels deep;
- repeated subcategory suffixes in link lists.

Final polish began on 820c1a8. Readiness gates 1–2 passed in reports 34 and 35. P1 scope review failed in report 36 on cmas-tv (court selection and timestamps) and more-clubs (category card and price directions). Both entries require source comparison and recheck.

P1 gates 3–6 PASS in [41-p1-source-recheck-pass](evidence/guardian/41-p1-source-recheck-pass.md). Corrected eight entries. All six default commands passed in the isolated export, including 56 unit, 93 UI and 10 offline cases. Report 37 approved the remediation. Progress pair 86 delivered.

P2 gates 3–6 PASS in [38-p2-collection-pass](evidence/guardian/38-p2-collection-pass.md). Collection items now appear on opening the collection. Progress pair 87 delivered.

P3 gates 3–6 PASS in [39-p3-category-list-pass](evidence/guardian/39-p3-category-list-pass.md). Group labels sit above the list, with clean item names. Progress pair 88 delivered.

E1 gates 3–6 PASS in [40-e1-rulebook-pass](evidence/guardian/40-e1-rulebook-pass.md). All 24 rule 16.3 clauses checked against CMAS v13. Progress pair 89 delivered.

E2 gates 3–6 PASS in [42-e2-wiki-name-pass](evidence/guardian/42-e2-wiki-name-pass.md). Use UWH Wiki throughout reader-facing navigation and text. Screenshot pair 90 delivered.

E3 gates 3–6 PASS in [43-e3-researcher-wording-pass](evidence/guardian/43-e3-researcher-wording-pass.md). Describe the South African shop and Philippine federation directly. Screenshot pair 91 delivered.

E4 gates 3–6 PASS in [44-e4-club-name-pass](evidence/guardian/44-e4-club-name-pass.md). Use TimberWhales in articles and directory listings. Screenshot pair 92 delivered.

E5 gates 3–6 PASS in [45-e5-notice-scope-pass](evidence/guardian/45-e5-notice-scope-pass.md). Match breath-hold precautions to the subject of the source. Screenshot pair 93 delivered.

E6 gates 3–6 PASS in [46-e6-diagram-scroll-pass](evidence/guardian/46-e6-diagram-scroll-pass.md). Show a scroll cue when coaching diagrams overflow. Screenshot pair 94 delivered.

E7 gate 6 failed in report 47. Tasmania’s results link passed, but the FEDECAS entry exposed an Australian domestic championship link from older retrieval notes as a source for Colombian world championship placings. The source link and access note require correction.
Corrective plan passed in report 48. FEDECAS news item 19, dated 25 July, names all four Colombian finishes. The feature now links directly to that report and describes the actual verification in its access note. The initial UI run also caught “catalogue” on three Core shop citations. Those link labels now say “range.” The original reader-vocabulary assertions are intact.
The corrected E7 export passed npm ci, typecheck, lint, all 57 unit tests, the build, all 105 applicable UI cases and all 10 offline cases. The desktop instance of the mobile-menu test retained its existing skip. The build precached 241 entries with 281,462 initial gzip bytes.

E7 gates 3–6 PASS in [49-e7-citation-recheck-pass](evidence/guardian/49-e7-citation-recheck-pass.md). Cite pennant scores and other supporting publications directly. Screenshot pair 95 delivered.

### Final polish completion

Gate 7 passed at 9fe79d1 in [report 50](evidence/guardian/50-final-polish-gate7-pass.md). The audit reconciled 89 verified requirements and ten separate fix commits. Earlier publication score 95/100 applies to the round-four revision. The rater owns the new publication decision.

Each owner update included the desktop and phone screenshot paths, the fix and its guardian state. The receipt suffixes for screenshots 86–95, in order, are 377ea42c-3f79-49da-96d3-7e05e3a6fdc2, 831045e2-a7e3-44c9-9d24-a5eaeca35f22, 5af8b0af-bffa-42f9-8a3d-4d27f5409cea, cf8b0896-2f29-4429-9d85-d8f284d3481f, 0485b116-c949-400b-bab2-45dd7a1d206e, 345cd429-a6df-4aec-b34b-05b35321cbf4, 4acdb0b6-894a-4ea1-bb6c-1b2c1f696f54, 8162159d-3fa3-45c7-8fcf-f8b4b8176a60, cf2a0ed8-9f25-4a7f-a375-c06fdbc8337c and e2201bac-7d20-47b5-8bb9-164aee94b4c2.

A second clean installation and default run from git archive of commit 9fe79d1 passed typecheck, lint, all 57 unit tests, the production build, 105 UI cases with one existing desktop skip, and all 10 offline cases. Report 49 records that several publishers restrict automated retrieval.

Gate 8 passed in [report 51](evidence/guardian/51-final-polish-gate8-pass.md). The guardian verified all 1,029 committed files against the release export and approved this documentation-only completion commit.

## Publication (2026-11-25)

The owner chose polish, then publish. The rater checked the polish commit a6fc7ab on a clean RAM-disk export:
- typecheck and lint: pass;
- npm test: 57/57;
- build: 281,462 gzip bytes;
- test:ui: 105 passed, plus the 1 pre-existing skip;
- test:offline: 10/10;
- E1–E7 and P1–P3 confirmed on the built site.

The supervising audit confirmed it independently and found nothing blocking. `main` was fast-forwarded from edd2e8c to a6fc7ab and pushed (no merge commit, no force). The rater's polish screenshots are in docs/screenshots/progress/polish-rating/.

### Known follow-ups for the owner (non-blocking, from the supervising publication check)

- The Rules & refereeing collections still show "Public document access is incomplete — medium priority · Several CMAS downloads lead to account sign-in". That is out of date now that the nine CMAS documents are read, and "medium priority" is a research label.
- The supplier-directory description says "explicitly identify defunct leads" (library, equipment category, search card). The SA Underwater Sports Gear page says "The supplier archive attributes…" and has two unrelated sentences about Core.
- The French broadcast page is titled "FFESSM direct-video hub", which names the web page rather than the Sarcelles round it reports.
- The Tasmanian page's key facts name private individuals for minor matters (door-prize voucher donors, an award winner, a video producer). Consider trimming it to the results.
- On practice cards, the task description is the one part without a label.

### Source media round

Guardian report 52 PASS approved plan gate 1 and Media A preflight gate 2. Source inventory is in progress.

Guardian report 53 FAIL at Media A gates 3–5 and full B preflight. Gate 6 passed for the inventory-only diff. A53-1 identified the missing club highlight and portal film, unrelated sport-diving broadcasts and a misidentified CMAS competition. A53-2 identified vector figures absent from the PDF inventory. A53-3 identified decorative images and opaque filenames counted as substantive images. A53-4 identified missing archive identity and a historical French edition conflated with its successor. A53-5 documents external access gaps including authentication, removed pages and defunct domains. Inventory completion and final approval remain open.

A53 remediation added the homepage highlight, the viewed UWH Portal film, the linked Chicago and Stirling playlist programmes and page-level PDF diagrams. The inventory now distinguishes the October 2026 successor, records PDF hashes and removes the identified non-hockey and decorative items. The ITA webinar playlist relates to clean sport across disciplines and has no underwater hockey programme identified by title. The Stirling playlist hides one unavailable video.

Report 54 passed the amended plan, the identified PDF and video corrections, and Media B preflight for verified programmes. Media A remains FAILED. A54-1 identified unrelated FVAS promotions and captions still missing from the refused-image review. A54-2 identified tracking parameters on three parked-domain redirects. A54-3 preserves the 29 access gaps and one historical original. The six preliminary checks passed on the earlier remediation snapshot (59 unit, 105 UI, 10 offline).

Report 55 approved implementation of the 445 verified source video presentations (386 players and 59 watch cards across 35 source pages) at gates 3–6 and preflight for related placements. The independently executed browser parity test passed on desktop and mobile. Media A still has external access gaps. The guardian confirmed tracker removal and identified further image classification work including the FEDAS YouTube button and a shop gift certificate.

A55 review identified the remaining unlabeled product and gameplay images, retired social buttons, unrelated promotions and placeholder URLs, and recorded expired images separately when their subjects could not be verified. No refused image is displayed in the site.

Report 56 review found that the placement rule for flick instruction also matched two FLICKBACK archival finals. The 2026 Canadian nationals reel lacked a placement on the event entry, and the Manila Invitational and Tasmanian promotional film lacked applicable routes. The corrected mappings include positive and negative subject regressions. Independent D preflight passed for seven Commons images and 39 previously authorized club stills.

A56-1 recheck found that the two remaining Hydro URLs are responsive versions of the previously reviewed promotional images. The temporary Google Sites URLs were rechecked on their publisher pages. The images linked to the Atlantis and Singapore homepages are repeated masthead graphics. Singapore’s three achievement illustrations are trophy, target and people icons. All are counted with decorative exclusions.

Report 57 passed verified Media C gates 3–6 after rechecking collection-specific placements, including the club activities, drill and tactical sequence collections with unrelated query filters present. The A55/A56 classification issues are closed. Full R-MEDIA-1 remains blocked by original-source access. The verified route set has 745 distinct related programme placements on 57 routes.

The first D validation identified four serious contrast failures in both browser layouts during category selection. Interpolating both text and background caused the selected and unselected chip colours to converge briefly. Subcategory links now change the text and background together immediately. The new full-route accessibility test remains enabled.

Report 58 approved the rights-cleared image implementation and technical gates 3–6. The site publishes seven new Commons files (587,104 bytes) and reuses 39 local club files on their source entries. The final ledger records 1,516 refused image occurrences, 46 published source-image occurrences and 22 additional image placements. D2 passed 64 unit tests, 137 UI cases and 10 offline cases, with one pre-existing desktop skip and 281,618 initial gzip bytes. Additional checks validated exact player-target parity and local image URLs across all 241 source entries and the main navigation. Full-project approval and the rating handoff remain blocked by the inaccessible originals.

Report 59 verified the committed product candidate fcee2e2 from a fresh RAM-disk Git archive and npm ci. Typecheck and lint passed, all 65 unit tests passed, the build precached 241 entry chunks at 281,618 initial gzip bytes, the UI suite passed 139 tests with one existing desktop skip, and all 10 offline tests passed. The four progress receipts and screenshots are present. Gates 7 and 8 are BLOCKED solely by the 29 unavailable source bodies and the unavailable historical French original. Reopen the ledger rows marked “access gap” or “original unavailable; successor inspected” when original copies or working publisher URLs become available. No rating handoff or publication has taken place.

### Source media round two

The round-one rater scored 85/100. Open findings are M1-1 (30 original bodies need archive and publisher-equivalent investigation), M1-2 (217 distinct programmes have title-only summaries without public-description review), M1-3 (supplementary Commons attribution, Technisub placement and Coast Guard caption), M1-4 (12 roster punctuation errors and refused GoPro image labels), and M1-5 (289 and 232 cards shown without grouping). Final approval remains open pending independent review and clean validation.

Report 61 passed M1-4 at gates 3–6. It checked all 12 roster captions and 13 refused ACT photographs.

The rater added G1 (referee rule and signal links), G2 (provider capitalization), G3 (club media decision) and G4 (sort by description and document the broadcast category design).

### Owner decisions

Can the club supply its five distinct reels shown in 30 Instagram watch-card placements and eight club-site videos as files, or upload them to YouTube or Vimeo for in-page playback? They currently use watch links to their publishers.

Report 63 passed the Commons attribution, fin placement and Coast Guard corrections (M1-3), including desktop and phone image routes.

Report 64 passed G2 at gates 3–6 and verified YouTube names on desktop and mobile.

Report 65 identified four referee cards whose rule lines needed a concrete explanation of the offence. The local rulebook now explains the second teammate’s responsibility in the corner, pushing off with the free arm, body obstruction and using the body or glove to stop a goal.

Report 66 passed the revised plan and G1 gates 3–6. Fifteen of 21 referee programmes have clause links. The six broader programmes each have an editorial reason in scripts/referee_clauses.json.

The two outstanding source decisions are whether to supply the BOA introductory course or retain its sign-in notice, and whether to supply an original catalogue for SA Underwater Sports Gear (sausgear.com) or retain its historical listing. The public BOA coaching scheme describes a different resource. Both Wayback indices were queried for each entry. The five club reels and eight club-site videos above remain an independent playback decision.

Report 67 identified relative lazy-image URLs and omitted inline backgrounds. The three CMAS rules photographs, the Core detail and the MyOctopush cover were visually checked. The BentFish splat is repeated branding.

Report 68 passed the revised plan and archive review at gates 3–6. Of 30 gaps, 27 now have archived originals and one has the official NCBI equivalent. BOA and SA Underwater Sports Gear remain owner decisions. Progress screenshots 100 went to the owner’s progress thread.

Report 69 found six chapter-summary errors. Three absorbed the timestamp from the previous line, two merged simultaneous fixtures and one presented a panel discussion as a scheduled match. Each corrected summary has the supporting original chapter lines in the description evidence.

Report 70 passed M1-2 and closed all six chapter findings. Of 354 distinct player programmes, 352 returned public descriptions (including empty descriptions) and two have publisher-backed playback notices. Empty or boilerplate evidence supports each of the 137 title-only programmes.

Report 71 passed M1-5 and G4. With groups closed at 390 px, the Match broadcasts video section measures 1,764 px for 289 programmes and UWH NEWS measures 1,380 px for 232. Progress screenshots 101 and the counts were sent to the owner.

During final review the guardian found that the French procedures article and extent register still described the September 2025 edition as unavailable and the current README and provenance repeated that claim. The November 26 archive inspection verified its 46 pages independently of the 47-page successor. The edition and current access statements require reconciliation.

Report 72 returned FAIL for A72-1 after verifying all six commands on 020a068. Report 73 passed the amended reconciliation plan and implementation preflight.

Report 74 passed the edition correction and closed A72-1. The source entry and extent register distinguish the September 2025 original (46 pages) from the October 2026 successor (47 pages). All six checks passed, with 72 unit tests, 151 UI passes and one existing skip, 10 offline passes and 281,621 initial gzip bytes.

Report 75 returned BLOCKED at gates 7–8 on 8c949ff. A clean committed export passed typecheck and lint, 72 unit tests, the production build (241 entry chunks, 281,621 initial gzip bytes), 151 browser tests with one existing desktop skip, and all 10 offline tests. The French-edition finding A72-1 is closed. Universal R-MEDIA-1 coverage remains BLOCKED only for boa-intro and excluded-5. The guardian authorized an evidence checkpoint and the rating handoff under the rater’s round-two brief. The independent rater has yet to score this candidate.

### Source media round three, 2026-11-26

Round two received 93/100 before the guardian cap and 89/100 afterward. The round-three work covers M2-1 (52 incomplete chapter guides), M2-2/H1 (15 rule references), H2 (redundant rule notes), M2-3 (shared-video attribution), M2-4 (Nova evidence, label and placement), M2-5 (historical verdict and attribution), M2-6/H3 (season labels and the Rules & refereeing category) and M2-7 (scope authorization).

The owner decided on 2026-11-26:

- For boa-intro and excluded-5, **"Accept as limits (Recommended)"**. The option read: "Keep both as documented gaps with the access notes they already have. The requirement is changed with your approval and the round can pass."
- For the club’s five Instagram reels (30 source cards) and eight club-website videos, **"Keep as links (Recommended)"**. The option read: "Leave them as 'Watch on Instagram / club site' cards with written summaries. No change needed."

The first decision amends R-MEDIA-1 for those two named entries alone. The second settles G3. Report 75’s original verdict was BLOCKED. Its rating handoff was permitted by the rater’s round-two brief. The owner authorized these decisions today, after the round-two rating.

Report 77 passed the historical corrections, both owner decisions and the amended R-MEDIA-1. The independent review verified 239 inspected bodies, the two retained access records and all 38 club watch cards.

Report 78 passed the full-guide summaries. It verified all 52 description hashes and chapter sequences, match counts including repeated commentary visits, and the published summaries.

Report 79 passed all 15 rulebook references. Out-of-bounds now links to signal 13.1.25 and illegal advancement to foul 16.3.5. Fourteen cards show the clause without an extra topic restatement. The fifteenth keeps the uploader’s gloving example.

Report 80 passed neutral wording for all eight affected Chicago drills, including the shared flick recording. The guardian checked 66 presentations across 14 routes.

Report 81 passed the Nova evidence, title-only flag and placement correction. Its source player remains available. The three unsupported newcomer placements were removed. Across the site 138 distinct programmes now have the title-only label.

Report 82 passed the revised season labels and rules topic groups. At 390 px the 21-programme video section is 307 px high with the four topics collapsed. The owner received the two production screenshots in progress/102-round-three-media and the current counts (receipt 91257fc2-bb5e-4e0e-b1a6-4899c65b3fad).

Final review found a second form of the first-chapter problem. The 52 template corrections from report 78 stand. Other broadcasts described a single opening score or a chapter showing two simultaneous games. These need full-guide summaries too. The original timing and rule accuracy checks still apply.

Report 83 returned FAIL only for A83-1. Fifteen more match guides need the full-programme treatment, in addition to the 52 verified in report 78. Report 84 passed the revised plan and preflight after checking the availability of all 170 substantive provider descriptions.

Report 85 passed A83-1. Screening all 170 substantive provider descriptions found 67 multi-match guides in total. Each now covers the full recording, including the 15 additional feeds. Two court-switching guides distinguish the minimum confirmed match count from repeated or contradictory chapter labels. All six remediation checks passed.

Report 86 returned PASS at final gates 7–8 on c702222 and authorized the local completion commit. The six default checks passed on a clean export: typecheck, lint, 76 unit tests, a 241-entry production build with 281,617 initial gzip bytes, 155 UI passes with one existing desktop skip, and 10 offline passes. All 67 multi-match guides cover the full programme. Zero first-chapter-only broadcast summaries remain. The site has 138 distinct title-only programmes across 296 presentations and 15 clause-linked programmes across 144 presentations. All mandatory requirements are VERIFIED under the 2026-11-26 scope. The independent rating is pending.

## Direct video embeds, 2026-11-27

Report 87 returned FAIL at gates 1–2. E87-1 identified six missing traceability rows, two obsolete approvals and the superseded activation criterion. E87-2 identified missing numerical limits, the ungrouped check, a provider hostname, positive request verification and screenshot receipt criteria. The revised matrix and plan address both findings for preflight review.

Report 88 passed gates 1–2 on 3564009 and closed E87-1 and E87-2.

The initial provider-navigation test listens for Playwright request events and aborts provider responses. After the page settles at the top, it records attempts, then scrolls an actual player into view and checks its exact URL was requested. At both 1440 × 1000 and 390 × 844, Match broadcasts and UWH NEWS each made zero requests with all groups closed. Fouls made six requests for 21 programmes at both widths. Chromium prefetches nearby lazy frames before they enter the viewport. Fifteen players remained unloaded in this first view.

The six production captures are in docs/screenshots/progress/103-direct-embeds. All three routes showed actual YouTube artwork and controls. The progress receipt was 6ee4e999-c1e3-4c69-a652-98c45c18d5b9. The refreshed 390 px fouls capture shows the settled “The Rule Book” poster. Its iframe measures 358 × 201.375 CSS px and the provider thumbnail fills the 358 × 201 px interior. The bands and title treatment belong to the YouTube presentation. Match broadcasts now aligns the disclosure dividers with the player column.

### Known follow-ups for the owner

The live cross-origin axe scan found three issues in YouTube’s player. The title control (.ytmVideoInfoVideoTitle) failed aria-allowed-attr (critical), the player container (#movie_player) failed aria-prohibited-attr (serious), and the channel avatar (.ytmVideoInfoChannelAvatar) failed button-name (critical). YouTube controls that markup. Each card retains its labelled “Watch on…” alternative. The site audit covers atlas markup, including the player iframe elements. The live scan and screenshots establish frame loading and rendering. Playback availability for an individual programme depends on its publisher.

### Guardian review

Report 89 passed the planning and changed-requirement gates for the planner’s R-EMBED-6 clarification at 9921c9c. The milestone runtime review follows separately.

Report 90 passed milestone gates 3–6 on 3d12359. The guardian reconciled all 1,205 video presentations across 98 routes, including 1,090 official player placements, and independently checked all six grouped routes with their disclosures opened at both widths. All 12 opened-group axe checks passed under the clarified scope. The clean export of 9921c9c contained the identical application and tests. Typecheck, lint, all 76 unit tests, the 241-entry production build, 161 UI tests (one existing desktop skip), and all 10 offline tests passed. Initial JavaScript was 281,617 gzip bytes against the 379,203 limit. All eight amended or new requirements are VERIFIED.

Report 91 passed final gates 7–8 on 02b217d after reconciling 44 current specification identifiers, all 121 mandatory VERIFIED traceability rows, the guardian history, production captures, progress receipt and default test results. The independent rating follows exact-commit revalidation.

## Coach whiteboard, 2026-11-28

Branch `feat/coach-whiteboard` created from `feat/embedded-wiki` at 2fba9f3. The owner's request of 2026-11-27 is recorded verbatim in DECISIONS D-5; SPEC adds R-BOARD-1 to R-BOARD-18 (mandatory) and R-BOARD-S1/S2 (should); PLANS adds Milestone W with AC-W-1 to AC-W-18; TRACEABILITY has twenty new rows, all NOT STARTED. Temporary files, npm cache and Playwright output use a RAM disk. Next: guardian gates 1–2 for the plan before any implementation.

Report 92 returned FAIL at gates 1–2 on ca1bd2e. Findings: W92-1 the owner's "Opus 5.5 High agents" instruction had no requirement or row; W92-2 court and formation checks relied on implementation constants and allowed a visibly different diagram; W92-3 roster transitions (send to bench versus remove, Reset with an edited squad, Blank) were not distinct; W92-4 touch and mouse checks did not prove Pointer Events, capture, pen input or click-independent selection; W92-5 fit checks missed reachable controls, the 390 journeys and presentation restore; W92-6 undo/redo covered only part of the board actions; W92-7 storage method failures, complete round trips and on-device privacy were untested; W92-8 the legend was checked in the intermediate SVG instead of the PNG; W92-9 SVG hit regions, keyboard-only and tap-only journeys and the depth/opposition cues lacked criteria; W92-10 an additions-only test diff could hide skipped coverage; W92-11 report existence could not prove PASS ordering, local-only delivery or receipts; W92-12 traceability evidence cells were generic.

Plan revision 2 answers each: R-BOARD-19 and AC-W-19 (builder metadata); literal geometry and formation oracles in AC-W-2 and AC-W-4; transitions (a)–(l), Reset and Blank in AC-W-8; capture, pen and click-cancelled taps in AC-W-5; five-size fit with selections, presentation restore and 390 journeys in AC-W-3; the full mutation inventory in AC-W-11; four storage failures, round trips and request audit in AC-W-12; decoded-PNG pixel checks in AC-W-13; hit regions and separate journeys in AC-W-14; baseline test-list comparison in AC-W-17; PASS-ordering, ref and receipt checks in AC-W-18; per-row planned evidence in TRACEABILITY. D-5 item 8 now keeps the existing sidebar behaviour (measured at 1180×820: the header and wiki bar take 145 px and the breadcrumb 44 px; the fixed column leaves the board more height than the drawer).

Builder run metadata (R-BOARD-19), from `orchestrator_capabilities` at the start of this run: role implementation, inherited model claude-opus-5-5 (Claude Opus 5.5), effort high, fast mode off. Protected refs before work: main a6fc7ab, feat/embedded-wiki 2fba9f3. Temporary files, npm cache and Playwright output: RAM disk /Volumes/CoachRAM.

Report 93 returned FAIL at gates 1–2 on 0e08e25 (W92-6 closed, the rest partial). Findings: W93-1 no BL position could satisfy both the coordinate box and the arc distance; W93-2 revision 2 reversed the route-specific "Browse wiki" drawer; W93-3 Reset was not compared with the full Strike oracle; W93-4 a click-length delay before selection could pass; W93-5 opposition depth and facing changes were unchecked; W93-6 same-origin requests carrying coordinates could pass the privacy check; W93-7 the PNG check could pass without the court outline or arrow symbols; W93-8 test titles do not prove execution parity; W93-9 the checked-out feature branch was not verified; W93-10 builder settings were not tied to an identified run; W93-11 hash and visual checks do not establish original SVG construction. Non-blocking: the PLANS introduction still said R-BOARD-1–18.

Plan revision 3: a defined glyph anchor and a recalculated oracle (F 457,295; MM 332,305; ML 406,250; MR 422,363; BL 208,291; BR 128,326) with the BL check on the head point (238 ± 15) and a corner-by-corner consistency table; the drawer restored on the whiteboard route at every width (D-5 item 8) with drawer tests at 1180 and 820; Reset compared with the whole oracle; selection asserted on pointerdown with the finger held; opposition depth and facing checks; a request audit that fails on any non-static or state-bearing request; PNG checks for outline, goals, arrows, all legend symbols, labels and key plus a guardian checklist; JSON-reporter outcome parity against a 2fba9f3 export; current-branch and per-commit ancestry checks; source, reference and dist review for original construction; and the introduction now says R-BOARD-1 to R-BOARD-19.

Implementation run identifier (R-BOARD-19): T3 thread `thread:delegated-task:command%3Amcp%3Abdada637-3497-4db6-8830-bde228a99358%3Adelegate-task%3Af23306ba-e9a6-4deb-bcde-214aec665272` (reported as `parentThreadId` by `orchestrator_capabilities`), delegated from owner thread d30450c9-5255-403c-92a8-5b6bed7c84a5 as the implementation sub-agent; resolved model claude-opus-5-5, effort high, fast mode off. W commits carry the `Co-Authored-By: Claude Opus 5.5` trailer; the list is recorded as parts land.

Report 94 returned FAIL at gates 1–2 on 7c94b07 (nine of eleven W93 findings closed). Findings: W94-1 an allowed `?t=` suffix could still carry a coordinate; W94-2 the branch was checked only at completion, not at each part commit; W94-3 nothing required the court to fill its available space; W94-4 the owner-supplied attribution and the no-dimensions rule had no acceptance check; W94-5 part messages, the final handoff and the guardian delegation settings were not checked. Non-blocking W94-6: the oracle's corner calculations were misstated and the BL y tolerance could reach 11 units off the line.

Plan revision 4: a production zero-request journey after warming, with a recorder self-check that flags a coordinate-bearing static request, plus a unit scan that every `localStorage` reference is inside a `try` in storage.ts (AC-W-12); a contemporaneous part log with branch and HEAD per commit, message text with the three paths, receipts and the list of every started agent with its settings (AC-W-18, docs/evidence/whiteboard/part-log.md); a 97 % scale-to-fill check in normal and presentation mode (AC-W-3, R-BOARD-3); copy checks for "the owner-supplied example", no publisher attribution and no physical dimensions (AC-W-16, R-BOARD-16); a final-handoff field checklist (AC-W-18); and corrected oracle arithmetic with BL moved to (208, 294) so the whole ± 3 box stays within 9 units of the centre line.

Report 95 returned FAIL at gates 1–2 on 3eb4da6 (W94-1 to W94-4 and W94-6 closed; W94-5 partial). Findings: W95-1 the final handoff could not be verified at a gate that precedes its own commit; W95-2 the delegation log was checked only against itself; W95-3 reuse of the installed dependencies and preservation of owner files had no check. Plan revision 5 splits the evidence due at gates 3–6, gates 7–8 and after the final commit (a post-commit delivery check that fails on a stale HEAD or a missing final verdict); has the guardian compare the implementation thread's actual agent-start calls, capability call and absence of polling with the part log, and resolve each part receipt to the delivered owner-thread message; and adds a workspace snapshot (docs/evidence/whiteboard/workspace-start.md) with dependency hashes and untracked paths, plus deletion and cleanup-target checks. R-BOARD-18 in SPEC now states these obligations.

Report 96 returned FAIL at gates 1–2 on 9fbb8d3 (W95-3 closed; W95-1 and W95-2 partial). Findings: W96-1 the delivered handoff's branch name was not checked; W96-2 a review runner could write a report without actually invoking plan_guardian; W96-3 the no-wait rule would wrongly reject the unrelated `sleep 4` for the dev server start. Non-blocking W96-4: name the part-6 records at gates 7–8. Plan revision 6 checks both branch name and hash in the delivered text, matches each report to its runner's actual plan_guardian invocation and returned result, judges waits against each delegate's `next` instruction (unrelated local waits pass), and names the part-6 commit, branch/HEAD pair, ancestry and receipt at gates 7–8.

Report 97 returned PASS at gates 1–2 on 4ce1c7e: W96-1 to W96-4 and every earlier partial finding closed; all 19 mandatory requirements have binary criteria and W rows. Milestone W begins. Reports 92–96 (FAIL) and 97 (PASS) are committed under docs/evidence/guardian.

Part 1 committed at 3432a2d. Supervisor feedback on the part-1 captures, received 2026-11-28 in the owner thread (verbatim): "1. The board is too small for a coaching tool. At 1180×820 the site header, search bar, "Browse wiki" bar, breadcrumb, title row and hint take about 390 px, leaving a court about 580 px wide with swimmer glyphs about 45 px long. Outside Present mode, give the court most of the screen on tablets: collapse or shrink the wiki chrome on this route, move the hint into the toolbar or dismiss it after first use, and make the legend collapsible so the court can use that width. In Present mode the court should fill the screen. 2. Text on the board is too small to read from arm's length: the squad-member names under players are about 8 px. Minimum 12 px rendered at 1180×820, larger in Present mode. Position labels should stay clearly larger than names. 3. Labels collide: "BR" overlaps BL's depth badge. Place labels so they never overlap another piece's glyph or badge in the default layout, and keep them attached sensibly when a piece is dragged or turned. 4. Each piece needs a hit area of at least 44×44 CSS px at every supported size, even though the glyph is smaller. Add a test that measures it. 5. Portrait 820×1180: about 240 px of empty space sits below the legend while the court is 640 px wide. Let the court grow. Add acceptance criteria for 1, 2 and 4 to the plan so the guardian checks them." Plan revision 7 adds R-BOARD-20 and AC-W-20 to AC-W-23 (covering items 1–5, including label placement for item 3) and revises D-5 item 8. The plan change goes to the guardian (gates 1 and 6) while implementation continues; no completion gate is passed before its verdict.

Report 98 returned FAIL at gates 1 and 6 on e681724. Findings: W98-1 the hint had no criterion; W98-2 the portrait threshold accepted the reported 640 px court and presentation fill was only relative to its own stage; W98-3 a caption left at its old place could pass the drag check; W98-4 (non-blocking) the PLANS introduction listed requirements 1–19. Plan revision 8: AC-W-20 now covers the hint (inside the selection toolbar, gone after first use), a reserved toolbar height so selection never resizes the court, pool-fraction floors measured on the implementation in progress (1180×820 legend shown 0.56 / hidden 0.645; 1024×768 0.544 / 0.616; 1440×1000 0.58 / 0.688; 820×1180 0.94 / 0.94; 768×1024 0.845 / 0.94) with a 0.90 portrait floor that rejects the reported 0.78, and presentation fill relative to the viewport and visible controls for both legend states; AC-W-21 requires at least 14 px names in presentation; AC-W-23 requires captions rendered inside their piece's group and a reproducible crowded drag (F to 382,262, then ML rotated 90°) in which a stationary caption fails; the introduction lists R-BOARD-1 to 20. AC-W-4's 45-unit label check now measures to the piece's swimmer segment rather than the anchor point, because R-BOARD-20 makes labels larger and places them clear of neighbours; this is put to the guardian explicitly.

Report 99 returned FAIL at gates 1 and 6 on fd97885 (W98-1 to W98-4 closed). Findings: W99-1 the plan text required "Nothing selected." even while F was selected; W99-2 measuring AC-W-4's label distance to the swimmer weakened the approved anchor bound. Plan revision 9 keeps the original 45-unit anchor bound (nearest point of the label's text box to the anchor) and adds it to the AC-W-23 default-layout checks; the caption puts the position label on the line nearest its swimmer so the bound holds with larger text. AC-W-20 now states the three hint transitions (first selection, deselection, first tool change) separately.

Report 100 returned PASS at gates 1 and 6 on 70ce682 (W99-1 and W99-2 closed; W100-1, a missing period, non-blocking). Plan revision 9, with R-BOARD-20 and AC-W-20 to AC-W-23, is approved. Part 2 committed at 411dad3.

Supervisor feedback on the part-2 captures (2026-11-28, verbatim): "1. Phone (390×844): the toolbars and selection bar take about 700 px, so the court starts below the fold and a coach cannot see the piece they are editing. On narrow screens make the tools a single compact row (icons with accessible names, still 44×44) and show the selection controls as a bottom sheet or a compact row that leaves the court visible. Criterion: at 390×844 with a player selected, the whole court is inside the viewport. 2. 1180×820: the name "Player 5" sits on the dashed arc and touches BL's glyph. Names must stay readable against court lines (a light backing behind the text is fine) and clear of glyphs in the default layout." These become AC-W-24 and AC-W-25 in plan revision 10, which goes to the guardian before the completion gates.

Owner decision D-6 (2026-11-28, verbatim: "just use opus 5.5 not gpt"): guardian audits from report 101 run as fresh Claude Opus 5.5 agents (claudeAgent, claude-opus-5-5, effort high, fastMode false, review, async) acting under plan_guardian.toml and AGENTS.md. No Codex/GPT guardian was running when the instruction arrived, so none needed cancelling. Plan revision 10 updates AC-W-18's delegation check for D-6 and adds AC-W-24 (phone: compact icon rows and a bottom sheet keeping the whole court visible at 390×844 with a player selected) and AC-W-25 (light backing behind court text, no text over any glyph in the default layout). It goes to the guardian for gates 1 and 6.

Part 3 committed at 5c72089 (squad, bench, swaps, substitution, Reset, Blank, opposition; 64 browser tests pass in four projects). While preparing it the builder found and fixed a CSS regression in its own uncommitted edit (the rule collapsing the sidebar into the drawer on this route had been dropped); the committed part has the drawer.

Report 101 (first Opus 5.5 guardian, D-6) returned FAIL at gates 1 and 6 on ab9cf44. Findings: W101-1 AC-W-18 and AC-W-19 still named only Codex settings; W101-2 nothing replaced the Codex read-only sandbox; W101-3 "natural scroll position" was not binary; W101-4 the sheet controls were not named; W101-5 AC-W-25 did not say that touching fails, nor stop backings covering glyphs, nor set paint order. Non-blocking notes included two phone tool rows where the supervisor asked for one, and that work on AC-W-24/25 began before the gate passed (gates 1 and 6 are not completion gates; no completion step has been taken on those criteria). Plan revision 11: D-6 settings in AC-W-18/19; a review-isolation check (HEAD, refs and git status recorded before and after each Opus review); AC-W-24 with scrollY 0 before and after an untouched-scroll tap, a single tool row with a More menu, and every sheet control named with its expected result; AC-W-25 with a gap of more than 2 units for text and backing, and captions painted after markings, arrows and strokes.

Report 101's non-blocking findings, recorded here as AGENTS.md requires (W102-4): W101-6 the phone "single compact row" reading must be stated; W101-7 the phone sheet's content and court clearance with nothing selected were unspecified; W101-8 no binary check that review tasks carry no builder reasoning; W101-9 a second capability call after the provider change was not addressed; W101-10 the R-BOARD-20 row named no implementation locations for the sheet and backing; W101-11 the export's treatment of backings was unstated; W101-12 phone and backing work was built before the gate passed.

Report 102 (Opus 5.5) returned FAIL at gates 1 and 6 on 3946fa4 (W101-1 closed; W101-2 to W101-5 partial). Blocking: W102-1 AC-W-24 lacked the bench-member visibility case, an unscrolled rule at 390×664, a result for Done and a scrollY rule while sheet controls are used; W102-2 AC-W-25 did not put the backing beneath its own text or include the puck; W102-3 the isolation rule could not pass for report 101; W102-4 W101-6 to W101-12 were missing from STATUS (now above). Non-blocking N1–N9: enumerate the thread-check commands and note ignored paths; name the "Player 5" regression test; state that the default layout has no opposition; carry W101-7 to W101-11; update matrix statuses; Legend inside "More" must keep aria-pressed; define "single row" measurably; captions must not change hit testing; and building ahead of the gate (W101-12): the phone-sheet and backing code in 5c72089 is not evidence for AC-W-24 or AC-W-25 until those criteria pass a guardian audit, and the browser evidence for them will be produced after that approval.

Plan revision 12 answers all of these: AC-W-18 isolation from report 102 with an enumerated thread check, a thread-only check for report 101, review tasks limited to scope and output rules, and the permitted second capability call; AC-W-24 with four 390×844 visibility cases from fresh loads (hint showing, F, bench member, O1), an unscrolled 390×664 case, Done's result, scrollY 0 after every sheet control, the single-row measure, the More disclosure keeping Legend's aria-pressed, and the stated reading of "single compact row"; AC-W-25 with the backing beneath its own text, pointer-events none on captions, the puck in the clearance set, the opposition note, the named Player 5 test and backings in the export; the R-BOARD-20 row's implementation locations; and R-BOARD rows with committed work moved to IN PROGRESS.

Report 103 (Opus 5.5) returned FAIL at gates 1 and 6 on 97280e1 (W102-2, W102-4, N1, N2, N5–N9 closed). Findings: W103-1 the R-BOARD-18 row still required snapshots for report 101 and part-log row 10 lacked a note; W103-2 no bench-member case at 390×664; W103-3 hiding the empty phone sheet contradicted AC-W-20's "Nothing selected." status; W103-4 the opposition clearance sentence pointed at a case with no opposition; W103-5 the export-backing and pointer-events clauses had no measure. Plan revision 13: the R-BOARD-18 row and part-log row 10 state the report-101 thread-only check; AC-W-24 adds the 390×664 bench case and keeps AC-W-20 unchanged inside the sheet (it shows "Nothing selected." when empty, and Done leads there); AC-W-25 adds an explicit opposition case (O1 dragged to 560,240), a computed pointer-events and elementFromPoint check, and an export-markup backing comparison. The implementation will show "Nothing selected." in the phone sheet rather than hiding it.

Report 103's non-blocking notes (recorded per W104-2): N1 the R-BOARD-20 row said "More menu" (now "More disclosure (aria-expanded, Legend aria-pressed)"); N2 give W101 dispositions per item (below); N3 case (4) must say Add opposition is operated from the tool row without scrolling (now in AC-W-24); N4 at gates 3–6 the guardian checks report 101's runner thread and the isolation-after records (noted for those gates). W101 dispositions: W101-6 → AC-W-24's stated reading of "single compact row"; W101-7 → AC-W-24 (AC-W-20 applies inside the sheet; visibility cases 1 and 5); W101-8 → AC-W-18 review-task content rule; W101-9 → AC-W-18 capability allowance; W101-10 → R-BOARD-20 row implementation column; W101-11 → AC-W-25 export-markup comparison; W101-12 → recorded; the phone and backing code is not evidence until AC-W-24/25 are approved.

Report 104 (Opus 5.5) returned FAIL at gates 1 and 6 on d4f6fb8 (W103-2 to W103-5 closed, W103-3 conflict resolved, no weakening). Blocking: W104-1 the R-BOARD-18 row lacked the enumerated thread-check commands with the ignored-path note, the review-task content limit and the capability allowance; W104-2 report 103's notes were not in STATUS; W104-3 the isolation records in part-log rows 12 and 13 were incomplete (refs printed late or not at all; no ref moved); W104-4 no visibility case for the "Nothing selected." sheet after Done. Non-blocking: "More menu" wording in the R-BOARD-20 row; the Add-opposition step in case (4); the export comparison should include fill; whether O<n> gets a backing; record the 390×664 reading. Plan revision 14: the R-BOARD-18 row now carries all three checks; the notes are recorded above; rows 12 and 13 state exactly what was captured and when, and from report 105 each isolation record is one command's verbatim output; AC-W-24 adds case (5), Done then "Nothing selected.", and the Add-opposition step; AC-W-25 adds fill to the export comparison (mirrored in the R-BOARD-13 row) and gives opposition numbers a backing. Recorded reading: SPEC's "on phones the whole court stays visible" is read through the supervisor's verbatim criterion at 390×844; at 390×664 only the selected piece must stay visible, because the court and a team-player sheet cannot both fit in 664 px.

Report 105 (Opus 5.5) returned FAIL at gates 1 and 6 on 8885abb: W104-1 to W104-4 and all five report-104 notes closed, no weakening; isolation held in substance. Blocking: W105-1 part-log row 14 said the before-record was committed with it, but it was kept outside the tree and quoted in the task, which the plan did not allow. Non-blocking: copy the PLANS isolation clauses into the R-BOARD-18 row verbatim; say outright that no piece is selected in case (5); run the other backing checks in the opposition case; use full SHAs. Plan revision 15 defines the five-step isolation procedure in AC-W-18 (commit the row, record, delegate quoting the record, record after, append both), copies the clauses into the R-BOARD-18 row, corrects row 14 and appends both records for review 14, states the selection expected in each visibility case, extends the opposition case to every backing check, and uses full SHAs.

Report 106 (Opus 5.5) returned FAIL at gates 1 and 6 on d11ed31: W105-1 closed in substance, report 105's notes closed, no weakening. Blocking: W106-1 the full-SHA rule was dated "from report 105", which fails report 105's before-record (short SHAs, taken under revision 14). Non-blocking: the task-content sentence omitted the allowed before-record; step (5) said "to that row" though records go in a section below the table; where the before-record waits between steps was unstated. Plan revision 16 starts the full-SHA rule at the report-105 after-record and accepts the short-SHA before-record, adds the before-record to the task-content sentence, names the section and the waiting file (/Volumes/CoachRAM/iso-before-NN.txt), and mirrors this in the R-BOARD-18 row. Review-15 isolation records are in the part log.

Report 107 (Opus 5.5) returned PASS at gates 1 and 6 on e56f8f4: W106-1 and report 106's notes closed, no weakening. Plan revision 16 (R-BOARD-1 to R-BOARD-20, AC-W-1 to AC-W-25) is approved; AC-W-24 and AC-W-25 evidence will now be produced. Non-blocking notes, to be folded into the next plan revision: W107-1 say that report 105's before-record was also a single command; W107-2 step (3)'s allowed task content should also list "commits to read"; W107-3 state that NN in iso-before-NN.txt is the part-log review number.

Parts 4 and 5 committed at 2eb819f and e0edadc. Supervisor feedback on the part-5 captures (2026-11-28, verbatim): "Long names. In the export and on screen, "Player 10" already touches the right edge of its bench box. Real names are longer. With a 20-character name and a full bench (4 or more on the bench), names must stay inside the bench boxes and must not cover neighbouring pieces on the court: truncate with an ellipsis or shrink within a readable minimum, and keep the full name in the accessible name and the squad list. Add a browser test with long names at 1180×820 and 390×844, and check the exported PNG too." Plan revision 17 adds AC-W-26 for this and folds in report 107's notes (W107-1 single-command wording, W107-2 "commits to read", W107-3 meaning of NN). It goes to the guardian for gates 1 and 6; meanwhile part-6 work proceeds in a copy of the tree on the RAM disk so the repository stays untouched during the review.

Report 108 (Opus 5.5) returned FAIL at gates 1 and 6 on 32adc01 (W107-1 to W107-3 closed; no weakening; supervisor quote verbatim). Blocking: W108-1 SPEC said long names stay in full in the export's text, contradicting AC-W-26; W108-2 the bench-box edge and the backing were undefined; W108-3 presentation mode, 820×1180 and larger benches were untested; W108-4 AC-W-26 could pass without showing or truncating any name, and the names and truncated form were undefined; W108-5 isolation broken: the builder's working copy symlinked the repository's node_modules and its Vite and Playwright runs rewrote the ignored node_modules/.vite/deps during the review, and a Vite server rooted in the repository was still running. Non-blocking: W108-6 long court names were not checked against other captions; W108-7 the R-BOARD-18 row should mirror the single-command wording, iso-after-NN should be named, AC-W-26 assigned to a part, the default bench re-checked, and the STATUS quote marked as an excerpt (the part-5 quote above is an excerpt, verbatim).

Plan revision 18: the SPEC sentence now says the export shows the same shortened names as the screen; AC-W-26 defines the outline edges, slots and the truncated form, names the eight 20-character test names, adds boards with five, eight and forty bench members, 820×1180 and presentation mode, requires every bench name to be rendered and at least one truncated, includes the own glyph and the backing, checks court captions against each other, re-checks the default bench, and is assigned to part 6; AC-W-18 requires builder processes and caches to stay out of the repository during reviews, with a guardian find -newer check; the R-BOARD-18 row mirrors the single-command wording and names iso-after-NN. Revision 18 also adds "(O1)" to the opposition accessible name in AC-W-14: axe found that the piece's visible label must be part of its name (label-content-name-mismatch, WCAG 2.5.3); the same check found the court text ran together ("FPlayer 1"), now separated. The dev server on port 4321 was stopped and the working copy has its own node_modules.

Review 18 (plan revision 18) failed inside the reviewer with "Claude API unknown" before writing report 109; it left the repository unchanged (records in the part log). The same scope is re-run as review 19.

Review 19 (the re-run of plan revision 18) also failed inside the reviewer ("Claude sent nothing for 10 minutes") without a report; the repository was unchanged, ignored paths included. The scope is re-run as review 20.

Published 2026-11-30 on the owner's instruction (D-7): `main` fast-forwarded to `feat/coach-whiteboard`, so the part-5 whiteboard is on the live site. Milestone W is still incomplete and unverified; report 108's FAIL findings remain open, review 20 left a before-record but no report and is to be re-run, and part 6 is not built. The direct video embeds (Milestone E, reports 90–91 PASS) were published the same day by fast-forwarding `main` to 2fba9f3.

Owner feedback D-8 (2026-11-30, verbatim: "make the player selection better, and no shadow behind the text"): the selection is now one solid capsule around the swimmer and badge (focus ring hidden while selected), and caption backings are removed from the court, bench and export. Plan revision 19 amends AC-W-25 and adds AC-W-27; it needs the guardian's gate-6 review together with revision 18. Typecheck and lint pass; the whiteboard suite passes 116 of 116 in four projects. Known effect: without backings, court lines can run through a caption (at 1180×820 the dashed penalty arc crosses "Player 5").

## Formation library, 2026-11-30

Owner request D-9 recorded verbatim. Research in research/uwh_formations_2026-11-30.json: 3-3 is the standard beginner formation (SFUWH, Wikipedia); advanced US teams often play 1-3-2 (SFUWH); 2-3-1 is trained by SFUWH and, per RumbleFish, played by pretty much everyone in New Zealand at club level "or a similar form of it in a 2-1-2-1 style"; Wikipedia names New Zealand's 2-1-2-1 the "box formation"; 2-2-2 is listed as common (Wikipedia). (Corrected after report 109: the "box" name is Wikipedia's, not RumbleFish's; 3-2-1, which only the atlas playbook mentions, was removed by the owner, D-10.) The Atlantis 1-3-2 page (script-rendered) and the Collegian article (403) could not be read. SPEC adds R-FORM-1 to R-FORM-6, PLANS adds Milestone L (AC-L-1 to AC-L-8, plan revision 20), TRACEABILITY six rows NOT STARTED. Next: guardian gates 1–2 on revision 20, with gate 6 for revisions 18 and 19.

Process note: Milestone W's AC-W-18 requires main and feat/embedded-wiki at their recorded commits and no origin/feat/coach-whiteboard ref. The owner's publication instructions (D-7, D-8 deploy) moved main and pushed the branch, so AC-W-18 cannot pass as written; this needs the owner's decision or a plan amendment, and is flagged for the guardian.

Report 109 (Opus 5.5, review 21) returned FAIL at gates 1–2 for plan revision 20 and at gate 6 for revisions 18 and 19, on dff392c. Findings:
- L109-1 3-2-1 had no outside source of use; L109-2 the "Box" name was credited to RumbleFish, which never uses it (Wikipedia does); L109-3 no criterion for research accuracy; L109-4 diagrams and line grouping had no literal anchors or rule; L109-5 the player-to-spot mapping was undefined; L109-6 boards with the new codes had no save, reload or rejection criterion; L109-7 short squads, leftovers and the title after an own formation were unspecified or unasserted; L109-8 blocked storage, the damaged-entry notice text, a no-network check and name rules were missing; L109-9 touch and mouse use, Escape and the guidance text were unasserted; L109-10 AC-L-8 ran fewer than the six default commands; L109-11 Milestone L was being built in a scratch clone before the gate-2 verdict (nothing reached the repository); L109-12 (non-blocking) depths, facings and the 2-2-2 use wording.
- W109-1 revision 19 dropped "readable against court lines" without authorisation, and AC-W-25 named a test that did not exist; W109-2 ruling: the owner authorised every ref change, so AC-W-18 must be amended, not waived, and D-7 and DEPLOYMENT.md must list every publication; W109-3 part-log rows 20 and 21 and their isolation records were missing; W109-4 (non-blocking) the D-8 highlight was built and published before its gate-6 review, and its test covered only ML; W109-5 (non-blocking) AC-W-26 wording at 390×844 and board C sizes; W109-6 (non-blocking) keep task text neutral.

Owner decisions D-10 (asked after report 109): 3-2-1 removed ("Remove it (Recommended)"); caption background in the pool's own blue ("make the the background color pool blue color"), read as an opaque pool-coloured mask behind each caption so court lines never show through text without a visible box.

Plan revision 21 answers every finding: five formations with a literal oracle, spot order and a family line rule (L109-1, -2, -4, -5, -12); AC-L-9 research re-fetch at gates 3–6 (L109-3); ten-code round trip, XX rejection and reload (L109-6); short squad, leftovers, title and bench assertions (L109-7); name rules, notice texts, blocked storage and a zero-request audit (L109-8); touch, mouse, Escape focus and literal guidance (L109-9); all six default commands and title preservation across suites (L109-10); the scratch-clone code stays out of the repository until a gates 1–2 PASS and is re-checked against revision 21 (L109-11). AC-W-25 now requires the pool-coloured mask and defines the "Player 5 … court lines" test (W109-1); AC-W-18, R-BOARD-18, D-7 and DEPLOYMENT.md list each authorised publication with the owner's words (W109-2); the part log closes row 20, adds rows 21 and 22 and the isolation records (W109-3); AC-W-27 adds opposition, puck, bench, after-rotation and a 3:1 stroke-contrast clause (W109-4). W109-5 is carried to part 6.

Environment note (2026-11-30): the Mac's main disk filled (about 400 MB free of 460 GB); a full browser run in the scratch clone failed 12 source-media tests with ENOSPC. The scratch clone moved to the RAM disk (/Volumes/CoachRAM/work-l).

Report 110 (Opus 5.5, review 22) returned FAIL at gates 1, 2 and 6 on b3ec632. Closed: L109-1, -3, -4, -6, -7, -9, -12; W109-3, -4, -6 (W109-5 carried to part 6). Findings:
- L110-1 three use sentences were not fully backed: two SFUWH quotes had lost their subject, the 1-3-2 sentence carried an unquoted statement about the atlas board, and the 2-1-2-1 sentence dropped RumbleFish's "or"; L110-2 AC-L-3(b) used the player list but expected the Swap bench order, team order was undefined and the leftover bench position unstated; L110-3 the replace-on-same-name rule and blank or over-long names had no test or stated behaviour; L110-4 AC-L-8 lacked AC-W-17's no-loosened-assertion rule, and the draft widened the person-name test; L110-5 AC-L-7 left out 768×1024 and 390×664; L110-6 drafting continued in the scratch clone during review 22, including the D-10 mask.
- W110-1 the AC-W-25 mask had no maximum size, no clearance from glyphs, no rule off the pool or for arrows and strokes, and the Player 5 test could pass vacuously; W110-2 AC-W-18 still failed as written (the web-fetch agent; reflog moves before Milestone W); W110-3 thread ed2aecb9 was not recorded as a second implementation run.

Plan revision 22 answers each: complete verbatim sentences in the research file (SFUWH and RumbleFish confirmed with curl) and use sentences that keep "or" and drop the atlas statement, with names, use sentences and sources read from the research file (L110-1, L110-4); team order defined, leftovers stated, AC-L-3(b) expecting Player 8, 9, 10, 3 after the player-list choice (L110-2); empty, over-long and replace-on-same-name rules with tests (L110-3); AC-L-8 forbids loosening any existing assertion with no exception, so the person-name test keeps its pattern (L110-4); 768×1024 and 390×664 added (L110-5); drafting stopped until the PASS and the draft re-checked line by line afterwards (L110-6); the mask bounded, kept off glyphs, badges and the puck, clipped to the pool interior, hiding arrows and strokes like lines, and the Player 5 test made non-vacuous by first showing the arc's pixels without the mask (W110-1); AC-W-18 allows listed read-only web-fetch agents and bounds the reflog check to moves after 2026-11-28 02:22 (W110-2); AC-W-18 and AC-W-19 name run 2 (W110-3).

Implementation run 2 (R-BOARD-19, W110-3): T3 thread ed2aecb9-833f-49fc-9be3-11bb743234af ("Deploy Changes Live"), started 2026-11-30 by the owner directly (not a sub-agent of d30450c9); model claude-opus-5-5, effort high, fastMode false (orchestrator_capabilities inherited options); implementation role. Commits: a667406, f3690d4, dff392c, b3ec632 and this revision's commit, each with the `Co-Authored-By: Claude Opus 5.5` trailer. Delegations: part-log rows 21–23 and two read-only web-fetch agents.

Report 111 (Opus 5.5, review 23) returned FAIL at gates 1, 2 and 6 on 023182d. Closed: L110-1 (all 12 quotes verbatim), L110-2, L110-3, L110-5, L110-6 (no drafting during review 23), W110-3 in substance. Findings: L111-1 the research note called every quote a complete sentence though three are fragments, revision 22 dropped the Wikipedia sentence that "One example of this" refers to, and three use texts had two sentences where R-FORM-1 says one; L111-2 the R-FORM rows were not updated for revision 22; L111-3 replacing the D-8 test's no-rect expectation with masks was called a tightening, and the draft's check would accept an extra non-mask rect; L111-4 AC-W-16 forbade publisher names on the page while R-FORM-1 requires source names; W111-1 clipping the mask to the pool interior let the outline show through a caption that crosses it, the outline and arrow/stroke rules had no tests, and the construction was unstated; W111-2 the part log lacked the web-fetch agents' thread positions (113 and 288); W111-3 the R-BOARD-18 and R-BOARD-19 rows were not updated.

Plan revision 23 answers each: fragments marked in the research file, the Wikipedia "Formations are generally very fluid …" sentence restored, one-sentence use texts (L111-1); R-FORM-4 and -6 rows updated (L111-2; the R-FORM-1 and R-FORM-2 rows were in fact not updated in revision 23 — corrected in revision 24, L112-1); the D-8 change named as the one owner-authorised exception, with an exact mask-structure check that rejects any other element (L111-3); AC-W-16 and R-BOARD-16 scoped to the drawing, with the dialog's source lines allowed and checked by AC-L-1 (L111-4); a two-part mask (white outer box where it leaves the pool interior, pool-blue inner part) with its construction stated and three pixel tests — Player 5 and the arc, the pool outline, an arrow and a pen stroke (W111-1); thread positions in the part log (W111-2); R-BOARD-18 and R-BOARD-19 rows updated (W111-3).

Report 112 (Opus 5.5, review 24) returned FAIL at gates 1, 2 and 6 on 14e61fd. Closed: L111-1 (13 quotes verbatim, one-sentence use texts), L111-3 and W111-1 in substance, L111-4, W111-2; isolation clean. Findings: L112-1 the R-FORM-1 and R-FORM-2 rows were not updated, and STATUS wrongly said R-FORM-1 was; L112-2 AC-L-8 kept "with no exception" beside the named exception; W112-1 SPEC R-BOARD-18 still allowed only guardian delegations, and the R-BOARD-18 row lacked the reflog time bound; W112-2 SPEC credited the owner with the white outer mask and hiding arrows and strokes, which D-10 does not record. Non-blocking: the outline pixel test could fail on the blended seam between masks; the arrow test's target line was unnamed.

Plan revision 24: R-FORM-1 and R-FORM-2 rows rewritten and the STATUS sentence corrected (L112-1); "with no exception" replaced by "apart from the one named exception below" (L112-2); SPEC R-BOARD-18 allows listed read-only web-fetch agents and the row carries the reflog bound (W112-1); D-10 item 3 records the white outer mask and the hiding of arrows and strokes as the builder's reading, and SPEC cites it so (W112-2); the seam rule (crispEdges, a 1-pixel seam between the two colours allowed) and the named target line are in AC-W-25.

Report 113 (Opus 5.5, review 25) on 84473c0: gates 1 and 2 PASS for Milestone L (L112-1, L112-2 closed); gate 6 FAIL for Milestone W on W113-1 — D-10 item 3(a), SPEC R-BOARD-20 and AC-W-25 called white "the outline band colour" although the outline is grey #7A858C, and item 3 did not say that a caption crossing the outline cuts a visible white gap into it. W112-1 and both report-112 test notes closed; isolation clean. Non-blocking: AC-L-8 should cite D-10 as read in item 3; the AC-W-25 export check should include `caption-mask-outer`; SPEC R-BOARD-18's web-fetch rule should cite a DECISIONS entry; the R-BOARD-18 row's date bound belonged in the verification column.

Plan revision 25: white is described as the canvas colour (and, for bench names, the bench-box colour), painted over the grey outline where a caption crosses it, leaving a visible white gap the owner can overrule (W113-1, in D-10 item 3(a), SPEC R-BOARD-20 and AC-W-25); AC-L-8 cites D-10 item 3; the export check compares both mask kinds; the web-fetch rule was recorded as D-10 item 4 (moved to D-11 in revision 26, W114-1) and SPEC cited it; the date bound moved to the verification column. Because all three gates must pass on one revision, gates 1, 2 and 6 are re-run on revision 25.

Report 114 (Opus 5.5, review 26) on 7d71f28: gates 1 and 2 PASS for Milestone L (no regression); gate 6 FAIL for Milestone W on W114-1 — the web-fetch rule sat in D-10, an owner decision, as item 4 although the builder wrote it, with a tag "(W113 note)" pointing to no finding, and SPEC and the R-BOARD-18 row cited it as the owner's. W113-1 and three of report 113's notes closed; isolation clean. Non-blocking: "no visible box" beside "a visible white gap"; the STATUS wording of item 3(a); the R-BOARD-18 verification cell did not name the two remote branches or D-7.

Plan revision 26: the rule moved to D-11, headed as the builder's decision that the owner can overrule, and SPEC and the R-BOARD-18 row cite D-11 (W114-1); SPEC R-BOARD-20 and AC-W-25 state that the white gap is the only visible effect of a mask and is not a box; the STATUS wording is corrected; the verification cell names origin/main, origin/feat/coach-whiteboard and D-7. All three gates are re-run on revision 26.

Report 115 (Opus 5.5, review 27) on 39b528f: gates 1 and 2 PASS for Milestone L (no regression); gate 6 FAIL for Milestone W. W114-1 closed. Findings: W115-1 the revision-26 carve-out called the white outline gap the "only visible effect" of a mask, although masks also visibly interrupt court lines, arrows and pen strokes under text, as tests (1) and (3) show — the builder repeated the claim to the owner and corrected it in the next message; W115-2 a part-log sentence still said run 2's reviews were "rows 21 to 23".

Plan revision 27: SPEC R-BOARD-20 and AC-W-25 now say a mask is not drawn as a box, cannot be seen against the pool, and visibly interrupts only what passes under the text — court lines, arrows, pen strokes and the grey outline (white gap) — which tests (1)–(3) check (W115-1); the part-log sentence says rows 21 onward (W115-2). All three gates are re-run on revision 27.

Report 116 (Opus 5.5, review 28) on a51680f: gates 1 and 2 PASS for Milestone L (no change since report 115); gate 6 FAIL for Milestone W. W115-1 and W115-2 closed. Finding W116-1 (medium): each caption mask is painted after its piece's gold keyboard focus ring and cuts a straight-edged gap into it; a neighbouring piece's mask can clip a selection highlight; nothing defined or tested this, and the revision-27 list of visible effects omitted it. Present since revision 21; reports 110–115 missed it.

Plan revision 28: builder decision D-12 (owner can overrule) draws every selection mark and focus ring in one top layer after all pieces and captions; SPEC R-BOARD-20, AC-W-14 and AC-W-25 say so; AC-W-25 adds test (4) "rings are drawn above every label background" (DOM order and elementFromPoint along each visible ring); AC-L-8 names the second exception (ring tests locate rings by data-ring-for, every assertion unchanged). The owner is told in the next message. All three gates are re-run on revision 28.

Report 117 (Opus 5.5, review 29) on 1242cac: gates 1 and 2 PASS for Milestone L; gate 6 FAIL for Milestone W. W116-1 closed in principle (D-12, owner told). Findings: W117-1 test (4) used elementFromPoint on rings that have pointer-events none, and could pass without any point lying under a mask; W117-2 arrow focus and selection overlays were left out; W117-3 moving rings out of their groups breaks the CSS that shows only the focused piece's ring, untested; W117-4 part-log row 29 did not record the second commit 1242cac or that iso-before-29.txt was overwritten. The builder's message to the owner miscounted the reviews (reports 109–117 are nine) and was corrected in the next message; the owner's choice offered there, if taken, will be recorded as the owner's decision and does not turn any FAIL into a PASS.

Plan revision 29: test (4) checks document order and pixels — at least 3 of 24 points on the ring or line must lie inside a mask box and show the ring colour — in three cases including a selected arrow (W117-1, W117-2); D-12 amended to put arrow overlays in the top layer and to track the one keyboard-focused item in the page so only its ring shows, with a test (W117-3); part-log row 29 corrected (W117-4).

Report 118 (Opus 5.5, review 30) on db8b368: gates 1 and 2 PASS for Milestone L; gate 6 FAIL. Closed: W117-1 for the focus ring and player marks, W117-4, report 117's notes. Findings: W118-1 the selected-arrow pixel check expected #1A8FD6 though the arrow selection line is #1AA7E6 at 35 % opacity, so it could not pass; W118-2 the arrow focus line was untested; W118-3 D-12 did not say arrow highlights would now be drawn over the arrow and over players and labels it crosses, and the owner was not told; W118-4 the AC-L-8 exception did not cover the arrow focus check; W118-5 the single-focus-ring check had no Tab-onward step and assumed a tap on water takes focus away. Non-blocking: nobody had shown 3 of 24 points fall inside a mask for the F and ML cases.

Measured on the draft (no review running): on the default board and all five library formations at 1180×820 every focus ring has 3–9 of 24 points inside a label background, and no player's selection capsule reaches another player's label background.

Plan revision 30: the pixel check is differential (overlay shown vs. hidden must differ at every kept point, at least 3 kept points) in three cases — F focused, the test-(3) arrow selected and focused (W118-1, W118-2); player selection marks get a geometric no-overlap check, since none reaches a label; D-12 states that arrow highlights keep their colours but are now drawn over the arrow, players and labels, and that a pointer down clears keyboard focus (W118-3, W118-5); the single-ring check adds the Tab-onward step (W118-5); the AC-L-8 exception names the arrow focus check (W118-4). The owner is told in the next message.

Report 119 (Opus 5.5, review 31) on baa42d3: gates 1 and 2 PASS for Milestone L; gate 6 FAIL on W119-1 only — nothing checked that the moved overlays are gone from their old groups (a build that copied them would pass, drawing translucent arrow lines twice). Closed: W118-1, -3, -4, -5 and report 118's note; the guardian's own probe on the draft found 4 of 24 points for the test-(3) arrow and confirmed that no selection outline reaches another player's label on any of the six boards. Non-blocking: case (c) should require the arrow to be not selected; after a tap the piece kept focus without a ring; F's case had only the minimum 3 points; the part log said the measurement changed no file, though it created and deleted a temporary script in work-l and wrote a log on the RAM disk (both outside the repository).

Plan revision 31: test (4) asserts no overlay class outside the top layer and exactly one ring per item (W119-1); case (a) uses MR (7 of 24 points); case (c) deselects the arrow first; a pointer down on empty water blurs the focused item, with checks that focus left it and ArrowRight moves nothing (D-12 amended); the part-log wording is corrected.

Report 120 (Opus 5.5, review 32) on 6f46e37: gates 1 and 2 PASS for Milestone L; gate 6 FAIL on W120-1 only — the "moved, not copied" checks ran only with nothing selected, so a copied selection mark or arrow selection line would still pass. Non-blocking: the `wb-ui` wording would catch gesture previews; revision 31 narrowed D-12's tap rule from "any pointer down on the court" to "a pointer down on empty water" without saying so here; D-12 did not restate that a selected item hides its focus ring; the builder told the owner MR's ring "crosses 7 label backgrounds" where it is 7 of 24 sample points.

Plan revision 32: the structural checks also run while the arrow is selected and in each AC-W-27 selection case, naming the arrow selection line `data-part="arrow-selection"` and leaving gesture previews out (W120-1); D-12 restates that a selected item hides its focus ring. Recorded here: revision 31 deliberately narrowed the tap rule to empty water, so that tapping a piece selects it as before while tapping empty water drops keyboard focus.

Report 121 (Opus 5.5, review 33) on c43e52e: gates 1 and 2 PASS for Milestone L; gate 6 FAIL on W121-1 only — after revision 32 removed `wb-ui` from the check, a leftover arrow selection line without the new `data-part="arrow-selection"` marker would not be caught (report 120's own wording suggestion contributed). All of report 120's actionable notes closed. Optional: say which taps drop focus; count selection marks in total.

Plan revision 33: in the named selected states (no drawing in progress) test (4) also asserts no `wb-ui` element outside the top layer and exactly one selection mark or arrow selection line in the whole svg, inside the selected item's ring group (W121-1, optional count); D-12 states which taps drop keyboard focus.

Report 122 (Opus 5.5, review 34) on 11537e0: **PASS** at gates 1 and 2 for Milestone L and gate 6 for Milestone W (plan revisions 18, 19 and 21–33). W121-1 closed. Non-blocking: W122-1 the D-12 tap clause holds only for the Move tool and its no-drop cases were untested (touch may move focus); W122-2 "whatever its markup" overstated the wb-ui check (it catches a leftover only while it keeps class wb-ui); W122-3 notes carried from reports 111–121. D-12 is amended for W122-1 now; tests for it are part of the build. Milestone L building begins: the scratch draft in /Volumes/CoachRAM/work-l is brought in and every line re-checked against plan revision 33 before commit.

## Milestone L implementation, 2026-11-30

Implementation commit 3b36a18 on `feat/coach-whiteboard` (after the report-122 PASS). The scratch draft was brought in and re-checked against plan revision 33; changes made while re-checking: formation names, use sentences and sources read from the research file (no name literals; the person-name test unchanged); two-part caption masks clipped to the pool interior with crispEdges; focus rings, selection marks and arrow overlays moved to a top `piece-marks` layer with one `data-ring-for` group per item; the page tracks the keyboard-focused item and a Move-tool tap on empty water blurs it; ring tests locate rings by `data-ring-for` (the named D-12 exception); new tests for the outline, arrow/stroke and rings-above-labels cases, the single focus ring, mask clearance, 768×1024 and 390×664, and name rules. One plan correction found while building: AC-W-25 test (2)'s literal F (980, 300) produced no caption crossing the pool edge; measurement gave (500, 8), and AC-W-25 now says so (gate 6 for this change is part of the next review).

Validation of 3b36a18 (six default commands):
- From a clean `git archive` export on the RAM disk: npm ci, typecheck, lint, npm test (97 pass, 0 fail), build (241 entries precached; 281,750 initial gzip bytes, limit 379,203) and CI=1 test:offline (10 passed) all exit 0. Its full test:ui run failed 15 tests for environmental reasons — 13 with ENOSPC on the full RAM disk, one whiteboard test because an archive export is not a git repository (`git ls-files`), one wiki timeout — and is superseded by:
- From a clean `git clone` on the main disk (npm ci, `--trace=off`): npx playwright test, every spec and project, 357 passed, 0 failed, 1 skipped (the existing `test.skip(!isMobile)` in tests/playbook.spec.ts:101, present at 2fba9f3), exit 0.
- In the working copy: whiteboard suite 196 passed in four projects.

R-FORM-1 to R-FORM-6 set to IMPLEMENTED. Next: guardian gates 3–6 for Milestone L (including the manual AC-L-9 source re-fetch) and for the D-10 and D-12 code under Milestone W.

Report 123 (Opus 5.5, review 35) on 70b5d92: FAIL at Milestone L gates 3–6 and at gates 3–6 for the D-10/D-12 code. Confirmed: all six default commands from a fresh clone with the recorded counts; no test title missing against 2fba9f3 or b3ec632; AC-L-9 PASS (13 verbatim quotes, use sentences supported, 3-2-1 absent); AC-L-1, -2, -4, -6, -7, AC-W-14 ring location, AC-W-27, the single-focus-ring test, the D-12 exception, AC-W-25 tests (1) and (3). Findings: W123-1 the corrected test-(2) point F (500, 8) put both caption lines wholly above the pool (the "outline pixels" were the title's letters); W123-2 white caption masks above the pool erased part of the board title; W123-3/L123-3 the replacement structure check did not pin the mask structure (a white box inside the pool would pass), so AC-L-8 and R-FORM-6 failed, and bench and opposition mask clearance was untested; W123-4 bench masks were 1 unit taller than allowed; W123-5 the export check ignored outer masks; W123-6 no O1 (560, 240) case; W123-7 test (4) structural checks did not run with O1 or the puck selected; L123-1 R-FORM rows still said "Planned:"; L123-2 no check that strokes are cleared, nor that Save is disabled with an empty name. Isolation: the guardian's find check listed Vite cache files under the repository's ignored node_modules/.vite, written at 15:28 and 15:33, after the before-record (15:25:41). The builder had started no process in the repository after the before-record (its turn had ended after the delegation); no Vite or Playwright process rooted in the repository was running when checked afterwards. The cause is unexplained and recorded as such.

Fixes (plan revision 34 and code): the white mask part covers only the outline band, so nothing beyond the outline is hidden, recorded as a builder amendment to D-10 item 3 and in AC-W-25 (W123-2); test (2) uses F (500, 40), where measurement shows a caption line with both a white and a blue part, and asserts both (W123-1); the structure check now derives the expected masks from geometry in court units — no white mask inside the interior, the blue part exactly the white part's interior share, masks within the band, size bounds, coverage with 1 unit spare, no mask only when the line lies beyond the outline (W123-3); bench masks are line size × 1.2 + 3 high (W123-4); the export check compares both mask kinds (W123-5); a new test runs structure, clearance (team, opposition and bench masks against every glyph, badge and the puck), paint order, pointer events and elementFromPoint in the default layout and with O1 at (560, 240) (W123-6, W123-3), and caption text and masks now have pointer-events none, which AC-W-25 required and the code lacked; test (4) runs the structural checks with O1 and the puck selected (W123-7); R-FORM rows carry actual evidence (L123-1); the Use test draws a pen stroke and checks it is cleared, and the name test checks an empty field (L123-2). Whiteboard suite: 204 passed in four projects; unit tests 97 passed.

Validation of 627ab91 (the report-123 fixes), from a fresh `git clone` on the main disk with `--trace=off`: npm ci, typecheck, lint, npm test (97 pass, 0 fail), build (241 entries precached; 281,747 initial gzip bytes, limit 379,203), npx playwright test in every spec and project (365 passed, 0 failed, 1 skipped — the existing `test.skip(!isMobile)` at tests/playbook.spec.ts:101), and CI=1 test:offline (10 passed), all exit 0.

Review 36 (part-log row 36) produced no report: the review run stopped with "Claude API rate limit reached" (usage limit reached). Isolation after-record taken; nothing changed. The re-check is to be re-run once the limit resets.

Published 2026-11-30 on the owner's instruction "push it live" (D-13): `main` fast-forwarded to the branch head with the formation library and the D-10/D-12 label and ring changes. Milestone L is unverified (last completed verdict report 123 FAIL; its findings fixed and validated); R-FORM rows stay IMPLEMENTED.
