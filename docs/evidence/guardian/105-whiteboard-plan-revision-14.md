# Plan Guardian Audit

This is report 105. It was run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6).

Audited commit: `8885abb742f5c896f0c48e805be1e8dacd0bff42` on `feat/coach-whiteboard`. It contains plan revision 14 (`e4ec830`) and the part-log commit for review 14 (`8885abb`). The audit compares them with `d4f6fb8`, which report 104 rejected, and with `70ce682`, which report 100 approved.

## Audit scope

- Audit type: AGENTS.md gate 1 (material change to `docs/PLANS.md`) and gate 6 (a change affecting previously approved requirements). This is a plan audit, so implementation evidence is not under audit. I read `src/whiteboard/Court.tsx` only to check that the new opposition-number backing can be tested: lines 150 and 166 show that `O<n>` is a caption item drawn with its own `caption-backing` rect.
- Milestone: W, coach whiteboard amendment.
- Specification revision: `docs/SPEC.md` R-BOARD-20. `git diff d4f6fb8 HEAD -- docs/SPEC.md docs/DECISIONS.md` is empty (0 lines).
- Plan revision: 14. It changes four things:
  - the revision note;
  - the AC-W-18 review-isolation paragraph (one-command records from report 105);
  - AC-W-24 (case (4) Add-opposition step, new case (5));
  - AC-W-25 (opposition-number backing, `fill` in the export comparison).

  Also in scope: the R-BOARD-13, R-BOARD-18 and R-BOARD-20 rows of `docs/TRACEABILITY.md`, the last two entries of `docs/STATUS.md`, and part-log rows 12–14.
- Git revision: `8885abb`. At audit start `git status --porcelain` was empty. `HEAD` and `feat/coach-whiteboard` were 8885abb…, `main` was a6fc7ab… and `feat/embedded-wiki` was 2fba9f3…. `git branch -r` lists no `origin/feat/coach-whiteboard`. These values match the builder's isolation-before record quoted in the review task.

## Verdict

Verdict: FAIL

## Coverage summary

- Mandatory requirements in scope: 3 (R-BOARD-18, R-BOARD-19 and R-BOARD-20). R-BOARD-13 was checked for its mirrored AC-W-25 clause, and R-BOARD-1 to R-BOARD-17 only for weakening.
- Fully traced: 2 (R-BOARD-19, R-BOARD-20).
- Partially traced: 1 (R-BOARD-18; see W105-1).
- Missing: 0.
- Verified complete: 0. This gate verifies no requirement.
- Failed: no implementation failures. There is one blocking record and procedure finding (W105-1).
- Blocked: 0.

### Source checks done independently

These positions are in the implementation thread "Coach whiteboard: interactive 1-3-2 Strike board for iPad", read with `t3_thread_read`, activity view.

- **Isolation-after for report 104 (position 397).** This was the first command after the notification at position 394 that report 104 had finished, and it came before any edit. It ran one `echo "HEAD $(git rev-parse --short HEAD) feat/coach-whiteboard … main … feat/embedded-wiki …"` followed by `git status --porcelain`, plus read-only `sed` and `grep` of reports 103 and 104. Output:
  - `HEAD d4f6fb8 feat/coach-whiteboard d4f6fb8 main a6fc7ab feat/embedded-wiki 2fba9f3`
  - `?? docs/evidence/guardian/104-whiteboard-plan-revision-13.md`

  Part-log row 13 records exactly this.
- **Revision-14 edits and commits (position 401).** A single shell invocation:
  - edits PLANS, TRACEABILITY, the part log and STATUS;
  - commits `e4ec830`, appends row 14 and commits `8885abb`;
  - prints the isolation-before record `HEAD 8885abb feat/coach-whiteboard 8885abb main a6fc7ab feat/embedded-wiki 2fba9f3; git status --porcelain: []`;
  - writes that record to `/Volumes/CoachRAM/iso-before-14.txt` with the note "this note is committed as part of the next builder commit, after the review".
- **Delegation of this review (position 403).** One `delegate_task` with provider claudeAgent, model claude-opus-5-5, options effort high and fastMode false, role review and mode async. Position 402 records the builder's intent to keep the record off the repository and to put the values in the task. Positions 405–406 are a reply and a checkpoint. No write, commit or git command follows the delegation, and there is no `orchestrator_capabilities` call, `task_status` poll, sleep or watcher.

## Closure of report 104 findings and notes

| Item | Status | Evidence in revision 14 | Remaining gap |
|---|---|---|---|
| W104-1 (R-BOARD-18 row missing three checks) | **Closed** | The row now carries: the thread check for "file writes, edits, moves or deletions outside its report" and for "git add, commit, push, checkout, switch, reset, stash, branch, tag, rebase or merge", with the clause "ignored paths covered only by that thread check and the workspace snapshot"; the clause "review tasks contain only scope, files, report path and output rules"; and "one orchestrator_capabilities call before the first delegate_task plus at most one after D-6". It also adds "one command per record from report 105". The git-command list matches PLANS line 429 exactly. | Abbreviated wording (non-blocking note 1) |
| W104-2 (report 103 notes not in STATUS) | **Closed** | STATUS line 511 records report 103's N1–N4, each with a disposition, and gives W101-6 to W101-12 per item. I checked each disposition against report 101 lines 106–112, and they match. STATUS line 513 records W104-1 to W104-4, all five notes and the revision-14 response. | None |
| W104-3 (part-log rows 12 and 13 isolation records) | **Closed for rows 12 and 13** | Row 12 now states that only `git rev-parse HEAD` (97280e1) and `git status --porcelain` were captured before the edits, that `main` and `feat/embedded-wiki` were printed only after the revision-13 commits, that `feat/coach-whiteboard` was not printed, and that "this record is incomplete". This matches report 104's reading of positions 387 and 389. Row 13 records the one-command isolation-after from position 397 verbatim, and corrects its isolation-before to "printed after the commit … `feat/coach-whiteboard` not printed". PLANS adds "from report 105 each record is the verbatim output of one command that prints all four refs and the status together", and the report-105 before-record complies. | The new procedure for the before-record is not reflected in row 14 or in the plan (W105-1) |
| W104-4 (no visibility case for the "Nothing selected." sheet) | **Closed** | AC-W-24 adds case "(5) after tapping F and then Done, with the sheet showing 'Nothing selected.'". The shared clause binds it: `scrollY` 0, and the pool and both bench boxes inside the viewport and above the sheet's top edge. AC-W-20 says the hint "is dismissed by the first selection", so tapping F and then Done does reach "Nothing selected.". The R-BOARD-20 row lists "(hint, F, bench member, Add opposition then O1, Done)". | Wording (non-blocking note 2) |
| 104 note 1 ("More menu") | **Closed** | The R-BOARD-20 row reads "More disclosure (aria-expanded, Legend aria-pressed)". | None |
| 104 note 2 (Add opposition in case (4)) | **Closed** | "(4) after operating 'Add opposition' from the tool row (no scrolling) and then tapping O1" | None |
| 104 note 3 (export `fill`) | **Closed** | AC-W-25: "same x, y, width, height, fill (#FFFFFF) and fill-opacity". This is mirrored in the R-BOARD-13 row ("captured export markup has the page's caption backings with the same x, y, width, height, fill and fill-opacity (AC-W-25)") and in the R-BOARD-20 row. | None |
| 104 note 4 (does `O<n>` get a backing?) | **Closed** | AC-W-25: "Every player name, bench name, position label and opposition number (O1–O6) … is drawn on a light backing". The R-BOARD-20 row adds "opposition-number backings". `Court.tsx` line 150 makes `O<n>` a caption item, so the clause can be tested. | Coverage of the other AC-W-25 checks in the opposition case (non-blocking note 3) |
| 104 note 5 (record the 390×664 reading) | **Closed** | STATUS line 513, "Recorded reading": SPEC's whole-court sentence is read through the supervisor's 390×844 criterion, and at 390×664 only the selected piece must stay visible. The reason is given. | None |
| 103 notes N1–N4 | **Closed** (N4 carried forward) | N1 and N3 are done as above, and N2 by the per-item W101 list. N4 is recorded as a gate 3–6 obligation. | N4 is to be checked at gates 3–6 |
| W103-1 to W103-5, N1–N9 of report 102, W101-6 to W101-12 | Closed earlier and unchanged | — | None |

## Blocking findings

### W105-1: The isolation-before record for review 105 is held outside the part log, and row 14 says it is committed

- Severity: Blocking. AC-W-18 is a binary record rule, and the part log is its contemporaneous record. Report 104 treated an inaccurate isolation entry as blocking (W104-3), so the same standard applies here.
- Requirement: R-BOARD-18 / AC-W-18 "Review isolation" (PLANS line 429): "before each guardian delegation from report 102 the builder records `git rev-parse HEAD`, … and `git status --porcelain` **in the part log**". The same paragraph also says: "Each review task contains only the scope, the files and commits to read, the report path and the output rules, and no assessment of whether the work is correct".
- Expected: The before-record for review 105 is in the part log, or the plan defines another place for it and row 14 describes it accurately. If the review task is to quote the record, the task-content rule permits that.
- Observed:
  - Part-log row 14 at `8885abb` reads "isolation before: see the one-command record committed with this row". No such record is committed. `git show 8885abb` adds only row 14, and `grep -rn "8885abb" docs/` returns nothing.
  - The record exists only in the implementation thread (position 401), in the review task, and in `/Volumes/CoachRAM/iso-before-14.txt`. That file states it "is committed as part of the next builder commit, after the review".
  - PLANS does not allow a before-record kept outside the repository and committed later. It also does not resolve the underlying constraint: a record taken after the row's own commit cannot be in that commit, and writing it into the tracked part log before delegation would leave the tree dirty, which the isolation check would then flag. Earlier rows handled this with "HEAD = the commit that adds this row".
  - The review task quotes the isolation-before record verbatim. The record is a fact, not an assessment, but the task-content rule as written lists only scope, files and commits, report path and output rules, so it does not cover this.
  - On substance, there is no isolation failure. The quoted record matches what I observed at audit start (HEAD and `feat/coach-whiteboard` 8885abb, `main` a6fc7ab, `feat/embedded-wiki` 2fba9f3, status empty), and nothing ran between the record and the delegation. The defect is in the record and in the procedure the plan defines.
- Evidence: `docs/evidence/whiteboard/part-log.md` row 14; `git show 8885abb`; implementation thread positions 401–403; PLANS line 429.
- Required correction:
  1. Amend the AC-W-18 isolation paragraph to define the before-record procedure that actually runs. For example: the before-record is taken with one command after the commit that adds the review's row and before delegation; it is held verbatim in the builder's thread, quoted in the review task, and appended to the part log in the first builder commit after the review, before any other change is committed.
  2. Amend the task-content rule to permit "the builder's isolation-before record, verbatim", or stop quoting it.
  3. Mirror both changes in the R-BOARD-18 row.
  4. Correct part-log row 14 to state where the record is held and when it will be committed. When it is committed, append the verbatim record and this review's one-command isolation-after.
- Required verification: A guardian audit of PLANS line 429, the R-BOARD-18 row and part-log row 14 against implementation thread positions 401–403, and of the isolation-after record for this review.

## Non-blocking findings

1. **R-BOARD-18 row wording.** The row shortens the PLANS paragraph:
   - It drops the examples "(shell redirects, `rm`, `mv`, the Write or Edit tools)".
   - It drops the names of the ignored paths (`dist/`, `node_modules/`, `test-results/`).
   - It drops "and no assessment of whether the work is correct".

   Copying the PLANS clauses verbatim would let an auditor working from the matrix alone run the exact checks.
2. **AC-W-24 case (5) and "where applicable".** The shared clause says "the tapped piece is selected where applicable". For case (5), state outright that no piece is selected, to match the Done result in the sheet-controls list, so that "tapped piece" cannot be read as F.
3. **Opposition captions in the default-layout checks.** AC-W-25 now gives `O<n>` a backing. However, the pointer-events and `elementFromPoint` checks, the paint-order check and the export backing comparison are all stated for the default layout, which has no opposition. Run them in the opposition case as well (O1 at 560, 240), so the new opposition backings are tested for every property, not only clearance.
4. **Short SHAs in the one-command records.** The records use `git rev-parse --short`. That meets "the verbatim output of one command", but full SHAs would make later ancestry and identity checks unambiguous.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-18 (plan text, including the isolation paragraph) | FAIL (W105-1: the plan does not define the before-record procedure in use) | Not under audit | R-BOARD-18 row complete for the existing clauses (note 1) |
| AC-W-18 (isolation records for reports 103 and 104) | PASS (rows 12 and 13 now accurate) | Part-log rows 12–13; thread positions 397 and 401; report 104 for positions 387 and 389 | n/a |
| AC-W-18 (isolation-before for report 105) | FAIL on the record (W105-1); substance consistent | Thread position 401; review task | n/a |
| AC-W-19 | PASS (unchanged) | Not under audit | Manual procedure in the R-BOARD-19 row |
| AC-W-1 to AC-W-17, AC-W-20 to AC-W-23 | PASS (text unchanged since report 100, not weakened) | Not under audit | Not under audit |
| AC-W-24 | PASS on plan text (note 2) | Not under audit | Planned in the R-BOARD-20 row |
| AC-W-25 | PASS on plan text (note 3) | Not under audit (`Court.tsx` read for testability only) | Planned in the R-BOARD-20 and R-BOARD-13 rows |
| STATUS record of reports 103 and 104 | PASS | STATUS lines 511 and 513 | n/a |
| Delegation of report 105 under D-6 | PASS on settings, no polling; task content is covered by W105-1 | Thread position 403; part-log row 14 | n/a |

### Weakening check (gate 6)

- `git diff --word-diff d4f6fb8 HEAD -- docs/PLANS.md` changes only the revision note, the isolation paragraph, AC-W-24 and AC-W-25. Each change adds an obligation:
  - one-command records;
  - the Add-opposition step and case (5);
  - backings for `O1`–`O6`;
  - `fill` in the export comparison.

  None removes or relaxes a clause.
- The TRACEABILITY changes add test and verification text to R-BOARD-13, R-BOARD-18 and R-BOARD-20. No status changed: all three rows remain IN PROGRESS, and none is marked VERIFIED.
- SPEC and DECISIONS are unchanged.
- Since `70ce682`, the only changed criteria are AC-W-18, AC-W-19, AC-W-24 and AC-W-25, which reports 101–105 have audited. AC-W-1 to AC-W-17 and AC-W-20 to AC-W-23 are textually unchanged.

## Unmapped requirements

None is wholly unmapped. Part of R-BOARD-18 is incomplete: the plan does not define the isolation-before procedure in use (W105-1).

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git status --porcelain` at audit start | PASS | Empty |
| `git rev-parse HEAD main feat/embedded-wiki`; `git log` | PASS | 8885abb…, a6fc7ab…, 2fba9f3…; `feat/coach-whiteboard` is the current branch at 8885abb |
| `git branch -r` | PASS | No `origin/feat/coach-whiteboard` |
| `git log d4f6fb8..HEAD` | PASS | e4ec830 and 8885abb, each with the Co-Authored-By: Claude Opus 5.5 trailer |
| `git diff --word-diff d4f6fb8 HEAD -- docs/PLANS.md docs/STATUS.md docs/TRACEABILITY.md docs/evidence/whiteboard/part-log.md` | Read | Changes as described above |
| `git diff d4f6fb8 HEAD -- docs/SPEC.md docs/DECISIONS.md` | PASS | 0 lines |
| `git show 8885abb` | FAIL against row 14's claim | Adds only part-log row 14; no isolation record (W105-1) |
| `grep` of `Court.tsx` for caption and backing | Read | `O<n>` is a caption item with a `caption-backing` rect (lines 150, 166) |
| Report 101 lines 106–112 vs STATUS W101 dispositions | PASS | Each disposition matches |
| `t3_thread_read` implementation thread, positions 391–406 | PASS with finding | Isolation-after for report 104 is one command before any change; isolation-before for report 105 is outside the repository (W105-1); one `delegate_task` with D-6 settings; no polling |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

I created only this report file. I made no commits, staged nothing, changed no branch or ref and edited no other file. I ran read-only shell and git commands, and I read the implementation and owner threads with `t3_thread_read` and `t3_thread_search`.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Required next steps under AGENTS.md:

1. Record the isolation-after state for this review with one command before making any change.
2. Record W105-1 and non-blocking notes 1–4 in `docs/STATUS.md`.
3. Define the isolation-before procedure in the AC-W-18 paragraph, including whether the review task may quote the record. Mirror it in the R-BOARD-18 row (W105-1).
4. Correct part-log row 14, then commit the review-105 before-record and isolation-after verbatim.
5. Optionally apply notes 1–4.
6. Resubmit the same gate 1 and gate 6 scope to a fresh guardian.
