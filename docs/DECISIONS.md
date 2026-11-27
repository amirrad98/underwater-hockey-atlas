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

