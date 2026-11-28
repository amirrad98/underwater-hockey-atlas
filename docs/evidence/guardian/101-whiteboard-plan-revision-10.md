# Plan Guardian Audit

Audit run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). This is report 101.

Audited commit: `ab9cf44911f66b69df08ae3e0ca3e01d60b5972c` on `feat/coach-whiteboard`. The audit compares it with `70ce682e2f9c4a714dc3b495f8dfbdc997447c6e`, which report 100 approved.

## Audit scope

- Audit type: AGENTS.md gate 1 (material change to `docs/PLANS.md`) and gate 6 (a change affecting previously approved requirements). This is a plan audit. Implementation evidence is not under audit.
- Milestone: W, coach whiteboard amendment.
- Specification revision: `docs/SPEC.md` R-BOARD-20 as amended in ab9cf44 (line 222, phone and name-backing sentence added). R-BOARD-18 and R-BOARD-19 are unchanged.
- Plan revision: 10 (`docs/PLANS.md`): AC-W-18 rewritten for D-6, with AC-W-24 and AC-W-25 added. Also in scope: `docs/DECISIONS.md` D-6, the R-BOARD-18 and R-BOARD-20 rows of `docs/TRACEABILITY.md`, and the last three entries of `docs/STATUS.md`.
- Git revision: `ab9cf44911f66b69df08ae3e0ca3e01d60b5972c`. Only committed content was audited. The working tree had uncommitted builder edits under `src/whiteboard/` and `tests/whiteboard.spec.ts` during the audit. These were not examined and are not evidence.

## Verdict

Verdict: FAIL

## Coverage summary

- Mandatory requirements in scope: 3 (R-BOARD-18, R-BOARD-19 as affected by D-6, and R-BOARD-20).
- Fully traced: 0. Each has at least one criterion that contradicts D-6 or is not binary.
- Partially traced: 3. R-BOARD-18 (W101-1, W101-2), R-BOARD-19 (W101-1) and R-BOARD-20 (W101-3, W101-4, W101-5).
- Missing: 0. Every item of the supervisor's part-2 feedback and of D-6 has a criterion and a traceability row. Some of those criteria are defective, as listed below.
- Verified complete: 0. This gate verifies no requirement.
- Failed: 0 implementation failures. Five blocking plan findings.
- Blocked: 0.

### Source checks done independently

- **D-6 quote:** Owner thread d30450c9-5255-403c-92a8-5b6bed7c84a5, position 947, is a user-created message dated 2026-11-28T21:51:04Z. Its full text is `just use opus 5.5 not gpt`. This matches DECISIONS D-6 and STATUS exactly.
- **D-6 relayed terms:** The supervising session's relay (implementation thread, position 311) names claudeAgent, claude-opus-5-5, effort high, fastMode false, role review and mode async. It also asks for a fresh agent, no builder reasoning, the report path, a model-naming header, and for reports 92–100 to stand. D-6 records all of these.
- **Part-2 feedback quote:** The supervisor's message in the implementation thread (position 303, sent from the owner thread) contains items 1 and 2 exactly as STATUS quotes them. STATUS leaves out only the opening sentence and "Carry on with part 3." Neither carries a requirement.
- **Report 100:** It states `Verdict: PASS` for `70ce682`, so revision 9 is the approved baseline.

## Blocking findings

### W101-1: AC-W-18 and AC-W-19 still require Codex/GPT guardian settings and contradict D-6

- Severity: Blocking
- Requirement: R-BOARD-18, R-BOARD-19 and D-6
- Expected: Every sentence of AC-W-18 and AC-W-19 that names guardian settings applies the Codex settings to reports 92–100 and the D-6 settings (claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async) from report 101 onward.
- Observed: Revision 10 rewrote the part-log sentence of AC-W-18 but left two contradictions:
  1. The thread-activity sentence of AC-W-18 (PLANS.md line 427) still says "any non-review role or setting other than codex / gpt-6.2-astra / reasoningEffort high / serviceTier default / mode async … fails". Read literally, the D-6 delegation that produced this report fails AC-W-18.
  2. AC-W-19 (PLANS.md line 435) still ends "The guardian runs separately as a Codex review task." That contradicts D-6, which states that "No Codex or GPT agent is started after this decision."
- Evidence: `git diff 70ce682 ab9cf44 -- docs/PLANS.md` changes only the part-log sentence of AC-W-18. `grep -n Codex docs/PLANS.md` still finds line 435.
- Required correction: Make the settings clause in the thread-activity sentence version-dependent (Codex settings for reports 92–100, the D-6 settings from report 101). State in it that any Codex or GPT delegate started after the D-6 relay message (implementation thread, position 311) fails. Rewrite the last sentence of AC-W-19 to match D-6, and update the R-BOARD-19 traceability row if its procedure depends on it.
- Required verification: A new guardian audit of the revised AC-W-18 and AC-W-19 text. `grep -n "Codex review task\|other than codex" docs/PLANS.md` returns nothing that applies to reports from 101 onward.

### W101-2: D-6 removes the guardian's read-only sandbox without a replacement check

- Severity: Blocking (an independence check is weakened by gate 6)
- Requirement: R-BOARD-18, AC-W-18 independence
- Expected: Under reports 92–100, `plan_guardian.toml` ran the guardian with `sandbox_mode = "read-only"`, so it structurally could not change the work it audited. The plan must keep an equivalent guarantee under D-6.
- Observed: The D-6 runner is a claudeAgent review task. The thread metadata shows the full-access runtime is in use, and nothing enforces the toml's read-only setting. AC-W-18 now checks only that the runner read `plan_guardian.toml` and `AGENTS.md` and that its verdict matches the report. No criterion checks that the runner wrote nothing besides its report, and no criterion checks that it made no commits, staged no files, changed no branches and pushed nothing.
- Evidence: `~/.codex/agents/plan_guardian.toml` contains `sandbox_mode = "read-only"`. The D-6 text and the AC-W-18 text say nothing about writes.
- Required correction: Add a binary check to AC-W-18 for every report from 101 onward. The review runner's thread activity shows file writes or edits only to its own report path. It shows no `git add`, `git commit`, `git push`, `git checkout`/`switch`, `git reset` or `git stash`, and no deletion. Comparing `git status --porcelain` before and after the review shows only the report file added, apart from files the builder changed in that window, which the implementation thread must account for. Add the check to the R-BOARD-18 traceability procedure.
- Required verification: A guardian audit of the revised text. At gates 3–6 and 7–8 the check is applied to every report from 101 onward.

### W101-3: AC-W-24's scroll condition is not binary and allows a scrolled page to pass

- Severity: Blocking
- Requirement: R-BOARD-20, supervisor part-2 item 1 ("the court starts below the fold … at 390×844 with a player selected, the whole court is inside the viewport")
- Expected: A criterion that fails whenever the court starts below the fold on a phone.
- Observed: AC-W-24 requires the court to be inside the viewport "with the page at its natural scroll position after the tap". "Natural" is undefined. A test could scroll the page, or a tap could auto-scroll it (Playwright's `tap` scrolls the target into view), so that the court is inside the viewport while the page still opens with the court below the fold. That is the defect the supervisor reported. Below 700 px, D-5 item 8 does not lock the page to the viewport, so this gap is real.
- Evidence: PLANS.md AC-W-24.
- Required correction: State the condition numerically. On a fresh load at 390×844, `window.scrollY` is 0 before the tap. The test does not scroll and calls no `scrollIntoView`. After the tap and after the selection controls render, `window.scrollY` is still 0. With the page in that state, the pool rectangle and both bench boxes lie wholly inside the viewport and outside the sheet's box. Apply the same `scrollY` rule at 390×664 for the selected-piece check.
- Required verification: A guardian audit of the revised text. At gate 3–6 the browser test asserts `scrollY === 0` at each of the three points.

### W101-4: AC-W-24's sheet-control clause is not binary, and the bench case is missing

- Severity: Blocking
- Requirement: R-BOARD-20, supervisor part-2 item 1 ("with a player selected")
- Expected: Every selection state a coach can produce on a phone has a binary visibility check and a binary operability check.
- Observed:
  - "Every sheet control can be reached and operated" names neither the controls, nor how "reached" is measured, nor what "operated" must produce.
  - Only a team player and an opposition player are selected. A bench member is a squad player and has its own sheet (Swap, Remove from board), but it has no court-visibility check.
  - The tallest sheet (a team player: depth radio group, facing, position, player, Swap, Move to…, Send to bench, Remove) is not required to be the case measured against the 45 % limit.
- Evidence: PLANS.md AC-W-24.
- Required correction:
  - At 390×844, run the court-visibility check of W101-3 for a team player, an opposition player and a bench member.
  - For each of those three sheets, list the controls. Each control, after it is scrolled into view inside the sheet only (the page does not scroll), lies inside the viewport and measures at least 44×44 CSS px.
  - Each control is activated, and its expected board change is asserted: depth changes, facing ±45°, position and player assignment, Swap or Move to… enters its pending state, Send to bench and Remove change the roster. Reusing the existing selection-control assertions at 390×844 is acceptable.
  - The sheet's height is at most 45 % of the viewport height in all three cases.
- Required verification: A guardian audit of the revised text.

### W101-5: AC-W-25 lets touching pass, and the backing can hide glyphs

- Severity: Blocking
- Requirement: R-BOARD-20, supervisor part-2 item 2 ("'Player 5' sits on the dashed arc and touches BL's glyph … readable against court lines … clear of glyphs")
- Expected: A criterion that fails on the reported defect (text touching a glyph) and does not create a new one.
- Observed:
  1. "No … text box intersects any swimmer's glyph parts or badge" does not say whether boxes that share an edge count as intersecting. Under an open-interval test, the "touches" case the supervisor reported can pass.
  2. Only the text box is checked against glyphs. The new white backing rectangle (opacity ≥ 0.8), which is larger than the text, can cover part of a neighbouring or the piece's own swimmer, badge or the puck. That hides a glyph instead of clearing it.
  3. Paint order is not stated. Readability against court lines needs the backing above the court lines and below the caption text.
  4. "Any swimmer" does not say whether opposition swimmers count.
- Evidence: PLANS.md AC-W-25 and the feedback quoted at STATUS (2026-11-28 entry).
- Required correction:
  - Define the clearance. Each name or label text box and its backing box are at least 1 CSS px (or a stated number of court units) from every glyph part and badge of every swimmer, team and opposition, its own included, and from the puck. Shared edges fail.
  - The backing is painted after the court markings and before its caption text.
  - Add a named regression assertion: at 1180×820 in the default layout, the caption of the member shown as "Player 5" and its backing are clear of BL's glyph parts and badge and lie on a backing that contains the text.
- Required verification: A guardian audit of the revised text.

## Non-blocking findings

1. **W101-6, "single compact row".** The supervisor asked for "the tools [as] a single compact row". AC-W-24 makes the drawing tools one row and the board actions a second row. This is a reasonable reading. The rail has 8 buttons (8 × 44 = 352 px of the 358 px available within the 16 px gutters), and all 13 controls at 44 px cannot fit one row without scrolling. The SPEC sentence ("the tools are a compact icon row") agrees with it. The plan should still state this reading explicitly in PLANS or STATUS, so it is not a silent reinterpretation.
2. **W101-7, unselected sheet at phone size.** AC-W-24 does not say what the sheet shows when nothing is selected: the first-use hint and "Nothing selected." from AC-W-20. It also does not say whether the court must stay clear of the sheet in that state. AC-W-20's hint rules are written in general terms. Say whether they apply inside the phone sheet, and whether the court is clear of the sheet at 390×844 with nothing selected.
3. **W101-8, "no builder reasoning".** D-6 says that the guardian "receives no builder reasoning". AC-W-18 has no binary check for this. Suggested check: the review task text contains only the scope, the file list, the report path and the output rules. It contains no assessment of whether the work is correct.
4. **W101-9, capability call after a provider change.** The T3 rules call for `orchestrator_capabilities` again after a user-named provider change. AC-W-18 requires "exactly one … before the first `delegate_task`". State that one more call after the D-6 relay is permitted and expected, so a correct run is not judged ambiguous.
5. **W101-10, traceability implementation column.** The R-BOARD-20 row's "Implementation evidence" names no planned location for the phone sheet (Whiteboard.tsx / whiteboard.css) or for the caption backing (Court.tsx / labels.ts).
6. **W101-11, export.** Neither AC-W-25 nor AC-W-16 says whether the PNG export draws the name backing. A one-line statement would remove the ambiguity.
7. **W101-12, building ahead of this gate (observation for gates 3–6).** The implementation thread (positions 322 and 329) shows that work on AC-W-24 and AC-W-25 began while this audit was pending. That work must not be marked IMPLEMENTED, counted as evidence or committed as part completion under these criteria until a PASS on the corrected revision. A later gate judges this under AC-W-18's gate-order rule. It does not affect this verdict.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-18 (as revised) | FAIL (W101-1, W101-2) | Not under audit at this gate | Not under audit; manual procedure in the R-BOARD-18 row |
| AC-W-19 | FAIL (W101-1: Codex sentence contradicts D-6) | Not under audit | Not under audit |
| AC-W-20 to AC-W-23 | PASS (unchanged since report 100; not weakened by AC-W-24 or AC-W-25) | Not under audit | Not under audit |
| AC-W-24 | FAIL (W101-3, W101-4) | Not under audit | Planned in the R-BOARD-20 row |
| AC-W-25 | FAIL (W101-5) | Not under audit | Planned in the R-BOARD-20 row |
| D-6 to criterion mapping | Mapped to AC-W-18 and the R-BOARD-18 row; defective as above | n/a | n/a |
| Feedback item 1 to criterion mapping | Mapped to AC-W-24 and the R-BOARD-20 row; defective as above | n/a | n/a |
| Feedback item 2 to criterion mapping | Mapped to AC-W-25 and the R-BOARD-20 row; defective as above | n/a | n/a |

Weakening check:

- AC-W-1 to AC-W-17 and AC-W-20 to AC-W-23 are textually unchanged between 70ce682 and ab9cf44.
- SPEC R-BOARD-20 only gains a sentence.
- The Codex-era checks for reports 92–100 in AC-W-18 survive intact.
- The one weakening is structural, not textual: the loss of the read-only guarantee (W101-2).

## Unmapped requirements

None are wholly unmapped. R-BOARD-18, R-BOARD-19 and R-BOARD-20 are mapped incompletely, as described in W101-1 to W101-5.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git diff 70ce682 ab9cf44 -- docs/{DECISIONS,PLANS,SPEC,STATUS,TRACEABILITY}.md` | PASS (read) | Revision 10 changes are limited to D-6, AC-W-18, AC-W-24/25, the R-BOARD-20 SPEC sentence, two traceability rows and three STATUS entries |
| `git rev-parse HEAD` | PASS | ab9cf44911f66b69df08ae3e0ca3e01d60b5972c |
| `grep -n Codex docs/PLANS.md` | FAIL | Line 435 (AC-W-19) still says "runs separately as a Codex review task" |
| `t3_thread_read` owner thread d30450c9…, position 947 | PASS | Owner text is exactly "just use opus 5.5 not gpt" |
| `t3_thread_read` implementation thread, positions 303 and 311 | PASS | Supervisor feedback items 1–2 and the D-6 relay match STATUS and D-6 |
| `docs/evidence/guardian/100-whiteboard-plan-revision-9.md` | PASS | `Verdict: PASS`, Git revision 70ce682 |
| `src/whiteboard/Whiteboard.tsx` toolbars (read at HEAD for feasibility only) | Info | 8 drawing tools and 5 board actions (W101-6) |
| `npm` validation commands | NOT RUN | Plan-only gate; implementation evidence is out of scope |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Required next steps under AGENTS.md:

1. Record W101-1 to W101-5 (and the non-blocking items) in `docs/STATUS.md`.
2. Correct AC-W-18, AC-W-19, AC-W-24 and AC-W-25, and the affected traceability rows, in `docs/PLANS.md`.
3. Resubmit the same gate 1 and gate 6 scope to a fresh guardian.
