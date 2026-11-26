# Plan Guardian Audit

## Audit scope

- Audit type: Gate 1 remediation amendment, Media A finding recheck, Media C gates 3–6 and Media D gate 2 for verified images
- Milestone: Related video placement and image readiness
- Specification revision: Source media amendment, R-MEDIA-1, 3–5
- Plan revision: Report 55 remediation amendment
- Git revision: 3a60b67 plus related-page implementation and revised inventory

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: Related-route coverage and verified-image readiness, plus inventory recheck
- Fully traced: Rendered placement identities and verified-image preflight
- Partially traced: Editorial placement decisions and universal inventory
- Missing: 0 plan mappings
- Verified complete: 0 full requirements in this audit
- Failed: Media C semantic coverage
- Blocked: Canonical source access and historical original as previously recorded

## Blocking findings

### C56-1: Broadcast series name treated as a taught skill

- Severity: Major
- Requirement: R-MEDIA-3
- Expected: A clip placed on a teaching route actually illustrates the lesson or exercise.
- Observed: FLICKBACK #1 and #2, retrospectives on the Eger and Québec finals, appear on the passing and puck-control lessons, passing-lane glossary, and passing drills. The programme title and available chapters support a replay, not a flick demonstration.
- Evidence: UWH NEWS entries in the ledger; scripts/place_source_media.py matches the substring “flick” in any programme title.
- Required correction: Distinguish skill words from programme names, and check the subject of similar title matches.
- Required verification: Assert these broadcasts are absent from flick-teaching routes and genuine flick demonstrations remain present.

### C56-2: Direct subject matches omitted

- Severity: Major
- Requirement: R-MEDIA-3
- Expected: Place videos on directly related pages, including matching source articles, lessons and appropriate collections.
- Observed: “Canadian nationals 2026” on nationals-2026-report only has a related placement on the general club profile. The atlas has a source article specifically about the 2026 Canadian nationals, linked to the same report. “2017 Manila Invitational Underwater Hockey SDE V2” is also assigned a no-related-route note despite an existing competition footage topic. The Tasmania promo warrants a subject decision for introductory hockey pages.
- Evidence: Compared the media ledger with content/entries/canada-nationals-2026.json, the Stirling playlist records, tasmania and the competition Match broadcasts topic. The rendering parity suite derives its expected set from the same ledger, so cannot detect editorial omissions.
- Required correction: Reconcile publisher titles and descriptions with directly matching event and teaching pages. Review no-placement decisions, plus actually applicable query-based collections exposed by Browse, where their content genuinely matches.
- Required verification: Independent positive and negative editorial assertions alongside the existing exhaustive route parity suite.

### A56-1: Two unidentified supplier pictures remain in refused totals

- Severity: Minor for current placement implementation; material to final counts
- Requirement: R-MEDIA-1, R-MEDIA-6
- Expected: Identify substantive images or explicitly separate unknown subjects.
- Observed: The visual review addresses the previously named footer button, gift certificate and most anonymous candidates. Two Hydro gear URLs, Xmas_2026_800x.jpg and children-in-matching-swimssuits-by-pool_800x.jpg, still have the generic title “Publisher supplies no individual caption or subject identification”. Expired Atlantis and Singapore media are described as inaccessible, but still share the same decision string as confirmed hockey-image refusals.
- Evidence: Full-ledger subject query after the A55 visual review.
- Required correction: Review the two Hydro images and count uninspectable candidate images separately from confirmed substantive images. Preserve access evidence.
- Required verification: Check remaining unidentified subjects and totals; retain prior canonical access blockers.

## Non-blocking findings

**Media D gate 2 passes for the seven verified supplemental Commons images and 39 already-authorized club stills.** Exact file metadata, rights terms, source credit, optimized dimensions and available bytes are verifiable. New club rights are outside the approved scope. D implementation and its later independent audit may proceed while C is corrected. No D completion is approved at this gate.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Plan gate 1 | PASS | PLANS adds visual review and preserves existing obligations | Compared against A55 |
| C rendered placements | PASS | PageMedia and per-route projection | 52 related routes; 962 source-attributed placement rows before cross-source deduplication; desktop/mobile route parity passed |
| C editorial coverage, gates 3–5 | FAIL | Editorial routing rules and ledger | C56-1 and C56-2 |
| C regression gate 6 | PASS for existing behavior | Source videos retained; existing routes render | Six C validations |
| D preflight verified images | PASS | Commons imageinfo, seven optimized files and scoped club manifest | Checked all seven licence labels and dimensions; each file within 250000 bytes; each of 39 club URLs matches approved manifest |
| A55-1 follow-up | FAIL for final counts | Manual image-review map and source-context filter | Named former false positives resolved; A56-1 remains |
| A55-2 original-source access | BLOCKED | Ledger retains unavailable source bodies and successor distinction | No evidence of recovery of the 29 gaps or historical original |

## Unmapped requirements

None in scope.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| npm run typecheck; npm run lint; npm test; npm run build; npm run test:ui; npm run test:offline | PASS on C export | 62 unit, 107 UI passed with one existing skip, 10 offline |
| Compare Commons and club provenance with image candidates | PASS | All seven candidate licences, dimensions and per-file sizes and all 39 scoped club file identities matched |
| Compare placement decisions with actual subjects and destination articles | FAIL | Two archival finals and omitted directly matching event article |
| Review 98-related-videos evidence | PASS as progress evidence | Desktop and mobile screenshots accompany real route checks |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
