# Plan Guardian Audit

## Audit scope

- Audit type: Gates 3–6
- Milestone: M1-2 public programme descriptions
- Specification revision: R-MEDIA-2, round-two M1-2
- Plan revision: Round-two source media amendment
- Git revision: 5c4c48f plus the working-tree programme descriptions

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

### M1-69-1: Six programme summaries misread chapter markers

- Severity: Mandatory
- Requirement: M1-2 and R-MEDIA-2 require original summaries grounded in the publisher’s description.
- Expected: The time, teams and type of coverage must agree with the original chapter line and surrounding programme.
- Observed: Three cards put an event listed on the second line at time zero. Two commentary cards concatenate separate matchups into a fictitious opponent. One panel retrospective presents a discussion topic as a fixture.
- Evidence: In 2QF68Nzl_PI, Les Redoutables–Le Chesnay starts at 17:57. In YKcS92CZocU, Pessac B–Lyon is at 01:15. In 6cmDGgV8RKM, Saint-Malo–U24F EDF is at 09:50. In all three the public description starts with a timestamp on a line by itself. Rdgjsf-PpJA lists Clermont–Le Chesnay and Pessac–Dinan at 00:59; vE3HM0Z5XLU lists Pontoise women–Moirans women and Pontoise men–Rennes men at 00:02:15. A__7FPGDEvM is the On Avoine season debrief, whose 25:28 chapter discusses the Fontenay–Pontoise third-place match.
- Required correction: Correct the six descriptions and preserve the actual supporting lines in the evidence excerpts. Ensure that chapter parsing respects line boundaries and multiple fixtures and distinguishes discussion from play.
- Required verification: Compare corrected records with the raw public descriptions and assert the six corrected times, pairings or discussion topics in the generated data.

## Non-blocking findings

YouTube reports one previously linked film unavailable and another private. Both cards keep publisher-grounded information and explicitly identify the playback limitation. Neither is claimed to have an empty provider description.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| M1-2 retrieval and evidence | PASS | Provider records for all 354 distinct YouTube/Vimeo identities, outside the page projection | Matched the 352 available raw-description hashes and checked the two unavailable responses |
| M1-2 title-only and uniqueness | PASS | Reviewed title-only flag, provider disposition and distinct programme summaries | Independently screened all 137 title-only descriptions and ran the identity, uniqueness and title-only test |
| M1-2 summary accuracy | FAIL | Six public summaries contain the chapter interpretation errors above | Compared raw chapter lines, titles, evidence excerpts and projected card text |

## Unmapped requirements

None in scope.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| RAM inventory test suite | PASS | 12 passed, zero skipped |
| Independent evidence reconciliation | PASS | 170 substantive, 145 boilerplate, 37 empty and two unavailable descriptions. The available hashes all matched. |
| Chapter-by-chapter spot and pattern review | FAIL | Six incorrect readings among the match, score and commentary summaries |
| Six final candidate commands | NOT RUN | Reserved for the candidate |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
