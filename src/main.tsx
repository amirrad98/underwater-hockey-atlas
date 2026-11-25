import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Waves,
  Globe2,
  BookOpen,
  ArrowUpRight,
  Compass,
  Menu,
  X,
  ExternalLink,
  SlidersHorizontal,
  MapPin,
} from "lucide-react";
import { articles, resources, places, type Article } from "./data";
import { WorldMap } from "./WorldMap";
import "./style.css";
import { SiteSwitch, WikiBreadcrumbs, WikiSidebar } from "./wiki/Shell";
import "./wiki/wiki.css";
import { suppliers } from "./suppliers";
import { equipment } from "./equipment";
import { FormationBoard as Board, BoardPage } from "./playbook/Board";
import { DrillsPage } from "./playbook/Drills";

import { ArticleContents, ArticleSections, ArticlePractice, LessonSourceNotes, Glossary } from "./wiki/ArticleContent";
import { registerOffline } from "./offline";
import { ClubHome, ClubJoin, ClubTeam, ClubGalleryPage, ClubAbout } from "./ClubPage";
import { localClubAsset } from "./ClubMedia";
import { wikiCatalog, resolveArticleId } from "./wiki/catalog";
import type { CategoryId } from "./wiki/taxonomy";
import { entryHref, sourceForUrl, updateQuery } from "./wiki/navigation";
const Browse = React.lazy(()=>import("./wiki/Browse").then(m=>({default:m.Browse})));
const CategoryTiles = React.lazy(()=>import("./wiki/Browse").then(m=>({default:m.CategoryTiles})));
const WikiSearch = React.lazy(()=>import("./wiki/Browse").then(m=>({default:m.WikiSearch})));
import { earlierHref, earlierReferences } from "./wiki/earlier-references";
const EarlierReference = React.lazy(()=>import("./wiki/EarlierReference"));
const SourcePage = React.lazy(()=>import("./wiki/SourcePage"));
const link = (id: string) => `#/atlas/wiki/${id}`;
const clubNav = [
  ["", "Home"],
  ["join", "Join"],
  ["team", "Team"],
  ["gallery", "Gallery"],
  ["about", "About"],
];
const atlasSections = [
  ["", "Overview"],
  ["wiki", "Wiki"],
  ["board", "Board"],
  ["drills", "Drills"],
  ["world", "World"],
  ["resources", "Resources"],
  ["suppliers", "Suppliers"],
];
// Earlier releases served the atlas at the site root; keep those links working.
const legacyRoute = /^#\/(wiki|board|drills|glossary|world|resources|suppliers|search)(?=[/?]|$)/;
function currentHash() {
  const raw = location.hash;
  const next = !raw || raw === "#" || /^#\/club\/?$/.test(raw)
    ? "#/"
    : /^#\/(atlas\/)?wiki\/timber-whales\/?$/.test(raw)
      ? "#/about"
      : raw.replace(legacyRoute, "#/atlas/$1");
  if (next !== raw) history.replaceState(null, "", next);
  return next;
}
function App() {
  const [hash, setHash] = useState(currentHash);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!menu) return;
    document.querySelector<HTMLElement>("header > nav a")?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        document.querySelector<HTMLElement>(".menu")?.focus();
      }
    };
    addEventListener("keydown", closeOnEscape);
    return () => removeEventListener("keydown", closeOnEscape);
  }, [menu]);
  useEffect(() => {
    let previousPath = currentHash().split("?")[0];
    const f = () => {
      const nextHash = currentHash();
      setHash(nextHash);
      setMenu(false);
      if (nextHash.split("?")[0] !== previousPath) window.scrollTo(0, 0);
      previousPath = nextHash.split("?")[0];
    };
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  const path = hash.split("?")[0];
  useEffect(() => {
    document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
  }, [path]);
  const inAtlas = path === "#/atlas" || path.startsWith("#/atlas/");
  const atlasPath = inAtlas ? path.slice(8) : "";
  const [section, ...rest] = atlasPath.split("/");
  const sub = rest.length ? decodeURIComponent(rest.join("/")) : undefined;
  const hasSidebar = inAtlas;
  const focusMain = () => { setMenu(false); document.querySelector<HTMLElement>("main")?.focus(); };
  return (
    <>
      <a className="skip" href="#main" onClick={event => { event.preventDefault(); document.querySelector<HTMLElement>("main")?.focus(); }}>
        Skip to content
      </a>
      <header>
        <a className="brand" href="#/">
          <img src={localClubAsset("brand/horizontal-light.svg")} width={251} height={68} alt="UNBC TimberWhales" />
        </a>
        <div className="mode-container"><SiteSwitch wiki={inAtlas}/></div>
        <nav id="main-navigation" aria-label="Main navigation" className={menu ? "open" : ""}>
          {(inAtlas ? [["atlas/resources", "Library"], ["atlas/glossary", "Glossary"], ["atlas/world", "World map"]] : clubNav).map(([id, name]) => (
            <a key={id} onClick={focusMain} href={`#/${id}`} aria-current={path === `#/${id}` ? "page" : undefined}>{name}</a>
          ))}
          <a onClick={focusMain} href="#/atlas" aria-current={inAtlas ? "page" : undefined}>UWH Atlas</a>
        </nav>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-controls="main-navigation"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      {inAtlas && (
        <div className="atlas-bar">
        <nav className="subnav" aria-label="Atlas sections">
          <span>UWH ATLAS</span>
          {atlasSections.map(([id, name]) => (
            <a
              key={id}
              onClick={focusMain}
              href={id ? `#/atlas/${id}` : "#/atlas"}
              aria-current={(section === "glossary" ? "wiki" : section) === id ? "page" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <form
          className="header-search"
          onSubmit={(e) => {
            e.preventDefault();
            location.hash = `/atlas/search?q=${encodeURIComponent(query)}`;
          }}
        >
          <Search size={17} />
          <input
            aria-label="Search atlas and wiki"
            placeholder="Search the atlas"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd>↵</kbd>
        </form>
        </div>
      )}
      <div className={hasSidebar ? "wk-shell" : undefined}>
      {hasSidebar && <WikiSidebar path={path}/>}
      <main id="main" tabIndex={-1}>
        {inAtlas && <WikiBreadcrumbs section={section} sub={sub}/>}
        {path === "#/" ? (
          <ClubHome />
        ) : path === "#/join" ? (
          <ClubJoin />
        ) : path === "#/team" ? (
          <ClubTeam />
        ) : path === "#/gallery" ? (
          <ClubGalleryPage season={new URLSearchParams(hash.split("?")[1]).get("season")} />
        ) : path === "#/about" ? (
          <ClubAbout />
        ) : !inAtlas ? (
          <div className="page">
            <h1>Page not found</h1>
            <a href="#/">Return to the club home page</a>
          </div>
        ) : !section ? (
          <Atlas />
        ) : section === "wiki" ? (
          sub?.startsWith("source/") ? <React.Suspense fallback={<p>Loading source…</p>}><SourcePage key={path} id={sub.slice(7)} search={hash.split("?")[1] ?? ""}/></React.Suspense> : sub?.startsWith("category/") ? <React.Suspense fallback={<p>Loading category…</p>}><Browse category={sub.split("/")[1] as CategoryId} sub={sub.split("/")[2]} search={hash.split("?")[1] ?? ""}/></React.Suspense> : sub ? <ArticlePage key={path} id={sub} /> : <Wiki />
        ) : section === "board" ? (
          <BoardPage id={sub} />
        ) : section === "drills" ? (
          <DrillsPage key={path} id={sub} />
        ) : section === "glossary" ? (
          <Glossary id={sub} />
        ) : section === "world" && !sub ? (
          <World key={hash} initialPlace={new URLSearchParams(hash.split("?")[1]).get("place")} />
        ) : section === "resources" && sub?.startsWith("reference/") ? (
          <React.Suspense fallback={<p>Loading reference…</p>}><EarlierReference id={sub.slice(10)}/></React.Suspense>
        ) : section === "resources" && !sub ? (
          <><React.Suspense fallback={<p>Loading library…</p>}><Browse search={hash.split("?")[1] ?? ""}/></React.Suspense><Resources/></>
        ) : section === "suppliers" && !sub ? (
          <Suppliers />
        ) : section === "search" && !sub ? (
          <React.Suspense fallback={<p>Searching…</p>}><WikiSearch
            query={new URLSearchParams(hash.split("?")[1]).get("q") || ""}
          /></React.Suspense>
        ) : (
          <div className="page">
            <h1>Page not found</h1>
            <a href="#/atlas">Return to the atlas</a>
          </div>
        )}
      </main>
      </div>
      <footer>
        <a className="brand" href="#/">
          <img src={localClubAsset("brand/horizontal-dark.svg")} width={251} height={68} alt="UNBC TimberWhales" />
        </a>
        <div className="footer-tagline">
          <small>UNDERWATER HOCKEY / PRINCE GEORGE</small>
          <strong>Swim as one</strong>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <a href="#/join">Join a practice</a>
          <a href="#/team">Team</a>
          <a href="#/gallery">Gallery</a>
          <a href="#/about">About</a>
          <a href="#/atlas">UWH Atlas</a>
          <a href="mailto:timberwhales@unbc.ca">timberwhales@unbc.ca</a>
        </nav>
        <p className="footer-note">
          UNBC TimberWhales, Prince George, British Columbia. Atlas diagrams are original; sources stay in view.
        </p>
      </footer>
    </>
  );
}
function Atlas() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>
            A different
            <br />
            depth of play.
          </h1>
          <p>
            Six players. One puck. A whole new perspective.
            <br />
            Explore the game, understand the craft, and find
            <br className="desktop" /> your place in the underwater hockey
            world.
          </p>
          <div className="hero-actions">
            <a className="button aqua" href="#/atlas/wiki">
              Open the field guide <BookOpen size={17} />
            </a>
            <a className="text-link" href="#/atlas/world">
              Find your community <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="hero-foot">
            <span>01 — EXPLORE & UNDERSTAND</span>
            <span>FOUNDATION EDITION / 2026</span>
          </div>
        </div>
        <div className="hero-board">
          <Board />
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">CHOOSE YOUR DEPTH</div>
            <h2>Every way into the game.</h2>
          </div>
          <a className="text-link" href="#/atlas/wiki">
            All wiki articles <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="explore-grid">
          {[
            {
              id: "first-session",
              n: "01",
              title: "Start at the surface",
              sub: "NEW TO THE SPORT",
              body: "Your first session, the rhythm of the game, and what to bring.",
              icon: <Waves />,
            },
            {
              id: "puck-control",
              n: "02",
              title: "Develop your craft",
              sub: "SKILLS & TACTICS",
              body: "Puck control, support, positioning, and playing as a team.",
              icon: <Compass />,
            },
            {
              id: "equipment",
              n: "03",
              title: "Know your kit",
              sub: "EQUIPMENT GUIDE",
              body: "From mask to fins: understand the tools of the sport.",
              icon: <Equipment />,
            },
            {
              id: "rules",
              n: "04",
              title: "Understand the game",
              sub: "RULES & REFERENCE",
              body: "Official rules, local variations, and the difference between them.",
              icon: <BookOpen />,
            },
          ].map((c) => (
            <a href={link(c.id)} className="explore-card" key={c.id}>
              <div className="card-art">
                {c.icon}
                <span>{c.n}</span>
              </div>
              <small>{c.sub}</small>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="community">
        <div>
          <div className="eyebrow">THE GAME HAS NO SINGLE HOME</div>
          <h2>
            One sport.
            <br />A world of communities.
          </h2>
          <p>
            Meet the organizations and clubs keeping the puck moving. Start with
            our home-water spotlight in northern British Columbia.
          </p>
          <a className="button dark" href="#/atlas/world">
            Explore the world directory <Globe2 size={18} />
          </a>
        </div>
        <a className="club-feature" href="#/">
          <img className="club-mark" src={localClubAsset("brand/primary-light.svg")} width={134} height={85} alt="" />
          <div>
            <small>HOME CLUB / PRINCE GEORGE, CANADA</small>
            <h3>UNBC TimberWhales</h3>
            <p>A northern community with a story beneath the surface.</p>
            <span className="text-link">Meet the club</span>
          </div>
        </a>
      </section>
      <section className="section learning">
        <div>
          <div className="eyebrow">A LITTLE DIRECTION</div>
          <h2>Your first three dives.</h2>
          <p>A reading path for your first club session.</p>
        </div>
        {[
          [
            "first-session",
            "Get your bearings",
            "What to expect when you arrive.",
          ],
          [
            "equipment",
            "Meet the equipment",
            "Fit, function, and club guidance.",
          ],
          ["safety", "Play with care", "Supervision and safe participation."],
        ].map(([id, title, body], i) => (
          <a href={link(id)} key={id}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{body}</p>
          </a>
        ))}
      </section>
    </>
  );
}
function Equipment() {
  return (
    <svg viewBox="0 0 140 75" role="img" aria-label="Conceptual mask diagram">
      <path
        d="M15 20Q70 1 125 20L118 52Q100 69 82 49L70 33L58 49Q40 69 22 52Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M29 25L55 21L54 42Q40 59 29 43ZM85 21L111 25V43Q100 59 86 42Z"
        fill="currentColor"
        opacity=".16"
      />
    </svg>
  );
}
function PageHeading({
  tag,
  title,
  body,
}: {
  tag: string;
  title: string;
  body: string;
}) {
  return (
    <div className="page-heading">
      <div className="eyebrow">{tag}</div>
      <h1>{title}</h1>
      <p>{body}</p>
    </div>
  );
}
function ArticleCard({ a }: { a: Article }) {
  return (
    <a className="article-card" href={link(a.id)}>
      <small>{a.category}</small>
      <h3>
        {a.title}
        <ArrowUpRight size={18} />
      </h3>
      <p>{a.summary}</p>
      <span>{a.sourceIds.length} source references</span>
    </a>
  );
}
function Wiki() {
  const [cat, setCat] = useState("All");
  const [level, setLevel] = useState("All");
  return (
    <div className="page">
      <PageHeading
        tag="THE CONNECTED FIELD GUIDE"
        title="Knowledge worth diving into."
        body="Move from the visual atlas into the details. Official rules, coaching perspectives, and local knowledge keep their own context."
      />
      <React.Suspense fallback={null}><CategoryTiles/></React.Suspense>
      <div className="wiki-practice-banner"><a href="#/atlas/board">Walk through a tactical sequence <ArrowUpRight size={17} /></a><a href="#/atlas/drills">Find a drill to practise <ArrowUpRight size={17} /></a></div>
      <div className="chips" aria-label="Article categories">
        {["All", ...new Set(articles.map((a) => a.category))].map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="chips" aria-label="Reading level">{["All", "Newbie", "Intermediate"].map(item => <button key={item} aria-pressed={level === item} onClick={() => setLevel(item)}>{item === "All" ? "All reading levels" : item}</button>)}</div>
      <div className="article-grid">
        {articles
          .filter((a) => (cat === "All" || a.category === cat) && (level === "All" || a.readerLevel === level))
          .map((a) => (
            <ArticleCard key={a.id} a={a} />
          ))}
      </div>
      <section className="reading-paths"><h2>Follow a reading path</h2><div className="article-grid">{wikiCatalog.readingPaths.map(path => <div className="reading-path-card" key={path.id}><h3>{path.title}</h3><ol>{path.chapterIds.map(id => { const article = articles.find(item => item.id === resolveArticleId(id)); return article && <li key={id}><a href={link(article.id)}>{article.title}</a></li>; })}</ol></div>)}</div><a className="text-link" href="#/atlas/glossary">Explore the local concept glossary <ArrowUpRight size={17} /></a></section>
    </div>
  );
}
function EquipmentGuide() {
  return (
    <section className="equipment-guide">
      <div className="section-heading">
        <h2>The kit, piece by piece.</h2>
        <a className="text-link" href="#/atlas/suppliers">
          Find suppliers <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="equipment-grid">
        {equipment.map((e, i) => (
          <details key={e.item}>
            <summary>
              <span>0{i + 1}</span>
              <strong>{e.item}</strong>
              <small>{e.function}</small>
            </summary>
            <ul>
              {e.compare.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <a href="#/atlas/resources">Compare with original sources</a>
          </details>
        ))}
      </div>
      <p className="equipment-note">
        Original research checklist. Fit and preference do not establish
        competition compliance; consult the applicable rules and your club.
      </p>
    </section>
  );
}
function ArticlePage({ id }: { id: string }) {
  const a = articles.find((a) => a.id === resolveArticleId(id));
  if (!a)
    return (
      <div className="page">
        <h1>Article not found</h1>
        <a href="#/atlas/wiki">Browse the wiki</a>
      </div>
    );
  return (
    <div className="page article-page">
      <a className="breadcrumb" href="#/atlas/wiki">
        Wiki / {a.category}
      </a>
      <PageHeading tag={a.category} title={a.title} body={a.summary} />
      <div className="article-layout">
        <article>
          <ArticleContents article={a} />
          {id === "formations" && <Board compact />}
          {id === "equipment" && (
            <div className="equipment-panel">
              <Equipment />
              <span>Mask · conceptual equipment illustration</span>
            </div>
          )}
          {id === "equipment" && <EquipmentGuide />}
          <ArticleSections article={a} />
          <ArticlePractice article={a} />
          <section>
            <h2>Sources & further reading</h2>
            <details className="article-sources"><summary>Open {a.sourceIds.length} supporting source notes</summary>
            <LessonSourceNotes article={a} />
            <div className="source-list">
              {a.sourceIds.map((id) => {
                const s = resources.find((r) => r.id === id);
                return s ? <Source key={id} r={s} /> : null;
              })}
            </div>
            </details>
          </section>
        </article>
        <aside>
          <div className="eyebrow">KEEP EXPLORING</div>
          {a.related.map((id) => {
            const other = articles.find((x) => x.id === id);
            return other ? (
              <a key={id} href={link(id)}>
                {other.title}
                <ArrowUpRight size={16} />
              </a>
            ) : null;
          })}
          <p>
            Sources retain their own dates, jurisdictions and access conditions.
            Coaching diagrams are conceptual, not official rule illustrations.
          </p>
          <a href="#/atlas/resources">
            Full resource library <ExternalLink size={16} />
          </a>
        </aside>
      </div>
    </div>
  );
}
function Source({ r }: { r: (typeof resources)[number] }) {
  const entry = sourceForUrl(r.url);
  const local = entry ? entryHref(entry.id) : earlierReferences[r.id] ? earlierHref(r.id) : undefined;
  return (
    <div className="source" data-resource-id={r.id}>
      <div className="source-head">
        <span className="badge">{r.authority}</span>
        <span>
          {r.language} · {r.access}
        </span>
      </div>
      {local ? <a href={local}>{r.title} <ArrowUpRight size={15}/></a> : <a href={r.url} target="_blank" rel="noreferrer">{r.title} <ExternalLink size={15}/></a>}
      {local && <small><a href={r.url} target="_blank" rel="noreferrer">Publisher website ↗</a></small>}
      <p>{r.note}</p>
      <small>
        {r.publisher} · {r.status} · {r.date}
        {r.checkedAt && <> · Catalog review {r.checkedAt}</>}
      </small>
      <details className="source-context">
        <summary>Version, geography & reuse</summary>
        <dl>
          <dt>Version / edition</dt>
          <dd>{r.version || "See source; no single edition asserted"}</dd>
          <dt>Jurisdiction / geography</dt>
          <dd>{r.jurisdiction || "See source context"}</dd>
          <dt>Rights</dt>
          <dd>
            {r.rights ||
              "Link only. No permission to redistribute third-party media is assumed."}
          </dd>
        </dl>
      </details>
    </div>
  );
}
function Resources() {
  const params = new URLSearchParams(location.hash.split("?")[1]);
  const q = params.get("originalQuery") ?? "";
  const filters = Object.fromEntries(["topic","language","audience","authority","access"].map(key => [key, params.get("original-"+key) ?? ""]));
  const keys = [
    "topic",
    "language",
    "audience",
    "authority",
    "access",
  ] as const;
  const result = resources.filter(
    (r) =>
      (r.title + " " + r.note + " " + r.publisher)
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      keys.every((k) => !filters[k] || r[k] === filters[k]),
  );
  return (
    <div className="page">
      <h2>Original research catalogue</h2><p>Inspect the earlier catalogue records and filter by their original editorial labels.</p>
      <div className="filters">
        <label className="resource-search">
          <Search size={18} />
          <input
            aria-label="Search resources"
            placeholder="Search resources"
            value={q}
            onChange={(e) => updateQuery("originalQuery", e.target.value, true)}
          />
        </label>
        {keys.map((k) => (
          <label key={k}>
            {k[0].toUpperCase() + k.slice(1)}
            <select
              aria-label={k[0].toUpperCase() + k.slice(1)}
              value={filters[k] || ""}
              onChange={(e) => updateQuery("original-"+k, e.target.value)}
            >
              <option value="">All</option>
              {[...new Set(resources.map((r) => r[k]))].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="results-line">
        <span>{result.length} earlier catalogue summaries</span>
        <button
          onClick={() => {
            for (const key of keys) params.delete("original-"+key);
            params.delete("originalQuery");
            location.hash = "#/atlas/resources" + (params.size ? "?" + params : "");
          }}
        >
          Reset filters <SlidersHorizontal size={15} />
        </button>
      </div>
      <div className="resource-grid">
        {result.map((r) => (
          <Source key={r.id} r={r} />
        ))}
      </div>
      {!result.length && (
        <div className="empty">
          <h2>No matching resources</h2>
          <p>Try another term or reset your filters.</p>
        </div>
      )}
    </div>
  );
}
function World({initialPlace}: {initialPlace:string|null}) {
  const [view, setView] = useState("Map");
  const [selected, setSelected] = useState<string | null>(initialPlace);
  const [q, setQ] = useState("");
  const shown = places.filter((p) =>
    (p.name + " " + p.country + " " + p.region)
      .toLowerCase()
      .includes(q.toLowerCase()),
  );
  return (
    <div className="page">
      <PageHeading
        tag="PEOPLE & PLACES"
        title="Find your patch of blue."
        body="Explore national organizations, representative clubs and known venues. Each record keeps its coordinate precision and evidence; a marker is not a guarantee of a current session."
      />
      <div className="world-controls">
        <label className="resource-search">
          <Search size={18} />
          <input
            aria-label="Search places"
            placeholder="Search country or community"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <div className="segmented light">
          {["Map", "List"].map((v) => (
            <button
              key={v}
              aria-pressed={view === v}
              onClick={() => setView(v)}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      {view === "Map" && (
        <WorldMap places={shown} selected={selected} onSelect={setSelected} />
      )}
      <div className="results-line">{shown.length} directory entries</div>
      <div className="article-grid">
        {shown
          .sort((a, b) => Number(b.id === selected) - Number(a.id === selected))
          .map((p) => (
            <div
              key={p.id}
              className={`place-card ${p.id === selected ? "selected" : ""}`}
            >
              <small>
                <MapPin size={14} />
                {p.country} · {p.region}
              </small>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <span className="precision">{p.precision}</span>
              {p.sourceIds && (
                <details className="place-evidence">
                  <summary>Source evidence</summary>
                  {p.sourceIds.map((id) => {
                    const source = resources.find((r) => r.id === id);
                    return source ? (
                      <a
                        href={source.url}
                        key={id}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {source.title} · {source.status} · {source.date}
                      </a>
                    ) : null;
                  })}
                </details>
              )}
              <a href={p.url} target="_blank" rel="noreferrer">
                Visit organization <ExternalLink size={15} />
              </a>
            </div>
          ))}
      </div>
      {!shown.length && (
        <div className="empty">
          No matching places. Try a country or community name.
        </div>
      )}
    </div>
  );
}
function Suppliers() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState("");
  const result = suppliers.filter(
    (s) =>
      (s.name + " " + s.note).toLowerCase().includes(q.toLowerCase()) &&
      (!category || s.categories.includes(category)) &&
      (!country || s.country === country),
  );
  return (
    <div className="page">
      <PageHeading
        tag="EQUIPMENT SOURCES"
        title="Find the people behind the kit."
        body="An independent supplier directory. Compare gear categories and location, then confirm suitability and availability directly with the supplier."
      />
      <div className="filters">
        <label className="resource-search">
          <Search size={18} />
          <input
            aria-label="Search suppliers"
            placeholder="Search suppliers"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <label>
          Gear category
          <select
            aria-label="Gear category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {[...new Set(suppliers.flatMap((s) => s.categories))]
              .sort()
              .map((c) => (
                <option key={c}>{c}</option>
              ))}
          </select>
        </label>
        <label>
          Country
          <select
            aria-label="Supplier country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="">All countries</option>
            {[...new Set(suppliers.map((s) => s.country))].sort().map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="results-line">
        <span>{result.length} suppliers</span>
        <button
          onClick={() => {
            setQ("");
            setCategory("");
            setCountry("");
          }}
        >
          Reset filters
        </button>
      </div>
      <div className="resource-grid">
        {result.map((s) => (
          <div className="source supplier" key={s.id}>
            <div className="source-head">{s.country}</div>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.name}
            </a>
            <p>{s.note}</p>
            <div className="gear-tags">
              {s.categories.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <dl>
              <dt>Canada shipping</dt>
              <dd>
                {s.canadaShipping || "Unknown — confirm with supplier"}
                <p className="shipping-evidence">{s.shippingEvidence}</p>
              </dd>
              <dt>Custom orders</dt>
              <dd>{s.customOrders || "Unknown"}</dd>
              <dt>Club orders</dt>
              <dd>{s.clubOrders || "Unknown"}</dd>
            </dl>
          </div>
        ))}
      </div>
      {!result.length && (
        <div className="empty">
          <h2>
            {suppliers.length
              ? "No matching suppliers"
              : "Supplier verification in progress"}
          </h2>
          <p>
            {suppliers.length
              ? "Try another category or country."
              : "The directory will open with checked supplier records. Shipping, custom orders and club terms remain unknown unless a source states them."}
          </p>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

registerOffline();
