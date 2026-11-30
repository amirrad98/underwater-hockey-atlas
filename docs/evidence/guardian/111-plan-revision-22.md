# Plan Guardian Audit

This is report 111. It was run by **Claude Opus 5.5 (claude-opus-5-5, effort high)** acting as plan_guardian under `~/.codex/agents/plan_guardian.toml` and `/Users/amiretminanrad/AGENTS.md`, as a fresh review agent (owner decision D-6). It was delegated as "Guardian review 23 (report 111): plan revision 22" (part-log row 23, implementation thread ed2aecb9 position 303).

Audited commit: `023182dc56ae94cb0fcc7f0464f9c9c30ba89611` on `feat/coach-whiteboard`.

| Gate | Scope | Verdict |
|---|---|---|
| Gate 1 | Plan revision 22 of Milestone L: SPEC R-FORM-1 to R-FORM-6, PLANS Milestone L (AC-L-1 to AC-L-9 and the library oracle), TRACEABILITY R-FORM rows, DECISIONS D-9 and D-10, research/uwh_formations_2026-11-30.json; closure of L110-1 to L110-6 and the remaining report-109 items | **FAIL** |
| Gate 2 | Milestone L readiness | **FAIL** |
| Gate 6 | Milestone W plan revisions 18, 19, 21 and 22: closure of W110-1 to W110-3 (AC-W-18, AC-W-19, AC-W-25 caption mask, D-7, part-log rows 20–23 and their isolation records) and the remaining report-109 items | **FAIL** |

## Audit scope

- Audit type:
  - gate 1, plan completeness for revision 22 of Milestone L;
  - gate 2, Milestone L readiness;
  - gate 6, changes to previously approved Milestone W criteria.

  This is a plan audit. Implementation evidence (the scratch clone and the existing tests) was read only to judge feasibility, contradictions and the facts of the process.
- Milestone: L (formation library) and W (coach whiteboard, amendments).
- Specification revision: `docs/SPEC.md` at `023182d`: §"Formation library amendment, 2026-11-30" (R-FORM-1 to R-FORM-6, with R-FORM-1, -2, -4 and -6 amended in revision 22); R-BOARD-18, R-BOARD-19 and R-BOARD-20.
- Plan revision: 22 (`023182d`). The comparison base is `b3ec632`, the commit audited by report 110. Revisions 18, 19 and 21 are re-checked where revision 22 changes them or where a report-110 item depends on them.
- Git revision: `023182d`. At audit start:
  - HEAD and `feat/coach-whiteboard` were `023182dc56ae94cb0fcc7f0464f9c9c30ba89611`;
  - `main`, `origin/main` and `origin/feat/coach-whiteboard` were `f3690d4411d33866f952e5fe0bfb7e81f04e23a0`;
  - `feat/embedded-wiki` was `2fba9f3616e70fae91047cee87631e6926f565c6`;
  - `git status --porcelain` was empty.

  These values match, character for character, the before-record in the task and in `/Volumes/CoachRAM/iso-before-23.txt`. They also match the builder's command at thread position 302, which committed `023182d` (including part-log row 23) and wrote the record in the same command.

## Verdict

FAIL

## Coverage summary

- Mandatory requirements in scope:
  - R-FORM-1 to R-FORM-6;
  - R-BOARD-16 (AC-W-16, only where Milestone L touches it);
  - R-BOARD-17 (AC-W-17, only where the D-10 test change touches it);
  - R-BOARD-18 (AC-W-18);
  - R-BOARD-19 (AC-W-19);
  - R-BOARD-20 (AC-W-25).
- Fully traced:
  - R-FORM-3: unchanged since report 110 and still complete.
  - R-FORM-5: unchanged since report 110 and still complete.
  - R-BOARD-19: STATUS, AC-W-18 and AC-W-19 now record run 2. The R-BOARD-19 row is stale (W111-3).
- Partially traced:
  - R-FORM-1 (L111-1, L111-2, L111-4);
  - R-FORM-2 (L111-2);
  - R-FORM-4 (L111-2);
  - R-FORM-6 (L111-2, L111-3);
  - R-BOARD-16 (L111-4);
  - R-BOARD-17 (L111-3);
  - R-BOARD-18 (W111-2, W111-3);
  - R-BOARD-20 (W111-1).
- Missing: 0 rows. Every R-FORM row exists, with the status NOT STARTED.
- Verified complete: 0. No status was promoted, which is correct for a plan gate.
- Failed:
  - the research file's provenance note and one Wikipedia quote (L111-1);
  - the traceability rows (L111-2, W111-3);
  - the part log's web-fetch entries against amended AC-W-18 (W111-2).
- Blocked: 0.

### Independent checks

- **Research quotes, verbatim.** I checked all 12 stored quotes by script (`python3 -I`, session scratchpad):
  - SFUWH and RumbleFish against the builder's curl copies in `/Volumes/CoachRAM/fetch-1796072554/`, read-only;
  - Wikipedia against a fresh `curl` of https://en.wikipedia.org/wiki/Underwater_hockey into the session scratchpad.

  All 12 are present verbatim once tags are removed. The one exception is the space SFUWH's markup puts before ":" in "2-3-1 :", which the file's `quotesChecked` note records. The surrounding text shows three quotes are not complete sentences (L111-1).
- **Use sentences against quotes.** The 1-3-2, 3-3, 2-3-1 and 2-2-2 sentences are fully supported:
  - the subjects ("The 3-3 …", "SFUWH also trains the 2-3-1") are now stored;
  - the atlas self-description is gone;
  - RumbleFish's "or" is kept.

  The Box sentence's Wikipedia clause rests on a quote whose antecedent was deleted in this revision (L111-1).
- **AC-L-3(b) literal.** The default team pieces are stored as F P1, MM P2, ML P3, MR P4, BL P5, BR P6.
  - Choosing "Player 7 (bench)" for ML (`Whiteboard.tsx:621` produces that option label) keeps ML's place in the stored order. `assign` puts Player 3 at the end of the bench.
  - Under the new definition of team order, Use 3-3 then gives FL P1, F P2, FR P7, BL P4, BC P5, BR P6, with bench 8, 9, 10, 3. This equals the literal.
  - The draft's browser run at thread position 263 independently showed the 8, 9, 10, 3 order.
  - The AC-L-6 journey literal (bench Player 4 to Player 10) also follows from the definitions.
- **Run 2 metadata (W110-3).**
  - Thread ed2aecb9 position 136 (`orchestrator_capabilities`) returned parentThreadId ed2aecb9, inheritedModel claude-opus-5-5 and inheritedOptions effort high, fastMode false. That is the evidence STATUS cites.
  - Commits a667406, f3690d4, dff392c, b3ec632 and 023182d each carry the `Co-Authored-By: Claude Opus 5.5` trailer.
- **Agent starts in ed2aecb9.** Reports 109 and 110 read positions 0–253: web-fetch at 113, `orchestrator_capabilities` at 136, `delegate_task` at 139 and 233. I read 254–306 and found:
  - a second web-fetch agent at 288, "Get verbatim formation quotes", which read public pages only;
  - `delegate_task` at 303 (this review), with claudeAgent / claude-opus-5-5 / effort high / fastMode false / review / async;
  - no other agent start, no `task_status` call, and no sleep or loop awaiting a review. The `sleep 1` at 292–293 waited for `pkill` of the draft processes.

  The task at 303 contains only the scope, files, report path, output rules and the verbatim before-record.
- **Drafting stopped (L110-6).**
  - The last write in `/Volumes/CoachRAM/work-l` outside `node_modules` and `test-results` is `tests/whiteboard-formations.test.ts` at 14:00:30, during review 22.
  - `test-results` PNGs end at 14:02:02, from the full-suite run started at position 271 (during review 22). The builder stopped it at positions 292–293, before the revision-22 commit.
  - `find /Volumes/CoachRAM/work-l -newer iso-before-23.txt` (excluding node_modules) lists nothing.
  - Thread positions 279–302 contain only plan and doc edits, page reads and process cleanup.
  - `git log --all -- src/whiteboard/formations.ts tests/whiteboard-formations.test.ts` is empty, and `git diff b3ec632 023182d -- src tests` is empty.
- **Reflog bound (W110-2).**
  - `feat/coach-whiteboard` was "Created from HEAD" at 2fba9f3 on 2026-11-28 02:22:12.
  - `origin/main` moves after that time: →2fba9f3 (12:39:37), →a667406 (12:48:45) and →f3690d4 (13:32:05) on 2026-11-30, each listed in D-7.
  - The a6fc7ab → eef825e move (2026-11-27 23:26) now falls outside the amended criterion.

## Blocking findings

### L111-1: The research file states that all quotes are complete sentences, but three are not, and the Box sentence's Wikipedia quote has lost its antecedent

- Severity: Low to medium. This is research accuracy. AC-L-9 makes it mandatory at gates 3–6, and R-FORM-1 now requires "a complete quoted sentence".
- Requirement:
  - R-FORM-1 ("one sentence on where it is reported as used … every claim is backed by a complete quoted sentence there");
  - AC-L-9;
  - report 110, L110-1 (quotes that lose their subject "support nothing on their own").
- Expected:
  - The file's provenance note is true.
  - Every quote that backs a claim is meaningful on its own.
  - Each use entry is one sentence, as R-FORM-1 says.
- Observed:
  1. **Provenance note.** `meta.quotesChecked` says "quotes are complete sentences copied from the pages". Three of the 12 are fragments; checked against the page text:
     - SFUWH "The mid line is the spine — strong wing and center close enough to touch hands, the weak wing a touch wider". On the page it continues ", the whole line angled about 30° back from lateral."
     - RumbleFish "you kind of need a row of 3 somewhere in your formation". It continues " - it forces other teams to go around you…".
     - RumbleFish "allows 4 players to be close … nearby". It starts mid-sentence ("it's a formation that allows …") and continues " in case of breakdowns …".

     None of the three backs a use sentence, but the note is false as written.
  2. **Lost antecedent.** Revision 22 deleted the Wikipedia quote "Formations are generally very fluid and are constantly evolving with different national teams being proponents of particular tweaks in formations." The stored "One example of this is New Zealand with their "box formation" (2-1-2-1)." now has no antecedent for "this".
     - The Box use sentence, "Wikipedia gives New Zealand's "box formation" (2-1-2-1) as an example.", does not say an example of what.
     - This is the same defect class as L110-1, item 1.
  3. **One sentence.** R-FORM-1 says "one sentence on where it is reported as used". The use fields for 1-3-2: Strike, 2-3-1 and 2-1-2-1: Box are each two sentences.
- Evidence:
  - `research/uwh_formations_2026-11-30.json` `meta.quotesChecked`, `sources[0].quotes[4]`, `sources[1].quotes[1..2]`, `sources[2].quotes[2]`, `formations[0]`, `[2]` and `[4]`;
  - the quote script's surrounding-text output (Validation evidence).
- Required correction:
  - Either store the three quotes as the full page sentences, or change `quotesChecked` so it states exactly which quotes are complete sentences.
  - Restore the Wikipedia antecedent sentence, and make the Box clause say what it is an example of. For example: "Wikipedia gives New Zealand's "box formation" (2-1-2-1) as an example of a national team's tweak to formations."
  - Either make each use entry one sentence (joining with a semicolon is enough), or amend R-FORM-1 to "a short statement" so that spec and data agree.
- Required verification: Gate-1 re-audit of the file's text. The full re-fetch stays at AC-L-9, gates 3–6.

### L111-2: TRACEABILITY was not updated for revision 22, so the R-FORM rows no longer match SPEC and PLANS

- Severity: Medium. This is a traceability gap, and AGENTS.md requires the matrix to agree with the plan.
- Requirement: AGENTS.md traceability requirements ("The implementation, documentation, tests … agree"); R-FORM-1, -2, -4 and -6.
- Observed: `git diff b3ec632 023182d -- docs/TRACEABILITY.md` is empty, yet revision 22 changed four R-FORM requirements and four AC-L criteria:
  - **R-FORM-6 row:** "visibility at five sizes". SPEC R-FORM-6 and AC-L-7 now name seven sizes (adding 768×1024 and 390×664), and the 390×664 reach-and-apply case is new.
  - **R-FORM-4 row:** its test list covers "save, reload, apply, title, delete, disabled save, library-name refusal, …". It does not list the new empty-name disabled Save, maxlength 60, the 61-character refusal message, or the replace-on-same-name case.
  - **R-FORM-2 row:** "3-3 member-per-code after swap". AC-L-3(b) now uses the player list (no Swap), and AC-L-3(c) has a new leftover-order unit case.
  - **R-FORM-1 row:** it does not record that names, use sentences and sources are read from the research file. This is now a SPEC requirement and the basis of AC-L-8's person-name rule. Its planned unit test ("research match") does not say that the rendered library is compared with the file.
- Required correction: Update the four rows to match SPEC and PLANS revision 22, including each new test case and size. Keep the status NOT STARTED.
- Required verification: Gate-1 re-audit of the rows.

### L111-3: AC-L-8 calls the D-10 change to an existing test "a tightening", but it necessarily removes an existing assertion and names no replacement that keeps its strength

- Severity: Low to medium. Validation could be weakened under AC-L-8 and AC-W-17.
- Requirement:
  - R-BOARD-17 and AC-W-17 ("removes or loosens no assertion");
  - AC-L-8 ("no existing assertion is loosened … with no exception");
  - report 110, L110-4 ("List any intended exception … in PLANS with its exact new pattern").
- Observed:
  - The existing test "a selected piece shows one solid highlight around its swimmer, and caption text has nothing behind it" (`tests/whiteboard.spec.ts:993`) counts every `[data-part="caption"] rect` as a decoration and asserts `decorated` is 0 (lines 998–1000). That is, it asserts no rect inside any caption.
  - D-10's mask is a rect inside each caption, so this assertion has to be removed. That is an owner-authorised change of requirement, not a tightening.
  - AC-L-8 says "with no exception" and also calls the change "a tightening". The two statements conflict.
  - The draft in `/Volumes/CoachRAM/work-l` replaces the assertion with a per-text check that a caption-mask precedes each text, plus a mask-count check. That check would not reject an additional non-mask rect inside a caption, which the existing assertion did.
  - The test title will still say "caption text has nothing behind it", which is no longer true. Titles may not be renamed.
- Evidence: `tests/whiteboard.spec.ts:993–1000` at `023182d`; `git --no-optional-locks diff b3ec632 -- tests/whiteboard.spec.ts` in the clone (read-only); PLANS AC-L-8.
- Required correction:
  - Record this in AC-L-8 and AC-W-17 as the single owner-authorised (D-10) exception to the no-loosening rule. Remove "with no exception" and "a tightening".
  - State the replacement assertion so that it keeps the old strength for everything except the mask: every `rect` inside a caption group is a `caption-mask` that meets AC-W-25, and any other rect fails.
  - Add a mask test with its own new title, as report 110 recommended (non-blocking there), so the stale title is not relied on.
- Required verification: Gate-1 and gate-6 re-audit of the text. The diff review follows at gates 3–6.

### L111-4: R-FORM-1's displayed source names conflict with AC-W-16's "no publisher name in the page"

- Severity: Low to medium. Two mandatory criteria contradict each other.
- Requirement:
  - R-FORM-1 ("its source names");
  - R-BOARD-16 and AC-W-16 ("attributes it to no publisher (no "©", "courtesy of", "source:" or publisher name in the page or the exported image's text)").
- Observed:
  - With the Formations dialog open, the page shows "Wikipedia", "San Francisco underwater hockey" (SFUWH) and "RumbleFish". These are publisher names, and AC-W-16's literal forbids them "in the page".
  - The existing AC-W-16 test reads `.wb` innerText on a fresh page (`tests/whiteboard.spec.ts:52–56`). It passes only because the dialog is closed, which the criterion does not say.
  - AC-L-1 does not say how source names are labelled. A "Source:" prefix would also break the banned `/source:/i` check.
  - Neither SPEC nor PLANS reconciles the two.
- Required correction:
  - State in AC-W-16, or in AC-L-1 as an explicit exception, that the attribution rule covers the board, its copy and its export, and that the Formations dialog's source names (R-FORM-1) are allowed.
  - State that the AC-W-16 text check runs with the dialog closed, and that the dialog's label does not use "Source:" (for example "Sources" with no colon, or "Reported by").
- Required verification: Gate-1 re-audit.

### W111-1: The AC-W-25 mask rules for clipping and for arrows and pen strokes have no test, and clipping inside the outline contradicts R-BOARD-20

- Severity: Medium.
- Requirement:
  - R-BOARD-20 ("each sits on an opaque background … so court lines never show through text"; D-8 no visible box);
  - D-10;
  - report 110, W110-1 (required corrections: "Add a test with a piece dragged so that its caption crosses the pool edge" and "State whether arrows and pen strokes are hidden under captions, and test the stated behaviour").
- Observed:
  1. **Closed parts.** These are now binary and testable:
     - the size bound (text width + 4, line size × 1.2 + 3);
     - no overlap with glyph-part boxes, badges or the puck;
     - the non-vacuous Player 5 test (at least 20 pixels off the pool fill without the mask, all within 4 of #F4FAFD with it).
  2. **No tests for two stated rules.** AC-W-25 now states "A court caption's mask is clipped to the pool interior … no mask is drawn on the white canvas" and "Arrows and pen strokes under a caption are hidden by its mask". It names no test for either. The two tests report 110 required are absent. The R-BOARD-20 row lists no such test.
  3. **The outline shows through text.** The mask is clipped "inside the outline's inner edge, 4 units in from the pool rectangle". A caption that crosses the pool edge therefore has the outline (a court marking) showing through its text.
     - Captions are not clamped to the pool interior: `labels.ts` places captions with no clamp.
     - R-BOARD-20 says court lines "never" show through text, and D-10 says "a court line never shows through text". The plan makes an exception the spec does not allow.
  4. **Clipping mechanism.** The plan does not say how the clipping is done.
     - With a `clip-path`, the rect's attributes still contain the text box and pass the "contains the text box with at least 1 unit to spare" check.
     - If the rect's geometry is cut instead, a caption crossing the edge fails that check.
     - The export check compares mask x, y, width and height, so the method affects it too.
- Evidence: PLANS AC-W-25 (revision 22); SPEC R-BOARD-20; DECISIONS D-10; `src/whiteboard/labels.ts` (no clamp); TRACEABILITY R-BOARD-20 row.
- Required correction:
  - Add a named test: drag a piece so that its caption crosses the pool edge. Assert:
    - no caption-mask pixel lies outside the pool interior;
    - no pale box is visible on the canvas;
    - the stated behaviour where the caption crosses the outline.
  - Add a named test: draw an arrow and a pen stroke through Player 5's caption. Assert that the pixels inside the text box, with the text hidden, are within 4 of #F4FAFD.
  - Resolve the outline case so that SPEC, D-10 and AC-W-25 agree. Options:
    - keep captions inside the pool interior;
    - mask the outline too, where the caption is over the pool;
    - record an owner-approved exception in SPEC and DECISIONS.
  - State the clipping method (`clip-path` or a geometry cut), and how the containment and export checks read a clipped mask.
  - Add both tests to the R-BOARD-20 row.
- Required verification: Gate-6 re-audit.

### W111-2: The part log does not give the thread positions that amended AC-W-18 requires for each web-fetch agent

- Severity: Low. The criterion is binary and, on the current log, fails.
- Requirement: AC-W-18, as amended in revision 22 ("read-only built-in web-fetch agents … each listed with its purpose and thread position … a web-fetch agent missing from the part log … fails").
- Observed:
  - The part log describes both web-fetch agents and their purposes but gives no thread positions.
  - The positions are 113 ("Fetch UWH formation sources") and 288 ("Get verbatim formation quotes") in thread ed2aecb9.
  - Both read public pages only (thread positions 113 and 288; report 110 and this review).
- Required correction: Add each agent's thread position (and its title as shown in the thread) to the part log.
- Required verification: Gate-6 re-audit of the part log against thread ed2aecb9.

### W111-3: The R-BOARD-18 and R-BOARD-19 rows were not amended for web-fetch agents, the reflog bound and the second implementation run

- Severity: Low to medium. This is a traceability gap. Report 110 required the R-BOARD-18 row change.
- Requirement: report 110, W110-2 ("Amend AC-W-18 (and the R-BOARD-18 row)") and W110-3; AGENTS.md traceability.
- Observed:
  - **R-BOARD-18 row.** Its source cell still reads "AC-W-18 ref clauses amended after report 109". Its verification text describes a single implementation thread and only `delegate_task` reviews, with no web-fetch agents, no reflog time bound and no run 2.
  - **R-BOARD-19 row.** It describes "STATUS run identifier (parentThreadId)" for one run, and its command is "t3_thread_read of the run thread".
  - **SPEC R-BOARD-18.** It still says "Only the plan_guardian reviews are delegated". The plan treats read-only web-fetch agents as tool use rather than delegation. Report 110 accepted a plan amendment as the way to say so, but the reading is not stated where the requirement lives.
- Required correction:
  - Amend the R-BOARD-18 row: web-fetch agents listed with purpose and position; reflog moves after 2026-11-28 02:22; both implementation threads.
  - Amend the R-BOARD-19 row: run 1 and run 2 (ed2aecb9) with their evidence.
  - Add a one-line note to SPEC R-BOARD-18 or DECISIONS recording the web-fetch reading.
- Required verification: Gate-6 re-audit.

## Non-blocking findings

- **Isolation `find` check and HFS+ timestamps.**
  - The task's `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-23.txt -print` listed `docs/STATUS.md` and `docs/evidence/whiteboard/part-log.md` before I wrote anything.
  - This is a false positive. `/Volumes/CoachRAM` is HFS+, which stores mtimes to whole seconds, so the record shows 14:04:00.000000000. The two files were written at 14:04:00.746 (APFS nanoseconds), before the commit's ref update at 14:04:00.784.
  - The record's own content names HEAD 023182d, so it was written after both. `git status` is clean, so both files equal HEAD.
  - Fix for future records: run `sleep 1` between the commit and the record, or keep the reference file on APFS.
  - The review-22 isolation record's `find` again pruned `./node_modules`, which AC-W-18 says to include (carried from report 110).
- **Team order wording.**
  - "(… which is also their order on the court …)" could be read as paint order. Drop it, or say "document order of the team pieces".
  - State that applying a formation stores the team pieces in spot order. The literals hold either way, because piece i takes spot i.
  - State that an own formation's spot order is the team order at save time (carried from report 110).
- **AC-L-5.**
  - The phrase "saving as "3-3" or "box" variants of a library name" still reads as if "box" alone is refused (carried).
  - The plural notice is not written out (carried).
  - Whether replace-by-name is case-sensitive ("our press" against "Our press") is unstated.
  - "Characters" is unqualified; `maxlength` counts UTF-16 code units.
- **AC-L-7.** Escape focus return is stated for 390×844 only. Add 390×664, where the control is also inside More.
- **AC-L-8.** It relies on "as AC-W-17 requires" for the rest of the diff rule. Copying AC-W-17's explicit list (no added skip, only, fixme, filters or early returns) would make it self-contained.
- **AC-W-25.** It still states the paint order twice (carried).
- **Person-name test.** Moving formation names into the research file keeps the test unchanged. The names are pinned by AC-L-1's literals, and none is a person name. Confirm at gates 3–6 that nothing outside the five names, use sentences and source titles is rendered from the file.
- **STATUS and W109-5.** STATUS §"Formation library" still has the superseded revision-20 "Next" sentence (carried). W109-5 is still only in a STATUS note, not in the PLANS part-6 work list (carried).
- **Validation in the clone.** The builder's six-command run at position 271 produced exit 127 for the npm commands, and the browser run was then stopped. The owner was told at position 305. This is no evidence either way, and nothing relies on it.
- **D-10 confirmation.** At position 276 the builder asked the owner whether "pool blue" meant a deeper pool colour. This closes report 110's non-blocking item. No answer is recorded yet.

## Closure of report 110 and remaining report 109 findings

| Item | Status | Evidence | Remaining gap |
|---|---|---|---|
| L110-1 (research quotes and use sentences) | **Partly closed** | Subjects stored; atlas sentence removed; "or" kept; all 12 quotes verbatim (script) | Provenance note false for three quotes; Wikipedia antecedent deleted; two-sentence entries (L111-1) |
| L110-2 (AC-L-3(b), team order, leftovers) | **Closed** | AC-L-3(b) names the player list and expects 8, 9, 10, 3. Team order and leftover bench order are defined in R-FORM-2. AC-L-3(c) has the leftover case. The literals follow from the definitions (independent check) | Wording only (non-blocking) |
| L110-3 (name rules) | **Closed in SPEC and PLANS** | R-FORM-4 states empty, maxlength, 61-character message and replace. AC-L-5 tests each | TRACEABILITY row stale (L111-2) |
| L110-4 (loosened assertions) | **Closed in substance** | AC-L-8 forbids loosening. The person-name test keeps its pattern | D-10 change mislabelled "a tightening" with no stated replacement (L111-3) |
| L110-5 (sizes) | **Closed in SPEC and PLANS** | R-FORM-6 lists seven sizes. AC-L-7 covers all seven | TRACEABILITY row stale (L111-2) |
| L110-6 (drafting during review) | **Closed** | Recorded in STATUS and in PLANS revision 22. No clone writes after 14:00:30 and none during this review. Draft processes killed at positions 292–293. No Milestone L or D-10 code in history | None |
| W110-1 (caption mask) | **Partly closed** | Size bound, no-overlap rule and non-vacuous Player 5 test | No tests for clipping or arrows and strokes; outline contradiction; clipping method (W111-1) |
| W110-2 (AC-W-18: web-fetch, reflog bound) | **Partly closed** | AC-W-18 amended. Reflog bound verified against `git reflog` | Thread positions missing from the part log (W111-2); R-BOARD-18 row (W111-3) |
| W110-3 (second run) | **Closed in STATUS and PLANS** | STATUS run-2 paragraph. Position 136 shows effort high and fastMode false. Five trailers verified. AC-W-18 and AC-W-19 name run 2 | R-BOARD-19 row (W111-3) |
| L109-5, L109-7, L109-8 | **Closed** | Via L110-2 and L110-3 | None |
| L109-10 | **Closed** | Via L110-4 | L111-3 |
| L109-11 | **Closed** | Via L110-6 | None |
| W109-1 | **Closed in direction** | D-10 | W111-1 |
| W109-2 | **Closed except** | D-7, AC-W-18 | W111-2, W111-3 |
| W109-5 | **Deferred to part 6** | STATUS note | Non-blocking |

### Part log and isolation records (gate 6)

- **Rows.**
  - Row 20 is closed with its reason (unchanged since report 110).
  - Row 22 now shows report 110 FAIL with its isolation records.
  - Row 23 is this review. It was committed in `023182d` before the before-record, in the same command at position 302.
- **Records.**
  - The review-22 before-record and after-record in the part log match `/Volumes/CoachRAM/iso-before-22.txt` and `iso-after-22.txt` verbatim.
  - The after-record was the first command after the review finished (position 281, 21:01:33Z). The review finished at 21:01:22Z.
- **Review 22 activity.** The builder made no repository change while review 22 was open. Drafting in the clone during that review is L110-6, now recorded.

### Weakening check (gate 6)

- **AC-W-18.** The new text permits read-only web-fetch agents only if they are listed with purpose and position, and any other agent still fails. The reflog bound removes only moves from before Milestone W. Run 2 is subject to every check. No other clause changed. There is no weakening, but see W111-2 and W111-3.
- **AC-W-19.** Extended to two runs. Stricter.
- **AC-W-25.** Stricter (bound, overlap, non-vacuous test). The clipping exception relaxes R-BOARD-20 for captions on the outline without spec authority (W111-1).
- **AC-W-17 and AC-L-8.** One existing assertion must change for D-10 and is not declared as such (L111-3).
- **Statuses.** None changed. Nothing is VERIFIED.

## Acceptance-criteria results

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| Library oracle and line rule | PASS (plan text) | Not built | Unchanged since report 110 (script-checked there) |
| AC-L-1 | FAIL | Not built | Research content (L111-1). Conflict with AC-W-16 (L111-4) |
| AC-L-2 | PASS (plan text) | Not built | Literal oracle and line rule |
| AC-L-3 | PASS (plan text) | Not built | Literal agrees with definitions (independent check). Row stale (L111-2) |
| AC-L-4 | PASS (plan text) | Not built | Unchanged |
| AC-L-5 | PASS (plan text) | Not built | Name rules tested. Row stale (L111-2) |
| AC-L-6 | PASS (plan text) | Not built | Journey literal follows from definitions |
| AC-L-7 | PASS (plan text) | Not built | Seven sizes. Row stale (L111-2) |
| AC-L-8 | FAIL | Not built | D-10 exception undeclared, no replacement assertion (L111-3) |
| AC-L-9 | PASS (procedure text) | n/a | Content would currently fail it (L111-1) |
| AC-W-16 (as it meets R-FORM-1) | FAIL | Existing test at `tests/whiteboard.spec.ts:47` | Unreconciled with displayed source names (L111-4) |
| AC-W-17 (D-10 test change) | FAIL | n/a | L111-3 |
| AC-W-18 (revision 22 text) | PASS (plan text) | Reflogs; D-7 | Reflog bound and run 2 verified |
| AC-W-18 (part log against the amended text) | FAIL | `part-log.md` | Web-fetch thread positions missing (W111-2) |
| AC-W-18 (isolation, reviews 22–23) | PASS | Part-log row 23. Records for review 22. `iso-before-23.txt` | Refs and status match. `find` hits explained by HFS+ timestamps (non-blocking) |
| AC-W-19 | PASS (plan text, STATUS) | STATUS run-2 paragraph | Position 136 metadata; five trailers. Row stale (W111-3) |
| AC-W-25 (revision 22) | FAIL | Not in the repository | No tests for clipping or arrows and strokes; outline contradiction (W111-1) |
| AC-W-1 to AC-W-15, AC-W-20 to AC-W-24, AC-W-26, AC-W-27 | Unchanged by revision 22 | Not under audit | Not under audit |

## Unmapped requirements

- R-FORM-1: false provenance note, a quote with no antecedent, and two-sentence use entries (L111-1). The research-file reading is not traced (L111-2). The source names conflict with AC-W-16 (L111-4).
- R-FORM-2, R-FORM-4, R-FORM-6: TRACEABILITY rows do not reflect revision 22 (L111-2).
- R-BOARD-17: the D-10 assertion change is undeclared (L111-3).
- R-BOARD-18: web-fetch positions missing from the part log (W111-2); row not amended (W111-3).
- R-BOARD-19: row not amended for run 2 (W111-3).
- R-BOARD-20: clipping and arrow/stroke rules untested; the outline exception contradicts the SPEC (W111-1).

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| `git rev-parse` and `for-each-ref` of HEAD, branches and remotes; `git status --porcelain` at audit start | PASS | Matches the task's before-record and `/Volumes/CoachRAM/iso-before-23.txt` verbatim. Status empty |
| `find . -path ./.git -prune -o -newer /Volumes/CoachRAM/iso-before-23.txt -print` (before writing this report) | PASS (explained) | Listed `docs/STATUS.md` and `docs/evidence/whiteboard/part-log.md`. APFS mtimes are 14:04:00.746 and .745, before the ref at .784. The HFS+ record mtime was truncated to 14:04:00.000. `git status` clean |
| `mount` and `diskutil info /Volumes/CoachRAM` | Read | HFS+ (1-second mtimes) |
| `git diff b3ec632 023182d` (docs, research; `-- src tests` empty; `-- docs/TRACEABILITY.md` empty) | Read | Revision-22 changes as described. No code. Traceability unchanged (L111-2, W111-3) |
| `git log --all -- src/whiteboard/formations.ts tests/whiteboard-formations.test.ts` | PASS | Empty |
| `git log -1 --format=%B` for a667406, f3690d4, dff392c, b3ec632, 023182d | PASS | Each has the `Co-Authored-By: Claude Opus 5.5` trailer |
| `git reflog` (feat/coach-whiteboard, origin/main) | PASS | Branch created 2026-11-28 02:22:12. Three later origin/main moves, all in D-7 |
| `t3_thread_read` of ed2aecb9 (activity 0–48 sampled, 136, 254–306) | Read | Web-fetch agent at 288; `delegate_task` at 303 with the required settings; `orchestrator_capabilities` at 136 (effort high, fastMode false); no drafting or waiting after 279; review-22 after-record at 281 |
| Quote script (`python3 -I`, scratchpad) against `/Volumes/CoachRAM/fetch-1796072554/{sfuwh,rf}.html` and a fresh Wikipedia `curl` | PASS for presence; FAIL for the provenance note | 12 of 12 verbatim. Three are not complete sentences. The Wikipedia antecedent is on the page but not in the file |
| Read-only `stat`, `find` and `git --no-optional-locks diff` in `/Volumes/CoachRAM/work-l` | Read | Last code write 14:00:30. Draft replaces the caption-rect assertion (L111-3) |
| `npm` validation commands | NOT RUN | Plan-only gate |

### Isolation note for this review

- **Repository writes.** I created only this report file. I made no commits, staged nothing, changed no ref and edited no other file.
- **Commands run.** In the repository, read-only `git` (`rev-parse`, `for-each-ref`, `status`, `log`, `diff`, `reflog`), `cat`, `sed`, `grep`, `awk`, `stat` and `find`. Outside it, `mount` and `diskutil`. In the scratch clone, read-only `stat`, `find` and `git --no-optional-locks`.
- **Fetch and scripts.** One `curl` of the Wikipedia article into the session scratchpad. A quote-check script in the session scratchpad, run with `python3 -I`.
- **Threads and agents.** I read the implementation thread with `t3_thread_read`. I started no agents.

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.

Milestone L may not begin in the repository, and the D-10 mask code may not enter it. Before re-delegating gates 1, 2 and 6, the builder must:

1. Record L111-1 to L111-4 and W111-1 to W111-3 in STATUS.
2. Correct the research file's provenance note, restore the Wikipedia antecedent and make each use entry one sentence, or amend R-FORM-1 (L111-1).
3. Update the R-FORM-1, -2, -4 and -6 rows to match revision 22 (L111-2).
4. Declare the D-10 test change as the single owner-authorised exception in AC-L-8 and AC-W-17, with a replacement assertion that rejects any non-mask rect in a caption (L111-3).
5. Reconcile AC-W-16 with the displayed source names (L111-4).
6. Add the clipping and arrow/pen-stroke tests, resolve the outline case against R-BOARD-20 and D-10, and state the clipping method (W111-1).
7. Add the web-fetch agents' thread positions (113, 288) to the part log (W111-2).
8. Amend the R-BOARD-18 and R-BOARD-19 rows and record the web-fetch reading of R-BOARD-18 (W111-3).
