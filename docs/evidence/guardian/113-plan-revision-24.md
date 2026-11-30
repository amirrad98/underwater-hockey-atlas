# Plan Guardian Audit

This is report 113. It was run by **Claude Opus 5.5 (claude-opus-5-5, delegated with effort high, fastMode false)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 25 (report 113): plan revision 24" (part-log row 25, implementation thread ed2aecb9 position 328).

Audited commit: `84473c0f8a3a0643506fee996aca1d3180ac4cf2` on `feat/coach-whiteboard`.

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 24 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; closure of L112-1, L112-2 and earlier open items | **PASS** |
| Gate 2 | Milestone L readiness | **PASS** (building is still held by the gate-6 FAIL, see Final decision) |
| Gate 6 | Milestone W plan revisions 18, 19 and 21–24: closure of W112-1, W112-2, the two report-112 test notes, earlier open items, part-log rows 20–25 and their isolation records | **FAIL** |

## Audit scope

- Audit type: gate 1 (plan completeness, revision 24 of Milestone L); gate 2 (Milestone L readiness); gate 6 (changes to previously approved Milestone W criteria). This is a plan audit. Source code was read only to check facts stated in the plan.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `84473c0`. Revision 24 changed R-BOARD-18 and R-BOARD-20. R-FORM-1 to R-FORM-6 did not change.
- Plan revision: 24 (`84473c0`). The comparison base is `14e61fd`, the commit audited by report 112.
- Git revision: `84473c0`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `84473c0f8a3a0643506fee996aca1d3180ac4cf2`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  These values match the before-record in the task and in `/Volumes/CoachRAM/iso-before-25.txt` character for character. The record's mtime is 14:20:07 −0700 and the commit time is 14:20:06 −0700. Thread position 327 shows the edit script, `git commit … && sleep 1 && { …record… } | tee /Volumes/CoachRAM/iso-before-25.txt` as one command. The `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-25.txt -print` check listed nothing before this report was written.

## Verdict

FAIL (gate 6). Gates 1 and 2 PASS.

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6; R-BOARD-16 (AC-W-16); R-BOARD-17 (AC-W-17, where the D-10 test change touches it); R-BOARD-18 (AC-W-18); R-BOARD-19 (AC-W-19); R-BOARD-20 (AC-W-25).
- Fully traced: R-FORM-1 to R-FORM-6, R-BOARD-16, R-BOARD-17, R-BOARD-18, R-BOARD-19.
- Partially traced: R-BOARD-20. The spec text, the D-10 item 3 record and AC-W-25 call white "the outline band colour", but the outline band is the grey #7A858C stroke (W113-1).
- Missing: 0 rows.
- Verified complete: 0. No status was promoted, which is correct for a plan gate. Every R-FORM row is still NOT STARTED.
- Failed: the R-BOARD-20 record of the white outer mask (W113-1).
- Blocked: 0.

### Independent checks

- **Revision-24 diff.** `git diff 14e61fd 84473c0` touches only `docs/DECISIONS.md`, `docs/PLANS.md`, `docs/SPEC.md`, `docs/STATUS.md`, `docs/TRACEABILITY.md`, `docs/evidence/whiteboard/part-log.md` and the committed report 112. `research/`, `src/`, `tests/` and `package.json` are unchanged. The research file is therefore byte-identical to the one whose 13 quotes report 112 verified against the sources, and that verification stands.
- **Outline band colour.** `src/whiteboard/Court.tsx:12` sets `LINE = '#7A858C'`. Line 199 draws the pool rect with `stroke={LINE} strokeWidth="8"`, so the band from the pool interior edge (inset 4) to 4 units outside the pool is #7A858C. The canvas (`Court.tsx:190`) and the bench boxes (`Court.tsx:209`) are #FFFFFF. White is therefore the canvas and bench colour, not the outline band's colour (W113-1).
- **Seam rule and crispEdges.** At 1180×820 with the legend, the landscape viewBox is 1450 × 782 units (`Court.tsx:25`), so one unit is roughly 0.75–0.8 CSS px. The mask box holds at least 1 unit of spare around the text box. A crispEdges snap moves an edge by at most 0.5 px, so the snapped mask still covers every pixel the text box touches. The white and blue rects meet at the interior edge, and with crispEdges no blended column is expected there. The allowed 1-pixel seam is a safe margin. The report-112 seam note is closed.
- **Test (3) target.** AC-W-25 now checks whichever of Player 3's caption lines the arrow and the stroke cross, after asserting that by geometry. Report 112's computation shows that at 1180×820 this is the "ML" line. The note is closed.
- **Thread activity, ed2aecb9 positions 321–331.**
  - Run 8 ended at 21:13:09Z (position 322). The thread was idle until the review-24 completion notification at 21:19:28Z (position 323), so no drafting happened during review 24.
  - Position 326 is the review-24 after-record (21:19:33Z). It came before any change, and it matches the part log and `/Volumes/CoachRAM/iso-after-24.txt` exactly (checked with `diff`).
  - Position 327 is one Python edit script, then the commit, `sleep 1` and the before-record.
  - Position 328 is the only `delegate_task`: claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async. Its task contains only the scope, the files, the report path, the output rules and the verbatim before-record.
  - There is no other agent start, no `task_status`, no sleep or loop that awaits a review, and no `orchestrator_capabilities` call.
- **Draft clone.** `find /Volumes/CoachRAM/work-l -newer /Volumes/CoachRAM/iso-before-24.txt` (excluding `node_modules` and `.git`) lists nothing, so the draft was not touched during or after review 24.
- **Remote refs.** The reflogs of `origin/main` and `origin/feat/coach-whiteboard` show no move after f3690d4 (13:32 −0700), so nothing was pushed since report 112.

## Blocking findings

### W113-1: White is recorded as "the outline band colour", but the outline band is grey, and the visible white gap in the outline is not disclosed

- Severity: Low to medium. Three records misstate a fact about a builder decision that the owner is told they "can overrule". The highest-priority record, the spec, contradicts itself.
- Requirement: R-BOARD-20; report 112, W112-2 (required: a builder-reading line saying "white on the outline band and the canvas, so the outline is cut where a caption crosses it"); plan_guardian rule 5.
- Expected: D-10 item 3, SPEC R-BOARD-20 and AC-W-25 describe the white outer mask accurately. White matches the canvas and the bench. On the outline band, the white mask cuts a visible white gap into the grey (#7A858C) outline wherever a caption crosses it.
- Observed:
  - DECISIONS D-10 item 3(a) says the background is "white (the outline band and canvas colour)" and says only that "the outline still does not show through text". It does not say the outline is visibly cut.
  - SPEC R-BOARD-20 says each name "sits on an opaque background in the colour of what lies beneath it (pool blue inside the pool, white on the outline band, the canvas and the bench …)". What lies beneath on the outline band is the #7A858C stroke, so the sentence contradicts itself. Report 112 pointed out this exact point.
  - AC-W-25 says the `caption-mask-outer` fill is "#FFFFFF, the canvas and outline-band colour".
  - The owner relies on D-10 item 3 to decide whether to overrule. As written, it tells them the white matches the band. It does not.
  - The construction itself is unambiguous: fills, order and the interior inset are exact, so the implementation and tests can be determined. Only the description is wrong.
- Evidence: `src/whiteboard/Court.tsx:12` (`LINE = '#7A858C'`), `:199` (pool stroke 8 in LINE), `:190` (canvas #FFFFFF), `:209` (bench #FFFFFF); `docs/DECISIONS.md:147`; `docs/SPEC.md:222`; `docs/PLANS.md:449`.
- Required correction:
  - D-10 item 3(a): say that white is the canvas and bench colour, and that on the outline band the white mask covers the grey outline, leaving a visible white gap in the outline where a caption crosses it.
  - SPEC R-BOARD-20: remove "white on the outline band" from the "colour of what lies beneath it" parenthesis, or reword it, for example "pool blue inside the pool interior, white elsewhere (canvas and bench colour; over the outline band this leaves a white gap in the outline)".
  - AC-W-25: replace "the canvas and outline-band colour" with "the canvas and bench colour".
  - Keep all statuses unchanged.
- Required verification: Gate-6 re-audit of SPEC R-BOARD-20, D-10 item 3 and AC-W-25 against `Court.tsx`.

## Non-blocking findings

- **AC-L-8 attribution (Milestone L).**
  - AC-L-8 still says the D-8 test change is "authorised by the owner's D-10 decision rather than by the builder" and is replaced "by the exact mask structure above".
  - Part of that structure (the white `caption-mask-outer` rect) is now recorded as the builder's reading (D-10 item 3).
  - The structure is strict, so this is not a loosening. Still, say "the owner's D-10 decision, with the builder's reading in D-10 item 3". It is cheapest to fix together with W113-1.
- **SPEC R-BOARD-18 citation.**
  - The new web-fetch clause cites "(AC-W-18, after report 110)": the spec cites the plan, against the priority order.
  - The clause itself is narrow and checkable, and the sentence it amends was written by the builder (commit 9fbb8d3, after report 95), not by the owner. The web-fetch tool description treats such agents as ordinary tool use.
  - I accept it. A one-line DECISIONS entry (for example under D-5's builder decisions) would be the cleaner source to cite.
- **R-BOARD-18 row, reflog bound.** The bound is in the source cell ("reflog check bounded to moves after … 2026-11-28 02:22"), not in the verification cell, and it does not name `origin/main` and `origin/feat/coach-whiteboard` or "each a D-7 fast-forward". AC-W-18, which the row cites, states all of it. Consider moving it into the verification text.
- **Export comparison.** AC-W-25's PNG export check ("the same caption masks (x, y, width, height, fill)") should say that it includes the `caption-mask-outer` rects. Carried from report 112.
- **AC-L-1 label.** The R-FORM-1 row now names the "Sources: …" lines, but AC-L-1 still says only "the source names". State the label in AC-L-1. Carried.
- **PLANS revision note.** The Milestone L header (`docs/PLANS.md:469`) mentions revisions 21 and 22 but not 23 or 24. These are recorded only in STATUS and the commit messages. Carried.
- **Mask height and fonts.** Confirm at gates 3–6 which font the test browsers use (the line size × 1.2 + 3 box fits Archivo, Helvetica and Arial). Carried.
- **Stale D-8 test title, provenance note, part-log titles.** As in report 112. Carried.
- **Carried from report 111.**
  - Team-order wording.
  - AC-L-5 wording (the "box" variant phrase, the plural notice, case-sensitivity, UTF-16 counting).
  - AC-L-7 Escape focus return at 390×664.
  - AC-L-8 relies on AC-W-17's list.
  - AC-W-25 states the paint order and the Player 5 test twice.
  - The STATUS "Next" sentence from revision 20.
  - W109-5 is only in a STATUS note.
  - The D-10 "pool blue" question to the owner is still unanswered.

## Closure of report 112 and earlier items

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| L112-1 (R-FORM-1/-2 rows, STATUS claim) | **Closed** | The R-FORM-1 row names the research-file reading, the rendered-library-equals-file unit test, the use texts and "Sources: …" lines, and the unchanged person-name test. The R-FORM-2 row names team order, bench order, leftovers (water players in team order, then unused bench), the overflow case (bench = water 7, 8, then Player 9, 10), the short squad, and AC-L-3(b) by the player list with bench 8, 9, 10, 3. These match AC-L-1 and AC-L-3 word for word. The STATUS sentence is corrected and states the earlier error. Both rows are NOT STARTED | None |
| L112-2 ("with no exception") | **Closed** | AC-L-8 now reads "apart from the one named exception below" | Attribution wording (non-blocking) |
| W112-1 (SPEC R-BOARD-18, row reflog bound) | **Closed** | SPEC allows listed read-only web-fetch agents, consistent with AC-W-18. The row carries the 2026-11-28 02:22 bound | Spec cites the plan. Bound sits in the source cell (both non-blocking) |
| W112-2 (D-10 attribution of the outer mask and arrow/pen hiding) | **Partly closed** | D-10 item 3 records both points as the builder's reading, and SPEC cites "D-10 as read by the builder in D-10 item 3" | Item 3, SPEC and AC-W-25 misstate white as the outline band's colour and omit the visible white gap (W113-1) |
| Report-112 note: test-(2) seam | **Closed** | crispEdges on mask rects, plus a 1-pixel seam allowed between the two colours | None |
| Report-112 note: test-(3) target | **Closed** | The crossed line is named and asserted by geometry | None |
| Report-111, -110 and -109 items | **As in report 112** | Closed there, apart from the non-blocking carries listed above | None new |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 24 now shows "112-plan-revision-23.md (FAIL)" with a pointer to its isolation records.
  - Row 25 is this review, marked pending. It was committed in `84473c0`, followed by `sleep 1` and the before-record.
  - Rows 20–23 are unchanged since report 112.
- **Records.**
  - The review-24 before-record matches `/Volumes/CoachRAM/iso-before-24.txt` and report 112's start state.
  - The review-24 after-record matches `/Volumes/CoachRAM/iso-after-24.txt`. It was taken at position 326, before any change. Its only untracked path is report 112.
  - "The guardian's find check was empty" matches report 112.
- **Weakening check.**
  - SPEC R-BOARD-18 gains a narrow, logged exception for read-only web-fetch agents. Accepted (see non-blocking).
  - AC-W-25 is unchanged in strictness. The seam allowance only covers a column that crispEdges keeps unblended, and the test-(3) change removes an ambiguity.
  - No status was changed.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Unchanged since report 112 |
| AC-L-1 | PASS (plan text) | Not built | Row updated. Research file unchanged and verified (report 112) |
| AC-L-2 | PASS (plan text) | Not built | Unchanged |
| AC-L-3 | PASS (plan text) | Not built | Row updated, matches (a)–(d) |
| AC-L-4 | PASS (plan text) | Not built | Unchanged |
| AC-L-5 | PASS (plan text) | Not built | Unchanged |
| AC-L-6 | PASS (plan text) | Not built | Unchanged |
| AC-L-7 | PASS (plan text) | Not built | Unchanged |
| AC-L-8 | PASS (plan text) | Not built | Contradiction removed. Attribution wording non-blocking |
| AC-L-9 | PASS (procedure text) | n/a | Research file unchanged since report 112's quote check |
| AC-W-16 | PASS (plan text) | Existing test `tests/whiteboard.spec.ts:48` | Unchanged in revision 24 |
| AC-W-17 | PASS (plan text) | n/a | Unchanged. Exception governed by AC-L-8 |
| AC-W-18 (text and part log) | PASS | `part-log.md`; D-7; SPEC R-BOARD-18 | SPEC and plan agree. Row bound present. Positions 321–331 verified |
| AC-W-18 (isolation, reviews 24–25) | PASS | Part-log records; `iso-before-24/25.txt`, `iso-after-24.txt` | Exact `diff` matches. `find -newer` empty |
| AC-W-19 | PASS (plan text, STATUS, row) | STATUS run-2 paragraph | Unchanged |
| AC-W-25 (revision 24) | FAIL | Not built | Construction and tests stated and sound. White misdescribed as the outline-band colour in SPEC, D-10 item 3 and AC-W-25 (W113-1) |
| AC-W-1 to AC-W-15, AC-W-20 to AC-W-24, AC-W-26, AC-W-27 | Unchanged by revision 24 | Not under audit | Not under audit |

## Unmapped requirements

- R-BOARD-20: the record of the white outer mask misstates the outline band's colour and omits its visible effect (W113-1). No R-FORM requirement is unmapped.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse`, `branch -v`, `status --porcelain` at audit start | PASS | Matches the task and `/Volumes/CoachRAM/iso-before-25.txt` verbatim. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-25.txt -print` (before writing the report) | PASS | Empty. Record mtime 14:20:07, commit 14:20:06 (−0700) |
| `diff` of the part-log review-24 records against `iso-before-24.txt` and `iso-after-24.txt` | PASS | Both identical |
| `git diff 14e61fd 84473c0` (docs, research, src, tests) | Read | Docs-only revision. Research, src and tests unchanged |
| `git log -1 --format=%B 84473c0` | PASS | `Co-Authored-By: Claude Opus 5.5` trailer present |
| `grep` of `Court.tsx` for `LINE`, the pool stroke, canvas and bench fills | FAIL for W113-1 | `LINE = '#7A858C'`, pool stroke 8. Canvas and bench `#FFFFFF` |
| `git reflog show origin/main`, `origin/feat/coach-whiteboard` | PASS | No move after f3690d4 |
| `find /Volumes/CoachRAM/work-l -newer iso-before-24.txt` | PASS | Empty |
| `t3_thread_read` ed2aecb9 positions 321–331 | PASS | One `delegate_task` (328) with the required settings. After-record (326) before any change. No drafting, polling or extra agents |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file.
- **Commands run.** In the repository: read-only `git` (`rev-parse`, `branch`, `status`, `log`, `diff`, `reflog`), `cat`, `sed`, `grep`, `find`, `stat` and `diff`. `/Volumes/CoachRAM` was read only.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Gates 1 and 2 for Milestone L pass on revision 24. However, `docs/PLANS.md` makes building wait for a gates 1–2 **and** gate-6 PASS on the same revision ("No Milestone L or D-10 mask code enters the repository's history before a gates 1–2 and gate-6 PASS on this revision"). Gate 6 fails, so neither Milestone L code nor the D-10 mask code may enter the repository yet. Before re-delegating, the builder must:

1. Record W113-1 in STATUS.
2. Correct D-10 item 3(a), SPEC R-BOARD-20 and AC-W-25 so that white is described as the canvas and bench colour, and so that the white gap the outer mask cuts into the grey #7A858C outline is stated (W113-1).
3. Preferably, in the same revision, fix the AC-L-8 attribution and add `caption-mask-outer` to the export-comparison sentence.
