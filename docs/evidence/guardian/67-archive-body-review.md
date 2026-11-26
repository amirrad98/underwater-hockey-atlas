# Plan Guardian Audit

## Audit scope

- Audit type: M1-1 gates 3–6
- Milestone: Round-two archive recovery and recovered media
- Specification revision: R-MEDIA-1 through R-MEDIA-4 and the M1-1 owner amendment
- Plan revision: Round-two recovery criteria approved in report 60
- Git revision: da9e773 plus the M1-1 working-tree changes

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: Four criteria in scope
- Fully traced: Four
- Partially traced: Zero
- Missing: Zero
- Verified complete: Three
- Failed: One
- Blocked: Zero criteria in this remediation audit

## Blocking findings

### M1-67-1: Recovered images have incomplete inventory evidence

- Severity: Mandatory
- Requirement: R-MEDIA-1 and M1-1 require the recovered pages to receive the same substantive-media inventory and rights review as live pages.
- Expected: Each substantive image has a resolvable publisher URL and an inclusion or refusal decision. Decorative mastheads, repeated renditions and promotional chrome can be excluded with an aggregate count.
- Observed: Seven newly inventoried image records on cmas-calendar and cmas-hockey contain relative or protocol-relative lazy-load URLs. Three distinct CSS background files on cmas-regulations have no recorded decision. The archive inspector captures the backgrounds, but the inventory application selects almost exclusively from document.images. Other background candidates include an additional storefront hero on excluded-1, a Core banner and BentFish’s repeated masthead rendition.
- Evidence: Compared the actual Chromium observations with the ledger. The regulations CSS identifies hockey_regulations.webp, hockey_how_it_work.webp and hockey_how_it_work_2.webp; its ledger media array is empty. The calendar record for the elite world championship starts with /media/com_eventbooking/, giving no publisher host. Four newsletter images start with //www.cmas.org/.
- Required correction: Resolve observed lazy-load and background URLs against the original publisher URL. Check each distinct background, classify substantive material or explicitly count its exclusion, and regenerate the ledger and rights counts.
- Required verification: Add a targeted assertion for absolute publisher URLs on recovered images and for the disposition of the regulations’ three backgrounds. Reconcile the remaining distinct backgrounds across the recovered HTML pages.

## Non-blocking findings

The BOA course redirects to member sign-in. Both archive endpoints returned no capture, and the separate public coaching scheme does not reproduce the course. The defunct sausgear.com domain also returned no capture on either index, and the www variant could not be retrieved. These two original bodies require an owner decision under the round-two brief. Their absence does not prevent further work on the round or a rating handoff under the rater’s handoff provision. Neither original is verified as inspected.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Archive and equivalent-body identities | PASS | 27 archived source bodies and one official NCBI equivalent in the ledger | Independently matched all 28 SHA-256 digests to the downloaded bytes, checked DOM identities and verified figures 3A–3F on pages 32–37 in the September 2025 French edition |
| Genuine remaining access scope | PASS | Separate access decisions and retry history for boa-intro and excluded-5 | Independently checked both availability and CDX results and publisher status; confirmed owner-decision entries in STATUS |
| Recovered source and related films | PASS | Three original WADA/CMAS YouTube IDs and three known Asian championship CMAS TV replays identified by day and court | Compared archive links with records and visited the source and related clean-sport destinations in the production build |
| Recovered image inventory | FAIL | Selected DOM pictures and the French and Australian document figures recorded; seven URLs and CSS background dispositions need correction | Compared raw observations with ledger URLs and classifying code |

## Unmapped requirements

None within the scope of M1-1.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| RAM inventory suite | PASS | Ten inventory tests passed |
| Digest, link and image comparison | FAIL | All 28 recovered-body hashes matched, six source-film identities matched, seven image URLs lacked absolute schemes, and three regulations backgrounds lacked dispositions |
| Production Chromium check | PASS | Three CMAS TV cards on the hockey source and three YouTube cards on the clean-sport source, article, category and two related sources |
| Six final candidate commands | NOT RUN | Due on the committed candidate |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

**Correction, 2026-11-26 (M2-5).** The rater’s round-two brief permitted submission with two open source decisions. Earlier wording attributed that permission to the owner. The owner accepted both access limits after the scorecard. This correction preserves the original audit verdict.
