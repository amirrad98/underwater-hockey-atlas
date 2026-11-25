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
