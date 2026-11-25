# Plan Guardian Audit

## Audit scope

- Audit type: P1 gates 3–6
- Milestone: M1, source prose and corpus sweep
- Specification revision: 1 and final polish
- Plan revision: Final polish P1
- Git revision: Working candidate on 820c1a8

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: 1 in scope
- Fully traced: 1
- Partially traced: 0
- Missing: 0
- Verified complete: 0
- Failed: 1
- Blocked: 0

## Blocking findings

### PG-P1-01: Equivalent reader directions remain on a broadcast and a supplier page

- Severity: Mandatory polish criterion
- Requirement: P1 corpus sweep
- Expected: Replace reading or navigation directions with the source statements they obscure.
- Observed: The CMAS TV opening paragraph tells viewers they can choose a court and explains the absence of team timestamps; the dated account limitation already appears in the gap section. The More clubs goals paragraph tells a shopper how to read a category card and a price, rather than describing the purchase and rental options directly.
- Evidence: content/entries/cmas-tv.json line 18 and content/entries/more-clubs.json line 20. These are the same reader-direction constructions called out in the brief.
- Required correction: Review those two sources, replace the directions with supported statements, retain the account and price limitations, record the finding in STATUS and PLANS, and submit the repaired P1 scope.
- Required verification: Source comparison, corpus search, existing minimum/originality checks, regenerated index, required validations and independent recheck.

## Non-blocking findings

None.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| P1 named targets | PASS | FFESSM source poster dates, divisions, rankings and scorer sheets; WUHA Part B staffing and hours, positioning and Part D penalties; Article 11.1/2 thresholds | FFESSM regression adds team, day and court checks. Checked RAM source originals. |
| P1 sweep | FAIL | BOA signal and time decisions and FIPSAS goal dimensions agree with originals; CMAS TV and More clubs still contain directions | Independent corpus search for viewer choices and instructions on how a line should be read |
| P1 technical checks | PASS | Edited entry data, index and tests byte-match RAM build inputs | 56/56 units, 241 chunks precached and 281542 gzip bytes; two screenshot widths verified |

## Unmapped requirements

None.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| npm test and npm run build | PASS | RAM logs p1-test and p1-build; checked inputs against working checkout |
| Independent source comparison and corpus search | FAIL | Named targets pass; PG-P1-01 |
| git diff --check | PASS | Exit 0 |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
