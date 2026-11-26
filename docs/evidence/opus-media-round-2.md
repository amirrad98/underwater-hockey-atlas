# Opus rater scorecard: source media round 2 (candidate 03ff912)

Rater: Claude Opus. Date: 2026-11-26. Rubric: docs/PLANS.md, Source media amendment: V1 30, I1 20, R1 20, A1 10, T1 20. Caps as in round 1.

**Uncapped score: 93 / 100. Final score: 89 / 100 (cap). Verdict: FAIL, pending an owner decision.**
- **Why capped:** report 75 is BLOCKED (R-MEDIA-1, sources boa-intro and excluded-5), so the "unresolved guardian FAIL or BLOCKED ≤ 89" cap applies.
- **What lifts it:** the owner decides on the two sources (supply copies, or accept the recorded limitation), and the guardian then re-runs gates 7–8 to PASS.
- **Not an owner exception:** the handoff exception cited in report 75 came from the rater's brief, not from the owner (finding M2-5).

## 1. Validation (rater's clean run)

The rater exported `git archive 03ff912` to a 6 GB RAM volume `/Volumes/OpusRate2`, with TMPDIR and the npm cache on that volume.

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 72 pass, 0 fail |
| `npm run build` | exit 0; 241 entry chunks; 281,621 gzip bytes (limit 379,203) |
| `npm run test:ui` | 151 passed, 1 skipped (pre-existing) |
| `npm run test:offline` | 10 passed |

## 2. Round 1 findings and supervising additions

| ID | Status | Rater evidence |
|---|---|---|
| M1-1 archive route | **Fixed** | 27 archived, 1 publisher equivalent, 2 left (BOA login; defunct SA gear catalogue, with no capture in either index). The rater fetched the cmas.org/hockey snapshot of 2026-09-05 independently. It links the 3 livestream pages for Asian championship day 3 court 2 and day 4 courts 1–2, matching the 3 CMAS TV cards. It has about 17 content images, against 18 refused in the ledger. |
| M1-2 descriptions | **Fixed, with residue (M2-1)** | Of 354 player programmes, 352 have description evidence: 170 substantive, 137 title-only. The rater fetched 8 random title-only programmes live from YouTube. All 8 were empty or more-sport boilerplate with no chapters, so the title-only claim is correct. |
| M1-3 supplementary images | **Fixed** | Each Commons image now reads "Supplementary illustration from Wikimedia Commons, provided separately from the publisher's material", and the link reads "Wikimedia Commons file and attribution". The Technisub photo has moved from the Breier page to the equipment article, which has no images on the Breier page. The Coast Guard caption now reads "dives with a stick extended between the pool markings". |
| M1-4 captions | **Fixed** | No double periods remain, and the ACT labels are corrected. |
| M1-5 video walls | **Fixed** | Pages measured with groups closed: Match broadcasts 3,249 px (1440) and 4,166 px (390); UWH NEWS 3,923 px and 4,647 px; groups are counted. |
| G1 referee clauses | **Fixed, one weak mapping (M2-2)** | The rater checked all 15 clause texts against the local cmas-rules-v13 entry, and every one matches it word for word. |
| G2 provider | **Fixed** | Labels show only "Watch on YouTube", "Vimeo" and "CMAS TV". |
| G3 club videos | **Recorded** | In the STATUS owner-decision list, as asked. |
| G4 ordering and broadcast index | **Fixed** | Described programmes come first. The decision to keep all 289 cards, grouped and searchable, is recorded in DECISIONS. |

## 3. Related-placement sample (G5)

16 random placements from the 1,086 related placements in the ledger:

| Route | Media (source) | Why it belongs or does not | Verdict |
|---|---|---|---|
| source/canada-nationals-2026 | IG "Canadian nationals 2026" (instagram-profile) | The club's own account of the same event | belongs |
| wiki/start-here | Annotated player drawing (Commons) | Shows the kit on a player for newcomers | belongs |
| category/competition/match-broadcasts | French Open League Saint-Malo day 1 (uwhnews) | Broadcast collection | belongs; summary names only the first match (M2-1) |
| wiki/puck-control | "Introduction to the flick" (chicago-drills) | Stick work and release | belongs; the summary credits Atlantis on a Chicago card (M2-3) |
| drills/drill-start-first-outlet | "Breaking (False Start)" (chicago) | The drill begins with a legal start | weak but defensible |
| category/rules-refereeing collection | "Equal Puck" (wuha-l1-course) | Level-one signals and restarts | belongs |
| category/skills-coaching/individual-technique | "Star drill" (chicago-drills) | Individual puckwork | belongs; Atlantis wording (M2-3) |
| wiki/rules | "Illegally Stopping the Puck" (wuha-l1-course) | The rule, with clause 13.1.16 | belongs |
| source/asia-2026 | CMAS TV day 3 court 1 replay | Replay of that championship | belongs |
| category/competition/match-broadcasts | Juniors at Châteaubriant day 2 (uwhnews) | Broadcast collection | belongs; first-match summary (M2-1) |
| wiki/start-here | "Trying UNDERWATER HOCKEY vs GOLD MEDALISTS" (stirling-diy) | A newcomer tries the sport, from its description | belongs |
| category/competition/match-broadcasts | Open League La Rochelle day 2 (uwhnews) | Broadcast collection | belongs; first-match summary (M2-1) |
| category/clubs club-activities | IG "Back at practice" | Club practice notice | belongs |
| wiki/first-session | "The underwater hockey sport that you may not have heard of" (boa-clubs) | An introduction for newcomers, from its description | belongs |
| wiki/first-session | "This is underwater hockey!" (nova-club) | **Content unknown**: its own summary says the listing has a title and promotional links only, yet it is not flagged titleOnly and its placement reason claims it shows the sport and equipment | does not belong as justified (M2-4) |
| #/gallery | Club "Nationals highlight" | Same club gallery | belongs |

Result: 14 belong (3 of them with summary defects), 1 weak, 1 unjustified.

## 4. Findings

| ID | Dim | Finding | Evidence |
|---|---|---|---|
| M2-1 | A1 | **52 broadcast summaries describe only the first chapter.** Each comes from a guide of 3 or more matches, so a reader is told about one match in a recording of 7–8 (for example "At 0:00, the broadcast guide lists Fontenay playing Rennes" for a 10-hour court feed). | video-descriptions.json: all 52 "broadcast guide lists" summaries have 3 or more chapters |
| M2-2 | A1 | **"Puck out of Bounds" is linked to 16.3.24**, "Sending the puck out of the playing area with a flick". That is one specific foul, while the lesson covers the referee's decision whenever the puck leaves the area. The link narrows the topic. | fouls article card |
| M2-3 | A1 | **Chicago-drills cards credit Atlantis.** "Introduction to the flick" and "Star drill" on the Chicago source and related pages say "Atlantis pairs…" and "In the Atlantis practice…". The same video IDs appear on both sources, so the summary should not credit one publisher on the other's page. | media-pages.json |
| M2-4 | V1, A1 | **"This is underwater hockey!" (nova-club)** has a title-and-links-only summary but `titleOnly: false`, so the title-only test misses it. It is placed on first-session with an unverifiable reason. | media-pages.json; ledger placement |
| M2-5 | T1 (evidence agreement) | **Documentation misstates the guardian verdict and its authority.** STATUS line 406 says "Report 75 passed gates 7–8", but report 75's verdict is BLOCKED. Report 75 cites "the owner's explicit handoff exception", but no owner instruction exists; the exception came from the rater's round 2 brief. | docs/STATUS.md:406; guardian/75 line 29 |
| M2-6 | T1 | **Minor grouping issues.** A catch-all "French championships (58)" group sits beside the season groups. The Rules & refereeing category is 19,029 px at 390 with 21 ungrouped cards, under the grouping threshold of 24. | walk |
| M2-7 | process | **R-MEDIA-1 is BLOCKED for boa-intro and excluded-5, so the cap ≤ 89 applies until the owner decides.** | report 75 |

## 5. Scores

| Dim | Score | Justification |
|---|---:|---|
| V1 Video coverage | 29 / 30 | 239/241 bodies inspected, and the archive recovery was verified independently; placements relevant (14/16). One unjustified placement (M2-4). |
| I1 Image coverage | 19 / 20 | All reusable images included; the ledger is complete for 239 bodies with 1,592 refusals recorded. 2 bodies await the owner. |
| R1 Rights & attribution | 20 / 20 | Every licence verified (round 1, files unchanged); supplementary labelling clear; Commons named; no third-party loads. |
| A1 Accuracy | 7 / 10 | Rule texts exact (15/15); title-only claims verified 8/8. 52 first-chapter summaries (M2-1), one narrowed clause (M2-2), Atlantis credit on Chicago cards (M2-3), a mislabelled title-only (M2-4). |
| T1 Technical | 18 / 20 | All six commands pass from a clean export; grouping, filter and budgets work, with no overflow, errors or external loads on 15 routes × 2 widths. Documentation contradicts the guardian verdict and cites a nonexistent owner exception (M2-5); grouping residue (M2-6). |
| **Uncapped** | **93** | |
| **Final** | **89** | Guardian BLOCKED cap (M2-7) pending the owner. **FAIL** |

## 6. Path to PASS

1. **Owner:** decide boa-intro and excluded-5 (supply copies, or accept the recorded limitation and amend R-MEDIA-1 with that authorization). Also answer the club-video question (G3).
2. **Builder:** fix M2-1 to M2-6. Summaries for multi-match guides should name the event and the number of matches and list several of them. Correct STATUS and report-75 wording about who authorized the exception. Then re-run the guardian gates and final gates 7–8.
