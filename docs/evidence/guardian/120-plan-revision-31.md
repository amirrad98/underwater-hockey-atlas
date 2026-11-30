# Plan Guardian Audit

This is report 120. It was run by **Claude Opus 5.5 (claude-opus-5-5, delegated with effort high, fastMode false)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 32 (report 120): plan revision 31" (part-log row 32, implementation thread ed2aecb9 position 392).

Audited commit: `6f46e37b8e1572f6bfc9c46ec785d156e541233f` on `feat/coach-whiteboard` (plan revision 31).

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 31 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; no regression from report 119 | **PASS** |
| Gate 2 | Milestone L readiness | **PASS** (building is still held by the gate-6 FAIL, `docs/PLANS.md:469`) |
| Gate 6 | Milestone W plan revisions 18, 19 and 21–31: closure of W119-1 and report 119's non-blocking notes; earlier open items; part-log rows 20–32 and their isolation records | **FAIL** (one finding, W120-1) |

## Audit scope

- Audit type: gate 1 (plan completeness, revision 31 of Milestone L); gate 2 (Milestone L readiness); gate 6 (changes to previously approved Milestone W criteria). This is a plan audit. Source code and tests were read only to check facts the plan states or depends on. I ran one read-only measurement on the draft to test the new "measured on the draft" claim for case (a).
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `6f46e37`, unchanged since `baa42d3` (`git diff baa42d3 6f46e37 -- docs/SPEC.md` is empty).
- Plan revision: 31 (`6f46e37`). The comparison base is `baa42d3`, the commit audited by report 119.
- Git revision: `6f46e37`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `6f46e37b8e1572f6bfc9c46ec785d156e541233f`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  I rebuilt the record in the same one-line format in my session scratchpad and compared it with `diff` against `/Volumes/CoachRAM/iso-before-32.txt`: identical, and both match the task's before-record. The record's mtime is 14:58:49 −0700; `6f46e37` was committed at 14:58:48 −0700. `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-32.txt -print` listed nothing at audit start.

## Verdict

FAIL (gate 6). Gates 1 and 2 PASS.

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6; R-BOARD-14 (AC-W-14); R-BOARD-16 (AC-W-16); R-BOARD-17 (AC-W-17, through AC-L-8's exceptions); R-BOARD-18 (AC-W-18); R-BOARD-19 (AC-W-19); R-BOARD-20 (AC-W-25, AC-W-27).
- Fully traced: R-FORM-1 to R-FORM-6, R-BOARD-14, R-BOARD-16, R-BOARD-17, R-BOARD-18, R-BOARD-19.
- Partially traced: R-BOARD-20 (AC-W-25 test (4)). The new "moved, not copied" clause is checked only in states where nothing is selected. Selection marks and arrow selection lines exist only while selected, so a copied selection overlay is still never seen by any check (W120-1).
- Missing: 0 rows.
- Verified complete: 0. No status was promoted, which is correct for a plan gate. Every R-FORM row is still NOT STARTED, and R-BOARD-14, -18 and -20 are still IN PROGRESS (`git diff baa42d3 6f46e37 -- docs/TRACEABILITY.md` is empty).
- Failed: W120-1.
- Blocked: 0.

### Independent checks

- **Revision-31 diff.** `git diff --stat baa42d3 6f46e37` touches only these files:
  - `docs/DECISIONS.md`: one sentence of the report-118 amendment to D-12 (`:157`);
  - `docs/PLANS.md`: one line, AC-W-25 (`:449`), test (4) only;
  - `docs/STATUS.md`: two appended paragraphs (report 119's findings and revision 31);
  - `docs/evidence/whiteboard/part-log.md`: row 31 completed, row 32 added, the run-2 sentence changed to "21–32 at revision 31", the review-30 wording corrected and the review-31 isolation section appended;
  - the committed report 119.

  `git diff baa42d3 6f46e37 -- research src tests package.json docs/SPEC.md docs/TRACEABILITY.md` is empty. `git diff -U0` on PLANS and DECISIONS has exactly two hunks, `DECISIONS.md:157` and `PLANS.md:449`. So D-9, D-10, the library oracle, AC-L-1 to AC-L-9 and the revision note at `PLANS.md:469` are byte-identical to the text report 119 passed.
- **The revision-31 edits to test (4) and D-12**, in word-diff terms:
  1. Added to the structural clause: "no element with class `wb-focus`, `wb-selected` or `wb-ui` exists outside `[data-part="piece-marks"]` (the overlays are moved, not copied), and each `g[data-ring-for]` holds exactly one `.wb-focus` element and, while its item is selected, exactly one selection mark or arrow selection line."
  2. Case (a): F (3 of 24) became MR (7 of 24).
  3. Case (c): "keyboard-focused" became "keyboard-focused and not selected (deselect it first; …)".
  4. Single-ring check: "any pointer down on the court clears the tracked keyboard focus" became "a pointer down on empty water blurs the focused piece or arrow and clears the tracked keyboard focus". The check now also asserts that `document.activeElement` is no longer that item and that pressing ArrowRight moves no piece.
  5. D-12 changed to match item 4, adding "arrow keys cannot move a piece that shows no ring".
- **Thread activity, ed2aecb9 positions 386–395** (read with `t3_thread_read`, activity view; 396 items, so 395 is the last).
  - Position 388 is the review-31 completion notification (21:58:21Z), which starts run 16. Run 15 ended at 21:51:59Z, and no run happened between them. So nothing was drafted or measured during review 31.
  - Position 391 is one command. Its first action writes the review-31 after-record to `/Volumes/CoachRAM/iso-after-31.txt` (mtime 14:58:48). Then come the Python edit script (each substitution asserts exactly one match), the commit `6f46e37` and the before-record `iso-before-32.txt` (14:58:49).
  - Position 392 is the only `delegate_task`: claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async. Its task contains the scope, the files, the report path and the verbatim before-record, with no assessment of correctness.
  - Position 394 is the closing owner message. It tells the owner that tapping empty water now drops keyboard focus fully (the D-12 change), and it restates the open choice between continuing until a guardian PASS and approving the plan as an owner decision.
  - Run 16 has no measurement, no other agent start, no `task_status`, no sleep or loop awaiting the review, and no push.
- **Review-31 records.** The part-log "Before" and "After" lines match `iso-before-31.txt` and `iso-after-31.txt` exactly (`grep -cF` returns 1 for each). The after-record's only untracked path is report 119. "The guardian's find check was empty at audit start" matches report 119.
- **Draft state.** `git -C /Volumes/CoachRAM/work-l status --porcelain` lists the same five modified draft files as in report 119. `find` in work-l (pruning `node_modules` and `.git`) lists nothing newer than `iso-before-32.txt`, both before and after my measurement.
- **Remote refs.** `origin/main` and `origin/feat/coach-whiteboard` are still `f3690d4`. The last `origin/main` reflog entry is the 13:32:05 −0700 push.
- **Commit trailer.** `6f46e37` carries `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Where the overlay classes live today** (`grep` of `src`):
  - Always rendered: each piece's, the puck's, each bench member's and each arrow's `.wb-focus` (`Court.tsx:176`, `:225`, `:266`, `:277`).
  - Rendered **only while the item is selected**:
    - a team piece's `wb-ui wb-selected` capsule (`:173`);
    - an arrow's selection line, class `wb-ui` only (`:224`);
    - the puck's `wb-ui wb-selected` circle (`:265`);
    - a bench member's `wb-ui wb-selected` rect (`:276`).
  - Rendered only during a gesture: the pen preview, arrow preview, ghost and arrow-start dot, all class `wb-ui` (`:282–285`).
  - The existing AC-W-27 test counts `.wb-selected` **inside ML's own group** (`tests/whiteboard.spec.ts:1006`). AC-L-8's D-12 exception moves that locator to `[data-ring-for=…]`, so the count would then be taken only inside the top-layer group.
- **Keyboard and pointer facts** (the basis of the D-12 change).
  - Arrow keys are handled only by each piece's own `onKeyDown` (`Court.tsx:222`, `:239`, `:253`, `:263`, `:274` → `Whiteboard.tsx:388` `onPieceKey`). The window-level handler (`Whiteboard.tsx:202–218`) handles only undo, redo and Escape. So after a blur to `body`, ArrowRight cannot move any piece. The new assertion is achievable.
  - A pointer down on a piece calls `focusPiece(hit)` (`Whiteboard.tsx:297`), so focus already moves to the tapped piece. Narrowing the D-12 rule from "any pointer down on the court" to "on empty water" therefore loses nothing for taps on pieces (see the non-blocking note for taps off the water).
- **My measurement on the draft** (Chromium, 1180×820). Vite ran from work-l on 127.0.0.1:4562. The probe script and log were in my session scratchpad, not in work-l or the repository. Vite was stopped afterwards, and nothing listens on 4562.
  - Focus-ring kept points (24 points on the stroke centre-line inside any `caption-mask` or `caption-mask-outer` box; 16 mask rects on the default board):

    | Item | F | MM | ML | MR | BL | BR | puck | arrows a1–a3 |
    |---|---|---|---|---|---|---|---|---|
    | Kept points | 3 | 3 | 5 | **7** | 5 | 5 | 0 | 0 |

  - MR's 7 matches the plan's "7 of 24 points, measured on the draft". F's 3 matches reports 118 and 119. So case (a) now has a margin of 4 above the minimum of 3, which closes report 119's threshold note.

## Blocking findings

### W120-1: The new "moved, not copied" clause is never checked with anything selected, so a copied arrow selection line still passes

- Severity: Low. This is the selection half of W119-1. Report 119's own required correction worded it the same way and did not name a selected state, so this is partly a gap in that correction rather than a lapse by the builder.
- Requirement: R-BOARD-20 / AC-W-25 test (4); D-12 and its amendments ("The ring elements therefore move out of each piece's group into that top layer"; the top layer "also holds each drawn arrow's … selection line").
- Expected: For every overlay that D-12 moves, some named test state must contain that overlay while the "nothing outside `piece-marks`" and "exactly one per `g[data-ring-for]`" assertions run. Otherwise W119-1's failing build (copy into the top layer, leave the original) still passes for that overlay.
- Observed:
  - The structural clause is run "at 1180×820, on the default board and on each library formation". No selection is named. Selection marks and the arrow selection line are rendered only while their item is selected (`Court.tsx:173`, `:224`, `:265`, `:276`). So in the named states they do not exist, and both new assertions hold for a build that copies them.
  - The clause "while its item is selected, exactly one selection mark or arrow selection line" has no state in which it is exercised.
  - No other listed check catches the copy:
    - Case (b) selects the arrow, but it is a pixel check, and the structural clause is not stated to run there. Its differential hides only the top-layer line. A duplicate beneath the masks changes nothing inside a mask box, so the case passes.
    - AC-W-27's "exactly one `.wb-selected`" is counted inside the item's group (`tests/whiteboard.spec.ts:1006`). Under AC-L-8's D-12 exception the locator becomes `[data-ring-for=…]`, so a leftover mark in the piece group is not counted. The arrow selection line has no `wb-selected` class at all.
  - So the headline defect of W119-1, "the translucent arrow lines would then be painted twice outside caption masks", is still undetected for the arrow **selection** line. The same holds for a leftover player selection capsule, which later masks would cut (the D-12 defect itself).
  - The focus-ring half of W119-1 is closed: focus rings are always rendered, so the at-rest check sees any copy.
- Evidence: `docs/PLANS.md:449` (test (4) structural clause and case (b)); `:450` (AC-W-27); `:492` (AC-L-8 D-12 exception); `src/whiteboard/Court.tsx:173`, `:224`, `:265`, `:276`; `tests/whiteboard.spec.ts:1006`; report 119, W119-1 required correction item 3.
- Required correction: In test (4), name the selected states in which the structural clause also runs. For example: "The no-overlay-outside-`piece-marks` and one-per-`g[data-ring-for]` assertions are also run while case (b)'s arrow is selected, and in each AC-W-27 selection case (ML, O1, the puck and the bench member selected). In each of these, the selected item's `g[data-ring-for]` holds exactly one selection mark or arrow selection line, and the svg holds no other `.wb-selected` element and no other element matching the arrow selection line." Alternatively, state the global count: while one item is selected, the svg holds exactly one selection overlay (`.wb-selected`, or for an arrow, its selection line), and it lies inside that item's `g[data-ring-for]`. Name the same states.
- Required verification: Gate-6 re-audit of AC-W-25 test (4).

## Non-blocking findings

- **Gesture previews also carry `wb-ui`.** The pen preview, arrow preview, ghost and arrow-start dot (`Court.tsx:282–285`) are `wb-ui` elements outside `piece-marks` while a gesture or a tap-to-draw arrow is in progress. None exists in test (4)'s named states, so the new clause is satisfiable as written. But read literally, "no element with class … `wb-ui` exists outside" in any state would fail mid-gesture, or push a builder to move previews into the top layer. That would be an unstated behaviour change, since the ghost swimmer would draw above captions. Recommend "no selection or focus overlay (`.wb-focus`, `.wb-selected`, the arrow selection line) exists outside …", or add "(gesture previews, which are not overlays, are excluded)".
- **The D-12 pointer rule was narrowed without being called a narrowing.**
  - Revision 30 said "any pointer down on the court"; revision 31 says "a pointer down on empty water". STATUS does not say the scope changed.
  - Taps on pieces are unaffected, because focus moves to the tapped piece (`Whiteboard.tsx:297`).
  - Two cases are now unstated: a tap outside the water on the canvas or bench background, and a tap on water with the pen, arrow or eraser tool, where `onPointerDown` returns before the hit test. In each, the ring and DOM focus stay together, so the R-BOARD-14 invariant "no hidden focus moving pieces" still holds.
  - Recommend one clause in D-12 saying which taps blur.
- **D-12 still does not state the selected-hides-focus rule** for the tracked-focus mechanism (report 119 note). This is now harmless: AC-W-27 asserts it for pieces (`visibleFocus: 0`, relocated by AC-L-8), and case (c) deselects first. Still worth one sentence, because the CSS that does it today (`whiteboard.css:151`) stops matching once the rings leave their groups.
- **Owner message wording.** Position 394 says MR's ring "crosses 7 label backgrounds". The measurement is 7 of 24 sample points inside label backgrounds. Next time, say "crosses label backgrounds at 7 of 24 sample points".
- **Carried from reports 111–119:**
  - AC-L-8 lists the D-12 exception before the "One named exception" for D-10, and the D-10 exception still ends "no other existing assertion changes";
  - export leaves empty `g[data-ring-for]` groups in the clone;
  - "interrupted behind the letters" (SPEC R-BOARD-20);
  - D-11 is not cited in AC-W-18;
  - AC-L-1 label;
  - the PLANS revision note at `:469` mentions revisions 21 and 22 only;
  - mask height and fonts in the test browsers;
  - stale D-8 test title, provenance note and part-log titles;
  - team-order wording; AC-L-5 wording; AC-L-7 Escape focus return at 390×664; AC-L-8 relies on AC-W-17's list;
  - AC-W-25 states the paint order and the Player 5 test twice;
  - the STATUS "Next" sentence from revision 20;
  - W109-5 is only in a STATUS note;
  - player selection capsules touch their own label backgrounds on the mask edge (covered by the paint-order assertion; information only).
- **Owner questions.** Still open, and acceptable because each reading is recorded:
  - the D-10 "deeper pool blue" alternative;
  - the overrules of the outline gap, D-11 and D-12 (now including the arrow-overlay and tap-blurs-focus amendments);
  - the "approve the plan yourself" choice (position 394).

  An owner approval would be recorded as an owner decision. As position 394 says, it would not be a guardian PASS.

## Closure of report 119 and earlier items

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| W119-1 (moved overlays not shown gone from old groups) | **Partly closed** | `PLANS.md:449` now asserts no `wb-focus`/`wb-selected`/`wb-ui` outside `piece-marks` and exactly one `.wb-focus` per `g[data-ring-for]`. This closes the focus-ring half: rings are always rendered, so a copied ring is seen on the default board (three arrows) and each formation | Selection overlays are never present when the clause runs (W120-1) |
| Report 119 note: case (c) "and not selected" | **Closed** | "(c) the same arrow keyboard-focused and not selected (deselect it first; its focus line)" | None |
| Report 119 note: pointer down hid the ring but left DOM focus | **Closed** | D-12: a pointer down on empty water blurs the focused item. Test: `document.activeElement` is no longer that item, and ArrowRight moves no piece. Achievable, because arrow keys are handled only on pieces (`Whiteboard.tsx:388`). Owner told (position 394) | See the non-blocking note on the narrowed scope |
| Report 119 note: F's case at the threshold | **Closed** | Case (a) is MR. My measurement: 7 of 24 kept points (F 3) | None |
| Report 119 note: part-log wording on the builder's measurement | **Closed** | Review-30 section now names the probe script in work-l and `vite14.log`, and says no draft source file changed | None |
| Report 119 note: own-label contact of selection capsules | No change needed | Information only; covered by the paint-order assertion | None |
| Report 119 note: D-12 should state the selected-hides-focus rule | Open (non-blocking) | Not added; covered in tests by AC-W-27 and case (c) | One sentence in D-12 |
| W118-1 to W118-5, W117-1 to W117-4, W116-1, W115-1, W115-2, W114-1, W113-1, L112-1, L112-2, W112-1 and earlier | **Closed** (as in reports 113–119) | Text unchanged apart from the edits listed above, none of which weakens them | None |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 31 now records report 119's result (gates 1–2 PASS, gate 6 FAIL) and points to the isolation section.
  - Row 32 is this review. Its settings match position 392: claudeAgent / claude-opus-5-5, effort high, fastMode false, review, async. Its description ("row committed, then `sleep 1`, then the before-record") matches position 391: commit 14:58:48, record mtime 14:58:49.
  - Rows 20–30 are unchanged since report 119, apart from row 30's isolation section wording, which was corrected as report 119 asked.
  - The run-2 sentence says "21–32 at revision 31". Rows 21–32 are each a `delegate_task` from thread ed2aecb9.
- **Records.**
  - The review-31 before- and after-records match `iso-before-31.txt` and `iso-after-31.txt` exactly.
  - The after-record was the first action of the command that changed the repository (position 391). Run 16 had no earlier action.
  - "No drafting or measurement by the builder during review 31" matches the thread: nothing ran between 21:51:59Z and 21:58:21Z.
- **Weakening check.**
  - Case (a) moved from F to MR: same assertion, larger margin.
  - Case (c) gained a precondition that makes it passable. The single-ring check gained two assertions.
  - The D-12 pointer rule narrowed from "any pointer down on the court" to "on empty water". No test lost an assertion. The tested tap is on empty water in both revisions.
  - No status, requirement or other test was removed or weakened.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Byte-identical to revision 30 (no hunk outside `PLANS.md:449`) |
| AC-L-1 | PASS (plan text) | Not built | Unchanged. Research file byte-identical (`git diff baa42d3 6f46e37 -- research` empty) |
| AC-L-2 to AC-L-7 | PASS (plan text) | Not built | Unchanged |
| AC-L-8 | PASS (plan text) | Not built | Unchanged (`PLANS.md:492`). The D-12 exception still covers the arrow focus check |
| AC-L-9 | PASS (procedure text) | n/a | Research file unchanged since report 112's quote check |
| AC-W-14 (as changed by D-12) | PASS (plan text) | `Whiteboard.tsx:273`, `:297`, `:388`; D-12 amendment | Single-ring check with Tab step, blur on empty water, `activeElement` and ArrowRight assertions |
| AC-W-16 | PASS (plan text) | Existing test `tests/whiteboard.spec.ts:48` | Unchanged |
| AC-W-17 | PASS (via AC-L-8) | `tests/whiteboard.spec.ts:388`, `:432` | Unchanged |
| AC-W-18 (text and part-log record) | PASS | `part-log.md` rows 31–32 and the review-31 section | Exact matches |
| AC-W-18 (isolation, reviews 31–32) | PASS | `iso-before-31.txt`, `iso-after-31.txt`, `iso-before-32.txt` | Exact matches. `find -newer` empty at start. Positions 386–395 verified |
| AC-W-19 | PASS (plan text, STATUS, row) | STATUS run-2 paragraph | Unchanged |
| AC-W-25 (revision 31, test (4)) | FAIL | `Court.tsx:173–176`, `:224–225`, `:265–266`, `:276–277` | Focus-ring copies now caught; case (a) MR measured at 7/24. Selection-overlay copies are not caught, because no named state has a selection while the structural clause runs (W120-1) |
| AC-W-27 | PASS (plan text) | `docs/PLANS.md:450` | Unchanged (the duplicate gap is tracked under W120-1) |
| AC-W-1 to AC-W-13, AC-W-15, AC-W-20 to AC-W-24, AC-W-26 | Unchanged by revision 31 | Not under audit | Not under audit |

## Unmapped requirements

- R-BOARD-20 / D-12: no named test state asserts that a moved selection mark or arrow selection line is absent from its old piece or arrow group (W120-1).
- No R-FORM requirement is unmapped.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| One-line ref and status record at audit start, `diff` against `/Volumes/CoachRAM/iso-before-32.txt` | PASS | Identical. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-32.txt -print` at audit start | PASS | Empty. Record mtime 14:58:49, commit 14:58:48 (−0700) |
| `grep -cF` of `iso-before-31.txt` and `iso-after-31.txt` in the part log | PASS | 1 and 1 |
| `git diff --stat baa42d3 6f46e37`; `git diff baa42d3 6f46e37 -- research src tests package.json docs/SPEC.md docs/TRACEABILITY.md` | PASS | Five files (four docs and report 119). Code, tests, research, SPEC and TRACEABILITY empty |
| `git diff -U0` and `--word-diff=porcelain` of PLANS and DECISIONS | Read | Two hunks only: `DECISIONS.md:157`, `PLANS.md:449` |
| `grep` of `wb-ui`, `wb-focus`, `wb-selected` in `src` and `tests`; `sed` of `Whiteboard.tsx` pointer and key handlers and `whiteboard.spec.ts:995–1022`, `:425–436` | Read | Overlay rendering conditions; arrow keys on pieces only; AC-W-27 counts inside the piece group |
| TRACEABILITY statuses | PASS | R-FORM-1–6 NOT STARTED; R-BOARD-14, -18, -20 IN PROGRESS |
| Draft measurement (Chromium 1180×820, Vite from work-l on 127.0.0.1:4562, probe in my scratchpad) | Run | MR 7/24, F 3/24, MM 3, ML 5, BL 5, BR 5; 16 mask rects |
| `find` in work-l (pruning `node_modules`, `.git`) after my measurement; `lsof -iTCP:4562` | PASS | Nothing newer than `iso-before-32.txt`; nothing listening |
| `git log -1 --format=%B 6f46e37` | PASS | `Co-Authored-By: Claude Opus 5.5` trailer |
| `git rev-parse origin/feat/coach-whiteboard`; `git reflog show -1 origin/main` | PASS | `f3690d4`; last push 2026-11-30 13:32:05 −0700 |
| `t3_thread_read` ed2aecb9 positions 386–395 (activity), including positions 389–394 | PASS | One `delegate_task` (392) with the required settings. After-record first in the changing command (391). No measurement, polling or extra agents in run 16. Owner told of the tap-blurs-focus change (394) |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file. Just after writing this report, I re-ran the `find -newer iso-before-32.txt` check and `git status --porcelain`; their results are in my closing message to the builder.
- **Commands run.** In the repository: read-only `git` (`rev-parse`, `status`, `log`, `diff`, `reflog`, `show`), `cat`, `sed`, `grep`, `find`, `stat` and `diff`.
- **Outside the repository.**
  - I wrote a temporary record, a probe script and a Vite log in my session scratchpad.
  - I ran Vite from `/Volumes/CoachRAM/work-l` on 127.0.0.1:4562, briefly and once more because a first start bound only to `localhost`. Each time I ran headless Chromium from that clone's `node_modules`, then stopped Vite.
  - No file in work-l changed. `/Volumes/CoachRAM` was otherwise only read.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Gates 1 and 2 for Milestone L pass on revision 31, with no regression from report 119. No Milestone L line, SPEC line, TRACEABILITY row, D-9/D-10 text or research byte changed.

Gate 6 closes the focus-ring half of W119-1 and all of report 119's actionable notes except the optional D-12 sentence. It fails on one remaining item, W120-1: the new structural assertions are never run while anything is selected, so a copied selection mark or arrow selection line still passes. `docs/PLANS.md:469` makes building wait for a gates 1–2 **and** gate-6 PASS on the same revision. Before re-delegating, the builder must:

1. Record W120-1 in STATUS.
2. In test (4), name the selected states in which the structural clause also runs: case (b)'s selected arrow, and the AC-W-27 selection cases (ML, O1, the puck, the bench member). Or state the global count of selection overlays (exactly one, inside the selected item's `g[data-ring-for]`) in those states (W120-1).
3. Optionally, in the same edit:
   - scope the class clause to selection and focus overlays, so gesture previews are not caught;
   - say in D-12 which taps blur (only taps on empty water in the select tool, or also taps off the water and taps with drawing tools);
   - add the selected-hides-focus sentence to D-12.
4. Keep all statuses unchanged.
