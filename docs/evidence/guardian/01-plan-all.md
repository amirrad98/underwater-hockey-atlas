# Plan Guardian Audit

## Audit scope

- Audit type: Gate 1, plan completeness before implementation
- Milestone: M1–M4
- Specification revision: 1, 2026-11-25
- Plan revision: 1, 2026-11-25
- Git revision: `5b23752820246f1b1b782e3c7a5cdd2efcefa622`, branch `feat/embedded-wiki`

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: 32
- Fully traced at planning level: 10
- Partially traced: 22
- Missing requirement IDs: 0
- Verified complete: 0
- Failed: Gate 1
- Blocked: 0

## Blocking findings

### G1-01: Coverage test could pass an incorrect inventory mapping or deficient entry

- Severity: High
- Requirement: R-COV-1, R-COV-2, R-TECH-3
- Expected: A one-to-one correspondence between canonical keys and files, exact inventory membership, and enforcement of the complete schema.
- Observed: Two entries could claim the same row while every row is mapped and every entry has an ID. Swapping two keys’ rows could also pass AC-M1-1. Neither AC linked to R-COV-2 requires testing summary length, section/fact counts, access dates, attribution, or reference validity.
- Evidence: AC-M1-1, AC-M1-3, R-COV-2 trace row. The existing `tests/inventory.test.ts` only validates the input inventory.
- Required correction: Add explicit equality checks between independently grouped inventory records and entry membership, unique file-matching slugs, full runtime schema with meaningful nonempty fields, valid dates and reference targets. Specify the spec’s body-word exclusions and raw-record text inputs in the test plan.
- Required verification: `npm test` must reject duplicate, foreign, missing or misgrouped IDs and malformed entries, alongside the five prescribed fixtures.

### G1-02: Source-reading and embed evidence lack a complete verification path

- Severity: High
- Requirement: R-COV-5, R-COV-6
- Expected: Source-specific evidence, a retry and catalogued alternate attempts on failure, PDFs read where reachable, and every identified official video represented accurately.
- Observed: AC-M1-4 only checks catalogued media items. It does not cover videos discovered in real source pages or whether a video's description was based on playback, transcript or metadata. Independent source sampling is assigned to M1, but the plan schedules the rater after the delivered round and gives no earlier independent check.
- Evidence: PLANS content model, AC-M1-4/6, AC-M2-6, D2 rubric. In `uwh_coaching_equipment.json`, Chicago supplies four video IDs, while another media record links to a channel streams index.
- Required correction: Specify where attempts, alternate/current URLs, inspected PDF pages, discovered video IDs and summary bases are recorded. Distinguish channel indexes from individual videos. Place the final rater sample at a feasible gate and define the evidence the M1 guardian checks before its own verdict.
- Required verification: Independently reconcile real-source evidence with entries and embed IDs. Require the rater’s ≥25 cross-catalog sample plus every non-read entry and preserve its results.

### G1-03: Supplementary data, club citations, and safety can be partially rendered and still pass

- Severity: High
- Requirement: R-COV-7, R-COV-8, R-RIGHTS-2, R-RIGHTS-3
- Expected: Complete supplementary collections, local citations on the TimberWhales profile as well as articles/lessons, prominent gap disclosure, and safety cautions across applicable entries.
- Observed: One example per collection passes AC-M2-7 even if all other records are discarded. AC-M3-7 omits the club profile. A status label and link satisfy AC-M2-1 without a prominent gap or complete attribution. The safety trace row checks only a notice on “safety entries.”
- Evidence: AC-M2-1/7, AC-M3-7, RIGHTS trace rows.
- Required correction: Add catalog-to-rendered-data membership checks alongside the UI examples. Cover the profile and its cited inventory sources. Specify reader-visible attribution/gaps and a content-based test for safety, freediving and medical entries with all four cautions retained.
- Required verification: `npm test` and `npm run test:ui` detect omission of a non-sample record, missing profile citation, missing gap and missing applicable caution.

### G1-04: Navigation and switch checks omit specified behaviors

- Severity: High
- Requirement: R-NAV-1–4, R-SWITCH-2, R-REG-2
- Expected: All required content types belong to categories and search; all five filters work on library and category views; related pages cross categories or reach an article; deduplicated totals, evidence details and D-3 routes are correct.
- Observed: Category membership of non-entries and category introductions are untested. A single entry search and an unspecified subset of filters can satisfy AC-M2-3. Raw record presence alone does not establish correct totals or all Evidence fields. The plan does not test denied storage, explicit URL precedence, or reserved slug collisions.
- Evidence: AC-M1-3, AC-M2-2/3/4 and DECISIONS D-1 through D-3.
- Required correction: Add checks by content type, by filter and by route. Specify sidebar/drawer, breadcrumbs, article and entry TOCs, related link resolution, deduplicated totals, the complete Evidence payload, URL/storage conflict behavior and D-3 collision checks.
- Required verification: Data integrity tests plus browser tests covering each behavior, including denied storage, bookmarked state and back/reload.

### G1-05: Responsive, accessibility, and offline criteria are narrower than the specification

- Severity: High
- Requirement: R-UX-1–4
- Expected: Readable measure, responsive behavior on every wiki route, the specified accessibility behaviors, and offline access to unvisited core entries with embed fallbacks.
- Observed: AC-M3-3 tests a subset of wiki routes. Axe serious/critical findings alone do not establish visible keyboard focus, one h1, skip-link behavior or toggle semantics. One reloaded entry cannot prove other lazy entry chunks are cached. No criterion exercises the offline video fallback. The UX-1 row omits explicit readable-measure verification.
- Evidence: AC-M3-2/3/4, R-UX-1 trace row.
- Required correction: Define data-driven route coverage at both widths, phone drawer interaction, a measure check on desktop, and keyboard/semantic assertions alongside axe. Specify completeness of the production precache and an offline navigation to a previously unvisited entry containing a video.
- Required verification: Compare entry assets with the built cache manifest; run UI and production offline tests.

### G1-06: Staleness check covers only one of three generated outputs

- Severity: High
- Requirement: R-TECH-2
- Expected: A reproducible verification command detects changed output for `research-data.ts`, `suppliers.ts`, and the inventory.
- Observed: The trace row names an “importer staleness check,” but its sole test is `tests/inventory.test.ts`, which does not run any generator. Both TypeScript importers currently write files without a check mode.
- Evidence: `scripts/import_research.py`, `scripts/import_suppliers.py`, `scripts/build_inventory.py`, `tests/inventory.test.ts`.
- Required correction: Identify the test or command to regenerate and compare all three outputs without dirtying the user’s checkout, or implement check modes.
- Required verification: Show that each stale output independently causes failure and clean outputs pass.

### G1-07: M4 final approval depends on evidence scheduled after the round

- Severity: High
- Requirement: R-PROC-2, R-PROC-3
- Expected: Every mandatory requirement is verifiable before declaring completion or making the final completion commit.
- Observed: M4 schedules “final full-project guardian audit … then final completion commit.” The trace matrix requires a rater score for R-PROC-3, while the rubric says the rater scores the delivered round independently. The sequence does not say how to obtain an independent score before the final completion commit or how to avoid requiring the final verdict as a prerequisite for scoring.
- Evidence: PLANS §M4 and §Rubric, STATUS scorecard section, R-PROC-3 trace row, owner’s final completion condition.
- Required correction: Define a candidate review handoff to the independent Opus rater, the evidence and score required to return to implementation, and the subsequent final guardian and commit gates. Keep independent score and final guardian verdict distinct. Record intended implementation and test locations for the revised criteria in TRACEABILITY, preserving `NOT STARTED` for product work.
- Required verification: A gate sequence that can execute without self-approval or circular dependencies; attached independent scorecard and guardian records at completion.

## Non-blocking findings

Backend, authentication, database migrations, OCR, uploads, and training-job recovery do not apply to this static site. Existing CI already invokes all six product validation commands.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Requirement inventory | PASS | SPEC §4 stable IDs | 32 corresponding trace rows |
| Complete entry coverage and schema | FAIL | Planned `content/entries`, `src/wiki/entries.ts` | AC-M1-1/3 insufficient |
| Source and media auditability | FAIL | Planned access records and embeds | AC-M1-4/6, AC-M2-6 incomplete |
| Supplementary content, citations and safety | FAIL | Planned M2/M3 integration | AC-M2-1/7 and AC-M3-7 incomplete |
| Taxonomy, navigation, switches and route safeguards | FAIL | D-1–D-3 and M2 deliverables | AC-M2-2/3/4 omit specified cases |
| Accessibility, layout and offline | FAIL | M2 shell and M3 integration | AC-M3-2/3/4 cover subsets |
| Generated-file integrity | FAIL | Three named outputs, three generators | Inventory ID test cannot detect all stale products |
| Milestone and independent rating sequence | FAIL | M4 and trace rows | Required independent score lacks a pre-completion handoff |

## Unmapped requirements

All mandatory IDs are present. The 22 incompletely mapped requirements are R-COV-1, R-COV-2, R-COV-5 through R-COV-8, R-RIGHTS-2–3, R-NAV-1–4, R-SWITCH-2, R-UX-1–4, R-REG-2, R-TECH-2–3 and R-PROC-2–3.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git status -sb`, `git rev-parse HEAD`, `git diff --stat main..HEAD` | PASS | Clean feature branch, planning commit, eight changed planning/inventory files |
| Specification versus matrix ID inventory | PASS | 32 mandatory rows and 32 specification IDs |
| Manual comparison of specification, decisions, criteria, importer scripts, test and CI definitions | FAIL | G1-01 through G1-07 |
| Product validation commands | NOT RUN | Planning audit only; no implementation approved |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
