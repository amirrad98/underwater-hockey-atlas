# Opus rater scorecard: round 3 (candidate 3cff9fe; implementation e8ffc61)

Rater: Claude Opus. Date: 2026-11-25. Rubric: docs/PLANS.md §Rubric (unchanged), with S1–S5 and the B1–B4
supervising-audit rules (docs/STATUS.md).

Verdict: **89 / 100 → FAIL.** The dimensions sum to 92, but two caps apply:
- the thin-filler cap (≤ 89): major entries reached the new 600-word floor largely by restating their own content;
- the guardian cap (≤ 89): final gates 7–8 have not run.

## 1. Validation (rater's clean run on 3cff9fe: `rm -rf dist test-results && npm ci`, default invocations)

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 46 tests, 46 pass |
| `npm run build` | exit 0; 241 entry chunks precached; 281,704 gzip bytes (limit 379,203) |
| `npm run test:ui` (default workers) | 83 passed, 1 skipped (pre-existing mobile-only) |
| `npm run test:offline` | 10 passed |

The machine's data volume had about 0.7–1.6 GB free during the run (100% used). The default UI run still passed,
because traces are written only on failure. Disk space is the owner's machine state, not a defect in the build.

## 2. Coverage-test attacks (D5), scratch copy of HEAD

| Attack | Result |
|---|---|
| 20 distinct fluent generic UWH sentences replacing boa-rules sections | Rejected ("insufficient source-specific terms"). R3-7 fixed |
| Numbered repetition / random words (round 1–2 attacks) | Rejected |
| **Self-restatement:** a new section "Reading the downloads again (pp. 1–2)" restating boa-rules' first two sections sentence by sentence with ", as the BOA page sets out." appended (body 686 → 967 words) | **Accepted: 28/28 pass** |

The remaining hole is exactly the padding pattern found in the corpus (§3).

## 3. Length distribution (B4) and the major-entry pattern

Read entries, body including key facts, by the rater's tokenizer:

| | Read entries | Min | Median | < 260 | < 300 |
|---|---:|---:|---:|---:|---:|
| Round 2 (d558823) | 201 | 259 | 280 | 1 | 183 |
| Round 3 (3cff9fe) | 203 | 251 | 331 | 5 | 64 |

GPT's own measure (section prose only): 180 → 60 entries under 260; median 246 → 295.

53 entries are flagged `scale: "major"`. Their section prose clusters at the floor: median 635 words, with 10 entries between 603 and
624. The flag was applied by size inconsistently:
- 2–8-page documents (science-hemoptysis 2 pp., cmas-clean-education 6 pp., ais-breathhold 6 pp.) were stretched to 600 words;
- the largest documents remain compact relative to size (ffessm-guide 111 pp. → 649 words; italian-manual 84 pp. → 689).

In round 3, 32 entries gained new "located" sections, such as "(Methods, pp. 2–3)" or "(Part B, §§5, 10–13)". Read against their sources,
**6 of the 7 major-length entries the rater read in full restate their own earlier sections in new words**:

| Entry | What is repeated | Substance left out instead |
|---|---|---|
| science-hemoptysis | Case history (34-year-old, two prior episodes, normal exam, CT) told twice in §1 and §3 | Stress echocardiogram figures (RVSP 35 mmHg; 40→50 mmHg after 14 min) |
| wuha-l1-standard | 4-hour theory minimum, hour on rules, hour on fouls, 2 recommended hours, given twice | — |
| cmas-clean-education | Webinars, event session, Athlete Hub and REVEAL summarised in §1–2, then retold in §3–5 | — (a short letter stretched to 600 words) |
| uwh-submersion-study-2023 | Means, SD, estimates and camera limits stated twice | — |
| ais-breathhold | Blackout, hyperventilation and between-efforts explanation stated twice | — |
| atlantis-support (non-major) | First two exercises retold in the added "(Block 5, steps 1–4)" section | — |

ffessm-guide is the exception: its added sections bring new material (Part 2 team analysis, the development matrix pp. 84–86, annexes).
More than a handful of the checked major pages are padded, so the thin-filler cap applies.

The 10 shortest read entries left unexpanded (B4): club-prices, uwhnz-clubs, ckpg-2023, usoa-documents, uwhshop-contact,
spearmaster-uwh, usoa-club-box, cuga-home, spearmaster-home, hydro-about. The rater fetched all 10 sources: each is genuinely short (≤ ~1,100
characters of content, or a single product block), so each length is justified. hydro-about still contains
meta-commentary ("It does not give a production time … a dimensional tolerance … or test results").

## 4. Sampling (D2), read entries only (S3: non-read entries not read in full this round are excluded)

| Entry | Source check | Grade | Note |
|---|---|---|---|
| club-prices, uwhnz-clubs, ckpg-2023, usoa-documents, uwhshop-contact, spearmaster-uwh, usoa-club-box, cuga-home, spearmaster-home | All fetched; names and numbers cross-checked; text read; cuga 1984 and USOA 03/2020 / Feb 2024 traced to the pages cited | A ×9 | Short sources, accurately covered |
| hydro-about | Chromium-rendered page | m | Meta padding |
| science-hemoptysis | PMC full text (CC BY-NC-SA) | m | Accurate; repetition replaces omitted findings |
| wuha-l1-standard | PDF: 15/30 ratios, 10 water / 5 chief games, 4/2/5 hours, v1.1 2021 | m | Accurate; repetition |
| cmas-clean-education | CMAS PDF | m | Accurate; heavy repetition |
| uwh-submersion-study-2023 | PDF | m | Accurate; repetition |
| ais-breathhold | PDF (round 2) | m | Accurate; repetition |
| ffessm-guide | 111-page PDF | A | New material in added sections |
| ffessm-vol1 | 27-page PDF | A | Now covers §§1–4 (goals, kit, officials) |
| atlantis | Wiki home | A | |
| atlantis-support | Atlantis page | m | Retitled (B2 fixed) but repeats |
| asia-2026 | CMAS event page: EUR 2.700 / 1.000 / 2.900 / 1.500 non-supply, 5–8 Aug, Bogor, U19/U15 | m | Accurate; ~40% commentary ("Treating it as … would misstate") |
| blake-evolution | BOA page: 1949, summer 1954, Guildhall Baths, Ventham, Eastney, Bournemouth/Brighton | A | |
| breier | Category page | A | |
| core-shipping | Rate table: 17/25/42; 144/74; 7–15 days | A | |
| nova-club | Club page | A | |
| chicago-drills | Page and embeds | A | All 10 video notes now explain the technique (Atlantis teaching notes, creator description) |

25 graded: 17 A, 8 m, 0 M → 25 × (17 + 8 × 0.6) / 25 = 21.8 → **21**. No fabrication; no copying.

## 5. Gap re-check (D1/D6)

On 2026-11-25 the rater downloaded all nine CMAS documents that the corpus marks restricted or partial. **Every one
now returns HTTP 200 with a real PDF.**

| Entry | Pages / size | Corpus status |
|---|---|---|
| cmas-citizenship-2025 | 906 KB | restricted |
| cmas-corner | 5 pp. | restricted |
| cmas-eligibility | 906 KB | restricted |
| cmas-internal-2024 | 14 pp. | restricted |
| cmas-ref-course | 222 KB | restricted |
| cmas-ref-overview | 245 KB | restricted |
| cmas-ref-standards | 5 pp. | restricted |
| cmas-tiebreak-2023 | 8 pp. | restricted |
| cmas-ref-code-2025 | 174 KB | partial |

Text extraction confirms content: "CMAS COR 1/24 Delay of Game (aka the Corner Rule) – Section 16.2.2.1"; "CMAS COR
1/23 Teams tied on points table – Section 3.7 of P&O"; "UWH Referee Standards Version 1.0 / 2024"; "Internal Regulations
… 2024/01". These were genuinely blocked in rounds 1–2 (the rater saw 403 too), but they are now available core rule
determinations and referee standards, and the site still describes only their titles.

## 6. Reader walk (S4), vite preview of `dist/`, 22 routes × 1440 and 390 px, all `<details>` opened, every line read on the world, atlantis-support and lesson pages

- No overflow, one h1, one breadcrumb on wiki routes, no page errors.
- No internal vocabulary anywhere in Reading views (catalog, indexed, research record, geocoded, unpinned, crowd-map, version conflict,
  "the record", "this entry").
- B1: world cards read "Named venue. No map marker.", "Approximate city location.", "Venue location from OpenStreetMap. Ask the club about pool use." NOVA: "NOVA practices at UBC Aquatic Centre". Some source labels still say
  "OSM-derived location" (minor jargon).
- B2: "Atlantis Level 2: support after a pass"; the conflict is explained in "Identifying this revision".
- R3-3: link labels collected from 15 routes. Each destination has one label ("UWH Wiki", "Source library",
  "Articles", "Tactical board", "Practice drills", "World map", "Supplier directory", "Glossary"). Lesson pages have
  one breadcrumb; the eyebrow uses "Skills & coaching".
- R3-8: collections linked from category intros; practice cards labelled.

## 7. Findings status

| ID | Status | Evidence |
|---|---|---|
| R3-1 | Partly fixed | All 16 named documents now exceed 600 words. But the padding came largely from self-restatement (§3), the major flag was applied inconsistently, and the largest documents are still compact |
| R3-2 | Fixed | chicago-drills and wuha notes explain techniques with attribution |
| R3-3 | Fixed | §6 |
| R3-4 | Fixed | Learn policy applied and documented; uha-faq-safety in Learn |
| R3-5 | Partly fixed | Commentary remains in hydro-about, asia-2026, nova-club, breier, ffessm-vol1 ("Merely writing the bare number …") |
| R3-6 | Fixed | June 2024; 2.4.2.5 traced to 2025/2026; apnea protocol and conclusions |
| R3-7 | Fixed | §2 (generic attack rejected) |
| R3-8 | Fixed | §6 |
| R3-9 | Fixed | §6 |
| B1 | Fixed | §6 |
| B2 | Fixed | §6 |
| B3 | Fixed | §6 scan plus reading |
| B4 | Fixed (process) | All short pages reviewed with reasons; the 10 shortest are justified (§3) |

## 8. Scores

| Dim | Score | Justification |
|---|---:|---|
| D1 Coverage | 19 / 20 | 259-equivalent read records × 1.0; 9 CMAS records × 0.5 (now readable); other non-read × 0.8 → 290.3/301 × 20 = 19.29 |
| D2 Depth & accuracy | 21 / 25 | 25 read entries: 17 A, 8 m |
| D3 Categories, nav, search | 15 / 15 | Coherent taxonomy and Learn policy; one name per destination; one breadcrumb; search and filters work |
| D4 Design & a11y | 11 / 12 | Reader judgement 4/5 (major pages read repetitively; leftover commentary; "OSM-derived" label); overflow/drawer 3/3; axe/keyboard 4/4 |
| D5 Technical | 9 / 10 | Commands 6/6; coverage test 1/2 (self-restatement accepted); generators/bundle 2/2 |
| D6 Provenance & gaps | 9 / 10 | Attribution 3/3; no copying 4/4; gap honesty 2/3 (nine CMAS documents now readable but still described as restricted/partial) |
| D7 Regressions | 8 / 8 | All routes and features work |
| **Sum** | **92** | |
| **Caps** | **≤ 89** | Thin-filler (self-restatement padding in major entries) and guardian final audit |
| **Total** | **89** | FAIL |

## 9. Findings for round 4 (all required)

R4-1 Read the nine CMAS documents now publicly downloadable: cmas-citizenship-2025, cmas-corner, cmas-eligibility,
  cmas-internal-2024, cmas-ref-course, cmas-ref-overview, cmas-ref-standards, cmas-tiebreak-2023, cmas-ref-code-2025.
  Write full entries from their text with locators (each determination's issue, ruling and effect; the internal regulations'
  articles; the referee standards by level). Set status to read, and update the gap register, retrieval evidence, README and PROVENANCE counts.
R4-2 Remove within-entry restatement corpus-wide, starting with the 32 entries that gained "located" sections in round 3 and all
  53 major entries. Each fact appears once. Replace repetition with substance the page omitted (e.g. hemoptysis stress-echo
  figures; submersion study range 4–27 s, the 27 s elite drop, by-sex results and significance; AIS recommendations in
  full). Re-define the major flag by size and apply length in proportion (this only makes the requirement stricter):
  - every document of ≥ 10 pages or a multi-chapter manual/rulebook is major and needs ≥ 600 words;
  - documents of ≥ 40 pages need ≥ 900 words;
  - documents under 10 pages are not forced to 600, but must cover all their substantive content without repetition.
  Update the tests accordingly.
R4-3 Add a self-restatement check to the coverage test, e.g. reject an entry where two sentences in different sections share a
  high proportion of content words (token-set Jaccard on non-stopwords ≥ 0.6) or where the same number + noun cluster recurs across
  sections. Calibrate it on the corrected corpus. Add the rater's attack as a fixture: boa-rules with a new section restating its first two
  sections, each sentence suffixed ", as the BOA page sets out.".
R4-4 Remove the remaining meta-commentary (hydro-about, asia-2026, nova-club, breier, ffessm-vol1 and a corpus sweep for "would misstate",
  "does not give", "does not turn", "serve different purposes", "Merely …", "This explains why …").
R4-5 Replace "OSM-derived location" source labels with plain wording (e.g. "Location from OpenStreetMap").
