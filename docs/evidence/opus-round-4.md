# Opus rater scorecard: round 4 (candidate fabb109; implementation 0390010)

Rater: Claude Opus. Date: 2026-11-25. Rubric: docs/PLANS.md §Rubric (unchanged), with S1–S5, B1–B4 and C1–C6 rules
(docs/STATUS.md).

**Provisional total: 95 / 100.** No content cap applies: the thin-filler cap is lifted, with evidence in §3–§4. The guardian cap
(≤ 89) applies until final gates 7–8 PASS; under the round 4 handoff they run immediately after this provisional
rating. The final score and verdict are recorded in §8 once that result is known.

## 1. Validation (rater's clean run)

The owner's data volume had about 600 MB free, so the rater exported `git archive fabb109` to the 2 GB RAM volume
`/Volumes/UWHVerifyR4/opus`, set TMPDIR to the same volume, and ran the default commands there:

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 56 tests, 56 pass |
| `npm run build` | exit 0; 241 entry chunks precached; 281,602 gzip bytes (limit 379,203) |
| `npm run test:ui` (default) | 93 passed, 1 skipped (pre-existing mobile-only) |
| `npm run test:offline` | 10 passed |

Tests changed since round 3 (`git diff 7286fe0 fabb109 -- tests/`): +259 −10 lines. The removed lines are the old major
list and a 600-only floor, replaced by the size-based rule. The two vocabulary regexes were replaced by longer ones
(adding OSM-derived, crawl and reviewer phrasing). Nothing was weakened.

## 2. Coverage-test attacks (D5), on the RAM-volume copy

| Attack | Result |
|---|---|
| 20 fluent generic sentences (round 2) | Rejected (round 3 relevance check, still present) |
| Suffix self-restatement ", as the BOA page sets out." (round 3) | Rejected (fixture) |
| **New:** paraphrased restatement. Each sentence of boa-rules §1 rewritten with synonyms, clause order rotated and an "In other words," prefix, added as a new section "(p. 1)" | **Rejected:** "cross-section restatement in A closer look at the downloads (p. 1)" |

## 3. Length (B4, R4-2)

Read entries, body including key facts (rater tokenizer): 212 read; min 250; median 307.5; 14 under 260; 100 under 300.
In round 3 there were 203 read entries, median 331. The median fell because the padding was removed and nine CMAS documents moved to read.

Major read entries, section words, sorted: 615, 615, 622, 623, 623, 627, 629, 631, 641, 649, 657, 662, 663, 663, 667, 672,
674, 681, 686, 691, 720 (10–39 pp.) and 940, 973, 973, 1017, 1041, 1061, 1089, 1096, 1104 (≥ 40 pp.). Major entries still sit
above the floors rather than far beyond them. The rater therefore read the largest documents and several near-floor
entries for content; see §4. Paid books with only a retail listing (treatise-fouls-en/es/fr, hydro-school-guide) are partial
and flagged as full text unavailable, with plain notes. They are not padded (rater's scope decision 1). unbc-history and
fipsas-circular use item extents inside unrelated containers (scope decision 2).

## 4. Sampling (D2), 25 read entries, all compared with the source by the rater

| Entry | Type | Source check | Grade |
|---|---|---|---|
| cmas-ref-course | major, 12 pp. | PDF: ages 14 (parental consent) / 18, Level 2 after two years at Level 1, 15/30 and 12/6 ratios, 30/10 and 50/20 logbook, 6.5 h games, 13.5 h practical, beep test | A |
| cmas-corner | 5 pp. | PDF: COR 1/24, rule 16.2.2.1, caution then 1-minute penalty for the second player, age-group worlds trigger, v12 | A |
| cmas-citizenship-2025 | major, 11 pp. | PDF: COE 1/25, election 2025–2027, change from 1 Jan 2028, Oct 2024 / BoD 8 Feb 2025, passport, 12-month residence documents | A |
| cmas-tiebreak-2023 | 8 pp. | PDF: P&O 3.7 order and "points allowed" = goals | A |
| cmas-ref-standards | 5 pp. | PDF: Level 1 competencies, provisional vs signed-off roles | A |
| italian-manual | 84 pp. | PDF: almanac (Genova 2005 Parma, Torino 2006, Avellino 2008), Pescara, 8 teams / 5 countries, Mat-Mas, 2008 South Africa fibre fins | A |
| wuha-signals-course | 50 pp. | PDF: 30 s / 15 s warnings, 2 m / 5 m placement lines, penalty signals | A |
| wuha-manual | 51 pp. | Read in full; later sections add chapters 2, 9, 10 and 14 material without repetition | A |
| fedas-spanish-historical | 48 pp. | PDF v10.00 July 2011: 12.3.2 duties including goal alignment, 12.3.2.8 injury | A |
| cmas-antidoping-2026 | 66 pp. | PDF: art. 11.1 targeted testing, 11.2 "more than two" team sanction | A (one steering line) |
| ffessm-vol2 | 55 pp. | Prefix system, v12.1/12.0, signals | A |
| science-hemoptysis | 2 pp. | PMC: four teaspoons, Hb, RVSP 35 and 40→50 after 14 min, 17-year follow-up | A (round 3 padding fixed) |
| cmas-clean-education | 6 pp. | PDF | A (repetition removed) |
| uwh-submersion-study-2023 | 6 pp. | PDF: 4–27 s, 1,194 active, 22.7 s, 7 directors played (median 25), "heard of it" median 15, p = 0.04, by-sex table | A |
| ais-breathhold | 6 pp. | PDF (round 2) | A (repetition removed) |
| hydro-about | shop | Prices NZ$35 / 315 / 90–109 / 119–153, Straily NZ$215, 2027 dispatch notice | A (round 3 m fixed) |
| spearmaster-home | shop | Pucks by hardness and colour, blades and colours, 25 mm straps in S/M/L, O.M.E.R. pockets | A (C4 fixed) |
| uwhshop | shop | €235 / €206,61 / €17, B1–B6, Antwerp Expo 5–6 Dec | A |
| cmas-results | archive | FFESSM report: U19 W 2–0 Turkey, U19 M 5–4 NZ, 15–0 Poland, 14–0 USA, U24 W 0–3 Turkey, 1–4 Colombia; Gebze 17–25 July | A (C4 fixed) |
| boa-results | archive | Finals sheet: Yorkshire A group A1, Southsea A B1, plate and bowl teams | A |
| cuga-clubs | directory | Saskatoon YMCA Mon/Fri 8–9, summer 7:30; Sherbrooke; Laval; Trinity | A |
| uha-states | directory | 29 clubs by state; Mudgee, Ryde, Gunyama, Forum | A |
| ffessm-video | broadcast hub | Page | m (still mostly feed and day navigation) |
| wuha-l1-standard | 8 pp. | PDF | m (steering sentences remain) |
| wuha-l1-quickref | major, 10 pp. | Read in full | m (steering sentences remain) |

22 A, 3 m, 0 M → 25 × 0.952 = 23.8 → **23**. No fabrication, no copying. Index, directory, shop, archive and broadcast pages
in the sample: 8 (spearmaster-home, uwhshop, hydro-about, cmas-results, boa-results, cuga-clubs, uha-states, ffessm-video).
Largest documents sampled: 6 (italian-manual, cmas-antidoping-2026, ffessm-vol2, wuha-manual, wuha-signals-course,
fedas-spanish-historical).

## 5. Gap notes (C2): all 29 non-read entries read

Every "What we could not verify" note is plain language. Examples:
- "requires a member login";
- "the My Octopush shop could not be reached";
- "The 80-page book is paid and was not read";
- "Watching this replay requires a CMAS TV account".

No DNS, certificate, Chromium, HTTP or retrieval wording appears. Statuses re-checked: the nine CMAS documents are now read (R4-1). The remaining 29 non-read entries are
Instagram (7), retail-only books (4), abstracts (3), login or account (3), dead or unrelated shops (6), the map and template pages, and
the replaced video and podium pages.

## 6. Reader walk (S4)

Vite preview of the RAM-volume build, 22 route types × 1440 and 390 px, all disclosures opened. Every line was read on the equipment
category with its collections, the WUHA video page, the world directory (round 3), and the source, gap and evidence pages.

- No overflow, one h1, no page errors, no internal vocabulary in any Reading view.
- C1: search "CMAS results" → 14 sources, "results CMAS" → 14, "corner rule" → 10, "breier fins" → 6. An unmatched query
  gives "No local pages match this search. Try fewer words or browse the Source library." The library filter gives "CMAS results" → 14 with `?q=` in the URL,
  "CMAS" → 58 and "results" → 35.
- C3: equipment subcategories are "Former hockey suppliers", "Suppliers", "Manufacturers", "Club and pool equipment" and
  "Equipment guidance and specifications". A scan of all titles and publisher lines finds no navigation, listing or historical-attribution
  wording.
- C5: no safety box on faas-podiums, cmas-corner, spearmaster-home or the equipment category; the box shows on the passing lesson.
- C6: "Open 1 supporting source note"; the side-panel Source library link has an internal (layers) icon; diagram text at 390 px:
  144 nodes, min 14 px, median 14 px, no overflow; wa-junior-coaches names its edition.
- Video cards show "Load video" as a button and "Watch on YouTube" as a separate link, and the notes describe content.
- Remaining design notes:
  - collections sit behind two levels of disclosure;
  - category link lists repeat the subcategory after every item ("Breier Suppliers");
  - steering commentary remains on a few pages (§4).

## 7. Findings status

| ID | Status | Evidence |
|---|---|---|
| R4-1 | Fixed | 9 CMAS entries read with locators; 4 checked against the PDFs (§4) |
| R4-2 | Fixed | No restatement in 10 major entries read; round 3 padded entries rewritten with omitted substance |
| R4-3 | Fixed | §2 |
| R4-4 | Fixed (residue) | Listed pages fixed; a few steering lines remain elsewhere (non-blocking) |
| R4-5 | Fixed | No "OSM-derived" in reader text (also in test) |
| C1 | Fixed | §6 |
| C2 | Fixed | §5 |
| C3 | Fixed | §6 |
| C4 | Fixed (one residue) | Shops, directories and archives now give products, prices, venues and results; ffessm-video still navigation-led |
| C5 | Fixed | §6 |
| C6 | Fixed | §6 |

## 8. Scores

| Dim | Score | Justification |
|---|---:|---|
| D1 Coverage | 19 / 20 | 301/301 mapped; read records × 1.0; 29 confirmed non-read entries × 0.8 → 19.59 |
| D2 Depth & accuracy | 23 / 25 | §4: 22 A, 3 m |
| D3 Categories, nav, search | 15 / 15 | Coherent taxonomy; one name per destination; multi-word search and filters work; breadcrumbs, TOC, related |
| D4 Design & a11y | 10 / 12 | Reader judgement 3/5 (steering residue, collections two levels deep, redundant subcategory suffixes in lists); overflow/drawer 3/3; axe/keyboard 4/4 |
| D5 Technical | 10 / 10 | All six commands pass from a clean export; three attack types rejected; generators and bundle within limits |
| D6 Provenance & gaps | 10 / 10 | Attribution and status everywhere; no copying; plain, honest gap notes; CMAS statuses corrected |
| D7 Regressions | 8 / 8 | All club and atlas routes and legacy redirects work |
| **Provisional total** | **95** | Guardian cap pending final gates 7–8 |

## 9. Final verdict

The final guardian gates passed on fabb109: gate 7 in [report 32](guardian/32-round4-final-gate7-pass.md) and gate 8 in
[report 33](guardian/33-round4-final-gate8-pass.md). 79 mandatory requirements are traced, none failed or blocked, and
R-PROC-3 was pending only this confirmation. The rater checked that the only changes after fabb109 are documentation:
STATUS, TRACEABILITY, report 32 and the rating receipt.

**Final round 4 score: 95/100. No cap applies. Verdict: PASS (≥ 90 and guardian final audit PASS).**

Remaining non-blocking reader notes for the owner:
- steering commentary on ffessm-video, wuha-l1-standard, wuha-l1-quickref and one line of cmas-antidoping-2026;
- collections two disclosure levels deep;
- subcategory suffixes repeated in category link lists.
