# Decisions

## D-1 Switches (R-SWITCH-1, R-SWITCH-2), decided 2026-11-25 by the planner

1. **Club ↔ Wiki site switch in the header.** The site serves two audiences: people joining the
   TimberWhales club and people learning the sport. Today the wiki is a nav item ("UWH Atlas") among
   club links, so a reader inside the wiki loses wiki navigation when the header shows club items.
   A two-option segmented control ("TimberWhales club" / "UWH Wiki") makes the mode explicit and gives
   each mode its own navigation. Implement as a link pair with `aria-current` (it is navigation, not
   a form toggle): club mode goes to `#/`, wiki mode to `#/atlas`.
2. **Reading ↔ Evidence view on every entry.** The owner wants the content inside the site; the
   repository's provenance rules require that verification, rights and duplicate-catalog evidence
   stay inspectable. Putting all of that inline would bury the write-up. A toggle keeps Reading clean
   and Evidence complete. URL query `?view=evidence`; remembered per viewer in guarded localStorage.
3. No other switch is required. A light/dark theme switch is not required by the request; if added it
   must not break the brand kit tests.

## D-2 Taxonomy (R-NAV-1), decided 2026-11-25 by the planner

Derived from `research/uwh_atlas_wiki_architecture.md` "Main navigation", merged across catalogs.
Category ids are stable.

| id | Label | Holds |
|---|---|---|
| `learn` | Learn the game | introductions, first session, how play works, glossary, reading paths |
| `skills-coaching` | Skills & coaching | coaching manuals, technique, drills, tactics, sequences, formations, practice cards |
| `rules-refereeing` | Rules & refereeing | CMAS and national rulebooks, tournament regulations, referee courses, signals, interpretations |
| `safety-health` | Safety, health & clean sport | breath-hold safety, concussion, medical, welfare, safeguarding, anti-doping |
| `equipment` | Equipment & suppliers | equipment guidance, specifications, suppliers, DIY, not-included suppliers |
| `world` | World directory | international and continental bodies, national organizations, club finders, locations; subcategories by continent |
| `competition` | Competitions, results & video | calendars, championships, results archives, broadcasts and match footage |
| `clubs` | Running a club | club administration, development, insurance, recruitment, the TimberWhales profile and its sources |
| `history-science` | History & science | histories, research papers, studies, theses |

Placement rule: an entry goes where a reader would look first for what the source *is about*; tags
carry secondary topics. Every category with > 25 items has subcategories (e.g. `world` by continent,
`rules-refereeing` into rulebooks / referee education / national documents).

## D-3 Routes, decided 2026-11-25 by the planner

- Category landing: `#/atlas/wiki/category/<categoryId>[/<subcategoryId>]`
- Entry: `#/atlas/wiki/source/<entryId>` (`?view=evidence` for Evidence view)
- Library (all entries with filters): `#/atlas/resources` (existing route, now the filterable library)
- Existing routes unchanged: `#/atlas/wiki/<articleId>`, `#/atlas/board…`, `#/atlas/drills…`,
  `#/atlas/world`, `#/atlas/suppliers`, `#/atlas/glossary…`, `#/atlas/search?q=`, club routes, and
  legacy redirects. `category` and `source` are reserved and must not collide with article ids
  (tested).

### Reader navigation

The site-mode switch takes readers between TimberWhales club and UWH Wiki. Club navigation offers Join, Team, Gallery and About. Wiki navigation groups Articles, Source library, the nine subjects, the practice and directory tools, and Glossary in one sidebar. On small screens Browse wiki opens that same list. Breadcrumbs identify the current location. The shared search covers the full wiki.

### Controlled subjects

Learn the game groups introductions, first sessions, beginner FAQs and introductory courses. Multi-level coaching manuals belong with coach education. Geography follows the primary directory coverage. Turkey is listed with its European federation neighbours for this directory. The CMAS Americas register spans two continents and belongs with international directories. South America currently has one continent-specific source, Colombia’s federation. Its own landing preserves continent navigation as coverage grows.

- learn — Game introductions, First sessions and courses.
- rules-refereeing — International rulebooks and regulations, CMAS determinations and interpretations, National rules and documents, Referee education and assessment, Commentary.
- equipment — Former hockey suppliers, Club and pool equipment, Equipment guidance and specifications, Manufacturers, Suppliers.
- clubs — Governance and insurance, Participation and development, TimberWhales in Prince George.
- world — Africa, Asia, Europe, North America, Oceania, South America, International directories.
- competition — Events and results, Match broadcasts.
- skills-coaching — Individual technique, Team play and analysis, Coach education and manuals.
- safety-health — Breath-hold safety, Concussion and medical response, Clean sport, Club welfare and travel.
- history-science — History and development, Research studies.

The Brazilian federation’s CBPDS introduction belongs in Game introductions because it teaches the objective, six-player game and basic kit. Stirling’s FAQ belongs in First sessions and courses because it follows a newcomer from the swimming warm-up to a game and explains loan gear and trial sessions. Its glove-making video is supplementary. The Australian safety FAQ also belongs in First sessions and courses, where a newcomer can find its advice on goggles, supervision and breathing between turns. Its source page retains the safety notice.

### Match broadcasts and large video collections

Keep the individual programmes on Match broadcasts. A reader can search for a court, city or team across several publishers and open the recording directly. An index of source pages would require knowing which publisher carried the event. The complete source lists continue to serve readers who arrive from a federation, club or broadcaster entry.

For collections with 24 or more programmes, show counted event or season disclosures. Begin with the lists closed. A title search reveals the matching programmes in context. Within a group, place recordings with an editorial description before title-only listings, retaining the source order within each set.

The Rules & refereeing category and its selected rules collection also use collapsed topic groups. A reader can open the group for starts, scoring, infringements or officials, or search across the whole list. French broadcasts use their stated year, season or edition when available. The remaining French group names explicitly say that the season is unspecified.

## D-4 Direct video embeds, decided 2026-11-27 by the owner

Owner request (verbatim, 2026-11-27): "Can you embed the videos, frame-like YouTube frame, into the web instead of having a load video button?"

This owner decision reverses the click-to-load design of R-COV-6 and R-MEDIA-2. YouTube and Vimeo programmes now show their official player frame directly, using youtube-nocookie.com/embed or player.vimeo.com/video. Each frame is lazily loaded so that pages with hundreds of programmes do not load every player at once. Large sets also stay inside closed group disclosures. The planner accepts the consequence: once a frame scrolls into view, the reader's browser contacts the video provider without a click. The privacy-enhanced YouTube host is retained.

Instagram, Facebook and TikTok videos remain labelled "Watch on…" cards. These platforms offer no official player that works without loading their third-party scripts. The owner's 2026-11-26 decision also keeps the club's own reels and club-site videos as links.


## D-5 Coach whiteboard, decided 2026-11-27 by the owner

Owner request (verbatim, 2026-11-27): "Use Opus 5.5 High agents to build a coach coaching platform where a coach can show the formation and can switch players, pick players, and remove them. It should be interactive and they can use it for an iPad, something like a soccer coaching whiteboard. I want something like that but for this specific example that I'm going to attach."

The attached example is an owner-supplied diagram titled "1-3-2: Strike". The site does not ship, trace or copy that image and does not attribute the formation to any publisher. The court, glyphs, legend and default formation are drawn as original SVG after the example's layout.

Decisions taken by the builder to carry out the request (recorded 2026-11-28):

1. **A new page, not a change to the Tactical board.** The read-only step-through board at `#/atlas/board` keeps its scenarios and tests. The editable whiteboard lives at `#/atlas/whiteboard`, titled "Coach whiteboard", and is lazily loaded as its own chunk.
2. **Not to scale.** The court follows the proportions of the owner's example. No dimensions are stated, so no rule source is needed.
3. **Positions and players are separate.** A piece in the water has a position label (F, MM, ML, MR, BL, BR or none), a depth, a facing direction and an optional squad member. "Swap" exchanges the squad members of two pieces, or a water piece and a bench player. "Send to bench" removes the piece and puts its member on the bench. "Remove" takes the piece and its member off the board; the member stays in the squad list and can be returned to the bench.
4. **Reset keeps the squad.** Reset restores the 1-3-2 Strike layout and assigns the first six squad members, in list order, to F, MM, ML, MR, BL and BR; the rest go to the bench. Renamed squad members are not lost. Blank court empties the pool and drawings, places everyone on the bench and leaves the puck on the centre spot.
5. **Depth has a non-colour cue.** Each player glyph carries a letter badge (B bottom, M midwater, S surface) besides the legend colour. Opposition players are green and carry an "O" number label.
6. **Device storage only.** The current board and named boards stay in the viewer's browser (`localStorage`, guarded). Nothing is sent to a server. A board that cannot be read is ignored and the page starts from 1-3-2 Strike with a notice.
7. **Freehand pen.** Drawing a freehand line is a path-based gesture whose path is the content (WCAG 2.5.7 essential exception). Every other drag has a non-drag alternative: "Move to…" then tap a spot, arrow keys on a focused piece, tap-start/tap-end arrows, tapping a stroke with the eraser, and select-then-delete for arrows.
8. **Route-specific layout.** On the whiteboard route, at widths of 700 px and above, the footer is hidden and the page is sized to the viewport so that the board and its controls fit without page scrolling. On this route the wiki navigation collapses into the existing "Browse wiki" drawer at every width, giving the board the full width. Presentation mode hides the site header, wiki bar, navigation and breadcrumbs, asks the browser for full screen where allowed, and restores the previous layout on exit. (Revision 2 briefly kept the fixed column; report 93 required the original commitment, restored 2026-11-28.) After supervisor feedback on the part-1 captures (2026-11-28), the route also uses a compact header, hides the wiki search bar on this route only, puts the breadcrumb on the drawer-toggle row, and offers a Legend toggle; the exported image always includes the legend.

## D-6 Guardian model, decided 2026-11-28 by the owner

Owner instruction (verbatim, 2026-11-28, relayed by the supervising session): "just use opus 5.5 not gpt"

From report 101 onward every plan_guardian audit runs as a separate, fresh Claude Opus 5.5 agent: `delegate_task` with provider `claudeAgent`, model `claude-opus-5-5`, options effort `high` and fastMode `false`, role review, mode async. Its task tells it to read ~/.codex/agents/plan_guardian.toml and /Users/amiretminanrad/AGENTS.md and act as the plan guardian under exactly those instructions, on the stated scope, writing its report to docs/evidence/guardian/NN-<scope>.md with a PASS, FAIL or BLOCKED verdict and a header naming the model that ran the audit. The agent receives no builder reasoning, so the audit stays independent; the builder still never approves its own work, and the AGENTS.md verdict handling is unchanged. Reports 92–100, run on Codex gpt-6.2-astra, stand as they are. No Codex or GPT agent is started after this decision.

## D-7 Unfinished whiteboard published, decided 2026-11-30 by the owner

Owner instructions behind every publication (verbatim, 2026-11-30, implementation thread ed2aecb9):

| Ref change | Fast-forward | Owner instruction |
|---|---|---|
| `main` eef825e → 2fba9f3 (Milestone E) and new `origin/feat/coach-whiteboard` at f84bd64 | yes | "push the changes live", then the answer "Both of the above" to the choice between deploying the embedded wiki and backing up the whiteboard branch |
| `main` and `origin/feat/coach-whiteboard` → a667406 (part-5 whiteboard) | yes | "put it on live sirte", given after being told that Milestone W is unfinished (part 6 not built, report 108 FAIL, review 20 produced no report) |
| `main` and `origin/feat/coach-whiteboard` → f3690d4 (D-8 selection and plain text) | yes | "push it live" |

`feat/embedded-wiki` stays at 2fba9f3. Any later push of `main` or the branch needs a new recorded owner instruction.

The owner authorized publishing the coach whiteboard at `#/atlas/whiteboard` in its part-5 state. This is a publication decision only. Milestone W stays incomplete: no AC-W criterion or R-BOARD row changes status, no milestone-completion commit is made, and the remaining work (plan revision 18 review, part 6, gates 3–8) continues on `feat/coach-whiteboard`. Merging the branch into `main` publishes the plan and evidence documents as they stand.

## D-8 Selection and caption text, decided 2026-11-30 by the owner

Owner request (verbatim, 2026-11-30), with a screenshot of the selected ML piece showing the gold focus ring and blue dashed selection ring overlapping, and the white label boxes covering the rings: "make the player selection better, and no shadow behind the text"

1. **One selection mark.** A selected piece shows a single solid blue capsule with a light fill that hugs the swimmer and its badge and turns with it. The dashed ring is gone, and the keyboard focus ring is hidden while the piece is selected, so the two never overlap. The puck and bench members use the same solid style.
2. **Plain caption text.** Names, position labels, opposition numbers and bench names have no backing box, shadow or outline. This reverses the light backing added from the supervisor's part-2 feedback; text still keeps its clearance from glyphs, badges and the puck.

## D-9 Formation library, decided 2026-11-30 by the owner

Owner request (verbatim, 2026-11-30): "do some research that what formations other teams are using, and add it this system so the coach can make it and also can save it and make it from blank, and also choose from the library of formations"

Builder decisions:

1. **Which formations.** The six six-player shapes the research found in use: 1-3-2 (the existing Strike), 3-3, 2-3-1, 2-2-2, 3-2-1 and New Zealand's 2-1-2-1 "box". Short-handed fallbacks (1-3-1, 0-3-1) are left out because the library lays out six players. Coordinates are original teaching interpretations, attacking right.
2. **Applying keeps the people.** A formation moves pieces, not players: whoever is in the water stays in, empty spots come from the bench. Drawings belong to the old layout and are cleared; opposition and puck stay.
3. **Own formations are separate from saved boards.** A saved formation stores only the pool layout (positions, depths, facings, codes), so it can be applied to any squad. Saved boards keep working as before.
4. **New codes.** FL, FR, BC and SW cover the new shapes; S is already the surface badge, so the sweeper is SW.

## D-10 Formation library scope and caption background, decided 2026-11-30 by the owner

Asked after guardian report 109 (FAIL), with the owner's answers verbatim:

1. "No outside source shows any team playing 3-2-1 … What should happen to 3-2-1?" Answer: "Remove it (Recommended)". The library has five formations: 1-3-2: Strike, 3-3, 2-3-1, 2-2-2 and 2-1-2-1: Box. Coaches can still build a 3-2-1 from blank and save it.
2. "Court lines can run through a label … Should labels be kept clear of court lines?" Answer: "make the the background color pool blue color". Read as: the background behind label text is the pool's own blue (#F4FAFD inside the pool, the bench box white on the bench), opaque and unrounded, so a court line never shows through text while no box or shadow is visible against the pool. This keeps D-8 ("no shadow behind the text") and restores R-BOARD-20's "readable against court lines". If the owner meant a deeper blue for the whole pool, that is a separate change.
3. **Builder's reading of item 2, recorded as such (report 112, W112-2).** The owner's answer named only the pool blue. Two consequences are the builder's reading, not the owner's words: (a) where a caption crosses the pool outline or lies off the pool, its background outside the pool interior is white, the canvas colour (the outline itself is grey #7A858C), so that no pale blue box shows off the pool (D-8) and the outline does not show through text; where a caption crosses the outline this cuts a visible white gap into the grey outline under the text; (b) arrows and pen strokes under a caption are hidden in the same way as court lines, because the background is painted after them. The owner can overrule either.

## D-11 Read-only web-fetch agents, decided 2026-11-30 by the builder

This is the builder's decision, not the owner's; the owner can overrule it. R-BOARD-18 says only plan_guardian reviews are delegated. In implementation run 2 the Agent tool's built-in web-fetch type stands in for a missing WebFetch tool: it only reads public pages and returns a summary. Guardian report 110 (W110-2) ruled that only a plan amendment can say whether such use counts as delegation. The builder therefore allows read-only web-fetch agents that read public pages, in addition to plan_guardian reviews, on condition that each is listed in the part log with its purpose and thread position; any other agent still fails AC-W-18. Used twice so far, at thread positions 113 and 288, to read the formation sources for D-9.

## D-12 Rings above label backgrounds, decided 2026-11-30 by the builder

This is the builder's decision, not the owner's; the owner can overrule it. Guardian report 116 (W116-1) found that a caption's background (D-10) is painted after its piece's gold keyboard focus ring, cutting a straight-edged gap into it, and that a neighbouring piece's background can clip a selection highlight — the same kind of "label box over a ring" the owner rejected in D-8. Decision: every selection mark and focus ring is drawn in one layer painted after all pieces and captions, so no label background ever covers one. A ring may pass over a label's letters while its piece is focused or selected. The ring elements therefore move out of each piece's group into that top layer, one group per piece, tagged with the piece; whether a focus ring shows still follows its piece's keyboard focus (`:focus-visible`), and nothing else about the rings changes.
Amended after report 117: the top layer also holds each drawn arrow's focus line and selection line (W117-2). Because the rings leave their pieces' groups, CSS can no longer show a ring from its own group's `:focus-visible`; instead the page tracks the one piece or arrow that has keyboard focus (a focus event on an element matching `:focus-visible`, cleared on blur) and shows only that item's focus ring (W117-3). Rings keep `pointer-events: none`.
Amended after report 118 (W118-3): an arrow's selection line (wide, #1AA7E6 at 35 % opacity) and focus line (wide, gold at 55 % opacity) keep their colours and opacity, but because they are now in the top layer they are drawn over the arrow itself and over any player, badge and label the arrow crosses, instead of beneath later pieces and captions. A pointer down on empty water blurs the focused piece or arrow and clears the tracked keyboard focus, so no focus ring shows after a tap and arrow keys cannot move a piece that shows no ring (W118-5, report 119 note). The owner is told.
Amended after report 120: as before D-12, a selected item hides its own focus ring (only its selection mark shows); the arrow selection line carries `data-part="arrow-selection"`.
Amended after report 121: the taps that drop keyboard focus are pointer downs on empty water — inside the pool where no piece, puck, bench member or arrow is hit — with any tool; taps outside the pool (the canvas, bench area or legend) and taps on a piece, puck, bench member or arrow do not drop it (a tap on an item selects it as before).
Amended after report 122 (W122-1): the tap rule above is stated for the Move tool. With the Arrow, Pen or Eraser tool a tap does what that tool does (start an arrow, draw, erase), and focus follows from it: erasing a focused arrow removes it and its focus. The completion tests cover the Move-tool cases, including that a tap on a piece keeps keyboard focus off empty water.
Amended after report 123 (W123-2), the builder's decision, which the owner can overrule: the white part of a caption background covers only the grey outline band (out to its outer edge, 4 units beyond the pool rectangle); beyond the outline no background is drawn, because the white box there erased part of the board title. A caption line wholly beyond the outline therefore has no background.

## D-13 Formation library published unverified, decided 2026-11-30 by the owner

Owner instruction (verbatim, 2026-11-30, implementation thread ed2aecb9): "push it live", given after the builder reported that guardian review 36 (gates 3–6 re-check after report 123) had been sent and before its result; the review then stopped on the account's usage limit without a report. State at publication: last completed post-build verdict report 123 (FAIL); every report-123 finding fixed in 627ab91; the six default commands pass on a fresh clone of 627ab91 (STATUS). The owner authorises a fast-forward push of `main` and `origin/feat/coach-whiteboard` to the current branch head. This is a publication decision only: no R-FORM or R-BOARD row becomes VERIFIED, Milestone L stays open until a guardian PASS at gates 3–6, and Milestone W stays incomplete (part 6).
