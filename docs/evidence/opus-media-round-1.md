# Opus rater scorecard: source media round 1 (candidate d17fa6d)

Rater: Claude Opus. Date: 2026-11-26. Rubric: docs/PLANS.md, Source media amendment: V1 30, I1 20, R1 20, A1 10, T1 20.
Caps:
- unlicensed, hotlinked or traced image: ≤ 69;
- failing command: ≤ 69;
- video found but neither embedded nor justified: ≤ 89;
- unresolved guardian FAIL or BLOCKED: ≤ 89.

**Score: 85 / 100. Verdict: FAIL (< 90).** The guardian cap (≤ 89, report 59 BLOCKED) also applies, but the score is below the cap.

## 1. Validation (rater's clean run)

The rater exported `git archive d17fa6d` to the 6 GB RAM volume `/Volumes/OpusRate`, with TMPDIR and the npm cache on that volume.

| Command | Result |
|---|---|
| `npm ci` | exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 65 pass, 0 fail |
| `npm run build` | exit 0; 241 entry chunks precached; 281,618 gzip bytes (limit 379,203) |
| `npm run test:ui` | 139 passed, 1 skipped (pre-existing) |
| `npm run test:offline` | 10 passed |

## 2. Rights check of every added image (R1)

Each of the 7 Wikimedia Commons files was opened on Commons, and each local WebP was viewed.

| File | Commons licence | Credit | Alt text vs image |
|---|---|---|---|
| atlantis-strike/approach.webp | Public domain (PD-USGov-Military); photographer per EXIF NyxoLyno Cangemi, USCG | matches | accurate (no puck is visible, so it does not show a player "approaching the puck") |
| breier/fins-and-grips.webp | CC BY-SA 4.0 | Helmardine | accurate |
| chicago-drills/contested-puck.webp | CC BY-SA 3.0 / GFDL | DavidUnderwater | matches description |
| club-gear/kit.webp | CC BY-SA 3.0 / GFDL | DavidUnderwater | matches description |
| italian-manual/player-equipment.webp | CC BY-SA 3.0 / GFDL | DavidUnderwater | accurate (7 callouts) |
| tuha-beginners/mask.webp | CC BY-SA 3.0 | Robliscoe | matches description |
| tuha-equipment/glove-stick-puck.webp | CC BY-SA 3.0 / GFDL | Sea-dragons | accurate |

- No file is flagged for deletion or as a copyright violation.
- The 39 club stills and portraits are covered by public/club/RIGHTS.txt (27 gallery stills and 12 portraits).
- No rendered page loaded an image or other resource from a third-party host (desktop and phone walk of 18 routes).
- The ≤ 69 cap does not apply.

## 3. Video sample against the sources (V1)

The rater opened the sources in Chromium and compared the ledger's YouTube IDs with the rendered page:

| Entry | Matched |
|---|---|
| chicago-drills | 10/10 |
| atlantis-strike | 2/2 |
| atlantis-flick | 3/3 |
| dorsal | 3/3 |
| city-aquatics | 1/1 |
| wuha-l1-course | 20/20 |
| tuha-training | 7/7 |
| chicago | 21, from the referee playlist the club page links; the playlist link was confirmed |

Related placements are relevant. The flick, pass and curl programmes sit on puck-control, passing, passing-lane, the matching drills and individual technique. The rules article de-duplicates the shared WUHA and Chicago referee programmes to 21 unique cards.

## 4. Findings (each costs points below)

| ID | Dim | Finding | Evidence |
|---|---|---|---|
| M1-1 | V1, I1 | **30 sources were not inspected, although a path existed for most of them.** Each of 18 previously read entries failed with the same URL retried 4–6 times: cmas-hockey, cmas-results, cmas-europe, cmas-asia, cmas-africa, cmas-america, cmas-america-2024, cmas-oceania, cmas-calendar, cmas-clean-sport, cmas-regulations, tssf-hockey, tssf-coaching, act-facility, greenway-geocode, sa-gear, wa-junior-coaches and fipsas-circular-2025-26. The failures were 403, "Bot Verification", "Just a moment" and a DNS error. The Internet Archive holds 2026 snapshots: cmas.org/hockey on 2026-09-05 and tssf.gov.tr/sualti-hokeyi on 2026-09-06. No archived or alternative copy was tried, and the ledger contains no `web.archive.org` attempt. Report 59 therefore called BLOCKED for work that is not blocked. | ledger `attempts`; `archive.org/wayback/available` |
| M1-2 | A1 | **The "title only" summaries overstate what is known.** 217 of 377 distinct programmes say only the title is known: 127 "identified by its broadcast title only" and 90 "Only the programme title is confirmed". The rater checked a random 10 against YouTube's public descriptions. 6 had usable content, such as push-pull practice, a development games session for members with under 2 years' experience, goal clips from 20180515, a 4.5 m Queenstown pool, and a SEA Games try-out by a visitor. The other 4 were genuinely only boilerplate (UWH NEWS). The brief required summaries from the public description. | sample IDs MTIWlqqpIKw, AhpAhXNYsPs, SKtATRlnhfA, 58n0ltknukw, 77cvG8BWt5w, lGLqFkOdkKo |
| M1-3 | R1, I1 | **Supplementary Commons images look like source images.** The Breier retailer page shows a Technisub fin photograph, and the Italian manual page shows a Commons drawing. Neither page says the image is not from that source, and the link reads "Image source" without naming Wikimedia Commons. A reader would attribute the Technisub fins to Breier and the drawing to the manual. The Coast Guard photograph on atlantis-strike shows no puck. | walk text: `_atlas_wiki_source_breier_1440.txt` lines 38–43 |
| M1-4 | A1 | **Caption and ledger wording errors.** 12 roster captions end in a double period ("labeled Naomi C.."). Refused GoPro photographs are titled "Illustration accompanying …". | media-pages.json 85–96; ledger act-club |
| M1-5 | T1 | **Two pages are walls of video cards.** The Match broadcasts category has 289 cards (51,000 px at 1440, 74,000 px at 390), and UWH NEWS has 232 cards (49,000 / 65,000 px). 127 cards repeat the same sentence. A title filter exists, but there is no grouping by season, event or competition and no paging. | walk |
| M1-6 | process | Final gates 7–8 are BLOCKED (report 59), so the guardian cap ≤ 89 applies. | report 59 |

## 5. Scores

| Dim | Score | Justification |
|---|---:|---|
| V1 Video coverage | 26 / 30 | 211 of 241 sources inspected and the sample complete; related placements relevant. 30 sources (12 %) uninspected despite an available path (M1-1). |
| I1 Image coverage | 16 / 20 | All 7 reusable Commons files and the permitted club files are included; the ledger lists every entry. 30 entries are uninspected (M1-1), and supplementary images are placed without context, including a misleading fin image on a retailer (M1-3). |
| R1 Rights & attribution | 18 / 20 | Every licence and credit verified, with no unlicensed or hotlinked image. Supplementary images are not marked as not from the source, and the "Image source" label hides Commons (M1-3). |
| A1 Accuracy | 6 / 10 | Alt text accurate on all 7 new files. 57 % of programmes have title-only summaries, and 6 of 10 sampled had public descriptions available (M1-2); caption typos (M1-4). |
| T1 Technical | 19 / 20 | All six commands pass from a clean export; tests, budgets, local-only images and axe tests pass; no overflow or page errors. Video-wall pages (M1-5). |
| **Total** | **85** | Guardian BLOCKED cap ≤ 89 (not binding). **FAIL** |

## 6. Required for the next round

1. **M1-1:** for each of the 30 gaps, try an archived copy (Internet Archive, latest 2025–2026 snapshot) or another official copy of the same document. Record the snapshot URL and date as an "equivalent body", inventory its media, and embed or refuse as usual. Leave only genuinely unreachable entries (no snapshot, login-only) as gaps, with the snapshot query recorded, and take them to the owner as a decision rather than calling the work BLOCKED.
2. **M1-2:** fetch each YouTube or Vimeo programme's public description (watch page or oEmbed plus the description), and summarise it where it has content. Keep "title only" only where the description is empty or boilerplate. Add a test that a "title only" claim matches a recorded empty or boilerplate description.
3. **M1-3:** label each supplementary image, for example "Supplementary illustration from Wikimedia Commons, not from this source". Name Commons in the link. Move the Technisub fin photograph off the Breier retailer page, or say plainly that it shows another brand. Use the Coast Guard caption without implying a puck.
4. **M1-4:** fix the double periods and the misleading ledger titles.
5. **M1-5:** group large video sets by event or season, with headings or disclosures, and keep the filter.
6. Re-run guardian gates for the changed scope, then gates 7–8. Hand off for rating only after PASS.
