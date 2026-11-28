# Plan Guardian Audit

## Audit scope

- Audit type: Gate 1, plan completeness after revision. Gate 2, readiness before implementation.
- Milestone: W, coach whiteboard amendment only.
- Specification revision: `docs/SPEC.md` lines 197–223, R-BOARD-1–19 and optional S1/S2. Sources include D-5, the owner’s attachment, the original supervising assignment, the parent `AGENTS.md`, the W matrix and STATUS entries.
- Plan revision: 3, `docs/PLANS.md` lines 390–430, including all six parts and the rubric. Comparison points are report 92 at `ca1bd2e` and report 93 at `0e08e25`.
- Git revision: `7c94b07fea7173c1ef3b1eac5b2aa339f904fd47` on `feat/coach-whiteboard`. The audit assesses committed planning records. An untracked comparison script seen during inspection was excluded.

## Verdict

Verdict: FAIL

Gate 1 fails because obligations in the supervising assignment and D-5 still lack complete acceptance checks. Gate 2 fails because the proposed checks can accept transmission of board data, delivery from another branch and a court that occupies only a fraction of the available display. The revised Strike formation itself is feasible.

## Coverage summary

- Mandatory requirements: 19 registered, with one W criterion and one mandatory matrix row per ID. The partial rows below can carry the outstanding obligations.
- Fully traced: 14.
- Partially traced: 5, R-BOARD-2, 3, 12, 18 and 19.
- Missing: No registered ID lacks a row. Source obligations missing from the substantive mappings are identified below.
- Verified complete: 0. All 19 mandatory and both optional rows correctly say `NOT STARTED`.
- Failed: Both planning gates. Five criteria need amendments.
- Blocked: 0.

The owner’s formation, player selection, swaps, removal, iPad interaction and specified builder all have mandatory mappings. S1 and S2 retain their original priority after mandatory acceptance. The implementation order runs from the court and formation through inputs, roster, drawing, persistence, then final integration. The rubric retains its weights and score caps and explicitly requires a passing gate irrespective of score.

## Blocking findings

### W94-1: The privacy check still accepts state-dependent requests

- Severity: High.
- Requirement: R-BOARD-12, D-5 item 6, W93-6.
- Expected: Current and named boards stay on the viewer’s device. A request carrying just a moved coordinate must fail.
- Observed: AC-W-12 permits GETs to existing static modules with a variable `?v=…` or `?t=…` suffix. It does not require the value to match an independently known build value or check request headers for state. It also drops revision 2’s explicit assertion excluding the unique member name anywhere in the URL.
- Evidence: `docs/PLANS.md:421`. A request for the existing `src/main.tsx` with `?t=452`, where 452 is the edited coordinate, meets the stated method, origin, path and query checks. The statement that such requests therefore fail does not follow from the predicate.
- Required correction: After loading the production route and warming required static assets, require zero outbound requests during edit, save, load and export. Alternatively permit only independently identified requests with exact state-independent URLs and request data. Preserve the storage and round-trip cases. Include source inspection for the supervising brief’s explicit requirement that every storage access be guarded.
- Required verification: Show that an ordinary edit/save/load/export journey passes and that a recorded same-origin static request containing only the edited coordinate fails, including in an otherwise permitted version suffix.

### W94-2: Checking the branch only at completion loses the branch on which each part was committed

- Severity: Medium.
- Requirement: R-BOARD-18, W93-9.
- Expected: Work takes place on `feat/coach-whiteboard`. Report 93 required the checked-out branch to be recorded with the part commits.
- Observed: AC-W-18 checks the checkout at completion and tests whether six commits are ancestors of the final branch. The same results follow if the builder makes all six commits on another branch and later fast-forwards `feat/coach-whiteboard`.
- Evidence: `docs/PLANS.md:427`, `docs/TRACEABILITY.md:160`. Neither requires the branch output alongside each contemporary part receipt.
- Required correction: Record the current branch and resulting HEAD together at each part commit, using the existing command and delivery record. Keep the final local branch, ancestry, protected refs, gate order, screenshots, receipts, RAM-disk and no-push checks.
- Required verification: Compare each part’s contemporaneous branch/HEAD pair to its commit and receipt. A part recorded on a different branch must fail even if its commit is an ancestor at completion.

### W94-3: Display fit can pass with an undersized court

- Severity: Medium.
- Requirement: R-BOARD-3 and the supervising assignment’s first must-have, “The court as described, scaling to fill the screen.”
- Expected: The court scales into the available board area on iPad and desktop while the specified controls remain usable.
- Observed: AC-W-3 bounds the court from above and tests that it grows in presentation. A fixed-size court on a large tablet that grows by one pixel in presentation can pass these size assertions. No normal-mode check compares the rendered court to its available space. Keeping controls reachable and within the viewport is independently valuable.
- Evidence: `docs/SPEC.md:204` describes viewport fit. `docs/PLANS.md:412` measures containment, hit testing and relative presentation growth.
- Required correction: Map scaling into the mandatory row and define a binary geometry check against the board area remaining after controls and legend. Account for the court aspect ratio and intended margins.
- Required verification: At the specified tablet and desktop sizes, measure the rendered playing area in normal and presentation mode. A fixed undersized court with surplus space on both axes must fail.

### W94-4: Diagram provenance and public copy lack the brief’s acceptance checks

- Severity: Medium.
- Requirement: R-BOARD-2 and D-5, including the supervising assignment’s attribution and dimensions instructions.
- Expected: Public copy identifies the formation as the owner-supplied example, avoids publisher attribution and either omits physical court dimensions or cites the specified local rules entry.
- Observed: AC-W-2 now checks original construction and attachment exclusion. AC-W-16 checks the scale notice and unfinished copy. Neither criterion checks the attribution or dimensions obligations. A UI naming a publisher as the source of Strike could pass both.
- Evidence: `docs/DECISIONS.md:90`, D-5 item 2, `docs/PLANS.md:411` and `:425`, and the supervising brief’s diagram and process instructions. The 1000 × 600 internal SVG coordinate system is compatible with the brief.
- Required correction: Add these copy conditions to the mandatory specification/criterion and matrix evidence. The existing final copy review can perform the check.
- Required verification: Inspect shipped whiteboard copy and exported captions, if present. Record the owner-supplied description and absence of a publisher attribution. Check any stated physical dimensions against the specified entry, or confirm their omission.

### W94-5: The delivery records omit required handoff content and parts of the agent workflow

- Severity: Medium.
- Requirement: R-BOARD-18/19 and the supervising brief’s Process and Reporting sections.
- Expected: The assigned builder does the work and starts only guardian reviews with the specified review settings. Per-part messages contain the screenshot paths. The final handoff gives the branch and HEAD, all six command results with counts, audit reports and verdicts, unfinished work including optional items, and local opening instructions. Failures are reported with output.
- Observed: AC-W-18 requires a receipt and three files but does not require checking that the received message contains their paths. There is no acceptance check for the final handoff. AC-W-19 supplies implementation attribution and requires a separate Codex review, while the specified review configuration and delegation restriction have no verification step.
- Evidence: `docs/PLANS.md:398`, `:427–428`, `docs/TRACEABILITY.md:160–161`, and the original supervising assignment recovered from the implementation thread. A receipt for “part done” and three local images pass the present delivery check.
- Required correction: Extend the two process rows with the missing checks. Specify inspection of the delivered part messages and final handoff, and comparison of delegation records with the supervising brief. Reuse the existing records.
- Required verification: Check the six messages for the three corresponding paths, the final message for each requested field, and the delegation records for the assigned implementation role and prescribed independent reviews. Keep the existing implementation thread/model/effort and commit attribution checks.

## Non-blocking findings

### W94-6: The Strike oracle’s explanatory corner calculations are inaccurate

The nominal BL anchor `(208,291)` gives a head at `(230,291)`, goal-centre distance 230.176, and a centre-line offset of 9. It satisfies all normative bounds. The BL head distances at the four corners range from 227.079 to 233.309. BL at `y=288` fails the separate centre-line tolerance of 10. BR corner distances range from 127.098 to 134.172. Correct the explanatory ranges and distinguish the nominal witness from the intersection of the tolerances. W93-1 asked for one feasible reference-consistent fixture, which revision 3 supplies.

### Prior-finding closure

| Finding | Closure | Evidence or remaining condition |
|---|---|---|
| W93-1 | Closed | AC-W-4’s nominal BL anchor, head and arc checks hold together. W94-6 corrects the commentary. |
| W93-2 | Closed | D-5 restores the drawer at all widths. AC-W-3 tests use at 1180 and 820, the unchanged Tactical board sidebar, presentation and restoration. |
| W93-3 | Closed | AC-W-8 mutates position, depth, facing, labels, drawings, opposition, puck and roster before a full Strike reset. Short-squad and Blank cases remain. |
| W93-4 | Closed | AC-W-5 checks selection and controls following touchstart and a render while the contact remains held. Capture and click cancellation remain. |
| W93-5 | Closed | AC-W-6 checks each opposition depth’s B/M/S badge and accessible depth, green colour, O-number, rotation and named direction. |
| W93-6 | Partial | Paths and methods are restricted, but allowed suffix values can carry board data. W94-1. |
| W93-7 | Closed | AC-W-13 inspects the decoded download for court, edit and legend. Manual raster inspection covers the complete court, seven pairs and key. |
| W93-8 | Closed | AC-W-17 compares actual UI and offline results by project, file and full title and rejects disappearance, skipping or failure of a baseline pass. Existing skip and configuration protections remain. |
| W93-9 | Partial | Final branch and all six ancestry checks were added. Contemporaneous branch/commit records remain missing. W94-2. |
| W93-10 | Closed for plan | AC-W-19 names an independent comparison with implementation thread metadata and work products. The thread lookup confirms an implementation assignment and executed model. High effort and the eventual W commits must still be evidenced at implementation gates. |
| W93-11 | Closed | AC-W-2 requires review of Court.tsx, referenced assets and shipped output, alongside declarative geometry, raster checks and comparison to the owner’s image. |
| W93 introduction note | Closed | PLANS line 392 now includes R-BOARD-19. |

| Finding | Closure | Basis |
|---|---|---|
| W92-1 | Closed | R-BOARD-19, AC-W-19, matrix row and underlying run/commit comparison. |
| W92-2 | Closed | Independent geometry, feasible Strike witness, legend mapping and source/dist review. |
| W92-3 | Closed | Explicit transitions, preserved slot state, edited-roster reset, short squad and Blank. |
| W92-4 | Closed | Touch, pen, mouse, capture, continued movement, release and held-pointer selection. |
| W92-5 | Closed for the reported issue | Drawer, footer, fit, reachability, fullscreen fallback and restoration covered. W94-3 concerns the separate scale-to-fill obligation. |
| W92-6 | Closed, retained | Whole-state mutation inventory, Undo/Redo and divergent history. |
| W92-7 | Partial | Storage failures and round trips covered. W94-1 remains. |
| W92-8 | Closed | Functional download and decoded raster checks plus manual legend and court inspection. |
| W92-9 | Closed | Hit regions, independent keyboard/tap journeys, opposition cues, focus and axe. |
| W92-10 | Closed | Execution parity, collection and regression-diff checks. |
| W92-11 | Partial | Gate sequencing, ancestry and local delivery records improved. W94-2 and W94-5 affect part evidence. |
| W92-12 | Closed for the reported issue | Every registered ID has a row-specific prospective implementation, test/manual procedure and command. The remaining substantive coverage gaps are listed separately. |

## Acceptance-criteria results

These results assess the **plan**. Implementation files and tests in this table are planned deliverables.

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-1 | PASS | Route, links, lazy import and build checker | Navigation, existing Tactical board tests and initial gzip budget |
| AC-W-2 | FAIL | Court.tsx, referenced assets, shipped output | Geometry, originality and image exclusion covered. W94-4 |
| AC-W-3 | FAIL | Route layout, CSS, drawer, presentation | Five-size fit, selected controls, 390 journeys and drawer covered. W94-3 |
| AC-W-4 | PASS | `strikeBoard`, court, arrows and legend | Independent, feasible formation fixture and rendering checks |
| AC-W-5 | PASS | Pointer handlers and input CSS | Real Chromium touch/pen/mouse, capture, release, timing and scroll |
| AC-W-6 | PASS | Selection controls and state actions | Team and opposition cues, positions, facing and control changes |
| AC-W-7 | PASS | Squad dialog and member actions | Ten defaults, cap edits, deletion and reload |
| AC-W-8 | PASS | Assignments, bench, Reset and Blank | Whole-state and rendered-model checks |
| AC-W-9 | PASS | Opposition actions and control | Six-player cap, drag, removal |
| AC-W-10 | PASS | Puck handlers | Drag, arrow keys and tap placement |
| AC-W-11 | PASS | Drawing actions and history | Per-action equality, divergent edits, browser journeys |
| AC-W-12 | FAIL | Validation, guarded storage and saves | Round trips and four storage failures covered. W94-1 |
| AC-W-13 | PASS | PNG exporter | Download, independent pixel probes and raster checklist |
| AC-W-14 | PASS | Hit shapes, names, focus and controls | 44 px regions, keyboard/tap journeys and four-project axe |
| AC-W-15 | PASS | Precache and build check | Production offline route interaction and third-party request audit |
| AC-W-16 | PASS | Interface CSS and copy | Tokens, unfinished-copy checks, scale notice and manual copy review. Additional diagram-specific obligations assigned to R-BOARD-2 above |
| AC-W-17 | PASS | Test suites, runner config and comparison procedure | Baseline execution by identity, diff review and six required commands |
| AC-W-18 | FAIL | Git, screenshots, receipts and gate records | W94-2 and W94-5 |
| AC-W-19 | FAIL | Builder record, thread and commit list | Builder attribution is mapped. The separate agent-workflow check in W94-5 remains |

## Unmapped requirements

No mandatory ID is missing from TRACEABILITY. Incomplete mappings cover on-device privacy and guarded storage inspection, contemporaneous feature-branch evidence, scaling the court to fill its available area, diagram attribution and physical-dimension copy, and delivery and delegation verification. W94-1 through W94-5 identify the responsible rows and binary checks.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Git branch, refs, ancestry and committed diff | PASS | Feature HEAD `7c94b07`, baseline ancestor `2fba9f3`, protected refs `a6fc7ab` and `2fba9f3`. Committed additions since baseline are planning records, previous reports and baseline lists. |
| Inspect D-5, attachment, original assignment, SPEC, PLANS, STATUS and matrix | FAIL | W94-1 through W94-5. All 19 mandatory rows are present. |
| Evaluate nominal Strike fixture and corner distances | PASS | Feasible nominal formation. W94-6 records inaccurate explanatory numbers. |
| Inspect package scripts, CI and Playwright configurations | PASS | Desktop/mobile and offline entry points exist. Baseline tests contain conditional skips, supporting per-project outcome comparisons. |
| `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:ui`, `npm run test:offline` | NOT RUN | Gates 1 and 2 assess the plan before feature implementation. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
