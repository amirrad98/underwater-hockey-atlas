# Plan Guardian Audit

## Audit scope

- Audit type: Final project integration and gates 7–8
- Milestone: Round-three source-media candidate
- Specification revision: Owner-authorized R-MEDIA-1 amendment of 2026-11-26
- Plan revision: Round three, reports 76–82
- Git revision: 8540a3d

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: 38 specification identifiers and ten round-three finding identifiers, including the zero first-chapter summary handoff condition
- Fully traced: All 48 identifiers
- Partially traced: 0
- Missing: 0
- Verified complete: Prior applicable approvals, both owner decisions, all 52 specified M2-1 template corrections and the nine other scoped round-three findings
- Failed: One final acceptance criterion
- Blocked: 0

## Blocking findings

### A83-1: Additional multi-match broadcasts summarize only their opening chapter

- Severity: Mandatory accuracy and handoff correction
- Requirement: R-MEDIA-2 and the round-three handoff condition of zero first-chapter summaries
- Expected: A reader can identify the coverage of a multi-match guide even when its opening chapter uses a score, multiple simultaneous fixtures or a different template.
- Observed: YKcS92CZocU mentions only Pessac B beating Lyon. The stored excerpt goes on to name Hyènes versus Moirans Legend and Moirans A versus Clamart. Likewise 6cmDGgV8RKM describes the first Saint-Malo game alone. The two simultaneous fixtures in vE3HM0Z5XLU describe a single chapter. The “match list records” summaries of pk-mESgihzQ and jJ17yS4yY1k give only their first result.
- Evidence: Compared the shipped descriptions with their timestamp lines in video-descriptions.json. Screening the remaining evidence with three or more timestamp lines found 15 additional candidate match guides, alongside distinct panel and Q&A programmes.
- Required correction: Inspect all additional multi-match guides for programme-wide scope, including scored chapters and overlapping court commentary. Preserve verified times, scores, team identities and the distinction between a match and panel discussion. Retain the 52 completed corrections. Add a regression that detects coverage by chapter content independently of the original template or the presence of a curated matchCount field.
- Required verification: Compare full guides and summaries, regenerate the ledger and projection, run all six commands on a clean candidate and request final re-audit.

## Non-blocking findings

The two formerly blocked source bodies are the exact two permanent limits accepted by the owner. They no longer block R-MEDIA-1. The independent rater determines the round-three score.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Specification, history, M2-5 and M2-7 | PASS | Amended SPEC, PLANS, STATUS, historical errata in 67/68/72/75, and 76–82 in commit order | Independently matched 38 specification IDs and ten round-three IDs to traceability. Verified both decisions and two retained archive investigations. |
| M2-1 scoped 52 | PASS | The 52 new summaries contain full timestamp evidence and counts. | Independently matched all 52 raw description hashes and every retained timestamp line. |
| Handoff-wide multi-match coverage | FAIL | Additional recordings use other first-chapter-only wording. | Source and reader evidence comparison in A83-1. The current zero-template assertion passes despite these cases. |
| M2-2, H1, H2 | PASS | Direct local clauses, PDF-page basis and one retained uploader detail | Independently verified PDF digest, all 15 clause numbers on their specified pages and 144 linked presentations. Followed the 13.1.25 link from search to the rulebook at both widths. |
| M2-3, M2-4 and G3 | PASS | Neutral drill descriptions, Nova’s source-only promo and 38 club watch links | Independent inventory/rights tests and production Chromium checks verified the Nova label and source player and its absence on first-session. |
| M2-6 and H3 | PASS | Named season/edition or explicit unknown, four rules topic disclosures | Independently filtered the 21-video category and measured 307 px of media at 390 and 1440 px. |
| Source placements, rights and prior wiki functionality | PASS | Compared all 1,205 actual video placements across 98 routes with the ledger. Counts include 451 at source and 754 related. Found 138 distinct title-only programmes across 296 cards. Image holdings and rights dispositions agree with the existing ledger. | Clean full unit, browser and offline suites, including source coverage, player privacy, accessibility, regressions and offline journeys. |

## Unmapped requirements

None. The additional broadcast summaries are an implementation and test-coverage finding.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| npm ci | PASS | Fresh Git archive and dependency installation on the RAM disk |
| npm run typecheck | PASS | Completed on the committed export |
| npm run lint | PASS | Completed on the committed export |
| npm test | PASS | 76 passed, zero skipped |
| npm run build | PASS | 241 entry chunks and 281,618 initial gzip bytes against the 379,203-byte budget |
| npm run test:ui | PASS | 155 passed, one existing desktop skip for the mobile menu |
| npm run test:offline | PASS | 10 passed |
| Independent integration checks | PASS | 19 inventory and rights cases passed independently. Real production navigation validated indexed filtering, clause destination and source-only labelling. Both progress PNGs and their receipt are present. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
