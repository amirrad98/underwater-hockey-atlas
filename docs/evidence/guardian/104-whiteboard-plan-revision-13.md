# Plan Guardian Audit

Audit run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). This is report 104.

Audited commit: `d4f6fb8e9b36ec2e82f416044098b3400d5f5277` on `feat/coach-whiteboard`. It contains plan revision 13 (`e432ca5`) and the part-log isolation-baseline commit (`d4f6fb8`). The audit compares them with `97280e1`, which report 103 rejected, and with `70ce682`, which report 100 approved.

## Audit scope

- Audit type: AGENTS.md gate 1 (material change to `docs/PLANS.md`) and gate 6 (a change affecting previously approved requirements). This is a plan audit. Implementation evidence is not under audit. Code was read only for context: `src/whiteboard/export.ts` serialises a cloned SVG and loads it into an `Image`, and `src/whiteboard/Court.tsx` draws the opposition caption `O<n>` separately from the badge. Both facts bear on whether the new AC-W-25 measures can be tested.
- Milestone: W, coach whiteboard amendment.
- Specification revision: `docs/SPEC.md` R-BOARD-20 (line 222). `git diff 97280e1 HEAD -- docs/SPEC.md docs/DECISIONS.md` is empty.
- Plan revision: 13. It changes the revision note, AC-W-24 and AC-W-25 (`git diff --word-diff 97280e1 HEAD -- docs/PLANS.md`). Also in scope: the R-BOARD-18 and R-BOARD-20 rows of `docs/TRACEABILITY.md`, the last entry of `docs/STATUS.md` (line 509), and part-log rows 10, 12 and 13.
- Git revision: `d4f6fb8`. At the start of the audit `git status --porcelain` was empty. `HEAD` and `feat/coach-whiteboard` were d4f6fb8…, `main` was a6fc7ab… and `feat/embedded-wiki` was 2fba9f3…. `git branch -r` lists no `origin/feat/coach-whiteboard`.

## Verdict

Verdict: FAIL

## Coverage summary

- Mandatory requirements in scope: 3 (R-BOARD-18, R-BOARD-19 and R-BOARD-20). R-BOARD-1 to R-BOARD-17 were checked only for weakening.
- Fully traced: 1 (R-BOARD-19).
- Partially traced: 2. R-BOARD-18 has W104-1 and W104-3. R-BOARD-20 has W104-4.
- Missing: 0.
- Verified complete: 0. This gate verifies no requirement.
- Failed: 0 implementation failures. Four blocking plan and record findings (W104-1 to W104-4).
- Blocked: 0.

### Source checks done independently

- **Delegation of this review:** implementation thread activity position 390. There is one `delegate_task` call with provider claudeAgent, model claude-opus-5-5, options effort high and fastMode false, role review and mode async. Its title is "Guardian (Opus) gates 1 and 6: whiteboard plan revision 13". The task tells the agent to read plan_guardian.toml and AGENTS.md and act as the plan guardian. It gives the scope, the files, the report path and the output rules. It does not assess whether the work is correct: "FAIL, W103-1 to W103-5" and "PASS at 70ce682" are pointers to the record. This matches part-log row 13.
- **Builder activity during this review:** position 392 is a reply, and position 393 is the checkpoint of position 389's edits. No write, commit or git command follows the delegation. No `task_status` call, sleep or watcher was used.
- **Isolation after review 103:** see W104-3. At position 387, after report 103 finished and before any edit, the builder ran only `git status --porcelain` and `git rev-parse HEAD`. Their output was `?? docs/evidence/guardian/103-…md` and 97280e1…. The `main` and `feat/embedded-wiki` values were printed only at the end of position 389, after the revision-13 edits and both commits. `feat/coach-whiteboard` was not printed at either point.
- **Isolation baseline for report 104:** at the end of position 389, the command that made `d4f6fb8` printed `d4f6fb8…`, `a6fc7ab…`, `2fba9f3…` and a status line count of `0`. It did not print `git rev-parse feat/coach-whiteboard`. I confirmed separately that `feat/coach-whiteboard` = HEAD = d4f6fb8 at the start of this audit.

## Closure of report 103 findings and still-open notes

| Item | Status | Evidence in revision 13 | Remaining gap |
|---|---|---|---|
| W103-1 (R-BOARD-18 row and part-log row 10) | **Partially closed** | The R-BOARD-18 row now reads "before and after each Opus review from report 102; report 101 by its thread only". Part-log row 10 now reads "ran before the isolation rule, without snapshots, and the builder edited files while it ran; checked by its thread only (AC-W-18)". | The row still omits three of the required bullets: the enumerated write and git command check with its ignored-path note, the rule on what a review task may contain, and the one-plus-one `orchestrator_capabilities` allowance (W104-1). |
| W103-2 (390×664 bench case) | **Closed** | "tapping Player 7 on the bench leaves `scrollY` 0, Player 7 selected and its bench glyph inside the viewport and above the sheet". The R-BOARD-20 row adds "390×664 F and bench cases". The whole-court exemption at 390×664 is stated, and its basis is accurate: the verbatim supervisor criterion in STATUS line 495 is "at 390×844 with a player selected, the whole court is inside the viewport". | None |
| W103-3 (phone empty state vs AC-W-20) | **Closed for the conflict; one dependent clause missing** | "AC-W-20's hint rules apply inside it unchanged: … shows the status 'Nothing selected.' whenever nothing is selected". Done now leads to "the sheet showing 'Nothing selected.'". AC-W-20 is textually unchanged, so nothing is narrowed. STATUS records that the implementation will change accordingly. | Report 103 said that this option "would also need visibility case (1) for the post-hint state". No visibility case covers the "Nothing selected." sheet (W104-4). |
| W103-4 (opposition clearance case) | **Closed** | "on the default board, Add opposition once and drag O1 to (560, 240); the same more-than-2-unit clearance then holds for every caption, O1's included, against every glyph and badge, O1's included, and the puck". The case is reproducible. `Court.tsx` draws `O<n>` as a caption separate from the badge, so the clearance can be met. The R-BOARD-20 row names the case. | Non-blocking note 4 |
| W103-5 (export backings; pointer-events) | **Closed** | Pointer-events: the computed value is checked on every caption text and backing, and `elementFromPoint` at each backing centre must return no caption element. Export: the test captures the SVG markup handed to the image loader and compares the backing count, x, y, width, height and fill-opacity with the page. `export.ts` (XMLSerializer, then `new Image()`) makes this testable. Both checks are binary. | Non-blocking note 3 (fill colour; the R-BOARD-13 row) |
| 103 non-blocking 1 ("More menu" in R-BOARD-20 row) | **Open** | The row still reads "More menu". | Non-blocking note 1. W104-2 also applies: it is not recorded in STATUS. |
| 103 non-blocking 2 (per-item STATUS dispositions) | Optional | — | Not recorded in STATUS (W104-2) |
| 103 non-blocking 3 (case (4): Add opposition via the tool row, no scrolling) | **Open** | AC-W-24 case (4) is unchanged. | Non-blocking note 2. Not recorded in STATUS (W104-2). |
| 103 non-blocking 4 (report-101 thread check at gates 3–6; isolation-after for 103 in row 12) | **Partially closed** | Row 12 now has an "isolation after" entry. | The entry misstates what was captured, and when (W104-3). |
| N1–N9 of report 102, W101-6 to W101-12 | Closed (report 103) and unchanged | — | None |

## Blocking findings

### W104-1: The R-BOARD-18 manual-verification text still omits three parts of the W103-1 correction

- Severity: Blocking. The previous required correction is only partly applied.
- Requirement: R-BOARD-18 / AC-W-18 "Review isolation" paragraph (PLANS line 429). Report 103, W103-1 "Required correction", bullets 3–5.
- Expected: The R-BOARD-18 row states every check in the isolation paragraph, so that a later auditor working from the matrix runs all of them:
  - the thread check for writes (redirects, `rm`, `mv`, Write and Edit) and for the listed git commands, with the note that `git status --porcelain` omits `dist/`, `node_modules/` and `test-results/`;
  - each review task containing only the scope, files, report path and output rules;
  - exactly one `orchestrator_capabilities` call before the first delegation, plus one permitted after D-6.
- Observed: The only change to the row is the parenthesis "(… from report 102; report 101 by its thread only)". `grep -n "orchestrator_capabilities\|capability" docs/TRACEABILITY.md` returns nothing. The row does not mention the command enumeration, the ignored paths or the task-content rule. STATUS line 509 describes the W103-1 fix as covering only the report-101 check.
- Evidence: `docs/TRACEABILITY.md` row R-BOARD-18. `git diff --word-diff 97280e1 HEAD -- docs/TRACEABILITY.md`. Report 103 W103-1.
- Required correction: Add the three missing items to the R-BOARD-18 manual-verification column, in the wording of the PLANS isolation paragraph.
- Required verification: A guardian audit of the R-BOARD-18 row against PLANS lines 427–429.

### W104-2: STATUS does not record report 103's non-blocking findings

- Severity: Blocking. AGENTS.md (FAIL, step 1) requires every finding to be recorded in `docs/STATUS.md`. Report 102 raised the same kind of gap as blocking finding W102-4, and report 103's next step 1 was "Record W103-1 to W103-5 and the non-blocking notes in `docs/STATUS.md`".
- Requirement: AGENTS.md verdict handling; AC-W-18 (the per-gate record).
- Expected: STATUS lists report 103's non-blocking notes 1–4 and the disposition of each: done, open, or deliberately not done with a reason.
- Observed: STATUS line 509 lists only W103-1 to W103-5. None of notes 1–4 appears. In particular, "More menu" in the R-BOARD-20 row (note 1) and the Add-opposition step in case (4) (note 3) are still unaddressed and unrecorded.
- Evidence: `sed -n '509p' docs/STATUS.md`. Report 103, "Non-blocking findings" and "Final decision" step 1.
- Required correction: Record report 103's notes 1–4 with their dispositions. Record this report's findings and notes as well.
- Required verification: A guardian audit of STATUS.

### W104-3: Part-log row 12's "isolation after" entry reports values that were not captured at the required time, and omits `feat/coach-whiteboard`

- Severity: Blocking. The part log is the contemporaneous record for AC-W-18, and the isolation rule is binary. It requires the builder to run `git rev-parse HEAD`, `git rev-parse feat/coach-whiteboard main feat/embedded-wiki` and `git status --porcelain` "again when the review completes, before making any change of its own".
- Requirement: R-BOARD-18 / AC-W-18 "Review isolation" (PLANS line 429). Report 103, non-blocking note 4.
- Expected: Row 12 records the output of all three commands, run after report 103 completed and before the revision-13 edits. Alternatively, it states exactly what was captured and when.
- Observed:
  - Implementation thread position 387 is the first command after report 103 finished. It ran only `git status --porcelain && git rev-parse HEAD`.
  - The values for `main` and `feat/embedded-wiki` were printed only at the end of position 389, after the PLANS, TRACEABILITY, STATUS and part-log edits and the commits `e432ca5` and `d4f6fb8`.
  - `git rev-parse feat/coach-whiteboard` was not run at either point.
  - Row 12 nonetheless says "isolation after: HEAD 97280e1, main a6fc7ab, feat/embedded-wiki 2fba9f3, `git status --porcelain` shows only `?? …103…md`". This presents all four values as one post-review snapshot and omits the branch ref. Row 11, for report 102, did record `feat/coach-whiteboard`.
  - The report-104 baseline (row 13) has the same omission. Row 13's claim that "HEAD and feat/coach-whiteboard = the commit that adds this row" is true, because this audit observed it. However, the builder's command did not capture it.
  - On the substance: nothing in position 389 could move `main` or `feat/embedded-wiki`, and report 103's runner was confined to its report. The defect is in the record and the procedure, not in any observed ref movement.
- Evidence: Implementation thread positions 387 and 389. `docs/evidence/whiteboard/part-log.md` rows 11–13.
- Required correction:
  - Annotate row 12 accurately. HEAD and status were captured at review completion, before any change. `main` and `feat/embedded-wiki` were captured after the revision-13 commits. `feat/coach-whiteboard` was not captured, and its value at report 103's completion follows from HEAD 97280e1 on that branch.
  - Annotate row 13 the same way for `feat/coach-whiteboard`.
  - From now on, run all three commands from the rule, verbatim, at both snapshots.
- Required verification: A guardian audit of rows 12–13 against the thread. At the next gate, check that both snapshots use the full command set.

### W104-4: No visibility case covers the phone sheet in its "Nothing selected." state, which revision 13 introduces

- Severity: Blocking. A dependent part of the W103-3 correction that report 103 named for this option and that is missing.
- Requirement: R-BOARD-20 ("the selection controls a bottom sheet, so the whole court stays visible"). AC-W-24. Report 103 W103-3: the "Nothing selected." option "would also need visibility case (1) for the post-hint state, and a change to Done's result".
- Expected: Done's result is changed, and it is. The court-visibility rule also covers the post-hint, nothing-selected sheet that every Done or deselect now leads to. For example: "(5) after tapping F and then Done: `scrollY` still 0, 'Nothing selected.' shown, and the pool rectangle and both bench boxes wholly inside the viewport and above the sheet's top edge".
- Observed: The four 390×844 visibility cases are hint showing, F, Player 7 and O1. After Done the plan requires only "`scrollY` still 0" and the status text. Revision 12 hid the sheet when it was empty. The sheet is now always shown at phone width, and its post-hint height is not constrained by any case. A post-Done sheet that covered the bench boxes would pass every planned check.
- Evidence: `docs/PLANS.md` line 448 (AC-W-24, visibility cases and the Done result). Report 103 W103-3 "Required correction".
- Required correction: Add the post-hint visibility case to AC-W-24 at 390×844. Mirror it in the R-BOARD-20 row as "post-Done 'Nothing selected.' case".
- Required verification: A guardian audit of AC-W-24 and the R-BOARD-20 row.

## Non-blocking findings

1. The R-BOARD-20 test column still says "More menu". Report 103 note 1 asked for "More disclosure (aria-expanded, Legend aria-pressed)".
2. AC-W-24 case (4), "after tapping O1 on a board with one opposition player", should state that "Add opposition" is operated from the tool row with no scrolling, so that the `scrollY` 0 condition covers that step (report 103 note 3).
3. The export-markup comparison checks x, y, width, height and fill-opacity but not `fill` (#FFFFFF). Add `fill` so that a coloured backing in the export fails. Mirror the clause in the R-BOARD-13 test column, since it is part of the AC-W-13 test. The R-BOARD-20 row says only "export-markup backing count".
4. AC-W-25 lists "every player name, bench name and position label" as backed. State whether the opposition caption `O<n>` gets a backing. Its text box is bound by the clearance rule either way.
5. The 390×664 whole-court exemption is a reading of SPEC's "on phones" through the supervisor's verbatim 390×844 criterion. It is accurate, but it is an interpretation. Record it in DECISIONS or STATUS as such.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-18 (plan text, incl. isolation paragraph) | PASS on plan text (unchanged since report 103) | Not under audit | FAIL: the R-BOARD-18 row is incomplete (W104-1) |
| AC-W-18 (isolation records for reports 103 and 104) | FAIL (W104-3) | Part-log rows 12–13; thread positions 387, 389 | n/a |
| AC-W-19 | PASS (unchanged) | Not under audit | Manual procedure in the R-BOARD-19 row |
| AC-W-1 to AC-W-17, AC-W-21 to AC-W-23 | PASS (unchanged since report 100, not weakened) | Not under audit | Not under audit |
| AC-W-20 | PASS (unchanged; the phone conflict is resolved by AC-W-24 adopting it) | Not under audit | Planned in the R-BOARD-20 row |
| AC-W-24 | FAIL (W104-4) | Not under audit | Planned in the R-BOARD-20 row, incomplete |
| AC-W-25 | PASS on plan text (non-blocking notes 3 and 4) | Not under audit | Planned in the R-BOARD-20 row |
| STATUS record of report 103 | FAIL (W104-2) | n/a | n/a |
| Delegation of report 104 under D-6 and AC-W-18 | PASS | Part-log row 13; thread position 390 | n/a |

Weakening check (gate 6):

- `git diff --word-diff 97280e1 HEAD -- docs/PLANS.md` changes only the revision note, AC-W-24 and AC-W-25.
- `git diff 70ce682 HEAD -- docs/PLANS.md` changes only the revision note, AC-W-18 with its isolation paragraph, AC-W-19 and the added AC-W-24 and AC-W-25. Reports 101–103 audited these. AC-W-1 to AC-W-17 and AC-W-20 to AC-W-23 are textually unchanged.
- Revision 13 makes four changes, and each is stricter or equal:
  - It withdraws the hidden-sheet rule in favour of the approved AC-W-20.
  - It replaces "draws the backings exactly as on screen" with a measurable comparison.
  - It replaces "hit testing … is unchanged" with computed-style and `elementFromPoint` checks. AC-W-14 and AC-W-22 still require tapping a piece's centre to select it.
  - It adds the bench and opposition cases.
- The 390×664 whole-court exemption is not a weakening. No approved criterion required the whole court at 390×664, and the supervisor's criterion names 390×844 (see note 5).
- SPEC and DECISIONS are unchanged.

## Unmapped requirements

None are wholly unmapped. R-BOARD-18 is mapped incompletely in the matrix (W104-1). R-BOARD-20 lacks the post-hint visibility case (W104-4).

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse HEAD feat/coach-whiteboard main feat/embedded-wiki` | PASS | d4f6fb8…, d4f6fb8…, a6fc7ab…, 2fba9f3… |
| `git status --porcelain` at audit start | PASS | Empty (0 lines) |
| `git branch -r` | PASS | No `origin/feat/coach-whiteboard` |
| `git log 97280e1..HEAD` | PASS | e432ca5 and d4f6fb8, each with the Co-Authored-By: Claude Opus 5.5 trailer |
| `git diff --word-diff 97280e1 HEAD -- docs/{PLANS,STATUS,TRACEABILITY}.md docs/evidence/whiteboard/part-log.md` | Read | Changes as described. The R-BOARD-18 row changes only its isolation parenthesis (W104-1). |
| `git diff 97280e1 HEAD -- docs/SPEC.md docs/DECISIONS.md` | PASS | Empty |
| `git diff 70ce682 HEAD -- docs/PLANS.md` (changed lines) | PASS | Only the note, AC-W-18 and isolation, AC-W-19, AC-W-24 and AC-W-25 |
| `grep -n 844 docs/STATUS.md` | PASS | Line 495: the supervisor's verbatim criterion "at 390×844 with a player selected, the whole court is inside the viewport" |
| `grep` of `export.ts` and `Court.tsx` | Read | The export serialises a cloned SVG and loads it into an `Image`. The opposition caption `O<n>` is separate from the badge. |
| `t3_thread_read` implementation thread, activity positions 384–393 | PASS with finding | One `delegate_task` with the D-6 settings and a task with no assessment, and no polling. The isolation-after commands are incomplete (W104-3). |
| `npm` validation commands | NOT RUN | Plan-only gate |

Isolation note for this review: I created only this report file. I made no commits, staged nothing, changed no branch or ref and edited no other file. I ran read-only shell and git commands, and I read the implementation thread with `t3_thread_read`.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Required next steps under AGENTS.md:

1. Record W104-1 to W104-4, this report's non-blocking notes and report 103's notes 1–4 in `docs/STATUS.md` (W104-2).
2. Complete the R-BOARD-18 manual-verification text (W104-1).
3. Correct part-log rows 12 and 13. Use the full three-command snapshot from now on (W104-3).
4. Add the post-Done "Nothing selected." visibility case to AC-W-24 and the R-BOARD-20 row (W104-4).
5. Record the isolation-after state for this review using all three commands before making any change. Then resubmit the same gate 1 and gate 6 scope to a fresh guardian.
