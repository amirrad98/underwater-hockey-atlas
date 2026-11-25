# Opus rater scorecard: round 1 (provisional candidate 283f448)

Rater: Claude Opus (planner/rater). Date: 2026-11-25. Rubric: docs/PLANS.md §Rubric (unchanged).
Verdict: **89 / 100 → FAIL (below 90)**. The final guardian audit (gates 7–8) has not run either, so the
guardian cap (≤ 89) would also apply until it does.

## 1. Validation commands run by the rater (clean `rm -rf node_modules dist && npm ci`)

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 30 tests, 30 pass, 0 fail |
| `npm run build` | exit 0; "241 entry chunks precached; 1 initial JS file(s), 278304 gzip bytes (limit 379203)" |
| `npm run test:ui` | 69 passed, 1 skipped (pre-existing mobile-only skip, tests/playbook.spec.ts:101) |
| `npm run test:offline` | 10 passed |

Pre-existing test files: `git diff main -- tests/` shows only additions (917 lines); no existing assertion removed.

## 2. Coverage-test attack (rubric D5)

Performed in a scratch copy of HEAD (not in the shared checkout). `content/entries/boa-rules.json` body
sections were replaced, keeping key facts and the gap section:

| Attack | Result |
|---|---|
| Same generic sentence × 8 | Rejected ("duplicate list value") |
| "Point N: Underwater hockey is a fun team sport played at the bottom of a swimming pool by two teams of players." × 10 (N = 0..9) | **Accepted: 12/12 tests pass** |
| 8 paragraphs of random words from a 22-word UWH vocabulary | **Accepted: 12/12 tests pass** |

The test enforces structure, not substance: within-entry repetition and nonsense pass.

## 3. Sampling table (rubric D2)

Sources fetched by the rater on 2026-11-25 with curl, pdftotext and headless Chromium, then compared
line by line with the entry. Grades: A = accurate & substantive (1.0), m = minor issue (0.6), M = major (0).

### Read entries (28, all 7 catalogs)

| Entry | Catalogs | Source checked | Grade | Note |
|---|---|---|---|---|
| cmas-rules-v13 | rules, playbook | UHA mirror PDF v13 (53 pp.) | m | Every checked clause correct (1.1.2 300 m², 1.1.3, 1.1.4, 1.1.7, 1.1.10, 3.1.1, 3.1.2, 14.2.1, 14.2.3.1, 16.1.1–3). But ~500 words for the sport's main rulebook: no fouls, penalties, equipment, goals, signals. Thin relative to source. |
| uwh-submersion-study-2023 | rules, world, wiki | UHA PDF | A | Means 11.0/12.1/9.3 s, SD 3.7, 22.7 s director estimate all match. Omits player estimate (15.2 s) and n=150/44 survey sizes (architecture note asks to retain sample sizes). |
| uwh-spums-2022 | rules, wiki | UHA PDF slides | A | 1987 Davis curve, "not all BH divers", AS data / "No data in UWH players", LoC without descent, 21 June 2023 dateline all present. |
| nz-policies | rules, world | UWHNZ page | A | All four groups and 2014–2026 reports correct. |
| wuha-l1-course | rules | WUHA page + iframes | m | Documents and video list correct. 20 video "summaries" restate titles; "The Referee's" described as about officials themselves while the page labels it "Advantage, Timeouts". |
| boa-faq | suppliers | BOA shop FAQ | A | 10%, 1–2 day dispatch, 2–3 day UK, 5 working days correct. |
| breier-home | suppliers | Breier EN home | A | 4 materials, 6 stiffnesses, 20+ years correct; heavy hedging padding. |
| canam | coaching, suppliers | CanAm home | A | Prices $115/$50/$80/$25/$7 and categories correct. |
| dorsal | suppliers | Dorsal home | m | Facts correct; ~half the body is "it does not say X" padding; 3 video summaries are title restatements. |
| moresport | coaching, wiki, suppliers | More-Sport glove page | A | Size chart, €35/€5/€28 sponsorship, 7-day exchange, teeth warning all correct. |
| tuha-equipment | coaching | TUHA shop page | A | Pool desk, cash/card, four suppliers correct. |
| italian-manual | coaching | Circolo Inzani PDF | A | 16 Mar 2015, Sept/Dec 1995, Bologna 2000 podium, Slovenia exchange correct. |
| ffessm-training | coaching | FFESSM encadrement | A | CNI, MEF1/MEF2 items, 2021 guide, payment links correct. |
| fvas-course | coaching | FVAS announcement | A | 20 h, 31 Aug 2026–31 Dec 2027, age 14, US$35 in Bs, Cedeño correct. |
| atlantis-flick | coaching, playbook | Atlantis wiki | A | Body/arm/wrist mechanics, elbow trade-off, flick-and-chase correct. |
| atlantis-overloads | coaching, playbook | Atlantis wiki | A | Four drills, D restart rule, badges correct. |
| chicago-drills | coaching, playbook | Chicago drills page | m | Ten embeds correct; the page is a video library but the summaries say only what the titles say, nothing about what the videos teach. |
| sfuwh-formations | coaching, wiki | SFUWH formations | A | 30°, 10–12 ft lane, trapezoid, 1-3-1, Canada naming correct. |
| ffessm-theses | coaching, wiki | FFESSM mémoires | A | Authors and dates correct. |
| nova-club | world | NOVA Vancouver | A | UBC address, two forms, achievements correct. |
| belgium-clubs | world | Belgium UWH clubs | A | Venues and times correct. |
| faas-history | world | FAAS historia | A | Rossi 1946/47, 26/1/1957, 1954, 2 Feb 1962, 14 entities correct. |
| uwh-map-all | world | UWH Map all clubs | A | 417 / 46 / 6 and continent counts correct. |
| act-facility | world | Lakeside Leisure directions | m | Facts correct; most of the body is commentary about what the page does not establish. |
| club-prices | club | TimberWhales pricing | m | Conflicting 8-/10-month labels handled well; mentions a waiver requirement that is not on this page. |
| club-schedule | club | TimberWhales schedule/waiver | A | Waiver fields and declarations correct. |
| nugss-status | club | NUGSS SLO list | A | Established, 15 Oct 2026, Timberwolves distinction correct. |
| ckpg-2023 | club | CKPG Today article | A | Rader, Cole, Stratton, Monday Aquatic Centre, 21 Nov 2023 correct. |

### Every non-`read` entry (40)

Accessibility re-tested by the rater with curl and headless Chromium. Content of all 40 skimmed;
6 read in full (wa-junior-coaches, cmas-corner, fall-2026-schedule, cmas-ref-code-2025, ffessm-vol0,
treatise-fouls-es); philippines and science-co2 fact-checked against the live site and PubMed abstract (both correct).

| Entry | Status | Rater check | Grade |
|---|---|---|---|
| cmas-citizenship-2025, cmas-corner, cmas-eligibility, cmas-internal-2024, cmas-ref-course, cmas-ref-overview, cmas-ref-standards, cmas-tiebreak-2023 | restricted | 403 to curl and to Chromium (CMAS index too) | A ×8 |
| cmas-footage-2026, cmas-ref-code-2025 | partial | 403 confirmed | A ×2 |
| boa-intro | restricted | redirects to login | A |
| bentfish, excluded-3 | unavailable | TLS failure confirmed | A ×2 |
| excluded-1, excluded-2, excluded-5, wa-junior-coaches | unavailable / partial | DNS failure confirmed | A ×4 |
| core-pucks | unavailable | 404 confirmed | A |
| ffessm-vol2 | partial | 404 confirmed | A |
| ffessm-vol0 | unavailable | 404 confirmed, **but the replacement it names (v14, Oct 2026, 47 pp.) downloads and reads fine**; entry read only its cover | m |
| treatise-fouls-es, treatise-fouls-fr | unavailable | **Amazon product pages load in Chromium (200, titles visible)**; EN sibling was read as partial; avoidable gap | m ×2 |
| agm-2026, fall-2026-schedule, instagram-profile, latest-social, leadership-2025, nationals-2026-report, tournament-3v3-2026 | partial | Instagram metadata only, confirmed | A ×7 |
| city-map | partial | Google Maps, confirmed | A |
| cmas-tv | partial | JS shell, confirmed | A |
| faas-podiums | partial | page loads (Wix); not independently re-read | A (unverified) |
| flick-research, science-apnea, science-co2 | partial | PubMed abstract only, confirmed | A ×3 |
| fpas-course | partial | enrolment required, confirmed | A |
| hydro-school-guide | partial | paid product, 403 to curl | A |
| philippines | partial | lorem-ipsum logistics template confirmed | A |
| treatise-fouls-en | partial | retail page only | A |
| uha-videos | partial | redirects to About page, confirmed | A |

D2 mean = (22 × 1 + 6 × 0.6 + 37 × 1 + 3 × 0.6) / 68 = 0.947 → 25 × 0.947 = 23.7 → **23**.

No fabricated claim and no copied passage found in the sample (69 cap not triggered).

## 4. Browser review (vite preview of the built `dist/`, 1440×900 and 390×844)

- Entry, category, library, search, Reading and Evidence views: no horizontal overflow at either width, one h1 each,
  0 YouTube/Vimeo requests before activation. Entry pages read well: brand fonts, measure, TOC, breadcrumbs, status chip.
- Evidence view contains every raw catalog record (cmas-rules-v13 shows both its rules and playbook records).
- Search finds body-only phrases ("Fourteen organisations met" → faas-history; "Wezenberg" → 2 entries).
- Site switch: `aria-current="page"` on the active mode; works on club and wiki.
- Regressions: `#/`, join, team (20 images), gallery (18 images), about, atlas, board, drills, world, suppliers,
  glossary, article routes and legacy redirects (`#/wiki/passing`, `#/club`, `#/board`, `#/wiki/timber-whales`,
  `#/resources`) all resolve. No page errors.
- **R-COV-7 collections are a raw data dump.** On category pages, "Research collections" opens nested `<details>`
  that print field names and values: "Id observe-control", "Title…", "Original true", "Kind top-down-skill",
  "Shapes • Shape…". Diagram specs are not drawn and their "text equivalent" is a JSON listing. Coaching chapters
  print "Source Ids", "Sections Heading Text". That isn't wiki content for a reader.
- **Subcategories are incoherent** (rendered `src/wiki/source-index.json`). Rules & refereeing has 17 subcategories for 41
  entries, mostly singletons, with overlaps: "Determinations" vs "Rules and determinations"; "Interpretations" vs
  "Interpreting play"; "National documents" vs "National document libraries" vs "National federation guides" vs
  "National refereeing resources". "Rulebooks" holds only CMAS v13 while BOA, FFESSM, FPAS and FIPSAS rule
  documents sit elsewhere. Equipment mixes "Shops, manufacturers and ordering" (24), "Manufacturers" (1) and
  "Suppliers and club equipment" (8). Clubs: 15 subcategories for 28. World is correctly split by continent as
  rendered (it does show "Americas" and "Europe and Asia" beside "North/South America", "Europe" and "Asia").
- Topic chip rows on category pages run to 15–20 chips mixing subcategories and tags.
- Three stacked navigation layers on desktop (top links, atlas bar, sidebar) duplicate each other ("Library",
  "Resources", "Source library").

Screenshots (progress only, not evidence): docs/screenshots/progress/round-1-rating/.

## 5. Scores

| Dim | Score | Justification |
|---|---:|---|
| D1 Coverage | 19 / 20 | 301/301 records mapped; 259 read records × 1.0, 38 confirmed-inaccessible × 0.8, 4 avoidable/unverified gaps × 0.5 (treatise-fouls-es, treatise-fouls-fr, ffessm-vol0, faas-podiums) → 291.4/301 × 20 = 19.36 |
| D2 Depth & accuracy | 23 / 25 | 68 sampled, 59 A, 9 m, 0 M (§3) |
| D3 Categories, nav, search | 12 / 15 | Taxonomy 2.5/4 (top level good, subcategories incoherent); landing pages 2/3 (one-to-two sentence intros, fragmented subcats); nav 3/3; search 3/3; filters 2/2 → 12.5 |
| D4 Design & a11y | 10 / 12 | Reader judgement 3/5 (entries good; research collections are field dumps, diagrams not drawn, video summaries are title restatements, chip and nav clutter); overflow/drawer 3/3; axe/keyboard 4/4 |
| D5 Technical | 8 / 10 | Commands 6/6; coverage test 0/2 (two bad entries accepted, §2); generators and bundle 2/2 |
| D6 Provenance & gaps | 9 / 10 | Attribution/status 3/3; quotes/copying 4/4; gap honesty 2/3 (three gaps marked unavailable though readable material exists) |
| D7 Regressions | 8 / 8 | All existing features and redirects work |
| **Total** | **89** | Caps: none triggered by validation, fabrication or link-only entries. The guardian final audit is pending, so the ≤ 89 guardian cap applies as well. |

## 6. Findings to fix (all required for ≥ 90)

F1 (D5) Coverage test accepts nonsense and within-entry repetition. Add: (a) no ≥ 8-word sentence/paragraph
  repeated within an entry, after stripping leading numbering/labels; (b) a lexical diversity floor (e.g. type/token
  ratio over the body, and ≥ 60% of body tokens are common English/French/Spanish/... words or proper nouns from the source
  record, or any equivalent check) that rejects random-word text; (c) negative fixtures for both attacks in §2.
F2 (D4/R-COV-7) Replace the generic field/value renderer for research collections with designed, readable
  components: practice cards as cards (purpose, format, players, equipment, observe, adapt, safety), diagram specs
  drawn as original SVG (with the alt text as the accessible equivalent), coaching chapters as article-style sections,
  quality flags and data-quality flags as a readable "known issues" list with severity, national organisations and
  locations as tables, not-included suppliers and corrections as short readable notes. No "Id", "Source Ids",
  "Original true" labels shown to readers (raw records belong in Evidence views only).
F3 (D3) Rebuild subcategories into a small, consistent, deliberate set per category (≤ 8 each, no singletons
  unless justified, no synonyms). Rules & refereeing should at least separate: international rulebooks &
  regulations; CMAS determinations & interpretations; national rules & documents; referee education &
  assessment; commentary. Put every national rulebook with the rulebooks. Equipment: suppliers & shops;
  manufacturers; equipment guidance & specifications; club/pool equipment; supplier history & excluded leads. Clubs similarly.
  Fix world "Americas"/"Europe and Asia" oddities or justify them. Category intros should be a real paragraph that
  orients the reader (what's here, where to start, which sources are authoritative).
F4 (D2) Deepen major sources. At minimum cmas-rules-v13 must cover infringements and penalties (minor/major,
  time penalties, penalty shot/goal), equipment rules, goals/scoring and signals with clause numbers; apply the
  same "main content first" standard to other rulebooks, manuals and courses (boa-rules, ffessm-rules, fpas-rules,
  wuha-manual, italian-manual, cmas-tournament-v1 and similar).
F5 (D2/R-COV-6) Video summaries: for each embed, use the video's public description, chapters or transcript
  (YouTube/Vimeo metadata) to say what the video demonstrates. Where only the title is available, say so in one
  short clause instead of padding. Fix "The Referee's" (WUHA page label: Advantage, Timeouts).
F6 (D2) Cut "the page does not say X" padding. A body should be mostly what the source says, with at most one
  short limits paragraph. Pages flagged: act-facility, dorsal, breier-home, and the pattern generally.
F7 (D1/D6) Re-read avoidable gaps: treatise-fouls-es and treatise-fouls-fr (Amazon pages load in a real browser;
  treat like the EN listing); ffessm-vol0 (read the v14 replacement it names, label it as the successor edition,
  and state the differences you can establish); faas-podiums (try a real browser). Recheck every other non-read
  entry once more with a real browser before keeping its status.
F8 (minor) club-prices mentions a waiver requirement that is not on that page; attribute it to the schedule page
  or remove. uwh-submersion-study-2023 should keep the player estimate (15.2 s) and the survey sizes.
