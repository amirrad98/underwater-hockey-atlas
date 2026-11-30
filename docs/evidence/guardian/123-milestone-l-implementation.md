# Plan Guardian Audit

This is report 123. It was run by **Claude Opus 5.5 (claude-opus-5-5)**, acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`. It was a fresh review agent, delegated by the implementation agent in T3 thread `ed2aecb9-833f-49fc-9be3-11bb743234af` as the review sub-agent for part-log row 35.

Audited commit: `70b5d92c0121e56f9f44f7bf5efe800b060b5353` on `feat/coach-whiteboard`. That is implementation commit `3b36a18` plus the validation record in `70b5d92`.

| Gate | Scope | Verdict |
|---|---|---|
| Milestone L, gate 3 (after implementation) | AC-L-1 to AC-L-9, R-FORM-1 to R-FORM-6, including the manual AC-L-9 source re-fetch | **FAIL** |
| Milestone L, gate 4 (before checking complete) | Same | **FAIL** |
| Milestone L, gate 5 (before a completion commit) | Same | **FAIL** |
| Milestone L, gate 6 (effect on previously approved requirements) | Regressions from the L code against approved W criteria; AC-L-8 exceptions | **FAIL** (L123-3; W123-2) |
| Milestone W, gate 3 (D-10 and D-12 code) | AC-W-14 ring location; AC-W-25 masks and tests (1)–(4); AC-W-27; single focus ring; AC-L-8 named exceptions; no loosened assertion against b3ec632 | **FAIL** |
| Milestone W, gate 4 | Same | **FAIL** |
| Milestone W, gate 5 | Same | **FAIL** |
| Milestone W, gate 6 | AC-W-25 test (2) literal corrected during the build from F (980, 300) to F (500, 8) | **FAIL** (W123-1) |
| Validation evidence (STATUS "Milestone L implementation") | Six default commands | **Confirmed**: I re-ran all six from a clean clone, and every one passed |

No R-FORM row may become VERIFIED. Milestone W as a whole remains incomplete (part 6 is not built), and this report does not judge its completion.

## Audit scope

- Audit type: milestone completion audit (mode 3) for Milestone L, gates 3–6. Code-change audit (mode 3) for the D-10 and D-12 parts of Milestone W, gates 3–6. Gate 6 also covers the plan literal changed in `3b36a18`.
- Milestone: L (formation library); W (coach whiteboard, D-10 caption masks and D-12 top ring layer only).
- Specification revision: `docs/SPEC.md` at `70b5d92`, unchanged since plan revision 33 (`git diff 11537e0 70b5d92 -- docs/SPEC.md` is empty).
- Plan revision: 33 (approved in report 122), plus the AC-W-25 test (2) literal edit in `3b36a18` (`docs/PLANS.md:449`, one line).
- Git revision: `70b5d92`.
- Isolation: I rebuilt the before-record line from the live repository and compared it with `diff` against `/Volumes/CoachRAM/iso-before-35.txt`. They were identical: HEAD and `feat/coach-whiteboard` `70b5d92…`, `main` and `origin/main` `f3690d4…`, `feat/embedded-wiki` `2fba9f3…`, porcelain empty. The record's mtime is 15:25:41, and `70b5d92` was committed at 15:25:40. During the audit, `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-35.txt -print` listed only ignored Vite cache entries under `node_modules/.vite` and `node_modules/.vite-temp` (mtimes 15:28:26 and 15:33:01). No command in this audit ran Vite or Playwright in the working copy: every build, server and test ran in `…/scratchpad/g123`, a fresh `git clone` with its own `npm ci`. No tracked file and no unignored untracked file changed apart from this report.
- Files read: AGENTS.md; plan_guardian.toml; SPEC §Formation library amendment; PLANS Milestone L, AC-W-14, AC-W-25 and AC-W-27; DECISIONS D-9 to D-12; STATUS "Milestone L implementation"; TRACEABILITY rows R-BOARD-14/17/20 and R-FORM-1 to 6; report 122; research/uwh_formations_2026-11-30.json; the full `3b36a18` diff (Court.tsx, Whiteboard.tsx, formations.ts, state.ts, storage.ts, whiteboard.css, PLANS.md); `git diff b3ec632 70b5d92 -- tests/`; tests/whiteboard-formations.test.ts; export.ts; the baseline title lists in docs/evidence/whiteboard.

## Verdict

FAIL for every gate in scope (Milestone L gates 3–6; Milestone W gates 3–6 for D-10 and D-12). The validation evidence in STATUS is accurate.

Most of the formation library works and is well tested. The research is accurate. Every quote is verbatim, and every use sentence is supported (AC-L-9 PASS). Five things block approval:

- The AC-W-25 test (2) literal adopted during the build does not produce what the plan says it does. At F (500, 8), F's caption lies wholly above the pool, on the canvas. The test's "outline" pixels are glyphs of the board title.
- The D-10 masks erase parts of the board title when a caption sits above the pool.
- The replacement assertion for the D-10 named exception is not the "exact mask structure".
- Several mask cases the plan names have no test: outer masks in the export, the opposition label, and the structural checks in the O1 and puck selection states.
- Two Milestone L assertions are missing, and the R-FORM traceability rows still carry "Planned:" evidence.

## Coverage summary

- Mandatory requirements in scope: R-FORM-1 to R-FORM-6 (Milestone L), plus the D-10 and D-12 portions of R-BOARD-14 (AC-W-14), R-BOARD-17 (through AC-L-8) and R-BOARD-20 (AC-W-25, AC-W-27).
- Fully traced: 0. Every R-FORM row still names "Planned:" implementation and test evidence (L123-1). The W rows are IN PROGRESS and out of scope for promotion.
- Partially traced: R-FORM-1 to R-FORM-6 (criteria, milestone and commands are mapped; implementation and test evidence are not recorded).
- Missing: 0 rows.
- Verified complete: 0.
- Failed: R-FORM-2 (AC-L-3, L123-2), R-FORM-4 (AC-L-5, L123-2), R-FORM-6 (AC-L-8, L123-3). R-FORM-1, R-FORM-3 and R-FORM-5 pass their criteria but stay IMPLEMENTED, because the gate fails and their rows lack evidence (L123-1).
- Blocked: 0.

## Blocking findings

### L123-1: The R-FORM traceability rows still record planned, not actual, evidence
- Severity: Blocking (Docs/traceability).
- Requirement: AGENTS.md traceability rules; R-FORM-1 to R-FORM-6.
- Expected: Before a row can become VERIFIED, its implementation-evidence and test-evidence columns name real files and symbols, and real test titles.
- Observed: `docs/TRACEABILITY.md:165-170`. All six rows were set to IMPLEMENTED in `70b5d92`, but both evidence columns still begin "Planned:" and name no test titles. For example, R-FORM-4 says "Planned: storage.ts formations key …" instead of `storage.ts readFormations/writeFormations`, `formations.ts parseFormationList/formationNameProblem`, `Whiteboard.tsx FormationsDialog`, and the titles of the "own formations: …", "a damaged saved-formation list …" and "blocked storage on load …" tests.
- Evidence: `git show 70b5d92 -- docs/TRACEABILITY.md`. Only the status column changed.
- Required correction: Replace "Planned:" with actual file/symbol and test-title evidence in all six rows.
- Required verification: Guardian re-check of the rows against the code and tests.

### L123-2: Two Milestone L criteria have a missing assertion
- Severity: Blocking (Function; a test does not assert the stated criterion).
- Requirement: AC-L-3(b) (R-FORM-2); AC-L-5 (R-FORM-4).
- Expected:
  - AC-L-3(b) is a browser test asserting "zero arrows and strokes" after Use 3-3.
  - R-FORM-2 says "Arrows and pen strokes are cleared".
  - AC-L-5 says "Save is disabled while the name is empty or spaces".
- Observed:
  - `tests/whiteboard.spec.ts` "Use keeps the people: …" asserts arrows `toHaveCount(0)` but never checks strokes.
  - No test, browser or unit, applies a formation to a board that has a pen stroke. The unit check `next.strokes.length === 0` in "applying keeps the people in the water, …" starts from `strikeBoard()`, which has no strokes, so stroke clearing is never exercised.
  - "own formation names: …" asserts Save disabled for `'   '` only. The empty-name case is not asserted, although the field starts empty.
- Evidence: the test sources at the lines cited. The implementation (`formations.ts applyFormation` sets `strokes: []`; `disabled={!name.trim() || …}`) looks correct. The tests do not prove it.
- Required correction:
  - Draw a pen stroke before Use 3-3 in the AC-L-3(b) journey, and assert zero `.wb-court` strokes afterwards (and in the stored board).
  - Assert Save disabled with an empty field before typing.
- Required verification: Both assertions present, with the suite passing in all four projects.

### L123-3: AC-L-8 is not met because the D-10 named exception's replacement is not the exact mask structure
- Severity: Blocking (Regressions; AC-L-8, R-FORM-6, R-BOARD-17).
- Requirement: AC-L-8, D-10 exception: "the D-8 test's expectation that a caption contains no rect is replaced by the exact mask structure above (which mask rects, in which order, with which attributes, and no other element in a caption)".
- Expected: The replacement assertion pins the exact structure AC-W-25 defines.
- Observed: The replacement in "a selected piece shows one solid highlight …" (`tests/whiteboard.spec.ts:1031-1064`) is looser than the definition. The details are in W123-3. Because the exception is the only licence to drop the old "no rect in a caption" assertion, the old assertion has in effect been loosened. AC-L-8 therefore fails, and R-FORM-6 cannot be VERIFIED.
- Evidence: See W123-3.
- Required correction: As W123-3.
- Required verification: As W123-3.

### W123-1: AC-W-25 test (2)'s corrected literal F (500, 8) does not make a caption cross the pool interior's edge; the test measures the board title, not the outline (gate 6 FAIL)
- Severity: Blocking (gate 6 on the plan edit in `3b36a18`; AC-W-25 test (2)).
- Requirement: AC-W-25 (2): "F dragged to (500, 8) at 1180×820 so that a caption line's mask box crosses the pool interior's edge … — the test asserts the crossing — then with masks removed the text box holds line pixels of the outline, and with them present … or lies on the 1-pixel column or row where the white and blue masks meet".
- Expected: At the literal point, one of F's caption lines has a mask box partly inside the pool interior (y ≥ 4) and partly outside it. That line then has an outer white mask and an inner blue mask clipped to the interior. The pixels with masks removed are outline pixels.
- Observed: I measured in the clean clone, ipad-landscape project, court units. Both of F's lines lie wholly above the pool rectangle:
  - "Player 1" has only `caption-mask-outer` [464.5…535.5] × [−66.6…−40.9].
  - "F" has only `caption-mask-outer` [489.5…510.6] × [−43.9…−8].
  - Neither line has a `caption-mask` rect. Neither box reaches the pool interior, or even the outline band (y −4 to 4).
  - The test's "crossing" assertion (`f.locator('[data-part="caption"] > g', { has: … caption-mask-outer })` count 1) is also satisfied by a wholly outside caption.
  - Its "outline pixels with the masks removed ≥ 5" check passes on glyphs of the board title "1-3-2: Strike", drawn at (500, −48). The screenshots in the evidence show this.
  - The seam clause never runs: there is no blue mask, and I measured 0 between-colour pixels.
  - STATUS's statement that "measurement gave (500, 8)" for a crossing is therefore incorrect.
  - For comparison, F at (500, 40) gives the "F" line an outer mask [489.5…510.6] × [−11.9…24] and an inner mask [489.5…510.6] × [4…24]: a real crossing.
- Evidence: Probe output in the audit session ("AT {x:500,y:8} … caption-mask-outer only"; "AT {x:500,y:40} … caption-mask-outer + caption-mask y1 4"). Screenshots `f-500-8-masked.png` and `f-500-8-nomask.png` in the audit scratchpad show the Player 1 mask cutting into the title text, with no outline under the caption.
- Required correction:
  - Measure and adopt a literal where a caption line's mask box really crosses y = 4 (or x = 4, x = 996 or y = 596).
  - Amend AC-W-25 (gate 6).
  - Make the test assert the crossing geometrically: an outer mask present, an inner mask present, and the inner mask equal to the outer box clipped to the pool interior.
  - Check that the "masks removed" pixels are outline-coloured pixels inside the outline band.
  - Restrict the between-colour pixels to the single seam row or column, as the criterion states. The current `between` helper accepts such pixels anywhere in the text box.
  - Correct the STATUS record.
- Required verification: Gate 6 on the amended literal, and the test passing in all four projects.

### W123-2: Caption masks erase the board title when a caption sits above the pool
- Severity: Blocking (regression introduced by the D-10 masks; AC-W-25 bounds what a mask may visibly do).
- Requirement: AC-W-25: "a mask is not drawn as a box … its only visible effect is to interrupt what passes under the text: court lines, arrows, pen strokes and … the grey outline".
- Expected: A mask never visibly interrupts anything other than those items.
- Observed: With F dragged near the top edge (500, 8), the "Player 1" caption is placed above the pool, over the board title. Its opaque white mask, painted after the title, cuts a rectangle out of "1-3-2: Strike". The visible title becomes "1-3-?-?trike". The title, scale note and ATTACK arrow are all painted before the pieces, so any caption placed over them hides them the same way. Before D-10, the caption text overlapped the title, but the title stayed legible. Now part of it disappears.
- Evidence: Screenshots `f-500-8-masked.png` and `f-500-8-nomask.png`. Paint order in `Court.tsx`: title and scale-note `<text>` come before the `data-part="court"` group and the piece groups.
- Required correction: Plan decision and code. Options include keeping captions within the canvas below the title band, painting the title band above the piece layer, or limiting masks to the pool and outline area. Add a test that drags a piece to the top edge and asserts the title's pixels are unchanged.
- Required verification: Gate 6 on the plan wording, and a browser test.

### W123-3: The D-10 structural test is looser than AC-W-25's mask construction, and mask clearance is untested for bench and opposition masks
- Severity: Blocking (AC-W-25; also the reason for L123-3).
- Requirement: AC-W-25 construction:
  - If a line's mask box lies wholly inside the pool interior, it has exactly one `caption-mask` (#F4FAFD).
  - Otherwise it has exactly one `caption-mask-outer` (the whole box, #FFFFFF), followed by one `caption-mask` for the intersection with the interior, omitted when the intersection is empty.
  - A bench name has exactly one white `caption-mask`.
  - The mask box is text width + 4 by line size × 1.2 + 3.
  - Mask rects use crispEdges.
  - Masks never overlap any swimmer's glyph parts or badge, or the puck.
- Expected: A test pins this exact structure, as the AC-L-8 exception requires.
- Observed: In `tests/whiteboard.spec.ts:1033-1064`:
  - (a) Any of {inner only}, {outer only} or {outer + inner} is accepted for a court line, without checking which one the geometry requires. A white outer-only mask on a caption inside the pool, which would be a visible white box on the pale-blue pool and is exactly what D-8 forbids, would pass.
  - (b) The inner mask is never checked to equal the outer box clipped to the interior.
  - (c) The "mask larger than allowed" size check is skipped for bench names (they `continue` before it).
  - (d) `shape-rendering="crispEdges"` is not asserted.
  - (e) The check runs only on the default board, which has no outer mask.
  - Separately, the clearance check in "every library formation keeps captions clear …" covers team masks only. Bench-name masks and opposition-label masks are never checked against glyphs, badges or the puck. My probe found both clear by 3.0 units at 1180×820, so the implementation is fine, but no test proves it.
- Evidence: The test source at the lines cited, and the probe output ("BENCH {out:[], min:3.0}").
- Required correction:
  - Compute the expected structure per line from the pool interior (4, 4)–(996, 596) and assert it exactly, including the inner mask equalling the clip.
  - Apply the size rule to bench names.
  - Assert crispEdges.
  - Run the structural check on a board that has an outer mask (the corrected test-(2) board).
  - Extend the clearance check to bench and opposition masks.
- Required verification: The tests pass in all four projects. A guardian check that a deliberately wrong structure, such as an outer-only mask inside the pool, would fail.

### W123-4: Bench-name masks are 1 unit taller than AC-W-25 allows
- Severity: Blocking (a literal criterion is not met).
- Requirement: AC-W-25: "Mask box: the line's measured text width + 4 units wide and line size × 1.2 + 3 units high". This applies to every player name, bench name, position label and opposition number.
- Expected: Height = size × 1.2 + 3.
- Observed: `Court.tsx BenchName` uses `height = size * 1.2 + 2 * MASK_PAD`, which is size × 1.2 + 4. Measured: bench names at size 18.9 have mask height 26.7 (excess over size × 1.2 is 4.02). Court captions measure +3.02 and opposition labels +2.96, which is correct. No test catches this (W123-3(c)).
- Evidence: Probe output ("kind: bench … h: 26.7, dh: 4.02").
- Required correction: Make the bench mask follow the +3 rule, or amend AC-W-25 with a reason (gate 6).
- Required verification: A size assertion for bench masks.

### W123-5: The export check compares inner masks only; outer masks are never compared
- Severity: Blocking (a test does not assert the stated criterion).
- Requirement: AC-W-25, last sentence: the AC-W-13 test checks that the exported markup has "the same caption masks and outer masks (`caption-mask` and `caption-mask-outer` rects: x, y, width, height, fill)".
- Expected: Both rect kinds are compared, on a board where outer masks exist.
- Observed: `tests/whiteboard.spec.ts:1011-1019` selects `[data-part="caption-mask"]` only. That attribute selector does not match `caption-mask-outer`. The test also runs on the default board, which has no outer masks, so adding the selector alone would still compare two empty lists.
- Evidence: The test source.
- Required correction: Include `caption-mask-outer` in both the on-screen and exported lists, and run the comparison on a board with at least one outer mask.
- Required verification: Test passes in all four projects. The exported list contains at least one outer mask.

### W123-6: The opposition case of AC-W-25 (O1 at (560, 240)) has no test, so no opposition label mask is ever checked
- Severity: Blocking for AC-W-25. The clearance part predates D-10 (plan revision 13). The "mask" check in this case is D-10 scope.
- Requirement: AC-W-25: "on the default board, Add opposition once and drag O1 to (560, 240); the same more-than-2-unit clearance then holds … the no-backing, mask, paint-order, pointer-events and `elementFromPoint` checks are also run in this case."
- Expected: A browser test performs this case.
- Observed: No test drags O1 to (560, 240) (`grep -n "560" tests/whiteboard.spec.ts`). No test checks the structure of any opposition label mask: the default board has no opposition, and the O1 cases in the ring tests check only selection overlays. My probe found that the implementation draws exactly one `caption-mask` for O1 at (560, 240), +2.96 high, inside the interior and clear of every glyph by at least 3 units.
- Evidence: grep result and probe output ("O1 … parts: [caption-mask], inside: true").
- Required correction: Add the O1 case with every check AC-W-25 lists for it.
- Required verification: Test passes in all four projects.

### W123-7: Test (4)'s structural checks do not run in the O1 and puck selection states
- Severity: Blocking (a test does not assert the stated criterion).
- Requirement: AC-W-25 (4): "These structural checks run with nothing selected, again while case (b)'s arrow is selected, and in each AC-W-27 selection case (ML, O1, the puck, the bench member)."
- Expected: `structure()` and `selectedState()` run in all four selection states.
- Observed: In "rings are drawn above every label background" (`tests/whiteboard.spec.ts:1229-1250`), `structure()` runs after ML and after the bench member. After O1 and after the puck, only `selectedState()` runs. While O1 or the puck is selected, nothing checks the ring-group count, one `.wb-focus` per group, pointer-events, or that no `.wb-focus` exists outside the layer.
- Evidence: The test source.
- Required correction: Call `structure()` after the O1 and puck selections.
- Required verification: Test passes in all four projects.

## Non-blocking findings

1. **L123-N1, notRetrieved notes are stale.**
   - On 2026-11-30, fetched with a browser user agent, both "notRetrieved" pages load. The Atlantis 1-3-2 page now has a static body ("The 1-3-2 uses one forward …"). The Collegian article returns HTTP 200 and contains the Hickey "2-3-1 … most popular formation in the world competition" passage.
   - Neither is cited, so AC-L-9 holds.
   - The `reason` texts in the research file no longer describe what a fetch returns. If either source is later cited, that is a research and plan change.
2. **L123-N2, reader walk.**
   - The use sentences say "SFUWH", but the source line says "San Francisco UWH", and the dialog never connects the two.
   - The diagram dots use the depth colours (purple for midwater) with no key inside the dialog.
3. **L123-N3, legend key with ten codes.**
   - Row pitch becomes 34 × 6/10 = 20.4 at font size 22 (landscape) and 18 at font size 20 (portrait), so the lines nearly touch.
   - The export legend uses a fixed 34-unit pitch for every line, and ten lines are untested there.
   - No criterion is broken. This is worth a check.
4. **L123-N4, case-sensitive replacement.** Replacing an own formation is case-sensitive: "Our press" and "our press" become two entries. The SPEC is silent on this. Library-name refusal is case-insensitive, as specified.
5. **L123-N5, rendered library only partly compared.** AC-L-1's "unit test compares the rendered library with the research file" is met by a module-level comparison. The browser test checks only the 3-3 use sentence and the Box sources line. A browser comparison of all five entries with the research file would close the gap between data and render.
6. **L123-N6, unplanned scale-note change.** The scale note now reads "Not to scale · default board drawn after the owner-supplied example" only when the title equals `STRIKE_TITLE`, and plain "Not to scale" otherwise. This is consistent with AC-W-16 but not stated in the plan.
7. **W123-N1, D-12 test claim.** D-12 (amended after report 122) says "The completion tests cover the Move-tool cases, including that a tap on a piece keeps keyboard focus off empty water". No test yet covers taps outside the pool (canvas, bench area, legend) or on a piece that keep keyboard focus. Add these before Milestone W gate 7, or correct the sentence.
8. **W123-N2, Strike covered through the default board.** Test (4)'s loop covers the default board and four library formations. 1-3-2: Strike is covered through the default board, whose layout, roster and arrows are identical (AC-L-3(a) proves this). This is acceptable, but the literal says "each library formation".
9. **W123-N3, cache files changed during the audit.** Ignored Vite cache files in the working copy's `node_modules` changed during the audit window, at 15:28:26 and 15:33:01. They were not written by this audit. The tracked tree is unchanged.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-L-1 | PASS (note L123-N5) | `formations.ts LIBRARY` (names, use and sources from research/uwh_formations_2026-11-30.json; `LAYOUTS` anchors); `Whiteboard.tsx FormationsDialog`, `FormationDiagram` (dots at court-unit anchors, "Read front to back", "Sources: …", `Use <name>` aria-label) | whiteboard.spec.ts "the Formations dialog lists the five researched formations, each diagram on its own anchors"; whiteboard-formations.test.ts "the library has the five researched formations, in order, matching the research file"; npm test, test:ui |
| AC-L-2 | PASS | `formations.ts LAYOUTS`, `lineOf` | "each library formation matches the literal oracle and its lines match its name front to back" (literal oracle, facing 0, line rule, mean-x order) |
| AC-L-3 | **FAIL** (L123-2) | `applyFormation` | (a), (c) and (d) pass: "Use keeps the people: …", "applying fills empty spots …", "a short squad …". (b) lacks the strokes assertion. Stroke clearing is never exercised. |
| AC-L-4 | PASS | `state.ts POSITION_CODES`, `KEY_ORDER`, `DEFAULT_KEY`; `Court.tsx keyCodes` | "position codes: ten options, …"; "boards with all ten codes survive save and reload; an unknown code is rejected"; existing AC-W-13 export test |
| AC-L-5 | **FAIL** (L123-2) | `storage.ts readFormations`/`writeFormations` (try blocks); `formationNameProblem`; `parseFormationList`; FormationsDialog save, delete and messages | "own formations: …", "own formation names: …", "a damaged saved-formation list …", "blocked storage on load …", unit "own formation names: 1 to 60 characters, never a library name", try-block scan. The empty-name disabled state is not asserted. |
| AC-L-6 | PASS | FormationsDialog guidance literal and Blank court | "make one from blank: bring players in, set positions, save, and use it again later" (points, codes, members, bench Player 4–10, title) |
| AC-L-7 | PASS | Toolbar Formations control (in More on phones); `onClose` focus return; whiteboard.css | "touch or mouse: open Formations and Use 2-2-2" (four projects); "keyboard: reach Use 3-3 …"; "the Formations control is reachable, and the open dialog has no axe violations" (four projects); the 1024×768 and 768×1024/390×664 tests; "every library formation keeps captions clear …" |
| AC-L-8 | **FAIL** (L123-3 / W123-3) | — | The six commands pass. No title was removed, skipped or renamed (comparison with the 2fba9f3 lists and with b3ec632 titles: none missing). The D-12 exception is applied correctly. The D-10 exception's replacement is not exact. |
| AC-L-9 | PASS (note L123-N1) | research/uwh_formations_2026-11-30.json | Manual re-fetch, 2026-11-30 (table below) |
| AC-W-14 (ring location, D-12) | PASS | `Court.tsx` `data-part="piece-marks"` layer after the pieces and before the legend; `ringGroup`; `focusProps` tracks `:focus-visible`; css `[data-ring-for][data-focused="true"] .wb-focus` | keyboard-only journey (rings located by `data-ring-for`); "rings are drawn above every label background" |
| AC-W-25 masks | **FAIL** (W123-2, -3, -4, -5, -6) | `Court.tsx maskRects`, `BenchName`, `POOL_INTERIOR`, `MASK_PAD` | see findings |
| AC-W-25 test (1) | PASS | — | "Player 5 clear of BL's glyph and the court lines at 1180×820" |
| AC-W-25 test (2) | **FAIL** (W123-1) | — | "caption masks hide the pool outline" measures the title, not the outline |
| AC-W-25 test (3) | PASS | — | "caption masks hide arrows and pen strokes" (crossing asserted by geometry; masked clean; unmasked ≥ 5 pixels) |
| AC-W-25 test (4) | **FAIL** (W123-7) | — | Structure, pointer-events and differential cases (a), (b) and (c) pass, each with ≥ 3 kept points. The structure check is missing in the O1 and puck states. |
| Single focus ring | PASS | `focusKey` state; `onPointerDown` blurs on an empty-water tap with the Move tool (`inPool`) | "only the item with keyboard focus shows a ring, and a tap on empty water drops it" |
| AC-W-27 | PASS | `ring()` capsule; puck circle r 18; bench rect rx 10; `data-focused` false while selected | "a selected piece shows one solid highlight …" (rotate(0)/rotate(45), glyph and badge in the capsule frame, no caption overlap, focus hidden); "the selection mark: 3:1 stroke contrast, …"; all four projects |
| No loosened assertion vs b3ec632 (other than the named exceptions) | PASS | — | 16 removed lines. They are the D-12 relocations (assertions unchanged), the export caption list (extended), and the D-10 caption check (see L123-3). whiteboard-state.test.ts, including "the whiteboard source invents no person names", is unchanged. |

### AC-L-9 source re-fetch (2026-11-30, curl with a browser user agent; HTML stripped, entities decoded, whitespace collapsed)

| Source | HTTP | Quote | Result |
|---|---|---|---|
| sfuwh.org/about-uwh/formations/ | 200 | "The 3-3 — three forwards … positioning sections assume." | Verbatim (curly apostrophe and em dashes match) |
| | | "(In Canada the same six are Wings, Center, Pivots, and Swing — same shape, different names.)" | Verbatim |
| | | "Advanced US teams often play a 1-3-2." | Verbatim |
| | | "SFUWH also trains the 2-3-1: two forwards, … behind them all." | Verbatim once tags are removed (markup between "2-3-1" and ":", as the file notes) |
| | | "The mid line is the spine — … a touch wider" | Verbatim fragment. The sentence continues ", the whole line angled about 30° back from lateral." Not used as evidence. |
| rumblefishclub.com/2-3-1.html | 200 | "for nz teams it's effective because pretty much everyone in nz plays it [or a similar form of it in a 2-1-2-1 style] at club level, so we are familiar with it." | Verbatim, a complete sentence. The context "why is 2-3-1 effective?" confirms "it" means 2-3-1. |
| | | "you kind of need a row of 3 somewhere in your formation" | Verbatim fragment, not used as evidence |
| | | "allows 4 players to be close [within reaching distance] … support roles nearby" | Verbatim fragment, not used as evidence |
| en.wikipedia.org/wiki/Underwater_hockey | 200 | "The typical playing formation is 3-3 consisting of three forwards and three backs." | Verbatim |
| | | "Other common formations include 2-3-1, 1-3-2, and 2-2-2." | Verbatim |
| | | "Formations are generally very fluid … tweaks in formations." | Verbatim |
| | | "One example of this is New Zealand with their \"box formation\" (2-1-2-1)." | Verbatim |
| | | "Unlike most other sports, formations are read from front to back instead of back to front:" | Verbatim |
| wiki.atlantissports.org/…/1-3-2 (notRetrieved) | 200 | — | Now has a body (L123-N1). Not cited. |
| collegian.com/… (notRetrieved) | 200 | — | Now loads (L123-N1). Not cited. |

How each use sentence is supported:
- 1-3-2: Strike: SFUWH "Advanced US teams often play a 1-3-2." and Wikipedia "Other common formations include … 1-3-2 …".
- 3-3: SFUWH "standard beginner formation" and Wikipedia "typical playing formation".
- 2-3-1: SFUWH "SFUWH also trains the 2-3-1" and the full RumbleFish sentence ("nz" rendered as New Zealand).
- 2-2-2: Wikipedia.
- 2-1-2-1: Box: the two Wikipedia sentences (national-team tweaks; New Zealand "box formation" (2-1-2-1)) and the RumbleFish sentence.

Every claim rests on a complete quoted sentence. No fragment, notRetrieved source or atlas file is cited. 3-2-1 is absent from the library and present only under `excluded`. The name "Strike" is the atlas's own label for the owner-supplied layout (D-9), and no sentence attributes it to other teams.

## Unmapped requirements

None are unmapped. R-FORM-1 to R-FORM-6 lack recorded implementation and test evidence (L123-1).

## Validation evidence

All runs used a fresh `git clone` of the repository at `70b5d92` in the session scratchpad, `npm ci`, `CI=1` (no reused server; port 4173 confirmed free beforehand) and `--trace=off`.

| Command or check | Result | Evidence |
|---|---|---|
| npm ci | PASS | exit 0 |
| npm run typecheck | PASS | exit 0 |
| npm run lint | PASS | exit 0 |
| npm test | PASS | tests 97, pass 97, fail 0, skipped 0 (matches STATUS) |
| npm run build | PASS | "241 entry chunks precached; 1 initial JS file(s), 281750 gzip bytes (limit 379203)" (matches STATUS) |
| CI=1 npx playwright test --trace=off (every spec, every project) | PASS | 357 passed, 1 skipped (the existing `test.skip(!isMobile)` at tests/playbook.spec.ts:101), 0 failed, exit 0 (matches STATUS) |
| CI=1 npm run test:offline | PASS | 10 passed, exit 0 |
| Title preservation | PASS | `--list` titles, normalised for line numbers: no title in docs/evidence/whiteboard/baseline-ui-list.txt or baseline-offline-list.txt is missing; no whiteboard.spec.ts title at b3ec632 is missing; only tests/whiteboard.spec.ts and the new tests/whiteboard-formations.test.ts changed under tests/ |
| Skip/only scan of the test diff | PASS | none added |
| AC-L-9 manual re-fetch | PASS | table above |
| Geometry probe, F at (500, 8) and (500, 40) | FAIL for test (2) | W123-1 |
| Screenshot probe, title under F's caption | FAIL | W123-2 |
| Mask size probe | FAIL for bench names | W123-4 (court +3.02, opposition +2.96, bench +4.02) |
| Bench and O1 mask clearance probe | Implementation clear (≥ 3.0 units); no test exists | W123-3, W123-6 |
| STATUS "Milestone L implementation" record | Accurate for the six commands | The RAM-disk test:ui failures were not re-run; my clean-clone run supersedes them, as STATUS says. The STATUS statement that F (500, 8) gives a crossing is wrong (W123-1). |

Rubric (plan, may only be made stricter). The score does not override the failed gates.

| Dimension | Score |
|---|---|
| Function | 35/40 (L123-2; W123-2 title erasure affects any board with a piece at the top edge) |
| Research accuracy | 14/15 (L123-N1 stale notes; L123-N2 unexplained "SFUWH") |
| iPad fit and touch | 14/15 (L123-N3 ten-code key pitch) |
| Regressions | 9/15 (L123-3; W123-1, -3 to -7) |
| Docs/traceability | 9/15 (L123-1; incorrect STATUS claim for test (2)) |
| **Total** | **81/100** |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Next step for the implementation agent:
1. Record L123-1 to L123-3 and W123-1 to W123-7 in `docs/STATUS.md`.
2. Correct the test-(2) literal and amend AC-W-25 for gate 6.
3. Decide the title-band behaviour (W123-2) in the plan.
4. Fix the code and tests.
5. Update the R-FORM rows with real evidence.
6. Re-run all six commands.
7. Request gates 3–6 again for the same scope.

R-FORM-1 to R-FORM-6 stay IMPLEMENTED. None may become VERIFIED.
