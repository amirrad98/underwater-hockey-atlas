# Plan Guardian Audit

## Audit scope

- Audit type: E7 gates 3–6
- Milestone: M1/M2
- Specification revision: 1 plus supervising amendment
- Plan revision: Final polish E7
- Git revision: 05569eb plus submitted E7 snapshot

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

### PG-E7-01: FEDECAS placings cite a different championship

- Severity: Mandatory source accuracy
- Requirement: E7
- Expected: A reader following the additional results citation can verify Colombia’s under-19 and under-24 world placings in Türkiye.
- Observed: The new FEDECAS link labelled “2026 division placings” opens the Australian national championships archive. Its publisher says the table covers Australian national championships since 1975. The old access note already contained this mismatch. E7 publishes it in Reading.
- Evidence: Submitted content/entries/fedecas.json, section on Colombia at the 2026 world championships, compared with the external link target. [Australian Underwater Hockey Championships Results](https://underwaterhockeyaustralia.org.au/records/nationals-results/)
- Required correction: Identify a verified primary result or FEDECAS article that substantiates the quoted finishes. Correct the citation and the access note, and check the other new links for subject agreement. If only the federation homepage can be substantiated, accurately scope the attribution.
- Required verification: Inspect the source body and match the country, competition, age groups, dates and finishes. Test the rendered target and retain canonical mappings.

## Non-blocking findings

None.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| E7 Tasmanian results | PASS | Additional attribution links the association’s pennant-2-2026.html. The archived page carries the named semifinals, preliminaries and registration. | Two browser cases check the exact results URL and association homepage. |
| E7 canonical identity | PASS | Structured comparison of the submitted entries with 05569eb finds only additional attribution arrays, 86 links in total. | Original canonical URL, record IDs and inventory retained. |
| E7 analogous citations | FAIL | Labelled additional sources supported for many sampled entries, but the Australian nationals page is unrelated to FEDECAS world placings. | Direct publisher check rejects the new reader-facing FEDECAS citation. |

## Unmapped requirements

None.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Tasmanian results source and desktop/mobile browser tests | PASS | Primary site HTML, two passing cases in e7-ui |
| Citation list review and publisher subject comparison | FAIL | PG-E7-01 |
| Canonical mapping comparison | PASS | Removing only attribution.additional restores the original entries exactly. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
