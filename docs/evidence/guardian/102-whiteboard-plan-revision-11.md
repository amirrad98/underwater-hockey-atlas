# Plan Guardian Audit

Audit run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). This is report 102.

Audited commit: `3946fa43f15e6b2c90c9ec0fcea18daf3063582c` on `feat/coach-whiteboard`. It contains plan revision 11 (`bc6c150`) and the isolation-baseline part-log commit (`3946fa4`). The audit compares them with `ab9cf44`, which report 101 rejected, and with `70ce682`, which report 100 approved.

## Audit scope

- Audit type: AGENTS.md gate 1 (material change to `docs/PLANS.md`) and gate 6 (a change affecting previously approved requirements). This is a plan audit. Implementation evidence is not under audit.
- Milestone: W, coach whiteboard amendment.
- Specification revision: `docs/SPEC.md` R-BOARD-20 as amended in ab9cf44 (line 222). It is unchanged in revision 11.
- Plan revision: 11 (`docs/PLANS.md`). It changes the AC-W-18 settings clause, adds the "Review isolation" paragraph, and changes AC-W-19, AC-W-24 and AC-W-25. Also in scope: the R-BOARD-18, R-BOARD-19 and R-BOARD-20 rows of `docs/TRACEABILITY.md`, the last two entries of `docs/STATUS.md` with the part-1 and part-2 feedback quotes, `docs/DECISIONS.md` D-6, and part-log row 11.
- Git revision: `3946fa43f15e6b2c90c9ec0fcea18daf3063582c`. At the start of the audit `git status --porcelain` was empty. `HEAD` and `feat/coach-whiteboard` were 3946fa4, `main` was a6fc7ab and `feat/embedded-wiki` was 2fba9f3, which matches part-log row 11.

## Verdict

Verdict: FAIL

## Coverage summary

- Mandatory requirements in scope: 3 (R-BOARD-18, R-BOARD-19 and R-BOARD-20).
- Fully traced: 1. R-BOARD-19 is fully traced, because W101-1 is closed.
- Partially traced: 2. R-BOARD-18 has W102-3. R-BOARD-20 has W102-1 and W102-2.
- Missing: 0. Every item of the part-1 and part-2 feedback and of D-6 has a criterion and a traceability row.
- Verified complete: 0. This gate verifies no requirement.
- Failed: 0 implementation failures. Four blocking plan findings (W102-1 to W102-4).
- Blocked: 0.

### Source checks done independently

- **D-6 quote:** owner thread d30450c9-5255-403c-92a8-5b6bed7c84a5, position 947. It is a user-created message (creationSource web), and its full text is `just use opus 5.5 not gpt`. This matches DECISIONS D-6 and STATUS.
- **D-6 relay:** implementation thread, position 311. It names claudeAgent, claude-opus-5-5, effort high, fastMode false, role review and mode async. It asks for a fresh agent with no access to the builder's reasoning, the report path, and a header naming the model, and it says reports 92–100 stand. D-6 records all of these terms.
- **Part-1 feedback:** implementation thread, position 192, sent from the owner thread. Items 1–5 and the closing sentence "Add acceptance criteria for 1, 2 and 4 to the plan so the guardian checks them." appear in STATUS (line 487) character for character. STATUS leaves out only the introductory sentences, which carry no requirement.
- **Part-2 feedback:** implementation thread, position 303. Items 1 and 2 appear in STATUS (line 495) exactly. STATUS leaves out only the opening sentence and "Carry on with part 3." Neither carries a requirement.
- **Delegation of this review:** implementation thread, position 362. The call was `delegate_task` with provider claudeAgent, model claude-opus-5-5, effort high, fastMode false, role review and mode async. The task tells the agent to read plan_guardian.toml and AGENTS.md, gives the scope and the report path, and asks for a model-naming header. This matches AC-W-18 for report 101 onward and part-log row 11. The task text gives scope and pointers only and contains no assessment of the work.
- **Isolation baseline:** implementation thread, position 361. The command that made commit 3946fa4 printed `3946fa4…` twice, then `a6fc7ab…`, `2fba9f3…` and a status line count of `0`. This matches part-log row 11 and the state I observed.

## Closure of report 101 findings

| Finding | Status | Evidence in revision 11 | Remaining gap |
|---|---|---|---|
| W101-1 (AC-W-18 and AC-W-19 Codex-only settings) | **Closed** | The AC-W-18 thread-activity clause is now version-dependent: Codex settings for reports 92–100, and claudeAgent / claude-opus-5-5 / effort high / fastMode false / mode async from report 101. The part-log sentence fails "any Codex or GPT agent after D-6". AC-W-19 now reads "Codex gpt-6.2-astra for reports 92–100, and a fresh Claude Opus 5.5 agent from report 101 (D-6)". The R-BOARD-19 row names the guardian model for each report. `grep "Codex review task"` returns nothing. The only "other than codex" match is the version-scoped clause. | None |
| W101-2 (read-only sandbox not replaced) | **Partially closed** | The new "Review isolation" paragraph records HEAD, the three refs and `git status --porcelain` before and after each review. The only permitted difference is the report file. The reviewer's thread is checked for write, commit and git-changing commands. The R-BOARD-18 row lists the check. | The rule applies "from report 101", which cannot be satisfied for report 101 (W102-3). The command list is condensed (non-blocking N1). |
| W101-3 ("natural scroll position" not binary) | **Partially closed** | At 390×844 the check is now numeric: `scrollY` is 0 on a fresh load, the tap is made without scrolling, and `scrollY` is still 0 afterwards, for F and for O1. | No scroll rule at 390×664, which report 101 required. The builder's own note at position 332 says tests at 390×664 scroll their targets (W102-1). |
| W101-4 (sheet controls not named; bench case missing) | **Partially closed** | The controls of the team, opposition, bench, puck and arrow sheets and the arrow-tool styles are named, each with the criterion that states its result. The 45 % limit applies to the sheet in every state. | The bench-member court-visibility check is missing. "Done" has no stated result. Nothing requires the page to stay unscrolled while sheet controls are operated (W102-1). |
| W101-5 (AC-W-25 touching, backing over glyphs, paint order) | **Partially closed** | The text box and the backing box must each keep a gap of more than 2 units from every swimmer's glyph-part boxes and badge box, the swimmer's own included. Touching fails, and any overlap of a backing with a glyph or badge fails. Captions are painted after the court markings, arrows and pen strokes. | The order of a backing and its own text is not stated, and the puck is not in the clearance set (W102-2). The named "Player 5" assertion was not added (non-blocking N2). |

## Blocking findings

### W102-1: AC-W-24 still lacks the bench-member visibility case and the 390×664 scroll rule, and one sheet control has no defined result

- Severity: Blocking
- Requirement: R-BOARD-20. Supervisor part-2 item 1: "a coach cannot see the piece they are editing … at 390×844 with a player selected, the whole court is inside the viewport". Required corrections of W101-3 and W101-4.
- Expected: Every selection state that has its own sheet (team player, opposition player, bench member) gets the binary court-visibility check at 390×844, and the 390×664 selected-piece check is bound to an unscrolled page. Every named sheet control has a stated, testable result.
- Observed:
  1. Court visibility at 390×844 is checked after tapping F and after tapping O1. No check is made after selecting a bench member, although the bench sheet (Put in pool, Swap, Remove from board) is a distinct sheet. W101-4 explicitly required this case.
  2. At 390×664 the criterion reads only "the selected piece lies inside the viewport and above the sheet". It gives no `scrollY` condition and does not forbid the test from scrolling before measuring. W101-3 required the same `scrollY` rule there. The builder's note at implementation-thread position 332 says "At 390×664 the bottom sheet covers the bench boxes … The test helper will scroll targets above the sheet". As written, a test that scrolls the page after selection would pass, so the check does not detect a piece that the selection hides.
  3. The team-player list includes "Done", but none of the referenced criteria (AC-W-6, AC-W-8 and AC-W-14) states what Done does. "Operated … with the result stated in the criterion named" is therefore not binary for that control. The code at HEAD clears the selection (`onDone={() => setSelection(null)}`), which shows that a result exists but has not been written into the plan.
  4. Nothing requires `scrollY` to remain 0 while the sheet controls are operated. A depth or rotate tap that scrolls the page would again hide the court while the piece is being edited.
- Evidence: PLANS.md line 448 (AC-W-24). Implementation thread, position 332. `src/whiteboard/Whiteboard.tsx:471` (read for feasibility only).
- Required correction:
  - At 390×844, add a bench-member case. On a fresh load, tap a bench member with touch and without scrolling. `scrollY` stays 0, the member is selected, and the pool rectangle and both bench boxes lie wholly inside the viewport and above the sheet's top edge.
  - At 390×664, state the scroll rule. The test records `scrollY` immediately before the tap and calls no scroll API between the tap and the measurement. After the tap, the selected piece lies inside the viewport and above the sheet's top edge. Either require `scrollY` to be unchanged, or state that any change comes only from the application and record it. Name which pieces are tapped, at least F and one bench member, or state why a bench member is exempt at that height.
  - State Done's result: the selection is cleared, and the sheet shows the unselected state of AC-W-20.
  - Add that `scrollY` is still 0 after each sheet control at 390×844 is operated.
- Required verification: A guardian audit of the revised AC-W-24 text and the R-BOARD-20 row.

### W102-2: AC-W-25 does not fix the backing beneath its own text and leaves the puck outside the clearance set

- Severity: Blocking
- Requirement: R-BOARD-20 ("names have a light backing that keeps them readable against court lines and clear of glyphs"). Required corrections of W101-5, bullets 1 and 2.
- Expected: The backing lies above the court markings and below its own caption text. Neither the text nor the backing covers any glyph, badge or the puck.
- Observed:
  1. "Each caption is painted after the court markings, arrows and pen strokes" orders the caption as a whole against the court, but it does not order the backing against its own text. A backing painted over its own text, which is white at opacity ≥ 0.8 and "contains the rendered text box", passes every clause and leaves the name unreadable. W101-5 required "before its caption text".
  2. The clearance set is "every swimmer's glyph-part boxes and badge box". The puck is not in it. AC-W-23 keeps caption text off the puck, but nothing keeps a backing off it. In the default layout F's front is only 9 units from the puck (AC-W-4). An opaque white backing over the puck would hide it, and AC-W-25's new paint order (captions above markings) makes this possible. W101-5 required "and from the puck".
- Evidence: PLANS.md line 449 (AC-W-25). AC-W-4 (F front 491, puck at 500). AC-W-23.
- Required correction:
  - Add: "Within each caption, the backing is painted before (beneath) its text; the text is the topmost element of the caption."
  - Extend the clearance clause to the puck: the text box and the backing box each keep a gap of more than 2 units from the puck's box.
  - Update the R-BOARD-20 test-evidence column to name the paint-order assertion within the caption.
- Required verification: A guardian audit of the revised AC-W-25 text and the R-BOARD-20 row.

### W102-3: The review-isolation rule applies "from report 101", which cannot be satisfied for report 101

- Severity: Blocking (it makes a mandatory check under AC-W-18 impossible to satisfy)
- Requirement: R-BOARD-18, AC-W-18 "Review isolation".
- Expected: Every binary check in AC-W-18 can be passed by a correct run, and the plan states how a review delegated before the rule existed is treated.
- Observed: The paragraph says "before each guardian delegation from report 101 the builder records … and records them again when the review completes … any other new, modified or deleted path … fails". Report 101 was delegated at ab9cf44, before this rule existed. No before or after snapshot was taken for it. The builder also edited `src/whiteboard/` and `tests/whiteboard.spec.ts` while report 101 was running (implementation thread, positions 322–348; report 101 noted uncommitted builder edits), and the part-log row for review 10 has no isolation record. As written, AC-W-18 fails permanently at gates 3–6 and 7–8. A later guardian would have to fail the milestone for a reason no corrective action can remove, or waive the check silently. A silent waiver is not permitted.
- Evidence: PLANS.md, the "Review isolation" paragraph (line 429). Part-log row 10. Report 101, "Git revision" bullet. Implementation thread, positions 322, 329, 332 and 345.
- Required correction:
  - Scope the before/after snapshot rule to "every guardian delegation from report 102".
  - Add a sentence for report 101. It had no isolation snapshot, and the builder changed the work tree during it. It returned FAIL and satisfies no gate. Its runner's thread is checked for write, commit or git-changing commands other than writing its report, and that check alone applies to it.
  - Record this in the part log against row 10.
  - Mirror the change in the R-BOARD-18 traceability row ("each Opus review from report 102", plus the report-101 thread-only check).
- Required verification: A guardian audit of the revised paragraph. At gates 3–6, the guardian checks report 101's runner thread for write, commit or git-changing commands other than writing its report.

### W102-4: STATUS does not record every report-101 finding

- Severity: Blocking (AGENTS.md "Verdict handling – FAIL", step 1: "Record every finding in `docs/STATUS.md`")
- Requirement: AGENTS.md procedure. Report 101, "Required next steps" item 1 ("Record W101-1 to W101-5 (and the non-blocking items)").
- Expected: The STATUS entry for report 101 lists every finding, W101-1 to W101-12, with its disposition.
- Observed: The STATUS entry (line 501) records W101-1 to W101-5 and "Non-blocking notes included" W101-6 (two tool rows) and W101-12 (building ahead). It does not record W101-7 (the unselected sheet at phone size), W101-8 (no check on builder reasoning), W101-9 (the capability call after the provider change), W101-10 (no implementation locations in the R-BOARD-20 row) or W101-11 (whether the export draws the backing). None of the five is answered in PLANS or TRACEABILITY either.
- Evidence: `docs/STATUS.md` line 501. `grep -n "W101-" docs/STATUS.md`.
- Required correction: List W101-6 to W101-12 in STATUS, each with its disposition: addressed (where), accepted for a later gate, or not adopted (why). Fold the non-blocking items N1–N8 below into the same record.
- Required verification: A guardian audit of the STATUS entry.

## Non-blocking findings

1. **N1, thread-check command list.** "Write, commit or git-changing commands" is less precise than W101-2's list. Enumerate the commands so the check is binary: file writes, edits, moves or deletions (`rm`, `mv`, redirects, the Write/Edit tools) to any path other than the report, and `git add`, `commit`, `push`, `checkout`, `switch`, `reset`, `stash`, `branch`, `tag`, `rebase` and `merge`. Note that `git status --porcelain` does not show ignored paths (`dist/`, `node_modules/`, `test-results/`). Writes to those paths are caught only by the thread check and by the workspace-preservation snapshot, so say so.
2. **N2, named "Player 5" regression.** BL's own caption ("Player 5") at 1180×820 is covered by the general rule ("its own included", and 1180×820 is one of the AC-W-22 sizes). Naming this case as a test title in the R-BOARD-20 test-evidence column would make the regression explicit.
3. **N3, opposition clearance.** The default layout has no opposition (AC-W-4 and AC-W-8 Reset), so "every swimmer" in AC-W-25 never measures an opposition glyph. This matches the supervisor's "in the default layout". The plan should state it, so it does not read as an untested claim.
4. **N4, carried from report 101:**
   - W101-7: the content of the unselected sheet at phone size, and whether the court must stay clear of the sheet with nothing selected.
   - W101-8: a binary check that the review task text contains no builder reasoning. Report 102's task would pass it.
   - W101-9: whether a second `orchestrator_capabilities` call after the provider change is allowed.
   - W101-10: implementation locations for the phone sheet and the caption backing in the R-BOARD-20 row.
   - W101-11: whether the PNG export draws the name backing.
5. **N5, matrix status currency.** Parts 1–3 are committed (3432a2d, 411dad3, 5c72089), yet R-BOARD-1 to R-BOARD-19 all read NOT STARTED, and only R-BOARD-20 reads IN PROGRESS. This understates progress and claims no false completion, so it is not blocking here. Update these rows to IN PROGRESS, or IMPLEMENTED where appropriate, before gates 3–6.
6. **N6, Legend inside "More".** AC-W-20 defines Legend as a toggle with `aria-pressed`. If the phone "More" menu uses `role="menu"` with `menuitem` children, `aria-pressed` is not a permitted attribute there. AC-W-14's axe check could then fail, or the toggle state would be lost. State the pattern: a disclosure of plain buttons that keep `aria-pressed`, or a `menuitemcheckbox` with `aria-checked` and AC-W-20 adjusted for phones only.
7. **N7, "single row" measure.** State the binary measure for the phone tool row: all eight buttons share one top edge within 1 px, and the row fits within `innerWidth` without horizontal scroll. Eight buttons of 44 px need 352 px of the 358 px available, so the row is feasible.
8. **N8, paint order and hit testing.** Putting captions, and so their piece groups, above arrows must not stop drawn arrows from being tapped (AC-W-11, AC-W-14 and AC-W-22). State that hit testing for arrows is unchanged. For example, caption text and backings are `pointer-events: none`.
9. **N9, building ahead (observation carried from W101-12).** Commit 5c72089 (part 3) already contains phone-layout and backing work under AC-W-24 and AC-W-25 (`whiteboard.css`, `Court.tsx`, `labels.ts`, and the related tests). None of it may be marked IMPLEMENTED or used as evidence for AC-W-24 or AC-W-25 until those criteria pass a guardian audit. Gates 3–6 judge it under AC-W-18's gate-order rule. The builder's note that "gates 1 and 6 are not completion gates" does not exempt building from AC-W-18's "gates 1–2 … PASS … before … building".

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-18 (settings clause) | PASS (W101-1 closed) | Not under audit at this gate | Manual procedure in the R-BOARD-18 row |
| AC-W-18 (review isolation) | FAIL (W102-3) | Not under audit | Manual procedure in the R-BOARD-18 row |
| AC-W-19 | PASS (W101-1 closed) | Not under audit | Manual procedure in the R-BOARD-19 row |
| AC-W-1 to AC-W-17, AC-W-20 to AC-W-23 | PASS (text unchanged since report 100; not weakened by revision 11) | Not under audit | Not under audit |
| AC-W-24 | FAIL (W102-1) | Not under audit | Planned in the R-BOARD-20 row |
| AC-W-25 | FAIL (W102-2) | Not under audit | Planned in the R-BOARD-20 row |
| STATUS record of report 101 | FAIL (W102-4) | n/a | n/a |
| D-6 to criterion mapping | PASS | n/a | n/a |
| Part-1 and part-2 feedback quotes in STATUS | PASS (verbatim, checked against implementation-thread positions 192 and 303) | n/a | n/a |

Weakening check (gate 6):

- `git diff 70ce682 3946fa4 -- docs/PLANS.md` changes only the revision note, AC-W-18, the new isolation paragraph, AC-W-19, and AC-W-24 and AC-W-25 (both added in revision 10). AC-W-1 to AC-W-17 and AC-W-20 to AC-W-23 are textually unchanged.
- Changes from revision 10 to revision 11 in AC-W-24 are stricter or equal. "Outside the sheet's box" became "above the sheet's top edge". An undefined scroll state became `scrollY` 0 at 390×844. "Every sheet control" became a named list.
- Moving Squad, Boards, Legend, Export and Present into the "More" menu on phones keeps them operable at 390. This satisfies AC-W-3's "operate every toolbar control" at 390, and the menu items keep the 44×44 rule.
- The Codex-era checks for reports 92–100 survive intact.
- SPEC R-BOARD-20 is unchanged since ab9cf44, and it agrees with one row of icons ("a compact icon row").
- No weakening found.

Matrix consistency:

- The R-BOARD-18, R-BOARD-19 and R-BOARD-20 rows match the revised criteria, apart from the gaps in W102-1 to W102-3.
- The status column understates progress (N5).
- Every allowed status value is used correctly, and none is VERIFIED.

## Unmapped requirements

None are wholly unmapped. R-BOARD-18 and R-BOARD-20 are mapped incompletely, as described in W102-1 to W102-3.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse HEAD feat/coach-whiteboard main feat/embedded-wiki` | PASS | 3946fa4…, 3946fa4…, a6fc7ab…, 2fba9f3… |
| `git status --porcelain` at audit start | PASS | Empty |
| `git branch -r` | PASS | No `origin/feat/coach-whiteboard` |
| `git diff --word-diff ab9cf44 3946fa4 -- docs/{PLANS,TRACEABILITY,STATUS}.md docs/evidence/whiteboard/part-log.md` | PASS (read) | Changes as described in the scope section |
| `git diff 70ce682 3946fa4 -- docs/PLANS.md` (removed AC lines) | PASS | Only AC-W-18 and AC-W-19 changed among the criteria approved by report 100 |
| `grep -n "Codex review task\|other than codex" docs/PLANS.md` | PASS | Only the version-scoped clause in AC-W-18 (line 427) |
| `t3_thread_read` owner thread, position 947 | PASS | "just use opus 5.5 not gpt", createdBy user |
| `t3_thread_read` implementation thread, positions 192, 303 and 311 | PASS | Feedback and D-6 relay match STATUS and D-6 |
| `t3_thread_read` implementation thread activity, positions 356–367 | PASS | One `delegate_task` for report 102 with the D-6 settings. Isolation baseline printed. The builder made no repository edits after delegation; part-4 drafts went to `/Volumes/CoachRAM/scripts` |
| `grep -n "W101-" docs/STATUS.md` | FAIL | W101-7 to W101-11 are not recorded (W102-4) |
| `npm` validation commands | NOT RUN | Plan-only gate; implementation evidence is out of scope |

Isolation note for this review: during the audit I created only this report file. I made no commits, staged nothing, changed no branch or ref, and edited no other file.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Required next steps under AGENTS.md:

1. Record W102-1 to W102-4 and N1 to N9 in `docs/STATUS.md`, together with the report-101 items listed in W102-4.
2. Correct AC-W-24, AC-W-25 and the AC-W-18 "Review isolation" paragraph, and update the R-BOARD-18 and R-BOARD-20 traceability rows.
3. Resubmit the same gate 1 and gate 6 scope to a fresh guardian.
