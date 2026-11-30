# Plan Guardian Audit

This is report 118. It was run by **Claude Opus 5.5 (claude-opus-5-5, delegated with effort high, fastMode false)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 30 (report 118): plan revision 29" (part-log row 30, implementation thread ed2aecb9 position 373).

Audited commit: `db8b3685fc5c6f8b7b8dba5426b1ff57672ee54f` on `feat/coach-whiteboard` (plan revision 29).

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 29 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; no regression from report 117 | **PASS** |
| Gate 2 | Milestone L readiness | **PASS** (building is still held by the gate-6 FAIL, `docs/PLANS.md:469`) |
| Gate 6 | Milestone W plan revisions 18, 19 and 21–29: closure of W117-1 to W117-4 (AC-W-25 test (4), D-12 and its amendment, part-log row 29, review-29 isolation records), earlier open items, part-log rows 20–30 | **FAIL** |

## Audit scope

- Audit type: gate 1 (plan completeness, revision 29 of Milestone L); gate 2 (Milestone L readiness); gate 6 (changes to previously approved Milestone W criteria). This is a plan audit. Source code and tests were read only to check facts the plan states or depends on.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `db8b368`, unchanged since `1242cac` (`git diff 1242cac db8b368 -- docs/SPEC.md` is empty).
- Plan revision: 29 (`db8b368`). The comparison base is `1242cac`, the commit audited by report 117.
- Git revision: `db8b368`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `db8b3685fc5c6f8b7b8dba5426b1ff57672ee54f`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  I rebuilt the record in the same one-line format in my session scratchpad and compared it with `diff` against `/Volumes/CoachRAM/iso-before-30.txt`: identical, and both match the task's before-record. The record's mtime is 14:44:34 −0700; `db8b368` was committed at 14:44:33 −0700. `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-30.txt -print` listed nothing at audit start. Run again just after I wrote this report, it listed only this report and its directory (`git status --porcelain`: `?? docs/evidence/guardian/118-plan-revision-29.md`; HEAD unchanged at `db8b368`).

## Verdict

FAIL (gate 6). Gates 1 and 2 PASS.

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6; R-BOARD-14 (AC-W-14); R-BOARD-16 (AC-W-16); R-BOARD-17 (AC-W-17, through AC-L-8's exceptions); R-BOARD-18 (AC-W-18); R-BOARD-19 (AC-W-19); R-BOARD-20 (AC-W-25, AC-W-27).
- Fully traced: R-FORM-1 to R-FORM-6, R-BOARD-16, R-BOARD-18, R-BOARD-19.
- Partially traced:
  - R-BOARD-20 / R-BOARD-14 (AC-W-25 test (4), AC-W-14).
    - The selected-arrow pixel case cannot pass with the arrow selection line the code draws, and no decision changes that line (W118-1).
    - The arrow's keyboard-focus line is still untested (W118-2).
    - The visible effect of moving arrow overlays above pieces and labels is not recorded (W118-3).
    - The single-focus-ring check leaves out the Tab step and depends on blur behaviour the plan does not state (W118-5).
  - R-BOARD-17 (AC-L-8 second exception). It is not extended to the arrow locator (W118-4).
- Missing: 0 rows.
- Verified complete: 0. No status was promoted, which is correct for a plan gate. Every R-FORM row is still NOT STARTED, and R-BOARD-14, -18 and -20 are still IN PROGRESS (`git diff 1242cac db8b368 -- docs/TRACEABILITY.md` is empty).
- Failed: W118-1, W118-2, W118-3, W118-4, W118-5.
- Blocked: 0.

### Independent checks

- **Revision-29 diff.** `git diff --stat 1242cac db8b368` touches only these files:
  - `docs/DECISIONS.md`: one amendment paragraph appended to D-12;
  - `docs/PLANS.md`: one line, AC-W-25 (`:449`), where only test (4) changed;
  - `docs/STATUS.md`: two appended paragraphs (report 117's findings and revision 29);
  - `docs/evidence/whiteboard/part-log.md`: row 29 completed, row 30 added, the run-2 sentence changed to "21–30 at revision 29", and the review-29 isolation section appended;
  - the committed report 117.

  `git diff 1242cac db8b368 -- research src tests package.json docs/SPEC.md docs/TRACEABILITY.md` is empty. In DECISIONS, D-9 and D-10 are unchanged. No Milestone L line in PLANS changed.
- **Thread activity, ed2aecb9 positions 368–376** (read with `t3_thread_read`, activity view; 377 items, so 376 is the last).
  - Position 369 is the review-29 completion notification (21:43:54Z), which starts run 14. Run 13 ended at 21:38:18Z, and nothing ran in between.
  - Position 371 tells the owner the report-117 result and corrects the review count to nine. That closes report 117's non-blocking note.
  - Position 372 is one command. Its first action writes the review-29 after-record to `/Volumes/CoachRAM/iso-after-29.txt` (mtime 14:44:33). Then come the Python edit script, `git add -A`, commit `db8b368`, `sleep 1`, and the before-record written with `tee` to `iso-before-30.txt`.
  - Position 373 is the only `delegate_task`: claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async. Its task contains the scope, the files, the report path and the verbatim before-record, with no assessment of correctness.
  - Position 375 is the closing owner message. It describes the arrow change only as "the highlight on a focused or selected arrow now goes in the same top layer" (see W118-3).
  - There is no other agent start, no `task_status`, no sleep or loop awaiting the review, and no push.
- **Review-29 records.** The "Before" and "After" lines in the part-log section "Isolation records for review 29 (report 117)" match `iso-before-29.txt` and `iso-after-29.txt` exactly (`grep -cF` returns 1 for each). The first, overwritten before-record (`ba3463b`) cannot be compared with a file, because the file was overwritten. It matches the record report 117 quoted from thread position 362. The after-record's only untracked path is report 117. "The guardian's find check was empty" matches report 117.
- **Remote refs.** `origin/main` and `origin/feat/coach-whiteboard` are still `f3690d4`. The last `origin/main` reflog entry is the 13:32:05 −0700 push. Nothing has been pushed since.
- **Commit trailer.** `db8b368` carries `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Overlay facts** (the basis of W118-1 to W118-5).
  - Team and opposition selection marks are `rect.wb-ui.wb-selected`, stroke `#1A8FD6` (`SELECT`, `Court.tsx:44`), opaque, 3 wide (`:173–174`).
  - The focus ring is an opaque `#C59617` circle, 4 wide (`:176`).
  - The **arrow** selection line is `line.wb-ui`, stroke `#1AA7E6` with **stroke-opacity .35**, 18 wide (`:224`).
  - The **arrow** focus line is `#C59617` with **stroke-opacity .55**, 22 wide (`:225`).
  - In each arrow group both lines come **before** the `ArrowShape` (`:226`), so today they lie under the arrow's own stroke and arrowhead.
  - Mouse `pointerdown` calls `preventDefault()` (`Whiteboard.tsx:272`). A tap that hits nothing only clears the selection (`:292`) and does not blur. Escape only clears pending or selection state (`:212–215`).
  - The arrow test in the keyboard journey finds the ring with `document.activeElement.querySelector('.wb-focus')` (`tests/whiteboard.spec.ts:432`).

## Blocking findings

### W118-1: The selected-arrow pixel case in test (4) cannot pass, because the arrow selection line is translucent `#1AA7E6`

- Severity: Medium. Report 117 required a binary test that can pass under the recorded construction (W117-1). The new arrow case has the same defect as W117-1, for arrows.
- Requirement: R-BOARD-20 / AC-W-25 test (4); R-BOARD-11 / AC-W-11 (arrow selection); D-12 and its amendment.
- Expected: Under the recorded construction, every case of the pixel check can pass when the overlay is uninterrupted, and fails when a mask cuts it.
- Observed:
  - Test (4) requires that at each kept point on "the test-(3) Flick arrow selected" the screenshot pixel be "within 30 in every channel of the ring's stroke colour (… #1A8FD6 for selection)".
  - The arrow selection line is `#1AA7E6` at stroke-opacity .35 (`Court.tsx:224`). The kept points lie inside a caption-mask box, where the line sits over the mask (#F4FAFD). There the composited pixel is about (168, 221, 245). That is 142, 78 and 31 away from #1A8FD6 (26, 143, 214).
  - Test (4) does not hide caption text. Where a point also falls on dark caption letters (#33495C), the blend is about (42, 106, 140), still 74 off in blue.
  - So the case fails with the overlay correctly drawn above the masks. It is not discriminating: the expected colour never appears.
  - D-12 says "nothing else about the rings changes". The amendment moves the arrow lines into the top layer but states no new colour or opacity, so the builder has no recorded authority to change them.
- Evidence: `docs/PLANS.md:449` (test (4)); `docs/DECISIONS.md` D-12 and its amendment; `src/whiteboard/Court.tsx:44`, `:224`, `:225`.
- Required correction: Either
  - (a) record in D-12 a new arrow selection-line paint in the top layer, an opaque colour and width, and state that this is a visible change; or
  - (b) give test (4) a per-case expected colour that matches the drawn line. That is the alpha blend of `#1AA7E6` at .35 over #F4FAFD, with caption text hidden for the pixel sample, as tests (1)–(3) do. Show that a mask over the line would push the pixel outside the tolerance.

  Whichever is chosen, state in test (4) that caption text is hidden for the sample, or that kept points must avoid text boxes.
- Required verification: Gate-6 re-audit of AC-W-25 test (4) and D-12.

### W118-2: The arrow's keyboard-focus line is still not tested

- Severity: Medium. Item 3 of W117-2's required correction asked for the Flick arrow "keyboard-focused and then selected". Only the selected case was added.
- Requirement: R-BOARD-14 / AC-W-14; R-BOARD-20 / AC-W-25; D-12 amendment ("the top layer also holds each drawn arrow's focus line").
- Expected: A binary check that a keyboard-focused arrow's focus line is drawn above caption masks and not cut by them.
- Observed:
  - The three pixel cases are F focused, ML selected and the arrow selected. The structural clause requires each `g[data-ring-for]` to hold "that item's focus ring", but only document order is checked.
  - A builder could leave the arrow focus line in the arrows group, under the masks, while adding an empty or duplicate `g[data-ring-for=<arrow>]`. Every listed assertion would still pass:
    - document order is checked only for "every ring", which a missing line satisfies vacuously;
    - the single-visible-ring check runs only for F.
  - The arrow focus line is also translucent (`#C59617` at .55, `Court.tsx:225`), so a case written like the F case ("within 30 of #C59617") would fail for the same reason as W118-1.
- Evidence: `docs/PLANS.md:449`; DECISIONS D-12 amendment; `src/whiteboard/Court.tsx:225`; report 117, W117-2 required correction 3.
- Required correction: Add a fourth pixel case: the test-(3) Flick arrow keyboard-focused and not selected, with an expected colour that matches its recorded paint (see W118-1). Also add a structural assertion that the focused arrow's `.wb-focus` element is a descendant of `[data-part="piece-marks"] [data-ring-for=<arrow id>]`, and that no `.wb-focus` or `.wb-ui` selection line remains inside any `[data-kind="arrow"]` group.
- Required verification: Gate-6 re-audit of AC-W-25 test (4).

### W118-3: The visible effect of moving arrow overlays to the top layer is not recorded, and the owner was not told

- Severity: Low. Item 1 of W117-2's correction required: "If they move, say whether they then paint over pieces and glyphs, which is a visible change". Report 117's final decision item 6 required telling the owner if the arrow rule changes what they see.
- Requirement: R-BOARD-20; D-12 (builder decision the owner can overrule).
- Expected: D-12 states what the owner will see differently, and the owner is told.
- Observed:
  - Today the arrow's selection band and focus line are painted under the arrow shape and under every piece and caption (`Court.tsx:216–226`, the arrows group comes first).
  - In the top layer, the 18-wide blue band and the 22-wide gold band are painted over:
    - the arrow's own stroke and head;
    - every swimmer glyph, badge and caption the arrow passes.

    Because both are translucent, they tint those pieces and labels.
  - The D-12 amendment does not mention this. The original D-12 trade-off sentence covers only "a ring may pass over a label's letters while its piece is focused or selected".
  - The owner message at position 375 says only that the arrow highlight "now goes in the same top layer as the player rings".
- Evidence: `docs/DECISIONS.md` D-12; `src/whiteboard/Court.tsx:216–226`; thread ed2aecb9 position 375.
- Required correction:
  1. State in D-12 that a focused or selected arrow's overlay is drawn over the arrow itself and over any piece, badge or caption it crosses (or state a different rule, for example overlays drawn above masks but below pieces).
  2. Tell the owner in plain words.
- Required verification: Gate-6 check of D-12 and the next owner message.

### W118-4: AC-L-8's D-12 locator exception was not extended to the arrow test

- Severity: Low. This is item 2 of W117-2's correction, which named AC-L-8 and `tests/whiteboard.spec.ts:432`.
- Requirement: R-BOARD-17 / AC-W-17; AC-L-8.
- Expected: AC-L-8 names every existing test locator that must change because of D-12.
- Observed:
  - AC-L-8's second exception covers "the existing tests that find a piece's `.wb-focus` or `.wb-selected` element inside the piece's group (AC-W-14 keyboard journey, AC-W-27 selection tests)".
  - Under the D-12 amendment, the arrow's focus line leaves the arrow group. The keyboard-journey assertion `document.activeElement.querySelector('.wb-focus')` (`tests/whiteboard.spec.ts:432`) then returns `null`, and the test throws.
  - The plan's own vocabulary separates "pieces" from "drawn arrows" (AC-W-14 lists them separately, and test (4) says "team piece, opposition piece, the puck, bench member and drawn arrow"). Whether the exception allows changing that locator is therefore at best implicit.
  - Otherwise AC-L-8's rule that "no other existing assertion changes" forbids the change, and the test fails.
  - The arrow selection line is `.wb-ui`, not `.wb-selected`. The exception does not name it, although no existing test locates it today.
- Evidence: `docs/PLANS.md` AC-L-8; `tests/whiteboard.spec.ts:432`; DECISIONS D-12 amendment.
- Required correction: Extend the second exception to "a piece's or drawn arrow's `.wb-focus`, `.wb-selected` or arrow selection line", name `tests/whiteboard.spec.ts:432`, and state the replacement locator (`[data-ring-for=<arrow id>] .wb-focus`). Every assertion about the element stays unchanged.
- Required verification: Gate-6 re-audit of AC-L-8.

### W118-5: The single-focus-ring check does not cover a focus move, and its last step depends on blur behaviour the plan does not state

- Severity: Low. This is W117-3, partly closed.
- Requirement: R-BOARD-14 / AC-W-14; D-12 amendment (the page "tracks the one piece or arrow that has keyboard focus … cleared on blur").
- Expected: Report 117 required three things:
  - exactly one visible ring, the focused item's;
  - after focus moves to the next piece, the previous ring is hidden;
  - after a pointer selection, no ring is visible.

  Each step must follow from recorded behaviour.
- Observed:
  - The check tests only the state with F focused, plus "after Escape and a pointer tap on empty water none does". It has no Tab step, so a ring that stays on the previously focused item while the tracked item changes is untested beyond F.
  - The final step relies on the tap removing focus from F. Escape only clears selection (`Whiteboard.tsx:212–215`). The no-hit pointer branch only clears selection (`:292`). Mouse `pointerdown` calls `preventDefault()` (`:272`). Neither the code nor the plan blurs the focused piece.
  - Under D-12's own rule, the ring stays visible while F keeps keyboard focus. Whether the browser moves focus off F on such a tap (mouse after a cancelled pointerdown, or touch in the WebKit iPad projects) is not recorded.
  - So the step either passes by browser default or needs an unrecorded change ("tap on empty water blurs the focused piece").
- Evidence: `docs/PLANS.md:449` (last sentence of test (4)); DECISIONS D-12 amendment; `src/whiteboard/Whiteboard.tsx:212–215`, `:272`, `:292`; report 117, W117-3 required correction.
- Required correction: In AC-W-14 or test (4):
  1. Add a step: press Tab from F to the next focusable item, and assert that exactly one `.wb-focus` is visible and that it is that item's.
  2. Either record that a pointer tap on empty water blurs the focused piece (in D-12 or AC-W-14, as a stated behaviour), or end focus by a recorded route, for example Tab to a toolbar button. In either case, assert that no `.wb-focus` is visible afterwards.
  3. Optionally add the pointer-selection case report 117 named: tap ML with the mouse, then assert no `.wb-focus` is visible.
- Required verification: Gate-6 re-audit of AC-W-14 or AC-W-25 test (4).

## Non-blocking findings

- **Whether test (4)'s cases are non-vacuous on the default board is not shown.**
  - The "at least 3 of 24 points inside a mask box" requirement is a sound guard. Whether the F and ML cases meet it on the default board at 1180×820 depends on caption placement.
  - From `labels.ts`, a caption box is placed only where it clears the swimmer capsule (radius 16, from −42 to +36 along the facing) and the badge.
  - ML's selection capsule is a radius-16 capsule from −50 to +26 (`Court.tsx:173`). So its outline can enter a mask box only by the mask's margin beyond the caption box, about 1.5 units.
  - With 24 samples about 10.5 units apart, three kept points may not exist. Report 117 already said to pick a case where a selection mark really crosses a mask if ML's does not.
  - Confirm the geometry when the test is written. If fewer than 3 points qualify, amend the plan to name a different case. Do not lower the threshold.
  - Also state that the pixel cases run on the default board (and the test-(3) board for the arrow), not "on each library formation", which the sentence structure currently allows.
- **AC-L-8 order of exceptions** (carried from report 117). The D-12 exception still precedes the "One named exception" for D-10, and the D-10 exception still ends "no other existing assertion changes".
- **Export** (carried). `export.ts:11` removes `.wb-ui` and `.wb-focus`, which leaves empty `g[data-ring-for]` groups in the clone. This is harmless.
- **"Interrupted behind the letters"** (SPEC R-BOARD-20). Carried from report 116.
- **Further items carried from earlier reports:**
  - D-11 not cited in AC-W-18;
  - AC-L-1 label;
  - PLANS revision note at `:469`, which still mentions revisions 21 and 22 only and not revisions 23–29;
  - mask height and fonts in the test browsers;
  - stale D-8 test title, provenance note and part-log titles.
- **Carried from report 111:** team-order wording; AC-L-5 wording; AC-L-7 Escape focus return at 390×664; AC-L-8 relies on AC-W-17's list; AC-W-25 states the paint order and the Player 5 test twice; the STATUS "Next" sentence from revision 20; W109-5 is only in a STATUS note.
- **Owner questions.** These are still open with the owner, and acceptable because each reading is recorded:
  - the D-10 "deeper pool blue" alternative;
  - the overrules of the outline gap, D-11 and D-12;
  - the "approve the plan yourself" choice (position 375).

  If the owner approves the plan, that must be recorded as an owner decision. As position 375 correctly says, it does not turn this report into a PASS.

## Closure of report 117 and earlier items

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| W117-1 (`elementFromPoint` on `pointer-events: none` rings; vacuous point check) | **Closed for focus and team selection; reopened for arrows** | Test (4) now uses `compareDocumentPosition` and a pixel check with an asserted minimum of 3 points inside mask boxes. D-12 keeps `pointer-events: none`, and the test asserts it | The arrow-selected case cannot pass (W118-1) |
| W117-2 (arrow overlays) | **Partly closed** | D-12 amendment moves arrow focus and selection lines into the top layer. AC-W-14 already places the arrow ring there. Test (4) membership lists "drawn arrow". A selected-arrow pixel case was added | Arrow-selected case unpassable (W118-1). Arrow-focused case missing (W118-2). Visible change not recorded and owner not told (W118-3). AC-L-8 not extended (W118-4) |
| W117-3 (only the focused ring shows) | **Partly closed** | D-12 amendment names the mechanism (tracked keyboard-focused item). Test (4) checks exactly one visible `.wb-focus` with F focused | No Tab step, and the end step relies on unrecorded blur behaviour (W118-5) |
| W117-4 (part-log row 29) | **Closed** | Row 29 records the `ba3463b` commit and record, the `1242cac` commit, and the overwrite. The isolation section keeps both before-records and the after-record. Kept files match exactly | None |
| Report-117 note: review miscount; owner self-approval | **Closed** | Positions 371 and 375 correct the count to nine and state that an owner approval is recorded as such and is not a guardian PASS. STATUS records the same | None |
| Report-117 note: "last child among court content" | **Closed** | Test (4) now says "comes after every piece group, caption and mask in document order" | None |
| W116-1 | **Closed in principle** (D-12) | Remaining arrow and test items are tracked as W118-1 to W118-5 | See above |
| W115-1, W115-2, W114-1, W113-1, L112-1, L112-2, W112-1 and earlier | **Closed** (as in reports 113–117) | Text unchanged | None |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 29 now matches what happened, as described in report 117.
  - Row 30 is this review. Its settings match position 373: claudeAgent / claude-opus-5-5, effort high, fastMode false, review, async. Its description ("row committed, then `sleep 1`, then the before-record") matches the single command at position 372: commit 14:44:33, record mtime 14:44:34.
  - Rows 20–28 are unchanged since report 117.
  - The run-2 sentence says "21–30 at revision 29", and rows 21–30 are each a `delegate_task` from thread ed2aecb9.
- **Records.**
  - The review-29 before- and after-records match `iso-before-29.txt` and `iso-after-29.txt` exactly.
  - The after-record was the first action of run 14's only command (position 372), before any edit. Its only untracked path is report 117.
  - "No drafting during review 29" matches the thread: nothing ran between 21:38:18Z and 21:43:54Z.
- **Weakening check.** Test (4)'s `elementFromPoint` clause was replaced by a document-order and pixel check, which is a stronger and recorded method (W117-1 option (b)). No status, requirement or other test was removed or weakened.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Unchanged since report 117 |
| AC-L-1 | PASS (plan text) | Not built | Unchanged. Research file byte-identical (`git diff 1242cac db8b368 -- research` empty) |
| AC-L-2 to AC-L-7 | PASS (plan text) | Not built | Unchanged |
| AC-L-8 | PASS (plan text, Milestone L scope) | Not built | Unchanged. The arrow-locator extension is required under gate 6 (W118-4) |
| AC-L-9 | PASS (procedure text) | n/a | Research file unchanged since report 112's quote check |
| AC-W-14 (as changed by D-12) | FAIL (plan text) | `Whiteboard.tsx:212–215`, `:272`, `:292` | Single-ring check incomplete (W118-5). Arrow focus untested (W118-2) |
| AC-W-16 | PASS (plan text) | Existing test `tests/whiteboard.spec.ts:48` | Unchanged |
| AC-W-17 | FAIL (via AC-L-8 exception scope) | `tests/whiteboard.spec.ts:432` | Arrow locator not covered by the D-12 exception (W118-4) |
| AC-W-18 (text and part-log record) | PASS | `part-log.md` rows 29–30 and review-29 section | W117-4 closed |
| AC-W-18 (isolation, reviews 29–30) | PASS | `iso-before-29.txt`, `iso-after-29.txt`, `iso-before-30.txt` | Exact matches. `find -newer` empty at start. Positions 368–376 verified |
| AC-W-19 | PASS (plan text, STATUS, row) | STATUS run-2 paragraph | Unchanged |
| AC-W-25 (revision 29, test (4)) | FAIL | `Court.tsx:224–226` | Arrow-selected case unpassable (W118-1). Arrow-focused case missing (W118-2). Visible change unrecorded (W118-3) |
| AC-W-27 | PASS (plan text) | `docs/PLANS.md:450` | Unchanged |
| AC-W-1 to AC-W-13, AC-W-15, AC-W-20 to AC-W-24, AC-W-26 | Unchanged by revision 29 | Not under audit | Not under audit |

## Unmapped requirements

- R-BOARD-20 / R-BOARD-14: an uninterrupted arrow selection line with a passable expected value (W118-1).
- R-BOARD-20 / R-BOARD-14: an uninterrupted arrow focus line (W118-2).
- R-BOARD-14: hiding the previous ring after a focus move, and the end-of-focus route (W118-5).
- No R-FORM requirement is unmapped.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| One-line ref and status record at audit start, `diff` against `/Volumes/CoachRAM/iso-before-30.txt` | PASS | Identical. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-30.txt -print` at audit start | PASS | Empty. Record mtime 14:44:34, commit 14:44:33 (−0700) |
| `grep -cF` of `iso-before-29.txt` and `iso-after-29.txt` in the part log | PASS | 1 and 1 |
| `git diff --stat 1242cac db8b368`; `git diff 1242cac db8b368 -- research src tests package.json docs/SPEC.md docs/TRACEABILITY.md` | PASS | Five files (four docs and report 117). Code, tests, research, SPEC and TRACEABILITY empty |
| `git diff --word-diff=porcelain 1242cac db8b368` (DECISIONS, PLANS, STATUS, part log) | Read | D-12 amendment; AC-W-25 test (4) only; STATUS; part log |
| `grep` and `sed` of `Court.tsx`, `Whiteboard.tsx`, `labels.ts`, `whiteboard.css`, `export.ts`, `tests/whiteboard.spec.ts` | Read | Overlay colours and opacities; arrow paint order; pointer and Escape handling; caption placement (W118-1 to W118-5) |
| Alpha blend of `#1AA7E6` at .35 over #F4FAFD and over #33495C | Computed | ≈ (168, 221, 245) and ≈ (42, 106, 140). Both are more than 30 from #1A8FD6 in some channel |
| `git log -1 --format=%B db8b368` | PASS | `Co-Authored-By: Claude Opus 5.5` trailer |
| `git rev-parse origin/feat/coach-whiteboard`; `git reflog show -1 origin/main` | PASS | `f3690d4`; last push 2026-11-30 13:32:05 −0700 |
| `t3_thread_read` ed2aecb9 positions 368–376 (activity), including the full text of position 372 | PASS | One `delegate_task` (373) with the required settings. After-record first (372). No polling or extra agents. Owner told of the result (371, 375), but not of the arrow overlay's visible effect (W118-3) |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file.
- **Commands run.** In the repository: read-only `git` (`rev-parse`, `status`, `log`, `diff`, `reflog`), `cat`, `sed`, `grep`, `find`, `stat` and `diff`. One temporary record was written to my session scratchpad, outside the repository. `/Volumes/CoachRAM` was read only.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Gates 1 and 2 for Milestone L pass on revision 29, with no regression from report 117: no Milestone L text, SPEC line, TRACEABILITY row, D-9/D-10 text or research byte changed. W117-1 is closed for focus rings and team selection marks, and W117-4 is closed. Gate 6 fails, and `docs/PLANS.md:469` makes building wait for a gates 1–2 **and** gate-6 PASS on the same revision. Before re-delegating, the builder must:

1. Record W118-1 to W118-5 in STATUS.
2. Make the arrow-selected pixel case passable: either record a new arrow selection paint in D-12, or give the case the blended expected colour with caption text hidden (W118-1).
3. Add the arrow keyboard-focused case and the structural check that no overlay is left in an arrow group (W118-2).
4. Record in D-12 that arrow overlays now paint over the arrow, pieces and captions they cross (or another rule), and tell the owner (W118-3).
5. Extend AC-L-8's D-12 exception to the arrow locator at `tests/whiteboard.spec.ts:432` (W118-4).
6. Add the Tab step and a recorded end-of-focus route to the single-ring check (W118-5).
7. Keep all statuses unchanged.
