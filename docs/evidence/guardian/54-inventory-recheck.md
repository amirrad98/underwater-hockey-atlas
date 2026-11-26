# Plan Guardian Audit

## Audit scope

- Audit type: Gate 1 remediation plan; Media A gates 3–6; Media B gate 2 for the verified subset
- Milestone: A inventory and readiness to implement independently evidenced source videos
- Specification revision: Source media amendment
- Plan revision: Report 53 remediation amendment
- Git revision: fc2f8d1 with revised working inventory, SHA-256 4da30bd66a4a93c8a66a974dcce5f94b80e22b395537438f6d5348d80890d0ac

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: R-MEDIA-1 completion; R-MEDIA-2 preflight
- Fully traced: Both at planning level
- Partially traced: R-MEDIA-1 implementation
- Missing: 0 mappings
- Verified complete: 0 full requirements
- Failed: Final substantive-image classification and transient redirect minimization in Media A
- Blocked: Full canonical body inspection, including 29 access gaps and one available successor whose historical original is unavailable

## Blocking findings

### A54-1: Source-page identity does not establish the subject of every image

- Severity: Major for inventory accuracy
- Requirement: R-MEDIA-1, A53-3
- Expected: Count the actual substantive hockey media; aggregate decorative, unrelated and duplicate assets.
- Observed: The specifically identified QR code, spinner, generic CanAm buttons and Wix social icon were removed. However, the FVAS course still lists its site header cabecerafvas.jpg, sponsor and fishing banner assets among its substantive images. The ledger has 408 subjects beginning “Uncaptioned image on”, so it does not establish the subject or relevance of those assets.
- Evidence: fvas-course media rows and underlying obs/fvas-course.json; corpus query on the subject field. CanAm also retains a gift certificate.
- Required correction: Review ambiguous candidates against their source context or actual visual content. Move irrelevant assets and responsive duplicates to aggregate exclusions. Describe demonstrably relevant images and retain explicit unresolved review evidence wherever the subject cannot be verified.
- Required verification: Sample additional entries beyond the four regression fixtures. Check the refused-image count against these decisions.

### A54-2: Parked-domain impression data persists

- Severity: Minor but reproducible unresolved part of A53-4
- Requirement: R-MEDIA-1 source evidence and the report 53 correction
- Expected: Retain evidence of the parked-domain redirect without publishing its per-request tracking data.
- Observed: Three bentfish redirect URLs at cf.postland.site/middle.html retain impId and ct parameters. The historical-edition and PDF identity corrections themselves pass.
- Evidence: bentfish.attempts in the audited JSON; clean_url checks the destination for “bentfish”, but the redirected domain has a different name.
- Required correction: Strip transient query data from the observed tracking destination and regenerate the ledger.
- Required verification: The parked redirects retain their host/path and contain no per-request parameters.

### A54-3: Original source bodies remain unavailable

- Severity: External blocker
- Requirement: R-MEDIA-1, A53-5
- Expected: Every original's substantive media can be inspected.
- Observed: 211 entries carry inspected-source status; 29 carry access-gap status; one identifies a reviewed successor and unavailable historical original. Report 52 requires the original gaps to remain visible.
- Evidence: Recounted the 241 distinct canonical IDs and inspected login, removed document and DNS examples.
- Required correction: Keep the corresponding completion criteria open unless the original bodies can be recovered.
- Required verification: Any future promotion to verified needs evidence for the original edition.

## Non-blocking findings

The project can implement the known, verified videos independently of the external source failures and image classification findings. **Media B gate 2 passes for that subset.** The corrected homepage highlight, six linked club gallery clips, portal promotional film and reviewed playlist members have source identities. The CMAS court summaries now identify the Asian Championship. The two unrelated PSP broadcasts were removed. The scoped preflight allows implementation now and a local implementation checkpoint after the appropriate post-implementation guardian audit. It does not authorize a milestone-completion commit for incomplete universal coverage. Apply the normal C and D preflight and post-implementation gates to their independently verifiable subsets.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Gate 1 remediation plan | PASS | PLANS retains all earlier obligations and adds checks for report 53 | Compared amendment against report 53 and SPEC |
| A53-1 known video corrections | PASS | Source rows, featured and gallery observations, portal film, Chicago/Stirling playlist membership and CMAS context | Checked ledger against source evidence and ran focused regressions |
| A53-2 missing PDF figures | PASS for identified corrections | Page-level figure extraction and raster digest labels | Verified CMAS Rules Figures 1A–1E and 3A among 23 records |
| A53-3 image classification | FAIL | Decorative filter and per-image decisions | Regression examples pass; A54-1 persists elsewhere |
| A53-4 historical edition and archive identity | PASS for edition and PDF digests | ffessm-vol0, per-PDF SHA-256 | Independent regression passed |
| A53-4 transient redirect minimization | FAIL | bentfish attempts | A54-2 |
| A53-5 externally unavailable bodies | BLOCKED | Documented source and successor handling | A54-3 |
| A gates 3–5 full completion | FAIL | Inventory above | Correctable defects and external gaps |
| Gate 6 current regression scope | PASS | Data/tools only; baseline application unchanged | Six logged commands and current focused checks |
| B gate 2 verified videos | PASS | Verified programme subset, defined player/card contract, identified validation tools | Inspected known video identities and non-player cases; implementation still pending |

## Unmapped requirements

None in scope.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Inventory ID, edition, decision and redirect checks | PASS/FAIL by criterion | 241 IDs; 29 access gaps, one original unavailable; examples above |
| node --import tsx --test tests/source-media-inventory.test.ts | PASS | Two tests passed independently on current ledger copied to RAM |
| npm run typecheck; npm run lint; npm test; npm run build; npm run test:ui; npm run test:offline | PASS on first remediation snapshot | 59 unit tests, 241 entry chunks, 281462 initial gzip bytes, 105 UI tests passed with one existing skip, 10 offline tests passed. That export's ledger has a different SHA-256 from the audited working ledger. Repeat on the committed candidate. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
