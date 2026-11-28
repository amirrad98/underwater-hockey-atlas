# Plan Guardian Audit

## Audit scope

- Audit type: AGENTS.md gate 1 after a material plan change and gate 2 before implementation.
- Milestone: W, coach whiteboard only.
- Specification revision: SPEC §Coach whiteboard amendment, R-BOARD-1–19 and S1/S2. I compared these with D-5, the original implementation assignment, the supplied Strike image, the W matrix and the Coach whiteboard status history.
- Plan revision: 4, PLANS lines 390–430, including the six parts, acceptance criteria and rubric. Reports 92–94 establish the prior findings.
- Git revision: `3eb4da6d791d75dc5d67bd669749e1af93126a25` on `feat/coach-whiteboard`. The committed part log lists reviews 92–94. A pre-existing working-tree addition lists review 95 as pending. I did not count that addition as committed evidence.

## Verdict

Verdict: FAIL

The product criteria are ready for implementation. Both gates remain open on the process criterion. The plan requires evidence from the final handoff before the final commit and audit verdicts exist. Its verification procedure also leaves parts of the supervising assignment dependent on the builder's own account or without a check.

## Coverage summary

- Mandatory requirements: 19, all with unique IDs, a matching AC-W number and a mandatory milestone W matrix row.
- Fully traced: 18.
- Partially traced: 1, R-BOARD-18.
- Missing: No numbered requirement lacks a row. W95-3 identifies source obligations without a binary check.
- Verified complete: 0. All 19 mandatory rows and both optional rows correctly remain NOT STARTED.
- Failed: AC-W-18 at planning gates 1 and 2.
- Blocked: 0.

The owner's example maps to R-BOARD-2/4, selection and substitutions to 6–8, interactive iPad use to 3/5/9–11/14/17 and the specified implementation agent to 19. The six parts progress from the court to direct input, roster operations, drawings, persistence and integration. S1 and S2 remain optional after mandatory acceptance. The rubric retains its 40/20/15/15/10 weights, the three caps and the rule that a score cannot override a gate. I found no weakened product obligation.

## Blocking findings

### W95-1. The final handoff cannot be verified at its assigned gate

- Severity: High. A valid implementation cannot supply the required evidence in the stated order.
- Requirement: R-BOARD-18, AC-W-18, the brief's Reporting section and AGENTS.md gates 4–8.
- Expected: The guardian can approve each prerequisite using evidence already available. The owner ultimately receives the actual final HEAD and all report verdicts.
- Observed: The W row requires checking the final handoff message, including HEAD and every guardian verdict. Gate 5 precedes the milestone-completion commit. Gate 8 precedes the final commit. At gate 5 the final verdicts are unknown. Even at gate 8 the final commit has yet to be made. A draft can demonstrate readiness, but cannot prove that the eventual message contains the correct final SHA and gate-8 result.
- Evidence: PLANS line 427 puts both the pre-commit PASS rule and the check of the actual final message in AC-W-18. TRACEABILITY line 160 assigns the handoff checklist to W. AGENTS.md requires the applicable PASS before each completion commit.
- Required correction: Specify which delivery evidence is due at each gate. Retain an explicit post-final-commit delivery obligation. At the pre-commit gate the checklist, available results and delivery preparation can be verified. After the final commit, validate the delivered message against that commit, the audit reports, command counts, unfinished items and local opening instructions. Keep the final delivery check outside the prerequisites for producing its own evidence.
- Required verification: Walk the sequence from the sixth part through the final receipt. Every input to a gate must exist before that gate, and a delivered message with a stale HEAD or omitted final verdict must fail the final delivery check.

### W95-2. The delegation log has no independent completeness check

- Severity: Medium.
- Requirement: R-BOARD-18, AC-W-18, W94-5. R-BOARD-19 independently identifies the builder.
- Expected: The guardian compares actual delegation records with the prescribed review-only workflow and the part log.
- Observed: The log lists reviews with the required model, effort, speed, role, mode and report. The manual procedure uses that builder-maintained list. An extra delegate omitted from the list leaves every listed record and every Git check unchanged. AC-W-19 compares the implementation thread's identity, model and commits, which does not establish which children it started.
- Evidence: PLANS lines 427–428, TRACEABILITY lines 160–161 and the “Agents started” table in the committed part log. Report 94 explicitly called for comparing delegation records. This is a gap in the proposed proof, not evidence of an unauthorized delegation.
- Required correction: Have the guardian compare the implementation run's actual agent-start activity with the log, then compare each review's inputs and report with the brief. Use that same activity to check the once-before-first-delegate capability call and the required follow-next/no-poll workflow. Resolve part-message receipts to the delivered messages when checking their paths and destination.
- Required verification: A missing or extra delegate, non-review role, incorrect settings or missing guardian invocation must fail even if the builder's log says all reviews complied. The three paths in each delivered message must match its part and its receipt.

### W95-3. Two workspace-preservation instructions have no acceptance check

- Severity: Medium.
- Requirement: The supervising brief's Starting state section directs the builder to reuse the existing node_modules and “Delete nothing that belongs to the owner.” R-BOARD-18 is the applicable process row.
- Expected: The W process check covers preservation of the owner's files and reuse of the installed dependencies, alongside the required RAM-disk setup and ejection.
- Observed: AC-W-17 links existing dependencies into the baseline export. AC-W-18 checks temporary-output locations, refs and the absence of a push. These checks can all pass after an unrelated owner file is removed or after the builder replaces the working checkout's installed dependencies.
- Evidence: PLANS lines 392 and 426–427, SPEC R-BOARD-18 and TRACEABILITY line 160. The implementation assignment explicitly states both instructions.
- Required correction: Include these obligations in the existing process row and its manual verification. Reuse the initial checkout record, Git changes and the builder's command history. Scope cleanup to this task's own temporary files and RAM disk.
- Required verification: Check that the build used the checkout's existing dependencies, inspect deletions relative to the starting tree, and review destructive/cleanup commands for their targets. A deleted owner file or a replacement installation must fail the check.

## Non-blocking findings

No additional non-blocking finding. W94-6's arithmetic is correct in this revision.

### Prior-finding closure

| Finding | Status at revision 4 | Evidence |
|---|---|---|
| W94-1 | Closed for plan | AC-W-12 warms the production route, requires zero requests during edit/save/load/export, tests the coordinate-only request against the same recorder, scans guarded storage and retains four failure cases. The offline config matches the new test filename. |
| W94-2 | Closed for plan | Each part commit now records its branch and resulting HEAD contemporaneously. AC-W-18 checks each pair even if a later fast-forward makes the commit an ancestor. |
| W94-3 | Closed for plan | R-BOARD-3 and AC-W-3 measure the rendered drawing against the remaining stage. At five sizes in both modes, at least one axis must fill 97%. Fit, control reachability and restoration remain required. |
| W94-4 | Closed for plan | R-BOARD-16, AC-W-16 and its matrix row cover the owner-supplied example, publisher exclusion and omission of physical dimensions from page and export. AC-W-2 retains source/dist review and the attachment comparison. |
| W94-5 | Partial | Per-part message paths, final fields and prescribed delegate settings are now explicit. The handoff ordering and actual delegation comparison remain open under W95-1/2. |
| W94-6 | Closed | BL at (208,294) has head radius 230.078 and offset 6. The corners give radii 227.020–233.174 and offsets 3–9. BR ranges from 127.098 to 134.172. Both boxes satisfy their independent bounds. |
| W93-6 and W92-7 | Closed for plan | AC-W-12 closes the variable-suffix exception, preserves current/named full-state round trips and covers getter/read/write/delete failures. |
| W93-9 | Closed for plan | AC-W-18 records per-part branch and commit as well as final ancestry. |
| W92-11 | Partial | Applicable PASS, protected refs, ancestry, branch-at-commit, progress paths, receipts and local-only controls remain. W95-1/2 affect the final order and independent delivery/workflow proof. |
| Other W92/W93 findings | Closure retained | W92-1–6, 8–10 and 12, and W93-1–5, 7–8, 10–11 and the introduction note retain the mappings documented in report 94. The revision diff preserves their formation, input, roster, history, accessibility, raster, baseline and builder checks. |

## Acceptance-criteria results

Results assess plan coverage. The implementation and test columns name the proposed evidence. The execution baseline covers the pre-whiteboard application.

| Criterion ID | Result | Implementation evidence | Test evidence |
|---|---|---|---|
| AC-W-1 | PASS | Route, wiki links, lazy import and build checker | Navigation, Tactical board regressions and initial JS budget |
| AC-W-2 | PASS | Court.tsx and shipped assets | Independent court geometry, original vector/source review and comparison with the attachment |
| AC-W-3 | PASS | Whiteboard layout, drawer, presentation and CSS | Five-size fit/fill, selected controls, drawer, restoration and 390-pixel journeys |
| AC-W-4 | PASS | strikeBoard, court, arrows and legend | Literal position and relation oracle, seven symbols and six position keys |
| AC-W-5 | PASS | Pointer handlers and CSS | Touch, pen and mouse, capture/release, held-touch selection, clamp and bench drop |
| AC-W-6 | PASS | Control bar and state actions | Depth badges, facing, assigned person and position, team/opposition changes |
| AC-W-7 | PASS | Squad dialog and member actions | Ten initial members, add/rename/delete, optional cap and reload |
| AC-W-8 | PASS | Assignment, bench, Reset and Blank actions | Twelve roster transitions, edited/short squad reset and populated-to-blank case |
| AC-W-9 | PASS | Opposition model and toolbar | Add through six, disable at limit, drag and remove |
| AC-W-10 | PASS | Court and puck handlers | Drag, keyboard and tap placement |
| AC-W-11 | PASS | Drawings and state history | Style and selection, pen, erasure, whole-board Undo/Redo for each action and divergent edit |
| AC-W-12 | PASS | State parser and guarded storage | Round trips, corruption, storage failures, production request recorder and positive control |
| AC-W-13 | PASS | PNG exporter | Decode downloaded PNG, probe moved piece and drawing, inspect raster and legend |
| AC-W-14 | PASS | Hit regions, accessible names, focus and controls | 44-pixel targets, keyboard-only and tap-only journeys, axe across four projects |
| AC-W-15 | PASS | Precache and build checker | Production offline route and interaction, third-party request check |
| AC-W-16 | PASS | Interface CSS, copy and export | Tokens, scale notice, page/export provenance and dimensions review |
| AC-W-17 | PASS | Model, browser and offline suites and runner configuration | Six commands, collection and executed-result parity, baseline test/config diff |
| AC-W-18 | FAIL | Git, process log, receipts, reports and handoff | W95-1–3 |
| AC-W-19 | PASS | Identified implementation run and W commit trailers | Guardian comparison with implementation metadata and eventual commit list. Delegate inventory is in AC-W-18. |

## Unmapped requirements

All registered IDs map structurally. Owner-file preservation and dependency reuse lack complete W checks. The delivery and delegation obligations have criteria with incomplete sequencing or evidence. The existing process row can carry all three corrections.

## Validation evidence

| Command or check | Result | Evidence |
|---|---|---|
| Git revision, protected refs, ancestry and scope diff | PASS | Feature HEAD as above, baseline ancestor 2fba9f3, main a6fc7ab, embedded-wiki 2fba9f3. Only planning and evidence files changed since the baseline. |
| Read original assignment and view attachment | PASS | Compared the drawing, twelve must-haves, two optional features, testing instructions and process/reporting instructions against D-5, SPEC, PLANS and the matrix. |
| Structural requirement/criterion/matrix check | PASS | Exactly one specification entry, matching criterion and mandatory W row per ID 1–19. Two optional W rows. |
| Recompute Strike oracle | PASS | Euclidean distances and corner extrema in the W94-6 closure row. |
| Run compare-runs.mjs on each baseline against itself | PASS | UI 162 collected, 161 passed, 1 skipped. Offline 10 collected, 10 passed. Zero regressions. |
| Mutate one baseline pass to a skip in memory in each suite and invoke the same comparator | PASS | Both invocations exited 1 and identified the affected project, file and case. No report file was changed. |
| Inspect baseline projects, package commands and CI | PASS | Desktop/mobile UI, offline desktop/mobile and the six existing CI entry points are present. The two restricted iPad projects are planned additions. |
| Walk delivery gates and compare process evidence with original assignment | FAIL | W95-1–3. |
| Six implementation validation commands | NOT RUN | Gates 1–2 concern the plan before implementation. There is no candidate whiteboard build to validate. |

## Final decision

REJECTED: The audited scope must not be marked complete or committed as complete.
