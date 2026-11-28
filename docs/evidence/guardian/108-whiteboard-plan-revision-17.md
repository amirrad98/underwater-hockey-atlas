# Plan Guardian Audit

This is report 108. It was run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6).

Audited commit: `32adc01ccde8625da309917d712664f8603fb57a` on `feat/coach-whiteboard`. It contains plan revision 17 (`52e3671`) and the part-log commit for review 17 (`32adc01`). The audit compares them with `c33bc23`, the commit that recorded report 107's PASS (report 107 audited `e56f8f4`).

## Audit scope

- Audit type: AGENTS.md gate 1 (material change to `docs/PLANS.md`) and gate 6 (a change affecting previously approved requirements). This is a plan audit, so implementation evidence is not under audit.
- Milestone: W, coach whiteboard amendment.
- Specification revision: `docs/SPEC.md` R-BOARD-20 (line 222). Revision 17 appends one sentence: "Long names are truncated with an ellipsis to stay inside the bench boxes and clear of other pieces, and stay in full in accessible names, the squad list and the export's text where shown." `docs/DECISIONS.md` is unchanged since `c33bc23`.
- Plan revision: 17. It changes:
  - the revision note (PLANS line 406);
  - the AC-W-18 review-isolation paragraph (PLANS line 429):
    - step (3) now says "scope, the files and commits to read, report path and output rules" (W107-2);
    - the exception now reads "taken under revision 14 as the output of a single command with short SHAs" (W107-1);
    - a new sentence: "NN in iso-before-NN.txt is the review's row number in the part log." (W107-3);
  - a new paragraph and AC-W-26 (PLANS lines 451–453).

  Also in scope: the R-BOARD-20 row of `docs/TRACEABILITY.md`, the last two `docs/STATUS.md` entries, and the part-log additions in `c33bc23..32adc01` (row 17, part 4 and part 5 sections, review-16 isolation records).
- Git revision: `32adc01`. At audit start, `git rev-parse` of HEAD, feat/coach-whiteboard, main and feat/embedded-wiki gave `32adc01ccde8625da309917d712664f8603fb57a`, `32adc01ccde8625da309917d712664f8603fb57a`, `a6fc7ab78338c1c5a3cadcd3a373cf5c54a372e8` and `2fba9f3616e70fae91047cee87631e6926f565c6`. `git status --porcelain` was empty. This matches the before-record quoted in the task and `/Volumes/CoachRAM/iso-before-17.txt` character for character. `git branch -r` lists no `origin/feat/coach-whiteboard`.

## Verdict

Verdict: FAIL

## Coverage summary

- Mandatory requirements in scope: R-BOARD-20 (the new long-name obligation) and R-BOARD-18 (the isolation text and the isolation of this review). R-BOARD-1 to R-BOARD-19 were checked for weakening.
- Fully traced: R-BOARD-18 (plan text).
- Partially traced: R-BOARD-20. The long-name sentence maps to AC-W-26, but AC-W-26 is not complete (W108-1 to W108-4).
- Missing: 0 rows. Every requirement has a TRACEABILITY row.
- Verified complete: 0. This gate verifies no requirement. R-BOARD-13, R-BOARD-18 and R-BOARD-20 remain IN PROGRESS, which is correct.
- Failed: R-BOARD-20 (plan coverage of the long-name obligation) and AC-W-18 (isolation during review 17, W108-5).
- Blocked: 0.

### Source checks done independently

- **Supervisor message.** In the implementation thread "Coach whiteboard: interactive 1-3-2 Strike board for iPad" (`t3_thread_read`, activity view), position 477 is the supervisor's part-5 feedback. Its long-name paragraph, from "Long names." to "check the exported PNG too.", is copied verbatim in the last STATUS entry. The STATUS entry omits the message's opening line ("Part 5 feedback from the supervising session … One thing to fix before the final gates:") and closing line ("Then go on to part 6 and the final gates."). Neither contains a requirement.
- **Bench geometry, read to judge whether AC-W-26 can be tested as written. The implementation itself is not audited here.** `src/whiteboard/state.ts` `BENCH_BOXES` are `{x 200, y 616, w 200, h 76}` and `{x 600, y 616, w 200, h 76}`. `Court.tsx` line 208 draws each box as a white rect with `stroke={LINE} strokeWidth="6"`. The outline therefore covers 3 units on each side of every geometric edge. `benchSlots` divides a box into `ceil(n/2)` slots, so 5 bench members give slots of about 66.7 units in box 1 and 100 units in box 2. `BenchName` currently truncates to 14 characters and squeezes the text with `textLength`. AC-W-26 forbids that squeezing.
- **Builder activity before delegation (positions 476–488).**
  - Position 482 ran `git status --porcelain` and found uncommitted label-radius edits in `src/whiteboard/Court.tsx` and `labels.ts`.
  - Position 487, one shell command, did the following in order:
    - saved the diff to `/Volumes/CoachRAM/wip-radii.patch`;
    - extracted `git archive HEAD` into `/Volumes/CoachRAM/work`;
    - symlinked `/Volumes/CoachRAM/work/node_modules` to the repository's `node_modules`;
    - applied the patch there;
    - restored the two files with `git checkout --`;
    - took the one-command before-record, teed to `iso-before-17.txt`.

  The record reflects the cleaned tree. The two files' mtimes (…191.5056) fall in the same second as the record file (…191.000, the RAM disk has 1-second resolution). Their content equals HEAD (`git diff --quiet HEAD -- src`). An earlier attempt at position 485 was refused by the removal safety check and did not run.
- **Delegation (positions 488–489).** One `delegate_task`: provider claudeAgent, model claude-opus-5-5, options effort high and fastMode false, role review, mode async. The task contains:
  - the scope;
  - the files and commits to read;
  - the verbatim before-record;
  - the report path;
  - the output rules.

  Its "Check that … maps to a binary criterion …" is an audit instruction, not a claim of correctness. No `task_status` poll, sleep or watcher follows. No new `orchestrator_capabilities` call was made in this run segment.
- **Builder activity during the review (positions 490–498).** The builder edits `tests/whiteboard.spec.ts` in `/Volumes/CoachRAM/work` and runs `npx playwright test` there (`--output /Volumes/CoachRAM/pw-out/work`). It states that the AC-W-26 code waits for this verdict. No command touches the repository's tracked files, and no git command runs in the repository. However, see W108-5.

## Closure of report 107 notes

| Item | Status | Evidence in revision 17 | Remaining gap |
|---|---|---|---|
| W107-1 (one-command fact in the report-105 exception) | **Closed in PLANS** | "The report-105 before-record was taken under revision 14 as the output of a single command with short SHAs; it is accepted as such." | The R-BOARD-18 row still reads "(the report-105 before-record has short SHAs and is accepted)". Report 107 suggested mirroring the change in the row (W108-7, non-blocking) |
| W107-2 (one task-content list) | **Closed** | Step (3): "besides scope, the files and commits to read, report path and output rules". This now matches the closing sentence and the R-BOARD-18 row | None |
| W107-3 (define NN) | **Closed** | "NN in iso-before-NN.txt is the review's row number in the part log." It agrees with practice: rows 14, 15, 16 and 17 map to `iso-before-14…17.txt` | `iso-after-NN.txt` is used in practice but not named (optional, W108-7) |

## Blocking findings

### W108-1: SPEC and AC-W-26 disagree about the export's text

- Severity: High (the specification and the plan contradict each other; SPEC has priority).
- Requirement: R-BOARD-20, sentence added in revision 17.
- Expected: The plan conforms to the SPEC sentence, and the SPEC sentence has one reading.
- Observed:
  - SPEC says long names "stay in full in accessible names, the squad list and the export's text where shown".
  - Read literally, that requires full (untruncated) names in the export.
  - AC-W-26 instead requires that "each bench name text element in the captured export markup equals the on-screen one (text, …)". The on-screen text is the truncated name.
  - Either the SPEC requires something AC-W-26 does not test, or the SPEC wording is wrong.
- Evidence: `docs/SPEC.md` line 222 (last sentence) and `docs/PLANS.md` line 453 (export clause).
- Required correction: Reword the SPEC sentence so that it states one behaviour. Two examples:
  - "… and the full name stays in accessible names and the squad list; the exported image shows the same (truncated) text as the screen";
  - or, if full names in the export are really meant, the precise export element that carries them.

  The supervisor asked for "the full name in the accessible name and the squad list" and to "check the exported PNG too". The supervisor did not ask for full names in the export. Then mirror the wording in AC-W-26 and the R-BOARD-20 row.
- Required verification: SPEC, AC-W-26 and the row state the same export behaviour. A guardian re-audit at gate 1.

### W108-2: "Bench box" edge is undefined against a 6-unit outline, so AC-W-26 neither catches the reported defect nor can pass its PNG check

- Severity: High (the criterion is not objective, and as written it would accept the defect the supervisor reported).
- Requirement: R-BOARD-20 ("names must stay inside the bench boxes"), AC-W-26.
- Expected: AC-W-26 fails a name that touches its bench box's outline, as "Player 10" did, and its PNG check can pass for a correct board.
- Observed:
  - AC-W-2 defines the bench boxes by their geometric spans (x 200–400 and 600–800). The rendered outline is 6 units wide and centred on those edges, so it covers 3 units inside and 3 units outside each edge.
  - AC-W-26 requires "at least 2 units of inner margin" inside the bench box. Measured from the geometric edge (the natural `getBBox` reading), that lets the text box lie 1 unit inside the inner edge of the outline. Text drawn over the border line therefore passes, and that is the "touches the right edge" defect.
  - The PNG check requires "no non-white pixel … in the 6-unit band just outside the left and right edges of either bench box". Measured from the geometric edge, that band contains the outer 3 units of the grey outline, so the check fails on every board. Measured from the outer edge of the outline, it passes.
  - The criterion does not say which edge is meant, so the result depends on the tester's choice.
  - AC-W-26 also constrains only the text box. The white name backing (AC-W-25), which is wider than the text, may still be painted over the outline and the slot border.
- Evidence:
  - `src/whiteboard/state.ts` `BENCH_BOXES`;
  - `src/whiteboard/Court.tsx` line 208 (`strokeWidth="6"`) and `BenchName` (backing width = text + 6);
  - PLANS line 411 (AC-W-2 spans) and line 453.
- Required correction:
  - Define the reference edge in AC-W-26: the inner edge of the bench-box outline (geometric edge ± half the stroke width, read from the rendered stroke-width).
  - Require the text box and its backing box to be inside it, with a stated margin of more than 2 units.
  - Measure the PNG band from the outer edge of the outline, and state the band's vertical extent (for example, the union of the bench name text boxes).
  - Also require each bench name and backing to stay inside its own slot, so that neighbouring names cannot touch.
- Required verification: Amended AC-W-26 text, mirrored in the row. A guardian re-audit at gate 1.

### W108-3: The long-name obligation is tested only in normal mode at two sizes and with one bench size, but the SPEC sentence has no such limit

- Severity: High (a SPEC requirement is only partly traced).
- Requirement: R-BOARD-20: "Long names are truncated with an ellipsis to stay inside the bench boxes and clear of other pieces". The supervisor wrote "with a full bench (4 or more on the bench)".
- Expected: Binary checks cover the cases where the obligation is hardest to meet, or the plan states why other cases are dominated.
- Observed:
  - AC-W-26 runs only at 1180×820 and 390×844 and only in normal mode, with exactly 5 bench members.
  - **Presentation mode.** AC-W-21 requires names "at least 14 CSS px and larger than in normal mode". Bench names are then larger relative to the fixed 200-unit boxes, so overflow is most likely there. It is untested. Every other R-BOARD-20 placement criterion (AC-W-22, AC-W-23, AC-W-25) runs "normal and presentation, legend shown and hidden".
  - **Portrait tablet.** At 820×1180 the court is width-limited (the builder's own thread, position 497). The 12 CSS px minimum is therefore larger in court units than at 1180×820, so 820×1180 is a harder case than 1180×820, and it is untested.
  - **Larger benches.** "4 or more" includes larger benches. `LIMITS.squad` is 40, so a bench can hold many more than 5, and slots shrink to `200 / ceil(n/2)` units. AC-W-26 does not define what happens when even "…" plus one character cannot fit at the minimum size. Examples: a maximum shown per box, names omitted with a visible count, or a narrower minimum.
  - The supervisor named two sizes for the test. That sets the minimum test, not the scope of the SPEC sentence, which the builder wrote without limits.
- Evidence: PLANS lines 442 (AC-W-21), 443–449 and 453; SPEC line 222; `state.ts` `LIMITS`; `Court.tsx` `benchSlots`.
- Required correction:
  - Extend AC-W-26 to presentation mode at 1180×820 and 390×844.
  - Add 820×1180 normal and presentation, or the AC-W-22 sizes.
  - Add a bench larger than 5 (for example 8, and the largest bench the squad limit allows), with the required behaviour stated for slots too narrow for any truncated name.
  - Do not narrow the SPEC sentence unless the owner authorises it.
- Required verification: Amended AC-W-26 and its row. A guardian re-audit at gate 1.

### W108-4: AC-W-26 can pass without showing or truncating any long bench name

- Severity: Medium (vacuous pass paths in a mandatory criterion).
- Requirement: R-BOARD-20 ("truncate with an ellipsis or shrink within a readable minimum"), AC-W-26.
- Expected: The test proves that long names are shown and truncated correctly. It does not only prove that whatever is shown fits.
- Observed:
  - "every bench name that is shown" lets an implementation drop long bench names at 1180×820. No other criterion requires a bench name to be rendered there: AC-W-21 only bounds the size of names that are rendered. The supervisor allowed truncation or shrinking, not omission. AC-W-21 permits omission only at 390 px wide.
  - "a name that does not fit is truncated with an ellipsis" is conditional. Nothing requires that the 20-character test names are wide enough to need truncation, or that at least one is truncated at each size, so the ellipsis path may never run.
  - "Truncated with an ellipsis" does not define the form of the truncated text. For example: a non-empty prefix of the full name followed by "…", with no other change.
  - "another bench name or bench glyph" leaves open whether the name's own bench glyph counts.
- Evidence: PLANS lines 442 and 453.
- Required correction:
  - At sizes where AC-W-21 requires names (all but 390 px wide), require every bench member's name to be rendered.
  - Write the six 20-character test names as literals in the plan, as is done for AC-W-2 and AC-W-4.
  - Require that at least one bench name is truncated at each tested size and mode.
  - Define the truncated form as the full name's prefix plus "…".
  - State whether the own glyph is included.
- Required verification: Amended AC-W-26 and its row. A guardian re-audit at gate 1.

### W108-5: A builder process wrote into the repository's `node_modules/.vite` during this review

- Severity: Medium (AC-W-18 isolation rule broken for review 17; the audited tracked content is unaffected).
- Requirement: R-BOARD-18, AC-W-18 isolation paragraph: "The only permitted difference is the review's new untracked report file; any other new, modified or deleted path … fails". The paragraph also notes that ignored paths are not visible to `git status --porcelain`.
- Expected: Between the before-record and the after-record, no path in the repository changes except the report file.
- Observed:
  - The builder's RAM-disk working copy symlinks `node_modules` to the repository's `node_modules` (position 487).
  - Its Playwright and Vite runs during the review rewrote `node_modules/.vite/deps/*`. `_metadata.json` has mtime 15:34:25, after the before-record at 15:33:11.
  - The builder also reported a Vite instance on port 4321 serving the repository (`node` pid 2657 is listening on 127.0.0.1:4321).
  - `git status --porcelain` cannot show this, because `node_modules/` is ignored, and the after-record will not show it either.
- Evidence: `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-17.txt -print` lists `node_modules/.vite` and its files. `stat` shows 15:34:25. `lsof` shows the listener. Thread positions 487 and 490–498.
- Required correction:
  - Record this in STATUS.
  - For later reviews, give the working copy its own `node_modules`, or set Vite's `cacheDir` and every other tool cache outside the repository, and stop dev servers rooted in the repository before taking the before-record.
  - If the owner wants dependency caches exempted, that is a change to an approved rule and needs the owner's authorisation and a gate-1 review. It must not be relaxed silently.
- Required verification: The next review's thread shows no process writing under the repository. A guardian `find -newer` check over the repository, ignored paths included, lists only the report.

## Non-blocking findings

### W108-6: Long court names are checked against glyphs but not against other captions

AC-W-26 applies AC-W-25's clearance to court names: glyphs, badges and the puck. AC-W-23's "no caption text box intersects another piece's … caption" is applied only in the default layout. With 20-character names, F's name could cover MM's position label. That is plausibly "covering neighbouring pieces". Consider adding AC-W-23's caption-to-caption check to the long-name case.

### W108-7: Small consistency items

- The R-BOARD-18 row does not mirror W107-1's "as the output of a single command".
- The after-record file name (`iso-after-NN.txt`) is not stated.
- AC-W-26 is not assigned to a part. Parts 4 and 5 are committed, and the builder plans the code for part 6.
- The default board is not re-checked, although the supervisor's observed defect was "Player 10" on the default board. Applying the amended bench-margin check to the default board as well would catch a regression of that exact case cheaply.
- The STATUS quote is the long-name paragraph only. Saying "excerpt, verbatim" would be exact.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-26 (plan text) | FAIL | Not under audit | Criterion not complete: W108-1 to W108-4 |
| R-BOARD-20 row (AC-W-26 mirror) | PASS as a mirror of the current text | Row lists AC-W-26 and the planned long-name test | Must be updated with AC-W-26 |
| AC-W-18 (plan text: W107-1 to W107-3) | PASS | PLANS line 429 | Row mirror gap is non-blocking (W108-7) |
| AC-W-18 (isolation records for review 16, part log) | PASS | Part-log section "Isolation records for review 16 (report 107)" matches `iso-before-16.txt` and `iso-after-16.txt` verbatim. It was added in `c33bc23`, the first commit after report 107 | n/a |
| AC-W-18 (isolation-before for review 17) | PASS | Thread position 487, the task text, `iso-before-17.txt` and the state at audit start agree | n/a |
| AC-W-18 (delegation and task content for review 17, D-6) | PASS | Thread position 488; part-log row 17 | n/a |
| AC-W-18 (no change in the repository during review 17) | FAIL | W108-5 | n/a |
| AC-W-18 (part records for parts 4 and 5) | Recorded; not audited at this gate | Part-log sections for parts 4 and 5 | Gate 3/4 |
| AC-W-1 to AC-W-17, AC-W-19 to AC-W-25 | PASS (text unchanged, not weakened) | Not under audit | Not under audit |

### Weakening check (gate 6)

- Running `git diff c33bc23..32adc01 -- docs/PLANS.md docs/SPEC.md docs/TRACEABILITY.md` changes only:
  - the revision note;
  - three AC-W-18 clauses, each a clarification that matches report 107's notes;
  - the new AC-W-26 paragraph;
  - one SPEC sentence;
  - the R-BOARD-20 row, which gains AC-W-26 and the planned test.
- No approved criterion is weakened:
  - Truncation applies only to names that do not fit, so AC-W-7 and AC-W-8's default names are unaffected.
  - AC-W-21's minimum and AC-W-25's clearance are restated, not relaxed.
  - No status changed, and nothing is VERIFIED.
- `docs/DECISIONS.md` is unchanged.
- One gate-6 risk is created by the SPEC wording, not by the plan, and is covered by W108-1: if "the export's text where shown" means full names, then AC-W-26's export clause conflicts with SPEC.

## Unmapped requirements

- R-BOARD-20, long-name sentence: mapped to AC-W-26, but only partially (W108-1 to W108-4). The uncovered parts are:
  - presentation mode;
  - 820×1180;
  - benches larger than 5;
  - the outline-relative containment;
  - the export text behaviour.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse` HEAD, feat/coach-whiteboard, main, feat/embedded-wiki; `git status --porcelain` at audit start | PASS | Same as the task's before-record and `iso-before-17.txt`; status empty |
| `git branch -r` | PASS | No `origin/feat/coach-whiteboard` |
| `git log c33bc23..32adc01` | Read | `2eb819f`, `e0edadc`, `52e3671` and `32adc01`, each with the `Co-Authored-By: Claude Opus 5.5` trailer |
| `git diff c33bc23..32adc01 -- docs/` | Read | Changes as listed above |
| `git show --stat 52e3671 32adc01` | PASS | Docs only |
| `cat /Volumes/CoachRAM/iso-*-16.txt iso-before-17.txt` | PASS | Match the part log and the task verbatim |
| `t3_thread_read` implementation thread, positions 476–498 | PASS with W108-5 | Supervisor message verbatim; record taken after the tree was cleaned; one `delegate_task` with D-6 settings; no polling |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-17.txt -print` | FAIL | `node_modules/.vite/deps/*` rewritten at 15:34:25 (W108-5). `src/whiteboard/Court.tsx` and `labels.ts` are within the record's second and identical to HEAD |
| Read of `BENCH_BOXES`, the bench-box rect and `BenchName` (feasibility of AC-W-26 only) | Read | 6-unit outline; slot widths; current `textLength` squeeze |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

I created only this report file. I made no commits, staged nothing, changed no branch or ref and edited no other file. I ran read-only shell and git commands (`cat`, `sed`, `grep`, `git log`, `diff`, `show`, `status`, `rev-parse`, `branch -r`, `find`, `stat`, `ls`, `lsof`), and read `/Volumes/CoachRAM` and my memory file. I read threads with `t3_thread_read`, `t3_thread_search` and `t3_thread_list`.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Plan revision 17 closes W107-1 to W107-3. AC-W-26 does not yet turn the supervisor's long-name feedback and the new SPEC sentence into a complete, objective criterion (W108-1 to W108-4), and the review-17 isolation rule was broken by writes to the repository's `node_modules/.vite` (W108-5). Under AGENTS.md, the builder must:

1. Run the isolation-after record.
2. Record W108-1 to W108-7 in STATUS.
3. Amend SPEC, PLANS and the R-BOARD-20 row.
4. Fix the cache isolation.
5. Delegate the same scope again.

The AC-W-26 implementation must not start until a PASS.
