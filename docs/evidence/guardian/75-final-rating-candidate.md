# Plan Guardian Audit

## Audit scope

- Audit type: Final independent gates 7 and 8 on the committed candidate
- Milestone: Round-two source-media rating handoff, including A72-1 recheck
- Specification revision: Embedded wiki specification, revision 1 and source-media amendment
- Plan revision: M1-1 through M1-5, G1 through G4 and the French edition reconciliation
- Git revision: 8c949ff on feat/embedded-wiki. The local main reference remains a6fc7ab.

## Verdict

BLOCKED

## Coverage summary

- Mandatory requirements: 38 specification identifiers and nine additional round-two criteria
- Fully traced: 38 specification identifiers and all nine additional criteria
- Partially traced: 0
- Missing: 0
- Verified complete: All nine round-two corrections. The final recheck closes A72-1. The committed candidate passes the rater's round-two handoff criteria.
- Failed: 0 current implementation findings
- Blocked: R-MEDIA-1 universal source-body coverage, confined to two owner decisions

## Blocking findings

### A75-1: Two source bodies require copies from the owner or publisher

- Severity: External access limitation for full-project completion. the rater’s round-two handoff exception applies.
- Requirement: R-MEDIA-1 calls for inspection of all 241 bodies.
- Expected: Open the two remaining source bodies and inspect their images and videos.
- Observed: The BOA introductory course redirects to sign-in. The public coaching scheme is a different publication. The former SA Underwater Sports Gear domain and its www address yielded no catalogue. The availability and CDX indices returned no usable capture for either entry.
- Evidence: Dated attempts, archive-index responses and alternative-publisher dispositions for boa-intro and excluded-5 in media-inventory.json, with the two choices recorded in STATUS.
- Required correction: The owner can supply the course or catalogue, or decide to retain the recorded limitations.
- Required verification: On receipt of a copy, establish its identity, inspect its contents and verify any newly eligible placements and rights before changing R-MEDIA-1.

## Non-blocking findings

The five distinct club reels shown in 30 source watch-card placements and the eight club-site videos retain publisher watch links pending the owner's decision about original files or a YouTube/Vimeo upload. Two YouTube descriptions could not be obtained because the Hydro video is unavailable and the UBC video is private. Those records identify the publisher source for their summaries and disclose the playback limitations. The independent rater's round-two score is pending.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Requirement inventory and prior gates | PASS | All 38 specification IDs appear in TRACEABILITY. Reports 60–74, the dated STATUS findings and the local commit history cover the nine changes and rechecks. | Independently extracted the specification IDs, checked the milestone order and compared the changes since the report 72 candidate. |
| M1-1, archive recovery | PASS | 27 archived originals and one publisher equivalent recovered. 180 catalogue URLs and 59 redirected, archived or equivalent bodies were inspected. | Compared all 28 committed digests to the corresponding original bytes and inspected archive and publisher attempts on both outstanding entries. |
| R-MEDIA-1, full-source inventory | BLOCKED | The ledger contains all 241 rows, with actual inspected bodies for 239. | A75-1 itemizes the only two remaining external decisions. |
| M1-2, G1, G2 and R-MEDIA-2 for discovered programmes | PASS | 354 player identities and 26 distinct watch-only targets. The evidence distinguishes substantive, boilerplate, empty and unavailable descriptions. The referee mapping, rulebook clause text and normalized provider labels remain in the reader projection. | Independently matched all 352 available description hashes, counted 137 distinct title-only programmes and ran the 14 inventory tests. The source, accessible-link and clause-destination browser tests passed. |
| M1-5, G4 and R-MEDIA-3 for discovered media | PASS | 451 source placements and 757 distinct related placements. The large collections retain counted, collapsed event groups, cross-source title search and described-first ordering. | Independent route and URL comparison matched all 1,208 actual placements. In Chromium at 390 px, searching Match broadcasts for Cahors returned eight programmes. Full grouping, parity and keyboard suites passed. |
| M1-3, M1-4 and R-MEDIA-4 for inspected sources | PASS | 46 admitted image occurrences (seven supplementary Commons files and 39 existing club images) and 1,592 refusals. Captions, visible credits, placement decisions and local file metadata agree with the audited ledger. | Verified the distinct local image counts, 587,104 bytes for new files and unchanged media projection since report 72. Rights, image-load and two-width browser checks passed. |
| G3 and R-MEDIA-5 | PASS | Documented club decision, privacy-preserving players, local images and guarded offline behaviour remain intact. | Clean browser and offline suites, size check and asset integrity tests passed. |
| A72-1 and R-RIGHTS-2/4 | PASS | The September 2025 French original is 46 pages. The entry cites the separate 47-page October 2026 successor and preserves the earlier reading history. The extent and access registers, source index, README and provenance agree. | Checked the original PDF with pdfinfo, its digest, both generated registers and both reader modes in Chromium. Confirmed Figures 3A–3F in Reading and both extents in Evidence. |
| R-MEDIA-6, final reporting and rating handoff | PASS for the authorized scope | Rights counts and licences agree. The dated progress and audit trail covers all four media milestones, including the explicit access exception. All four round-two progress images have the requested widths. | Checked the four files' dimensions, compared documentation and inventory, reviewed the six-command clean run and verified the edition regression. |

## Unmapped requirements

None.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Fresh export and dependency installation | PASS | git archive of 8c949ff and npm ci on UWHMedia2. Checked package scripts, the export, validation logs and production output. |
| npm run typecheck | PASS | TypeScript completed successfully. |
| npm run lint | PASS | ESLint completed successfully. |
| npm test | PASS | 72 passed, zero skipped. |
| npm run build | PASS | 241 entry chunks precached. Initial JavaScript measured 281,621 gzip bytes against the 379,203-byte limit. |
| npm run test:ui | PASS | 151 passed at desktop and mobile widths. One pre-existing desktop skip for the mobile menu case. |
| npm run test:offline | PASS | All 10 passed across the two offline browser projects. |
| Independent recheck | PASS | 14 inventory tests, both French reader modes, grouped title search, requirement inventory, hashes, file totals and complete URL-placement comparison. |

## Final decision

BLOCKED: Verification could not be completed because of the listed external blockers.

Round-two implementation and rating eligibility pass. The final local evidence commit is authorized, including status, plan and traceability updates that record this verdict. R-MEDIA-2, R-MEDIA-3 and R-MEDIA-4 may be marked VERIFIED for discovered media and inspected sources. R-MEDIA-5 remains VERIFIED. R-MEDIA-6 may be marked VERIFIED for reporting and clean validation under the authorized handoff exception. Retain R-MEDIA-1 as BLOCKED. The project may be submitted to the independent rater under the rater’s round-two handoff exception. A declaration or commit of universal completion remains ineligible.

**Correction, 2026-11-26 (M2-5).** The rater’s round-two brief permitted submission with two open source decisions. Earlier wording attributed that permission to the owner. The owner accepted both access limits after the scorecard. This correction preserves the original audit verdict.
