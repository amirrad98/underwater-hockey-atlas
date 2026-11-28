# Plan Guardian Audit

## Audit scope

- **Audit type** — AGENTS.md gates 1 and 6, covering the material change to the plan and preservation of previously approved requirements.
- **Milestone** — W, coach whiteboard. Same amendment and planning scope as reports 98 and 99.
- **Specification revision** — R-BOARD-20 in `docs/SPEC.md` line 222, D-5 item 8 and the five supervisor requests quoted in `docs/STATUS.md` line 487.
- **Plan revision** — Revision 9 against revision 8 (`fd97885`). Report 97’s revision 6 PASS (`4ce1c7e`) provides the approved baseline. The final STATUS entry records the two corrections under review.
- **Git revision** — `70ce682e2f9c4a714dc3b495f8dfbdc997447c6e` on `feat/coach-whiteboard`. The audit uses committed documents.

## Verdict

Verdict: PASS

Revision 9 closes both findings from report 99. The planned first-use checks distinguish selection, deselection and tool change. The default position-code check again rejects labels beyond the approved anchor-distance limit. All five supervisor requests have measurable checks, and the original nineteen criteria retain their obligations.

## Coverage summary

| Mandatory W requirements | Fully traced | Partially traced | Missing | Verified complete at these gates | Failed | Blocked |
|---:|---:|---:|---:|---:|---:|---:|
| 20 | 20 | 0 | 0 | 0 | 0 | 0 |

`docs/TRACEABILITY.md` lines 143–162 contain one nine-field mandatory W row per numbered specification requirement. Row 20 names AC-W-20 through AC-W-23, their planned implementation locations and browser tests, and the command `npm run test:ui`. Its status is `IN PROGRESS`. S1 and S2 retain their separate optional rows.

**Report 99 closure**

| Prior finding | Disposition | Decisive evidence at the audited commit |
|---|---|---|
| W99-1 — False empty-selection status | Closed | `docs/PLANS.md` line 439 requires selecting F on a fresh board to hide the hint, show F’s controls and suppress “Nothing selected.” Deselecting must keep the hint hidden and show that status. Choosing Arrow on a separate fresh board must independently dismiss the hint. The general empty-selection rule also applies after tool use. Toolbar containment and the 1 CSS px tolerance for the pool rectangle remain binding. |
| W99-2 — Weakened default position-label bound | Closed | Lines 406 and 413 define the swimmer anchor and measure from it to the nearest point of the rendered position-code text box. Line 442 applies that ≤45 court-unit bound in the default layout alongside segment proximity and collision checks. In report 99’s right-facing example, the nearest point at (+64, 0) is 30 units from the stick tip at (+34, 0) but 64 units from the anchor. The segment check passes and the mandatory anchor check fails, rejecting the placement. |

## Blocking findings

None.

## Non-blocking findings

### W100-1. AC-W-20 is missing a sentence-ending period

At `docs/PLANS.md` line 439, “choosing the Arrow tool (hint gone) The toolbar reserves” runs two sentences together. The first clause specifies the Arrow assertion and the following sentence specifies reserved height. Both checks are independently readable. A period after the closing parenthesis would clarify the boundary.

## Acceptance-criteria results

| Criterion ID | Result | Planned implementation evidence | Planned test evidence and decisive check |
|---|---|---|---|
| AC-W-1–3 and AC-W-5–19 | PASS | Original locations in W rows 1–3 and 5–19 | The approved criterion text, supporting procedures and matrix mappings are retained. This includes drawer and presentation restoration, immediate selection, decoded PNG legend, accessibility, regression and delivery checks. Report 97 records the criterion-by-criterion baseline. |
| AC-W-4 | PASS | `state.ts` Strike formation and `Court.tsx` rendering, row 4 | The default-formation browser and state tests retain their literal oracle, spatial relations, arrows and legend. The clarified proximity measure rejects the W99-2 counterexample. Row 4 specifies `npm test` and `npm run test:ui`. |
| AC-W-20 | PASS | Route chrome, whiteboard layout, selection toolbar and Legend control, rows 3 and 20. PNG export in row 13 | Covers supervisor items 1 and 5. Header height, heading offset, search visibility, shared breadcrumb row, first-use transitions and pool-rectangle stability are directly checkable. With the default legend shown, the pool must reach 625.4 CSS px at 1180×820 and 738 CSS px at 820×1180, excluding the reported widths of about 580 and 640 px. Present has viewport-edge, visible-control, drawing-fill, pool-width and no-scroll checks in both legend states. AC-W-13’s decoded legend check applies when the on-screen legend is hidden. |
| AC-W-21 | PASS | `Court.tsx` scale-aware text, row 20 | Covers supervisor item 2. Measure rendered water and bench names at five sizes. Normal requires ≥12 CSS px. Present requires ≥14 CSS px and a strict increase at the same viewport and legend state. Position labels must be ≥1.3 times name size. The 390 px rule specifies visible-label minima and retained access to omitted names. |
| AC-W-22 | PASS | Court hit shapes and selection handling, rows 14 and 20 | Covers supervisor item 4. Measure team, opposition, puck and bench targets at ≥44×44 CSS px and arrows at ≥44 CSS px across the line. Exercise all seven viewports in both modes, centre taps and nearest-centre selection for overlapping targets. |
| AC-W-23 | PASS | `src/whiteboard/labels.ts` placement and `Court.tsx` piece groups, rows 4 and 20 | Covers supervisor item 3. Default rendered text boxes must clear other glyphs, badges, captions and the puck at seven sizes in both modes and legend states. Both default proximity checks apply. Drag F from (457, 295) to (382, 262), then turn ML 90°. Check clearance and attachment after each action. A stationary F caption fails the ≥50-unit centre-displacement check. ML’s caption must stay near its rotated swimmer and clear its badge. |

## Unmapped requirements

None.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Resolve HEAD and inspect ancestry from `4ce1c7e` to `70ce682` | PASS | The approved baseline precedes part 1 and revisions 7, 8 and 9 in order. |
| Compare committed SPEC, PLANS, D-5 and TRACEABILITY against `4ce1c7e` | PASS | Of 19 approved numbered criteria, only AC-W-4 changes text. Its geometric clarification retains the anchor bound. Four criteria and one mandatory matrix row are added. Prior mandatory rows and optional-item ordering are preserved. |
| Compare `fd97885` with `70ce682` and evaluate both W99 counterexamples | PASS | The selected-state contradiction and segment-only default acceptance are each excluded by explicit assertions. Earlier W98 closures for hint containment, portrait growth, presentation fill, movement and the plan inventory remain effective. |
| Reconcile SPEC IDs, matrix fields and the five quoted requests | PASS | Numbered SPEC IDs 1–20 match twenty unique nine-field mandatory W rows. The acceptance table identifies each supervisor item’s measurement and corresponding row. |
| `git diff --check fd97885 70ce682` | PASS | No whitespace diagnostics. |
| Product validation commands | NOT RUN | Gates 1 and 6 assess the plan. Browser and state measurements remain due at implementation review. |

## Final decision

APPROVED: The audited scope satisfies all mapped requirements and acceptance criteria.
