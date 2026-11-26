# Opus rater scorecard: source media round 3 (candidate 0ba12f1)

Rater: Claude Opus. Date: 2026-11-26. Rubric: docs/PLANS.md, Source media amendment: V1 30, I1 20, R1 20, A1 10, T1 20. Caps as in round 1.

**Score: 98 / 100. No cap applies:** final guardian report 86 PASS; R-MEDIA-1 VERIFIED under the owner's recorded decision. **Verdict: PASS.**

## 1. Validation (rater's clean run)

The rater exported `git archive 0ba12f1` to a 6 GB RAM volume `/Volumes/OpusRate3`, with TMPDIR and the npm cache on that volume.

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 76 pass, 0 fail |
| `npm run build` | exit 0; 241 entry chunks; 281,617 gzip bytes (limit 379,203) |
| `npm run test:ui` | 155 passed, 1 skipped (pre-existing) |
| `npm run test:offline` | 10 passed |

TRACEABILITY: R-MEDIA-1 to R-MEDIA-6 are VERIFIED; no row is NOT STARTED, IN PROGRESS, IMPLEMENTED, BLOCKED or FAILED.

## 2. Owner decisions and record corrections

- **The owner's answers are recorded verbatim.** STATUS lines 414–415 hold the answers given in this session on 2026-11-26: "Accept as limits (Recommended)" for boa-intro and excluded-5, and "Keep as links (Recommended)" for the 38 club videos. These are the only exceptions. Both gap pages render their access notes.
- **M2-5 is corrected openly.** STATUS line 406 now says report 75 "returned BLOCKED". Report 75 carries a dated "Correction, 2026-11-26 (M2-5)" note attributing the handoff permission to the rater's brief. Residue: the in-place edit on line 29 starts a clause with a lower-case "the rater's". This nit costs one point under T1.

## 3. Findings from round 2 and the supervising additions

| ID | Status | Rater evidence |
|---|---|---|
| M2-1 multi-match summaries | **Fixed** | 0 first-chapter templates remain; 76 guides have ≥ 3 chapters. The rater checked 7 against the full chapter lists. Velay day 2 has 16 matches ✓. Mulhouse court 2 has 11 matches, with match pauses excluded, and the U20 France v GB match at 5:29 ✓. Mulhouse commentary has 16 distinct matches (19 chapters with 3 repeats) ✓. The La Rochelle day 1 fixtures named are in the guide ✓. The Clermont fixtures named are in the guide, and the 42 is a stated lower bound ✓. The Cadets first/last and middle fixtures are correct ✓. The UWH League Q&A topics match its chapters ✓. |
| M2-2 / H1 clause mapping | **Fixed** | "Puck out of Bounds" → 13.1.25. The rater downloaded the v13 PDF; its SHA-256 a41031a0… matches the builder's review. The PDF's 13.1.25 "Side-Line-Out or Puck Out-of-Bounds" signal matches the new rulebook line, which is paraphrased. "Illegal Advancement" → 16.3.5, which matches the PDF ("anything other than the playing area of the stick"), and the note names gloving. All 15 pairs have PDF page numbers in referee-clause-review.json. |
| H2 restated titles | **Fixed** | Where a clause line follows, the title-restating note is gone ("Penalty Shot" → title, player, Rule 13.1.10 line). Unlinked programmes keep one short note. |
| M2-3 Atlantis credit | **Fixed** | The Chicago drills cards for the star drill and the flick introduction use neutral technique wording. |
| M2-4 Nova | **Fixed** | Flagged "Title only", and the first-session placement is removed. 138 programmes are title-only. |
| M2-6 / H3 grouping | **Fixed** | The groups read "French championships · season not stated (27)" and "French Open League · season not stated (16)". The Rules & refereeing videos are grouped by topic (Equipment and officiating, Infringements, Scoring and penalties, Starts and restarts). Page heights at 390 px with groups closed: Match broadcasts 4,426 px, UWH NEWS 4,973 px, Rules & refereeing 13,445 px (was 19,029; the remaining length is the source list, not video). |

## 4. Related-placement sample (14 random placements, excluding the broadcast collection)

| Route | Media (source) | Why it belongs | Verdict |
|---|---|---|---|
| category/clubs, club-activities | IG "Canadian nationals 2026" | Club competition appearance | belongs |
| wiki/equipment | Annotated player (Commons) | Shows the kit on a player | belongs |
| wiki/fouls-signals-and-interpretations | "Penalty Shot" (chicago) | Rule 13.1.10 | belongs |
| drills/drill-review-pause-predict | D1 2026–27 round 1 court 2 feed (uwhnews) | Multi-court footage for the video-review drill | belongs |
| wiki/fouls-signals-and-interpretations | "Illegal use of Free Arm" (chicago) | Rule 16.3.19 | belongs |
| category/rules-refereeing | "The Scoring Process" (chicago) | Scoring rules | belongs |
| wiki/referee-pathway | "Breaking (False Start)" (chicago) | Level-one start infringement | belongs |
| source/wuha-signals-course | "The Rule Book" (chicago) | Rulebook overview for the signals course | belongs |
| glossary/puck-control | "Deep V from the stick side" (chicago-drills) | Puck-control technique | belongs |
| source/wuha-signals-course | "Breaking (False Start)" (chicago) | Start signal | belongs |
| source/wuha-signals-course | "Illegal use of Free Arm" (wuha-l1-course) | Infringement signal | belongs |
| wiki/start-here | Annotated player (Commons) | Newcomer kit overview | belongs |
| wiki/equipment | Glove, stick and puck photograph (Commons) | Equipment | belongs |
| wiki/referee-pathway | "Obstruction and Barging" (wuha-l1-course) | Rule 13.1.14 | belongs |

14/14 belong. Residue: the stored placement reasons are one template per category ("The referee lesson addresses this rule, restart or signal in the level-one course."). They are accurate but generic, and cost one point under A1.

## 5. Reader walk

12 routes at 1440 and 390 px, groups closed and then all opened:
- fouls article, Rules & refereeing, Match broadcasts, UWH NEWS;
- first-session, start-here, chicago-drills, nova-club, boa-intro, excluded-5;
- club home and about.

No overflow, no page errors, and no request to a third-party host before a click. Labels show "Watch on YouTube", "Vimeo", "CMAS TV" and "Instagram" only.

## 6. Scores

| Dim | Score | Justification |
|---|---:|---|
| V1 Video coverage | 30 / 30 | 239 bodies inspected; 2 owner-accepted gaps; archive recovery verified (round 2); 14/14 placements belong. |
| I1 Image coverage | 20 / 20 | Every reusable image included; ledger covers all 241 entries, with the 2 accepted gaps documented. |
| R1 Rights & attribution | 20 / 20 | Licences verified (files unchanged since round 1); supplementary labelling; no third-party image or request. |
| A1 Accuracy | 9 / 10 | Summaries checked against 7 chapter guides and 3 more programmes; 15/15 clauses against the PDF; title-only verified. Generic templated placement reasons (§4). |
| T1 Technical | 19 / 20 | All six commands pass from a clean export; tests extended (76 / 155 / 10); budgets met; grouping and filter work. The in-place correction on report 75 line 29 starts a clause with a lower-case "the rater's" (§2). |
| **Total** | **98** | **PASS** |
