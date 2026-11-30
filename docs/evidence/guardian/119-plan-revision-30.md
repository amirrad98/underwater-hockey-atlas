# Plan Guardian Audit

This is report 119. It was run by **Claude Opus 5.5 (claude-opus-5-5, delegated with effort high, fastMode false)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 31 (report 119): plan revision 30" (part-log row 31, implementation thread ed2aecb9 position 384).

Audited commit: `baa42d308fe5586d0101ee42d21f3b7f2082e44a` on `feat/coach-whiteboard` (plan revision 30).

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 30 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; no regression from report 118 | **PASS** |
| Gate 2 | Milestone L readiness | **PASS** (building is still held by the gate-6 FAIL, `docs/PLANS.md:469`) |
| Gate 6 | Milestone W plan revisions 18, 19 and 21–30: closure of W118-1 to W118-5 and report 118's non-blocking note; earlier open items; part-log rows 20–31 and their isolation records | **FAIL** (one finding, W119-1) |

## Audit scope

- Audit type: gate 1 (plan completeness, revision 30 of Milestone L); gate 2 (Milestone L readiness); gate 6 (changes to previously approved Milestone W criteria). This is a plan audit. Source code and tests were read only to check facts the plan states or depends on. I also ran one read-only measurement on the draft (see "Independent checks") to test the plan's "measured on the draft" claims.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `baa42d3`, unchanged since `db8b368` (`git diff db8b368 baa42d3 -- docs/SPEC.md` is empty).
- Plan revision: 30 (`baa42d3`). The comparison base is `db8b368`, the commit audited by report 118.
- Git revision: `baa42d3`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `baa42d308fe5586d0101ee42d21f3b7f2082e44a`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  I rebuilt the record in the same one-line format in my session scratchpad and compared it with `diff` against `/Volumes/CoachRAM/iso-before-31.txt`: identical, and both match the task's before-record. The record's mtime is 14:51:42 −0700; `baa42d3` was committed at 14:51:41 −0700. `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-31.txt -print` listed nothing at audit start.

## Verdict

FAIL (gate 6). Gates 1 and 2 PASS.

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6; R-BOARD-14 (AC-W-14); R-BOARD-16 (AC-W-16); R-BOARD-17 (AC-W-17, through AC-L-8's exceptions); R-BOARD-18 (AC-W-18); R-BOARD-19 (AC-W-19); R-BOARD-20 (AC-W-25, AC-W-27).
- Fully traced: R-FORM-1 to R-FORM-6, R-BOARD-16, R-BOARD-17, R-BOARD-18, R-BOARD-19.
- Partially traced: R-BOARD-20 / R-BOARD-14 (AC-W-25 test (4)). Nothing asserts that a moved overlay is gone from its old place, so a duplicate left in a piece or arrow group passes every check (W119-1).
- Missing: 0 rows.
- Verified complete: 0. No status was promoted, which is correct for a plan gate. Every R-FORM row is still NOT STARTED, and R-BOARD-14, -18 and -20 are still IN PROGRESS (`git diff db8b368 baa42d3 -- docs/TRACEABILITY.md` is empty).
- Failed: W119-1.
- Blocked: 0.

### Independent checks

- **Revision-30 diff.** `git diff --stat db8b368 baa42d3` touches only these files:
  - `docs/DECISIONS.md`: one amendment paragraph appended to D-12;
  - `docs/PLANS.md`: AC-W-25 (`:449`, test (4) only) and AC-L-8 (`:492`, the D-12 exception only);
  - `docs/STATUS.md`: three appended paragraphs (report 118's findings, the draft measurement and revision 30);
  - `docs/evidence/whiteboard/part-log.md`: row 30 completed, row 31 added, the run-2 sentence changed to "21–31 at revision 30", and the review-30 isolation section appended;
  - the committed report 118.

  `git diff db8b368 baa42d3 -- research src tests package.json docs/SPEC.md docs/TRACEABILITY.md` is empty. `git diff --word-diff=porcelain` shows that D-9, D-10 and every Milestone L line apart from AC-L-8's D-12 exception are unchanged.
- **Thread activity, ed2aecb9 positions 377–387** (read with `t3_thread_read`, activity view; 388 items, so 387 is the last).
  - Position 377 is the review-30 completion notification (21:50:29Z), which starts run 15. Run 14 ended at 21:44:48Z, and no run happened between them. So nothing was drafted during review 30.
  - Position 380 is the builder's draft measurement. It started Vite from `/Volumes/CoachRAM/work-l` on port 4514, wrote `.probe.mjs` in work-l, ran it, deleted it and stopped Vite.
  - Position 383 is one command. Its first action writes the review-30 after-record to `/Volumes/CoachRAM/iso-after-30.txt` (mtime 14:51:41). Then come the Python edit script, the commit `baa42d3` and the before-record `iso-before-31.txt` (14:51:42).
  - Position 384 is the only `delegate_task`: claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async. Its task contains the scope, the files, the report path and the verbatim before-record, with no assessment of correctness.
  - Position 386 is the closing owner message. It says that arrow highlights keep their light-blue or gold see-through look but are now drawn over the arrow itself and over any player or label the arrow crosses. It also says that tapping the court clears the gold keyboard-focus ring, and that both are builder decisions the owner can overrule. That closes the owner-notice part of W118-3.
  - There is no other agent start, no `task_status`, no sleep or loop awaiting the review, and no push.
- **Review-30 records.** The part-log "Before" and "After" lines match `iso-before-30.txt` and `iso-after-30.txt` exactly (`grep -cF` returns 1 for each). The after-record's only untracked path is report 118. "The guardian's find check was empty" matches report 118.
- **Draft state.** `git -C /Volumes/CoachRAM/work-l status --porcelain` lists the same five modified draft files as before. `find` in work-l (pruning `node_modules` and `.git`) for anything newer than `iso-after-29.txt` lists only the directory itself, from the transient `.probe.mjs`. No draft source file changed, which is consistent with `docs/PLANS.md:469` ("No further drafting is done until the PASS").
- **Remote refs.** `origin/main` and `origin/feat/coach-whiteboard` are still `f3690d4`. The last `origin/main` reflog entry is the 13:32:05 −0700 push.
- **Commit trailer.** `baa42d3` carries `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Overlay and colour facts** (the basis of the W118 closures).
  - Arrow selection line: `#1AA7E6`, stroke-opacity .35, 18 wide (`Court.tsx:224`). Arrow focus line: `#C59617`, stroke-opacity .55, 22 wide (`:225`). Player focus ring: opaque `#C59617` circle, 4 wide, r = 0.95 × hit radius (`:176`).
  - CSS still hides a focus ring while its item is selected: `.wb-piece[data-selected="true"] .wb-focus { visibility: hidden; }` (`whiteboard.css:151`). AC-W-27 states the same rule for pieces.
  - Caption fills: names `#33495C`; bold labels in the depth colour (`#111719`, `#8F85BD`, `#7B4FE0`, opposition `#2E9E44`, `Court.tsx:11`).
  - Differential margins at a kept point (overlay alpha × |overlay − background|, best channel):
    - arrow selection line over the mask: 76;
    - over `#33495C` text: 33;
    - over the midwater label colour: 41;
    - over the surface label colour: 34.
    - Arrow focus line over the mask: 126. Over any caption colour: at least 38.

    Each is above the 10 threshold. With the overlay under an opaque mask (fill-opacity 1), the difference is 0. So the differential check can pass under the recorded construction, and fails when a mask cuts the overlay.
  - The default board is the "1-3-2: Strike" layout (`state.ts:76–85`, `STRIKE_TITLE`). It equals the library oracle's 1-3-2 row (`docs/PLANS.md:477`) and carries three arrows (`state.ts:86–90`). So the structural clause's "per drawn arrow" is not vacuous on the default board. And "the default board and the four other formations" covers all five library formations.
  - Every oracle piece faces 0 (`docs/PLANS.md:473`), so measurements without rotation are valid.
- **My measurement on the draft** (Chromium, 1180×820). Vite ran from work-l on port 4561. The probe script was in my session scratchpad, not in work-l or the repository. Afterwards, `find` in work-l listed nothing newer than `iso-before-31.txt`.
  - Test-(3) arrow, (300, 214)–(560, 214): 4 of 24 centre-line points lie inside a caption mask box (ML's "ML" line, mask box 383.9–428.0 × 198.1–234.0). So cases (b) and (c) reach the asserted minimum of 3.
  - Player selection capsule, 48 points along the full rounded outline (straight sides and both end caps). On the default board and the 3-3, 2-3-1, 2-2-2 and 2-1-2-1 Box formations, no piece's outline has a point inside **another** piece's mask box. This confirms the plan's geometric claim. (The builder's own probe at position 380 sampled only the two straight sides, extended to the full rectangle width. Its result is the same.)
  - The same outlines touch their **own** piece's mask box at 0–10 of 48 points. These points lie on the mask's edge: for example, ML's capsule top is y = 234.0, and its "ML" mask box ends at y = 234.0. This is the 1.5-unit mask margin beyond the caption box that report 118 described. Such contact is covered only by the structural paint-order assertion (see non-blocking notes).

## Blocking findings

### W119-1: Nothing asserts that a moved overlay is gone from its old group, so a duplicate passes every check

- Severity: Low. This is the second half of W118-2's required correction. It was neither applied nor explained.
- Requirement: R-BOARD-20 / AC-W-25 test (4); R-BOARD-14 / AC-W-14; D-12 and its amendments ("The ring elements therefore move out of each piece's group into that top layer").
- Expected: Report 118 (W118-2, required correction) asked for "a structural assertion that the focused arrow's `.wb-focus` element is a descendant of `[data-part="piece-marks"] [data-ring-for=<arrow id>]`, and that no `.wb-focus` or `.wb-ui` selection line remains inside any `[data-kind="arrow"]` group". The same applies to piece groups, since D-12 moves rings and selection marks out of them.
- Observed:
  - Revision 30 added case (c), the arrow focus line, to the differential pixel check. It also kept the structural clause that each `g[data-ring-for]` "holds" the item's ring. But nothing says that the old element is gone.
  - So a build that copies the overlays into the top layer and leaves the originals in the piece or arrow groups passes every listed assertion:
    - the structural clause (the ring-for group holds the ring);
    - the differential cases (they hide only "that overlay", the top-layer one; the duplicate under the masks adds nothing inside the mask box);
    - AC-W-27's "exactly one `.wb-selected`", once AC-L-8's exception moves its locator to `[data-ring-for=…]`;
    - the single-visible-ring check. It focuses only F and the next team piece, so a leftover arrow focus line, still shown by the current rule `.wb-piece:focus-visible .wb-focus` (`whiteboard.css:150`), is never counted.
  - On screen, the translucent arrow lines would then be painted twice outside caption masks, darker than recorded. A leftover player ring or selection mark would also be cut by later masks, which is the defect D-12 exists to remove.
  - STATUS lists W118-2 as answered by cases (b)/(c) and gives no reason for leaving out the structural assertion.
- Evidence: `docs/PLANS.md:449` (test (4) structural clause and pixel cases), `:450` (AC-W-27), `:492` (AC-L-8 exception); `src/whiteboard/whiteboard.css:149–151`; report 118, W118-2 required correction; STATUS revision-30 paragraph.
- Required correction: Add to test (4)'s structural clause, for the default board (which has three arrows) and each library formation:
  1. No `.wb-focus`, `.wb-selected` or `.wb-ui` element exists anywhere in the svg outside `[data-part="piece-marks"]`. In particular, none exists inside any `[data-kind]` piece, bench or arrow group.
  2. Each `g[data-ring-for]` holds exactly one `.wb-focus`.
  3. While an item is selected, its `g[data-ring-for]` holds exactly one selection mark, or one arrow selection line.

  Alternatively, state the same as a count: the number of `.wb-focus` elements in the svg equals the number of `g[data-ring-for]` groups.
- Required verification: Gate-6 re-audit of AC-W-25 test (4).

## Non-blocking findings

- **Case (c) should say "and not selected".** CSS (`whiteboard.css:151`) and AC-W-27 hide an item's focus ring while it is selected. Case (b) selects the arrow, and case (c) is "the same arrow keyboard-focused". Taken in that order with the selection kept, the focus line is hidden in both screenshots and the case cannot pass. Case (a) already says "not selected". Recommend wording (c) "keyboard-focused and not selected (selection cleared first)". Also state in D-12 that the tracked-focus mechanism keeps the existing rule that a selected item's focus ring is hidden. D-12's "nothing else about the rings changes" implies it, but the CSS that does this today stops matching once the rings leave their groups.
- **A pointer down hides the ring but leaves DOM focus on the piece.** Under the D-12 amendment, any pointer down clears the tracked keyboard focus. Mouse `pointerdown` calls `preventDefault()` (`Whiteboard.tsx:272`), so F stays the active element. Arrow keys then move F with no ring visible until focus moves again. The keyboard-only journey of R-BOARD-14 is not affected, and the behaviour is now stated and was told to the owner (position 386). Still, consider re-tracking the focused item on its next handled keydown.
- **Player selection marks touch their own label backgrounds** at 2–10 of 48 outline points on most boards (my measurement; the points lie on the mask edge). That contact is protected only by the paint-order assertion ("every mask precedes every ring", and `piece-marks` after every mask). In SVG, paint order is document order, so this is sufficient. The plan's sentence "on these boards none reaches another player's label" is accurate as written. Pixel sampling on a shared edge would be unreliable, so the geometric choice is reasonable.
- **F's case sits exactly at the threshold** (3 of 24 kept points on Chromium, builder's and my measurements agree). WebKit text metrics may differ. If a project yields fewer than 3, the plan must name another case. Do not lower the threshold (as report 118 said).
- **Part-log wording.** The review-30 section says the builder's measurement changed no file. It did not change any draft source file. It did create and delete `.probe.mjs` in work-l and write `/Volumes/CoachRAM/vite14.log`. Both are outside the repository and harmless. Say "no draft or repository file changed" next time.
- **Carried from reports 111–118:**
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
  - W109-5 is only in a STATUS note.
- **Owner questions.** Still open, and acceptable because each reading is recorded:
  - the D-10 "deeper pool blue" alternative;
  - the overrules of the outline gap, D-11 and D-12 (now including the arrow-overlay and pointer-clears-focus amendments);
  - the "approve the plan yourself" choice (position 386).

  An owner approval would be recorded as an owner decision. As position 386 says, it would not be a guardian PASS.

## Closure of report 118 and earlier items

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| W118-1 (selected-arrow pixel case could not pass) | **Closed** | Test (4) pixel check is now differential: shown vs hidden, more than 10 in some channel at every kept point, at least 3 kept points per case. Margins computed above. With the overlay under an opaque mask the difference is 0. Text under the overlay no longer matters, so the text-hiding note in W118-1's correction is moot | None |
| W118-2 (arrow focus line untested) | **Partly closed** | Case (c) added. On the default board the structural clause covers arrow ring-for groups (three arrows) | No assertion that overlays are gone from their old groups (W119-1) |
| W118-3 (visible effect of arrow overlays; owner not told) | **Closed** | D-12 amendment states that colours and opacity stay and that the lines are now drawn over the arrow and any player, badge and label it crosses. The owner was told at position 386 | None |
| W118-4 (AC-L-8 exception and the arrow locator) | **Closed** | `docs/PLANS.md:492` names piece or arrow `.wb-focus`, `.wb-selected` or arrow selection line, names the test "keyboard only: reach, move, select and edit pieces without a pointer" (`tests/whiteboard.spec.ts:388`, the assertion at `:432`), and gives the locator `[data-ring-for=<piece or arrow id>]`. Every assertion about the elements is unchanged | None |
| W118-5 (single-ring check: Tab step; blur behaviour) | **Closed** | Test (4) now has: Tab to F (one visible, F's); Tab once more (one visible, the new item's; F's hidden); pointer tap on water (none visible). D-12 records "any pointer down on the court clears the tracked keyboard focus". In DOM order the item after F is the next team piece (arrows precede team groups), which has a ring | None (see the non-blocking note on keyboard input after a tap) |
| Report-118 note: non-vacuity of the F and ML cases; "on each library formation" scope | **Closed** | The builder measured the draft (STATUS, position 380), and my measurement agrees: F has 3, the arrow 4. ML's pixel case was replaced by a geometric check that is true on all five formations. The pixel cases now name their boards | See the non-blocking notes on F's threshold and own-label contact |
| W117-1 to W117-4, W116-1, W115-1, W115-2, W114-1, W113-1, L112-1, L112-2, W112-1 and earlier | **Closed** (as in reports 113–118). W117-1's player-selection pixel case was replaced by the geometric check plus the unchanged paint-order assertion, which is acceptable (see the non-blocking note) | Text otherwise unchanged | None |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 30 now records report 118's result (gates 1–2 PASS, gate 6 FAIL) and points to the isolation section.
  - Row 31 is this review. Its settings match position 384: claudeAgent / claude-opus-5-5, effort high, fastMode false, review, async. Its description ("row committed, then `sleep 1`, then the before-record") matches position 383: commit 14:51:41, record mtime 14:51:42.
  - Rows 20–29 are unchanged since report 118.
  - The run-2 sentence says "21–31 at revision 30", and rows 21–31 are each a `delegate_task` from thread ed2aecb9.
- **Records.**
  - The review-30 before- and after-records match `iso-before-30.txt` and `iso-after-30.txt` exactly.
  - The after-record was the first action of the command that changed the repository (position 383). The only earlier action in run 15 is the read-only draft measurement (position 380), which changed no repository file. The part log records it.
  - "No drafting during review 30" matches the thread: nothing ran between 21:44:48Z and 21:50:29Z.
- **Weakening check.**
  - Test (4)'s colour-tolerance pixel cases became differential checks. These are stronger: they are independent of colour and of text under the overlay.
  - ML's selection pixel case became a geometric check. It is backed by the unchanged paint-order assertion and by measurements on all five formations.
  - The single-ring check gained a step.
  - No status, requirement or other test was removed or weakened.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Unchanged since report 118. The 1-3-2 row equals the default board (`state.ts:76–85`) |
| AC-L-1 | PASS (plan text) | Not built | Unchanged. Research file byte-identical (`git diff db8b368 baa42d3 -- research` empty) |
| AC-L-2 to AC-L-7 | PASS (plan text) | Not built | Unchanged |
| AC-L-8 | PASS (plan text) | Not built | D-12 exception now covers the arrow locator (W118-4 closed). Unchanged otherwise |
| AC-L-9 | PASS (procedure text) | n/a | Research file unchanged since report 112's quote check |
| AC-W-14 (as changed by D-12) | PASS (plan text) | `Whiteboard.tsx:272`; D-12 amendment | Single-ring check with Tab step and recorded pointer rule (W118-5 closed) |
| AC-W-16 | PASS (plan text) | Existing test `tests/whiteboard.spec.ts:48` | Unchanged |
| AC-W-17 | PASS (via AC-L-8) | `tests/whiteboard.spec.ts:388`, `:432` | Exception names the arrow focus check |
| AC-W-18 (text and part-log record) | PASS | `part-log.md` rows 30–31 and the review-30 section | Exact matches |
| AC-W-18 (isolation, reviews 30–31) | PASS | `iso-before-30.txt`, `iso-after-30.txt`, `iso-before-31.txt` | Exact matches. `find -newer` empty at start. Positions 377–387 verified |
| AC-W-19 | PASS (plan text, STATUS, row) | STATUS run-2 paragraph | Unchanged |
| AC-W-25 (revision 30, test (4)) | FAIL | `Court.tsx:176`, `:224–226`; `whiteboard.css:149–151` | Differential cases sound and non-vacuous (measured). No assertion that overlays left their old groups (W119-1) |
| AC-W-27 | PASS (plan text) | `docs/PLANS.md:450` | Unchanged (the duplicate gap is tracked under W119-1) |
| AC-W-1 to AC-W-13, AC-W-15, AC-W-20 to AC-W-24, AC-W-26 | Unchanged by revision 30 | Not under audit | Not under audit |

## Unmapped requirements

- R-BOARD-20 / R-BOARD-14: no assertion that a moved focus ring, selection mark or arrow selection line is absent from its old piece or arrow group (W119-1).
- No R-FORM requirement is unmapped.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| One-line ref and status record at audit start, `diff` against `/Volumes/CoachRAM/iso-before-31.txt` | PASS | Identical. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-31.txt -print` at audit start | PASS | Empty. Record mtime 14:51:42, commit 14:51:41 (−0700) |
| `grep -cF` of `iso-before-30.txt` and `iso-after-30.txt` in the part log | PASS | 1 and 1 |
| `git diff --stat db8b368 baa42d3`; `git diff db8b368 baa42d3 -- research src tests package.json docs/SPEC.md docs/TRACEABILITY.md` | PASS | Five files (four docs and report 118). Code, tests, research, SPEC and TRACEABILITY empty |
| `git diff --word-diff=porcelain db8b368 baa42d3 -- docs/DECISIONS.md docs/PLANS.md`; plain diff of STATUS and the part log | Read | D-12 amendment; AC-W-25 test (4); AC-L-8 D-12 exception; STATUS; part log |
| `grep` and `sed` of `Court.tsx`, `state.ts`, `whiteboard.css`, `tests/whiteboard.spec.ts`, PLANS oracle | Read | Overlay colours and opacities; focus CSS; default board = 1-3-2 row with three arrows; test title at `:388` |
| Differential margins (alpha × colour difference) for both arrow lines over the mask and every caption colour | Computed | Smallest 33 (selection line over `#33495C`); all above 10 |
| Draft measurement (Chromium 1180×820, Vite from work-l on port 4561, probe in my scratchpad) | Run | Arrow 4/24 kept points; no capsule (48-point full outline) inside another piece's mask on the default and four other formations; own-mask edge contact 0–10/48 |
| `find` in work-l (pruning `node_modules`, `.git`) after my measurement | PASS | Nothing newer than `iso-before-31.txt`; `node_modules/.vite` unchanged |
| `git log -1 --format=%B baa42d3` | PASS | `Co-Authored-By: Claude Opus 5.5` trailer |
| `git rev-parse origin/feat/coach-whiteboard`; `git reflog show -1 origin/main` | PASS | `f3690d4`; last push 2026-11-30 13:32:05 −0700 |
| `t3_thread_read` ed2aecb9 positions 377–387 (activity), including the full text of positions 380, 383, 384 and 386 | PASS | One `delegate_task` (384) with the required settings. After-record first in the changing command (383). No polling or extra agents. Owner told of the arrow overlay change and the pointer rule (386) |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file. I ran the `find -newer iso-before-31.txt` check again just after writing this report. It listed only this report and its directory. `git status --porcelain` showed `?? docs/evidence/guardian/119-plan-revision-30.md`, HEAD was unchanged at `baa42d3`, and nothing was left listening on port 4561.
- **Commands run.** In the repository: read-only `git` (`rev-parse`, `status`, `log`, `diff`, `reflog`), `cat`, `sed`, `grep`, `find`, `stat` and `diff`, plus a short `python3` read of the research file.
- **Outside the repository.**
  - I wrote a temporary record and two probe scripts in my session scratchpad.
  - I ran Vite from `/Volumes/CoachRAM/work-l` on port 4561 and headless Chromium from that clone's `node_modules`, then stopped Vite. No file in work-l changed.
  - `/Volumes/CoachRAM` was otherwise only read.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Gates 1 and 2 for Milestone L pass on revision 30, with no regression from report 118. The only Milestone L change is AC-L-8's D-12 exception, which now covers the arrow focus check. No SPEC line, TRACEABILITY row, D-9/D-10 text or research byte changed.

Gate 6 closes W118-1, W118-3, W118-4 and W118-5 and report 118's note. It fails on one remaining item, W119-1: the structural half of W118-2's correction. `docs/PLANS.md:469` makes building wait for a gates 1–2 **and** gate-6 PASS on the same revision. Before re-delegating, the builder must:

1. Record W119-1 in STATUS.
2. Add to test (4)'s structural clause that no `.wb-focus`, `.wb-selected` or `.wb-ui` element exists outside `[data-part="piece-marks"]`, and that each `g[data-ring-for]` holds exactly one focus ring (and, while selected, exactly one selection mark or arrow selection line) (W119-1).
3. Optionally, and cheaply in the same edit, word case (c) as "keyboard-focused and not selected", and state that a selected item's focus ring stays hidden under the tracked-focus mechanism.
4. Keep all statuses unchanged.
