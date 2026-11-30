# Plan Guardian Audit

This is report 112. It was run by **Claude Opus 5.5 (claude-opus-5-5, delegated with effort high, fastMode false)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 24 (report 112): plan revision 23" (part-log row 24, implementation thread ed2aecb9 position 319).

Audited commit: `14e61fd180a6b2e23b4759e937da1cc742a860a9` on `feat/coach-whiteboard`.

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 23 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; closure of L111-1 to L111-4 and earlier open items | **FAIL** |
| Gate 2 | Milestone L readiness | **FAIL** |
| Gate 6 | Milestone W plan revisions 18, 19, 21, 22 and 23: closure of W111-1 to W111-3 (AC-W-16 scope, AC-W-25 two-part mask and its three pixel tests, AC-W-18, AC-W-19, R-BOARD-18/19 rows, part-log rows 20–24 and isolation records) and earlier open items | **FAIL** |

## Audit scope

- Audit type: gate 1 (plan completeness, revision 23 of Milestone L); gate 2 (Milestone L readiness); gate 6 (changes to previously approved Milestone W criteria). This is a plan audit. Source code was read only to judge feasibility.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `14e61fd`. Revision 23 changed R-BOARD-16 and R-BOARD-20. R-FORM-1 to R-FORM-6 did not change.
- Plan revision: 23 (`14e61fd`). The comparison base is `023182d`, the commit audited by report 111.
- Git revision: `14e61fd`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `14e61fd180a6b2e23b4759e937da1cc742a860a9`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  These values match the before-record in the task and in `/Volumes/CoachRAM/iso-before-24.txt` character for character. The record's mtime is 21:12:52Z and the commit time is 21:12:51Z. Thread position 317 shows `git commit … && sleep 1 && { …record… } | tee /Volumes/CoachRAM/iso-before-24.txt` as one command. The `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-24.txt -print` check listed nothing before this report was written. The HFS+ false positive from report 111 is fixed.

## Verdict

FAIL

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6; R-BOARD-16 (AC-W-16); R-BOARD-17 (AC-W-17, only where the D-10 test change touches it); R-BOARD-18 (AC-W-18); R-BOARD-19 (AC-W-19); R-BOARD-20 (AC-W-25).
- Fully traced: R-FORM-3, R-FORM-4, R-FORM-5, R-FORM-6, R-BOARD-16, R-BOARD-17, R-BOARD-19.
- Partially traced:
  - R-FORM-1 (L112-1, row);
  - R-FORM-2 (L112-1, row);
  - R-FORM-6 / AC-L-8 (L112-2, text contradiction; the row itself is complete);
  - R-BOARD-18 (W112-1);
  - R-BOARD-20 (W112-2).
- Missing: 0 rows.
- Verified complete: 0. No status was promoted, which is correct for a plan gate. Every R-FORM row is still NOT STARTED.
- Failed:
  - the R-FORM-1 and R-FORM-2 traceability rows, and a STATUS claim that the R-FORM-1 row was updated (L112-1);
  - the AC-L-8 wording (L112-2);
  - the SPEC/DECISIONS record for R-BOARD-18 web-fetch agents (W112-1);
  - the SPEC R-BOARD-20 attribution to D-10 (W112-2).
- Blocked: 0.

### Independent checks

- **Research quotes, verbatim.** I checked all 13 stored quotes with a script (`python3 -I`, session scratchpad):
  - SFUWH and RumbleFish against the builder's curl copies in `/Volumes/CoachRAM/fetch-1796072554/` (read-only);
  - Wikipedia against a fresh `curl` of https://en.wikipedia.org/wiki/Underwater_hockey into the session scratchpad.

  All 13 are present verbatim, including the restored "Formations are generally very fluid … tweaks in formations.", which sits on the page directly before "One example of this is New Zealand …". All three `meta.fragments` entries match stored quotes exactly. All five use texts are one sentence each. None of the three fragments is the only support for any claim in a use sentence.
- **Use sentences against quotes.**
  - 1-3-2: "Advanced US teams often play a 1-3-2." and "Other common formations include 2-3-1, 1-3-2, and 2-2-2."
  - 3-3: the SFUWH 3-3 sentence and the Wikipedia "typical playing formation" sentence.
  - 2-3-1: the SFUWH "also trains" sentence and the RumbleFish "for nz teams …" sentence.
  - 2-2-2: the Wikipedia "other common formations" sentence.
  - Box: "national teams being proponents of particular tweaks … One example of this is New Zealand …" supports "an example of national teams' formation tweaks".

  Each is fully supported.
- **AC-W-25 pixel-test geometry.** I ran `placeCaptions` from `src/whiteboard/labels.ts` with `tsx`, from a script in the session scratchpad. The default Strike layout at 1180×820 has name size 18 and label size 26.1 (`Whiteboard.tsx:95–96`).
  - **Test (2).** With F at (980, 300), F's caption box is x 932.8–1027.2, y 229.1–282.0. The "Player 1" name line (about x 945–1015) crosses the pool interior edge at x = 996, the pool edge at 1000 and the outline (996–1004, stroke 8 at `Court.tsx:199`). Test (2) can therefore assert the crossing, and the case is not vacuous.
  - **Test (3).** Player 3's (ML) caption box is x 358.8–453.2, y 179.1–232.0 and sits above the swimmer, so the name "Player 3" is on the top line (about y 179–201) and "ML" on the lower line (about y 201–232). The arrow at y 214 and the stroke at y 222 cross the ML label line, not the name line. See the non-blocking item on test (3).
- **AC-W-17 and the D-8 test.** `git cat-file -e 2fba9f3:tests/whiteboard.spec.ts` fails, so `whiteboard.spec.ts` is not a baseline file. AC-W-17's diff rule covers baseline test files only, and the D-8 test change does not conflict with it. The change is governed by AC-L-8 (against b3ec632), which now names it.
- **Thread activity, ed2aecb9 positions 306–322.**
  - Review 23 finished at 21:11:31Z (position 307).
  - Positions 310–313 are read-only greps and seds.
  - The review-23 after-record is position 315 (21:12:05Z). It comes before any change and matches the part log verbatim.
  - Position 317 is one Python edit script, then the commit, `sleep 1` and the before-record.
  - Position 319 is the only `delegate_task`: claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async. Its task contains only the scope, files, report path, output rules and the verbatim before-record.
  - There is no other agent start, no `task_status`, no sleep or loop awaiting a review, and no write to `/Volumes/CoachRAM/work-l`. Run 7 ended at 21:04:18Z, and the thread was idle until review 23 finished, so no drafting happened during review 23.
- **Web-fetch positions.** Position 113 is the subagent "Fetch UWH formation sources" and position 288 is "Get verbatim formation quotes". Both read public pages only. They match the part log.

## Blocking findings

### L112-1: The R-FORM-1 and R-FORM-2 rows were not updated, and STATUS says the R-FORM-1 row was

- Severity: Low to medium. This is a traceability gap, and a STATUS statement that does not match the repository.
- Requirement: report 111, L111-2; AGENTS.md traceability ("The implementation, documentation, tests … agree").
- Expected:
  - The R-FORM-1 row records that names, use sentences and sources are read from the research file, with a unit test that compares the rendered library with the file (AC-L-1).
  - The R-FORM-2 row reflects AC-L-3(b) (player list, no Swap) and the AC-L-3(c) leftover-order unit case.
- Observed:
  - `git diff 023182d 14e61fd -- docs/TRACEABILITY.md` changes the R-FORM-4, R-FORM-6, R-BOARD-18, R-BOARD-19 and R-BOARD-20 rows only.
  - The builder's edit script (position 317) has no substitution for either row.
  - R-FORM-1 still lists only "oracle, line rule and research match".
  - R-FORM-2 still reads "3-3 member-per-code after swap" and has no leftover-order case.
  - STATUS (last paragraph) says "R-FORM-1, -4 and -6 rows updated (L111-2)". That is false for R-FORM-1, and it does not mention R-FORM-2.
- Evidence: `docs/TRACEABILITY.md:165–166`; `docs/STATUS.md` last paragraph; thread ed2aecb9 position 317.
- Required correction:
  - Update the R-FORM-1 row: the research-file reading, and the unit test that compares rendered names, use sentences and source names with the file.
  - Update the R-FORM-2 row: AC-L-3(b) by the player list with bench 8, 9, 10, 3, and the AC-L-3(c) leftover-order and short-squad unit cases.
  - Correct the STATUS sentence.
  - Keep the status NOT STARTED.
- Required verification: Gate-1 re-audit of the two rows and STATUS.

### L112-2: AC-L-8 still says "with no exception" one sentence before it names an exception

- Severity: Low. The criterion contradicts itself, and report 111 explicitly required this correction.
- Requirement: report 111, L111-3 ("Remove 'with no exception' and 'a tightening'"); R-BOARD-17.
- Observed:
  - AC-L-8 reads: "the diff of every existing test against b3ec632 may add assertions or tighten them, with no exception — … One named exception, authorised by the owner's D-10 decision …".
  - "A tightening" was removed. "With no exception" was not.
  - The substance is closed: the named exception and the exact replacement (mask rects, order, attributes, "no other element in a caption") are stated.
- Evidence: `docs/PLANS.md`, AC-L-8.
- Required correction: Replace "with no exception" with "with the single exception named below", or delete it.
- Required verification: Gate-1 re-audit of the sentence.

### W112-1: The web-fetch reading of R-BOARD-18 is still not recorded where the requirement lives, and the R-BOARD-18 row omits the reflog bound

- Severity: Low to medium. The plan contradicts the spec, which has higher priority.
- Requirement: report 111, W111-3 ("Add a one-line note to SPEC R-BOARD-18 or DECISIONS recording the web-fetch reading"; "Amend the R-BOARD-18 row: … reflog moves after 2026-11-28 02:22"); plan_guardian priority order (SPEC over PLANS).
- Observed:
  - SPEC R-BOARD-18 still says "Only the plan_guardian reviews are delegated."
  - DECISIONS has no entry on web-fetch agents (`grep -i web-fetch docs/DECISIONS.md docs/SPEC.md` is empty).
  - AC-W-18 permits read-only web-fetch agents, so the plan still contradicts the spec on the face of it.
  - The R-BOARD-18 row's source cell now mentions run 2 and the two web-fetch agents.
  - The row's verification text still has no reflog time bound ("protected and remote refs" only), although AC-W-18 limits the check to moves after 2026-11-28 02:22.
  - The R-BOARD-19 row now covers both runs. That part of W111-3 is closed.
- Evidence: `docs/SPEC.md` R-BOARD-18; `docs/DECISIONS.md`; `docs/TRACEABILITY.md` R-BOARD-18 row.
- Required correction:
  - Add one line to DECISIONS, or to SPEC R-BOARD-18 with the owner's authority noted, saying that read-only built-in web-fetch agents that stand in for the missing WebFetch tool are tool use and not delegation, and that each is listed in the part log with its purpose and thread position.
  - Add the reflog bound (moves of `origin/main` and `origin/feat/coach-whiteboard` after 2026-11-28 02:22, each in D-7) to the R-BOARD-18 row's verification text.
- Required verification: Gate-6 re-audit.

### W112-2: SPEC R-BOARD-20 now attributes the outline-band, canvas and arrow/pen masking to "owner, D-10", but D-10 records neither

- Severity: Low to medium. The spec has been changed and attributed to an owner decision that does not record the change.
- Requirement: plan_guardian rule 5 ("No requirement is silently … reinterpreted"); report 111, W111-1 ("Resolve the outline case so that SPEC, D-10 and AC-W-25 agree").
- Observed:
  - Revision 23 changed R-BOARD-20 from "(pool blue in the pool, white on the bench; owner, D-10), so court lines never show through text" to "(pool blue inside the pool, white on the outline band, the canvas and the bench; owner, D-10), so court lines, the pool outline, arrows and pen strokes never show through text".
  - DECISIONS D-10 is unchanged. Its recorded reading names only "#F4FAFD inside the pool, the bench box white on the bench" and "a court line never shows through text".
  - White on the outline band is not "the colour of what lies beneath it": the band is the grey outline stroke (`Court.tsx:199`, stroke 8 centred on the pool edge). Painting it white cuts a visible white gap into the grey outline wherever a caption crosses it. This is a builder design choice. It is a reasonable answer to W111-1, but it is not the owner's recorded words.
  - Hiding coach-drawn arrows and pen strokes under captions is likewise a builder reading, not part of D-10.
  - The approach itself is consistent and testable. AC-W-25 now states the construction (pool interior = pool rectangle inset 4; `caption-mask-outer` white over the whole mask box, then `caption-mask` pool blue on its intersection with the interior; a bench name has one white mask). It also names three pixel tests, and the R-BOARD-20 row lists them. Only the record is wrong.
- Evidence: `git diff 023182d 14e61fd -- docs/SPEC.md`; `docs/DECISIONS.md` D-10 item 2; `src/whiteboard/Court.tsx:199`.
- Required correction:
  - Add a builder-reading line under D-10, marked as the builder's reading, not the owner's words: white on the outline band and the canvas, so the outline is cut where a caption crosses it; arrows and pen strokes hidden under captions.
  - Change the SPEC attribution so that it cites D-10 together with that reading.
  - Alternatively, ask the owner and record the verbatim answer.
- Required verification: Gate-6 re-audit of SPEC R-BOARD-20 against DECISIONS D-10.

## Non-blocking findings

- **AC-W-25 test (2), anti-aliased seam.**
  - The caption-mask edge at the pool interior (x = 996) falls inside the crossing name's text box. At 1180×820 one court unit is a non-integer number of screen pixels, so the seam column is normally a blend of #F4FAFD over #FFFFFF.
  - A blend with blue coverage between about 0.36 and 0.64 has a red channel more than 4 from both 0xF4 and 0xFF, so it fails "within 4 of #F4FAFD or #FFFFFF" even when the implementation is correct.
  - Fix this now rather than loosening the test later: either state `shape-rendering="crispEdges"` on the mask rects, or define the allowed pixels as "each channel between the two colours, ±4".
- **AC-W-25 test (3) target.**
  - "Player 3's caption … the text box" is ambiguous. At 1180×820 the arrow (y 214) and the stroke (y 222) cross the "ML" label line (about y 201–232), not the "Player 3" name line (about y 179–201; see Independent checks).
  - Say "Player 3's caption text boxes (both lines)" or "the ML label's text box". Otherwise the non-vacuity half fails under the name-only reading.
- **Mask height and fonts.**
  - The mask height is now exact (line size × 1.2 + 3). It contains the text box with 1 unit to spare only while the font's bounding-box height is at most about 1.2 × size + 1.
  - Archivo, Helvetica and Arial fit. A fallback font with a taller ascent plus descent (for example Noto Sans, about 1.36) would not.
  - Confirm at gates 3–6 which font the test browsers actually use.
- **Export comparison.** "The same caption masks (x, y, width, height, fill)" should say that it includes `caption-mask-outer` rects.
- **AC-L-1 and AC-W-16.** AC-W-16 refers to the dialog's "Sources: …" lines and says "AC-L-1 checks them". AC-L-1 requires "the source names" but no label. State the label in AC-L-1.
- **Stale test title.** The D-8 test title "… and caption text has nothing behind it" stays, because titles may not be renamed, but the caption now has a mask behind it. The three new pixel tests carry their own titles. Consider naming in AC-W-25 the test that holds the exact mask-structure check.
- **PLANS revision note.** The Milestone L header (`docs/PLANS.md:469`) mentions revisions 21 and 22 but not 23. Revision 23 is recorded only in STATUS and in the commit message.
- **Provenance note.** `meta.quotesChecked` says "Wikipedia via a web-fetch agent". The restored 146-character Wikipedia sentence could not have come verbatim from the position-288 agent, which was capped at 125 characters. It matches the page (this review's curl), but the note should say how it was obtained.
- **Part log titles.** The web-fetch entries give purpose and position but not the exact titles ("Fetch UWH formation sources", "Get verbatim formation quotes"). AC-W-18 does not require titles.
- **Carried from report 111.**
  - Team-order wording ("which is also their order on the court").
  - AC-L-5 wording (the "box" variant phrase, the plural notice, case-sensitivity of replace-by-name, UTF-16 counting).
  - AC-L-7 Escape focus return at 390×664.
  - AC-L-8 relies on AC-W-17's list.
  - AC-W-25 still states the paint order and the Player 5 test twice.
  - The STATUS "Next" sentence from revision 20.
  - W109-5 is still only in a STATUS note.
  - The D-10 "pool blue" question to the owner is still unanswered.

## Closure of report 111 and earlier items

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| L111-1 (research note, antecedent, one sentence) | **Closed** | Fragments listed and matched. Antecedent restored and verbatim (fresh curl). Five one-sentence use texts, each supported | Provenance wording (non-blocking) |
| L111-2 (rows for revision 22) | **Partly closed** | R-FORM-4 and R-FORM-6 rows updated | R-FORM-1 and R-FORM-2 rows unchanged; STATUS claim false (L112-1) |
| L111-3 (D-10 test change) | **Closed in substance** | AC-L-8 names the owner-authorised exception and states an exact replacement that rejects any other element. The AC-W-17 scope does not include `whiteboard.spec.ts` (not in 2fba9f3). Three new titled pixel tests | "With no exception" left in place (L112-2) |
| L111-4 (source names vs AC-W-16) | **Closed** | SPEC R-BOARD-16 and AC-W-16 are scoped to the drawing and the export. The dialog is excepted. "Sources:" does not match `/source:/i` | Label not fixed in AC-L-1 (non-blocking) |
| W111-1 (mask clipping, outline, tests) | **Closed in plan text** | Two-part construction stated. Outline masked. Tests (2) and (3) named. R-BOARD-20 row lists them. Crossing confirmed by computation | D-10 attribution (W112-2). Seam and test-(3) wording (non-blocking) |
| W111-2 (web-fetch positions) | **Closed** | Part log gives 113 and 288. Both verified in thread ed2aecb9 | Titles (non-blocking) |
| W111-3 (R-BOARD-18/19 rows, web-fetch reading) | **Partly closed** | R-BOARD-19 row covers runs 1 and 2. R-BOARD-18 source cell updated | No SPEC/DECISIONS note. Reflog bound missing from the row (W112-1) |
| Report-110 and report-109 items | **As in report 111** | Closed there, except the non-blocking carries listed above | None new |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 23 now shows "111-plan-revision-22.md (FAIL)" with isolation records.
  - Row 24 is this review. It was committed in `14e61fd`, followed by `sleep 1` and then the before-record.
  - Rows 20–22 are unchanged since report 111.
- **Records.**
  - The review-23 before-record matches report 111's start state.
  - The review-23 after-record matches `iso-after-23.txt` and was taken at position 315, before any change. Only read-only commands ran between the end of review 23 and the after-record.
  - The HFS+ explanation is recorded, and the `sleep 1` remedy has been applied.
- **Weakening check.**
  - AC-W-16 is narrowed only by excepting the dialog's research citations, which R-FORM-1 requires. The drawing and export rules are unchanged. This is accepted as a reconciliation of two spec requirements, not a weakening.
  - AC-W-25 is stricter: outline and arrow masking, exact structure, three tests.
  - AC-W-18 and AC-W-19 are unchanged in revision 23.
  - No status was changed.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Unchanged |
| AC-L-1 | PASS (plan text) | Not built | Research content verified (quote script). Row stale (L112-1) |
| AC-L-2 | PASS (plan text) | Not built | Unchanged |
| AC-L-3 | PASS (plan text) | Not built | Row stale (L112-1) |
| AC-L-4 | PASS (plan text) | Not built | Unchanged |
| AC-L-5 | PASS (plan text) | Not built | Row updated |
| AC-L-6 | PASS (plan text) | Not built | Unchanged |
| AC-L-7 | PASS (plan text) | Not built | Row updated |
| AC-L-8 | FAIL | Not built | Self-contradiction (L112-2) |
| AC-L-9 | PASS (procedure text) | n/a | The current content would pass the quote and support checks |
| AC-W-16 | PASS (plan text) | Existing test `tests/whiteboard.spec.ts:48` | Scoped to the drawing and the export |
| AC-W-17 | PASS (plan text) | n/a | `whiteboard.spec.ts` is not a baseline file. Exception governed by AC-L-8 |
| AC-W-18 (text and part log) | FAIL | `part-log.md`; D-7 | Positions verified. SPEC/DECISIONS reading and row reflog bound missing (W112-1) |
| AC-W-18 (isolation, reviews 23–24) | PASS | Part-log records; `iso-before-24.txt` | Refs and status match. `find -newer` empty |
| AC-W-19 | PASS (plan text, STATUS, row) | STATUS run-2 paragraph | Row covers both runs |
| AC-W-25 (revision 23) | FAIL | Not built | Construction and tests stated. SPEC attribution to D-10 unsupported (W112-2) |
| AC-W-1 to AC-W-15, AC-W-20 to AC-W-24, AC-W-26, AC-W-27 | Unchanged by revision 23 | Not under audit | Not under audit |

## Unmapped requirements

- R-FORM-1 and R-FORM-2: the traceability rows do not reflect revisions 22 and 23 (L112-1).
- R-BOARD-18: the spec and the plan conflict on web-fetch agents, and the row has no reflog bound (W112-1).
- R-BOARD-20: the spec text is attributed to an owner decision that does not record it (W112-2).

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse`, `for-each-ref`, `status --porcelain` at audit start | PASS | Matches the task and `/Volumes/CoachRAM/iso-before-24.txt` verbatim. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-24.txt -print` (before writing the report) | PASS | Empty. Record mtime 21:12:52Z, commit 21:12:51Z |
| `git diff 023182d 14e61fd` (docs, research) | Read | Revision-23 changes as described. No `src` or `tests` change |
| `git cat-file -e 2fba9f3:tests/whiteboard.spec.ts` | Read | Not in the baseline |
| `git log -1 --format=%B 14e61fd` | PASS | `Co-Authored-By: Claude Opus 5.5` trailer present |
| `grep` of TRACEABILITY R-FORM-1/-2, DECISIONS and SPEC for web-fetch, PLANS for "revision 23" | FAIL | Rows unchanged. No web-fetch note. No PLANS revision-23 note |
| Quote script (`python3 -I`, scratchpad) against the CoachRAM SFUWH/RumbleFish copies and a fresh Wikipedia `curl` | PASS | 13 of 13 verbatim. Fragments match stored quotes. Five one-sentence use texts |
| `tsx` run of `placeCaptions` (script in the scratchpad) | Read | F at (980, 300): name line crosses x 996. Player 3's caption is name over "ML". Arrow and stroke cross the label line |
| `t3_thread_read` ed2aecb9 positions 113, 288, 306–322 | PASS | Two web-fetch agents at 113 and 288. One `delegate_task` at 319 with the required settings. After-record at 315 before any change. No drafting, polling or extra agents |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file.
- **Commands run.** In the repository: read-only `git` (`rev-parse`, `for-each-ref`, `status`, `log`, `diff`, `cat-file`), `cat`, `sed`, `grep`, `awk`, `stat` and `find`. Outside it: one `curl` of the Wikipedia article and two Python scripts (`python3 -I`), all in the session scratchpad, plus one `tsx` script in the scratchpad that imports `src/whiteboard/labels.ts` read-only, using the repository's `node_modules/.bin/tsx`. `/Volumes/CoachRAM` was read only.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Milestone L may not begin in the repository, and the D-10 mask code may not enter it. Before re-delegating gates 1, 2 and 6, the builder must:

1. Record L112-1, L112-2, W112-1 and W112-2 in STATUS, and correct the STATUS sentence claiming that the R-FORM-1 row was updated.
2. Update the R-FORM-1 and R-FORM-2 rows (L112-1).
3. Remove "with no exception" from AC-L-8 (L112-2).
4. Record the web-fetch reading of R-BOARD-18 in DECISIONS (or in SPEC with authority), and add the reflog bound to the R-BOARD-18 row (W112-1).
5. Record the outline-band, canvas and arrow/pen masking as a builder reading under D-10, or ask the owner, and make the SPEC R-BOARD-20 attribution match (W112-2).

The non-blocking items on the test-(2) seam and the test-(3) target would be cheapest to settle in the same revision.
