# Plan Guardian Audit

## Audit scope

- Audit type: Independent gate 1 (material plan change) and gate 6 (preservation of approved requirements) under the workspace AGENTS.md protocol.
- Milestone: W, coach whiteboard. Same plan amendment as report 98.
- Specification revision: R-BOARD-20, read against D-5 item 8 and the five supervisor requests recorded in STATUS line 487.
- Plan revision: 8, compared with revision 7 at `e681724` and the revision 6 PASS in report 97 at `4ce1c7e`. The last STATUS entry records the changed label metric and pool measurements.
- Git revision: `fd97885bf602296d286602d551ad5369d86b8e41` on `feat/coach-whiteboard`. All document comparisons use committed content.

## Verdict

Verdict: FAIL

All four findings from report 98 are closed. Each feedback item now has a measurable criterion and a mandatory matrix row. Two issues prevent approval of revision 8. AC-W-20 prescribes an incorrect status immediately after a successful selection, and AC-W-4 relaxes the default position-label distance bound under the prior interpretation explicitly recorded by the author.

## Coverage summary

| Mandatory W requirements | Fully traced and consistent | Mapped with an open finding | Missing rows | Verified complete at these gates | Failed plan mappings | Blocked |
|---:|---:|---:|---:|---:|---:|---:|
| 20 | 18 | 2 | 0 | 0 | 2 | 0 |

**Report 98 closure**

| Finding | Disposition | Decisive planning evidence at the audited commit |
|---|---|---|
| W98-1 | Closed | SPEC line 222 requires containment and first-use dismissal, PLANS line 439 names the toolbar and first-use events, and TRACEABILITY line 162 names the hint test. A permanent standalone hint fails. W99-1 concerns the replacement text. |
| W98-2 | Closed | At 820×1180, 90% of viewport width means a pool at least 738 CSS px wide with the default legend shown and also with it hidden. A 640 px pool fails. In Present, both legend states require the stage to reach the viewport edges and abut the visible controls within stated tolerances, the drawing to fill 97% on one axis, viewport-relative pool-width floors, and no scrolling (PLANS lines 412, 439). |
| W98-3 | Closed | F moves from (457,295) to (382,262), about 82 units. Its caption centre must move at least 50 units, so zero displacement fails even in empty space. The test checks every caption after dragging and again after ML turns 90°, including distance to ML's rotated swimmer and clearance from its badge (PLANS line 442). |
| W98-4 | Closed | PLANS line 392 includes R-BOARD-1 through 20 and separately identifies the two optional items. |

**Supervisor feedback trace**

| STATUS line 487 item | Binary acceptance criterion | Mandatory traceability row |
|---|---|---|
| 1. Gain usable court area on tablet and fill the screen in Present | AC-W-20 caps header height at 60 px and heading offset at 110 px, checks route-specific search visibility and the shared breadcrumb row, tests hint containment and dismissal, and toggles the default-visible legend. At 1180×820, normal pool minima are 625.4 px shown and 708 px hidden, both above the reported 580 px. Both presentation legend states have stage-edge, fill, pool-width and no-scroll checks. AC-W-3 preserves fit and restore. | R-BOARD-20, supported by R-BOARD-3. W99-1 affects the first-use transition. |
| 2. Read names at arm's length and distinguish positions | AC-W-21 measures on-screen font size for water and bench names. At five sizes the minima are 12 CSS px in normal and 14 CSS px in Present, with a strict increase at the same viewport and legend state. Position labels must be at least 1.3 times the name size. Mobile has its own visible-label and accessible-name checks. | R-BOARD-20 |
| 3. Eliminate BR/BL collisions and keep captions attached | AC-W-23 checks rendered text against other glyphs, badges, captions and the puck across seven sizes, both modes and both legend states. The reproducible drag and turn have separate checkpoints. | R-BOARD-20. R-BOARD-4 governs the existing default-label guarantee in W99-2. |
| 4. Measure hit areas | AC-W-22 measures 44×44 CSS px for team, opposition, puck and bench targets, and 44 px across drawn arrows at seven viewports in both modes. Centre taps and nearest-centre selection are specified. | R-BOARD-20, supported by R-BOARD-14 |
| 5. Grow the default portrait court | AC-W-20 measures the pool itself against 820 px of viewport width. Its 738 px default minimum excludes the reported portrait layout. The 768×1024 case has separate 82% shown and 90% hidden minima. | R-BOARD-20 |

## Blocking findings

### W99-1. First selection must not report “Nothing selected.”

- Severity: Blocking, gate 1.
- Requirement: R-BOARD-20 first-use dismissal, together with R-BOARD-5 and R-BOARD-6 selection behavior.
- Expected: The hint disappears on first use. Selecting F exposes F's controls and accurately represents the current selection.
- Observed: AC-W-20 says that after the first selection **or** tool change the hint is replaced by “Nothing selected.” Starting with a fresh board and selecting F triggers this rule while F is selected. A literal test would demand a false status. A test that waits until deselection to check that text would exercise a different transition.
- Evidence: PLANS lines 414–415 require immediate selection and selected-player controls. Line 439 unconditionally specifies the replacement status. SPEC line 222 requires dismissal only.
- Required correction: Qualify the empty-selection message by actual selection state. Keep the first-use dismissal, toolbar containment and reserved-height checks.
- Required verification: Specify separate assertions for first selecting F (hint gone, F controls visible, no empty-selection status) and returning to an empty selection (hint stays gone, idle status shown). Also cover first use by tool change.

### W99-2. Segment distance weakens the approved default position-label bound

- Severity: Blocking, gate 6.
- Requirement: Preservation of AC-W-4's default label proximity while satisfying R-BOARD-20 collision avoidance and legibility.
- Expected: A placement that fails the previously enforced anchor-distance bound should still fail the default formation check unless that trade-off is explicitly accepted.
- Observed: Revision 6 said “within 45 units of its piece” without naming the geometric primitive. STATUS line 489 explicitly identifies the previous reference as the anchor point. The new reference extends from the fins (−40) to the stick (+34). For a right-facing swimmer, a text box whose nearest point is (+64,0) relative to the anchor is 64 units from the anchor but only 30 from the stick. It fails the former metric and passes the replacement. Group ownership, collision checks and the drag-displacement test measure other properties and do not exclude that default placement.
- Evidence: Compare PLANS lines 407 and 413 with the AC-W-4 wording approved at `4ce1c7e`, report 98 W98-3's retention of the existing bound, and STATUS line 489's explanation. The supervisor requested larger text and clearance, without specifying a relaxation of default position-label proximity.
- Required correction: Retain an explicit 45-unit anchor-distance check for default position codes alongside the segment and movement checks. Alternatively, record explicit acceptance of the broader permitted range as a change to the approved criterion. The stated collision rationale explains the motivation but does not demonstrate an incompatibility or establish that the two measurements are equivalent.
- Required verification: Define the label measurement point or text-box distance for the default check and evaluate the counterexample against both metrics. If retaining the original guarantee, the default check must reject it. Keep the larger type, collision and motion assertions cumulative.

## Non-blocking findings

None beyond the closed items in the report 98 table.

## Acceptance-criteria results

These results concern the planned evidence and verification procedures.

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-1–3, AC-W-5–19 | PASS, preservation | Existing row locations and planned deliverables retained | The criteria retain the approved wording. Drawer access and restore, immediate selection, exported legend and attribution, 44 px controls and regression checks remain binding. |
| AC-W-4 | FAIL, gate 6 | Planned strikeBoard and Court.tsx, row 4 | Default formation literal-oracle and UI tests must resolve W99-2. The formation coordinates, relations, depth, arrows and legend remain intact. |
| AC-W-20 | FAIL, gate 1 | Planned route CSS, whiteboard layout and legend toggle, rows 3 and 20 | Named browser checks close W98-1 and W98-2. The selected-state expectation still requires correction under W99-1. |
| AC-W-21 | PASS | Planned Court.tsx scale-aware text, row 20 | Rendered name and position sizes and the matched Present comparison are binary. |
| AC-W-22 | PASS | Planned court hit shapes, rows 14 and 20 | Planned whiteboard.spec.ts measurements cover every listed target, size and mode. |
| AC-W-23 | PASS for R-BOARD-20 | Planned labels.ts and Court.tsx, row 20 | The crowded gesture, displacement, post-rotation clearance and default collision checks close W98-3. |

## Unmapped requirements

None. R-BOARD-4 and R-BOARD-20 each have an identifiable row and an open acceptance issue.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Check HEAD, branch and ancestry with Git | PASS | Revision 6 is an ancestor of revision 7, which is an ancestor of the audited HEAD. |
| Compare committed AC text and matrix inventory | PASS | Of the 19 approved numbered criteria, only AC-W-4 changes. All 20 mandatory specification IDs have unique nine-field mandatory W rows. Row 20 names AC-W-20 through 23, planned implementation and UI tests, the command and IN PROGRESS status. |
| Read last two STATUS entries against SPEC, PLANS, D-5 and TRACEABILITY | PASS for coverage | All five verbal requests appear in the mapping above. The reported normal-mode fractions clear the stated floors at all five sizes, including 0.94 shown/hidden at 820×1180. These are recorded measurements, not independently verified implementation results. |
| Check first-selection state and compare anchor and segment acceptance sets | FAIL | W99-1 gives a first-use state with an incorrect required message. W99-2 gives an explicit placement admitted by the new metric. |
| git diff --check e681724 fd97885 | PASS | No whitespace diagnostics. |
| Product commands | NOT RUN | This review covers the plan only. The matrix specifies npm run test:ui for row 20 and npm test plus npm run test:ui for row 4. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
