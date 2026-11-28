# Plan Guardian Audit

## Audit scope

The independent `plan_guardian` rechecked gates 1 and 2 under the parent AGENTS.md, after revision of the plan and before milestone W. The audited commit is `0e08e259a77d6daa8d94c97b699c857352cc61ec` on `feat/coach-whiteboard`. The comparison point is report 92 at `ca1bd2e718914cfda5bbc6c31fab7ed8e6691830`.

The scope comprises the owner request in DECISIONS D-5, the supplied “1-3-2: Strike” image, the unchanged supervising brief as scoped in report 92, SPEC R-BOARD-1–19 and S1/S2, PLANS revision 2 including its rubric, the corresponding TRACEABILITY rows and the latest Coach whiteboard section of STATUS. The guardian inspected the image directly.

## Verdict

Verdict: FAIL

Gate 1 fails on incomplete verification and the reversal of a previously audited layout commitment. Gate 2 fails independently because no left-back coordinate can satisfy the proposed default-formation test. Recheck both gates on the corrected revision before beginning milestone W.

## Coverage summary

All 19 mandatory requirements have a stable ID, a milestone W assignment, a numbered acceptance criterion and a matrix row. Eight have sufficient acceptance checks. Eleven have incomplete or inconsistent checks. All 19 are correctly marked `NOT STARTED`. No implementation was verified. Both gates failed and neither was blocked. S1 and S2 retain their optional priority after mandatory acceptance.

| Owner obligation | Mandatory SPEC and TRACEABILITY IDs | Planned checks in W |
|---|---|---|
| Show the supplied formation | R-BOARD-2, 3, 4, 13 | Court, layout, independent Strike oracle and export |
| Pick, switch and remove players | R-BOARD-6, 7, 8 | Selection, roster edits, assignments, swaps, bench and off-board transitions |
| Operate the interactive board on an iPad | R-BOARD-3, 5, 6, 8–11, 14, 17 | Tablet fit, actual touch input, controls, movement, drawing and non-drag journeys |
| Use Opus 5.5 High agents to build it | R-BOARD-19 | Builder identity, role and effort. Evidence gap in W93-10 |

## Blocking findings

### W93-1. No BL position can pass the formation check

**High.** AC-W-4 (PLANS line 413) permits BL x from 202 to 208 and y from 289 to 295. The distance from (0, 300) is at most √(208² + 11²), or 208.29 units. The same criterion requires at least 213. In the attachment the front of the swimmer reaches the dashed arc.

**Required fix and verification.** Identify the anchor for the position and the point on the glyph that must reach the arc. Recalculate the bounds and show that one reference-consistent fixture satisfies all the BL checks together.

### W93-2. The landscape iPad drawer commitment was reversed

**High.** At the report-92 commit, D-5 item 8 specified a collapsed “Browse wiki” drawer on the whiteboard route, including at landscape iPad width. Revised D-5 and AC-W-3 require a fixed column above 900 px. STATUS line 467 explains the builder’s height rationale. W92-5 called for verification of the previous commitment.

**Required fix and verification.** Restore the route-specific drawer or record explicit acceptance of the change by the authority for the unchanged brief. Open and use the drawer at landscape and portrait tablet widths where required, and check normal, presentation and restored navigation. Retain the five-size fit and control checks.

### W93-3. Reset can pass with the wrong formation

**High.** The original AC-W-4 required Reset after changes to restore the default board. Revised AC-W-4 checks the initial formation. The Reset checks in AC-W-8 (PLANS line 417) cover roster assignment, puck, opposition and drawings count but could leave a player displaced, rotated or at the wrong depth.

**Required fix and verification.** Change coordinates, depths, facing, labels and drawings before Reset. Compare the entire restored board with the corrected independent Strike oracle, substituting the expected edited roster and assignments. Retain the short-squad and Blank cases.

### W93-4. The selection test permits a delayed response to touch

**Medium.** AC-W-5 (PLANS line 414) cancels clicks. A pointer handler that waits for a click-length timer before selecting would still pass. R-BOARD-5 requires selection without that delay.

**Required fix and verification.** Assert selection at a defined input boundary, for example after pointerdown and its render while the pointer is still held. Keep the capture, release, continued movement, pen, click cancellation, scroll and zoom checks.

### W93-5. Opposition depth controls can pass without updating the player

**Medium.** D-5 item 5 requires a depth badge for each player. AC-W-6 (PLANS line 415) checks the team badge and accessible-name changes. Its opposition checks establish the O-number and available controls but allow the badge and accessible depth to stay unchanged.

**Required fix and verification.** Select each opposition depth and check B/M/S and the accessible depth while the swimmer remains green and retains its O-number. Operate its facing control and check the resulting orientation.

### W93-6. The privacy test permits board data to reach the server

**High.** D-5 item 6 requires on-device data. A same-origin `GET /board?x=452&y=294` satisfies AC-W-12 (PLANS line 421) because the URL omits the test member’s name.

**Required fix and verification.** After the route assets load, require edits, save, load and export to trigger zero outbound requests, or allow only identified static requests whose URLs and payloads are independent of board state. A request containing just coordinates must fail the check.

### W93-7. The downloaded PNG can omit the court and all three arrow symbols

**High.** AC-W-13 (PLANS line 422) checks the decoded image for the puck, moved swimmer, four player colors, non-background pixels on label rows and an empty border. An export missing the court outline and all three arrow legend symbols can pass. The guardian’s planned raster inspection specifies legend text only.

**Required fix and verification.** Check the downloaded raster for court geometry, the known edit, all seven symbol/label pairs and the complete position key. A manual checklist on the saved raster alongside the automated download test suffices. Omitting the outline or any arrow symbol must fail.

### W93-8. Collected test titles and total counts do not prove execution parity

**High.** AC-W-17 (PLANS line 426) compares collection by title and records aggregate counts. The baseline already contains runtime skip conditions in tests/playbook.spec.ts line 101 and tests/ui.spec.ts line 104. An unchanged condition can begin skipping a previously executed case while its title remains in the list.

**Required fix and verification.** Compare baseline and candidate outcomes by test identity and project, including offline projects. Fail if a previously executed case is absent, skipped or unexpectedly fails. Preserve legitimate baseline skips, the six commands, assertion review and configuration restrictions.

### W93-9. Delivery checks omit the checked-out feature branch

**Medium.** AC-W-18 (PLANS line 427) and TRACEABILITY line 160 check ancestry, protected refs and the absence of a remote feature ref. A different local branch based on the same commit can satisfy all three. R-BOARD-18 requires work on `feat/coach-whiteboard`.

**Required fix and verification.** Record the checked-out local branch with the part commits and verify that all six commits belong to the feature branch history. Retain gate and receipt ordering, screenshot sets, no-push log and RAM-disk checks.

### W93-10. Builder settings are not tied to the run that produces W

**High.** R-BOARD-19 and AC-W-19 now specify the implementation role, model and effort. TRACEABILITY line 161 checks only the statement at STATUS line 469. Inherited settings and available options reported by `orchestrator_capabilities` do not identify the implementation run that produced the work.

**Required fix and verification.** At implementation time, record a run identifier or equivalent receipt, resolved model and effort, implementation assignment and work produced. Compare that underlying evidence with STATUS. At gates 1–2 only the future verification procedure is required.

### W93-11. Visual similarity and file hashes do not establish original SVG construction

**Medium.** D-5 requires original vector construction. AC-W-2 (PLANS line 411) compares appearance, checks for an exact attachment hash and restricts new raster files in two directories. Those checks can miss a copy embedded in an SVG or mechanically traced paths beneath the expected geometry.

**Required fix and verification.** Include review of Court.tsx, its referenced assets and the shipped whiteboard assets against D-5’s original-construction and attachment-exclusion requirements. Retain the geometry and visual checks.

## Non-blocking findings

PLANS line 392 still gives the mandatory range as R-BOARD-1–18. Update the introduction to include R-BOARD-19 when revising the plan. The matrix already has the row.

### Report 92 closure table

| Finding | Closure | Evidence and outstanding fix |
|---|---|---|
| W92-1 | Partial | R-BOARD-19 and AC-W-19 supply the missing mapping. W93-10 covers actual builder attribution. |
| W92-2 | Partial | Court, glyphs, legend semantics and formation now have independent expectations. W93-1 and W93-11 remain. |
| W92-3 | Partial | AC-W-6/8 distinguish label edits, assignments, swaps, bench and off-board paths, and Blank. W93-3 covers Reset. |
| W92-4 | Partial | Input types, capture, continued movement and release have checks. W93-4 covers selection timing. |
| W92-5 | Partial | Fit, selected controls, 390 px journeys and fullscreen fallback are covered. W93-2 covers the changed drawer behavior. |
| W92-6 | Closed | AC-W-11 inventories mutations and exclusions and checks full-state Undo/Redo, divergent edits and browser journeys. |
| W92-7 | Partial | Round trips, corruption and storage-method failures are covered. W93-6 covers same-origin transmission. |
| W92-8 | Partial | AC-W-13 decodes the downloaded PNG and checks an edit. W93-7 covers missing rendered content. |
| W92-9 | Partial | AC-W-14 covers hit regions, separate input journeys, focus and axe. W93-5 covers opposition cues. |
| W92-10 | Partial | Baseline collection, test diffs, scripts and configs are checked. W93-8 covers runtime outcomes. |
| W92-11 | Partial | PASS ordering, screenshot sets, receipts, protected refs, no-push log and temporary locations are covered. W93-9 covers the local feature branch. |
| W92-12 | Partial | All 19 mandatory rows have specific planned evidence, including offline and process checks. The builder row still needs the evidence in W93-10. |

## Acceptance-criteria results

Each row assesses the plan. Its implementation and test evidence are prospective.

| Criterion | Result | Planned implementation | Planned test or manual verification |
|---|---|---|---|
| AC-W-1 | PASS | Route, navigation, lazy chunk | UI links, Tactical board regressions, build budget |
| AC-W-2 | FAIL | Court and glyph SVG | Geometry, image hash and visual comparison. W93-11 |
| AC-W-3 | FAIL | Layout and presentation | Responsive and fullscreen journeys. W93-2 |
| AC-W-4 | FAIL | Strike state and SVG | Independent formation oracle and Reset. W93-1/3 |
| AC-W-5 | FAIL | Pointer handlers and court CSS | CDP touch/pen and mouse. W93-4 |
| AC-W-6 | FAIL | Controls and glyphs | Depth, facing and assignment. W93-5 |
| AC-W-7 | PASS | Squad state and dialog | Default names, squad edits, caps and reload |
| AC-W-8 | FAIL | Roster actions and Reset | Whole-state and browser transitions. W93-3 |
| AC-W-9 | PASS | Opposition actions | Add to six, disable, drag and remove |
| AC-W-10 | PASS | Puck controls | Drag, arrow keys and tap placement |
| AC-W-11 | PASS | Drawings and history | Per-action whole-state Undo/Redo and browser journeys |
| AC-W-12 | FAIL | Serialization, validation and storage | Round trips, failures and requests. W93-6 |
| AC-W-13 | FAIL | PNG exporter | Download, decoding and inspection. W93-7 |
| AC-W-14 | PASS | Hit shapes, controls, focus and names | Keyboard-only and tap-only journeys, targets and four-project axe |
| AC-W-15 | PASS | Precache and offline route | Production build, offline interaction and third-party requests |
| AC-W-16 | PASS | Site tokens and interface copy | Copy/token checks and guardian review |
| AC-W-17 | FAIL | Tests and runner configuration | Collection, diff review and six commands. W93-8 |
| AC-W-18 | FAIL | Git and delivery records | Scope, sequence, refs, receipts and screenshots. W93-9 |
| AC-W-19 | FAIL | Builder record | STATUS inspection. W93-10 |

## Unmapped requirements

Every mandatory SPEC ID has a W row. The blocking findings identify the source obligations whose checks remain incomplete, contradictory or weakened.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Git branch, HEAD and protected refs | PASS | Audited feature HEAD above. Protected tips main `a6fc7ab` and feat/embedded-wiki `2fba9f3`. |
| Compare committed changes since report 92 | PASS | Five planning/decision records and report 92. The diff shows the D-5 item 8 change. |
| Inspect the owner attachment, prior findings, SPEC, PLANS, TRACEABILITY and STATUS | FAIL | W93-1 through W93-11 and the closure table. |
| Evaluate simultaneous BL constraints | FAIL | Upper bound 208.29 versus required minimum 213. |
| Inspect scripts, Playwright projects, baseline tests, CI and offline build path | PASS | Desktop/mobile and offline projects and existing conditional skips identified. |
| `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:ui`, `npm run test:offline` | NOT RUN | Pre-implementation plan and readiness audit. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
