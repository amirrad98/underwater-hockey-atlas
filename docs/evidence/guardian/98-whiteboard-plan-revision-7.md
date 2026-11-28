# Plan Guardian Audit

## Audit scope

- Audit type: AGENTS.md gates 1 and 6, plan completeness and preservation of approved requirements.
- Milestone: W, coach whiteboard amendment.
- Specification revision: R-BOARD-20 and amended D-5 item 8, read against the five numbered requests in the last STATUS entry at the audited commit.
- Plan revision: 7, compared with the revision 6 PASS in guardian report 97 at `4ce1c7e`.
- Git revision: `e68172450f7ce6a364429c8d2ad52904614f1fc2` on `feat/coach-whiteboard`. The amendment diff is relative to part 1 at `3432a2df3ef99c026f93c1c2d6dae55ac76dd34e`. Findings concern the committed plan. Implementation and current working-tree edits are outside these gates.

## Verdict

Verdict: FAIL

The amendment preserves the approved navigation and fit obligations. Its proposed checks can still pass with a permanent standalone hint, the reported portrait court size, an undersized presentation stage, or a caption left behind after a drag.

## Coverage summary

| Mandatory W requirements | Fully traced | Partially traced | Missing rows | Verified complete at these gates | Failed plan mappings | External blockers |
|---:|---:|---:|---:|---:|---:|---:|
| 20 | 19 | 1 | 0 | 0 | 1 | 0 |

TRACEABILITY lines 143–164 contain one nine-field row per mandatory ID 1–20 and separate optional rows S1/S2. Row 20 names all four new criteria, milestone W, planned implementation and UI tests, the command, and status IN PROGRESS. The outstanding gaps are within that row's coverage.

## Blocking findings

### W98-1. The hint has no acceptance criterion

- Severity: Blocking.
- Requirement: STATUS line 487, feedback item 1, asks for the hint inside the toolbar or dismissed after first use.
- Expected: A verifier can distinguish either accepted behavior from a persistently visible, standalone hint.
- Observed: The feedback appears in STATUS, but R-BOARD-20, D-5 item 8 and AC-W-20 omit the hint behavior. Header height and heading position can both pass with a hint consuming its own row beneath the heading.
- Evidence: SPEC line 222, DECISIONS line 101, PLANS line 439, TRACEABILITY line 162.
- Required correction: Record the hint behavior under R-BOARD-20, include it in AC-W-20, and identify its UI check in the matrix. Preserve the required scale notice and attribution in AC-W-16.
- Required verification: In the planned browser test, check toolbar containment or exercise the specified first use and assert that the standalone hint disappears. A persistent separate row must fail.

### W98-2. Court-size checks admit the reported portrait defect and an undersized presentation stage

- Severity: Blocking.
- Requirement: Feedback items 1 and 5 require the court to use the available screen in presentation and to grow in the reported 820×1180 portrait layout.
- Expected: The normal, initially shown legend state must improve on the reported portrait layout. Presentation fill must be measurable against the space actually available in the viewport.
- Observed: With the legend shown, 75% of 820 is 615 CSS px. A 640 px pool passes even though the supervisor identified a court of about that width as undersized. The hidden-state 85% threshold tests a different state. In presentation, AC-W-3 measures 97% of either dimension of the assigned stage and requires only that stage area increase. It can pass when the stage itself leaves avoidable viewport space unused. AC-W-20 adds a viewport-relative presentation floor only with the legend hidden.
- Evidence: STATUS line 487, PLANS lines 412 and 439. Neither check compares the stage with the available viewport rectangle after accounting for visible controls.
- Required correction: Define a comparable pool measurement and a default portrait target that rejects the reported layout. Define presentation fill for both legend states using the usable viewport, visible controls and the drawing's aspect ratio.
- Required verification: The planned viewport test must reject the reported portrait geometry and a presentation stage that fills its own assigned box but leaves avoidable space around it. Legitimate aspect-ratio margins may pass.

### W98-3. The drag check can pass with the caption left at its previous location

- Severity: Blocking.
- Requirement: Feedback item 3 and SPEC line 222 require captions to stay attached to their pieces through movement and rotation.
- Expected: A stale caption must fail independently of whether it happens to intersect another piece.
- Observed: AC-W-23 tests collision and proximity after dragging F “next to ML” and rotating ML. Their default anchors are only about 68 units apart. A caption that stays near F's former anchor can remain inside the new 140-unit limit and clear every obstacle. “Next to” also leaves the test endpoint unspecified.
- Evidence: PLANS line 413 supplies F (457, 295) and ML (406, 250). Line 442 supplies the gesture and distance limit. AC-W-4's existing 45-unit limit for default position labels still applies.
- Required correction: Specify a reproducible crowded placement and a separate movement or relative-anchor check that distinguishes a following caption from a stationary one. Retain the collision checks after dragging and turning.
- Required verification: A caption frozen at its pre-drag coordinates must fail the planned test. Check the correct piece and caption after each gesture, including a rotation that places a glyph or badge near a caption.

## Non-blocking findings

### W98-4. The plan introduction still lists only requirements 1–19

PLANS line 392 retains revision 6's inventory. Line 437 explicitly makes R-BOARD-20 mandatory and the matrix includes it. Update the introduction when revising the plan so both inventory references agree.

## Acceptance-criteria results

Results assess the planned checks. The paths below identify intended implementation and verification.

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-1, AC-W-3 | PASS, preservation | Route shell and whiteboard layout, D-5 item 8 | AC-W-1 still requires the named breadcrumb, h1, three entry links, lazy chunk, size budget and existing Tactical board tests. AC-W-3 still exercises the drawer and Escape, checks the other route's fixed column, fits controls in the viewport, hides chrome in Present and restores its prior visibility. Neither requires a visible search bar in normal whiteboard mode or a dedicated breadcrumb row. |
| Remaining AC-W-2 and AC-W-4–19 | PASS, preservation | Existing R-BOARD rows and implementation locations | The approved criterion text is unchanged. AC-W-4's default label bound and legend contents, AC-W-13's decoded export and AC-W-14's broader actionable-control checks remain cumulative. |
| AC-W-20 | FAIL | Route chrome and Legend toggle in row 20, PNG export in row 13 | Header ≤60 px, heading top ≤110 px, route-only search hiding and shared drawer/breadcrumb row are binary. The legend is initially visible, can be hidden and must remain in the PNG. Exercise AC-W-13's decoded legend assertions with the screen legend hidden. Normal width floors cover both legend states. Hint, default portrait growth and presentation fill have the gaps in W98-1/2. |
| AC-W-21 | PASS | Court.tsx scale-aware text | At five sizes, measure rendered names including bench names at ≥12 CSS px, compare the same viewport in Present for a strict increase, and enforce position labels ≥1.3 times name size. At 390 px a separate rule covers visible labels and retained accessible names. |
| AC-W-22 | PASS | Court interaction shapes, rows 14 and 20 | The planned whiteboard.spec.ts check measures actual hit shapes at seven explicit viewport sizes in both modes, including team, opposition, puck, bench and arrows. It specifies ≥44×44 CSS px, across-stroke width for arrows, centre selection and nearest-centre overlap resolution. |
| AC-W-23 | FAIL | labels.ts placement, row 20 | Rendered text boxes are checked against other glyph parts, badges, captions and the puck at seven sizes in both modes and legend states. This covers the reported BR/BL collision. The attachment check admits a stale caption as described in W98-3. |

## Unmapped requirements

The hint behavior has no criterion. Portrait growth, presentation fill and post-drag caption attachment have partial mappings under R-BOARD-20. All other feedback items have identifiable criteria in its traceability row.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Check branch, audited commit, part-1 and approved-plan ancestry | PASS | Both ancestor checks succeeded. The commits are identified in Audit scope. |
| Compare SPEC, PLANS, DECISIONS and TRACEABILITY at 4ce1c7e and e681724 | PASS | One appended mandatory requirement and matrix row, four appended criteria, and an addition to D-5 item 8. The existing requirements, criteria and matrix rows are preserved. |
| Compare 3432a2d to e681724 and run git diff --check | PASS | Amendment records in the five named documents and a part-log addition. No whitespace errors. |
| Compare all five feedback items with criteria and matrix | FAIL | W98-1 through W98-3 identify concrete behaviors that can escape the planned tests. |
| Product validation commands | NOT RUN | Implementation verification belongs to the subsequent implementation gates. The planned browser checks run through npm run test:ui. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
