# Plan Guardian Audit

## Audit scope

- Audit type: Final integration and gates 7–8, including traceability and the status-only plan update
- Milestone: Committed round-two candidate for rating
- Specification revision: Full embedded wiki specification and R-MEDIA-1 through R-MEDIA-6
- Plan revision: Round-two criteria M1-1 through M1-5 and G1 through G4
- Git revision: 020a068, feat/embedded-wiki

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: 38 distinct specification identifiers traced, including six media requirements, plus nine round-two criteria.
- Fully traced: All 38 specification identifiers and all nine additional criteria.
- Partially traced: 0.
- Missing: 0.
- Verified complete: All nine specific round-two corrections passed their scoped behavior checks.
- Failed: One current reader/documentation reconciliation finding.
- Blocked: Original-body coverage for two sources, with the separate rater-authorized round-two handoff.

## Blocking findings

### A72-1: Public access and extent statements contradict the recovered September 2025 French original

- Severity: Mandatory accuracy and integration correction.
- Requirement: R-RIGHTS-2, R-RIGHTS-4, R-MEDIA-1 and R-MEDIA-6.
- Expected: Distinguish the archive inspection of the September 2025 original from the earlier editorial reading of the 47-page October 2026 successor. Report each known extent consistently.
- Observed: README and PROVENANCE still tell readers the French original is unavailable in full. The source entry’s Evidence view and the extent and gap registers say its length is unknown. The archive inventory identifies the edition, 46 pages, exact snapshot and digest. The original URL returning 404 on 25 November remains a valid dated observation. What changed is the later public archive recovery.
- Evidence: README.md §Review evidence, docs/PROVENANCE.md, content/entries/ffessm-vol0.json fullTextUnavailableReason, docs/evidence/source-extents.json and research/embedded-gaps.json; media-inventory.json equivalent-body record 20251216181828 and recovered PDF with SHA-256 45f7e6d0c8f3cfc72b9fbffcf81d0c2b57ac93fe60b25bff63b4243f6aa15fd0. SourcePage.tsx renders the stale extent reason in Evidence.
- Required correction: Reconcile the current access and extent wording and its generated projections. Preserve the underlying November 25 reading history and precisely identify which edition supports the existing article. No wholesale article rewrite is required.
- Required verification: Test the archive edition and extent against the reader/documentation records alongside the 47-page successor. Regenerate any affected datasets, run all six commands from a clean candidate, and request a final recheck.

## Non-blocking findings

The BOA introductory course requires member sign-in and has no captured copy in either archive index. The former SA Underwater Sports Gear domain also returned no capture or equivalent. These are genuine outstanding owner decisions. A third decision concerns supplying the club's own video files or uploading them to a supported player. Its five distinct Instagram reels occupy 30 source watch-card placements, and there are eight additional club-site videos. Their current publisher links satisfy the specified fallback. These decisions are recorded in STATUS.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Specification inventory and earlier milestones | PASS for traceability and regression coverage | Rebuilt the 38-ID inventory against TRACEABILITY and checked the ordered round-two commits, approved plan, prior reviews and scoped failure rechecks. | Unit, both browser projects and offline suite on the committed export. |
| M1-1, changed source recovery | PASS | 30 researched rows, 27 archived originals, one NCBI equivalent, two genuine access gaps. | Independently matched all 28 body digests to the downloaded bytes. |
| R-MEDIA-1, original universal criterion | BLOCKED | 180 directly inspected and 59 inspected through redirect, archive or equivalent. Missing only boa-intro and excluded-5. | Reviewed the two indices and alternative dispositions. The brief permits rating handoff with only these two original-body decisions outstanding. |
| R-MEDIA-2, M1-2, G1 and G2 | PASS for discovered media | 354 distinct player programmes, 26 distinct unsupported-provider targets; canonical player identities, YouTube names, inline rule clauses and alternative explanations. | Matched 352 raw public-description hashes, checked all five specific rater samples, 137 title-only decisions and two unavailable records; inventory and exact-clause destination browser checks. |
| R-MEDIA-3, M1-5 and G4 | PASS for discovered placements | Compared every generated source and related route/URL against inventory, including the grouped category and the decision to retain cross-publisher search. | Found 451 source placements (389 players and 62 watch cards) and 757 related placements (704 players and 53 watch cards); both browser projects test actual filter, grouping and route parity. |
| R-MEDIA-4 and M1-3/M1-4 | PASS for inspected sources | Rights dispositions and seven supplementary Commons WebP assets, 39 permitted club files and 1,592 refusals. | Reviewed source credits, file sizes and rights records, scoped visual reports, rendered rights and local file checks. |
| R-MEDIA-5 and G3 | PASS | Local image loading, guarded player activation, no club rehosting, safety cautions and budgets preserved. | Production build, current browser controls, axe and offline checks. |
| R-MEDIA-6, final gates | FAIL | Four correctly sized round-two screenshots and current published asset counts. The earlier French-original claim still contradicts the source recovery. | Direct comparison of current documents, reader fields, archive bytes and projection. A72-1 remains open. |

## Unmapped requirements

None. Rater scoring belongs to the separate rating handoff.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| npm ci | PASS | Dependency installation from the committed package lock on a clean RAM-disk Git export. |
| npm run typecheck and npm run lint | PASS | Both completed in sequence. |
| npm test | PASS | 71 passed, zero skipped or failed. |
| npm run build | PASS | 241 entry chunks precached, 281,616 initial gzip bytes against 379,203 allowed. |
| npm run test:ui | PASS | 151 passed, one existing skip, across mobile and desktop. |
| npm run test:offline | PASS | 10 passed, including unvisited routes and offline source reading. |
| Source and projection comparison | PASS | 1,208 source-plus-related video presentations matched the ledger exactly. Seven new local files total 587,104 bytes. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Keep R-MEDIA-1 BLOCKED for the two unavailable originals. The earlier scoped passes still stand for M1-1–M1-5 and G1–G4. R-MEDIA-2, R-MEDIA-3, R-MEDIA-4 and R-MEDIA-5 pass for discovered media; retain the qualification wherever source universality is mentioned. Keep R-MEDIA-6 open and record A72-1 in STATUS and PLANS. A local evidence or correction checkpoint is appropriate. A final completion commit and the rating handoff are ineligible until the contradiction is corrected, the six commands pass and the final recheck leaves only the two original-source decisions.

**Correction, 2026-11-26 (M2-5).** The rater’s round-two brief permitted submission with two open source decisions. Earlier wording attributed that permission to the owner. The owner accepted both access limits after the scorecard. This correction preserves the original audit verdict.
