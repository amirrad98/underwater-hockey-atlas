# Plan Guardian Audit

## Audit scope

The independent `plan_guardian` audited gate 1 after the whiteboard plan amendment and gate 2 before the start of milestone W. The audited commit is `ca1bd2e718914cfda5bbc6c31fab7ed8e6691830` on `feat/coach-whiteboard`, with parent `2fba9f3616e70fae91047cee87631e6926f565c6`.

The audit covers the owner’s request and attached “1-3-2: Strike” diagram, the supervising brief, DECISIONS D-5, SPEC lines 197–222, PLANS lines 390–427 including the rubric, TRACEABILITY lines 143–162 and STATUS lines 461–463. The parent AGENTS.md supplies the gate and traceability rules. The evidence below assesses the plan at this commit.

## Verdict

Verdict: FAIL

Gate 1 fails because an explicit owner instruction lacks a mandatory requirement, acceptance criterion and traceability row. Gate 2 fails because the proposed acceptance checks allow several incorrect board behaviors to pass. Return the amended plan to the guardian for both gates before starting W.

## Coverage summary

The matrix has 18 mandatory W rows and two optional W rows, all correctly marked `NOT STARTED`. Six numbered criteria have sufficient substantive coverage and twelve have gaps. All eighteen rows also need more precise planned evidence references under W92-12. The owner’s instruction concerning the build agents is an additional unmapped obligation. No implementation requirement was verified. Both gates failed and neither was blocked.

## Blocking findings

### W92-1. The owner’s implementation-agent instruction ends at the quotation

**Critical.** D-5 explicitly requests “Use Opus 5.5 High agents to build” the feature. SPEC repeats the quotation, but R-BOARD-18, AC-W-18 and the process row omit the model, effort and builder role. An earlier model rating concerns different work. See DECISIONS line 88, SPEC lines 199 and 220, PLANS line 425 and TRACEABILITY line 160.

**Required fix and verification.** Give the instruction a stable W mapping, either separately or under R-BOARD-18. Require implementation run metadata identifying the builder role, Opus 5.5 model and High effort. Record a genuine availability blocker or an owner-authorized change if applicable. The independent guardian has a separate audit role.

### W92-2. Court and formation tests can pass with a visibly different diagram

**High.** R-BOARD-2/4/11 require an original rendition of the attached formation. AC-W-2 counts named elements. AC-W-4 partly checks output against coordinates from the implementation itself. The reference shows an attack arrow pointing right above the left end, centred goal bars, a red puck at the centre-line intersection, four swimmer appearances, and three distinct arrow patterns paired with legend text. The criteria permit incorrect geometry, invisible or reversed symbols, or identical strokes bearing different style IDs. See PLANS lines 409 and 411.

**Required fix and verification.** Define expected geometry and player relationships independently of the default-state constants. Check rendered shapes, positions, orientation, colour and stroke patterns against the reference. Require each of the seven symbols to match its label and each of the six position codes to match its meaning. Review the original vector construction and the shipped assets for exclusion of the attachment.

### W92-3. Roster operations lack distinct and complete state transitions

**High.** D-5 decisions 3–4 distinguish a position from its assigned member. AC-W-8 allows either destination for both Send to bench and Remove. AC-W-6 accepts the presence of a position selector whose value might never change. AC-W-4 would pass Blank court with the puck displaced or members still off board, and Reset could discard renames. See PLANS lines 411, 413 and 415.

**Required fix and verification.** Define before/after state for editing or clearing a position, assigning an already-assigned member, water–water swaps, both water–bench substitution paths, removal and return. Assert the identities of both members and preservation of position slots. Send to bench must put the member in the visible bench. Remove must leave the member off board and available in the squad. Test Reset with an edited roster, including fewer than six members, and assert roster preservation and assignment in list order. Test Blank with a moved puck and populated board, then assert a centred puck, empty pool and drawings, and every squad member on the bench.

### W92-4. Touch and mouse movement do not establish Pointer Events, capture or pen support

**High.** R-BOARD-5 requires capture of the active pointer and selection without waiting for a click. AC-W-5 checks movement and CSS even if pen input fails, capture never occurs, or selection depends on a delayed click. See SPEC line 207 and PLANS line 412.

**Required fix and verification.** Retain the specified Chromium touch and mouse journeys. Exercise a pen pointer, verify selection before click, observe capture of the active pointer, continue dragging after leaving the original piece, and verify release and final coordinates. Keep the existing clamp, bench, scroll and zoom assertions.

### W92-5. Fit, navigation and presentation checks omit reachable controls

**High.** R-BOARD-3 requires every control to remain reachable at 390 px. AC-W-3 only requires toolbar reachability there. A container inside the viewport can still clip its controls. D-5 decision 8 also calls for the route-specific footer and Browse wiki drawer behavior and a fullscreen request when available. Restoring the sidebar to visible after presentation can conflict with its normally collapsed state. See DECISIONS line 101 and PLANS line 410.

**Required fix and verification.** Specify normal and presentation states, including the ≥700 px footer and drawer behavior, fullscreen request when supported, continued operation when unavailable, and restoration of the prior layout by either exit path. Operate the actual selection controls and dialogs at 390. Check viewport fit and actionable controls at 1180×820, 1024×768, 820×1180, 768×1024 and 1440×1000, including presentation mode.

### W92-6. The history test samples only part of “every board action”

**High.** AC-W-11 lists moves, depth, swaps, opposition and drawings. Facing, position, assignment, substitution, sending to bench, removal, Reset and Blank can escape the history checks. See SPEC line 213 and PLANS line 418.

**Required fix and verification.** Inventory board mutations and the roster state each changes. Define the history boundary for operations outside the board. Compare complete state before a mutation, after it, after Undo and after Redo for each action. Check divergent edits after Undo and exercise representative roster and drawing operations in the browser.

### W92-7. Local persistence can lose board state or fail during a write

**High.** AC-W-12 tests a throwing storage getter but misses failures from methods on a successfully acquired storage object. Its reload scenario checks three fields. D-5 decision 6 also requires board data to stay on the viewer’s device. A zero-third-party-request check still permits a same-origin upload. See DECISIONS line 99 and PLANS lines 419 and 422.

**Required fix and verification.** Compare complete current and named board round trips using edited members, water/bench/off-board membership, orientation, puck, opposition and drawings. Exercise corrupt current and named records and failures on read, write and deletion. Require continued editing, the specified recovery notice where applicable, and observation that save/edit actions transmit no roster or board data.

### W92-8. The legend is checked in the source SVG instead of the downloaded PNG

**High.** AC-W-13 checks a signature, decoded width and text in the intermediate SVG. A valid blank image or a cropped legend passes. See SPEC line 215 and PLANS line 420.

**Required fix and verification.** Decode the downloaded PNG. Check the rendered court and a known board edit, plus all legend symbols and labels inside the image bounds. Use a deterministic rendered fixture or an explicit inspection of the downloaded raster paired with the functional export test.

### W92-9. Interactive hit targets and input alternatives lack complete coverage

**High.** AC-W-14 measures buttons, selects and inputs only. An interactive SVG piece, puck or bench member can still have a tiny hit region. The proposed keyboard-only journey includes a tap and focus is checked on a single piece. AC-W-6 omits the specific B/M/S mapping and opposition number cue. See DECISIONS lines 98 and 100, SPEC lines 208 and 216, and PLANS lines 413 and 421.

**Required fix and verification.** Identify all actionable controls and check their effective 44×44 CSS-pixel hit regions. Define appropriate names for each piece type, including position, member and depth on team players, and verify glyph badges and visible keyboard focus. Separate an actual keyboard-only journey from a tap-without-drag journey. Cover substitution, puck placement, arrows and erasing, preserving D-5’s freehand exception. Retain axe checks across the planned projects, dialogs, selected state and presentation mode.

### W92-10. An additions-only test diff permits regression coverage to disappear

**High.** An added skip or early return satisfies AC-W-17’s diff rule. Playwright configuration or package-script changes outside the test directory can also exclude existing cases. See SPEC line 219, PLANS lines 396 and 424, the Playwright configurations, package manifest and CI workflow.

**Required fix and verification.** Compare test collection and execution against baseline `2fba9f3` by project. Inspect changes to assertions, skips, filters and test commands. Restrict only the two new iPad touch projects to the whiteboard spec. Map all required model and browser cases to the named commands and require all six commands to pass with equivalent or stronger existing coverage.

### W92-11. Report existence cannot establish gate approval or correct ordering

**High.** This FAIL report would satisfy AC-W-18’s report-existence check. Local branch history alone cannot show whether a push occurred, and screenshots alone do not show that a part’s progress receipt reached the owner thread. The rubric’s score caps do not enforce the gate sequence. See SPEC line 220 and PLANS lines 398–404 and 425–427.

**Required fix and verification.** Require an applicable independent PASS on the right scope and revision before each dependent action. Record the original protected refs, feature-branch ancestry, local-only delivery evidence, per-part commit, screenshot set and progress receipt. Identify the specified temporary-output locations. Use local action/delivery records for the no-push check and verify sequence against the commits. Make clear that a rubric score cannot override a failed mandatory gate. Require each report when its gate is reached.

### W92-12. Matrix evidence references do not identify how individual rows will be proved

**High.** All eighteen implementation cells say “not started” and the same two test files appear on every row. The W plan identifies distinct paths. The offline row omits the offline test and production build checker from its evidence cells, while the process row points to model and UI tests for facts about Git, delivery and audits. See PLANS line 396 and TRACEABILITY lines 143–160.

**Required fix and verification.** Keep the honest status and label prospective evidence as planned. Map each row to its relevant implementation location, named test or manual procedure, and verification command. Include the new owner-instruction mapping. Walk each source obligation through its W criterion to the check that can actually fail when the obligation is unmet. Actual evidence belongs at the implementation gates.

## Non-blocking findings

The six delivery parts have a workable order. The plan names both requested iPad touch projects, desktop and mobile. Share links and numbered frames are correctly recorded as optional and sequenced after all mandatory criteria pass.

## Acceptance-criteria results

These results assess the substantive criteria. W92-12 applies separately to the traceability evidence columns. The implementation and test references below are prospective.

| Criterion ID | Result | Planned implementation | Planned verification or gap |
|---|---|---|---|
| AC-W-1 | PASS | Route, navigation, Tactical board link, build checker | Title, links, lazy chunk, home budget and existing Tactical board tests |
| AC-W-2 | FAIL | Court and swimmer SVG | Rendered geometry and legend semantics, W92-2 |
| AC-W-3 | FAIL | Route, shell, presentation and CSS | Reachability and mode transitions, W92-5 |
| AC-W-4 | FAIL | Default state and court | Independent formation oracle, Reset and Blank, W92-2/3 |
| AC-W-5 | FAIL | Pointer handlers | Capture, pen and selection timing, W92-4 |
| AC-W-6 | FAIL | Control bar, state and glyphs | Position edits and depth/identity cues, W92-3/9 |
| AC-W-7 | PASS | Squad model and dialog | Ten named defaults, six water/four bench and persistent squad edits |
| AC-W-8 | FAIL | Assignments and bench | Exact identities, positions and destinations, W92-3 |
| AC-W-9 | PASS | Opposition and court | Add to six, disable at limit, drag and remove |
| AC-W-10 | PASS | Puck input | Drag and arrow-key movement |
| AC-W-11 | FAIL | Drawings and history | Rendered arrow styles and full mutation inventory, W92-2/6 |
| AC-W-12 | FAIL | Serialization and storage | Method failures and complete round trips, W92-7 |
| AC-W-13 | FAIL | PNG exporter | Legend and board in final raster, W92-8 |
| AC-W-14 | FAIL | Interactive controls, names and CSS | Hit regions, focus and separate input journeys, W92-9 |
| AC-W-15 | PASS | Precache and offline route | Production JS/CSS precache, offline interaction, zero third-party requests |
| AC-W-16 | PASS | CSS and interface copy | Site tokens, prohibited text examples and scale notice. Inspect other unfinished copy at completion. |
| AC-W-17 | FAIL | Tests and runner configuration | Executed baseline regression coverage, W92-10 |
| AC-W-18 | FAIL | Git, agent and delivery records | Builder settings, PASS/order, local-only work and receipts, W92-1/11 |

## Unmapped requirements

The explicit build-agent model and effort lack a W mapping. W92-2 through W92-11 identify partial mappings, and W92-12 identifies the shared evidence issue. The two should-have rows match the supplied priority.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Git revision, branch, parent and protected refs | PASS | Audited feature HEAD as recorded above. Parent and embedded-wiki tip were `2fba9f3`, main tip `a6fc7ab`. |
| `git show --stat --oneline HEAD` | PASS | The audited commit changed only DECISIONS, SPEC, PLANS, TRACEABILITY and STATUS. |
| Compare owner attachment and request with spec, plan, matrix and latest status | FAIL | W92-1 through W92-12. The reference image was inspected directly. |
| Inspect package scripts, UI/offline Playwright configs and CI | PASS | Existing desktop/mobile projects and command entry points identified. |
| `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:ui`, `npm run test:offline` | NOT RUN | Gates 1–2 audit the plan before whiteboard implementation. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
