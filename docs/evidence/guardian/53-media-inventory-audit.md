# Plan Guardian Audit

## Audit scope

- Audit type: Media A implementation, completion, commit and regression gates 3–6; Media B preflight gate 2
- Milestone: Source media inventory
- Specification revision: Source media amendment, R-MEDIA-1
- Plan revision: Source media amendment, milestones A–B
- Git revision: fce5466ae9344fd28f7f069c026dabce831a5479 plus the uncommitted ledger and builder

## Verdict

FAIL

## Coverage summary

- Mandatory requirements: 1 current completion requirement; 1 dependent readiness gate
- Fully traced: 1 plan mapping
- Partially traced: 1 implementation
- Missing: 0 requirement mappings
- Verified complete: 0
- Failed: Media A gates 3–5 and full Media B readiness
- Blocked: Inspection of unavailable canonical source bodies

## Blocking findings

### A53-1: Missing and misclassified videos on inspected sources

- Severity: Major
- Requirement: R-MEDIA-1
- Expected: Account for each source-published hockey video, including non-player watch cards and justified exclusions.
- Observed: The TimberWhales home page has a featured nationals video distinct from the six archive clips. Its poster is recorded as a refused image. UWH Portal offers a controllable 29-second promotion with no video decision. The UWH NEWS selection includes two French PSP sport-diving championship programmes. CMAS TV rows label Asian championship court replays as age-group championship coverage without establishing that designation.
- Evidence: The club-home Chromium text has “FEATURED HIGHLIGHTS” and “Play Video”. Its poster contains ca3f1f_a0c66223a20b486e9ea3ee745a1a035c. The uwhportal capture exposes uwh-hero-promo.mp4 and a time control. The uwhnews ledger includes both titles beginning “Championnat de France de PSP 2023”. Compare cmas-footage-2026 attribution and the CMAS TV programme headings.
- Required correction: Inspect the homepage player and portal clip, reconcile hosted video elements and PDF video links, exclude unrelated programmes and correct the CMAS competition attribution from the provider.
- Required verification: Check the rendered source player or publisher metadata and compare the discovered identities with the new ledger decisions. Include coverage checks for these omissions.

### A53-2: Raster object inventory misses PDF figures

- Severity: Major
- Requirement: R-MEDIA-1
- Expected: Include substantive PDF artwork regardless of how the PDF encodes it.
- Observed: CMAS Rules v13 has Figures 1A–1E on court markings and layouts, and Figure 3A on stick specifications. Its ledger media list consists of three raster objects on pages 17, 23 and 27. Raster fragments also do not necessarily represent a complete diagram.
- Evidence: Text extraction from review/cmas-rules-v13.pdf gives the named figures. The PDF page drawing lists include vector paths. The builder enumerates pdf-index raster object keys only.
- Required correction: Inspect page-level diagrams using figure headings and visual review, record the printed figure or page and subject, and deduplicate fragments of a single published figure. Reconcile the other PDFs by the same method.
- Required verification: Compare the ledger against source figure inventories, including court, stick and referee illustrations. Preserve enough evidence to repeat verification after RAM-disk removal.

### A53-3: Decorative assets counted as hockey images

- Severity: Major
- Requirement: R-MEDIA-1 and the inventory counts required by R-MEDIA-6
- Expected: Count decorative and unrelated items only in aggregate; record a meaningful subject for substantive images.
- Observed: Individually refused items include “White Instagram Icon” on club-home, btn_go_gray.gif and NoPhoto.gif on canam-club, plus the Kindle application QR code and loading spinner on treatise-fouls-en. The builder sometimes copies opaque filenames into both title and subject.
- Evidence: Parsed media-inventory.json records and the decorative and picture functions in scripts/build_media_inventory.py.
- Required correction: Review retained candidates against source context, remove navigation, placeholders, unrelated promotions and redundant renditions from substantive counts, and supply grounded descriptions or document what was unavailable.
- Required verification: Audit retained and excluded examples from shop, club, social and publication pages and test representative false positives.

### A53-4: Historical source and replacement bodies are conflated

- Severity: Major
- Requirement: R-MEDIA-1 and report 52's source-body criterion
- Expected: Distinguish a canonical source, a saved copy of that edition, a true mirror and a later successor.
- Observed: ffessm-vol0 is marked inspected. Its existing entry documents a 404 for the historical document and identifies the inspected 47-page October 2026 PDF as a successor. A second observation records an archived HTML page labelled “FFESSM”. Neither proves the original edition's media inventory. Archived PDF observations retain no digest or equivalent durable identity in the ledger.
- Evidence: content/entries/ffessm-vol0.json access.method, original and successor URLs in its ledger, and build_media_inventory.py's per-entry inspection flag based on any accepted body.
- Required correction: Preserve per-edition access results, identify original versus substitute explicitly, retain archived document identifiers, and minimize transient ad/tracking redirect query strings, including bentfish's impression identifiers.
- Required verification: Test historical and successor handling and audit the identity of alternate documents independently of HTTP status.

### A53-5: External retrieval failures

- Severity: External blocker
- Requirement: R-MEDIA-1
- Expected: Review substantive bodies of all 241 sources.
- Observed: The snapshot marked 29 entries as access gaps. Examples include an authentication page for boa-intro, a 404 for core-pucks, and repeated network errors for excluded-1. Canonical source coverage cannot be verified for these records.
- Evidence: Per-entry Chromium timestamps, result and response evidence, with retry observations on the RAM disk. The latest retry batch can change the count.
- Required correction: Preserve the final gap list and any provenance-supported public mirrors or saved originals. Leave inaccessible bodies unresolved. Continue independent work on verified media under the standing BLOCKED procedure.
- Required verification: Cross-check each remaining gap against its complete retry history and disallow any completeness claim for that source.

## Non-blocking findings

Seven supplemental Commons assets have file-level licence metadata. No public image files were added in the audited diff. Publication and visible attribution remain Media D checks.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| A canonical entry coverage | PASS | Ledger and content/entries | Independently compared all 241 IDs and checked uniqueness |
| A every substantive image and video | FAIL | Ledger, builder, raw HTML and PDF evidence | A53-1–3 reproducible counterexamples |
| A source body identification | FAIL | ffessm-vol0 and saved observations | A53-4 |
| A externally inaccessible bodies | BLOCKED | Per-entry access gaps | A53-5 |
| Gate 6 existing product behavior | PASS for diff scope | Planning, inventory and tooling only | Git status and changes since prior approval show no application code edits |
| B gate 2 full readiness | FAIL | A is the declared source inventory dependency | Video set and source decisions still require correction; work independent of external access gaps may continue |

## Unmapped requirements

None in the audited scope.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Parse ledger and compare IDs and uniqueness with content/entries | PASS | 241 distinct records; empty ID difference |
| Compare selected source assets and PDF figures with ledger | FAIL | A53-1–4 |
| Inspect Chromium retrieval results | PASS | Browser evidence substantiates external gaps; no zero-media inference permitted |
| git diff --check | PASS | No whitespace errors in tracked diff |
| Six application commands | NOT RUN | Inventory audit found independent content failures; no product implementation changed yet |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
