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
- AC-M2-6 (historical, superseded by R-EMBED-1 and R-EMBED-2 under D-4). Original browser test: an embed issues no request to youtube/vimeo hosts before activation, then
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

## Gate 1 amendments (revision 2, 2026-11-25)

These additional binary criteria govern the existing milestones and rubric.

- AC-M1-7. Independently group the inventory by canonicalKey. Assert unique, filename-matching slug IDs; one file per group; exact equality of sorted inventoryId sets without duplicates; and no unknown rows. Validate the full R-COV-2 runtime schema, nonblank fields, ISO calendar dates, 30–90 summary words, two sections, three located facts wherever locators exist, and resolvable related targets. Include negative mutations for duplicate, foreign, missing and misgrouped IDs and malformed fields. Count only paragraphs, bullets and fact text as body. Compare against all string values recursively in the mapped raw catalog records.
- AC-M1-8. In access notes or linked source-reading evidence record requested and effective URLs, date, failures, retry and available alternate/current URL outcomes, inspected PDF pages and discovered official video IDs. Record the basis of each video summary. A channel listing has no individual playable ID. Compare entries against the discovery record and catalog video IDs. Before M1 completion the guardian inspects source evidence and checks the entire non-read list. Independent editorial scoring is at the M4 candidate handoff.
- AC-M1-9. Run all three generators in check mode or reproduce each output in a temporary tree and byte-compare. Independently corrupt each output in a fixture to demonstrate failure, and require clean generated output to pass.
- AC-M2-8. Compare complete rendered membership of each R-COV-7 collection with raw data alongside the per-collection browser samples. For every entry verify visible publisher, language, rights, source link and status; prominently display the non-read gap. Identify safety, freediving and medical subject matter across categories, check the common notice and all four cautions.
- AC-M2-9. For each R-NAV-1 item type check taxonomy membership, each category introduction and required subcategories. Exercise search for each R-NAV-3 type. Test each of category, access, language, catalog and authority filters on library and category pages, query persistence, back and reload. Assert all wiki breadcrumbs, category navigation, entry and article TOCs and at least two valid related pages per entry including a cross-category or article target. Count each canonical key once. Compare complete Evidence payload to all raw records, verification text, dates, rights and access. Test explicit view URL overriding storage and inaccessible storage. Assert D-3 routes and reserved segments against article ids.
- AC-M3-8. Verify all inventoried profile citations resolve to local entries as well as all lesson and article citations. Check each distinct wiki route including parameterized records at both widths for overflow, test drawer operation, computed brand and desktop reading measure (60–80 characters), visible keyboard focus, working skip link, landmarks, one h1, labelled toggles with announced state and titled activated frames. Compare entry assets to the complete production precache and navigate offline to an unvisited video entry with usable fallback.
- AC-M4-1. Hand the local WIP candidate to the independent Opus rater before completion, after the M4 start audit. The candidate scorecard records at least 25 cross-catalog source comparisons plus every non-read entry and all dimension scores and applicable caps. A provisional score of at least 90 assuming successful final process gates permits final guardian review. Return findings below threshold to implementation, rerun affected gates and independent scoring. Final guardian reviews the scorecard and gates 7 and 8 before the completion commit. The independent rater confirms the final score with the actual gate results. A pending score or verdict never authorizes completion.

### M1 audit corrections (revision 3)

- AC-M1-10. A quotation in body prose cannot evade length or attribution controls. The prose uses the structured quote field for attributed quotations. Negative mutations exercise inline quotation marks, sentence punctuation next to closing quotation marks, and a calendar-valid date outside the source's dated build observations. Non-read gap text identifies the date of inspection.
- AC-M1-11. For each distinct secondary document consulted for a factual claim, record a direct URL and the reviewed part. Distinguish another host or document from an indexed representation of the original URL. Reproduce the committee conduct clauses from the exact linked edition.

## Supervising-audit amendments (planner/rater, revision 4, 2026-11-25)

Added by the planner after the supervising audit of the round 1 rating. These make the plan stricter; nothing above is relaxed.

- AC-R2-A1. No reading surface lists sources as outbound-link cards. `#/atlas/resources` and every category page show local entries only; the former "Original research catalogue" link-card section is removed. Raw catalog records are reachable only from Evidence views. Browser test: the library route contains 241 local entry links and no external-link card section.
- AC-R2-A2. No internal editor or research instruction, raw field label or verification code appears in any reading view. A browser test renders the library, every category landing, every lesson/article route and a sample of ≥ 20 source Reading views and fails on phrases such as "Do not", "do not invent", "Link the original", "verified_content", "Source Ids" or "Original true", with an allowlist limited to genuine reader-facing safety cautions.
- AC-R2-A5. One navigation model with one name per destination, documented in docs/DECISIONS.md. The Club/Wiki switch is the only mode control; no other header link duplicates it. A test collects all navigation labels across club and wiki routes and asserts each destination href has exactly one label and each label exactly one destination.
- AC-R2-A6. `#/atlas` is a wiki front page: states what the wiki is, lists the nine categories with live counts and one-line descriptions, names a beginner starting point, shows featured or recently reviewed pages, puts search in the first screen, and presents the board, drills, map and suppliers as secondary tools. A browser test asserts the nine categories with counts that equal the data, and the search field visible without scrolling at 1440×900 and 390×844.
- Also binding for round 2 (tests where automatable): A3 no adjacent links or labels without a separator; A4 no machine timestamps (ISO strings, "DOM timestamp") in reader copy; A7 no two entries share a title; A8 the `learn` category contains beginner material only, as defined in docs/DECISIONS.md.

## Round 2 remediation (revision 5)

Each criterion reopens the corresponding previously approved work for gate 6. The independent rater samples the real sources against the candidate. The rubric and final gates remain binding.

- R2-F1 (M1). Reject a numbered or labelled duplicate sentence or paragraph of eight or more words and seeded random hockey vocabulary in real-entry mutations. Preserve all earlier negative checks.
- R2-F2 (M2). Every supplementary item has a collection-specific reader presentation, including all practice fields, 18 accessible SVG diagrams rendered from nodes, 14 chapters, rules articles, known issues with severity, organisation/location listings, checklist and short notes. Test complete membership and absence of internal labels.
- R2-F3 (M1/M2). Every entry belongs to a documented controlled subcategory, at most eight per category. Explain each singleton and multi-continent grouping. Show only these topics in landing navigation, with source-specific category and topic introductions.
- R2-F4 (M1). Re-read the principal books, manuals, regulations and courses identified in the round-one scorecard and brief. Cover what they teach or require with locators. For CMAS v13 include equipment, scoring, infringements, penalties and signals with clauses.
- R2-F5 (M1). Inspect public descriptions, chapters or captions for each embed, preserve per-video provenance, and state the demonstrated content or the precise metadata limit. Correct the WUHA advantage/timeouts label.
- R2-F6 (M1). Review all bodies for negative padding, keeping at most one short limits paragraph and preserving specific verified information and substance thresholds.
- R2-F7 (M1/M3). Browser-check every prior non-read key, read the FFESSM successor with edition limits and both Amazon translations when available, inspect rendered FAAS podiums, and reconcile entries, retrieval evidence, gap register and documentation counts.
- R2-F8 (M1). Remove or accurately attribute the waiver on the pricing entry. Preserve the player estimate and sizes of both surveyed populations with a locator.
- R2-A3/A4 (M2/M3). Visually separate adjacent reader links and metadata. Render publication dates in plain language on all reading routes including club join and about.
- R2-A7/A8 (M1). Enforce unique descriptive titles across all entries and use the beginner category exclusively for introductions, first sessions, beginner FAQs and instruction; inspect all 241 assignments.
- R2-review (M3/M4). Walk all 18 route types named in the supplemental brief at both widths, record issues and fixes, run all six commands after a clean install, obtain affected gate-6 passes, then submit a candidate to the independent rater. Only a provisional score of at least 90 permits gates 7–8.
- R2-F3 verification. Test every entry against the controlled topic set. The rules section distinguishes international rules and regulations, CMAS determinations and interpretations, national rules and documents, referee education and assessment, and commentary.
- R2-progress. At each part boundary before starting the next part, take 2–6 real-build Playwright PNGs at ~1440 and ~390 px, in docs/screenshots/progress/ (numbered from 24). Send all absolute paths, what works, source-page count, guardian state and visible unfinished items immediately to d30450c9-5255-403c-92a8-5b6bed7c84a5 using t3_thread_send auto. Log receipts in STATUS. These are reporting records only.

### Round 2 audit corrections (revision 6)

These regression criteria implement findings PG-R2-03 through PG-R2-08. All revision 5 criteria still apply.

- R2-F1 also rejects repeated normalized paragraphs of at least eight words when every constituent sentence is shorter than eight words.
- R2-F2/A2 expands every reader collection after it mounts. Known issues explain the consequences for readers. The gear-system and source-confidence diagrams agree with their accessible descriptions.
- R2-A2/A4 opens world directory citations on desktop and phone and verifies local destinations, human-readable publication/review dates and absence of catalogue status codes.
- R2-A5 checks the link-label bijection across category, subcategory and breadcrumb navigation as well as the home and club surfaces.
- R2-F6 inspects restricted and unavailable entries together with their gap paragraphs. Source limitations are consolidated in the dated gap, with other sections giving positive, attributed context.
- R2-progress reconciles earlier screenshots 24–26 against actual receipts. If an original receipt cannot be recovered, an explicitly retrospective delivery records the historical limitation.

### Round 2 positive assertions (revision 7)

- PG-R2-09, R2-A2/A4. Every expanded world citation displays its publisher, local source link and a labelled review date matching the source entry's access record. Check the rendered date and its meaning at both widths.
- PG-R2-10, R2-F2. Render and inspect separate solid puck and dashed player paths in the passing sequence, a visible coach feedback loop in the learning path, and identifiable pass and carry routes in the two-against-one drawing. Verify the visible labels, paths and styles against their descriptions at both widths.

## Round 3 remediation (revision 8)

- R3-1 (M1). Mark every major book, regulation, manual, coaching guide, course and study after inventory review, including all sixteen named in the scorecard. Record page extent where known. Require ≥600 body words and located coverage of each main subject after direct source inspection. Cover BOA linked signals and time penalties and FFESSM volume 1 equipment; identify limits of volume 2.
- R3-2 (M1). Inspect each title-only video and its publisher’s related teaching resources. Attribute specific instruction or document unsuccessful searches, especially Chicago and WUHA.
- R3-3 (M2/M3). Assert one canonical link name per navigation destination across all in-page links and one title per lesson/article in lists and headings. One breadcrumb and canonical category eyebrow per detail page.
- R3-4 (M1). Apply the documented beginner policy to brazil-cbpds, stirling-diy and uha-faq-safety and verify all three placements.
- R3-5 (M1). Review 241 entries, replace editorial padding with sourced details, retaining at most one short limits paragraph. Enforce a per-entry phrase cap.
- R3-6 (M1). Verify printed equipment version and month, amendment year for 2.4.2.5, and apnea protocol and abstract conclusions with safety caveat.
- R3-7 (M1). Compare every body with source-specific evidence. Reject a boa-rules body of twenty fluent unrelated hockey sentences with original facts intact, specifically on source relevance. Test the same predicate on all real entries and demonstrate that disabling it breaks the negative fixture.
- R3-8 (M2). Label practice fields Purpose, Format, Players, Equipment, Watch for and Adjust. Link each collection from its subject introduction or sidebar.
- R3-9 (M2/M3). Remove internal catalogue and research-record wording from every reading surface including library cards. Sweep expanded reading views.
- R3-walk (M3/M4). Read all twenty route types (club home, join, about, team, gallery, wiki home, category, subcategory, library, source Reading, source Evidence, source with videos, lesson, article, drill, board, world, suppliers, glossary and search) with disclosures expanded at 1440px and 390px. Fix reader defects and retain 40 observations with concrete routes and expanded disclosures.
- R3-progress (M1–M3). Capture 2–6 real-build progress images per part across both widths and send absolute paths, counts, state and unfinished work to owner before next part.
- R3-handoff (M4). After affected gate-6 passes and six passing commands on a committed candidate, send findings and major counts to the designated rater; reserve gates 7–8 for subsequent work.

### Round 3 supervising audit additions (revision 9)

- B1 (M2/M3). Render expanded World cards and the NOVA description in plain language at both viewport widths; omit mapping workflow and research codes.
- B2 (M1/M2). Give atlantis-support a subject title on the page, lists and diagrams, explain the edition mismatch in its limits paragraph, and inspect all titles for research notes.
- B3 (M1/M2/M3). Check titles, summaries and bodies of every entry and all expanded reader routes for catalog, catalogue, research-status indexed, research record, geocoded, unpinned, crowd-map, version conflict, the record and this entry. Permit research vocabulary in Evidence only.
- B4 (M1). Inspect each read entry below 260 section-body words (paragraphs and bullets, excluding facts) against its primary source. Re-read each source and expand substantive documents, product ranges, results and multi-section pages. Record an individual reason outside Reading in evidence for each read entry left below 260 words. Test complete reason coverage. Report the minimum, median and count under 260 before and after. The rater checks the ten shortest unexpanded pages.
- R3-progress also requires a separate local commit after each closed finding with its ID in the message. R3-handoff includes fixed/open status for B1–B4 and the B4 distribution.

### Round 3 gate-6 corrections (revision 10)

- PG-R3-03 / R3-1. Independently reconcile known multi-page works, including the 12-page WA junior coach guide. Locate and inspect official alternates, report actual pages read and meet the substantive major-body criterion from verified material. Refer an irretrievable mandatory case to the rater for a scope decision if necessary.
- PG-R3-04 / R3-2. Match every video to the concrete information its publisher provides. Test the six FFESSM feeds by day, court or commentary and distinguish the formats and locations of the UWH News events. Inspect all other repeated fallbacks.
- PG-R3-05 / R3-5/R3-9/B3. Scan summaries, paragraphs, facts and rendered cards for research-workflow and citation-writing variants including the Bentfish, Blake, results, Tasmanian, UNBC and NZ examples. Preserve descriptive scientific usage.
- PG-R3-06 / B4/R3-5. Check expanded passages against both the baseline text and original source for paraphrases of the same paragraph. Use fresh substantive material or remove the addition and record the reason for any short read page. Test the demonstrated misses, recount and re-inspect all affected routes at both widths.

### Round 4 source coverage and reader corrections

- R4-1 (M1/M2/M3). Read the nine CMAS PDFs named in round 3 §9 and verify edition, pages, locators, each determination's issue, ruling and practical effect, governance articles and referee levels against the originals. Reconcile status, retrieval evidence, gap register, generated files, documentation and tests.
- R4-2 (M1). Review all 241 entries for repeated substance, including all 32 located expansions and all formerly major entries. Verify each document's extent independently. Every document of at least ten pages and every multi-chapter manual or rulebook is major, with a recorded pageCount and at least 600 distinct section-body words, rising to 900 at forty pages. Shorter sources cover all substantive material once. Test classification and both thresholds and reconcile short-source evidence. Verify the omitted clinical measurements, study range, subgroup results and AIS guidance directly.
- R4-3 (M1). Test cross-section sentence overlap on the whole corpus and reject the exact boa-rules two-section suffix attack specifically for restatement. Exercise the clean original as a positive control.
- R4-4 (M1/M2). Remove reviewer commentary from the five named entries and inspect the full reader corpus for equivalent language. Preserve factual limits and the short-source reasons.
- R4-5 (M2/M3). Replace every World source label containing OSM-derived location with plain OpenStreetMap wording and assert the visible result on expanded cards.
- Re-run all six validation commands and inspect all route types with disclosures open at both 1440 and 390 pixels. Record independent affected-milestone gate-6 verdicts, including source comparison of at least ten major entries, before the committed-candidate rating handoff. Follow existing per-finding screenshot and local commit requirements. Final gates 7 and 8 remain subsequent work.
- R4-walk/progress. Produce fresh expanded round-four walk observations at both widths for all twenty route types and 2–6 screenshots per finding in new numbered directories. Deliver the screenshot paths, counts, verdict state and visibly unfinished work to the owner thread before moving on.
- R4-handoff. After fresh walk, progress deliveries, gate-6 passes and all six commands passing on the committed candidate, send the exact candidate revision, disposition of each R4 finding, new access counts, a table naming every major entry with pageCount and section-body word count, and read-entry minimum, median, counts below 260 and below 300 to the designated rater.

### Round four supervising audit

- C1. Search, library and category filters match all normalized words across title, summary and body, regardless of order or accent. Rank title matches first, give helpful empty states and exercise multi-word search and filters in browser tests.
- C2. Rewrite every non-read gap for readers, retaining its checked date. Keep technical details in Evidence. Test gap text for DNS, certificate, Chromium, retrieval, HTTP, 403/404, fetch and requests.
- C3. Review every title, publisher and subcategory for researcher vocabulary. Rename the former-supplier labels and the ASAP, Spearmaster and Core titles.
- C4. Re-read every index, directory, shopfront, results archive and broadcast source. Present verified products, prices, venues, placings, dates or programmes wherever available. Audit key facts for page-layout commentary, including the three named pages.
- C5. Limit the safety notice to relevant training, skills and safety content. Test inclusion and exclusion including FAAS podiums and correct its forward reference.
- C6. Test singular/plural source-note labels, remove the external icon from the internal library link, verify all coaching diagram text renders at least 12px on phones, and distinguish the primary WA edition from the later revision.
- R4-progress and handoff amendment. Maximum four images per checkpoint. Include C1–C6 in candidate disposition. Wait for independent rating. Below 90, report findings. At provisional 90 or higher run final guardian gates 7 and 8, commit final completion solely on PASS and return verdict to rater.
- R4-2 clarification from the independent rater. A known major work available only in part retains its true pageCount, non-read status, fullTextUnavailable evidence and a plain gap explaining the missing text. The size floors apply to read sources. Accessible passages and retail descriptions retain the original status-based minimum. No unofficial copies or reconstruction of unavailable material.
- For a discrete hockey item in a collection on unrelated subjects, record the physical container extent, the cited item range and its own extent. Count all hockey pages when they are spread throughout the document. Validate range bounds and classification from the item extent. Cover the complete item.
- PG-R4-02/03. Verify the revised CMAS timing, penalty shot, sanctions, laboratory and sporting-body clauses, the FEDAS re-entry provision, the French guide and French index against their originals. Distinguish the successor's URL, edition and 47 measured pages from the original FFESSM edition's unknown extent in evidence, website and candidate table.
- PG-R4-04/05. Consolidate each repeated fact identified in report 27 across the ten named entries, re-read their original sources, reconcile any new short entries and exercise a real missed example in regression coverage. Replace layout, research and navigation prose in the five named C4/R4-4 pages with concrete source material. Distinguish Wi.16.1 from Fr.16.1 on p. 47 and include the French return to the original foul, territorial/tactical advantage and deferred sanction. Verify these decisions, expanded reader surfaces and the additional source readings at both widths before a fresh gate 6.

### PG-R4-06/07 remediation (report 29)

For R4-2 compare every rule in the Czech sheet and every assessment group in the public FPAS syllabus. Give each permission and assessment total once and keep the login limitation in the dated gap. Reconcile short-source evidence.

For R4-4 and C4 reread the eight identified archives, federations, club, supplier and pool sources. Replace publishing, research and navigation directions with dates, subjects, competition outcomes, activities, products or contact details. Inspect equivalent expressions in every summary, section, bullet and key fact. Add a corpus regression for the demonstrated language and browser checks of the revised expanded entries and library cards at 1440 and 390 pixels. Validate all six commands and repeat gate 6 before the rating handoff.

### Final polish following the round 4 PASS

- P1 (M1). Compare ffessm-video, wuha-l1-standard, wuha-l1-quickref and the identified Article 11 commentary in cmas-antidoping-2026 against their sources. Replace reading directions with distinct source facts, including the published broadcast competitions, rounds, participants, days and courts. Sweep the corpus for equivalent directions. Preserve safety cautions and the existing coverage, length, relevance and restatement checks.
- P2 (M2/M3). Each category collection's items are readable after one disclosure or a direct jump. Preserve collection anchors, labelled practice cards, keyboard access and phone layout. Exercise the interaction at 1440 and 390 pixels.
- P3 (M2/M3). Show each subcategory label once per group or through existing list scope. Preserve destinations and assert clean link names on category and scoped views at both widths.
- For each fix capture up to four real-build screenshots across both widths, send a progress receipt and obtain an independent milestone PASS before its local commit. Run the six default validation commands from a clean export, obtain gate 6 for affected milestones and gates 7 and 8 for final completion.

### Supervising audit additions to final polish

- E1 (M1). Re-read CMAS v13, list all 24 rule 16.3 offences with their numbers and explain table 17.7.1 grading. Cover chapters 2, 4, 5 and advantage in 16.1 where supported. Preserve independent restatement and coverage checks.
- E2 (M2/M3). Use UWH Wiki in reader-facing text, including the footer, earlier references, search and coaching collections. Preserve route paths and sweep reader surfaces.
- E3 (M1/M2). Replace researcher uses of “lead” on the South African supplier and World surfaces and add vocabulary regression coverage.
- E4 (M2/M3). Use TimberWhales on article and directory surfaces and check spelling across the site.
- E5 (M2/M3). Restrict the exercise safety notice to relevant breath-hold, in-water or training content and test both wada-list and sauwhf-concussion-2024.
- E6 (M2/M3). Make all 24 diagrams readable at 390 pixels with a visible horizontal-scroll cue or stacked layout. Test the cue or stacking and maintain a rendered text size of at least 12px.
- E7 (M1/M2). Link the Tasmanian pennant scores to their specific published page, inspect analogous subpage-based facts and preserve inventory and canonical keys.
- Apply the milestone screenshot, progress receipt, independent review and separate local commit procedure to E1–E7. After clean validation and final independent gates, send the rater the final local commit, command totals and disposition of every polish requirement.
- P1 remediation after report 36. Replace the remaining viewer directions in cmas-tv and category-card instructions in more-clubs with verified court coverage and actual product configurations, preserving the account and pricing limitations. Recheck the six verification commands.
- E7 remediation after report 47. Replace the Australian domestic results URL on FEDECAS with a publication that reports Colombia’s July 2026 age-group Worlds placings. Correct the access note, check additional citation destinations against their descriptions, and validate the resulting clean export.

## Source media amendment

100 points:
- V1 Video coverage, 30: every official video found on a source is embedded on that entry, and on every clearly related lesson, article, drill or sequence page.
- I1 Image coverage within the licence limits, 20: every clearly reusable image found is included, and the ledger covers every entry.
- R1 Rights and attribution, 20: licences correct and verifiable, credits visible, no unlicensed image.
- A1 Accuracy of summaries, alt text and captions against the media, 10.
- T1 Technical health, 20: all six commands pass, tests above, performance budgets, accessibility, no regressions.

Hard caps:
- any unlicensed, hotlinked or traced third-party image: total ≤ 69;
- any validation command failing: ≤ 69;
- any video found but not embedded and not justified in the ledger: ≤ 89;
- an unresolved guardian FAIL or BLOCKED: ≤ 89.

Pass ≥ 90. Existing criteria remain in force.

| Milestone | Binary acceptance criteria |
|---|---|
| Media A — inventory | One ledger entry per canonical source; Chromium page/PDF review evidence, every substantive asset and decision, aggregate decorations and explicit access gaps. Retries for failed sources and review of actual published media and rights evidence. |
| Media B — source videos | Every discovered official YouTube/Vimeo item has a safe user-activated player on its entry, a grounded summary and fallback. Other platforms have labelled summary/watch cards. Ledger and rendered players agree. |
| Media C — related pages | Subject review covers lessons, articles, drills, sequences, concepts, categories and collections. Every clearly related placement has a route and specific reason. Browser tests visit each route and assert each placement. |
| Media D — images and integration | Every clearly reusable image has a verified asset-specific licence and credit, reviewed alt/caption, changes, local optimised file and appropriate placements. Unlicensed images remain solely at source. Bidirectional file tests, lazy dimensions, no remote image loads, accessibility, performance, offline and default six validations pass. All three rights/count documents agree. |

For each part obtain independent preflight and implementation/completion/commit/regression audits, document every verdict starting at report 52, and commit locally only after PASS. Capture at most four production screenshots at 1440 and 390 px per part, from progress/96 onward. Send paths, counts and verdict to the owner's progress thread. Use a RAM-disk archive for all downloads, builds and tests. At gates 7 and 8 audit the complete tree before the final commit. Re-export and run all six commands at default settings on the committed candidate, report totals, counts, licences and SHA to the rater. Keep main and remote refs untouched.

Report 53 remediation requires a fresh identity comparison for source-hosted videos and exclusions, page-level PDF figures with component deduplication, checks against decorative supplier/club/book assets, and an explicit edition and digest for archived publications. Preserve each external gap and its retries. Validate all six commands and repeat the independent audit before marking Media A complete.

For A54, review uncaptioned candidates using their surrounding publisher links and headings, identify editorial exclusions by source, and remove advertising redirect parameters. Test the FVAS, parked-domain and repeated-rendition examples.

For A55, compare the remaining unlabeled images with the actual publisher renditions. Record observed subjects or identify expired image URLs. Exclude shop gift certificates and federation footer buttons.

Check that archival “FLICKBACK” programmes appear with match broadcasts and have no unsupported flick-instruction placements. Verify the 2026 nationals reel on its event entry, the Manila Invitational in competition coverage and the Tasmanian promo with game introductions.

### Source media round two

Round one scored 85/100. The original rubric, pass threshold, hard caps, six default commands and initial JS budget remain in force. Repeat gates 1 and 2 before implementation, gates 3–6 for each changed scope and gates 7–8 for the committed candidate.

- M1-1. For all 30 original access gaps record dated Wayback availability, CDX and official equivalent-copy investigations. Open recovered bodies in Chromium, establish identity and inspect substantive media, rights and every related placement. List precisely the remaining unreachable bodies in STATUS for owner decision and independent adjudication.
- M1-2. Retrieve every YouTube and Vimeo public description, preserve evidence outside the client bundle, and write distinct grounded summaries. Test that title-only cards have evidenced empty or boilerplate descriptions and that separate programmes have distinct summaries unless content is shared.
- M1-3. Label all supplementary Commons photographs and drawings visibly, name Commons in each source link, move the Technisub image to general fin coverage and correct the Coast Guard caption and placement reason to match the visible scene.
- M1-4. Correct all 12 roster caption endings and identify refused GoPro photographs accurately in the inventory.
- M1-5. Group video sets of at least 24 by event, competition or season with collapsed accessible disclosures and counts. Filtering by title opens matching groups. Browser tests exercise grouping and filtering at both widths, including a compact 390 px layout.
- Record independent reports beginning at 60, use local commits for each reviewed finding, capture archive and UI progress at both widths and send counts and paths. Revalidate the committed candidate on a fresh RAM-disk export before rating.

- G1. Review all 21 Chicago/WUHA referee programmes against the local rulebook. For every unambiguous title add a link to its specific 16.3.x offence or 13.1.x signal and a one-line rule from the atlas. Record ambiguity for every unlinked title. Verify every fragment destination in the rendered rulebook.
- G2. Standardize YouTube in the inventory, projection, visible text and accessible watch links. Test stored and rendered labels.
- G3. Record the club-hosting decision for the five distinct club reels shown in 30 Instagram watch-card placements and eight club-site videos alongside remaining access decisions, preserving current publisher watch links pending the owner's decision.
- G4. Put described programmes first within each group, record the match-broadcast category decision in DECISIONS and test the category and all source players.

G1 remediation must also explain the prohibited action on the corner, free-arm, obstruction and illegal-stop cards using the local rulebook and federation teaching material, and retain the clause-specific destination.

M1-1 archive review must resolve lazy-image paths against each original publisher URL, inspect inline backgrounds, exclude repeated decorative branding and verify the regulations photographs and storefront covers individually.

M1-2 chapter summaries must preserve the original timestamp boundary, distinguish simultaneous fixtures and identify panel discussion as discussion. Verify these against the provider’s original chapter lines.

Round-two milestone review is complete. Reports 60–71 cover M1-1 through M1-5 and G1 through G4. Independent final review and validation of the committed candidate follow. Two source bodies remain owner decisions under the round-two exception.

Reconcile the archived French procedures volume with the reading, source index, access and extent registers, README and provenance. Distinguish the September 2025 original (46 pages) from the October 2026 successor (47 pages), cite the original’s figures and verify both editions against the archive evidence.

Report 75 returned BLOCKED at the final round-two gates on 8c949ff after report 74 closed the French edition discrepancy. All nine round-two criteria are verified. The rater permitted handoff with both decisions open at that time. See the dated round-three amendment for the subsequent owner decisions.

### Source media round three, 2026-11-26

Retain the existing rubric and budgets. Under the owner's dated decision recorded verbatim in STATUS, R-MEDIA-1 requires inspection of 239 bodies and permanent access notes and attempts for exactly boa-intro and excluded-5. Keep the club's five distinct reels and eight club-website videos as watch links with summaries (G3). Neither decision changes the rights rules or any other source's coverage.

- M2-5 and M2-7. Correct the historical verdict and attribution with explicit dated errata. Obtain independent verification of the newly authorized scope.
- M2-1. For all 52 affected broadcasts review the full chapter guide. Identify the event, day or court when known, count the matches and name several pairings. Preserve evidence of the whole guide and test against first-chapter-only summaries.
- M2-2/H1 and H2. Check all 15 title/clause pairs against the numbered rulebook PDF and record each decision. Use the out-of-bounds signal and a direct illegal-advancement rule with gloving explained. Show a single useful explanation where the uploader adds no distinct detail. Verify anchors and mappings.
- M2-3 and M2-4. Use accurate neutral summaries for every shared Chicago/Atlantis recording. Reconcile title-only claims with flags, including the Nova promo, and retain only supported placements.
- M2-6/H3. Label undated French event groups explicitly. Shorten the 390 px Rules & refereeing category while preserving access to all videos and the existing search and accessibility tests. Check both screen widths.
- Obtain independent gates 1–2 and 3–6 for these parts and final gates 7–8. Capture at most four production screenshots from both widths, send the single requested receipt, and revalidate the committed candidate with all six default commands from a fresh RAM-disk export.

M2-1 final semantic check. Inventory the full descriptions of substantive programmes for additional multi-match guides, including scored fixtures and commentary that switches courts. For every such feed, use the complete guide and describe the event, count and representative matches. Where a feed revisits matches or has contradictory labels, distinguish confirmed fixtures and the evidence limit. Preserve the earlier exact timestamp assertions. Separately identify panel discussion and cover its full topic range. Test the additional guide IDs and reject one-opening-score summaries independently of the former first-chapter wording.

Round-three verification is complete. Reports 76–82 passed the plan and initial corrections. Report 83 found additional opening-score summaries. Reports 84–85 approved and verified their correction, and report 86 passed final gates 7–8 for the amended project. The original rubric remains in force for independent rating.

## Direct video embeds amendment, 2026-11-27

Source: the owner's request of 2026-11-27, recorded verbatim in DECISIONS D-4 and SPEC §Direct video embeds amendment (R-EMBED-1 to R-EMBED-6).

### Milestone E (a single milestone)

1. Change VideoCard in src/wiki/PageMedia.tsx to render the iframe directly:
   - `loading="lazy"`;
   - an allow list such as `accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share`, with autoplay off;
   - `allowFullScreen`, the existing referrerPolicy and the title;
   - the "Watch on…" link;
   - the offline fallback text "Video requires a connection".
2. Update the .wk-video CSS in src/wiki/wiki.css for a 16:9 frame in the card. There must be no overflow at 390 px, and the frame stays inside the readable column at 1440 px.
3. Replace tests/embedded-wiki.spec.ts "official players wait for activation…" with a direct-frame test: frame present without a click, first iframe title, lazy loading. Keep its site-switch keyboard assertions.
4. Add a request-count browser test for Match broadcasts and the UWH NEWS source at 1440 and 390 px, run before scrolling and before opening groups. Record the observed counts in the evidence. Add an offline assertion that the fallback text replaces the frame.
5. Update the README, PROVENANCE and public/media/RIGHTS.md wording ("click-to-load"), and any other reader text or test that promises nothing loads before a click.
6. Update TRACEABILITY with R-EMBED-1 to 6 and the amended R-COV-6 and R-MEDIA-2.

Binary acceptance:
- no "Load video" button anywhere;
- every official video card on the walked routes has an iframe with a valid embed host and `loading="lazy"`;
- the request counts are bounded and tested;
- the offline fallback is tested;
- all six default commands pass from a clean RAM-disk export.

### Rubric for this amendment (may only be made stricter)

100 points:
- Function, 35: frames render directly on every route with videos; offline fallback.
- Performance, 20: request counts proven; budgets held.
- Regressions, 20: all six commands pass from a clean export; club and atlas routes unchanged.
- Docs/traceability, 15: owner decision recorded; SPEC and TRACEABILITY amended; guardian PASS.
- Design, 10.

Caps:
- a failing command: ≤ 69;
- all players loading eagerly on a large page: ≤ 79;
- guardian FAIL or BLOCKED: ≤ 89.

Pass: ≥ 90 from the independent rater.

### Milestone E verification details

At 1440 and 390 px, count request events to youtube-nocookie.com, youtube.com (including subdomains) and player.vimeo.com before scrolling or opening a disclosure. Match broadcasts and the UWH NEWS source must each issue zero requests with their groups closed. The ungrouped fouls article may issue at most six for its 21 programmes. Confirm that opening a group and scrolling a player into view triggers a request. Record all six counts. Walk every inventoried route and compare each visible official frame with its ledger entry, including frames revealed in groups. Check social watch cards, the site switch and axe on media routes.

Capture the WUHA L1 source, fouls article and an opened Match broadcasts group from the production build at both widths. Save all six in progress/103-direct-embeds and send a single receipt to the designated thread with paths, counts and guardian state. Run all six default validation commands on the committed candidate from a fresh RAM-disk export.

Milestone E passed gates 3–6 in guardian report 90. Reports 88 and 89 cover plan readiness and the accessibility scope clarification. The complete request counts, screenshot receipt and third-party accessibility findings are recorded in STATUS.

## Coach whiteboard amendment, 2026-11-27

Source: the owner's request of 2026-11-27, recorded verbatim in DECISIONS D-5 and SPEC §Coach whiteboard amendment (R-BOARD-1 to R-BOARD-20; R-BOARD-S1 and S2 are "should" items started only after every mandatory criterion passes). Branch `feat/coach-whiteboard` from 2fba9f3. Temporary files, the npm cache and Playwright output go on a RAM disk.

### Milestone W (a single milestone, delivered in six visible parts)

Files: `src/whiteboard/state.ts` (pure board model, actions, history, validation, storage helpers), `src/whiteboard/Whiteboard.tsx` (page), `src/whiteboard/Court.tsx` (SVG court, glyphs, legend), `src/whiteboard/export.ts` (PNG), `src/whiteboard/whiteboard.css`, route and links in `src/main.tsx`, `src/wiki/Shell.tsx` and `src/playbook/Board.tsx`, `tests/whiteboard-state.test.ts`, `tests/whiteboard.spec.ts`, an offline case in `tests/offline.e2e.ts`, the chunk assertion in `scripts/check_wiki_build.mjs`, and two touch projects (1180×820 and 820×1180) in `playwright.config.ts` restricted to `whiteboard.spec.ts`. The existing desktop (1440) and mobile (390, touch) projects also run `whiteboard.spec.ts`.

Parts, each committed with progress screenshots at 1180×820, 820×1180 and 390 in docs/screenshots/progress/104-coach-whiteboard and a progress message to the owner thread:
1. Court, default formation and legend.
2. Dragging, selection and control bar.
3. Squad, bench, swap and substitution, opposition.
4. Arrows, pen, eraser, undo/redo.
5. Saving, reload, export.
6. Final (accessibility, offline, fit, docs).

Plan revision 2 (2026-11-28) answers guardian report 92 (W92-1 to W92-12); revision 3 answers report 93 (W93-1 to W93-11); revision 4 answers report 94 (W94-1 to W94-6); revision 5 answers report 95 (W95-1 to W95-3); revision 6 answers report 96 (W96-1 to W96-4); revision 7 adds the supervisor's part-1 feedback (R-BOARD-20); revision 8 answers report 98 (W98-1 to W98-4); revision 9 answers report 99 (W99-1, W99-2); revision 10 records the owner's guardian-model decision (DECISIONS D-6) and the supervisor's part-2 feedback (AC-W-24, AC-W-25); revision 11 answers report 101 (W101-1 to W101-5). Expected values in AC-W-2 and AC-W-4 are written here and repeated as literals in the tests; tests must not import them from `src/whiteboard/state.ts`. Court units: the pool is 1000 × 600 units with the origin at the top-left corner of the pool and x increasing toward the attacked (right) goal. Glyph anchor: a swimmer's position (x, y) is its glyph origin; in glyph coordinates at facing 0 the fins' tips are at x = −40, the body runs from −28 to 8, the arms meet at 8, the head centre is at +22 and the stick's front end at +34. The "head point" is the anchor + 22 along the facing direction, and the "front" is the anchor + 34.

Binary acceptance criteria:

- AC-W-1 (R-BOARD-1). `#/atlas/whiteboard` shows h1 "Coach whiteboard" and breadcrumb "Coach whiteboard"; the side navigation, the Articles practice banner and the Tactical board page each have a link named "Coach whiteboard" to it; the build check asserts the whiteboard chunk (`src/whiteboard/Whiteboard.tsx` in the Vite manifest) is not in the club-home initial JS and that initial JS is ≤ 379,203 gzip bytes; the existing Tactical board tests pass unchanged.
- AC-W-2 (R-BOARD-2). Rendered court geometry, read from the DOM in court units, matches: outer rectangle 0,0–1000,600 with grey stroke width ≥ 6; one goal bar on each end wall centred at y = 300 ± 2, height 120 ± 10, width ≥ 10; a solid semicircle centred on each goal (0,300 and 1000,300) with radius 122 ± 10 and no dash; a dashed arc on each goal with radius 238 ± 15 and a non-empty `stroke-dasharray`; a thin inner rectangle x 200–800, y 80–520 (± 10), stroke width ≤ 2, light grey; a dotted vertical line at x = 500 spanning the pool (every dash in its dasharray ≤ 3); a dotted horizontal line at y = 300 joining the goals; two bench boxes below the pool (top edge > 600) spanning x 200–400 and 600–800 (± 10); an attack arrow above the pool (y < 0) in the left half (x < 400) whose arrowhead is at its right end. Each swimmer glyph has parts fins, body, arms, head and stick, and with facing 0 the head lies to the right of the fins. Glyph colours: bottom #111719, midwater #8F85BD, surface #7B4FE0, opposition #2E9E44. A test computes the SHA-256 of the attachment (when present on the machine) and fails if any tracked file has the same hash; the branch diff adds no raster image under `src/` or `public/`; the court SVG contains no `<image>` element, no `data:` URI and no `<path>` with more than 12 path commands (the court and glyphs are built from rectangles, lines, circles, arcs and short polylines with parametrised coordinates). The guardian reviews `src/whiteboard/Court.tsx`, every file it references and the shipped whiteboard assets in `dist/` for original construction and absence of the attachment, and compares the part-1 screenshots with the attachment.
- AC-W-3 (R-BOARD-3). Normal state at widths ≥ 700 px: the footer is not displayed on the whiteboard route and is displayed on `#/atlas/board`; on the whiteboard route the wiki side navigation is the collapsed "Browse wiki" drawer at every width (D-5 item 8), while other atlas routes keep the fixed column above 900 px. At 1180×820 and 820×1180 the test opens the drawer, sees the category links and the "Coach whiteboard" link, follows a link to another wiki page and returns, and closes the drawer with Escape and with the toggle; on `#/atlas/board` at 1180×820 the fixed column is still shown. At 1180×820, 1024×768, 820×1180, 768×1024 and 1440×1000, with nothing selected, with a team player selected and with an opposition player selected: `scrollHeight ≤ innerHeight`, `scrollWidth ≤ innerWidth`, and every visible whiteboard control and the court SVG lie wholly inside the viewport, each control being the top element at its centre (`elementFromPoint`). Scale to fill: the court SVG is sized by the board area (the stage left after the toolbar and control bar); at the five sizes, in normal and presentation mode, the rendered drawing (court, bench and legend, whose aspect ratio is fixed by the viewBox) fills at least 97 % of the board area's width or at least 97 % of its height, so a court left undersized with spare space on both axes fails; the presentation board area is larger than the normal one at every size. Presentation: "Present" hides `header`, `.atlas-bar`, `.wk-sidebar` and `.wk-crumbs`, the court grows, `requestFullscreen` is called when the browser provides it (test stub records the call), and the mode still works when it is missing or rejects; the fit checks above hold in presentation at all five sizes; "Exit presentation" and Escape each restore the prior state (same visibility of header, wiki bar, drawer toggle and breadcrumbs, the drawer closed, and the drawer still opening afterwards) and leave full screen if it was entered. At 390 (390×664 mobile project and 390×844): `scrollWidth ≤ innerWidth`, and the functional tests operate every toolbar control, every control-bar control with a team player and with an opposition player selected, and the squad and boards dialogs.
- AC-W-4 (R-BOARD-4). Default board, literal oracle (± 3 units): anchors F (457, 295), MM (332, 305), ML (406, 250), MR (422, 363), BL (208, 294), BR (128, 326); puck at (500, 300) ± 1, red. Relations also asserted: F's front lies left of the puck by more than 0 and at most 40 units; MM x < F x − 80 and |y − 300| ≤ 10; ML x < F x and y < F y − 30; MR x < F x and y > F y + 40; BL |y − 300| ≤ 10 and its head point at distance 238 ± 15 from (0, 300) (it reaches the dashed arc); BR x < BL x, 300 < y ≤ 340, anchor distance from (0, 300) ≤ 147 (near the solid arc of radius 122). Consistency: the nominal anchors are a witness that satisfies every relation (F front 491, 9 units left of the puck; MM 332 < 377; ML 250 < 265; MR 363 > 335; BL head-point distance 230.08 and centre-line offset 6; BR anchor distance 130.61 and y 326). Every point of the ± 3 boxes also satisfies them: BL head-point distance 227.02–233.17 and centre-line offset 3–9; BR anchor distance 127.10–134.17 and y 323–329; F front 488–494; MM x ≤ 335 < 374 and offset 2–8; ML y ≤ 253 < 262; MR y ≥ 360 > 338. Depths: F, MM, ML, MR bottom; BL, BR midwater; all face 0° (toward the attack). Each position label text equals its code and the nearest point of its rendered text box lies within 45 units of its piece's anchor (revision 9 restores the approved anchor bound and names the measurement). Exactly three arrows, each starting within 25 units of the puck: playing direction at 0° ± 10, swim and flick between −50° and −20° (up-right), flick between 20° and 55° (down-right). Rendering: the playing-direction arrow has no dasharray and a stroke width at least twice the others; swim and flick has a dasharray containing a dash ≥ 10 and a dot ≤ 3; flick has a dasharray of dots only (all ≤ 3); each has an arrowhead. The legend has exactly seven symbol rows labelled "Opposition player", "Player on the surface", "Player midwater", "Player at the bottom", "Playing direction", "Swim and flick", "Flick", each symbol rendered with the colour or stroke pattern of its label as above, and the key lines "F = Forward", "MM = Mid Mid", "BR = Right Back", "BL = Left Back", "ML = Left Mid", "MR = Right Mid". The title reads "1-3-2: Strike".
- AC-W-5 (R-BOARD-5). Touch via CDP `Input.dispatchTouchEvent` at 1180×820, 820×1180 and 390; pen via CDP `Input.dispatchMouseEvent` with `pointerType: "pen"` at 1180×820; mouse at 1440. For each: test listeners record `pointerdown` with the expected `pointerType`, `gotpointercapture` on the court for that `pointerId`, continued movement after the pointer leaves the original piece by ≥ 150 px, `lostpointercapture` after release, and final piece coordinates equal to the expected court point ± 3. Selection happens on `pointerdown`: after a CDP `touchStart` on a piece and the next animation frame, with the finger still held (no `touchEnd` sent), the piece is already selected and the control bar shows; with a capture-phase listener cancelling every `click`, a touch tap still selects the piece. During the drag `scrollY`, `visualViewport.scale` and `visualViewport.offsetTop` do not change (at 390 the page is first scrolled so the board is mid-screen). The court computes `touch-action: none` and `user-select: none`, and the whiteboard stylesheet declares `-webkit-touch-callout: none` on it (CSSOM check). A piece dragged past the pool edge ends with 0 ≤ x ≤ 1000 and 0 ≤ y ≤ 600; a team player dropped on a bench box leaves the water and its member appears on the bench.
- AC-W-6 (R-BOARD-6). Selecting a team player shows the control bar with: a depth group of three options "Bottom (B)", "Midwater (M)", "Surface (S)"; "Rotate left" and "Rotate right" with the current direction named (eight names: right, down-right, down, down-left, left, up-left, up, up-right); a position select (F, MM, ML, MR, BL, BR, No position); a player select (every squad member plus "Unassigned"); Swap; Move to…; Send to bench; Remove. Each depth option changes the glyph colour to the AC-W-2 colour, the badge letter to B/M/S and the accessible name to "at the bottom"/"midwater"/"on the surface". Rotating changes the glyph rotation by 45° and the named direction. Changing the position changes the label and the accessible name; picking a code held by another piece exchanges the two codes so codes stay unique; "No position" removes the label. Opposition players carry labels O1–O6 and show depth, facing, Move to… and Remove only; selecting each opposition depth changes its badge to B/M/S and its accessible depth while the glyph stays #2E9E44 and keeps its O-number, and its rotate controls change its rotation by 45° and its named direction.
- AC-W-7 (R-BOARD-7). The squad dialog lists ten members "Player 1" to "Player 10", six "In the water" and four "On the bench"; add, rename, set and clear a cap number and delete each work and persist through reload; `src/whiteboard` contains no other default person names.
- AC-W-8 (R-BOARD-8). Exact roster transitions, asserted in unit tests on the whole state and in browser tests on the rendered pieces, bench and squad list. Default: F = Player 1, MM = 2, ML = 3, MR = 4, BL = 5, BR = 6; bench 7, 8, 9, 10; nobody off the board. (a) Assign bench Player 7 to F through the player select: F = 7, Player 1 joins the end of the bench, 7 leaves it. (b) Assign Player 2 (on MM) to F: F = 2, MM = 1. (c) Assign "Unassigned" to F: F has no member, Player 1 to the bench. (d) Swap F and MR: F = 4, MR = 1. (e) Select F, Swap, tap bench Player 8: F = 8, Player 1 takes Player 8's bench place. (f) Select bench Player 8, Swap, tap F: same result as (e). (g) Drag bench Player 9 onto MM: MM = 9, Player 2 takes 9's bench place. (h) Send F to bench: the F piece is gone, Player 1 is visible in a bench box and listed "On the bench". (i) Remove MR: the piece is gone, Player 4 is in neither water nor bench and is listed "Off the board"; "Return to bench" puts Player 4 on the bench. (j) Select bench Player 10, "Put in pool", tap a spot: a new piece there with no position, member Player 10, depth bottom. (k) "Remove from board" on a bench member makes it off board. (l) Deleting a member who is in the water leaves the piece unassigned. In (a)–(g) every piece keeps its position code, coordinates, depth and facing. Reset after moving pieces and the puck, changing depths, facing and position codes, adding opposition, arrows and strokes, and editing the roster (Player 1 renamed, Player 10 deleted, a member added): the whole board equals the AC-W-4 Strike oracle (anchors, depths, facing 0, codes, three default arrows, no strokes, no opposition, puck at the centre) with the edited names kept, the first six squad members in list order on F, MM, ML, MR, BL, BR, the rest on the bench and nobody off the board; the unit test compares the complete state object and the browser test the complete rendered model. Reset with four members: F, MM, ML, MR filled, BL and BR unassigned, empty bench. Blank court from a board with a moved puck, two opposition players, extra arrows, a stroke and an off-board member: no water pieces, no opposition, no arrows or strokes, puck at (500, 300), every member on the bench in squad order, names kept.
- AC-W-9 (R-BOARD-9). "Add opposition" adds green pieces O1… up to six and is then disabled; a piece can be dragged and removed.
- AC-W-10 (R-BOARD-10). The puck moves by drag, by arrow keys and by Move to… then tap.
- AC-W-11 (R-BOARD-11). In arrow mode a drag draws an arrow in the chosen style; tap-start then tap-end draws one; each drawn style renders with the AC-W-4 stroke pattern of its legend row; tapping an arrow selects it and "Delete arrow" removes it. The pen draws a stroke; the eraser removes a stroke and an arrow by tap and by drag. History inventory: every mutation in `state.ts` is a board action recorded in history — move (team, opposition, puck), bench member into pool, depth, facing, position, assign, swap, substitution, send to bench, remove, return to bench, remove from bench, add/rename/cap/delete member, add/remove opposition, add/remove arrow, add stroke, erase, clear drawings, Reset, Blank and loading a saved board. Outside history: selection, tool mode, presentation and the list of named saves (device storage). A unit test applies each action and asserts deep equality of the whole board before, after, after Undo and after Redo, and that a new action after Undo clears Redo. Browser tests undo and redo a drag, depth, swap, send to bench, add opposition, arrow, stroke, Clear drawings, a rename and Reset. Clear drawings removes all arrows and strokes and can be undone.
- AC-W-12 (R-BOARD-12). Unit: a board with edited names and caps, water/bench/off-board members, non-zero facing, all three depths, a moved puck, opposition, all arrow styles and a stroke survives serialize → parse with deep equality, both as the current board and as a named save. Parsing rejects invalid JSON, a wrong version, missing fields, out-of-range or non-numeric coordinates, duplicate ids, a member placed twice, an unknown member, an unknown arrow style, more than six opposition and oversized arrays; a named-save list with one corrupt record keeps the valid ones. Browser: after edits of every kind, reload reproduces the same rendered model (pieces with position, member, depth, facing and coordinates; bench order; squad with status; opposition; arrows; strokes; puck). Save as a name, change, load: the saved model returns; delete removes it. Corrupt current data and a corrupt named record each load 1-3-2 Strike (or the valid saves) with a visible notice. With the `localStorage` getter throwing, and separately with `getItem`, `setItem` and `removeItem` throwing, the page loads, editing continues, saving shows "Could not save on this device", and no page error occurs. Privacy: a production-build test (`tests/offline-whiteboard.e2e.ts`, run by `npm run test:offline`) loads the route, warms every static asset the journey uses (opens the squad and boards dialogs, switches each tool, exports once) and waits for network idle; it then records every request (all `request` events of the page and the service worker) while it edits (moves F, renames a member to a unique token), saves, loads and exports, and requires zero requests. A self-check in the same test issues a same-origin static request carrying only the edited coordinate (`sw.js?t=<x>`) through the same recorder and asserts the recorder flags it, proving such a request would fail the check. `data:` and `blob:` URLs never leave the device. A unit test reads `src/whiteboard` and fails if `localStorage` is referenced outside `src/whiteboard/storage.ts` or if any reference there lies outside a `try` block; the guardian reviews that file.
- AC-W-13 (R-BOARD-13). "Export image" downloads a file ending `.png` whose first eight bytes are the PNG signature. The test decodes it in the browser and checks: width ≥ 1200; the pixel at the puck's scaled position is red; after F is moved to a known point before export, dark (#111719) pixels lie at that point and not at F's old point; grey court pixels lie on all four sides of the outer rectangle and on both goal bars; dark pixels lie along each of the three default arrows on the court; within the legend area there are green, purple, violet and black glyph pixels on the four player rows, dark pixels in each of the three arrow-symbol boxes, and non-background pixels on each of the seven label rows and the six position-key rows; the outermost 8-pixel border is background only (nothing cropped). Removing the outline or any arrow symbol from the export makes the test fail. The exported default board is saved as `docs/screenshots/progress/104-coach-whiteboard/export-sample.png`; the guardian checks it against a written checklist: court outline, goals, arcs, centre and goal lines, bench boxes, six labelled players, puck, three arrows, seven symbol/label pairs and the full position key.
- AC-W-14 (R-BOARD-14). Hit regions: every actionable element — toolbar, control-bar and dialog controls, team pieces, opposition pieces, puck, bench members and drawn arrows — has a pointer hit region of at least 44 × 44 CSS px at 1180×820, 820×1180, 1440 and 390 (SVG items through their hit shape); tapping a piece's centre selects that piece; where hit regions overlap the nearest piece centre wins, and every water player can also be selected from the squad dialog. Keyboard-only journey (no pointer): Tab reaches a team piece, the puck, an opposition piece, a bench member and an arrow; each shows a visible gold focus ring; arrow keys move pieces (10 units, Shift 50); Enter selects; the control bar works from the keyboard; Swap then Enter on a second piece swaps; "Put in pool" places a bench member at a free spot and focuses it; Delete on a focused arrow removes it. Tap-without-drag journey: Move to… then tap for a team piece, an opposition piece and the puck; Put in pool then tap; Swap then tap for a substitution; two-tap arrow; tap to erase. The freehand pen is the D-5 exception. Accessible names: team "F, Player 1, at the bottom, facing right" (with "unassigned" or "no position" when empty); opposition "Opposition player 1, midwater, facing left"; "Puck"; bench "Player 7, on the bench"; arrows "Playing direction arrow 1". Axe: no serious or critical violations on the default board, with a team player selected, in the squad and boards dialogs and in presentation mode, in all four projects.
- AC-W-15 (R-BOARD-15). The build check asserts the whiteboard JS and CSS are in the precache; an offline production test opens `#/atlas/whiteboard` after going offline, sees the six labels and moves a piece; the browser test records zero requests to any origin other than the local server on the whiteboard route.
- AC-W-16 (R-BOARD-16). The page text contains no "coming soon", "placeholder", "TODO" or "lorem" and contains "not to scale"; it describes the default board as drawn after "the owner-supplied example" and attributes it to no publisher (no "©", "courtesy of", "source:" or publisher name in the page or the exported image's text); neither the page nor the export states physical court dimensions (no number followed by m, metres, meters, ft or feet), so no rules citation is needed; the whiteboard CSS uses the site `--tw-*` tokens for its interface colours. The guardian reviews the final copy.
- AC-W-17 (R-BOARD-17). Execution parity: the baseline tree (`git archive 2fba9f3` on the RAM disk, existing node_modules linked) and head both run `npm run test:ui` and `npm run test:offline` with the JSON reporter; `docs/evidence/whiteboard/compare-runs.mjs` compares outcomes by project, file and full title and fails if any baseline case that passed is missing, skipped or failing at head (baseline skips may stay skipped). The collected lists (`--list`) are also kept. The diff of existing test files adds no `skip`, `only`, `fixme`, filters or early returns and removes or loosens no assertion; `package.json` scripts are unchanged; `playwright.config.ts` changes only by adding the two iPad touch projects, each with `testMatch` limited to `whiteboard.spec.ts`; `playwright.offline.config.ts` and the CI workflow are unchanged. Required unit cases run under `npm test`, browser cases under `npm run test:ui`, the offline case under `npm run test:offline`. All six commands pass; counts are recorded in STATUS against the baseline counts.
- AC-W-18 (R-BOARD-18). Before work: protected refs recorded (main a6fc7ab, feat/embedded-wiki 2fba9f3). At each gate the matching guardian report (gates 1–2: 92 series; gates 3–6; gates 7–8) must state PASS for that scope and the audited commit before the dependent action (building, marking VERIFIED and the milestone commit, the final commit); a FAIL or BLOCKED report never satisfies a gate, and no rubric score overrides one. At completion: main and feat/embedded-wiki still at those commits; `git branch --show-current` is `feat/coach-whiteboard` and `git rev-parse feat/coach-whiteboard` equals HEAD; STATUS lists the six part commits and `git merge-base --is-ancestor <commit> feat/coach-whiteboard` holds for each, as does `git merge-base --is-ancestor 2fba9f3 feat/coach-whiteboard`; no `origin/feat/coach-whiteboard` ref exists and the builder's command log records no push. Each of the six parts has a commit, three screenshots (1180×820, 820×1180, 390) in docs/screenshots/progress/104-coach-whiteboard and a `t3_thread_send` progress message whose text contains those three paths. Immediately after each part commit the builder appends to `docs/evidence/whiteboard/part-log.md` the output of `git branch --show-current` and `git rev-parse HEAD` captured in the same command as the commit, the screenshot paths, the full message text and its receipt; a part whose recorded branch is not `feat/coach-whiteboard` or whose HEAD differs from its commit fails even if the commit is later an ancestor. The part log also lists every agent the builder started: only `delegate_task` guardian reviews, each naming its report file; reports 92–100 with provider codex, model gpt-6.2-astra, reasoningEffort high, serviceTier default (standard speed), role review, mode async; from report 101 (owner decision D-6) with provider claudeAgent, model claude-opus-5-5, effort high, fastMode false, role review, mode async, as a fresh agent whose task tells it to read ~/.codex/agents/plan_guardian.toml and /Users/amiretminanrad/AGENTS.md and act as the plan guardian, and whose report header names the model; any other agent, and any Codex or GPT agent after D-6, fails the check. Delegation and messages are checked against the run's actual activity, not only the builder's log: the guardian reads the implementation thread named in AC-W-19 (for example with `t3_thread_read`) and lists every agent-start call it made; any delegate missing from the part log, any extra delegate, any non-review role, any setting other than codex / gpt-6.2-astra / reasoningEffort high / serviceTier default / mode async for reports 92–100 or claudeAgent / claude-opus-5-5 / effort high / fastMode false / mode async from report 101 (D-6), or any review whose task does not invoke `plan_guardian` (reports 92–100) or instruct the agent to act as plan_guardian under plan_guardian.toml and AGENTS.md (from report 101) on the stated scope and report file fails. For every report used at a gate, the guardian also reads the review runner's own thread and matches its actual `plan_guardian` subagent invocation and returned result (reports 92–100), or its reading of plan_guardian.toml and AGENTS.md and its own verdict (from report 101), to the report's scope, audited commit and verdict; a report whose runner shows no such invocation, or whose returned result differs from the report, fails even when the request and file look correct. The same implementation activity must show exactly one `orchestrator_capabilities` call before the first `delegate_task`. Waiting is judged against each delegate's returned `next` instruction ("do not wait on it or poll it"): any `task_status` call on a running review, or any sleep, loop, watcher or monitor used to await a review, fails; waits for unrelated local work, such as the recorded `sleep 4` for the Vite dev server's start-up during review 92, pass. Each part receipt is resolved to the message delivered in owner thread d30450c9-5255-403c-92a8-5b6bed7c84a5 (`t3_thread_read`), whose text must contain that part's three screenshot paths.

Review isolation (D-6 replaces the Codex read-only sandbox): before each guardian delegation from report 101 the builder records `git rev-parse HEAD`, `git rev-parse feat/coach-whiteboard main feat/embedded-wiki` and `git status --porcelain` in the part log, and records them again when the review completes, before making any change of its own. The only permitted difference is the review's new untracked report file; any other new, modified or deleted path, any new commit, or any moved ref fails. The reviewer's thread is also checked for write, commit or git-changing commands other than writing its report.

Workspace preservation: `docs/evidence/whiteboard/workspace-start.md` records, before any implementation, the hash and mtime of `node_modules/.package-lock.json`, the hash of `package-lock.json`, the node_modules entry count and every untracked or ignored path. At gates 3–6 and 7–8 these values must be unchanged (the existing dependencies were reused; no `npm install` or `npm ci` ran in the checkout, which the run's command history confirms); `git diff --name-status 2fba9f3 HEAD` shows no deletion of a file that existed at 2fba9f3; every untracked or ignored path in the snapshot still exists (`tsconfig.tsbuildinfo` may be rewritten by `tsc -b`); and every delete or cleanup command in the run's history targets only the RAM disk, the scratchpad, or build and test outputs this task created (`dist/`, `test-results/`).

Evidence due at each gate:
- Gates 3–6 (after implementation, before marking VERIFIED and the milestone commit): part-log entries for parts 1–5 with branch/HEAD pairs, screenshots, delivered messages and receipts; the part-6 screenshots and the part-6 progress message; results and counts of the six commands on the candidate; the outcome-parity comparison; the workspace-preservation check.
- Gates 7–8 (before the final completion commit): everything above for the final candidate, including the part-6 commit, its recorded branch/HEAD pair, its ancestry in `feat/coach-whiteboard` and its resolved owner-thread receipt, plus a draft of the final handoff that already contains every field except the final commit hash and the gate 7–8 verdict.
- After the final completion commit (outside every gate's prerequisites): the builder sends the final handoff. The delivery check, carried out afterwards by the supervising session, the independent rater or a delivery-scoped guardian review, passes only if the message names the branch `feat/coach-whiteboard` and its actual final HEAD (`git rev-parse feat/coach-whiteboard`), and the gate 7–8 verdict and report number; a message with the right hash but an absent or wrong branch name fails; lists each of the six commands with pass/fail and counts; lists every guardian report number with its verdict; states what was not done, including S1 and S2; explains how to open the page locally; and states any failure with its output. A stale HEAD or an omitted final verdict fails. Temporary files, npm cache and Playwright output are on the RAM disk /Volumes/CoachRAM, ejected at the end.
- AC-W-19 (R-BOARD-19). STATUS records the implementation run: its run identifier (the T3 thread id `orchestrator_capabilities` returns as `parentThreadId` for this run, under the owner thread d30450c9-5255-403c-92a8-5b6bed7c84a5 that assigned the implementation sub-agent task), the resolved model claude-opus-5-5 and effort high, the implementation role, and the list of W commits it produced, each carrying the `Co-Authored-By: Claude Opus 5.5` trailer. The guardian compares STATUS with that thread's metadata (for example with `t3_thread_read`) and the commit trailers. The guardian runs separately as a review task: Codex gpt-6.2-astra for reports 92–100, and a fresh Claude Opus 5.5 agent from report 101 (D-6).

Plan revision 7 (2026-11-28) adds supervisor feedback on the part-1 captures (relayed from the owner thread, recorded verbatim in STATUS): the court is too small at tablet sizes, names are unreadably small, labels collide, and hit areas need a measured test. R-BOARD-20 and AC-W-20 to AC-W-23 are mandatory.

- AC-W-20 (R-BOARD-20, court size and hint). On the whiteboard route at widths ≥ 700 px the site chrome is compact: the header is at most 60 px high, the wiki search bar is hidden on this route only (it stays on every other atlas route), and the breadcrumb shares one row with the "Browse wiki" toggle; the top of the "Coach whiteboard" heading is at most 110 px below the viewport top at 1180×820, 1024×768, 820×1180, 768×1024 and 1440×1000. Hint: the first-use hint ("Tap a player to edit it, or drag it to move.") is text inside the selection toolbar (role toolbar, "Selection controls"), never a row of its own; it is dismissed by the first selection or the first tool change and never returns. While a piece is selected the toolbar shows only that piece's controls (no hint and no "Nothing selected."); whenever nothing is selected after the hint has been dismissed, the toolbar shows the status "Nothing selected." The browser test checks three transitions on a fresh board: selecting F (hint gone, F's controls visible, no "Nothing selected."), then deselecting (hint still gone, "Nothing selected." shown), and, on another fresh board, choosing the Arrow tool (hint gone) The toolbar reserves the height the team controls need at the current width, so selecting a piece never resizes the court: the pool rectangle is unchanged within 1 px before and after selecting F at the five sizes. The scale note and owner-supplied-example statement are drawn in the court's title row. Legend: a "Legend" toggle (aria-pressed, shown by default) hides the on-screen legend so the court can use its width; the PNG export always includes the legend. Normal-mode pool width as a fraction of the viewport width, legend shown / hidden: 1180×820, 1024×768 and 1440×1000 at least 0.53 / 0.60; 820×1180 at least 0.90 / 0.90 (the reported 640 px court, 0.78, fails); 768×1024 at least 0.82 / 0.90. Presentation fill, for both legend states at the five sizes: the stage reaches the viewport's right and bottom edges within 24 px, starts within 16 px of the visible tool rail (or the viewport's left edge) and of the selection toolbar, the drawing fills at least 97 % of the stage on one axis (so only aspect-ratio margins remain), the document does not scroll, and the pool width is at least 0.55 (legend shown) / 0.70 (hidden) of the viewport width in landscape and 0.90 in portrait. The scale-to-fill check of AC-W-3 still applies.
- AC-W-21 (R-BOARD-20, text size). Rendered font size (font-size × on-screen scale) of every player name beside a swimmer and every bench name is at least 12 CSS px at the five sizes above in normal mode, and at least 14 CSS px and larger than in normal mode in presentation mode at the same size and legend state; every position label renders at least 1.3 × the name size. At 390 px wide, position labels render at least 10 px, and names either render at least 12 px or are omitted from the court (they remain in the accessible names and the squad dialog).
- AC-W-22 (R-BOARD-20, hit areas). The hit shape of every team piece, opposition piece, the puck, every bench member and every drawn arrow measures at least 44 × 44 CSS px (for an arrow, at least 44 px across the line) at 1180×820, 1024×768, 820×1180, 768×1024, 1440×1000, 390×664 and 390×844, in normal and presentation mode; tapping each piece's centre selects that piece (nearest centre wins where regions overlap).
- AC-W-23 (R-BOARD-20, label placement and attachment). Each caption (position label and name, or an opposition number) is rendered inside its own piece's group, so it moves with the piece. In the default layout at each of the sizes in AC-W-22, normal and presentation, legend shown and hidden: no caption text box (measured from the rendered text) intersects another piece's glyph parts, badge or caption, or the puck; each caption box lies within 45 units of its own swimmer segment, and in the default layout each position label also meets AC-W-4's 45-unit anchor bound. Crowded case, reproducible: F is dragged from its anchor to (382, 262), between ML and MM, then ML is rotated right twice (90°). After the drag and again after the rotation: the same no-overlap and 45-unit checks hold for every caption; F's caption box centre has moved at least 50 units from its pre-drag position (F moved about 83 units), so a caption left at its old place fails; ML's caption lies within 45 units of ML's rotated swimmer and clear of its badge.

Plan revision 10 adds the supervisor's feedback on the part-2 captures (verbatim in STATUS) under R-BOARD-20:

- AC-W-24 (R-BOARD-20, phone). Below 700 px wide the route chrome is compact as on tablets (header at most 60 px, wiki search bar hidden on this route, breadcrumb on the "Browse wiki" row). The tools form a single row of icon-only buttons: Move, Arrow, Pen, Eraser, Undo, Redo, Add opposition and "More"; "More" (aria-expanded) opens a menu with Clear drawings, Squad, Boards, Legend, Export image and Present. Every one of these is at least 44×44 CSS px and has the accessible name of its tablet label. Selection controls appear as a bottom sheet fixed to the bottom of the viewport, at most 45 % of the viewport height, scrolling internally if needed. Court visibility: on a fresh load at 390×844, `scrollY` is 0; the test taps F's centre with touch without scrolling; afterwards `scrollY` is still 0, F is selected, and the pool rectangle and both bench boxes lie wholly inside the viewport and above the sheet's top edge; the same holds after tapping O1 on a board with one opposition player. At 390×664 the selected piece lies inside the viewport and above the sheet. Sheet controls, each operated at 390×844 inside the sheet with the result stated in the criterion named: team player – Bottom (B), Midwater (M), Surface (S), Rotate left, Rotate right, Position, Player, Swap, Move to…, Send to bench, Remove and Done (AC-W-6, AC-W-8, AC-W-14); opposition player – the three depths, Rotate left, Rotate right, Move to… and Remove (AC-W-6, AC-W-9); bench member – Put in pool, Swap and Remove from board (AC-W-8 (j), (f), (k)); puck – Move to… (AC-W-10); arrow – Delete arrow (AC-W-11); arrow tool – the three style buttons (AC-W-11).
- AC-W-25 (R-BOARD-20, readable names). Every player name, bench name and position label on the court is drawn on a light backing (a rectangle filled #FFFFFF at opacity ≥ 0.8) whose box contains the rendered text box, and each caption is painted after the court markings, arrows and pen strokes. In the default layout at the sizes of AC-W-22, normal and presentation, legend shown and hidden, every name or label text box and every backing box keeps a gap of more than 2 units from every swimmer's glyph-part boxes and badge box, its own included; touching (a gap of 2 units or less) fails, as does any overlap of a backing with a glyph or badge.

Rubric for this amendment (may only be made stricter): Function 40, iPad fit and touch 20, Regressions 15, Accessibility 15, Docs/traceability 10. Caps: a failing command ≤ 69; any mandatory R-BOARD item missing or simulated ≤ 79; guardian FAIL or BLOCKED ≤ 89. A score never overrides a failed or blocked gate.
