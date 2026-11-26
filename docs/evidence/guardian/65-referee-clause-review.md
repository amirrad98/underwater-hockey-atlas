# Plan Guardian Audit

## Audit scope

- Audit type: Gates 3–6
- Milestone: G1 referee training links
- Specification revision: R-MEDIA-2/3 and the additional G1 owner requirement
- Plan revision: Round-two G1 at 5fa19fe
- Git revision: 89aaeed plus G1 changes

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: 3 scoped criteria
- Fully traced: 3
- Partially traced: 0
- Missing: 0
- Verified complete: 2
- Failed: 1
- Blocked: 0

## Blocking findings

### G1-65-1: Four foul cards do not explain the player's infringement

- Severity: Mandatory reader-facing accuracy and usefulness
- Requirement: A reader on the fouls article should learn what the foul is without pressing play.
- Expected: A short, sourced explanation of the prohibited conduct accompanies the link when the clause line would otherwise just name the offence or describe the referee's signal.
- Observed: The corner-rule card says “Delaying the game.” The free-arm card says “Using the free arm illegally.” The obstruction and illegal-stop cards describe the officials' hands without identifying an example of the conduct in question. The existing video summaries give only playlist and title information.
- Evidence: The generated records at the fouls route for juI7DgWQaPc, PrEQ_oZ6JdU, kuns2RVBvp8 and IkxwFAPZZbg. The federation's February 2025 PDF distinguishes the gesture in 13.1.16 from the infringement list and gives the specific successive-player corner condition in 16.2.2.1. The atlas rulebook and corner determination already describe relevant examples.
- Required correction: Preserve the exact local clause links, with a concise local explanation of the prohibited act for these four topics. Keep examples within the original rules' conditions.
- Required verification: Add a targeted assertion for meaningful offence text on the fouls article, rerun existing clause navigation checks and independently recheck the affected scope.

## Non-blocking findings

None.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| G1 programme decisions | PASS | referee_clauses.json records 15 linked programmes and six reasons for unlinked overviews. | Independent identity comparison against all 21 Chicago programmes and all four requested page projections. |
| G1 rule navigation | PASS | Shared video cards link to the local reading view. The rulebook focuses and scrolls the specific numbered clause. | Targeted test passed on desktop and mobile, visiting all 15 destinations in each project. |
| G1 readable explanations | FAIL | Four cards repeat the offence name or describe only the gesture. | Independently read projected text and compared with CMAS v13 sections 13 and 16. |

## Unmapped requirements

None in scope.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| npm test, RAM export | PASS | 68 passed |
| Playwright exact rulebook clause regression, RAM export | PASS | 2 passed |
| Inspect projected programme IDs, link targets and text | FAIL | Reader explanation finding G1-65-1 |
| git diff --check | PASS | No errors |
| Six final candidate commands | NOT RUN | Reserved for candidate review |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
