# Plan Guardian Audit

Audit run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). This is report 103.

Audited commit: `97280e15257d46f2c94d1b2f490e2902374f603f` on `feat/coach-whiteboard`. It contains plan revision 12 (`80d8328`) and the isolation-baseline part-log commit (`97280e1`). The audit compares them with `3946fa4`, which report 102 rejected, and with `70ce682`, which report 100 approved.

## Audit scope

- Audit type: AGENTS.md gate 1 (material change to `docs/PLANS.md`) and gate 6 (a change affecting previously approved requirements). This is a plan audit. Implementation evidence is not under audit. Code and config were read only to establish context, for example which Playwright projects run `whiteboard.spec.ts`.
- Milestone: W, coach whiteboard amendment.
- Specification revision: `docs/SPEC.md` R-BOARD-20 (line 222), unchanged since ab9cf44.
- Plan revision: 12. It changes the revision note, the AC-W-18 "Review isolation" paragraph, AC-W-24 and AC-W-25. Also in scope: the R-BOARD rows of `docs/TRACEABILITY.md`, the last three entries of `docs/STATUS.md`, `docs/DECISIONS.md` D-6 (unchanged) and part-log rows 10–12.
- Git revision: `97280e1`. At the start of the audit `git status --porcelain` was empty. `HEAD` and `feat/coach-whiteboard` were 97280e1, `main` was a6fc7ab and `feat/embedded-wiki` was 2fba9f3. No `origin/feat/coach-whiteboard` exists.

## Verdict

Verdict: FAIL

## Coverage summary

- Mandatory requirements in scope: 3 (R-BOARD-18, R-BOARD-19 and R-BOARD-20). R-BOARD-1 to R-BOARD-17 were checked only for weakening and status currency.
- Fully traced: 1 (R-BOARD-19).
- Partially traced: 2. R-BOARD-18 has W103-1. R-BOARD-20 has W103-2 to W103-5.
- Missing: 0.
- Verified complete: 0. This gate verifies no requirement.
- Failed: 0 implementation failures. Five blocking plan findings (W103-1 to W103-5).
- Blocked: 0.

### Source checks done independently

- **Delegation of this review:** implementation thread `thread:delegated-task:command%3Amcp%3Abdada637-…f23306ba-…`, position 380. One `delegate_task` call with provider claudeAgent, model claude-opus-5-5, options effort high and fastMode false, role review and mode async. Its title is "Guardian (Opus) gates 1 and 6: whiteboard plan revision 12". The task tells the agent to read plan_guardian.toml and AGENTS.md and act as the plan guardian, and it gives the scope, the files, the report path and the output rules. It contains no assessment of whether the work is correct. The two factual pointers, "FAIL, W102-1 to W102-4 and notes N1–N9" and "last full approval … PASS at 70ce682", are pointers to the record, not assessments. This satisfies the new task-content rule (W101-8) and part-log row 12.
- **Isolation baseline:** position 379. The command that made commit 97280e1 printed `97280e1…`, `a6fc7ab…`, `2fba9f3…` and a status line count of `0`. This matches part-log row 12 and the state I observed at the start of the audit.
- **Isolation after review 102:** part-log row 11 now records HEAD 3946fa4, the three refs, and `?? docs/evidence/guardian/102-…md` as the only status line. The same command recorded these values (position 379) before it made revision-12 edits, as the rule requires.
- **Builder activity during this review:** positions 381–383. After the delegation the builder only reasoned and replied, and it states that "the repo stays frozen until report 103 comes back". It made no write, commit or git command after position 380.
- **No other agent:** activity positions 376–384 show only the one `delegate_task` call. No `task_status` call, sleep or watcher was used on the running review.

## Closure of report 102 findings and notes

| Item | Status | Evidence in revision 12 | Remaining gap |
|---|---|---|---|
| W102-1 (AC-W-24 bench case, 390×664 scroll, Done, scrollY while operating) | **Partially closed** | At 390×844 there are four fresh-load cases: hint showing, F, bench member Player 7, and O1. Each requires `scrollY` 0, no test scrolling, and the pool and both bench boxes above the sheet. Done's result is stated ("no piece selected afterwards and the sheet no longer displayed"). `scrollY` must still be 0 after each sheet control. At 390×664, tapping F from a fresh, unscrolled load must leave `scrollY` 0 and F's glyph above the sheet. | At 390×664 no bench member is tapped and no exemption is stated (W103-2). The phone "nothing selected" rule now conflicts with AC-W-20 (W103-3). |
| W102-2 (backing beneath its text; puck) | **Closed** | "The backing is painted before (beneath) its own text". The clearance set now ends "… and from the puck". The R-BOARD-20 test column names "paint order, puck". | None |
| W102-3 (isolation rule impossible for report 101) | **Partially closed** | PLANS now scopes snapshots to "from report 102" and adds "Report 101 … is checked by its thread alone". | The R-BOARD-18 row was not mirrored, and part-log row 10 was not annotated. Both were part of the required correction (W103-1). |
| W102-4 (STATUS lacks W101-6 to W101-12) | **Closed** | STATUS records W101-6 to W101-12. The revision-12 paragraph gives where each was addressed, and W101-12's disposition (code in 5c72089 is not evidence until approval) is stated under N9. | None |
| N1 (enumerate thread-check commands; ignored paths) | **Closed** | The commands are enumerated, and the paragraph notes that `git status --porcelain` omits `dist/`, `node_modules/` and `test-results/`, which are caught by the thread check and the workspace snapshot. | Not mirrored in the R-BOARD-18 row (part of W103-1). |
| N2 (named "Player 5" test) | **Closed** | PLANS and the R-BOARD-20 row name the test "Player 5 clear of BL's glyph and the court lines at 1180×820". | None |
| N3 (default layout has no opposition) | **Not closed: new defect** | The added sentence says opposition glyphs "are measured in the AC-W-23 crowded case instead". | The AC-W-23 crowded case has no opposition player (W103-4). |
| N4 (W101-7 to W101-11) | **Mostly closed** | W101-7: the hint rules in the sheet and visibility case (1). W101-8: the task-content rule. W101-9: the second capability call is permitted. W101-10: implementation locations are in the R-BOARD-20 row. W101-11: "The PNG export draws the backings exactly as on screen." | W101-7's resolution conflicts with AC-W-20 (W103-3). W101-11 has no binary measure and no planned test (W103-5). |
| N5 (matrix status currency) | **Closed** | R-BOARD-1 to R-BOARD-14 and R-BOARD-16 to R-BOARD-19 are IN PROGRESS. R-BOARD-15 stays NOT STARTED, and `grep -i whiteboard` over `scripts/offline-plugin.ts`, `scripts/check_wiki_build.mjs` and the offline tests finds no work. No row reads VERIFIED. | None |
| N6 (Legend inside "More") | **Closed** | "More" is a disclosure button with `aria-expanded` that reveals plain buttons, and Legend keeps `aria-pressed`. | None (the R-BOARD-20 row still says "More menu"; see non-blocking note 1) |
| N7 ("single row" measure) | **Closed** | "All eight share one top edge within 1 px and the row fits within `innerWidth` without horizontal scrolling." | None |
| N8 (hit testing of arrows) | **Closed in plan text** | "Caption text and backings have `pointer-events: none`, so hit testing of pieces and arrows is unchanged." | No planned test (part of W103-5). |
| N9 (building ahead) | **Closed** | STATUS states that the phone-sheet and backing code in 5c72089 is not evidence for AC-W-24 or AC-W-25 until those criteria pass, and that their browser evidence will be produced after approval. The builder made no repository change during this review (positions 381–383). | Gates 3–6 still judge AC-W-18's gate-order rule for the 5c72089 work. |

## Blocking findings

### W103-1: The W102-3 correction is not mirrored in the R-BOARD-18 traceability row or in part-log row 10

- Severity: Blocking. The verification procedure in the matrix still demands a check that cannot pass for report 101.
- Requirement: R-BOARD-18, AC-W-18 "Review isolation". The required correction of W102-3, bullets 3 and 4.
- Expected: The R-BOARD-18 row says "review isolation … for each Opus review from report 102, and a thread-only check for report 101". It names the enumerated thread check and the review-task content check. Part-log row 10 records that report 101 had no isolation snapshot and is checked by its thread only.
- Observed: The R-BOARD-18 row is unchanged from revision 11 except for its status. It still reads "review isolation (HEAD, refs and git status before and after each Opus review)". This includes report 101, which is exactly the impossible check that W102-3 removed from PLANS. The row also does not mention the enumerated command list, the review-task content rule or the capability-call allowance. Part-log row 10 is unchanged: `git diff 3946fa4 97280e1 -- docs/evidence/whiteboard/part-log.md` touches only rows 11 and 12.
- Evidence: `docs/TRACEABILITY.md`, row R-BOARD-18. `docs/evidence/whiteboard/part-log.md`, row 10. Report 102, W102-3 "Required correction".
- Required correction: Revise the R-BOARD-18 manual-verification text to match the revision-12 paragraph:
  - snapshots before and after each review from report 102;
  - a thread-only check for report 101;
  - the enumerated write and git commands, including the ignored-path note;
  - each review task limited to the scope, the files, the report path and the output rules;
  - one capability call before the first delegation, plus one permitted after D-6.

  Append to part-log row 10: "no isolation snapshot (rule introduced in revision 11); checked by runner thread only; builder changed the work tree during this review; FAIL, satisfies no gate".
- Required verification: A guardian audit of the R-BOARD-18 row and part-log row 10.

### W103-2: AC-W-24 at 390×664 still names only F and gives no exemption for a bench member

- Severity: Blocking. A remaining part of W102-1.
- Requirement: R-BOARD-20 ("so the whole court stays visible while a player is edited"). W102-1 required correction, bullet 2: "Name which pieces are tapped, at least F and one bench member, or state why a bench member is exempt at that height."
- Expected: At 390×664 the test either taps a bench member from an unscrolled page and finds it above the sheet with `scrollY` unchanged, or the plan states why bench members are exempt at that height. A possible reason is that the bench boxes lie below the fold at `scrollY` 0, so selecting one already needs a scroll. In that case the plan states what is required instead, for example that a bench member selected after the user scrolls stays above the sheet top.
- Observed: The 390×664 sentence covers only "tapping F's centre". There is no bench-member case and no exemption. The builder's own note (implementation-thread position 332, cited in report 102) says that at 390×664 "the bottom sheet covers the bench boxes". This is the failure the check is meant to detect. The `mobile` Playwright project (iPhone 13, 390×664) runs `whiteboard.spec.ts` (PLANS line 396), so this is the phone size actually tested.
- Evidence: `docs/PLANS.md` line 448 (AC-W-24, "At 390×664 …"). Report 102, W102-1 observed item 2.
- Required correction: Add a 390×664 bench-member case (Player 7) with the same `scrollY` and above-the-sheet rule as F. Or write an explicit exemption with its reason and the alternative binary condition that applies.
- Required verification: A guardian audit of the revised AC-W-24 sentence and the R-BOARD-20 row.

### W103-3: The phone rule for an empty selection contradicts AC-W-20's "Nothing selected." status, which runs at 390

- Severity: Blocking. A gate-6 conflict with a criterion approved in report 100.
- Requirement: R-BOARD-20 and AC-W-20 (approved at 70ce682). W101-7, carried as N4.
- Expected: For every size it runs at, the plan says one thing about what the selection area shows when nothing is selected after the hint is dismissed.
- Observed:
  - AC-W-20's hint rule has no width limit: "whenever nothing is selected after the hint has been dismissed, the toolbar shows the status 'Nothing selected.'" Its browser test checks "then deselecting (hint still gone, 'Nothing selected.' shown)".
  - Per PLANS line 396, the `mobile` (390, touch) project runs `whiteboard.spec.ts`, so this transition is required at 390×664.
  - Revision 12's AC-W-24 says "AC-W-20's hint rules apply inside it: … after the hint is dismissed it is not displayed while nothing is selected". Done's result is "the sheet no longer displayed".
  - At 390 the two criteria require opposite outcomes after a deselect. No sentence says which governs below 700 px. Either the approved AC-W-20 transition is silently narrowed to ≥ 700 px, or AC-W-24 cannot pass.
- Evidence: `docs/PLANS.md` line 441 (AC-W-20 Hint), line 448 (AC-W-24) and line 396 (projects).
- Required correction: State the phone behaviour explicitly. One option: "Below 700 px, after the hint has been dismissed and nothing is selected, the sheet is not displayed and the 'Nothing selected.' status of AC-W-20 is not shown; AC-W-20's deselect transition is asserted at widths ≥ 700 px, and at 390 the test asserts that the sheet is absent instead." The other option is to keep a compact "Nothing selected." status in the sheet. That would also need visibility case (1) for the post-hint state, and a change to Done's result. Mirror the choice in the R-BOARD-20 row. This narrows the scope of an approved criterion, so STATUS must record it as a deliberate change that answers W101-7.
- Required verification: A guardian audit of AC-W-20 and AC-W-24 together.

### W103-4: AC-W-25 says opposition glyphs are measured in the AC-W-23 crowded case, which has no opposition players

- Severity: Blocking. A coverage claim that no criterion fulfils. It answers N3 incorrectly.
- Requirement: R-BOARD-20 ("names have a light backing that keeps them … clear of glyphs"). N3.
- Expected: The plan states, without inaccuracy, either that opposition clearance is outside the "default layout" requirement or how and where it is measured.
- Observed: AC-W-25 says "The default layout has no opposition players, so opposition glyphs are measured in the AC-W-23 crowded case instead." The AC-W-23 crowded case is: "F is dragged from its anchor to (382, 262), between ML and MM, then ML is rotated right twice (90°)." It adds no opposition player, and neither does AC-W-4, AC-W-8 Reset nor any other criterion with a defined layout. A test writer cannot satisfy the sentence as written. They would have to invent an opposition placement, which is undefined, or ignore the sentence, which is a silent waiver. The sentence also implies backing clearance in that case, which AC-W-23 does not measure, since it checks caption text boxes only.
- Evidence: `docs/PLANS.md` line 444 (AC-W-23 crowded case) and line 449 (AC-W-25).
- Required correction: Either (a) replace the sentence with "The default layout has no opposition players; opposition clearance is not part of this criterion", which matches SPEC's "in the default layout", or (b) define a reproducible opposition case, for example O1 added and dragged to stated coordinates near BL, and apply the AC-W-25 text-and-backing clearance rule to it. Then name that test in the R-BOARD-20 row.
- Required verification: A guardian audit of the revised AC-W-25 sentence and the R-BOARD-20 row.

### W103-5: Two clauses added to AC-W-25 have no binary measure or planned test

- Severity: Blocking. The guardian rules require every criterion to have test evidence where automation is possible, and both clauses can be automated.
- Requirement: R-BOARD-20 and R-BOARD-13 (export). N4/W101-11 and N8.
- Expected: Each new clause has a binary measure and appears in the test-evidence column of a traceability row.
- Observed:
  1. "The PNG export draws the backings exactly as on screen." "Exactly as on screen" has no measure, such as a pixel colour, a region or a tolerance. Neither the R-BOARD-13 row (PNG pixel checks: "outline, goals, arrows, legend symbols, labels, key, border") nor the R-BOARD-20 row plans a backing check on the export.
  2. "Caption text and backings have `pointer-events: none`, so hit testing of pieces and arrows is unchanged." No test is planned in the R-BOARD-20 or R-BOARD-14 row to show that an arrow or piece under a caption backing can still be tapped. The paint-order change (captions above arrows) is exactly what could break this.
- Evidence: `docs/PLANS.md` line 449. `docs/TRACEABILITY.md`, rows R-BOARD-13, R-BOARD-14 and R-BOARD-20.
- Required correction:
  - Export: for example, "in the decoded PNG, the pixels of each label's backing rectangle outside its glyph strokes are within 8 of #FFFFFF blended at the backing opacity over the pool colour, sampled at three points per backing". Add it to the R-BOARD-13 or R-BOARD-20 test column.
  - Hit testing: require that `getComputedStyle(...).pointerEvents` is `none` for every caption text and backing, and that `document.elementFromPoint` at a point on a default arrow that lies under a caption backing returns the arrow's hit shape (or that tapping there selects the arrow). Add this to the R-BOARD-20 test column.
- Required verification: A guardian audit of the revised AC-W-25 and the R-BOARD-13 and R-BOARD-20 rows.

## Non-blocking findings

1. The R-BOARD-20 test-evidence column still says "More menu", while PLANS now specifies a disclosure of plain buttons. Change it to "More disclosure (aria-expanded, Legend aria-pressed)" so the row cannot be read as a `role="menu"` requirement.
2. STATUS gives each W101 disposition only indirectly, through the list in the revision-12 paragraph. That is acceptable, but a per-item "addressed in <criterion>" form would make later audits faster.
3. AC-W-24 visibility case (4) ("after tapping O1 on a board with one opposition player"), from a fresh load, implies operating "Add opposition" first. State that this step is done through the tool row with no scrolling, so the `scrollY` 0 condition covers it.
4. At gates 3–6, the guardian must check report 101's runner thread for write and git commands, as the paragraph now requires. It must also confirm the isolation-after record for this review (report 103) in part-log row 12 before the builder makes any further change.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-18 (settings clause) | PASS (unchanged since report 102) | Not under audit | Manual procedure in the R-BOARD-18 row |
| AC-W-18 (review isolation paragraph) | PASS on plan text | Not under audit | FAIL: the R-BOARD-18 row is not mirrored (W103-1) |
| AC-W-19 | PASS (unchanged) | Not under audit | Manual procedure in the R-BOARD-19 row |
| AC-W-1 to AC-W-17, AC-W-21 to AC-W-23 | PASS (text unchanged since report 100, not weakened) | Not under audit | Not under audit |
| AC-W-20 | FAIL (W103-3: contradicted at 390 by AC-W-24) | Not under audit | Planned in the R-BOARD-20 row |
| AC-W-24 | FAIL (W103-2, W103-3) | Not under audit | Planned in the R-BOARD-20 row |
| AC-W-25 | FAIL (W103-4, W103-5) | Not under audit | Planned in the R-BOARD-20 row, incomplete |
| STATUS record of reports 101 and 102 | PASS | n/a | n/a |
| Delegation of report 103 under D-6 and AC-W-18 | PASS | Part-log row 12; implementation thread, position 380 | n/a |
| Isolation baseline for report 103 | PASS | Implementation thread, position 379; observed refs and status | n/a |

Weakening check (gate 6):

- `git diff 70ce682 97280e1 -- docs/PLANS.md` changes only the revision note, AC-W-18, the isolation paragraph, AC-W-19, and the added AC-W-24 and AC-W-25. AC-W-1 to AC-W-17 and AC-W-20 to AC-W-23 are textually unchanged.
- Revision 11 to revision 12 changes to AC-W-24 and AC-W-25 are stricter or equal, with one exception. The phone rule for an empty selection in effect overrides AC-W-20's "Nothing selected." status at 390 without saying so (W103-3).
- The isolation snapshot rule moves from "from report 101" to "from report 102". This narrows its scope, but report 101 could not satisfy the rule and returned FAIL, so it satisfies no gate. A thread-only check replaces the snapshot for report 101. W102-3 required this change, so it is not a weakening.
- SPEC and D-6 are unchanged since ab9cf44.

## Unmapped requirements

None are wholly unmapped. R-BOARD-18 is mapped incompletely in the matrix (W103-1). R-BOARD-20 has the gaps in W103-2 to W103-5.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse HEAD feat/coach-whiteboard main feat/embedded-wiki` | PASS | 97280e1…, 97280e1…, a6fc7ab…, 2fba9f3… |
| `git status --porcelain` at audit start | PASS | Empty |
| `git branch -r` | PASS | No `origin/feat/coach-whiteboard` |
| `git diff --word-diff 3946fa4 97280e1 -- docs/{PLANS,STATUS,TRACEABILITY}.md docs/evidence/whiteboard/part-log.md` | PASS (read) | Changes as described above. The R-BOARD-18 row changes only its status, and part-log row 10 is unchanged. |
| `git diff 70ce682 97280e1 -- docs/PLANS.md` (changed lines) | PASS | Only the note, AC-W-18, isolation, AC-W-19, AC-W-24 and AC-W-25 |
| PLANS line 396 and `playwright.config.ts` projects | Read | `mobile` (iPhone 13, 390×664) and `desktop` run `whiteboard.spec.ts`, so the AC-W-20 hint transitions run at 390 |
| `t3_thread_read` implementation thread, activity positions 376–384 | PASS | One `delegate_task` call with the D-6 settings and a task with no assessment. The baseline printed. No repository change after the delegation. |
| `grep -i whiteboard` over the offline plugin, the build check and the offline tests | PASS | No match, so NOT STARTED is correct for R-BOARD-15 |
| `npm` validation commands | NOT RUN | Plan-only gate |

Isolation note for this review: I created only this report file. I made no commits, staged nothing, changed no branch or ref, and edited no other file. I ran read-only shell and git commands and read the implementation thread with `t3_thread_read`.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Required next steps under AGENTS.md:

1. Record W103-1 to W103-5 and the non-blocking notes in `docs/STATUS.md`.
2. Correct the R-BOARD-18 row and part-log row 10 (W103-1).
3. Correct AC-W-24: the 390×664 bench case or its exemption (W103-2), and the empty-selection rule against AC-W-20 (W103-3).
4. Correct AC-W-25: the opposition sentence (W103-4), and the measures and planned tests for the export backing and hit testing (W103-5).
5. Update the R-BOARD-13, R-BOARD-14 and R-BOARD-20 rows to match.
6. Record the isolation-after state for this review in part-log row 12, then resubmit the same gate 1 and gate 6 scope to a fresh guardian.
