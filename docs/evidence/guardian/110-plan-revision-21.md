# Plan Guardian Audit

This is report 110. It was run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 22 (report 110): plan revision 21" (part-log row 22).

Audited commit: `b3ec6325812ac6a53ff286d748d41a32716b2f34` on `feat/coach-whiteboard`.

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 21 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; closure of L109-1 to L109-12 | **FAIL** |
| Gate 2 | Milestone L readiness | **FAIL** |
| Gate 6 | Milestone W plan revisions 18, 19 and 21: closure of W109-1 to W109-6; amended R-BOARD-18 and AC-W-18; D-7; DEPLOYMENT.md; AC-W-25 (court-line mask, D-10); AC-W-27; part-log rows 20–22 and their isolation records | **FAIL** |

## Audit scope

- Audit type:
  - gate 1, plan completeness for revision 21 of Milestone L;
  - gate 2, Milestone L readiness;
  - gate 6, changes to previously approved Milestone W criteria.

  This is a plan audit. Implementation evidence was read only to judge feasibility and the facts of the process.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision:
  - `docs/SPEC.md` at `b3ec632`: §"Formation library amendment, 2026-11-30" (R-FORM-1 to R-FORM-6);
  - R-BOARD-18 and R-BOARD-20 as amended in revision 21.
- Plan revision: 21 (`b3ec632`). The comparison base is `dff392c`, the commit audited by report 109. Revisions 18 and 19 were audited by report 109 and are re-checked here only where revision 21 changes them.
- Git revision: `b3ec632`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `b3ec6325812ac6a53ff286d748d41a32716b2f34`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  These values match, character for character, the before-record in the task and in `/Volumes/CoachRAM/iso-before-22.txt`. That file's mtime is 13:54:13, six seconds after commit `b3ec632` (13:54:07), which contains part-log row 22. The record also matches the builder's command at implementation-thread position 232.

## Verdict

FAIL

## Coverage summary

- Mandatory requirements in scope:
  - R-FORM-1 to R-FORM-6;
  - R-BOARD-18 (AC-W-18);
  - R-BOARD-19 (AC-W-19, where revision 21's process changes rely on it);
  - R-BOARD-20 (AC-W-25, AC-W-27).
- Fully traced:
  - R-FORM-3: ten codes, round trip, XX rejection, key order and reload.
  - R-FORM-5: literal guidance, the journey, bench and title.
- Partially traced:
  - R-FORM-1 (L110-1);
  - R-FORM-2 (L110-2);
  - R-FORM-4 (L110-3);
  - R-FORM-6 (L110-4, L110-5);
  - R-BOARD-20 (W110-1);
  - R-BOARD-18 (W110-2, W110-3);
  - R-BOARD-19 (W110-3).
- Missing: 0 rows. Each R-FORM row has an ID, source, milestone, criteria, planned evidence, commands and the status NOT STARTED.
- Verified complete: 0. No status was promoted, which is correct for a plan gate.
- Failed: research-file content against R-FORM-1 and AC-L-9 (L110-1); the AC-L-3(b) literal (L110-2).
- Blocked: 0.

### Independent checks

- **Owner decisions (D-10).** I read implementation thread [Deploy Changes Live](t3-thread://v2/d7edd305-7b15-4bb5-bd49-b92523155133/ed2aecb9-833f-49fc-9be3-11bb743234af) with `t3_thread_read`.
  - Position 200 is the AskUserQuestion call. Both questions and both answers match DECISIONS D-10 verbatim: "Remove it (Recommended)" and "make the the background color pool blue color".
  - The owner chose neither offered option for court lines and wrote their own answer. Reading it as an opaque mask in the pool's own colour is reasonable in context. D-10 records the other possible reading.
  - At position 216 the builder told the owner how the answer was read.
- **Publications (D-7, W109-2).** `git reflog origin/main` shows eef825e → 2fba9f3 (12:39:37), → a667406 (12:48:45) and → f3690d4 (13:32:05). `git reflog origin/feat/coach-whiteboard` shows f84bd64 (12:40:07), a667406 and f3690d4. Each of these is listed in D-7 with the owner's words, which report 109 confirmed at thread positions 0, 13, 35 and 95. `feat/embedded-wiki` is at 2fba9f3.
- **Library oracle.** I checked it by script. Every formation has six distinct codes, inside the 1000 × 600 pool. The family counts equal the names (1-3-2, 3-3, 2-3-1, 2-2-2, 2-1-2-1), and family mean x strictly decreases from front to back. The Strike row equals the AC-W-4 anchors and depths.
- **AC-W-27 contrast.** #1A8FD6 against #F4FAFD has a contrast ratio of 3.355:1, which meets the stated 3:1. The shipped `Court.tsx` has `SELECT = '#1A8FD6'` and a pool fill of `#F4FAFD`.
- **Milestone L code in history.** `git log --all -- src/whiteboard/formations.ts tests/whiteboard-formations.test.ts` is empty, and `git diff --stat dff392c b3ec632 -- src tests` is empty. No Milestone L code is in the repository's history.
- **Draft code outside the repository.** I read the scratch clone `/Volumes/CoachRAM/work-l` read-only, with `git --no-optional-locks diff`, to judge feasibility and process:
  - `applyFormation` takes water players in piece-array order and puts leftovers at the front of the bench;
  - `assign` (the Player select) appends the replaced player to the end of the bench;
  - one existing unit test's assertion was widened (L110-4).

## Blocking findings

### L110-1: The research file's quotes do not fully support three "use" sentences, so AC-L-9 would fail as the file stands

- Severity: Medium. This is research accuracy. AC-L-9 makes it a mandatory check at gates 3–6.
- Requirement: R-FORM-1 ("every claim is backed by a quote in the research file, and the atlas's own files are not evidence"); AC-L-9 ("each library 'use' sentence is fully supported by quotes from the sources it lists").
- Expected: Each claim in a use sentence can be checked against a quote stored in the file.
- Observed:
  1. Two quotes lost their subject when they were shortened, so they support nothing on their own:
     - "the standard beginner formation" does not name 3-3;
     - "SFUWH also trains" does not name 2-3-1.

     Report 109 found the full sentences on the page: "The 3-3 … is the standard beginner formation" and "SFUWH also trains the 2-3-1". The file does not hold them.
  2. The 1-3-2 use sentence ends "The board's default, drawn after the owner-supplied example." No quote backs this. R-FORM-1 says every claim is quote-backed and does not exempt the atlas's description of itself.
  3. The 2-1-2-1 sentence says "RumbleFish says New Zealand club players use a 2-1-2-1 style of 2-3-1". RumbleFish says "pretty much everyone in nz plays it [or a similar form of it in a 2-1-2-1 style]". The source gives 2-1-2-1 as an alternative to 2-3-1, not as what New Zealand club players use. This is the same kind of overstatement as the "often" that report 109 flagged in L109-2.
- Evidence: `research/uwh_formations_2026-11-30.json`, `sources[0].quotes` and `formations[0]`, `[2]` and `[4]`; report 109, source checks.
- Required correction:
  - Store the quotes with their subjects, for example "The 3-3 … is the standard beginner formation" and "SFUWH also trains the 2-3-1".
  - Either move the default-board remark out of the use sentence or state in R-FORM-1 and AC-L-9 that a statement about the atlas board itself is allowed and marked as such.
  - Reword the Box sentence to keep the source's "or", for example "RumbleFish says New Zealand club players play 2-3-1 or a similar 2-1-2-1 style."
- Required verification: Gate-1 re-audit of the research file. The full source re-fetch stays at AC-L-9, gates 3–6.

### L110-2: AC-L-3(b) names an action whose result contradicts its own literal, and "team order" is undefined

- Severity: Medium. The criterion is not objective, and as written it can fail against behaviour that is already approved.
- Requirement: R-FORM-2 ("The i-th player in the water (team order) takes spot i … anyone left over goes to the bench"); AC-W-8(a) and (e).
- Observed:
  - AC-L-3(b) says "put Player 7 in for ML with the player list". It expects bench "Player 3, Player 8, Player 9, Player 10 (Player 3 went to the bench in the swap)".
  - Under AC-W-8(a), choosing Player 7 in the Player select (`assign`) sends the replaced player "to the end of the bench". That gives the bench 8, 9, 10, 3, and `applyFormation` leaves it unchanged.
  - Only Swap with a bench member (AC-W-8(e)/(f)) puts Player 3 in Player 7's bench place. The step does not name Swap, and the builder's notes at thread position 227 plan a `selectOption` test.
  - "Team order" appears only in R-FORM-2 and is defined nowhere. The literal FR = Player 7 holds only if team order means the order of the team pieces on the board. In squad order, FR would be Player 4.
  - Where leftover players go on the bench is fixed only by AC-L-6's literal (front of the bench, in team order). AC-L-3(c)'s "go to the bench first in team order" can be read two ways. R-FORM-2 says only "goes to the bench".
- Evidence: PLANS AC-L-3(b) and AC-W-8(a); `src/whiteboard/state.ts` `assign` ("the previous player goes to the end of the bench") and `swap`; scratch `formations.ts` `applyFormation`.
- Required correction:
  - Name the exact operation in AC-L-3(b): Swap with bench Player 7, as in AC-W-8(e). Or keep the Player select and change the expected bench to 8, 9, 10, 3.
  - Define "team order" in R-FORM-2 as the order of the team pieces on the board, with a piece that comes in from the bench added at the end.
  - State in R-FORM-2 that leftover players go to the front of the bench in team order.
- Required verification: Gate-1 re-audit.

### L110-3: Two R-FORM-4 name rules have no acceptance test or stated behaviour

- Severity: Medium (low to medium). A mandatory clause has no test.
- Requirement: R-FORM-4 ("A name is 1–60 characters after trimming … saving under an existing own name replaces it").
- Observed:
  - AC-L-5 tests the library-name refusal only.
  - No step saves twice under one own name and checks that there is one entry with the new layout.
  - Neither SPEC nor PLANS says what an empty, blank or 61-character name does: Save disabled, a message, or truncation. That leaves no binary check.
- Required correction:
  - Add the replace case to AC-L-5: save "Our press", move F, save "Our press" again, and check that there is one entry with the new position.
  - State the behaviour for a blank or over-long name and test one of them. Either may be shared with the existing `LIMITS.title` behaviour if that is named.
- Required verification: Gate-1 re-audit.

### L110-4: AC-L-8 allows assertions to be loosened, and the draft already widens one

- Severity: Medium. Validation is weaker than R-BOARD-17 and AC-W-17.
- Requirement: R-BOARD-17 ("no existing test is skipped, disabled or weakened"); AC-W-17 ("removes or loosens no assertion"); report 109 L109-10.
- Observed:
  - AC-L-8 checks only that no test is "removed, skipped or renamed" (titles). It does not carry over AC-W-17's diff rule against loosened assertions.
  - In the scratch clone, the existing unit test "the whiteboard source invents no person names" has its regex widened to allow `^\d(-\d)+(: [A-Z][a-z]+)?$` (thread position 179, `tests/whiteboard-state.test.ts`).
  - The widened pattern lets any capitalised word through after a formation label, for example "3-3: Smith". The change may be justified, but the plan neither forbids it nor authorises it.
- Required correction:
  - Add the AC-W-17 diff rule to AC-L-8: the diff of existing test files adds no skip, only, fixme, filter or early return and loosens no assertion.
  - List any intended exception, such as this regex, in PLANS with its exact new pattern, for guardian review at gates 3–6. Or keep the old assertion and allow formation names by another route, for example a field name other than `name`.
- Required verification: Gate-1 re-audit, then the diff review at gates 3–6.

### L110-5: AC-L-7 checks five sizes, but R-FORM-6 says "every supported size"

- Severity: Low. This is a traceability gap.
- Requirement: R-FORM-6 ("A 'Formations' control is reachable at every supported size").
- Observed: AC-W-22 treats seven sizes as supported (1180×820, 1024×768, 820×1180, 768×1024, 1440×1000, 390×664 and 390×844). AC-L-7 omits 768×1024 and 390×664.
- Required correction: Add the two sizes to AC-L-7, or define "supported sizes" in R-FORM-6 as the five listed.
- Required verification: Gate-1 re-audit.

### L110-6: Milestone L and W drafting continued outside the repository after report 109 and during this review

- Severity: Medium. This is a process finding, consistent with L109-11. Nothing reached the repository.
- Requirement: AGENTS.md gate 2 ("Before beginning each milestone"); PLANS Milestone L ("Guardian gates: 1–2 for this plan before building"); revision 21's sentence "code drafted in a scratch clone before report 109 (L109-11) is re-checked".
- Observed:
  - After delegating this review, the builder kept implementing in `/Volumes/CoachRAM/work-l` (thread positions 235–253). This covered:
    - removing 3-2-1;
    - name rules;
    - returning focus on Escape;
    - the D-10 caption masks in `Court.tsx`, which is Milestone W code that is not yet past gate 6;
    - test edits.
  - It committed "draft L (scratch)" in the clone and rebased onto `b3ec632`.
  - Revision 21 describes only code "drafted … before report 109", so the plan understates what exists.
  - The repository is untouched: the find check lists nothing, and no Milestone L path is in the history.
- Required correction:
  - Record this in STATUS.
  - Correct the revision-21 sentence so that it covers all draft code.
  - Bring nothing from the clone into `feat/coach-whiteboard` until gates 1–2, and gate 6 for the mask, PASS.
  - At gates 3–6, treat all clone code as new and review it against the criteria then in force.
- Required verification: The next gate-1/2 report confirms that no Milestone L or D-10 code is in the history before its PASS.

### W110-1: The AC-W-25 caption mask has no upper bound and no rule for what it covers, and the court-line test can pass without testing anything

- Severity: Medium to high. The criterion is not objective, and it can conflict with D-8 ("no visible box") and AC-W-23.
- Requirement: R-BOARD-20 ("names have no visible box, shadow or outline (D-8); each sits on an opaque background in the colour it is drawn on … so court lines never show through text"); D-10.
- Observed:
  - **Mask size.** The mask must contain its text "with at least 1 unit to spare on every side", but no maximum is set. A mask of any size passes.
  - **Glyphs and the puck.** Nothing requires the mask to keep clear of other pieces' glyphs, badges or the puck. Captions are painted after arrows and pen strokes, and pieces are painted in turn, so an opaque mask can hide parts of earlier pieces, arrows and pen strokes.
  - **Builder's own notes.** At thread positions 243 and 252 the builder notes that "a mask could end up hiding part of a nearby glyph" and that wide masks "could spill over neighbouring glyphs and hide parts of pieces drawn earlier".
  - **Masks off the pool.** Every court-caption mask is #F4FAFD. A caption that lies partly outside the pool rectangle, on the white canvas (#FFFFFF) between the pool and the benches or above the pool, would show as a pale box. That is a visible box under D-8. Pieces can be dragged near the walls, and the opposition case drags O1 freely. The criterion says nothing about these cases.
  - **Arrows and pen strokes.** An arrow or pen stroke that crosses a caption gets a rectangular gap, which is also a visible box shape. Nothing defines whether this is intended.
  - **The named test.**
    - The test "Player 5 clear of BL's glyph and the court lines at 1180×820" samples "9 sample points inside the text box, away from glyph strokes", but does not say which points.
    - "Glyph strokes" could mean the text's own glyphs or the swimmer's.
    - Anti-aliased text edges are neither the pool fill nor the text colour, so the colour rule needs a tolerance.
    - Nothing requires any sample point to lie on a court marking's path, such as the dashed arc of radius 238 around (0, 300). The test can therefore pass even if the mask does nothing.
- Evidence: PLANS AC-W-25 (revision 21); `Court.tsx` lines 199 and 209 (pool fill #F4FAFD, canvas #FFFFFF, bench boxes #FFFFFF); STATUS line 533 (the arc crosses "Player 5"); thread positions 243 and 252.
- Required correction:
  - Bound the mask, for example each side at most 3 units beyond the text box.
  - Require the mask box to keep the same more-than-2-unit clearance from every glyph part, badge and the puck that AC-W-25 requires of the text box, in the default and opposition cases.
  - State how a mask behaves off the pool fill, for example clipped to the pool rectangle or filled with the colour beneath it. Add a test with a piece dragged so that its caption crosses the pool edge.
  - State whether arrows and pen strokes are hidden under captions, and test the stated behaviour.
  - In the Player 5 test:
    - define the sample points by construction, including at least three points where the dashed-arc path crosses the text box (computed from the arc geometry);
    - require that, with the text hidden, those points are the pool fill within a stated per-channel tolerance;
    - require that, with the mask removed, they are not the pool fill. This proves the test is not vacuous.
- Required verification: Gate-6 re-audit.

### W110-2: Amended AC-W-18 still cannot pass as written, because of an extra agent and reflog moves with no time bound

- Severity: Medium.
- Requirement:
  - R-BOARD-18 ("Only the plan_guardian reviews are delegated");
  - AC-W-18 ("The part log also lists every agent the builder started: only `delegate_task` guardian reviews … any other agent … fails the check"; "every move of `origin/main` and `origin/feat/coach-whiteboard` in their reflogs is a fast-forward listed in DECISIONS D-7").
- Observed:
  1. **Extra agent.** At thread position 113 the builder started a built-in Agent ("Fetch UWH formation sources", web-fetch) to read the D-9 sources.
     - Part-log line 32 now records it honestly.
     - AC-W-18 was not amended, so the check fails as written, and the guardian cannot waive it.
     - The web-fetch agent stands in for a missing WebFetch tool, which is arguably tool use rather than delegation, but only a plan amendment can say so.
  2. **No time bound.** The `origin/main` reflog also holds a6fc7ab → eef825e at 2026-11-27 23:26 and earlier entries. These came before Milestone W began (branch created 2026-11-28 02:22) and are not in D-7, so the literal "every move … in their reflogs" fails. The D-7 table starts at eef825e, so the intended start is clear, but the criterion does not say it.
- Required correction: Amend AC-W-18 (and the R-BOARD-18 row) to:
  - permit read-only web-fetch agents for public pages, each listed in the part log with its purpose, and keep failing on any other non-review agent;
  - bound the reflog check to moves after the branch was created at 2fba9f3 (2026-11-28 02:22) or after eef825e.
- Required verification: Gate-6 re-audit.

### W110-3: The continuation thread is not recognised as an implementation run by AC-W-18, AC-W-19 or STATUS

- Severity: Medium.
- Requirement:
  - R-BOARD-19 (Opus 5.5 at high effort; STATUS records the run metadata);
  - AC-W-19 (one run, identified as the `parentThreadId` under owner thread d30450c9);
  - AC-W-18 (agent starts, one `orchestrator_capabilities` call before the first `delegate_task`, part receipts delivered to owner thread d30450c9).
- Observed:
  - Commits `a667406`, `f3690d4`, `dff392c` and `b3ec632`, the D-7 pushes and reviews 21 and 22 all come from a different top-level thread: ed2aecb9 ("Deploy Changes Live"). The owner created it (claudeAgent, claude-opus-5-5).
  - STATUS line 475 names only the original delegated run.
  - ed2aecb9 made its own `orchestrator_capabilities` call (position 136) and its own delegations.
  - The thread metadata does not show the effort level, so R-BOARD-19's "high effort" cannot be checked for this run from what is recorded.
  - Report 109 read this thread as "the implementation thread" without the plan saying so.
  - Part 6's progress receipts would also have no defined owner thread if part 6 is built here.
- Required correction:
  - Record ed2aecb9 in STATUS as a second implementation run, with its model, effort (as evidenced), role and commit list.
  - Amend AC-W-18 and AC-W-19 to name both runs, allow one `orchestrator_capabilities` call per run, and name the thread where later part receipts must be delivered.
- Required verification: Gate-6 re-audit against both threads.

## Non-blocking findings

- **D-10 wording.** The interpretation is recorded and the owner was told at position 216. Confirm it in the next owner-facing message, since "pool blue" could mean a deeper pool colour.
- **AC-W-25 text.**
  - It states the paint order twice ("Every caption is painted after every court marking" and "Each caption is painted after the court markings, arrows and pen strokes"). Merge the two.
  - The existing test title "… caption text has nothing behind it" no longer describes the masked design. Titles may only be added, so add a mask test with its own title rather than relying on this one.
- **AC-L-5 wording.** "saving as "3-3" or "box" variants of a library name ("2-1-2-1: box")" reads as if "box" alone is refused. Say "a library name in any letter case, for example "3-3" or "2-1-2-1: box"".
- **Damaged-entry notice.** The plural is not written out. State it literally, for example "2 saved formations could not be read and were skipped.".
- **Own-formation spot order.** It is implied (the team order at save time) but not stated in R-FORM-2 or R-FORM-4. AC-L-5 and AC-L-6 pin it through their literals.
- **Stale STATUS text.** STATUS §"Formation library" still ends "AC-L-1 to AC-L-8, plan revision 20 … Next: guardian gates 1–2 on revision 20". Later paragraphs supersede it. Consider marking it historical.
- **Review 21 find check.** The isolation record's `find` pruned `./node_modules`. AC-W-18 says ignored paths are included. This review's check included them and listed nothing.
- **W109-5.** It is carried to part 6 by a STATUS note. Add it to the part-6 work list in PLANS so it is not lost.

## Closure of report 109 findings

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| L109-1 (3-2-1) | **Closed** | D-10 answer "Remove it (Recommended)" verified at thread position 200. R-FORM-1, AC-L-1 and the research file list five formations. `excluded` records 3-2-1. AC-L-1 asserts its absence | None |
| L109-2 ("Box" source) | **Closed** | The Wikipedia "box formation" sentence was added and `wikipedia-uwh` cited. STATUS corrected | New overstatement in the Box use sentence (L110-1, item 3) |
| L109-3 (research accuracy) | **Closed** | AC-L-9 re-fetch procedure at gates 3–6, on the R-FORM-1 row | The file would currently fail it (L110-1) |
| L109-4 (diagram, line rule) | **Closed** | Literal oracle with codes, x, y, depth and facing. Family line rule checked. Diagram dots exactly on the anchors | None |
| L109-5 (spot mapping) | **Partly closed** | Spot order and the i-th-player rule. Member per code asserted for Strike and 3-3 | AC-L-3(b) action and literal conflict; "team order" undefined (L110-2) |
| L109-6 (persistence of new codes) | **Closed** | AC-L-4 ten-code round trip and XX rejection. AC-L-3(d) reload | None |
| L109-7 (short squad, leftovers, title) | **Closed** | AC-L-3(c) squad of four. AC-L-6 bench and title. AC-L-5 title | Wording of the leftover bench position (L110-2) |
| L109-8 (storage, notices, network, names) | **Mostly closed** | getItem-throw case, literal notices, zero-request recorder, library-name refusal | Replace-by-name and blank or long names (L110-3) |
| L109-9 (touch, mouse, Escape, guidance) | **Closed** | AC-L-7 touch at 1180×820 and 390×844, mouse at 1440, Escape with focus return. AC-L-6 literal guidance | None |
| L109-10 (validation set) | **Partly closed** | Six default commands and title preservation against the 2fba9f3 baseline | No rule against loosened assertions (L110-4) |
| L109-11 (early build) | **Partly closed** | Recorded in STATUS. Nothing in the repository history | Drafting continued during this review (L110-6) |
| L109-12 (depths, facings, 2-2-2 wording) | **Closed** | Oracle states depths and facing 0. R-FORM-1 says "where it is reported as used" | None |
| W109-1 (court-line goal) | **Closed in direction** | Owner decision D-10. SPEC R-BOARD-20, AC-W-25 and the R-BOARD-20 row agree. The named test is now defined | Criterion defects (W110-1) |
| W109-2 (AC-W-18 ruling) | **Partly closed** | D-7 table with verbatim instructions. R-BOARD-18 and AC-W-18 amended as ruled. `feat/embedded-wiki` kept. Later pushes need a recorded instruction. DEPLOYMENT.md names both publications | Extra agent, reflog time bound (W110-2); second run (W110-3) |
| W109-3 (part log) | **Closed** | Row 20 closed with its reason. Rows 21 and 22 added. Isolation records for reviews 20 and 21 appended (`iso-after-21.txt` matches verbatim). Row 22 committed before the record | None |
| W109-4 (AC-W-27 coverage) | **Closed** | Opposition, puck (r 18), bench (rx 10), after-rotation containment and no-overlap, 3:1 stroke contrast (3.355:1 computed) | None |
| W109-5 (AC-W-26 notes) | **Deferred to part 6 (acceptable)** | STATUS note | See non-blocking findings |
| W109-6 (neutral task text) | **Closed** | This review's task states the scope, files, report path and before-record, and makes no assessment | None |

### Weakening check (gate 6)

- **R-BOARD-18 and AC-W-18.**
  - The ref clauses are replaced as report 109 ruled. They are stricter in one respect (any later push needs a prior recorded owner instruction) and relaxed only by the owner's recorded instructions.
  - `feat/embedded-wiki` is kept.
  - Nothing else in AC-W-18 changed.
- **R-BOARD-20 and AC-W-25.**
  - Readability against court lines is restored through D-10, and the D-8 no-visible-box checks are kept.
  - The mask is new and needs W110-1.
  - Glyph clearance, paint order, pointer events and the export checks are unchanged or extended.
- **AC-W-27.** Stricter.
- **Statuses.** None changed. Nothing is VERIFIED.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Oracle self-consistent (script check) |
| AC-L-1 | FAIL | Not built | The research content it displays fails R-FORM-1 (L110-1) |
| AC-L-2 | PASS (plan text) | Not built | Literal oracle and line rule |
| AC-L-3 | FAIL | Not built | (b) action and literal conflict; "team order" undefined (L110-2) |
| AC-L-4 | PASS (plan text) | Not built | Ten codes, round trip, XX, key order |
| AC-L-5 | FAIL | Not built | Replace-by-name and blank or long name untested (L110-3) |
| AC-L-6 | PASS (plan text) | Not built | Literal guidance, positions, members, bench, title |
| AC-L-7 | FAIL | Not built | Two supported sizes missing (L110-5) |
| AC-L-8 | FAIL | Not built | No rule against loosened assertions; the draft loosens one (L110-4) |
| AC-L-9 | PASS (procedure text) | n/a | Content would currently fail it (L110-1) |
| AC-W-18 (revision 21 ref clauses) | FAIL | Reflogs; D-7 | Web-fetch agent; reflog time bound (W110-2); second run (W110-3) |
| AC-W-18 (isolation, reviews 20–22) | PASS | Part-log rows 20–22 and records; `iso-before-22.txt` | `find -newer` listed nothing before this report |
| AC-W-19 | FAIL (gate 6) | STATUS line 475 names one run | Thread ed2aecb9 is not recorded (W110-3) |
| AC-W-25 (revision 21) | FAIL | Not in the repository (scratch draft only) | Unbounded mask; off-pool, arrow and glyph cases; vacuous sampling (W110-1) |
| AC-W-27 (revision 21) | PASS (plan text) | `f3690d4` (unaudited at gates 3–6) | Stricter coverage; contrast verified |
| AC-W-1 to AC-W-17, AC-W-20 to AC-W-24, AC-W-26 | Unchanged by revision 21 | Not under audit | Not under audit |

## Unmapped requirements

- R-FORM-1: three use sentences are not fully supported by the stored quotes (L110-1).
- R-FORM-2: "team order" and the leftover bench position are not defined (L110-2).
- R-FORM-4: replace-by-name; blank or over-long names (L110-3).
- R-FORM-6: two supported sizes (L110-5). The regression rule against loosened assertions is missing (L110-4).
- R-BOARD-20: mask bounds, clearance and off-pool behaviour; a test that is not vacuous (W110-1).
- R-BOARD-18: the web-fetch agent and the reflog time bound (W110-2).
- R-BOARD-19: the second implementation run (W110-3).

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse` of HEAD, branches, `origin/main` and `origin/feat/coach-whiteboard`; `git status --porcelain` at audit start | PASS | Matches the task's before-record and `/Volumes/CoachRAM/iso-before-22.txt` verbatim. Status empty |
| `git log`, `git reflog` (main, origin/main, origin/feat/coach-whiteboard, feat/coach-whiteboard) | Read | Three fast-forward publications on 2026-11-30 as in D-7. A pre-W push a6fc7ab → eef825e on 2026-11-27 (W110-2). Branch created 2026-11-28 02:22 |
| `git diff dff392c b3ec632 -- docs research` | Read | Changes as listed above. No `src/` or `tests/` change |
| `git log --all -- src/whiteboard/formations.ts tests/whiteboard-formations.test.ts` | PASS | Empty: no Milestone L code in history |
| `t3_thread_read` of ed2aecb9 (messages; activity 100–142 and 195–253) | Read | D-10 Q&A verbatim. Web-fetch agent at 113. `orchestrator_capabilities` at 136. Delegations at 139 and 233 (claudeAgent, claude-opus-5-5, effort high, fastMode false, review, async). Scratch drafting at 235–253 |
| Read-only `git --no-optional-locks diff b3ec632` in `/Volumes/CoachRAM/work-l` | Read | Widened assertion in `tests/whiteboard-state.test.ts` (L110-4). `applyFormation` order semantics (L110-2) |
| Oracle line-rule and WCAG contrast script (session scratchpad, `python3 -I`) | PASS | All five shapes match their names. Contrast 3.355:1 |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-22.txt -print` (before writing this report) | PASS | No output |
| `lsof` node working directories | PASS | `/Volumes/CoachRAM/work` and `/Volumes/CoachRAM/work-l`; none in the repository |
| Web re-fetch of the research URLs | NOT RUN | AC-L-9 is a gate 3–6 check. Report 109 read the same pages on 2026-11-30, including the Wikipedia "box formation" sentence added here. L110-1 is found from the file's own text |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file.
- **Commands run.** Read-only `cat`, `sed`, `grep`, `ls`, `stat`, `find`, `lsof`, `git log`, `diff`, `status`, `reflog`, `rev-parse` and `merge-base`. In the scratch clone outside the repository, `git --no-optional-locks diff` only.
- **Threads.** I read the implementation thread with `t3_thread_read`. I started no agents and fetched no web pages.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Milestone L may not begin in the repository, and the D-10 mask code may not enter it. Before re-delegating gates 1, 2 and 6, the builder must:

1. Record L110-1 to L110-6 and W110-1 to W110-3 in STATUS.
2. Correct the research file's quotes and use sentences (L110-1).
3. Fix AC-L-3(b) and define team order and the leftover bench position in R-FORM-2 (L110-2).
4. Add the name-rule tests (L110-3), the rule against loosened assertions with any named exception (L110-4), and the two sizes (L110-5).
5. Correct the scratch-code sentence and stop bringing draft code forward before PASS (L110-6).
6. Bound and constrain the AC-W-25 mask and make the Player 5 test non-vacuous (W110-1).
7. Amend AC-W-18 for read-only web-fetch agents and the reflog time bound (W110-2).
8. Record thread ed2aecb9 as a second implementation run in STATUS, AC-W-18 and AC-W-19 (W110-3).
