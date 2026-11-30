# Plan Guardian Audit

This is report 121. It was run by **Claude Opus 5.5 (claude-opus-5-5, delegated with effort high, fastMode false)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 33 (report 121): plan revision 32" (part-log row 33, implementation thread ed2aecb9 position 400).

Audited commit: `c43e52ec7fb173b05458ebda328f78cf2c61b553` on `feat/coach-whiteboard` (plan revision 32).

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 32 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; no regression from report 120 | **PASS** |
| Gate 2 | Milestone L readiness | **PASS** (building is still held by the gate-6 FAIL, `docs/PLANS.md:469`) |
| Gate 6 | Milestone W plan revisions 18, 19 and 21–32: closure of W120-1 and report 120's non-blocking notes; earlier open items; part-log rows 20–33 and their isolation records | **FAIL** (one finding, W121-1) |

## Audit scope

- Audit type: gate 1 (plan completeness, revision 32 of Milestone L); gate 2 (Milestone L readiness); gate 6 (changes to previously approved Milestone W criteria). This is a plan audit. I read source code and tests only to check facts the plan states or depends on. I ran no measurement this time, because revision 32 makes no measured claim.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `c43e52e`. It is unchanged since `6f46e37` (`git diff 6f46e37 c43e52e -- docs/SPEC.md` is empty).
- Plan revision: 32 (`c43e52e`). The comparison base is `6f46e37`, the commit report 120 audited.
- Git revision: `c43e52e`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `c43e52ec7fb173b05458ebda328f78cf2c61b553`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  I rebuilt the record in the same one-line format in my session scratchpad and compared it with `diff` against `/Volumes/CoachRAM/iso-before-33.txt`. They were identical, and both match the task's before-record. The record's mtime is 15:04:12 −0700, and `c43e52e` was committed at 15:04:11 −0700. At audit start, `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-33.txt -print` listed nothing.

## Verdict

FAIL (gate 6). Gates 1 and 2 PASS.

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6; R-BOARD-14 (AC-W-14); R-BOARD-16 (AC-W-16); R-BOARD-17 (AC-W-17, through AC-L-8's exceptions); R-BOARD-18 (AC-W-18); R-BOARD-19 (AC-W-19); R-BOARD-20 (AC-W-25, AC-W-27).
- Fully traced: R-FORM-1 to R-FORM-6, R-BOARD-14, R-BOARD-16, R-BOARD-17, R-BOARD-18, R-BOARD-19.
- Partially traced: R-BOARD-20 (AC-W-25 test (4)). The structural checks now run in selected states. However, the only marker that identifies an arrow selection line is the new `data-part="arrow-selection"`. The original line that a copy would leave behind does not carry it (W121-1).
- Missing: 0 rows.
- Verified complete: 0. No status was promoted, which is correct for a plan gate. Every R-FORM row is still NOT STARTED, and R-BOARD-14, -18 and -20 are still IN PROGRESS (`git diff 6f46e37 c43e52e -- docs/TRACEABILITY.md` is empty).
- Failed: W121-1.
- Blocked: 0.

### Independent checks

- **Revision-32 diff.** `git diff --stat 6f46e37 c43e52e` touches only these files:
  - `docs/DECISIONS.md`: one appended line, the report-120 amendment to D-12 (`:158`);
  - `docs/PLANS.md`: one line, AC-W-25 (`:449`), in test (4) only;
  - `docs/STATUS.md`: two appended paragraphs (report 120's findings, and revision 32);
  - `docs/evidence/whiteboard/part-log.md`: row 32 completed, row 33 added, the run-2 sentence changed to "21–33 at revision 32", and the review-32 isolation section appended;
  - the committed report 120.

  `git diff 6f46e37 c43e52e -- research src tests package.json docs/SPEC.md docs/TRACEABILITY.md` is empty. `git diff -U0` on PLANS and DECISIONS has exactly two hunks, `DECISIONS.md:158` (an addition) and `PLANS.md:449`. So the following are byte-identical to the text report 120 passed: D-9, D-10, the earlier D-12 text, the library oracle, AC-L-1 to AC-L-9, AC-W-27 (`:450`), AC-L-8 (`:492`) and the revision note at `:469`.
- **The revision-32 edit to test (4)**, in word-diff terms:
  1. The class clause now reads: "no focus ring, selection mark or arrow selection line exists outside `[data-part="piece-marks"]` — that is, no element with class `wb-focus` or `wb-selected`, and no element with `data-part="arrow-selection"`, outside it". It adds that gesture previews keep `wb-ui` "and are not covered". The `wb-ui` class has been removed from the check.
  2. Inside each ring group, the arrow selection line is now identified as `data-part="arrow-selection"`.
  3. New sentence: "These structural checks run with nothing selected, again while case (b)'s arrow is selected, and in each AC-W-27 selection case (ML, O1, the puck, the bench member), so a copied selection mark or arrow line is caught (the overlays are moved, not copied)."
- **D-12 amendment (`DECISIONS.md:158`).** "As before D-12, a selected item hides its own focus ring (only its selection mark shows); the arrow selection line carries `data-part="arrow-selection"`."
- **Where the overlay markers live today.** The `grep` of `src` and of the draft in work-l gives the same picture:
  - The player selection capsule, the puck circle and the bench rect carry `wb-ui wb-selected` (`Court.tsx:173`, `:265`, `:276`; draft `:199`, `:291`, `:302`).
  - The arrow selection line carries **only** `className="wb-ui"`, with stroke #1AA7E6, stroke-opacity .35 and stroke-width 18. It has no `data-part` (`Court.tsx:224`; draft `:250`).
  - No test in `tests/` refers to the arrow selection line by any marker (`grep '1AA7E6\|wb-ui\|selection line'` over `tests/*.ts` is empty).
  - The exporter strips `.wb-ui` and `.wb-focus` (`export.ts:11`).
- **Thread activity, ed2aecb9 positions 395–403** (read with `t3_thread_read`, activity view; 404 items, so 403 is the last).
  - Position 396 is the review-32 completion notification (22:03:49Z), which starts run 17. Run 16 ended at 21:59:03Z, and no run happened between them. So nothing was drafted or measured during review 32.
  - Position 399 is one command:
    1. Its first action writes the review-32 after-record to `/Volumes/CoachRAM/iso-after-32.txt` (mtime 15:04:11).
    2. Then comes the Python edit script, in which each substitution asserts exactly one match.
    3. Then the commit `c43e52e`, then `sleep 1`, then the before-record `iso-before-33.txt` (15:04:12).
  - Position 400 is the only `delegate_task`: claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async. Its task carries the scope, the files, the report path and the verbatim before-record. It makes no claim that the work is correct.
  - Position 402 is the closing owner message:
    - It corrects "crosses 7 label backgrounds" to "7 of 24 points sampled along the ring", which closes report 120's wording note.
    - It restates that tapping empty water drops keyboard focus.
    - It restates the open choice between continuing until a guardian PASS and approving the plan as an owner decision.
  - Run 17 has none of the following: a measurement, another agent start, a `task_status` call, a sleep or loop waiting on the review, or a push.
- **Review-32 records.**
  - The part-log "Before" and "After" lines match `iso-before-32.txt` and `iso-after-32.txt` exactly (`grep -cF` returns 1 for each).
  - The after-record's only untracked path is report 120.
  - "The guardian's find check was empty at audit start" matches report 120.
- **Draft state.** `git -C /Volumes/CoachRAM/work-l status --porcelain` lists the same five modified draft files as in report 120. `find` in work-l, pruning `node_modules` and `.git`, lists nothing newer than `iso-before-32.txt`. So the draft did not change after report 120's measurement.
- **Remote refs.** `origin/main` and `origin/feat/coach-whiteboard` are still `f3690d4`. The last `origin/main` reflog entry is the push at 13:32:05 −0700.
- **Commit trailer.** `c43e52e` carries `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Blocking findings

### W121-1: The arrow selection line is identified only by a marker that a leftover original would not carry, so a copied arrow selection line still passes

- Severity: Low. This is the last piece of W119-1 and W120-1. It is partly caused by report 120's own non-blocking note: that note asked for the `wb-ui` wording to be narrowed and named "the arrow selection line" without giving a selector for it. The builder then dropped `wb-ui` from the check and added a new `data-part` marker.
- Requirement: R-BOARD-20 / AC-W-25 test (4); D-12 and its amendments. D-12 says the ring elements "move out of each piece's group into that top layer", and the top layer "also holds each drawn arrow's … selection line". The revision-32 sentence claims "a copied selection mark or arrow line is caught".
- Expected: In some named state, a build that adds the arrow selection line to the top layer but leaves the original line in the arrow's own group must fail. This is the exact failure W119-1 and W120-1 were raised for: the translucent line painted a second time beneath the caption masks.
- Observed:
  - **What the check identifies.** The only markers the "outside `piece-marks`" check looks for are `.wb-focus`, `.wb-selected` and `[data-part="arrow-selection"]`.
  - **What the original line carries.** Today's arrow selection line (`Court.tsx:224`, and the draft at `:250`) has class `wb-ui` only and no `data-part`. In the most likely copy, the builder writes a new top-layer line that carries `data-part="arrow-selection"` and forgets to delete `:224`. The old line then matches none of the three markers. Before revision 32 it was caught by the `wb-ui` term, which revision 32 removed.
  - **The per-group count.** "Exactly one … arrow selection line (`data-part="arrow-selection"`)" in each `g[data-ring-for]` holds, because the leftover is in the arrow's own group, not in a ring group.
  - **Case (b)'s pixel check.** Hiding the top-layer line leaves the duplicate beneath the masks. Inside a mask box the duplicate is covered, so the kept-point differences still appear and the case passes.
  - **AC-W-27.** It counts `.wb-selected`, which the arrow line has never had. No existing test names the arrow selection line by any marker.
  - **The other three selection overlays are now closed.** A leftover player, puck or bench selection mark keeps its existing `wb-selected` class, so it is caught in the named selected states.
- Evidence: `docs/PLANS.md:449` (test (4) class clause and the new "These structural checks run …" sentence); `docs/DECISIONS.md:158`; `src/whiteboard/Court.tsx:224`; `/Volumes/CoachRAM/work-l/src/whiteboard/Court.tsx:250`; empty `grep` of `tests/*.ts` for any arrow-selection marker; report 120, non-blocking note 1.
- Required correction: In test (4), identify a leftover arrow selection line by something the original already has, or forbid every overlay class in the named states. Either of these would do:
  - **(a)** "In each of these named states no gesture is in progress, so the svg also holds no `.wb-ui` element outside `[data-part="piece-marks"]`." This keeps gesture previews out of the check in general, because none exists in these states.
  - **(b)** "While case (b)'s arrow is selected, its own `g[data-kind="arrow"]` group holds the same child elements (tag, class and `data-part`) as when it is not selected, and no element outside `[data-part="piece-marks"]` has stroke #1AA7E6."

  Optionally, also state the global count in each selected state: the svg holds exactly one `.wb-selected` or `[data-part="arrow-selection"]` element, and it is inside the selected item's `g[data-ring-for]`.
- Required verification: Gate-6 re-audit of AC-W-25 test (4).

## Non-blocking findings

- **D-12 still does not say which taps blur.** The STATUS paragraph for revision 32 now records that the tap rule was deliberately narrowed to "empty water", which closes the recording half of report 120's note. Two cases are still unstated in D-12 or the plan, and in both of them the ring and DOM focus stay together, so the R-BOARD-14 invariant holds:
  - a tap off the water, on the canvas or bench background;
  - a tap on water with the pen, arrow or eraser tool.

  One clause would settle them.
- **Unselected ring groups.** Test (4) asserts "exactly one" selection overlay in a group "while its item is selected". It does not assert none in the other ring groups. The global count suggested under W121-1 would cover this.
- **Carried from reports 111–120:**
  - AC-L-8 lists the D-12 exception before the "One named exception" for D-10, and the D-10 exception still ends "no other existing assertion changes";
  - the export leaves empty `g[data-ring-for]` groups in the clone;
  - "interrupted behind the letters" (SPEC R-BOARD-20);
  - D-11 is not cited in AC-W-18;
  - the AC-L-1 label;
  - the PLANS revision note at `:469` mentions revisions 21 and 22 only, and revisions 23–32 are listed only in STATUS;
  - mask height and fonts in the test browsers;
  - the stale D-8 test title, provenance note and part-log titles;
  - the team-order wording; the AC-L-5 wording; AC-L-7 Escape focus return at 390×664; AC-L-8 relies on AC-W-17's list;
  - AC-W-25 states the paint order and the Player 5 test twice;
  - the STATUS "Next" sentence from revision 20;
  - W109-5 is only in a STATUS note;
  - player selection capsules touch their own label backgrounds on the mask edge (covered by the paint-order assertion; information only).
- **Owner questions.** These are still open. That is acceptable because each reading is recorded:
  - the D-10 "deeper pool blue" alternative;
  - the overrules of the outline gap, D-11 and D-12, including the arrow-overlay, tap-blurs-focus and `arrow-selection` amendments;
  - the "approve the plan yourself" choice (position 402).

  An owner approval would be recorded as an owner decision. It would not be a guardian PASS.

## Closure of report 120 and earlier items

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| W120-1 (structural checks never run while selected) | **Partly closed** | `PLANS.md:449` runs the checks with nothing selected, with case (b)'s arrow selected, and in the ML, O1, puck and bench selection cases. A leftover player, puck or bench mark keeps `wb-selected` and is caught | The arrow selection line is identified only by the new `data-part`, which a leftover original lacks (W121-1) |
| Report 120 note: `wb-ui` would catch gesture previews | **Closed** | Previews are excluded by name | The exclusion removed the only marker the original arrow line has (W121-1) |
| Report 120 note: narrowed D-12 tap rule not recorded | **Closed (recording)** | STATUS revision-32 paragraph | Which taps blur is still unstated (non-blocking) |
| Report 120 note: D-12 selected-hides-focus sentence | **Closed** | `DECISIONS.md:158` | None |
| Report 120 note: owner-message wording ("crosses 7 label backgrounds") | **Closed** | STATUS paragraph; owner told at position 402 ("7 of 24 points sampled along the ring") | None |
| W119-1 (focus-ring half) | **Closed** (as in report 120) | `.wb-focus` is checked outside `piece-marks` in every named state | None |
| W118-1 to W118-5, W117-1 to W117-4, W116-1, W115-1, W115-2, W114-1, W113-1, L112-1, L112-2, W112-1 and earlier | **Closed** (as in reports 113–120) | Text unchanged apart from the edits listed above, none of which weakens them | None |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 32 now records report 120's result (gates 1–2 PASS, gate 6 FAIL) and points to the isolation section.
  - Row 33 is this review. Its settings match position 400: claudeAgent / claude-opus-5-5, effort high, fastMode false, review, async. Its description ("row committed, then `sleep 1`, then the before-record") matches position 399: commit at 15:04:11 and record mtime 15:04:12.
  - Rows 20–31 are unchanged since report 120.
  - The run-2 sentence says "21–33 at revision 32". Rows 21–33 are each a `delegate_task` from thread ed2aecb9.
- **Records.**
  - The review-32 before- and after-records match `iso-before-32.txt` and `iso-after-32.txt` exactly.
  - The after-record was the first action of the command that changed the repository (position 399). Run 17 had no earlier command.
  - "No drafting or measurement by the builder during review 32" matches the thread, where nothing ran between 21:59:03Z and 22:03:49Z, and it matches the unchanged work-l clone.
- **Weakening check.**
  - The `wb-ui` term was removed from the class clause. In general this narrows the check, and that was intended, to keep gesture previews out. In the named states it also loses the detection of a leftover arrow selection line (W121-1).
  - No other assertion, status, requirement or test was removed or weakened.
  - The selected-state runs strengthen test (4) for the player, puck and bench marks.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Byte-identical to revision 31 (no hunk outside `PLANS.md:449`) |
| AC-L-1 | PASS (plan text) | Not built | Unchanged. Research file byte-identical (`git diff 6f46e37 c43e52e -- research` is empty) |
| AC-L-2 to AC-L-7 | PASS (plan text) | Not built | Unchanged |
| AC-L-8 | PASS (plan text) | Not built | Unchanged (`PLANS.md:492`). Its D-12 exception moves the "arrow selection-line element" locator to `[data-ring-for]` |
| AC-L-9 | PASS (procedure text) | n/a | Research file unchanged since report 112's quote check |
| AC-W-14 (as changed by D-12) | PASS (plan text) | `Whiteboard.tsx:297`, `:388`; D-12 amendments | Single-ring check unchanged since revision 31 |
| AC-W-16 | PASS (plan text) | Existing test `tests/whiteboard.spec.ts:48` | Unchanged |
| AC-W-17 | PASS (via AC-L-8) | `tests/whiteboard.spec.ts:388`, `:432` | Unchanged |
| AC-W-18 (text and part-log record) | PASS | `part-log.md` rows 32–33 and the review-32 section | Exact matches |
| AC-W-18 (isolation, reviews 32–33) | PASS | `iso-before-32.txt`, `iso-after-32.txt`, `iso-before-33.txt` | Exact matches. `find -newer` empty at start. Positions 395–403 verified |
| AC-W-19 | PASS (plan text, STATUS, row) | STATUS run-2 paragraph | Unchanged |
| AC-W-25 (revision 32, test (4)) | FAIL | `Court.tsx:173`, `:224`, `:265`, `:276` | Player, puck and bench mark copies are now caught in the selected states. A leftover arrow selection line (class `wb-ui` only) is not caught (W121-1) |
| AC-W-27 | PASS (plan text) | `docs/PLANS.md:450` | Unchanged. Its selection cases now also carry test (4)'s structural checks |
| AC-W-1 to AC-W-13, AC-W-15, AC-W-20 to AC-W-24, AC-W-26 | Unchanged by revision 32 | Not under audit | Not under audit |

## Unmapped requirements

- R-BOARD-20 / D-12: no named test state detects an arrow selection line left in the arrow's own group when the top-layer copy carries the new `data-part` and the original does not (W121-1).
- No R-FORM requirement is unmapped.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| One-line ref and status record at audit start, `diff` against `/Volumes/CoachRAM/iso-before-33.txt` | PASS | Identical. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-33.txt -print` at audit start | PASS | Empty. Record mtime 15:04:12, commit 15:04:11 (−0700) |
| `grep -cF` of `iso-before-32.txt` and `iso-after-32.txt` in the part log | PASS | 1 and 1 |
| `git diff --stat 6f46e37 c43e52e`; `git diff 6f46e37 c43e52e -- research src tests package.json docs/SPEC.md docs/TRACEABILITY.md` | PASS | Five files (four docs and report 120). Code, tests, research, SPEC and TRACEABILITY diffs are empty |
| `git diff -U0` and `--word-diff=porcelain` of PLANS and DECISIONS | Read | Two hunks only: `DECISIONS.md:158` (added), `PLANS.md:449` |
| `grep` of `wb-ui`, `wb-focus`, `wb-selected`, `arrow-selection` in `src` and the work-l draft; `grep` of arrow-selection markers in `tests/*.ts` | Read | The arrow selection line has class `wb-ui` only and no `data-part`. No test refers to it |
| TRACEABILITY statuses | PASS | R-FORM-1–6 NOT STARTED; R-BOARD-14, -18, -20 IN PROGRESS |
| `git -C /Volumes/CoachRAM/work-l status --porcelain`; `find` in work-l newer than `iso-before-32.txt` | PASS | Same five modified files; nothing newer |
| `git log -1 --format=%B c43e52e` | PASS | `Co-Authored-By: Claude Opus 5.5` trailer |
| `git rev-parse origin/feat/coach-whiteboard`; `git reflog show -1 origin/main` | PASS | `f3690d4`; last push 2026-11-30 13:32:05 −0700 |
| `t3_thread_read` ed2aecb9 positions 395–403 (activity), including the full text of position 399 | PASS | After-record first in the changing command (399). One `delegate_task` (400) with the required settings. No measurement, polling or extra agents in run 17. Wording correction reported to the owner (402) |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file.
- **Commands run in the repository.** Read-only `git` (`rev-parse`, `status`, `log`, `diff`, `reflog`), plus `cat`, `sed`, `grep`, `find`, `stat` and `diff`.
- **Outside the repository.**
  - I wrote one temporary record in my session scratchpad.
  - In `/Volumes/CoachRAM/work-l` I ran only `git status`, `find` and `grep`. I started no server or browser.
  - Nothing in `/Volumes/CoachRAM` was written.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Gates 1 and 2 for Milestone L pass on revision 32, with no regression from report 120: no Milestone L line, SPEC line, TRACEABILITY row, D-9 or D-10 text, or research byte changed.

Gate 6 closes the player, puck and bench half of W120-1 and every actionable note from report 120. It fails on one remaining item, W121-1. The arrow selection line is now recognised only by a new `data-part` that a leftover original would not carry, and removing `wb-ui` from the check dropped the one marker the original does carry. `docs/PLANS.md:469` makes building wait for a gates 1–2 **and** gate-6 PASS on the same revision. Before re-delegating, the builder must:

1. Record W121-1 in STATUS.
2. In test (4), make a leftover arrow selection line detectable in the named selected states. Either assert that no `.wb-ui` element exists outside `[data-part="piece-marks"]` in those states, since no gesture is in progress there, or compare the arrow's own group selected against unselected and forbid stroke #1AA7E6 outside the top layer (W121-1).
3. Optionally, in the same edit:
   - state the global count of selection overlays in each selected state;
   - add the D-12 clause saying which taps blur.
4. Keep all statuses unchanged.
