# Plan Guardian Audit

## Audit scope

- Audit type: M1 completion, marking and commit authorization (Gates 3, 4 and 5), followed by M2 readiness (Gate 2).
- Milestone: M1 and the M1 dependency for M2.
- Specification revision: 1.
- Plan revision: 2.
- Git revision: `c9e43bf` on `feat/embedded-wiki`, including the recovered Octopush Central directory.

## Verdict

| Gate | Verdict | Decision |
|---|---|---|
| Gate 3, M1 completion | FAIL | Two mandatory acceptance criteria fail independent checks. |
| Gate 4, mark M1 complete | FAIL | The open findings prevent marking the milestone complete. |
| Gate 5, M1 completion commit | FAIL | A completion commit is not authorized. |
| Gate 2, pre-M2 | FAIL | The M1 dependency has not passed. |

## Coverage summary

- Mandatory requirements: 32 project-wide. This audit covers nine M1 acceptance criteria.
- Fully traced: 32 at planning level.
- Partially traced: M1 implementation evidence for AC-M1-2, AC-M1-7 and AC-M1-8 needs correction. AC-M1-7 is affected by the same date-validation defect as AC-M1-2’s broader coverage-test obligation.
- Missing: No inventory rows or canonical entry files.
- Verified complete: None newly authorized for `VERIFIED` under this failed milestone gate.
- Failed: M1 completion and M2 readiness.
- Blocked: No external blocker.

## Blocking findings

### M1-F01: The validator accepts prohibited inline quotations, duplicated sentences and future reading dates

- Severity: High.
- Requirement: R-COV-2, R-COV-4, R-RIGHTS-1, R-TECH-3.
- Expected: The coverage test rejects an excessive quotation, the same 12-word-or-longer sentence in two entries, and a check date that cannot describe a reading during this build.
- Observed: In three separate temporary copies of the corpus I introduced each violation independently. Every copy passed all ten embedded-coverage tests. A 31-word quotation inside curly quotation marks in a paragraph escaped `e.quotes`. A quoted fourteen-word sentence duplicated in two entries escaped the sentence splitter when each closing quotation mark was followed by a different sentence. A `read` entry with `checkedOn` set to `2999-01-01` also passed.
- Evidence: `validate` in `tests/embedded-coverage.test.ts` checks only `e.quotes` for quote limits, splits sentences only at punctuation immediately followed by whitespace/end, and checks calendar validity without checking the date against reading evidence. The original five negative fixtures pass, but exercise narrower representations.
- Required correction: Enforce the chosen quotation representation across body fields, recognize sentence-ending punctuation followed by closing quotation marks, and validate reading dates against the dated build evidence. Add independent negative cases for these precise failures. Preserve legitimate apostrophes and multilingual text.
- Required verification: All three temporary mutations must individually fail with relevant errors. The unmodified corpus and the existing negative fixtures must continue to pass.

### M1-F02: Evidence for a separately consulted document omits its URL

- Severity: High for provenance.
- Requirement: R-COV-5 and AC-M1-8.
- Expected: When an entry relies on a distinct secondary document for substantive claims, its access note or linked reading evidence identifies the consulted document and its URL, independently of the inaccessible inventoried item.
- Observed: `cmas-ref-code-2025` correctly distinguishes the tournament file from a seventeen-page committee code, and attributes specific sanctions and logging requirements to §§2.2 and 3.2.3 of that code. Its access note and retrieval observation record only the rejected CMAS download URL. The related committee homepage offers *two* different referee conduct documents. The acquired text is present in the temporary research workspace, but the committed observation fails to identify its direct URL. This is a provenance gap; the separately acquired document does exist.
- Evidence: `content/entries/cmas-ref-code-2025.json`; its `canonicalKey` observation in `docs/evidence/wiki-retrieval.json`; `/tmp/atlas-round1-sources/refs-conduct.txt`; the committee’s separate long-version and tournament-signature links on [UWH Referees](https://uwhreferees.org/).
- Required correction: Record the consulted long-version URL, its identity and inspected pages in the committed note or reading evidence. Check other entries relying on a distinct secondary document for the same omission, and preserve the distinction between same-URL cached retrievals and genuinely different documents.
- Required verification: Starting from the committed entry and evidence, independently locate the consulted document and reproduce the cited clauses.

## Non-blocking findings

`wuha-l1-course` contains twenty videos with closely templated summaries. One reads “Wellington includes this lesson on the referee's in its Level 1 course.” The publisher title can be preserved, but the summary should be grammatical and state what the available metadata actually establishes. It is appropriate to disclose when playback or a transcript was unavailable.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-M1-1 | PASS | 241 canonical files represent all 301 inventory records | Membership and exact-union tests pass |
| AC-M1-2 | FAIL | Length, structured quote and catalog-overlap logic exists | Isolated inline quotation and quoted-sentence duplicates pass erroneously |
| AC-M1-3 | PASS | D-2 taxonomy represented in corpus | Set equality between assigned categories and taxonomy passes |
| AC-M1-4 | PASS | Four explicit Chicago catalog video IDs resolve to local players; additional discovered videos appear in ledger | Catalog video and ledger reconciliation pass |
| AC-M1-5 | PASS | All 40 current non-read entries contain the named gap section; the gap register reconciles | Independently inspected the full non-read list and its amendment; automated gap test passes |
| AC-M1-6 | PASS | 94 player records use permitted origins and ID path shapes | Provider, origin, pathname and fallback-ID checks pass |
| AC-M1-7 | FAIL | Canonical sets, schema, raw-record inputs and related targets are implemented | Corrupt memberships and invalid calendar dates fail; an impossible reading date still passes |
| AC-M1-8 | FAIL | HTTP observations cover all 241 keys, and a separate media ledger records individual IDs | Confirmed source-specific text and the complete gap register; secondary-document URL missing in the recorded evidence |
| AC-M1-9 | PASS | `scripts/check_generated.py` verifies the three required outputs in isolation | The clean run and three independent output corruption checks pass |

## Unmapped requirements

None. **Requirement eligibility** at this revision is as follows.

- R-COV-1, R-COV-3 and R-TECH-2 passed their M1 checks. Retain `IMPLEMENTED` until a passing completion verdict.
- R-COV-2, R-COV-4, R-COV-5, R-RIGHTS-1 and R-TECH-3 have open findings. The working corpus includes no newly committed media binaries in the inspected formats; the R-RIGHTS-1 finding concerns the validator.
- R-COV-6, R-RIGHTS-4 and R-NAV-1 have passing M1 components. Their later UI or documentation obligations remain.
- R-PROC-1 through R-PROC-3 and requirements assigned wholly to later milestones remain open. M4’s independent editorial sample and score are still required.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `npm run typecheck` | PASS | Exit 0 |
| `npm run lint` | PASS | Exit 0 |
| `npm test` | PASS | 27 passed, 0 failed, 0 skipped; rerun at `c9e43bf` |
| Independent bad-entry checks in disposable copies | FAIL | Each mutation returned 0 with 10 passed and 0 failed; checkout unchanged |
| Inventory, retrieval ledger and all gap records | PASS for membership | 301 records, 241 keys and retrieval observations; 201 read, 22 partial, 9 restricted, 9 unavailable |
| Source spot-check | PASS for inspected text, FAIL for secondary attribution trail | Atlantis lesson philosophy and flick mechanics were retrievable in publisher HTML; committee long-version code is independently identifiable but its direct citation is missing |
| `npm run build`, `npm run test:ui`, `npm run test:offline` | NOT RUN by auditor | Outside the M1 validation command set. Follow the owner’s post-FAIL validation protocol before re-audit. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
