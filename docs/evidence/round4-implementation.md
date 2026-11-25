# Round four implementation and rating handoff

The inventory contains 241 local source entries. Since the previous rated revision, 184 entry files have changed. The nine newly read CMAS publications replace earlier access limitations. Readers can open each page locally in Reading and inspect its sources in Evidence.

| Finding | Implementation | Verification |
|---|---|---|
| R4-1 | Nine CMAS publications on citizenship, eligibility, commission governance, the referee course, referee responsibilities, referee standards, conduct, the corner and tie-breaks. Source editions, access and page locators are in the nine corresponding files in `content/entries/` and in `docs/evidence/wiki-retrieval.json`. `research/embedded-gaps.json`, README and provenance reflect the new totals. | `tests/embedded-coverage.test.ts` checks the nine editions and reconciles all 241 statuses. |
| R4-2 | Major sources were expanded with distinct rules, procedures, research findings, examples and editions. The 2023 submersion study, the stress echocardiography case report and AIS breath-hold recommendations gained specific findings. `docs/evidence/source-extents.json` records the page and item extents. `docs/evidence/short-source-review.json` records the source-specific reasons for retaining shorter entries. | The coverage suite checks extents, unavailable text, located sections, source relevance and duplicates. Guardian comparisons supplement the tests. |
| R4-3 | The corpus test rejects a copied sentence with the appended BOA attribution. A second regression catches repeated Québec club and pool names. | The fixtures in `tests/embedded-coverage.test.ts` check both the accepted originals and modified bodies. |
| R4-4 | Replaced commentary on reporting sources with the underlying subject in Hydro, Breier, NOVA, the Asian championship and French rules. Expanded panels in World and equipment use reader language. | Corpus vocabulary checks and the expanded-panel checks in `tests/embedded-wiki.spec.ts`. |
| R4-5 | Expanded world cards name the mapped venues and credit OpenStreetMap. | The browser suite opens the map source links and checks the labels. |
| C1 | Local search and category and library filters match normalized tokens in any order across titles, summaries and bodies. Title matches rank first. Empty states offer a way forward. | Browser tests exercise CMAS results, reordered accented words, empty results and filter persistence. |
| C2 | All 29 non-read entries explain the specific missing material in Reading. Evidence retains the retrieval details. | Corpus gap-language and access-reconciliation tests. |
| C3 | Former suppliers, publisher credits, product ranges and directory titles use subject names. | The titles, publisher and subcategory test and the generated search index. |
| C4 | Entries now give results, dates, prices, venues, broadcast details and rule decisions. Examples include CMAS results, FFESSM video, Spearmaster, the Tasmanian pennant, Anchor Sports, USOA and UWHNZ schools. | Coverage tests inspect products and programmes. Desktop and mobile tests open the corresponding facts in Reading. |
| C5 | The safety box appears on relevant training, skill and safety pages. The FAAS results gap identifies the regional podiums directly. | Browser tests check both safety-box inclusion and exclusion. |
| C6 | Supporting-note labels agree in number. The library link uses the internal-link treatment. Coaches can read diagram labels at a phone width of 390 pixels. The WA entry names its edition. | The embedded wiki suite checks both viewport sizes, diagram text, labels and the link. The content suite checks the WA edition. |

## Access and length

212 read, 22 partial, one restricted and six unavailable.

**Partial** — agm-2026, city-map, cmas-footage-2026, cmas-tv, faas-podiums, fall-2026-schedule, ffessm-vol0, flick-research, fpas-course, hydro-school-guide, instagram-profile, latest-social, leadership-2025, nationals-2026-report, philippines, science-apnea, science-co2, tournament-3v3-2026, treatise-fouls-en, treatise-fouls-es, treatise-fouls-fr, uha-videos.

**Restricted** — boa-intro.

**Unavailable** — bentfish, core-pucks, excluded-1, excluded-2, excluded-3, excluded-5.

For the 212 read entries, section prose ranges from 204 words at the minimum to a median of 265. There are 95 under 260 and 131 under 300. The coverage test also counts key facts and uses a Unicode word tokenizer. On that measure the minimum is 250, the median is 306, 16 are under 260 and 102 are under 300.

## Major sources and discrete items

The word column counts section paragraphs and bullets. The two discrete hockey items in larger publications are included to show how the applicable length floor was determined. For the French federal procedures, 47 pages belongs to the publicly read October 2026 successor. The original edition remains partial and its page count is unknown. The three treatises and the Hydro school book are paid works whose full text was unavailable.

| Entry | Pages | Container | Physical item pp. | Section words | Access |
|---|---:|---:|---|---:|---|
| atlantis-level2 | 6 | — | — | 716 | read |
| brazil-acre-study | 10 | — | — | 616 | read |
| cmas-antidoping-2026 | 66 | — | — | 1016 | read |
| cmas-citizenship-2025 | 11 | — | — | 616 | read |
| cmas-eligibility | 11 | — | — | 614 | read |
| cmas-internal-2024 | 14 | — | — | 678 | read |
| cmas-ref-course | 12 | — | — | 612 | read |
| cmas-rules-v13 | 53 | — | — | 1059 | read |
| cmas-tournament-v1 | 24 | — | — | 641 | read |
| fedas-spanish-historical | 48 | — | — | 953 | read |
| ffessm-guide | 111 | — | — | 1053 | read |
| ffessm-ie | 13 | — | — | 656 | read |
| ffessm-rifahs | 6 | — | — | 609 | read |
| ffessm-rules | 79 | — | — | 994 | read |
| ffessm-vol0 | 47 (October 2026 successor only, original unknown) | — | — | 930 | partial |
| ffessm-vol1 | 27 | — | — | 662 | read |
| ffessm-vol2 | 55 | — | — | 945 | read |
| fipsas-circular-2025-26 | 5 | 120 | 85–89 | 545 | read |
| fipsas-hockey | 24 | — | — | 658 | read |
| fpas-rules | 8 | — | — | 651 | read |
| france-directory-2023 | 18 | — | — | 636 | read |
| hydro-school-guide | 46 | — | — | 133 | partial |
| italian-manual | 84 | — | — | 1079 | read |
| nob-regulations | 20 | — | — | 619 | read |
| sauwhf-concussion-2024 | 11 | — | — | 634 | read |
| treatise-fouls-en | 80 | — | — | 130 | partial |
| treatise-fouls-es | 92 | — | — | 128 | partial |
| treatise-fouls-fr | 88 | — | — | 129 | partial |
| tuha-beginners | 16 | — | — | 624 | read |
| unbc-history | 2 | 313 | 180–181 | 225 | read |
| usoa-training | 16 | — | — | 643 | read |
| uwh-spums-2022 | 21 | — | — | 654 | read |
| wa-junior-coaches | 12 | — | — | 665 | read |
| wada-list | 26 (2026 Prohibited List) | — | — | 672 | read |
| wuha-l1-quickref | 10 | — | — | 611 | read |
| wuha-manual | 51 | — | — | 1073 | read |
| wuha-signals-course | 50 | — | — | 927 | read |
