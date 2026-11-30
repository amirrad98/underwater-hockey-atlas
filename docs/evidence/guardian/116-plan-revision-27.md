# Plan Guardian Audit

This is report 116. It was run by **Claude Opus 5.5 (claude-opus-5-5, delegated with effort high, fastMode false)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 28 (report 116): plan revision 27" (part-log row 28, implementation thread ed2aecb9 position 354).

Audited commit: `a51680f71aec6e52537ff63f6e16b73e7739fef1` on `feat/coach-whiteboard`.

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 27 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; no regression from report 115 | **PASS** |
| Gate 2 | Milestone L readiness | **PASS** (building is still held by the gate-6 FAIL, see Final decision) |
| Gate 6 | Milestone W plan revisions 18, 19 and 21–27: closure of W115-1 and W115-2, earlier open items, part-log rows 20–28 and their isolation records | **FAIL** |

## Audit scope

- Audit type: gate 1 (plan completeness, revision 27 of Milestone L); gate 2 (Milestone L readiness); gate 6 (changes to previously approved Milestone W criteria). This is a plan audit. Source code was read only to check facts the plan states or depends on.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `a51680f`. Revision 27 changed one line, R-BOARD-20 (`docs/SPEC.md:222`). No R-FORM line changed.
- Plan revision: 27 (`a51680f`). The comparison base is `39b528f`, the commit audited by report 115.
- Git revision: `a51680f`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `a51680f71aec6e52537ff63f6e16b73e7739fef1`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  I rebuilt the record with the same one-line format, wrote it to my session scratchpad, and compared it with `diff` against `/Volumes/CoachRAM/iso-before-28.txt`. The two are identical, and both match the task's before-record. The record's mtime is 14:32:07 −0700 and the commit time is 14:32:05 −0700. The two-second gap fits the `sleep 1` in the position-353 command. `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-28.txt -print` listed nothing at audit start, and nothing again just before I wrote this report.

## Verdict

FAIL (gate 6). Gates 1 and 2 PASS.

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6; R-BOARD-14 (AC-W-14, visible focus, as touched by the mask construction); R-BOARD-16 (AC-W-16); R-BOARD-17 (AC-W-17, through the AC-L-8 exception); R-BOARD-18 (AC-W-18); R-BOARD-19 (AC-W-19); R-BOARD-20 (AC-W-25, AC-W-27).
- Fully traced: R-FORM-1 to R-FORM-6, R-BOARD-16, R-BOARD-17, R-BOARD-18, R-BOARD-19.
- Partially traced: R-BOARD-20 (AC-W-25) together with R-BOARD-14 (AC-W-14) and D-8. The mask construction paints an opaque mask over each piece's own gold keyboard focus ring wherever the ring passes under caption text. Nothing in the plan defines that interaction or tests it, and the new revision-27 carve-out lists every visible effect of a mask but omits it (W116-1).
- Missing: 0 rows.
- Verified complete: 0. No status was promoted, which is correct for a plan gate. Every R-FORM row is still NOT STARTED, and R-BOARD-18 is still IN PROGRESS.
- Failed: W116-1.
- Blocked: 0.

### Independent checks

- **Revision-27 diff.** `git diff --stat 39b528f a51680f` touches only these files:
  - `docs/PLANS.md`: the AC-W-25 line (`:449`) only;
  - `docs/SPEC.md`: the R-BOARD-20 line only;
  - `docs/STATUS.md`: two appended paragraphs (`:575`, `:577`);
  - `docs/evidence/whiteboard/part-log.md`: row 27 completed, row 28 added, the run-2 sentence changed, and the review-27 isolation section appended;
  - the committed report 115.

  `git diff --stat 39b528f a51680f -- docs/TRACEABILITY.md docs/DECISIONS.md research src tests package.json` is empty. No added or removed PLANS line mentions AC-L or Milestone L. The research file, the R-FORM rows, the SPEC R-FORM text, Milestone L (AC-L-1 to AC-L-9 and the oracle), D-9, D-10 and D-11 are therefore byte-identical to what report 115 passed.
- **Revision-27 wording (word diff).**
  - SPEC R-BOARD-20 now reads: "the background is not drawn as a box: against the pool it cannot be seen, and its only visible effect is that whatever passes under the text (court lines such as the dashed penalty arc, arrows, pen strokes, and the grey pool outline, where it leaves the white gap described below) is interrupted behind the letters, which is the intended effect (D-10)".
  - AC-W-25 now reads: "a mask is not drawn as a box — against the pool it cannot be seen, and its only visible effect is to interrupt what passes under the text: court lines, arrows, pen strokes and, with the white gap described next, the grey outline; tests (1)–(3) below check exactly these interruptions".
  - The construction, mask sizes, fills, paint order, clearances, tests (1)–(3) and export clauses are unchanged.
- **Colour facts.** These are unchanged:
  - `src/whiteboard/Court.tsx:12` sets `LINE = '#7A858C'`;
  - the pool (`:199`) is filled `#F4FAFD`, and inside the pool no other element has a fill except the goal bars (`LINE`);
  - the half-way box (`:200`) is unfilled, with a `#C9D2D8` stroke;
  - the canvas (`:190`) and the bench boxes (`:209`) are filled `#FFFFFF`.

  "Against the pool it cannot be seen" is therefore true for the pool fill itself.
- **Focus ring and paint order** (the basis of W116-1).
  - `Court.tsx:176` defines `focusRing` as a circle of radius `hitRadius * 0.95`, stroke `#C59617`, width 4.
  - `Whiteboard.tsx:93` sets `hitRadius = Math.max(30, 22 / scale + 1)`, so the ring's centre line is at least 28.5 court units from the swimmer centre.
  - Each team and opposition piece group paints `{ring(...)}{focusRing}` (`Court.tsx:241`, `:255`) before its caption (`:244`, `:258`).
  - AC-W-25 requires every mask to be "painted immediately before its text", so each mask lands after the piece's focus ring.
  - `whiteboard.css:149–151` shows the ring for a focused piece that is not selected (`.wb-piece:focus-visible .wb-focus`), which is AC-W-14's keyboard journey ("each shows a visible gold focus ring").
  - `labels.ts` `placeCaptions` places a caption at the first distance (6, 10, 14, 18 …) that clears the swimmer capsule of radius 16. A caption above or below a horizontal swimmer therefore starts 18 units from the centre, and its first line is at least 1.2 × size high. At x ≈ 0 the ring crosses y ≈ ±28.5, which lies inside that line's box, and inside its mask box, which is larger by at least 1 unit on each side.
  - So on a focused, unselected piece, the opaque mask is painted over a segment of that piece's gold focus ring. Against the pool the mask cannot be seen, but the gap it cuts in the gold ring has the mask box's straight edges.
- **D-8 context.** DECISIONS D-8 records the owner's screenshot as "the white label boxes covering the rings", with the request "make the player selection better, and no shadow behind the text". D-8 item 1 removed the overlap for the selected state only (the focus ring is hidden while a piece is selected, AC-W-27). The focused, unselected state is not addressed anywhere.
- **Thread activity, ed2aecb9 positions 348–357** (read with `t3_thread_read`, activity view; the thread holds 358 items, so 357 is the last).
  - Position 348 is the earlier owner message containing the claim that W115-1 corrected.
  - Position 350 is the review-27 completion notification (21:31:43Z). Run 12 starts there. Run 11 ended at 21:28:39Z, and nothing ran in between, so no drafting happened during review 27.
  - Position 353 is one command. Its first action writes the review-27 after-record to `/Volumes/CoachRAM/iso-after-27.txt`, before the Python edit script. Then come `git add -A`, the commit, `sleep 1` and the before-record for review 28, which its output prints.
  - Position 354 is the only `delegate_task`: claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async. Its task contains only the scope, the files, the report path, the output rules and the verbatim before-record, with no assessment.
  - Position 356 is the owner message. It corrects the position-348 claim explicitly ("A correction to what I told you last time … That was wrong").
  - There is no other agent start (no Agent or web-fetch call), no `task_status`, no sleep or loop awaiting the review, no `orchestrator_capabilities` call and no push.
- **Review-27 records.** Both lines in the part-log section "Isolation records for review 27 (report 115)" match `iso-before-27.txt` and `iso-after-27.txt` exactly (`grep -cF` returns 1 for each). The before-record matches report 115's start state. The after-record's only untracked path is report 115. "The guardian's find check was empty" matches report 115.
- **Draft clone.** `find /Volumes/CoachRAM/work-l -newer /Volumes/CoachRAM/iso-before-27.txt` (excluding `node_modules` and `.git`) lists nothing.
- **Remote refs.** The `origin/main` and `origin/feat/coach-whiteboard` reflogs end at `f3690d4` (13:32:05 and 13:32:07, the last D-7 push). Nothing has been pushed since.
- **Commit trailer.** `a51680f` carries `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Blocking findings

### W116-1: Caption masks will cut each piece's own gold keyboard focus ring, which the plan neither defines nor tests, and the new carve-out leaves it out of its list of visible effects

- Severity: Medium. This is a gate-6 interaction between the changed requirement R-BOARD-20 (D-10 masks) and the approved requirement R-BOARD-14 ("Focus is visible"; AC-W-14 "each shows a visible gold focus ring"). It also brings back, in the focused state, the kind of artefact the owner objected to in D-8 ("the white label boxes covering the rings"). It has been present since the mask construction entered the plan (revision 21). Reports 110–115 did not raise it, and report 115's suggested wording had the same omission. It becomes a factual error in revision 27, because the new text now presents its list as complete.
- Requirement: R-BOARD-20 / AC-W-25 (mask construction and carve-out); R-BOARD-14 / AC-W-14 (visible focus); D-8 item 1 (one selection mark; rings not covered by label boxes); AC-W-27.
- Expected: When a changed requirement affects an approved one, the plan defines the resulting behaviour, the criteria test it, and the description of the change is accurate. Here the plan must either:
  - keep each focus ring uninterrupted by caption masks; or
  - state, as a decision, that the ring is interrupted under text, test that the ring stays visible, and tell the owner.
- Observed:
  - AC-W-25 paints every mask "immediately before its text and after every court marking, arrow and pen stroke". The focus ring is painted earlier in the same piece group (`Court.tsx:241`, `:255` before `:244`, `:258`), with radius ≥ 28.5 units. Captions sit about 18–22 units from the swimmer centre (`labels.ts` `placeCaptions`).
  - A focused, unselected piece's gold ring therefore passes under its own caption's first line on the plain above/below placements, and the opaque mask paints over that segment. The gap has the mask box's straight edges, so the box can be seen through the ring.
  - The same paint order also lets a neighbouring piece's mask cut a selected piece's `.wb-selected` capsule. AC-W-27 keeps the capsule clear only of its own piece's "caption box", which is not the mask box: per line the mask box is the text width + 4 by line size × 1.2 + 3, and test (1) allows a clearance of only 2 units.
  - Revision 27's AC-W-25 says a mask's "only visible effect is to interrupt what passes under the text: court lines, arrows, pen strokes and … the grey outline; tests (1)–(3) below check exactly these interruptions". The focus ring (and any selection capsule) is not on that list, and no test covers it.
  - SPEC R-BOARD-20's parenthetical list has the same omission. The owner message at position 356 repeats the list.
  - AC-W-14 checks only that a gold ring is visible, so a ring with segments cut out would pass it without the behaviour having been decided.
- Evidence: `docs/PLANS.md:449` (AC-W-25), `:450` (AC-W-27), `:423` (AC-W-14); `docs/SPEC.md:216` (R-BOARD-14), `:222` (R-BOARD-20); `docs/DECISIONS.md` D-8 (owner screenshot description and item 1); `src/whiteboard/Court.tsx:176`, `:241`, `:244`, `:255`, `:258`; `src/whiteboard/Whiteboard.tsx:93`; `src/whiteboard/whiteboard.css:149–151`; `src/whiteboard/labels.ts` (`placeCaptions`, `swimmerObstacles`); thread ed2aecb9 position 356.
- Required correction:
  1. Decide and record how caption masks relate to the piece UI marks (`.wb-focus` and `.wb-selected`, and the arrow selection and focus overlays). For example:
     - paint the focus ring (and the selection capsule) above every caption mask and text; or
     - keep every mask box clear of every ring and capsule; or
     - accept the interruption as a recorded decision.

     If the choice changes what the owner sees in a way D-8 bears on (rings over text, or text-shaped gaps in rings), it is a product choice that may need the owner. Otherwise record it as a builder decision the owner can overrule, as was done for D-11.
  2. Add the rule to AC-W-25 (and AC-W-27 or AC-W-14 as applicable) with a binary test. For example, "with Player 3 focused by Tab at 1180×820, every `.wb-focus` stroke pixel predicted by geometry is gold within tolerance", or the inverse if interruption is chosen. Run it in the four browser projects, as AC-W-14 is.
  3. Correct the carve-out in SPEC R-BOARD-20 and AC-W-25 so that its list of visible effects is complete and accurate under the chosen rule, and state that the list is complete only if the tests cover every item.
  4. Record W116-1 in STATUS, and tell the owner in the next message.
  5. Keep all statuses unchanged.
- Required verification: Gate-6 re-audit of SPEC R-BOARD-20, AC-W-25, AC-W-27 and AC-W-14, together with any new decision entry.

## Non-blocking findings

- **"Interrupted behind the letters".** SPEC R-BOARD-20 says a line passing under text "is interrupted behind the letters". The gap actually spans the whole mask box: the text width + 4 by line size × 1.2 + 3, so it reaches beyond the letters on every side. AC-W-25's wording ("interrupt what passes under the text") is accurate. Consider "is interrupted across the text's mask box" when W116-1 is corrected.
- **Owner message at position 356.** The message corrects the earlier claim, as W115-1 required. It also says "nothing cuts through a name", which is true for court lines, arrows and pen strokes. Under W116-1 the reverse matters too: the mask also cuts the focus ring. Cover that in the next owner message.
- **D-11 not cited in AC-W-18.** Carried from report 115 (optional).
- **AC-L-1 label; PLANS revision note (`docs/PLANS.md:469` mentions revisions 21 and 22, but not 23–27); mask height and fonts in the test browsers; stale D-8 test title, provenance note and part-log titles.** Carried.
- **Carried from report 111.**
  - Team-order wording.
  - AC-L-5 wording.
  - AC-L-7 Escape focus return at 390×664.
  - AC-L-8 relies on AC-W-17's list.
  - AC-W-25 states the paint order and the Player 5 test twice.
  - The STATUS "Next" sentence from revision 20.
  - W109-5 is only in a STATUS note.
- **Owner questions.** The D-10 "deeper pool blue" alternative, the outline-gap overrule and the D-11 overrule are still open with the owner. That is acceptable, because each reading is recorded and the plan is exact either way.

## Closure of report 115 and earlier items

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| W115-1 ("only visible effect" claimed for the outline gap) | **Closed as stated, superseded by W116-1** | SPEC R-BOARD-20 and AC-W-25 now name court lines (including the dashed penalty arc), arrows, pen strokes and the grey outline, and AC-W-25 ties them to tests (1)–(3). Recorded in STATUS (`:575`, `:577`). Owner told at position 356 ("A correction to what I told you last time … That was wrong"). Statuses and construction unchanged | The list still omits the focus ring and selection marks (W116-1) |
| W115-2 (part-log run-2 rows "21 to 23") | **Closed** | `part-log.md:38` now ends "its delegate_task calls are rows 21 onward (21–28 at revision 27)". Rows 21–28 are present, and each is a delegation from thread ed2aecb9. Recorded in STATUS | None |
| W114-1, report-114 notes | **Closed** (as in report 115) | DECISIONS, TRACEABILITY and R-BOARD-18 text unchanged since report 115 | None |
| W113-1, L112-1, L112-2, W112-1 and report-112 and -113 notes | **Closed** (as in reports 113–115) | Text unchanged | None |
| Report-111, -110 and -109 items | **As in report 115** | Closed there, apart from the non-blocking carries listed above | None new |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 27 now reads "115-plan-revision-26.md (gates 1–2 PASS, gate 6 FAIL); row committed, then `sleep 1`, then the before-record; isolation records in the section below", which matches report 115.
  - Row 28 is this review, marked pending, committed in `a51680f` and followed by `sleep 1` and the before-record (position 353). Its settings match position 354.
  - Rows 20–26 are unchanged since report 115.
  - The run-2 sentence now covers rows 21 onward.
- **Records.**
  - The review-27 before- and after-records match `iso-before-27.txt` and `iso-after-27.txt` exactly.
  - The after-record was taken first in the position-353 command, before any edit. Its only untracked path is report 115.
  - "No drafting during review 27" matches the thread (nothing ran between 21:28:39Z and 21:31:43Z) and the empty `find` of `work-l`.
- **Weakening check.**
  - R-BOARD-20 and AC-W-25 change descriptive wording only. The construction, tests, clearances and export check are unchanged.
  - No status, requirement or test was removed or weakened.
  - W116-1 concerns an interaction that was undefined before revision 27, not a weakening introduced by it.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Unchanged since report 115 |
| AC-L-1 | PASS (plan text) | Not built | Unchanged. Research file byte-identical |
| AC-L-2 | PASS (plan text) | Not built | Unchanged |
| AC-L-3 | PASS (plan text) | Not built | Unchanged |
| AC-L-4 | PASS (plan text) | Not built | Unchanged |
| AC-L-5 | PASS (plan text) | Not built | Unchanged |
| AC-L-6 | PASS (plan text) | Not built | Unchanged |
| AC-L-7 | PASS (plan text) | Not built | Unchanged |
| AC-L-8 | PASS (plan text) | Not built | Unchanged. Cites D-10 item 3, which is unchanged |
| AC-L-9 | PASS (procedure text) | n/a | Research file unchanged since report 112's quote check |
| AC-W-14 (as touched by the masks) | FAIL (plan text) | `Court.tsx:176`, `:241`/`:255` before `:244`/`:258` | No criterion defines the focus ring under caption masks (W116-1) |
| AC-W-16 | PASS (plan text) | Existing test `tests/whiteboard.spec.ts:48` | Unchanged in revision 27 |
| AC-W-17 | PASS (plan text) | n/a | Unchanged. Exception governed by AC-L-8 |
| AC-W-18 (text and part-log record) | PASS | `docs/PLANS.md` AC-W-18; SPEC R-BOARD-18; DECISIONS D-11; `part-log.md:38` | W115-2 closed |
| AC-W-18 (isolation, reviews 27–28) | PASS | Part-log records; `iso-before-27/28.txt`, `iso-after-27.txt` | Exact matches. `find -newer` empty. Positions 348–357 verified |
| AC-W-19 | PASS (plan text, STATUS, row) | STATUS run-2 paragraph | Unchanged |
| AC-W-25 (revision 27) | FAIL | Not built | The list of visible effects omits the focus ring and selection marks, which no test covers (W116-1) |
| AC-W-27 | FAIL (plan text, as touched by the masks) | `docs/PLANS.md:450` | Clearance is defined only against the piece's own "caption box", not against mask boxes or neighbouring masks (W116-1) |
| AC-W-1 to AC-W-13, AC-W-15, AC-W-20 to AC-W-24, AC-W-26 | Unchanged by revision 27 | Not under audit | Not under audit |

## Unmapped requirements

- R-BOARD-14 / R-BOARD-20: how a piece's keyboard focus ring (and a selection capsule) behaves under caption masks is not defined or tested (W116-1).
- No R-FORM requirement is unmapped.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| One-line ref and status record at audit start, `diff` against `/Volumes/CoachRAM/iso-before-28.txt` | PASS | Identical. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-28.txt -print` (at start and before writing) | PASS | Empty both times. Record mtime 14:32:07, commit 14:32:05 (−0700) |
| `grep -cF` of `iso-before-27.txt` and `iso-after-27.txt` in the part log | PASS | 1 and 1 |
| `git diff --stat 39b528f a51680f -- docs/TRACEABILITY.md docs/DECISIONS.md research src tests package.json` | PASS | Empty |
| `git diff --word-diff 39b528f a51680f` (SPEC, PLANS, STATUS, part log) | Read | Changes limited to W115-1, W115-2, STATUS and the part log. No Milestone L line changed |
| `grep` of `Court.tsx` for fills, `LINE`, the focus ring and the paint order; `Whiteboard.tsx:93`; `whiteboard.css:149–151`; `labels.ts` | Read | Pool `#F4FAFD`, canvas and bench `#FFFFFF`. Focus ring r ≥ 28.5 painted before the caption (W116-1) |
| `git log -1 a51680f` | PASS | `Co-Authored-By: Claude Opus 5.5` trailer present |
| `git reflog show origin/main`, `origin/feat/coach-whiteboard`; `git rev-parse origin/feat/coach-whiteboard` | PASS | Last entries f3690d4 (2026-11-30 13:32) |
| `find /Volumes/CoachRAM/work-l -newer iso-before-27.txt` (excluding `node_modules` and `.git`) | PASS | Empty |
| `t3_thread_read` ed2aecb9 positions 348–357 (activity) | PASS | One `delegate_task` (354) with the required settings. After-record first in the position-353 command. No drafting, polling or extra agents. Owner correction at 356 |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file.
- **Commands run.** In the repository: read-only `git` (`rev-parse`, `status`, `log`, `diff`, `reflog`, `show`), `cat`, `sed`, `grep`, `find`, `stat` and `diff`. One temporary record was written to my session scratchpad, outside the repository. `/Volumes/CoachRAM` was read only.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Gates 1 and 2 for Milestone L pass on revision 27, with no regression from report 115. W115-1 and W115-2 are closed as stated. However, `docs/PLANS.md:469` makes building wait for a gates 1–2 **and** gate-6 PASS on the same revision. Gate 6 fails on W116-1, so neither Milestone L code nor the D-10 mask code may enter the repository yet. Before re-delegating, the builder must:

1. Record W116-1 in STATUS.
2. Decide and record how caption masks relate to the focus ring and the selection marks. If the choice touches what the owner rejected in D-8, ask the owner; otherwise record it as a builder decision the owner can overrule.
3. Add that rule, with a binary test, to AC-W-25 (and AC-W-14 or AC-W-27 as applicable).
4. Make the carve-out's list of visible effects in SPEC R-BOARD-20 and AC-W-25 complete and accurate.
5. Tell the owner in the next message.
