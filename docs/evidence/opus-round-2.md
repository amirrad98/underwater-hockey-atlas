# Opus rater scorecard: round 2 (candidate d558823; HEAD d9d7ba7 adds only the guardian record)

Rater: Claude Opus (planner/rater). Date: 2026-11-25. Rubric: docs/PLANS.md §Rubric (unchanged), applied
with the supervising-audit corrections S1–S5 (docs/STATUS.md).

Verdict: **89 / 100 → FAIL.** The dimensions sum to 90, but two caps apply:
- the thin-filler cap (≤ 89, S2): untouched or barely touched major documents, and avoidable title-only video notes;
- the guardian cap (≤ 89): the final full-project audit (gates 7–8) has not run.

Reader-visible naming defects of the A5 kind also remain (S5).

## 1. Validation commands run by the rater (clean `rm -rf node_modules dist && npm ci` on d9d7ba7)

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 35 tests, 35 pass |
| `npm run build` | exit 0; "241 entry chunks precached; 1 initial JS file(s), 277061 gzip bytes (limit 379203)" |
| `npm run test:ui` | 75 passed, 1 skipped (pre-existing mobile-only skip) |
| `npm run test:offline` | 10 passed |

Changes to pre-existing tests (`git diff main -- tests/`) follow the renamed navigation and new front page
("UWH Atlas" → "Site mode / UWH Wiki", the h1 "depth of play" → "Underwater Hockey Wiki", library filters re-targeted to the 241 local
cards). The replacements assert equal or stronger behaviour; none was weakened or skipped.

## 2. Coverage-test attack (D5)

Scratch copy of HEAD; `content/entries/boa-rules.json` body replaced, key facts kept:

| Attack | Result |
|---|---|
| "Point N: … two teams of players." × 10 | Rejected ("duplicate sentence within entry") |
| Random words from a 22-word vocabulary | Rejected ("insufficient vocabulary diversity") |
| 20 distinct, fluent, generic UWH sentences unrelated to the BOA rules page ("Teams of six try to score in a metal tray…", "Volunteers keep most clubs running…") | **Accepted: 17/17 pass** |

The test now blocks nonsense but not fluent filler that has nothing to do with the page's source.

## 3. Sampling (D2), applying S3

Sources fetched by the rater (curl, pdftotext, pdftoppm for the image-only CMAS chart, headless Chromium,
NCBI EFetch). Grades: A = 1.0, m = 0.6, M = 0.

### Read entries checked against the source (27)

| Entry | Check | Grade | Note |
|---|---|---|---|
| cmas-rules-v13 | PDF clauses 3.3.2–3.3.7, 13.1.4/6/8, 15.4.1, 17.1, 17.8, 17.9, 1.1.x, 3.1.x, 14.2, 16.1 | A | 839 words; equipment, sanctions, penalty shot (2 v 1), goal, signals all correct |
| cmas-tournament-v1 | CMAS PDF: 43 referees, +3/+1/0/−3 points, 7.4 tie-break, 15 min / 1 h / EUR 100 / no video | A | |
| boa-rules | BOA page | m | Index page; accurate, but half the body is advice-padding ("A coach can ask one learner…") |
| wuha-manual | 51-page PDF: Stoke, June 1999, 1992, 2-2-2/2-1-2-1, five power bases, borrowed-kit passage | m | Accurate but 401 words for a 51-page manual (3 of ~10 chapters) |
| act-facility | Lakeside page + ACT club page | A | F6 fixed: real directions and session information |
| dorsal | Home + sticks page: 290×70 / 275×60 mm, floats, rasp, injection moulding, guarantee | A | F6 fixed |
| club-prices | Pricing page | A | F8 fixed (waiver attributed to schedule page) |
| uwh-submersion-study-2023 | PDF (round 1) | A | F8 fixed: 15.2 s player estimate, n = 150 / 44 |
| cmas-equipment-download | Image PDF rendered and read | m | Visual details correct; calls it a "July 2024" guide but the sheet is printed "v1.1 June 2024" (July is only PDF metadata) |
| chicago-drills | Page + embeds | m | 7 of 10 video notes "Only the publisher's title was available"; Atlantis documents these same techniques on its own wiki |
| wuha-l1-course | Page + embeds | m | "The Referees: Advantage, Timeouts" fixed; ~half the notes still "The uploader describes the rule topic only" |
| hydro-resources, boa-welfare, nz-concussion-2019, uha-faq-safety, asap-about, more-goals, hydro-shipping, uwh-map, atlantis-132, ais-breathhold, city-aquatics, club-gear | Every number and proper name in the body cross-checked against the fetched source by script; misses resolved by hand (e.g. Truckee and Playa del Carmen on uwhmap.com); body text read | A ×12 | |
| ffessm-video, ffessm-rifahs, usoa-home, club-home | Same check | m ×4 | Accurate, but over ~40% of the body is meta-commentary ("The distinction matters", "This is evidence for … not …", "A visitor looking for … needs …"); F6 not finished corpus-wide |

### Non-read entries read in full (8)

| Entry | Status | Check | Grade | Note |
|---|---|---|---|---|
| ffessm-vol0 | partial | v14 PDF read by rater | m | Insurance optional (2.3.1), 24-month residence, 2.6.7.1/2 correct; places the 2.4.2.5 coach-referee exclusion among the 2026 changes, but the amendment table lists it under 2025 |
| treatise-fouls-es | partial | Amazon in Chromium: translator, ISBN 979-8787339338, 92 pp., 20 Dec 2021 | m | Accurate; only bibliographic substance (as the access allows) |
| cmas-tiebreak-2023 | restricted | CMAS 403 | m | Honest; one paragraph of substance |
| science-apnea | partial | PubMed abstract | m | Vague: says "repeated laboratory observations" for five apneas while cycling with face immersed; omits the stated conclusions |
| faas-podiums | partial | rendered page | m | Mostly about what is absent |
| instagram-profile | partial | profile | A | Concrete dated counts and bio content |
| bentfish | unavailable | TLS/sparse page | m | Thin |
| hydro-school-guide | partial | product page | A | Listing content (46 pp., NZ$25, scope) |

D2 = 25 × (18 + 9 × 0.6 + 2 + 6 × 0.6) / 35 = 25 × 0.829 = 20.7 → **20**. No fabrication and no copying found.

## 4. Reader walk (S4), built `dist/` via vite preview at 1440×900 and 390×844

Routes: club home, join, about, team, gallery, wiki home, category, subcategory (world/europe), library, source
Reading, source Evidence, source with videos, lesson (passing), article (rules), drills, board, world, suppliers,
glossary, search. All `<details>` opened before scanning text.

- No horizontal overflow, one h1 each, no page errors, at both widths.
- No machine timestamps, "DOM timestamp", "verified_content", "Source Ids" or field labels in any Reading view
  (they appear only in Evidence views, as designed). "Do not" hits are genuine safety cautions (lesson, board).
- Wiki front page (A6): title, purpose, "Start here for your first pool session", nine subjects with counts and
  descriptions, search on the first screen at both widths. Good.
- Library (A1): 241 local cards; the outbound catalogue is gone.
- Research collections (F2): readable cards, 18 SVG diagrams (stage frames, solid puck route vs dashed player
  movement), no ids/field names. They are buried as nested collapsibles at the foot of category pages, and
  practice-card lines (purpose, format, players) are unlabeled.
- **Naming still inconsistent (A5 not finished)** (labels collected from every link on 10 routes):
  - `#/atlas` is "UWH Wiki" in the switch but "Open the UWH atlas" / "New to the sport? Open the UWH atlas" on the club home hero;
  - `#/atlas/resources` is "Source library" in the sidebar but "Full resource library" on lesson pages;
  - lesson pages show two breadcrumbs (shell "UWH Wiki › Skills & coaching › Make a pass usable" plus the old in-page "Wiki / Skills", which links to Articles);
  - the lesson eyebrow says "SKILLS" where the category is "Skills & coaching";
  - the same lesson is "Passing the puck" in one list and "Make a pass usable" as its title.
- Reader text still refers to "the catalog" in places (library card: "The catalog records the lead separately from verified suppliers").

## 5. Findings status

| ID | Status | Evidence |
|---|---|---|
| F1 | Partly fixed | Nonsense and numbered repetition rejected; fluent unrelated filler accepted (§2) |
| F2 | Fixed (minor design notes) | §4: cards, SVGs, no field dumps; discoverability and labels weak |
| F3 | Fixed | ≤ 7 coherent subcategories per category (source-index and entries agree); rulebooks grouped |
| F4 | Partly fixed | cmas-rules-v13 512→839 words. Other major documents +~80 words. **Untouched:** ffessm-vol1 (300, section 1 only), ffessm-guide (283), atlantis (301), wuha-l1-standard (279), tssf-coaching (284) |
| F5 | Partly fixed | WUHA label corrected; many notes honest but title-only. Chicago 7/10 title-only although Atlantis wiki pages cover the same techniques |
| F6 | Partly fixed | Flagged entries fixed; meta-commentary persists corpus-wide (ffessm-video, usoa-home, ffessm-rifahs, club-home, boa-rules) |
| F7 | Fixed | ES/FR listings read (rater confirmed in Chromium); v14 successor read; FAAS rendered; statuses consistent |
| F8 | Fixed | club-prices and submersion study checked |
| A1 | Fixed | Library shows 241 local cards only |
| A2 | Fixed | No editor instructions or field labels in Reading views at either width |
| A3 | Fixed | Citation links separated |
| A4 | Fixed | No machine timestamps on any route |
| A5 | Partly fixed | Nav bars consistent; in-page labels and breadcrumbs not (§4) |
| A6 | Fixed | §4 |
| A7 | Fixed | No duplicate titles (241 checked) |
| A8 | Partly fixed | Learn has 9 beginner-oriented pages, but includes brazil-cbpds (federation page) and stirling-diy (DIY equipment FAQ); the beginner FAQ uha-faq-safety sits in Safety |

## 6. Scores

| Dim | Score | Justification |
|---|---:|---|
| D1 Coverage | 19 / 20 | 301/301 mapped; 259 read records × 1.0, 42 confirmed-inaccessible records × 0.8 → 292.6/301 × 20 = 19.44 |
| D2 Depth & accuracy | 20 / 25 | 35 graded (27 read, 8 non-read read in full): 20 A, 15 m, 0 M (§3) |
| D3 Categories, nav, search | 13 / 15 | Taxonomy 3.5/4 (A8 placement); landings 3/3; nav/breadcrumbs/TOC/related 2/3 (duplicate breadcrumb, A5 naming); search 3/3; filters 2/2 → 13.5 |
| D4 Design & a11y | 11 / 12 | Reader judgement 4/5 (strong front page and entries; collections buried and unlabeled); overflow/drawer 3/3; axe/keyboard 4/4 |
| D5 Technical | 9 / 10 | Commands 6/6; coverage test 1/2 (fluent unrelated filler accepted); generators/bundle 2/2 |
| D6 Provenance & gaps | 10 / 10 | Attribution/status everywhere; no copying; gaps honest and consistent |
| D7 Regressions | 8 / 8 | All existing routes, redirects, club pages, board, drills, map, suppliers work |
| **Sum** | **90** | |
| **Caps** | **≤ 89** | Thin-filler cap (F4/F5 remainder) and guardian final-audit cap |
| **Total** | **89** | FAIL |

To lift the thin-filler cap in round 3, the rater will re-check at least: ffessm-vol1, ffessm-guide, atlantis,
wuha-l1-standard, tssf-coaching, wuha-manual, italian-manual, boa-rules, chicago-drills, wuha-l1-course.

## 7. Findings for round 3 (all required)

R3-1 (F4) Deepen every major document entry (rulebooks, regulations, manuals, coaching guides, courses, multi-page
  studies) so it covers the document's main content with locators. At minimum: ffessm-vol1 (all its sections, including
  equipment, not only section 1), ffessm-guide, atlantis, wuha-l1-standard, tssf-coaching, wuha-manual, italian-manual,
  atlantis-level2, usoa-training, fipsas-hockey, nob-regulations, fpas-rules, ffessm-rules, boa-rules (cover the signals and
  time-penalty tables it links), czech-library, ffessm-vol2 (what is readable). Mark these entries (e.g. a `scale: "major"`
  field with the page count) and add a test requiring ≥ 600 body words for them.
R3-2 (F5) Title-only video notes. Where the publisher (or the hosting page) documents the same technique or rule elsewhere
  (e.g. the Atlantis wiki pages for curls, deep V, figure 6 and push-pull; TUHA/WUHA teaching notes for referee topics),
  use that to say what the video demonstrates, and attribute it. Keep "only the title was available" only where nothing
  else exists.
R3-3 (A5) One name per destination across all reader text and links, not only nav bars:
  - `#/atlas` is "UWH Wiki" everywhere (club home hero currently says "Open the UWH atlas");
  - `#/atlas/resources` is "Source library" (lesson pages say "Full resource library");
  - remove the old in-page "Wiki / Skills" breadcrumb on lesson and article pages (one breadcrumb only);
  - lesson eyebrows use the category name;
  - one title per lesson ("Passing the puck" vs "Make a pass usable").

  Extend the A5 test to every in-page link that targets a nav destination and to lesson/article titles.
R3-4 (A8) Apply the learn inclusion policy: move or justify brazil-cbpds and stirling-diy. Place the beginner FAQ
  (uha-faq-safety) in Learn per the policy or document why not.
R3-5 (F6) Corpus-wide pass removing meta-commentary ("The distinction matters", "This is evidence for … not …",
  "A visitor/reader/coach looking for … needs …", "does not establish") beyond one short limits paragraph. Replace with
  source content. Seen in: ffessm-video, usoa-home, ffessm-rifahs, club-home, boa-rules, faas-podiums, bentfish.
  Add a test capping such phrases per entry.
R3-6 Accuracy:
  - cmas-equipment-download: the sheet says "v1.1 June 2024", not July;
  - ffessm-vol0: check where 2.4.2.5 belongs in the amendment tables (2025 vs 2026) and correct it;
  - science-apnea: describe the protocol accurately (five apneas while cycling with face immersed) and the abstract's stated conclusions, keeping the safety caveat.
R3-7 (D5) Coverage test must reject fluent filler unrelated to the source. For example, require that body text shares a minimum
  number of distinctive tokens (proper nouns, numbers, locator terms, non-generic vocabulary) with the entry's own
  retrieval evidence / catalog record / key-fact locators, calibrated so all real entries pass. Add the rater's
  20-generic-sentence boa-rules attack as a fixture.
R3-8 (D4) Make research collections discoverable and labelled: give practice cards labelled fields (Purpose, Format,
  Players, Equipment, Watch for, Adjust), and expose each collection from the category intro/sidebar instead of only
  nested collapsibles at the page foot.
R3-9 Remove internal "catalog" phrasing from reader text (e.g. library card "The catalog records the lead separately from
  verified suppliers"); sweep for "catalog", "catalogue record", "research record" in Reading views.
