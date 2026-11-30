# Plan Guardian Audit

This is report 109. It was run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6), delegated as "Guardian review 21 (report 109): plan revisions 18–20".

Audited commit: `dff392c9f3c173748fec8c281757cd2716c4b408` on `feat/coach-whiteboard`.

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 20 (formation library: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L AC-L-1 to AC-L-8, TRACEABILITY R-FORM rows, DECISIONS D-9, research/uwh_formations_2026-11-30.json) | **FAIL** |
| Gate 2 | Milestone L readiness | **FAIL** |
| Gate 6 | Plan revisions 18 and 19 of Milestone W (closure of W108-1 to W108-7; D-7 and D-8; AC-W-14, AC-W-18, AC-W-25, AC-W-26 and AC-W-27) and the AC-W-18 publication conflict | **FAIL** |

## Audit scope

- Audit type:
  - gate 1 (plan revision 20 creates Milestone L);
  - gate 2 (readiness of Milestone L);
  - gate 6 (revisions 18 and 19 change previously approved Milestone W criteria).

  This is a plan audit. Implementation evidence is read only to judge feasibility and the facts of the process.
- Milestone: L (formation library, new) and W (coach whiteboard, amendments).
- Specification revision:
  - `docs/SPEC.md` §"Formation library amendment, 2026-11-30" (R-FORM-1 to R-FORM-6);
  - R-BOARD-20 as amended in `bee3e44` (export sentence) and `f3690d4` (D-8 plain text and selection highlight).
- Plan revision:
  - 18 (`bee3e44`);
  - 19 (`f3690d4`, revision note relocated in `dff392c`);
  - 20 (`dff392c`).

  The comparison base is `32adc01`, the commit audited by report 108.
- Git revision: `dff392c`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `dff392c9f3c173748fec8c281757cd2716c4b408`;
  - `main` and `origin/main` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  These values match the before-record in the task and in `/Volumes/CoachRAM/iso-before-21.txt` (mtime 13:38:44) character for character. The before-record matches the builder's command at implementation-thread position 138.

## Verdict

FAIL

## Coverage summary

- Mandatory requirements in scope:
  - R-FORM-1 to R-FORM-6;
  - R-BOARD-18 (AC-W-18);
  - R-BOARD-20 (AC-W-25, AC-W-26, AC-W-27);
  - R-BOARD-14 (the AC-W-14 accessible-name change in revision 18).

  R-BOARD-1 to R-BOARD-20 were checked for weakening.
- Fully traced:
  - R-BOARD-14 (the change is stricter);
  - R-FORM-3 at the plan-text level, except persistence (L109-6).
- Partially traced:
  - R-FORM-1 (L109-1, L109-2, L109-4, L109-5);
  - R-FORM-2 (L109-5, L109-7);
  - R-FORM-4 (L109-8);
  - R-FORM-5 (L109-9);
  - R-FORM-6 (L109-9, L109-10);
  - R-BOARD-20 (W109-1);
  - R-BOARD-18 (W109-2, W109-3).
- Missing: 0 rows. Every R-FORM requirement has a TRACEABILITY row with ID, source, milestone, AC, planned evidence, command and status NOT STARTED. There is no criterion for research accuracy (L109-3).
- Verified complete: 0. This gate verifies nothing.
  - R-FORM rows are NOT STARTED.
  - R-BOARD-13, 18 and 20 are IN PROGRESS.
  - No status was promoted, which is correct.
- Failed:
  - the research claims for 3-2-1 and for the "Box" name (L109-1, L109-2);
  - AC-W-18 as written, after the authorized publication (W109-2).
- Blocked: 0. The owner's publication decisions exist in the thread (see the ruling), so nothing waits on the owner, except the optional choice in W109-1.

### Source checks done independently

- **Owner instructions.** I read the implementation thread "Deploy Changes Live" (`ed2aecb9-…`) with `t3_thread_read` and confirmed each instruction verbatim:
  - position 0: "push the changes live";
  - position 13: the AskUserQuestion answer "Both of the above" (deploy embedded wiki and back up the whiteboard branch);
  - position 35: "put it on live sirte" (D-7);
  - position 49: "make the player selection better, and no shadow behind the text" (D-8);
  - position 95: "push it live";
  - position 101: the D-9 request, which matches DECISIONS D-9 character for character.
- **Ref history.** `git reflog` of `origin/main` shows three pushes, each a fast-forward:
  - `eef825e → 2fba9f3` at 12:39;
  - `→ a667406` at 12:48;
  - `→ f3690d4` at 13:32.

  `git merge-base --is-ancestor` confirms that `eef825e ⊂ 2fba9f3`, `a6fc7ab ⊂ f3690d4` and `2fba9f3 ⊂ f3690d4`. Position 17 created `origin/feat/coach-whiteboard` with `git push -u` after the owner chose "Both of the above". It is now at `f3690d4`. `feat/embedded-wiki` is unchanged at `2fba9f3`.
- **Research sources.** I re-read the three web sources on 2026-11-30.
  - **sfuwh.org/about-uwh/formations/**
    - Every quoted phrase is present. "In Canada … Swing" is a parenthetical without a final period.
    - "The 3-3 … is the standard beginner formation", "SFUWH also trains the 2-3-1" and "Advanced US teams often play a 1-3-2." are present.
    - 2-2-2, 3-2-1, 2-1-2-1 and "box" do not appear.
  - **rumblefishclub.com/2-3-1.html**
    - All four quotes are present.
    - The page mentions "2-1-2-1" only in the bracketed aside and does **not** use the word "box" or any name for that shape.
    - The page does not mention 3-2-1, 3-3, 2-2-2 or 1-3-2.
  - **en.wikipedia.org/wiki/Underwater_hockey**
    - All three quoted sentences are present. The second ends with a colon on the page.
    - The same paragraph also says: "One example of this is New Zealand with their "box formation" (2-1-2-1)."
    - "3-2-1" was not found in the part of the article that was read verbatim.
- **Atlas playbook (`research/uwh_playbook_expansion.json`).**
  - The 3–2–1 study (`shape-321`) has the status "Original comparative coaching shape; not presented as a federation-endorsed system", and its explanation begins "Treat this shape as a board experiment …".
  - The quote "no formation is universally best" is from a drill's setup text that the atlas wrote itself. It is not a source statement.

## Blocking findings

### L109-1: 3-2-1 is presented as a formation "found in use", but no source shows any team using it

- Severity: High. This is a research claim unsupported by its sources, and it misses the owner's question.
- Requirement: D-9 ("what formations other teams are using"), R-FORM-1 ("six six-player formations found in the research … one sentence on who uses it taken from the research … no claim beyond the sources").
- Expected: Every library entry is backed by an external source showing that teams use it, or it is clearly labelled as something else.
- Observed:
  - D-9 item 1 says: "The six six-player shapes the research found in use".
  - For 3-2-1, the only source is the atlas's own playbook file. That file calls the shape an "Original comparative coaching shape" and a "board experiment".
  - SFUWH, RumbleFish and Wikipedia do not mention 3-2-1.
  - The "use" sentence ("A comparative shape in the atlas playbook …") does not say who uses it.
  - Citing the atlas's own invented shape as research into "what formations other teams are using" is circular.
- Evidence: `research/uwh_formations_2026-11-30.json` formations[4]; `uwh_playbook_expansion.json` `shape-321.status`; source checks above.
- Required correction: Do one of the following:
  - find and cite an external source showing teams play 3-2-1;
  - remove it from the library;
  - keep it only as an explicitly labelled atlas teaching shape, kept separate from "formations other teams use", and reword D-9 item 1, R-FORM-1, AC-L-1 and the research file to match.

  In every case, the six-entry count in R-FORM-1 and AC-L-1 must agree with the result.
- Required verification: A gate-1 re-audit that re-reads the cited sources.

### L109-2: The name "Box" for 2-1-2-1 is credited to RumbleFish, which does not use it; the real source is not cited

- Severity: Medium. The citation is wrong, and AC-L-1 displays source names to coaches.
- Requirement: R-FORM-1 ("its source names … no claim beyond the sources").
- Observed:
  - The research entry says "The New Zealand variant of 2-3-1 named by RumbleFish", and its sources list only `rumblefish-231`.
  - RumbleFish never uses the word "box".
  - Wikipedia does ("New Zealand with their "box formation" (2-1-2-1)"), but `wikipedia-uwh` is not listed for this entry and the sentence is not quoted.
  - STATUS repeats the error ("per RumbleFish … often as the 2-1-2-1 "box""). "Often" is also stronger than RumbleFish's "or a similar form of it in a 2-1-2-1 style".
- Required correction:
  - Add the Wikipedia "box formation" sentence to the `wikipedia-uwh` quotes.
  - Add `wikipedia-uwh` to the 2-1-2-1 entry.
  - Reword the use sentence so that each claim names the source that makes it.
  - Correct the STATUS line.
- Required verification: Re-audit of the research file against the sources.

### L109-3: Research accuracy has no binary acceptance criterion or verification procedure

- Severity: Medium. A mandatory part of D-9 ("do some research") is not traced.
- Observed:
  - AC-L-1 only checks that the library module matches the research file. Consistency between the two says nothing about accuracy.
  - The rubric gives "Research accuracy 15", but a rubric score is not an acceptance criterion.
  - No criterion requires that every quote appears verbatim at its URL, that every claim in a "use" sentence is backed by a quote from a listed source, or that unread sources (Atlantis, Collegian) are not relied on.
- Required correction: Add a criterion (for example AC-L-9) with a manual verification procedure at gates 3–6:
  - The guardian re-fetches each URL.
  - It confirms each quote is present.
  - It confirms each "use" sentence is fully supported by quotes from the listed sources.
  - The atlas's own files are not counted as evidence of what other teams use.

  Add it to the R-FORM-1 row.
- Required verification: Gate-1 re-audit.

### L109-4: The diagram and the line-count check are not objective

- Severity: Medium.
- Requirement: R-FORM-1 ("a small diagram"), AC-L-1, AC-L-2.
- Observed:
  - **AC-L-1.** It requires "an SVG diagram with six dots", but nothing ties the dots to the formation. Any six dots pass.
  - **AC-L-2.** It requires "line counts matching its name front to back (pieces grouped by x into lines)", but gives no grouping rule. A tester can choose a gap that makes any layout pass or fail. This matters most for the four-line 2-1-2-1.
  - Neither criterion fixes coordinates. Unlike AC-W-4 (a literal oracle within ± 3 units), no expected positions are written in the plan for the five new shapes. "Original teaching interpretations" may be original and still be stated as literals.
- Required correction:
  - Write each formation's six anchors (and depths and facings) as literals in the plan, repeated in the tests and not imported, as AC-W-2 and AC-W-4 are.
  - Or define the grouping rule numerically, for example: sort by x and start a new line when the gap exceeds N units; each line's x-span is at most M units.
  - Require the diagram's dots to be the formation's anchors scaled into the diagram, within a stated tolerance.
- Required verification: Gate-1 re-audit.

### L109-5: Which player goes to which spot is undefined

- Severity: Medium. AC-L-3 can pass with any permutation.
- Requirement: R-FORM-2 ("Players already in the water stay in, in their current order").
- Observed:
  - The plan does not say how the k-th water player maps to a formation spot.
  - AC-L-3 checks the set of codes, "the same people in the same team order", and, for Strike, "the Strike oracle positions". It never checks who holds which code.
  - It is therefore open whether "Use 1-3-2: Strike" on the default board reproduces AC-W-8's F = Player 1, MM = 2, and so on, or a shuffle.
- Required correction:
  - Define a spot order for every formation (for example, the listed order of its anchors).
  - State that the i-th water player in team order takes spot i.
  - Assert the member for each code in AC-L-3: Strike on the default board equals AC-W-8's default roster, and 3-3 after the swap gives a stated literal list.
- Required verification: Gate-1 re-audit.

### L109-6: Boards that use the new codes have no save, reload or validation criterion

- Severity: Medium. An edge case is missing, and the gap risks a regression of R-BOARD-12.
- Requirement: R-FORM-3, R-BOARD-12 (reload persistence; corrupt data is rejected).
- Observed:
  - `parseBoard` accepts a piece's position only if `POSITION_CODES.includes(...)` (`state.ts` line 409).
  - No criterion requires that a board using FL, FR, BC or SW survives autosave and reload, a saved-board load, and the AC-W-12 round trip.
  - No criterion requires that an unknown code (for example "XX") is still rejected.
  - AC-L-3 and AC-L-4 never reload after applying a formation.
- Required correction: Add to AC-L-4, or to a new criterion:
  - Unit: a round trip of a board holding all ten codes, and rejection of an unknown code.
  - Browser: apply 2-3-1, reload, and the codes and positions are unchanged.
- Required verification: Gate-1 re-audit.

### L109-7: Applying a formation with too few players, and an own formation smaller than the water count, are unspecified or not asserted

- Severity: Medium. Unhappy paths are missing.
- Requirement: R-FORM-2 ("empty spots are filled from the bench in bench order; anyone left over goes to the bench").
- Observed:
  - R-FORM-2 does not say what happens when water plus bench is fewer than six. A Blank court with a squad of 3 is an example: unassigned pieces, missing pieces, or Use disabled?
  - AC-L-6 applies the three-piece formation "Three" after 3-3 put six players in the water. It asserts only that the three positions are restored "with the first three water players". It does not assert that the other three go to the bench, which R-FORM-2 requires.
  - AC-L-5 does not assert the board title after applying an own formation (R-FORM-2: "The board title becomes the formation name").
- Required correction:
  - Specify the short-squad behaviour and add a test for it (for example, a squad of 4).
  - In AC-L-6, assert the bench contents after Use "Three" and the title "Three".
- Required verification: Gate-1 re-audit.

### L109-8: R-FORM-4's storage-failure and no-network clauses are only partly tested

- Severity: Medium.
- Requirement: R-FORM-4 ("blocked or full storage says "Could not save on this device." without breaking the page. Nothing is sent to a server"; "a damaged entry is skipped with a notice").
- Observed:
  - AC-L-5 tests a throwing `setItem` (full storage) only. Blocked storage, where `getItem` or `localStorage` access throws on load, is not tested.
  - The notice text for a damaged entry is not stated, so the test cannot check it.
  - "Nothing is sent to a server" has no check.
  - AC-L-5 does not define name validation: an empty name, an over-long name (`LIMITS.title` is 60), or a duplicate of an existing or library name.
- Required correction:
  - Add a case where the storage getter or `getItem` throws: the dialog opens, the library works, and My formations shows the notice.
  - State the damaged-entry notice text.
  - Add a request audit while saving, applying and deleting (no non-origin and no non-GET requests), as for AC-W-15's third-party audit.
  - State the name rules and test one rejection.
- Required verification: Gate-1 re-audit.

### L109-9: The touch and mouse operation, and the Blank court guidance, are not asserted

- Severity: Medium.
- Requirement:
  - R-FORM-6 ("the dialog works by touch, mouse and keyboard");
  - R-FORM-5 ("offers "Blank court" and says how to build a formation from it (bring players in from the bench, set positions, save)").
- Observed:
  - AC-L-7 checks the keyboard only (Tab to "Use 3-3", Enter).
  - Nothing checks opening the dialog, using a formation and saving by touch (CDP touch, as in AC-W-5) or by mouse, or closing it with Escape and returning focus to the Formations control.
  - AC-L-6 runs the journey but does not check that the guidance text is shown, or what it says.
- Required correction:
  - Add touch at 1180×820 and 390×844, and mouse at 1440, for Formations → Use → applied.
  - Add Escape closes the dialog and focus returns.
  - Assert the guidance text in the dialog as a literal string.
- Required verification: Gate-1 re-audit.

### L109-10: The Milestone L validation set is weaker than the project's standing regression bar

- Severity: Medium. This weakens validation compared with R-BOARD-17 and AC-W-15.
- Requirement: R-BOARD-17 ("All six default commands pass; no existing test is skipped, disabled or weakened"); AC-W-15 (whiteboard code in the offline precache).
- Observed:
  - AC-L-8 runs typecheck, lint, `npm test`, build and "the whiteboard browser suite in four projects".
  - It omits the full `npm run test:ui` (other suites such as `ui.spec.ts` and `playbook.spec.ts` run on the same pages and build) and `npm run test:offline`.
  - The formation code adds to the lazy whiteboard chunk that AC-W-15 requires to be precached.
  - "Titles may only be added" guards the whiteboard titles only.
- Required correction: AC-L-8 requires all six default commands, the full `test:ui` in every project, and title preservation across all suites.
- Required verification: Gate-1 re-audit.

### L109-11: Milestone L implementation began before its gate-2 verdict

- Severity: Medium. This is a process finding. Nothing reached the repository.
- Requirement:
  - AGENTS.md gate 2 ("Before beginning each milestone");
  - PLANS Milestone L ("Guardian gates: 1–2 for this plan before building").
- Observed:
  - Right after delegating this review, the builder cloned the branch into its scratchpad (`…/scratchpad/work-l`, position 143).
  - It is implementing Milestone L there: position codes, the formations module, the dialog and unit tests ("Unit tests pass (6 of 6)", position 166).
  - It intends to "fetch from the clone" once the check passes (position 141).
  - The repository is untouched (find check below), so isolation holds. However, the milestone's own text puts building after gates 1–2, and the criteria this code targets will change (L109-1 to L109-10).
- Required correction:
  - Record this in STATUS.
  - Do not bring any of the clone's commits into `feat/coach-whiteboard` until gates 1–2 PASS on the amended plan.
  - Before that, re-check the code against the amended criteria rather than the audited ones.
- Required verification: The next gate-1/2 report confirms that no Milestone L code is in the repository's history before its PASS.

### W109-1: Revision 19 drops "readable against court lines" from R-BOARD-20, and AC-W-25 keeps a court-line test title that the published build fails

- Severity: High. A requirement was dropped beyond what the owner instructed, and the plan contradicts itself.
- Requirement: R-BOARD-20. The supervisor's part-2 feedback (STATUS line 495) says: "Names must stay readable against court lines (a light backing behind the text is fine) and clear of glyphs".
- Expected: D-8 removes the backing, which was the means the owner rejected. The goal stays, met another way, or it is dropped by an explicit owner decision.
- Observed:
  - Before revision 19, the SPEC said "names have a light backing that keeps them readable against court lines and clear of glyphs". Revision 19 says "names are drawn as plain text … and stay clear of glyphs". The court-line goal is gone.
  - The owner said only "no shadow behind the text".
  - The builder then told the owner that court lines can run through labels and offered to "nudge labels away from court lines" (position 93). The owner replied "push it live" (position 95), which approved publication but did not decide the offer.
  - AC-W-25 still names the regression test "Player 5 clear of BL's glyph and the court lines at 1180×820". STATUS line 533 records that at 1180×820 "the dashed penalty arc crosses "Player 5"".
  - No test with that title exists in `tests/whiteboard.spec.ts` at `dff392c`.
  - The plan therefore requires a test that the current behaviour would fail, and it no longer states the rule.
- Evidence: `git diff bee3e44 f3690d4 -- docs/SPEC.md`; PLANS line 449; STATUS lines 495 and 533; thread positions 93–95.
- Required correction: Do one of the following:
  - **Restore the goal without a backing.** Add a binary placement criterion: in the default layout at the AC-W-22 sizes, normal and presentation, every caption text box keeps more than N units from every court marking (outer lines, centre line, penalty arcs, goal bars). Keep the named regression test and define what it measures.
  - **Ask the owner** whether readability against court lines may be dropped. If the owner agrees, record that verbatim in DECISIONS and remove the court-line part of the test title.

  Either way, SPEC, AC-W-25 and the R-BOARD-20 row must agree.
- Required verification: Gate-6 re-audit.

### W109-2: Ruling on the AC-W-18 publication conflict — the owner authorized the ref changes, so AC-W-18 must be amended; it cannot be waived

- Severity: High until amended. A mandatory criterion cannot pass as written.
- Requirement: R-BOARD-18 ("no push; `main` and `feat/embedded-wiki` untouched"); AC-W-18 ("main and feat/embedded-wiki still at those commits … no `origin/feat/coach-whiteboard` ref exists and the builder's command log records no push").
- Facts:
  - Every ref change has an owner instruction in the thread:
    - `main` to `2fba9f3` and the `feat/coach-whiteboard` backup push: "push the changes live" plus the answer "Both of the above";
    - `main` to `a667406`: "put it on live sirte";
    - `main` and the branch to `f3690d4`: "push it live".
  - Every move of `main` was a fast-forward.
  - `feat/embedded-wiki` is still `2fba9f3`, so that clause still holds.
- Ruling:
  - The conflict is real. AC-W-18's ref clauses cannot pass as written, and neither the guardian nor the builder may waive them.
  - It is **not BLOCKED**. The owner has already made the decision, explicitly and in their own words, which is the authorization AGENTS.md requires to change mandatory work. No further question to the owner is needed for these ref changes.
  - The required path is a plan amendment (gates 1 and 6). It must:
    1. Amend R-BOARD-18 and AC-W-18 to list each authorized ref change (from, to, time, fast-forward), each with the owner's verbatim instruction.
    2. Keep `feat/embedded-wiki` at `2fba9f3`.
    3. Replace "no push" and "no `origin/feat/coach-whiteboard`" with: no push other than those listed, and any later push of `main` or the branch only on a new recorded owner instruction. The guardian checks this against the thread and the reflog.
    4. Replace "main still at a6fc7ab" at completion with: `main` equals the last authorized published commit, or is an ancestor of `feat/coach-whiteboard`, and no unauthorized move appears in the `origin/main` reflog.
  - DECISIONS must also record the instructions that are not yet there verbatim:
    - D-7 records only "put it on live sirte";
    - the first instruction and the "Both of the above" answer, and the "push it live" behind `f3690d4`, are recorded nowhere in DECISIONS;
    - DEPLOYMENT.md mentions only the part-5 publication, not the D-8 publication of `f3690d4`.
- Required verification: Gate-1/6 re-audit of the amended R-BOARD-18, AC-W-18, D-7 and D-8 and DEPLOYMENT.md against the thread and the reflogs.

### W109-3: The isolation procedure was not followed for this review, and review 20 was never closed

- Severity: Medium. AC-W-18 procedure steps (1) and (4)–(5) were missed. The repository itself was not changed.
- Requirement: AC-W-18 review isolation: "(1) the builder commits the part-log row for the review; (2) it runs the one-command record … NN in iso-before-NN.txt and iso-after-NN.txt is the review's row number in the part log".
- Observed:
  - The part log at `dff392c` has rows only up to 20. No row 21 was committed before the record `iso-before-21.txt` was taken (position 138), so NN=21 refers to a row that does not exist.
  - Row 20 still reads "109-whiteboard-plan-revision-18.md (pending)". Review 20 has `iso-before-20.txt` but no after-record and no isolation-records section.
  - The ref changes since then (`main` moved by three pushes) were made while review 20 was formally open.
  - STATUS says review 20 "left a before-record but no report and is to be re-run".
  - This report's file name (`109-plan-revisions-18-20.md`) differs from the name row 20 announced.
- Required correction:
  - Close row 20 in the part log: no report, the reason, the before-record, and a note that no after-record was taken before the owner-instructed ref changes.
  - Add row 21 for this review, with the delegation settings and this report's file name.
  - Record the before-record and after-record in the isolation-records section.
  - From the next review, commit the row before taking the record.
- Required verification: The next re-audit reads the part log.

## Non-blocking findings

- **W109-4 (D-8 built and published before its gate-6 review).**
  - `f3690d4` changed `Court.tsx`, the CSS and the tests and was then published on the owner's "push it live" (position 95). The owner had been told the guardian still had to review the change.
  - This is owner-directed, so it is not a breach. However, the AC-W-25 and AC-W-27 code is unaudited and must go through gates 3–6.
  - The current test "a selected piece shows one solid highlight …" covers only ML. It checks the count, dash, fill opacity, transform, focus ring, containment and caption overlap, then the transform after Rotate right.
  - AC-W-27 also covers opposition pieces, the puck and bench members, and the stroke. The containment and no-overlap checks after rotation are not tested.
  - The highlight's stroke colour and its contrast with the pool are not specified. While the piece is selected, this mark replaces the focus indicator (WCAG 2.4.7 and 1.4.11). Consider a contrast clause of at least 3:1 against the pool fill.
- **W109-5 (AC-W-26, 390×844 wording).**
  - "names are omitted on the court as AC-W-21 allows" could be read as requiring omission, or only as allowing it. Say which.
  - Board C is checked only at 1180×820 in normal mode. Consider also 820×1180 in presentation mode, the narrowest slots in court units.
  - Neighbouring bench names may abut at a slot boundary (inside its slot, no overlap). A small gap would be stricter.
- **W109-6 (task wording).** The delegation text calls AC-W-18 "made impossible". This is a statement of the conflict, not an assessment that the work is correct, and is acceptable. Keep task text neutral.
- **L109-12.**
  - Depths and facings of the library formations are not stated. "Attacking right" implies facing 0, but the depths are open.
  - The use sentence for 2-2-2 ("Listed among common formations (Wikipedia)") does not say who uses it, as R-FORM-1 asks. It does say where the claim comes from, which is acceptable if R-FORM-1 is reworded to "where it is reported as used".
  - The `notRetrieved` entries are handled correctly: the Collegian claim is not repeated.

## Closure of report 108 findings (gate 6)

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| W108-1 (export text) | **Closed** | SPEC: "the exported image shows the same shortened names as the screen". AC-W-26 export clause and the R-BOARD-20 row agree | None |
| W108-2 (outline edge, backing) | **Closed** | Edges defined (inner edge 3 units inside the rectangle, outer edge 3 units outside). Text box at least 2 units inside the inner edge and inside its own slot. PNG band 3–9 units outside, over the height of the names. Backing clause later removed by D-8, consistently | Abutting names (W109-5) |
| W108-3 (presentation, 820×1180, larger benches) | **Closed** | Boards A and B at 1180×820 and 820×1180, normal and presentation. Board B has 8 on the bench. Board C has 40, with the too-narrow-slot behaviour stated | Board C at one size only (W109-5) |
| W108-4 (vacuous passes) | **Closed** | Eight literal 20-character names (length checked: 20). Every bench name rendered. At least one truncated. Truncated form = prefix + "…". Own glyph included | None |
| W108-5 (cache isolation) | **Closed in the plan and observed** | AC-W-18 rule from review 18. For this review, `/Volumes/CoachRAM/work/node_modules` is a real directory. The Vite server on 4400 has cwd `/Volumes/CoachRAM/work`. The builder's Milestone L clone has its own `npm ci`. The find check lists nothing | Procedure steps (W109-3) |
| W108-6 (caption to caption) | **Closed** | Board A court names "do not overlap another caption (AC-W-23)" | None |
| W108-7 (consistency) | **Closed** | Row mirrors "single command" and names iso-after-NN. AC-W-26 assigned to part 6. Default bench re-checked. STATUS marks the quote as an excerpt | None |

### Weakening check (gate 6)

- **Revision 18.**
  - AC-W-14 adds "(O1)" to the opposition accessible name. This is stricter, justified by axe and WCAG 2.5.3.
  - AC-W-18 adds the process-isolation rule. This is stricter.
  - AC-W-26 is expanded. This is stricter.
  - Nothing is weakened.
- **Revision 19.**
  - AC-W-25 drops the backing clauses (containment, beneath-text, export backing geometry) and adds no-backing, stroke, filter and text-shadow checks. This follows the owner's verbatim instruction, which is authorized.
  - The court-line readability goal was dropped without authorization (W109-1).
  - AC-W-27 is new.
  - The revision-19 note first landed in Milestone E's section in `f3690d4` and was moved under Milestone W in `dff392c`. Its text is unchanged.
- **Revision 20.** It changes nothing in Milestone W.
- **Statuses.** No status changed. Nothing is VERIFIED.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-L-1 | FAIL | Not built (plan gate) | Diagram not tied to the formation (L109-4); research content inaccurate (L109-1, L109-2) |
| AC-L-2 | FAIL | Not built | Grouping rule and literals missing (L109-4) |
| AC-L-3 | FAIL | Not built | Spot mapping undefined (L109-5); reload missing (L109-6) |
| AC-L-4 | FAIL | Not built | Persistence and validation of new codes missing (L109-6) |
| AC-L-5 | FAIL | Not built | Blocked storage, notice text, no-network and name rules missing (L109-8); title (L109-7) |
| AC-L-6 | FAIL | Not built | Leftover players and guidance text not asserted (L109-7, L109-9) |
| AC-L-7 | FAIL | Not built | Touch and mouse missing (L109-9) |
| AC-L-8 | FAIL | Not built | Validation set narrower than R-BOARD-17 (L109-10) |
| (missing) research accuracy | FAIL | — | No criterion (L109-3) |
| AC-W-14 (revision 18 change) | PASS (plan text, stricter) | Not audited | Not audited |
| AC-W-18 (revision 18 isolation rule, text) | PASS | PLANS line 429 | n/a |
| AC-W-18 (ref clauses after the owner's publication) | FAIL until amended (ruling W109-2) | Reflogs; thread positions 0, 13, 17, 35, 95 | n/a |
| AC-W-18 (procedure for reviews 20 and 21) | FAIL | Part log rows end at 20 | n/a (W109-3) |
| AC-W-18 (no repository change during this review) | PASS at report time | `find -newer` before writing listed nothing | n/a |
| AC-W-25 (revision 19) | FAIL | `f3690d4` (unaudited) | Court-line goal dropped; named test does not exist and conflicts with STATUS 533 (W109-1) |
| AC-W-26 (revision 18) | PASS (plan text) | Part 6, not built | Notes in W109-5 |
| AC-W-27 (revision 19) | PASS (plan text) | `f3690d4` (unaudited) | Test coverage gaps for gates 3–6 (W109-4) |
| AC-W-1 to AC-W-13, AC-W-15 to AC-W-17, AC-W-19 to AC-W-24 | PASS (text unchanged since report 107's approval, apart from the AC-W-14 line) | Not under audit | Not under audit |

## Unmapped requirements

- D-9 "do some research …": no acceptance criterion for research accuracy (L109-3). The library's 3-2-1 entry does not answer "what formations other teams are using" (L109-1).
- R-FORM-1: the diagram must correspond to the formation; no source supports the 3-2-1 entry; the source attribution for the "Box" name is wrong.
- R-FORM-2: player-to-spot mapping, short squad, leftover players for own formations, title for own formations.
- R-FORM-3: persistence and validation of the new codes.
- R-FORM-4: blocked storage, the damaged-entry notice text, "Nothing is sent to a server", name rules.
- R-FORM-5: the guidance text.
- R-FORM-6: touch and mouse operation of the dialog.
- R-BOARD-20: readability against court lines (W109-1).
- R-BOARD-18: the authorized ref changes (W109-2).

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse` HEAD, branches, `origin/main`; `git status --porcelain` at audit start | PASS | Matches the before-record and `iso-before-21.txt` verbatim; status empty |
| `git reflog main`, `git reflog origin/main`, `git branch -a -vv` | Read | Three fast-forward pushes on 2026-11-30; `origin/feat/coach-whiteboard` at `f3690d4`; `feat/embedded-wiki` at `2fba9f3` |
| `git merge-base --is-ancestor` (`eef825e`/`2fba9f3`, `a6fc7ab`/`f3690d4`, `2fba9f3`/`f3690d4`) | PASS | All ancestors |
| `git diff 32adc01 dff392c -- docs/` (word level) | Read | Changes as listed under the weakening check |
| `t3_thread_read` of the implementation thread (messages; activity 0–25, 133–145) | Read | Owner instructions verbatim; delegation with D-6 settings (claudeAgent, claude-opus-5-5, effort high, fastMode false, review, async); one `orchestrator_capabilities` call; scratch-clone build (L109-11) |
| Web re-read of sfuwh.org, rumblefishclub.com and en.wikipedia.org | Read | See source checks; L109-1 and L109-2 |
| `research/uwh_playbook_expansion.json` formations | Read | `shape-321` status "Original comparative coaching shape" |
| `lsof` port 4400; `ls -ld /Volumes/CoachRAM/work/node_modules` | PASS | cwd `/Volumes/CoachRAM/work`; real directory, not a symlink |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-21.txt -print` (before writing this report) | PASS | No output |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no branch or ref and edited no other file in the repository.
- **Commands run.** Read-only shell and git commands: `cat`, `sed`, `grep`, `awk`, `find`, `ls`, `stat`, `lsof`, `git log`, `show`, `diff`, `status`, `reflog`, `branch`, `for-each-ref`, `rev-parse` and `merge-base`.
- **Other writes.** I wrote one helper script to my session scratchpad (`/private/tmp/claude-501/…/scratchpad/wd.py`), outside the repository.
- **Threads and web.** I read the implementation thread with `t3_thread_read`. I fetched the three public source pages through web-fetch subagents, which read the pages only.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Milestone L may not begin in the repository. Before gates 1–2 are re-run, the builder must:

1. Record L109-1 to L109-12 and W109-1 to W109-6 in STATUS.
2. Correct the research file, D-9 item 1, SPEC R-FORM-1 to R-FORM-6, AC-L-1 to AC-L-8 and the R-FORM rows, and add a research-accuracy criterion.
3. Resolve W109-1, either with a placement criterion or with the owner's explicit decision.
4. Amend R-BOARD-18 and AC-W-18 according to the W109-2 ruling, and record the owner's publication instructions verbatim in DECISIONS and DEPLOYMENT.md.
5. Close part-log row 20 and add row 21 (W109-3).
6. Delegate the same scope to plan_guardian again.

Report 108's findings W108-1 to W108-7 are closed by revision 18.
