# Round 3 implementation and rating handoff

This report concerns the provisional rating candidate on `feat/embedded-wiki`. The independent Opus score and final gates are separate decisions.

## Finding evidence

| Finding | Changes | Verification |
|---|---|---|
| R3-1 | 53 documents and courses marked major in `content/entries/`, with known extents and located main sections. French volume 2 and the WA 2.3 junior guide recovered. | `tests/embedded-coverage.test.ts` requires each ID, located facts and 600 section-body words. See `docs/VERIFICATION.md` for the extent reconciliation. |
| R3-2 | Attributed Chicago and Wellington teaching notes. Every FFESSM and UWH News stream has its own event, day, format, court or programme context. | `docs/evidence/wiki-media.json`; video membership, distinct notes, teaching context, federation feed and youth-format tests in `tests/embedded-coverage.test.ts`. |
| R3-3 | Canonical destination names in club links, wiki navigation, breadcrumbs, headings and article lists. | `src/main.tsx`, `src/wiki/Shell.tsx`, `src/ClubPage.tsx`; site-wide destination and title tests in `tests/embedded-wiki.spec.ts`. |
| R3-4 | The Australian beginner FAQ joins Learn. The Brazilian and Stirling sources introduce the sport and equipment to beginners. | `docs/DECISIONS.md`, corresponding entry JSON, beginner membership test in `tests/embedded-coverage.test.ts`. |
| R3-5 | Replaced commentary in source headings, summaries, paragraphs and facts, including Blake, Bentfish, NZ refereeing and UNBC history. | Corpus phrase cap and source-specific B4 tests in `tests/embedded-coverage.test.ts`; opened sources and library cards in `tests/embedded-wiki.spec.ts`. |
| R3-6 | Printed June 2024 equipment sheet; 2025 and 2026 French amendment tables distinguished; five cycling apneas with the face immersed and the abstract’s conclusions. | `content/entries/{cmas-equipment-download,ffessm-vol0,science-apnea}.json`; primary-context assertions in `tests/embedded-coverage.test.ts`. |
| R3-7 | Coverage checks section prose against entry-specific terms drawn from its own records and fact locators. | `tests/fixtures/unrelated-hockey-prose.json`; BOA fluent-prose mutation and disabled-predicate control in `docs/VERIFICATION.md`. |
| R3-8 | Category introductions link to specific collections. Practice cards label Purpose, Format, Players, Equipment, Watch for and Adjust. | `src/wiki/Browse.tsx`, `src/wiki/ResearchView.tsx`, collection interaction and practice field assertions in `tests/embedded-wiki.spec.ts`. |
| R3-9 | Removed internal source-collection and research language from Reading, including cards and the history article. | `content/entries/`, `src/data.ts`, `src/wiki/`; expanded reader and affected card tests. |
| B1 | World map gives readers the location and its precision. NOVA identifies UBC Aquatic Centre. | `src/main.tsx`; 57 expanded directory cards, linked local sources, dates and status-term assertions in the UI suite. |
| B2 | The Atlantis support page has one subject title. Its edition mismatch is described in the limitations section. | `content/entries/atlantis-support.json`, generated `src/wiki/source-index.json`; corpus title and navigation assertions. |
| B3 | All entries and reader routes are checked for internal research terms including the variants demonstrated at gate 6. Evidence views retain original source records. | `tests/embedded-coverage.test.ts` and `tests/embedded-wiki.spec.ts`, including six direct Reading pages plus matching library cards at both widths. |
| B4 | Compared all 180 original short reads with their sources, recorded decisions and individual reasons for every remaining short read. Removed repetitive expansions. | `docs/evidence/short-source-review.json`, corrected cohort and ten shortest in `docs/STATUS.md`; reason coverage and substantive source-specific regression assertions. |

## Read-page lengths

Whitespace-delimited words in section paragraphs and bullets, excluding headings, summaries and key facts.

| Candidate | Read | Minimum | Median | Under 260 |
|---|---:|---:|---:|---:|
| ae0bf30 | 201 | 226 | 246 | 180 |
| Round 3 | 203 | 221 | 295 | 60 |

## Major articles

| Entry | Body words | Entry | Body words |
|---|---:|---|---:|
| ais-breathhold | 613 | atlantis | 617 |
| atlantis-132 | 620 | atlantis-level2 | 716 |
| auf-breath-hold-statement | 614 | aufq-concussion-2024 | 614 |
| berlin-technique | 619 | boa-rules | 686 |
| brazil-acre-study | 600 | chicago-drills | 616 |
| cmas-antidoping-2026 | 654 | cmas-clean-education | 600 |
| cmas-ref-code-2025 | 634 | cmas-rules-v13 | 737 |
| cmas-tournament-v1 | 641 | czech-library | 626 |
| fedas-spanish-historical | 611 | ffessm-guide | 649 |
| ffessm-ie | 656 | ffessm-ref-training | 617 |
| ffessm-rifahs | 609 | ffessm-rules | 716 |
| ffessm-vol0 | 609 | ffessm-vol1 | 677 |
| ffessm-vol2 | 618 | fipsas-circular-2025-26 | 618 |
| fipsas-hockey | 658 | fpas-course | 614 |
| fpas-rules | 651 | italian-manual | 689 |
| nob-regulations | 636 | nz-concussion-2019 | 625 |
| quebec-instructors | 610 | sauwhf-concussion-2024 | 618 |
| science-hemoptysis | 603 | science-submersion | 616 |
| sfuwh-formations | 615 | singapore-constitution | 647 |
| tssf-coaching | 605 | tuha-beginners | 624 |
| tuha-training | 618 | usoa-training | 709 |
| uwh-injury-study-2024 | 635 | uwh-spums-2022 | 616 |
| uwh-submersion-study-2023 | 603 | uwhref-l3-assessment | 620 |
| wa-junior-coaches | 665 | wada-list | 628 |
| wuha-l1-course | 618 | wuha-l1-quickref | 621 |
| wuha-l1-standard | 608 | wuha-manual | 690 |
| wuha-signals-course | 667 |  |  |

## Access

301 underlying records resolve to 241 local source articles. The recovered sources are `ffessm-vol2` and `wa-junior-coaches`. Dates, original links, alternative sources and individual reasons are in `research/embedded-gaps.json` and each article’s Evidence view.

**Partial (23)** agm-2026, city-map, cmas-footage-2026, cmas-ref-code-2025, cmas-tv, faas-podiums, fall-2026-schedule, ffessm-vol0, flick-research, fpas-course, hydro-school-guide, instagram-profile, latest-social, leadership-2025, nationals-2026-report, philippines, science-apnea, science-co2, tournament-3v3-2026, treatise-fouls-en, treatise-fouls-es, treatise-fouls-fr, uha-videos.

**Restricted (9)** boa-intro, cmas-citizenship-2025, cmas-corner, cmas-eligibility, cmas-internal-2024, cmas-ref-course, cmas-ref-overview, cmas-ref-standards, cmas-tiebreak-2023.

**Unavailable (6)** bentfish, core-pucks, excluded-1, excluded-2, excluded-3, excluded-5.

## Local implementation history

The following is the output of `git log --oneline ae0bf30..HEAD` immediately before adding the administrative guardian-report commit.

```text
e8ffc61 B3 Replaced the old history publication instructions with the first two-against-two trial and visiting clubs
faaef93 B4 Replaced repeated expansion paragraphs with located material and removed six exhausted additions
d03c190 B3 Extended the vocabulary checks to research and citation instructions in facts, article paragraphs and rendered library cards
154019f R3-5 Replaced citation directions with details about the memorial award, tournament rules, equipment orders and club sessions
e869063 R3-9 Rewrote the Bentfish summary and facts so its library card and Reading page explain the British supplier and Canadian acquisition
6f50650 R3-1 Recovered the 12-page WA junior coaching guide and added it to the required major corpus at 665 words
87b384d R3-2 Identified all six French federation broadcasts and all thirty UWH News programmes by event and feed
fea0fab Record independent correction-plan readiness pass
744958a Record independent gate 6 findings and specify PG-R3-03 through PG-R3-06
84f13ab R3-walk Walked all twenty route types at both widths and repaired the article bodies and public labels
fcc3caf R3-5 Replaced remaining editorial explanations in summaries and source articles during the expanded route walk
c359f0e R3-walk WIP align tool headings and clarify club and supplier details
63d1b45 B4 Recorded the full short-source comparison and tested individual reasons for all 54 remaining short read pages
d53c332 R3-1 Covered 52 major sources with located section prose and enforced both word counts
04f2380 R3-1 WIP Expanded additional rulebooks, studies, federation policies and coaching guides
e43da5c R3-1 WIP Extended tournament qualification, referee assessment, Singapore governance and player welfare articles using located primary documents
d130c75 B4 WIP Added championship placings, club routes, equipment comparisons and registration details
8ad1e53 B4 WIP Expanded regional directories, club programmes and supplier pages with details from the publishers
c89e7a6 R3-3 Aligned article filters with public category names and made club card titles individually accessible
2270634 R3-5 Replace editorial commentary with programme details and source observations
6d0844a R3-1 WIP Cover all sixteen named major documents with located section prose
2019748 R3-1 WIP cover sixteen named guides and recover full French volume two
7ae2d42 R3-1 WIP deepen eight federation and coaching sources
020052a B3 Remove internal research vocabulary from reader text
8ba08b3 Record guardian pass on amended B4 scope
0a0515e Update B4 source inspection threshold and evidence requirements
3b165ea Record the corrected B4 length rule for round 3
81642cc R3-9 Rewrite internal catalogue references across the library and source pages
87ed591 R3-3 Use the destination name on club and wiki links
1ec84de R3-2 Explain video topics with publisher teaching notes
7adf3d4 R3-8 Link each collection from its subject introduction and label the six practice fields
16b96b3 R3-7 Reject fluent hockey filler that misses the source
ad8a521 B1 Explain world map positions in reader language
939b60e B2 Identify the Atlantis support lesson by its subject
015ec7f R3-4 Place the Australian FAQ with first sessions and name the Brazilian and Stirling guides for what they teach
5880df9 R3-6 Correct equipment edition, amendment history and study protocol
d988d43 Record independent round three implementation readiness verdict
55073d0 Trace supervising audit B1–B4 and per-finding checkpoints
c7f9a94 Record supervising-audit findings B1-B4 for round 3
dfb50b3 Specify all 40 route observations and isolate source-relevance assertion
334fbda Plan round three source, navigation and reader audits
```
