# Plan Guardian Audit

This is report 117. It was run by **Claude Opus 5.5 (claude-opus-5-5, delegated with effort high, fastMode false)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 29 (report 117): plan revision 28" (part-log row 29, implementation thread ed2aecb9 position 365).

Audited commit: `1242cac5c59570fcbba7aa4d0540da0888e8bd78` on `feat/coach-whiteboard` (plan revision 28 = `ba3463b` + `1242cac`).

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 28 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; no regression from report 116 (AC-L-8 second exception) | **PASS** |
| Gate 2 | Milestone L readiness | **PASS** (building is still held by the gate-6 FAIL, see Final decision) |
| Gate 6 | Milestone W plan revisions 18, 19 and 21–28: closure of W116-1 (D-12, SPEC R-BOARD-20, AC-W-14, AC-W-25 test (4), AC-L-8 second exception, STATUS, R-BOARD-20 row), earlier open items, part-log rows 20–29 and their isolation records | **FAIL** |

## Audit scope

- Audit type: gate 1 (plan completeness, revision 28 of Milestone L); gate 2 (Milestone L readiness); gate 6 (changes to previously approved Milestone W criteria). This is a plan audit. Source code and tests were read only to check facts the plan states or depends on.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `1242cac`. Revision 28 changed one line, R-BOARD-20 (`docs/SPEC.md:222`). No R-FORM line changed.
- Plan revision: 28 (`ba3463b`, `1242cac`). The comparison base is `a51680f`, the commit audited by report 116.
- Git revision: `1242cac`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `1242cac5c59570fcbba7aa4d0540da0888e8bd78`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  I rebuilt the record in the same one-line format in my session scratchpad and compared it with `diff` against `/Volumes/CoachRAM/iso-before-29.txt`: identical, and both match the task's before-record. The record's mtime is 14:38:02 −0700; `1242cac` was committed at 14:38:01 −0700. `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-29.txt -print` listed nothing at audit start. Run again just after I wrote this report, it listed only this report and its directory (`git status --porcelain`: `?? docs/evidence/guardian/117-plan-revision-28.md`; HEAD unchanged at `1242cac`).

## Verdict

FAIL (gate 6). Gates 1 and 2 PASS.

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6; R-BOARD-14 (AC-W-14); R-BOARD-16 (AC-W-16); R-BOARD-17 (AC-W-17, through AC-L-8's exceptions); R-BOARD-18 (AC-W-18); R-BOARD-19 (AC-W-19); R-BOARD-20 (AC-W-25, AC-W-27).
- Fully traced: R-FORM-1 to R-FORM-6, R-BOARD-16, R-BOARD-17, R-BOARD-19.
- Partially traced:
  - R-BOARD-14 / R-BOARD-20 (AC-W-14, AC-W-25 test (4), AC-W-27). Test (4) cannot pass for the focus-ring case under the construction D-12 states (W117-1). Arrow focus and selection overlays are left undecided and untested (W117-2). Nothing tests that only the focused piece's ring shows once rings leave the piece groups (W117-3).
  - R-BOARD-18 (AC-W-18). Part-log row 29 does not describe how the kept before-record was actually taken (W117-4).
- Missing: 0 rows.
- Verified complete: 0. No status was promoted, which is correct for a plan gate. Every R-FORM row is still NOT STARTED, and R-BOARD-14, -18 and -20 are still IN PROGRESS.
- Failed: W117-1, W117-2, W117-3, W117-4.
- Blocked: 0.

### Independent checks

- **Revision-28 diff.** `git diff --stat a51680f 1242cac` touches only these files:
  - `docs/DECISIONS.md`: D-12 appended;
  - `docs/SPEC.md`: the R-BOARD-20 line only;
  - `docs/PLANS.md`: AC-W-14 (`:423`), AC-W-25 (`:449`) and AC-L-8 (`:492`) only;
  - `docs/TRACEABILITY.md`: the R-BOARD-20 row's test-evidence column only ("rings-above-labels test (D-12)"), with the status unchanged;
  - `docs/STATUS.md`: two appended paragraphs;
  - `docs/evidence/whiteboard/part-log.md`: row 28 completed, row 29 added, the run-2 sentence changed to "21–29 at revision 28", and the review-28 isolation section appended;
  - the committed report 116.

  `git diff a51680f 1242cac -- research src tests package.json` is empty. The SPEC diff contains no R-FORM line. In DECISIONS only D-12 was appended. In PLANS the only Milestone L change is AC-L-8's second exception.
- **Thread activity, ed2aecb9 positions 357–368** (read with `t3_thread_read`, activity view; 369 items, so 368 is the last).
  - Position 358 is the review-28 completion notification (21:36:26Z), which starts run 13. Run 12 ended at 21:32:19Z, and nothing ran in between.
  - Position 360 is a message to the owner describing W116-1 and D-12 ("That's my decision; you can overrule it").
  - Position 361 is one command. Its first action writes the review-28 after-record to `/Volumes/CoachRAM/iso-after-28.txt` (mtime 14:37:24), before any edit; the rest is read-only `grep`.
  - Position 362 is one command: the Python edit script, `git add -A`, commit `ba3463b`, `sleep 1`, and a before-record for HEAD `ba3463b`, written with `tee` to `/Volumes/CoachRAM/iso-before-29.txt`.
  - Position 364 is one command. It moves test (4) after test (3), commits `1242cac`, runs `sleep 1`, and **overwrites** `/Volumes/CoachRAM/iso-before-29.txt` with a before-record for `1242cac` (see W117-4).
  - Position 365 is the only `delegate_task`: claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async. Its task contains only the scope, the files, the report path, the output rules and the verbatim before-record, with no assessment of correctness.
  - Position 367 is the closing owner message. It explains D-12 and its trade-off ("a ring may pass over a label's letters"), so W116-1's "tell the owner" step is met.
  - There is no other agent start, no `task_status`, no sleep or loop awaiting the review, no `orchestrator_capabilities` call and no push.
- **Review-28 records.** Both lines in the part-log section "Isolation records for review 28 (report 116)" match `iso-before-28.txt` and `iso-after-28.txt` exactly (`grep -cF` returns 1 for each). The after-record's only untracked path is report 116. "The guardian's find check was empty" matches report 116.
- **Remote refs.** The `origin/main` and `origin/feat/coach-whiteboard` reflogs end at `f3690d4` (13:32:05 and 13:32:07 −0700, the last D-7 push). Nothing has been pushed since.
- **Commit trailers.** `ba3463b` and `1242cac` both carry `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Ring construction facts** (the basis of W117-1 to W117-3).
  - `src/whiteboard/whiteboard.css:149` sets `.wb-focus { visibility: hidden; pointer-events: none; }`. `:150` sets `.wb-piece:focus-visible .wb-focus { visibility: visible; }`, a descendant selector. `:151` hides the ring on a selected piece.
  - `.wb-selected` (and `.wb-ui`) has no `pointer-events` rule, so it keeps the SVG default (`visiblePainted`).
  - Pointer input is hit-tested geometrically on the `<svg>` (`Whiteboard.tsx:268–306`, `hitTest(point)`), not via the event target. Making the rings hit-testable would therefore not change tap or drag behaviour.
  - Arrows are `.wb-piece` groups (`Court.tsx:220`) with their own gold `.wb-focus` line (22 wide, `:225`) and a blue `wb-ui` selection line (18 wide, `:224`), painted in the `arrows` group (`:216`) before every piece group and caption.
  - Drag positions reach the court through the `board` prop (`Whiteboard.tsx:431–438`). Rings drawn from that prop in a separate layer would therefore follow a dragged piece; no finding there.
  - The existing keyboard-journey test checks the arrow's focus ring with `document.activeElement.querySelector('.wb-focus')` (`tests/whiteboard.spec.ts:432`). The selection test counts visible `.wb-focus` only inside ML's group (`:1007`).

## Blocking findings

### W117-1: Test (4)'s focus-ring case cannot pass under the construction D-12 states, and the test does not prove a ring actually crosses a mask

- Severity: Medium. The new binary test for the W116-1 correction is unimplementable as written unless the builder makes an unrecorded change, so W116-1 is not yet closed with a working test.
- Requirement: R-BOARD-20 / AC-W-25 test (4); R-BOARD-14 / AC-W-14; D-12.
- Expected: Each criterion is binary and can pass under the recorded construction, and the test discriminates the defect it was added for.
- Observed:
  - Test (4) requires that, "with F keyboard-focused and not selected … at 12 points evenly spaced along the visible ring's stroke centre-line `elementFromPoint` returns that ring element".
  - The focus ring is `.wb-focus`, which has `pointer-events: none` (`whiteboard.css:149`). `document.elementFromPoint` skips elements whose `pointer-events` is `none`, so it can never return F's focus ring. At those points it returns F's transparent `data-part="hit"` circle, a mask or the canvas.
  - D-12 says "nothing else about the rings changes", and AC-L-8's second exception keeps the `.wb-focus` locator. So under the recorded decision, the F case fails. Passing it requires changing the rings' `pointer-events`, which no decision or criterion records. That change is harmless to input, because hit testing is geometric (`Whiteboard.tsx:290`), but it must be stated.
  - The ML-selected case can pass, because `.wb-selected` keeps default pointer events.
  - The `elementFromPoint` half of the test only discriminates if masks are hit-testable. AC-W-25 sets `pointer-events: none` on caption text but says nothing about mask rects. If the builder puts `pointer-events: none` on the caption group, a mask lying over a ring is invisible to `elementFromPoint`, and the "(never a mask or caption)" clause checks nothing.
  - Unlike test (2), which "asserts the crossing", test (4) never asserts that any of the 12 sampled points lies inside a caption-mask box. The DOM-order assertion (piece-marks after every piece group, caption and mask) is sound on its own, because SVG paints in document order. The point check, however, can pass vacuously.
- Evidence: `docs/PLANS.md:449` (test (4)); `docs/DECISIONS.md` D-12 ("nothing else about the rings changes"); `src/whiteboard/whiteboard.css:149`; `src/whiteboard/Court.tsx:176`, `:240`; `src/whiteboard/Whiteboard.tsx:230`, `:268–306`.
- Required correction:
  1. Either (a) record in D-12 and AC-W-25 that every ring element in `piece-marks` has a stated `pointer-events` value that makes it hit-testable (for example `visibleStroke` for focus rings), with a note that pointer input is geometric so taps and drags are unaffected; or (b) replace the `elementFromPoint` half of test (4) with a method that works on `pointer-events: none` elements. A pixel check would do: with captions' text hidden, the sampled ring stroke pixels are gold (or the selection blue) within tolerance.
  2. If `elementFromPoint` is kept, state that mask rects are hit-testable (or set `pointer-events` on them explicitly for the test), so that a mask over a ring would be detected.
  3. Make test (4) assert first, by geometry, that at least one sampled point on F's ring and on ML's selection mark lies inside some caption-mask box, as test (2) does. If ML's mark does not cross any mask in the default layout, choose a case where a selection mark does cross a neighbour's mask (the W116-1 neighbour case).
- Required verification: Gate-6 re-audit of AC-W-25 test (4) and D-12.

### W117-2: Arrow focus and selection overlays are not decided or tested, although W116-1's correction named them and AC-W-14 now places the arrow's ring in the top layer

- Severity: Medium. This is part of W116-1's required correction item 1 ("the arrow selection and focus overlays"). The new universal claim in AC-W-25 and SPEC ("Selection marks and focus rings are never interrupted") is unverified for arrows, and the plan contradicts itself about where they are drawn.
- Requirement: R-BOARD-20 / AC-W-25; R-BOARD-14 / AC-W-14; R-BOARD-11 / AC-W-11 (arrow selection); D-12.
- Expected: One stated rule for arrow overlays, consistent across D-12, AC-W-14, AC-W-25 and AC-L-8, with a binary test.
- Observed:
  - The arrow's gold `.wb-focus` line (`Court.tsx:225`) and blue selection line (`:224`) are painted inside the `arrows` group, before every caption. Under AC-W-25 every mask is painted "after every court marking, arrow and pen stroke", so where a focused or selected arrow passes under a caption the mask cuts a straight-edged gap into its overlay. That is the W116-1 defect, for arrows. Test (3) builds exactly this geometry: a Flick arrow across Player 3's caption.
  - AC-W-14 now says that each of "a team piece, the puck, an opposition piece, a bench member and an arrow … shows a visible gold focus ring (drawn in the top `piece-marks` layer above all captions, D-12)". That puts the arrow's ring in `piece-marks`.
  - Test (4) says `piece-marks` contains one `g[data-ring-for]` "per team piece, opposition piece, the puck and bench member", which leaves out arrows, and it tests only F and ML.
  - D-12 speaks of "every selection mark and focus ring" moved "out of each piece's group". Whether an arrow counts as a piece is not stated.
  - The arrow selection overlay is `wb-ui`, not `.wb-selected`. Neither D-12 nor any criterion mentions it.
  - A builder could leave arrow overlays where they are, so that masks cut them, or move them, and test (4) would pass either way.
- Evidence: `docs/PLANS.md:423` (AC-W-14), `:449` (AC-W-25 carve-out and tests (3), (4)), `:492` (AC-L-8 second exception); `docs/SPEC.md:222`; DECISIONS D-12; `src/whiteboard/Court.tsx:216–228`; `tests/whiteboard.spec.ts:432`; report 116 W116-1, required correction 1.
- Required correction:
  1. Decide and record in D-12 whether arrow focus and selection overlays move into `piece-marks` (tagged `data-ring-for=<arrow id>`) or are otherwise kept clear of caption masks. If they move, say whether they then paint over pieces and glyphs, which is a visible change.
  2. Make AC-W-14, AC-W-25 (the membership list in test (4)) and AC-L-8's second exception (which must then cover `tests/whiteboard.spec.ts:432`) agree with that rule.
  3. Add a binary check for the arrow case, for example in test (3)'s board: with the Flick arrow keyboard-focused and then selected, the overlay is not interrupted where it crosses Player 3's caption mask, by the same method as fixed under W117-1.
- Required verification: Gate-6 re-audit of D-12, AC-W-14, AC-W-25 and AC-L-8.

### W117-3: Moving rings out of the piece groups removes the structural guarantee that only the focused piece shows a ring, and nothing tests it

- Severity: Low. This is a change to an approved behaviour (R-BOARD-14 "Focus is visible", D-8 "one selection mark") that rests on new code no criterion checks.
- Requirement: R-BOARD-14 / AC-W-14; R-BOARD-20 / AC-W-27; D-12.
- Expected: When a change removes a guarantee that the DOM structure used to give, the plan states the replacement mechanism or tests the observable behaviour.
- Observed:
  - Today a ring is shown by `.wb-piece:focus-visible .wb-focus` (`whiteboard.css:150`). That descendant selector cannot match a ring that lives in a sibling `piece-marks` group.
  - D-12 says only that visibility "still follows its piece's keyboard focus (`:focus-visible`)". The plan names no mechanism (for example React focus state with `matches(':focus-visible')`, or `:has()`).
  - The existing tests check only that the focused piece's ring is visible (`tests/whiteboard.spec.ts:397`, `:414`, `:424`, `:432`), and that the selected piece's ring is hidden, counted only for that piece (`:1007`).
  - Nothing checks that every other ring in `piece-marks` is hidden, for example after Tab moves on or after a pointer selection. A stale or always-visible ring on other pieces would pass every listed test.
  - Test (4) requires "one `g[data-ring-for]` per" piece but says nothing about how many rings are visible.
- Evidence: `src/whiteboard/whiteboard.css:149–151`; `docs/PLANS.md:423`, `:449`, `:450`; DECISIONS D-12; `tests/whiteboard.spec.ts:397–432`, `:1006–1007`.
- Required correction: Add to AC-W-14, or to test (4), a binary check. Whenever a piece is keyboard-focused, exactly one `.wb-focus` in `piece-marks` has computed visibility `visible`, and it is the one whose `data-ring-for` names the focused piece. After focus moves to the next piece, the previous ring is hidden. After a pointer selection, no `.wb-focus` is visible. Optionally, name the mechanism in D-12.
- Required verification: Gate-6 re-audit of AC-W-14 or AC-W-25.

### W117-4: Part-log row 29 does not describe how the kept before-record was taken

- Severity: Low. This is AC-W-18 record accuracy, of the same kind as W115-2.
- Requirement: R-BOARD-18 / AC-W-18 (part log as the contemporaneous record; isolation procedure "commit the row, record and keep it in /Volumes/CoachRAM/iso-before-NN.txt").
- Expected: The row and the isolation records describe what actually happened.
- Observed:
  - Row 29 (`part-log.md:37`) says "row committed, then `sleep 1`, then the before-record".
  - The thread shows a different sequence. Row 29 was committed in `ba3463b`, then `sleep 1` and a before-record for `ba3463b` were written to `iso-before-29.txt` (position 362). Then PLANS was edited and committed as `1242cac`, followed by `sleep 1`, and `iso-before-29.txt` was **overwritten** with the `1242cac` record (position 364). Delegation followed at position 365.
  - The kept record is correct for the audited state, and the delegation task disclosed the extra commit. No isolation was breached, because the review had not started.
  - The part log, though, records neither the second commit nor the superseded record.
- Evidence: `docs/evidence/whiteboard/part-log.md:37`; thread ed2aecb9 positions 362, 364 and 365; `iso-before-29.txt` mtime 14:38:02 against commit times 14:37:52 (`ba3463b`) and 14:38:01 (`1242cac`).
- Required correction: In the commit that appends the review-29 isolation records, make row 29 (or the records section) say that the before-record was first taken after `ba3463b`, then superseded after the plan-only commit `1242cac`, and that the kept file holds the `1242cac` record. Do not rewrite history.
- Required verification: Gate-6 check of row 29 and the review-29 isolation section at the next audit.

## Non-blocking findings

- **AC-L-8 order of exceptions.** AC-L-8 says "the two named exceptions below", then gives "A second named exception" before "One named exception", and the D-10 exception still ends "no other existing assertion changes". Put the D-10 exception first and change its closing clause to "no other existing assertion changes apart from the D-12 locator exception".
- **Owner message at position 367.**
  - It says "this is the eighth review of this plan (reports 109 to 117)". Reports 109 to 117 are nine.
  - It also offers the owner "Treat the plan as approved yourself". The owner may make that decision, but if they do it must be recorded as an owner decision in DECISIONS. It does not turn report 116 or this report into a PASS, and AGENTS.md still requires guardian PASS verdicts at gates 3–8 before anything is marked VERIFIED or committed as complete.
- **"Last child among court content".** Test (4) leaves "court content" undefined. The legend, pen and arrow previews and the ghost are painted after the pieces today (`Court.tsx:283–300`). The parenthetical "(after every piece group, caption and mask)" carries the meaning. Consider saying "after every piece group, caption and mask; only the legend and transient previews may follow".
- **Export.** `export.ts:11` removes `.wb-ui` and `.wb-focus`, so the exported clone will keep empty `g[data-ring-for]` groups. That is harmless, and AC-W-25's export check (no selection mark) still holds. Consider removing `piece-marks` from the clone.
- **"Interrupted behind the letters"** (SPEC R-BOARD-20). Carried from report 116.
- **D-11 not cited in AC-W-18; AC-L-1 label; PLANS revision note at `:469` (mentions revisions 21 and 22 only); mask height and fonts in the test browsers; stale D-8 test title, provenance note and part-log titles.** Carried.
- **Carried from report 111.**
  - Team-order wording.
  - AC-L-5 wording.
  - AC-L-7 Escape focus return at 390×664.
  - AC-L-8 relies on AC-W-17's list.
  - AC-W-25 states the paint order and the Player 5 test twice.
  - The STATUS "Next" sentence from revision 20.
  - W109-5 is only in a STATUS note.
- **Owner questions.** The D-10 "deeper pool blue" alternative and the overrules of the outline gap, D-11 and D-12 are still open with the owner. That is acceptable, because each reading is recorded.

## Closure of report 116 and earlier items

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| W116-1 (masks cut the focus ring; neighbour masks clip a selection mark; carve-out list incomplete) | **Partly closed** | D-12 recorded as a builder decision the owner can overrule. SPEC R-BOARD-20, AC-W-14 and AC-W-25 state the top layer. Test (4) added. AC-L-8 locator exception added. STATUS records W116-1 and revision 28. The R-BOARD-20 row names the test. Owner told (positions 360, 367). Statuses unchanged | Test (4)'s focus case cannot pass as stated (W117-1). Arrow overlays undecided and untested (W117-2). Visibility of only the focused ring untested after the move (W117-3) |
| Report-116 note "interrupted behind the letters" | Open (non-blocking) | SPEC `:222` unchanged on this point | Carried |
| W115-1, W115-2 | **Closed** (as in report 116) | Text unchanged | None |
| W114-1, W113-1, L112-1, L112-2, W112-1 and earlier | **Closed** (as in reports 113–116) | Text unchanged | None |
| Report-111, -110 and -109 items | **As in report 116** | Non-blocking carries listed above | None new |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 28 now reads "116-plan-revision-27.md (gates 1–2 PASS, gate 6 FAIL); row committed, then `sleep 1`, then the before-record; isolation records in the section below", which matches report 116 and thread position 353.
  - Row 29 is this review. Its settings match position 365, and its sequence description is incomplete (W117-4).
  - Rows 20–27 are unchanged since report 116.
  - The run-2 sentence says "21–29 at revision 28", and rows 21–29 are each a `delegate_task` from thread ed2aecb9.
- **Records.**
  - The review-28 before- and after-records match `iso-before-28.txt` and `iso-after-28.txt` exactly.
  - The after-record was the first action of run 13's first command (position 361), before any edit. Its only untracked path is report 116.
  - "No drafting during review 28" matches the thread: nothing ran between 21:32:19Z and 21:36:26Z.
- **Weakening check.**
  - AC-L-8's second exception changes only locators, and keeps every assertion about the ring elements (count, visibility, stroke, fill, dash, transform, containment, overlap). Under D-12, the dropped implicit assertion ("the ring is a descendant of the piece group") is a recorded requirement change, not a loosening.
  - No status, requirement or test was removed or weakened.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Unchanged since report 116 |
| AC-L-1 | PASS (plan text) | Not built | Unchanged. Research file byte-identical (`git diff a51680f 1242cac -- research` empty) |
| AC-L-2 | PASS (plan text) | Not built | Unchanged |
| AC-L-3 | PASS (plan text) | Not built | Unchanged |
| AC-L-4 | PASS (plan text) | Not built | Unchanged |
| AC-L-5 | PASS (plan text) | Not built | Unchanged |
| AC-L-6 | PASS (plan text) | Not built | Unchanged |
| AC-L-7 | PASS (plan text) | Not built | Unchanged |
| AC-L-8 | PASS (plan text) | Not built | Second exception binary and scoped to locators. Wording order is non-blocking. Must be extended if arrows move (W117-2) |
| AC-L-9 | PASS (procedure text) | n/a | Research file unchanged since report 112's quote check |
| AC-W-14 (as changed by D-12) | FAIL (plan text) | `whiteboard.css:149–151`; `Court.tsx:176`, `:225` | Arrow ring placed in `piece-marks` by AC-W-14 but absent from test (4) (W117-2). Only-focused-ring visibility untested (W117-3) |
| AC-W-16 | PASS (plan text) | Existing test `tests/whiteboard.spec.ts:48` | Unchanged |
| AC-W-17 | PASS (plan text) | n/a | Unchanged. Exceptions governed by AC-L-8 |
| AC-W-18 (text and part-log record) | FAIL | `part-log.md:37` | Row 29 omits the superseded record and the second commit (W117-4) |
| AC-W-18 (isolation, reviews 28–29) | PASS | Part-log records; `iso-before-28.txt`, `iso-after-28.txt`, `iso-before-29.txt` | Exact matches. `find -newer` empty at start; after writing, only this report. Positions 357–368 verified |
| AC-W-19 | PASS (plan text, STATUS, row) | STATUS run-2 paragraph | Unchanged |
| AC-W-25 (revision 28, test (4)) | FAIL | Not built | Focus case cannot pass with `pointer-events: none` (W117-1). Arrow overlays not covered (W117-2) |
| AC-W-27 | PASS (plan text) | `docs/PLANS.md:450` | The neighbour-mask clipping from W116-1 is resolved structurally by the top layer and checked by test (4)'s DOM-order clause |
| AC-W-1 to AC-W-13, AC-W-15, AC-W-20 to AC-W-24, AC-W-26 | Unchanged by revision 28 | Not under audit | Not under audit |

## Unmapped requirements

- R-BOARD-14 / R-BOARD-20: arrow focus and selection overlays under caption masks (W117-2).
- R-BOARD-14: only the focused piece's ring is visible once rings leave the piece groups (W117-3).
- No R-FORM requirement is unmapped.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| One-line ref and status record at audit start, `diff` against `/Volumes/CoachRAM/iso-before-29.txt` | PASS | Identical. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-29.txt -print` (at start and after writing) | PASS | Empty at start; after writing, only this report and its directory. Record mtime 14:38:02, commit 14:38:01 (−0700) |
| `grep -cF` of `iso-before-28.txt` and `iso-after-28.txt` in the part log | PASS | 1 and 1 |
| `git diff --stat a51680f 1242cac`; `git diff a51680f 1242cac -- research src tests package.json` | PASS | Seven docs files only. Code, tests and research empty |
| `git diff --word-diff=porcelain a51680f 1242cac` (SPEC, PLANS, STATUS, TRACEABILITY, part log) | Read | Changes limited to D-12, AC-W-14, AC-W-25, AC-L-8, the R-BOARD-20 row, STATUS and the part log |
| `grep` of `whiteboard.css`, `Court.tsx`, `Whiteboard.tsx`, `export.ts` and `tests/whiteboard.spec.ts` for rings, `pointer-events` and `elementFromPoint` | Read | `.wb-focus` `pointer-events: none`; descendant focus selector; arrow overlays in the arrows group; geometric hit testing (W117-1 to W117-3) |
| `git log -2 --format=%B` | PASS | `Co-Authored-By: Claude Opus 5.5` trailer on both commits |
| `git reflog show origin/main`, `origin/feat/coach-whiteboard`; `git rev-parse origin/feat/coach-whiteboard` | PASS | Last entries f3690d4 (2026-11-30 13:32) |
| `t3_thread_read` ed2aecb9 positions 357–368 (activity), including the full text of position 362 | PASS (with W117-4) | One `delegate_task` (365) with the required settings. After-record first (361). Before-record overwritten after the extra commit (362, 364). No polling or extra agents. Owner told (360, 367) |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file.
- **Commands run.** In the repository: read-only `git` (`rev-parse`, `status`, `log`, `diff`, `show`, `reflog`), `cat`, `sed`, `grep`, `find`, `stat` and `diff`. One temporary record was written to my session scratchpad, outside the repository. `/Volumes/CoachRAM` was read only.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Gates 1 and 2 for Milestone L pass on revision 28, with no regression from report 116: the only Milestone L change, AC-L-8's second exception, is a binary, locator-only exception. D-12 resolves the main W116-1 defect structurally. However, `docs/PLANS.md:469` makes building wait for a gates 1–2 **and** gate-6 PASS on the same revision, and gate 6 fails. Before re-delegating, the builder must:

1. Record W117-1 to W117-4 in STATUS.
2. Make test (4) passable and discriminating (W117-1): state the rings' (and masks') `pointer-events`, or use a pixel method, and assert that a sampled ring point really lies under a mask.
3. Decide and record the rule for arrow focus and selection overlays, align AC-W-14, AC-W-25 and AC-L-8, and test the arrow case (W117-2).
4. Add a check that only the focused piece's ring is visible (W117-3).
5. Correct part-log row 29's description of the before-record (W117-4).
6. Tell the owner if the arrow rule changes what they see. Keep all statuses unchanged.
