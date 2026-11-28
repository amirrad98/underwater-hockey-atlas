import { orderNotes } from './wiki/supplier-order-notes';
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  ArrowUpRight,
  Menu,
  X,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { articles, articleTitle, resources, places, type Article } from "./data";
import { WorldMap } from "./WorldMap";
import "./style.css";
import { wikiTools, SiteSwitch, WikiBreadcrumbs, WikiSidebar } from "./wiki/Shell";
import "./wiki/wiki.css";
import { suppliers } from "./suppliers";
import { equipment } from "./equipment";
import { FormationBoard as Board, BoardPage } from "./playbook/Board";
import { DrillsPage } from "./playbook/Drills";

import { ArticleContents, ArticleSections, ArticlePractice, LessonSourceNotes, Glossary } from "./wiki/ArticleContent";
import { registerOffline } from "./offline";
import { ClubHome, ClubJoin, ClubTeam, ClubGalleryPage, ClubAbout } from "./ClubPage";
import { readingDate } from "./wiki/date";
import { localClubAsset } from "./ClubMedia";
import { wikiCatalog, resolveArticleId } from "./wiki/catalog";
import { taxonomy, type CategoryId } from "./wiki/taxonomy";
import { articleCategory, entryHref, sourceByRecord, sourceForUrl } from "./wiki/navigation";
const Browse = React.lazy(()=>import("./wiki/Browse").then(m=>({default:m.Browse})));
const CategoryTiles = React.lazy(()=>import("./wiki/Browse").then(m=>({default:m.CategoryTiles})));
const WikiSearch = React.lazy(()=>import("./wiki/Browse").then(m=>({default:m.WikiSearch})));
import { earlierHref, earlierReferences } from "./wiki/earlier-references";
const EarlierReference = React.lazy(()=>import("./wiki/EarlierReference"));
const PageMedia = React.lazy(()=>import('./wiki/PageMedia'));
const SourcePage = React.lazy(()=>import("./wiki/SourcePage"));
const Whiteboard = React.lazy(()=>import("./whiteboard/Whiteboard"));
const link = (id: string) => `#/atlas/wiki/${id}`;
const clubNav = [

  ["join", "Join"],
  ["team", "Team"],
  ["gallery", "Gallery"],
  ["about", "About"],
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
  const collection = new URLSearchParams(hash.split("?")[1]).get("collection");
  const mediaRoute = collection && path.startsWith("#/atlas/wiki/category/") ? path + "?collection=" + encodeURIComponent(collection) : path;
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
        <a className="brand" aria-label="TimberWhales club" href="#/">
          <img src={localClubAsset("brand/horizontal-light.svg")} width={251} height={68} alt="UNBC TimberWhales" />
        </a>
        <div className="mode-container"><SiteSwitch wiki={inAtlas}/></div>
        {!inAtlas && <><nav id="main-navigation" aria-label="Main navigation" className={menu ? "open" : ""}>
          {clubNav.map(([id, name]) => (
            <a key={id} onClick={focusMain} href={`#/${id}`} aria-current={path === `#/${id}` ? "page" : undefined}>{name}</a>
          ))}

        </nav>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-controls="main-navigation"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button></>}
      </header>
      {inAtlas && (
        <div className="atlas-bar">
        <form
          className="header-search"
          onSubmit={(e) => {
            e.preventDefault();
            location.hash = `/atlas/search?q=${encodeURIComponent(query)}`;
          }}
        >
          <Search size={17} />
          <input
            aria-label="Search UWH Wiki"
            placeholder="Search the wiki"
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
            <a href="#/">TimberWhales club</a>
          </div>
        ) : !section ? (
          <Atlas />
        ) : section === "wiki" ? (
          sub?.startsWith("source/") ? <React.Suspense fallback={<p>Loading source…</p>}><SourcePage key={path} id={sub.slice(7)} search={hash.split("?")[1] ?? ""}/></React.Suspense> : sub?.startsWith("category/") ? <React.Suspense fallback={<p>Loading category…</p>}><Browse category={sub.split("/")[1] as CategoryId} sub={sub.split("/")[2]} search={hash.split("?")[1] ?? ""}/></React.Suspense> : sub ? <ArticlePage key={path} id={sub} /> : <Wiki />
        ) : section === "board" ? (
          <BoardPage id={sub} />
        ) : section === "whiteboard" && !sub ? (
          <React.Suspense fallback={<p className="page">Loading the whiteboard…</p>}><Whiteboard /></React.Suspense>
        ) : section === "drills" ? (
          <DrillsPage key={path} id={sub} />
        ) : section === "glossary" ? (
          <Glossary id={sub} />
        ) : section === "world" && !sub ? (
          <World key={hash} initialPlace={new URLSearchParams(hash.split("?")[1]).get("place")} />
        ) : section === "resources" && sub?.startsWith("reference/") ? (
          <React.Suspense fallback={<p>Loading reference…</p>}><EarlierReference id={sub.slice(10)}/></React.Suspense>
        ) : section === "resources" && !sub ? (
          <React.Suspense fallback={<p>Loading library…</p>}><Browse search={hash.split("?")[1] ?? ""}/></React.Suspense>
        ) : section === "suppliers" && !sub ? (
          <Suppliers />
        ) : section === "search" && !sub ? (
          <React.Suspense fallback={<p>Searching…</p>}><WikiSearch
            query={new URLSearchParams(hash.split("?")[1]).get("q") || ""}
          /></React.Suspense>
        ) : (
          <div className="page">
            <h1>Page not found</h1>
            <a href="#/atlas">UWH Wiki</a>
          </div>
        )}
        {(inAtlas && !sub?.startsWith('source/') || ['#/about','#/join','#/gallery'].includes(path)) &&
          <React.Suspense fallback={null}><PageMedia key={mediaRoute} route={mediaRoute} /></React.Suspense>}
      </main>
      </div>
      <footer>
        <a className="brand" aria-label="TimberWhales club" href="#/">
          <img src={localClubAsset("brand/horizontal-dark.svg")} width={251} height={68} alt="UNBC TimberWhales" />
        </a>
        <div className="footer-tagline">
          <small>UNDERWATER HOCKEY / PRINCE GEORGE</small>
          <strong>Swim as one</strong>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <a href="#/join">Join</a>
          <a href="#/team">Team</a>
          <a href="#/gallery">Gallery</a>
          <a href="#/about">About</a>

          <a href="mailto:timberwhales@unbc.ca">timberwhales@unbc.ca</a>
        </nav>
        <p className="footer-note">
          UNBC TimberWhales, Prince George, British Columbia. UWH Wiki diagrams are original.
        </p>
      </footer>
    </>
  );
}
function Atlas() {
  return <article className="wk-page wk-home">
    <h1>UWH Wiki</h1>
    <p className="wk-intro">Learn to play, plan a practice or look up a referee’s decision. This field guide brings coaching lessons, rulebooks and club directories together with local accounts of each source.</p>
    <a className="button dark" href={link("first-session")}>{articleTitle("first-session")}</a>
    <section><h2>Explore by subject</h2><React.Suspense fallback={<p>Loading subjects…</p>}><CategoryTiles/></React.Suspense></section>
    <section><h2>Featured reading</h2><ul className="wk-item-list">
      <li><a href={link("passing")}>{articleTitle("passing")}</a></li>
      <li><a href={entryHref("cmas-rules-v13")}>International rules of play, edition 13</a></li>
      <li><a href={entryHref("uwh-submersion-study-2023")}>How researchers measured player submersions</a></li>
    </ul></section>
    <section><h2>Practice and directory tools</h2><ul className="wk-item-list">
      {wikiTools.map(([path, title]) => <li key={path}><a href={"#/atlas/" + path}>{title}</a></li>)}
    </ul></section>
  </article>;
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
      <small>{taxonomy[articleCategory(a.category)]}</small>
      <h3>
        {a.title}
        <ArrowUpRight size={18} />
      </h3>
      <p>{a.summary}</p>
      <span>{a.sourceIds.length} source reference{a.sourceIds.length === 1 ? "" : "s"}</span>
    </a>
  );
}
function Wiki() {
  const [cat, setCat] = useState("All");
  const [level, setLevel] = useState("All");
  return (
    <div className="page">
      <PageHeading
        tag="UWH WIKI"
        title="Articles"
        body="Choose a subject or reading level to find lessons on playing, coaching and officiating."
      />
      <React.Suspense fallback={null}><CategoryTiles/></React.Suspense>
      <div className="wiki-practice-banner"><a href="#/atlas/board">Tactical board <ArrowUpRight size={17} /></a><a href="#/atlas/whiteboard">Coach whiteboard <ArrowUpRight size={17} /></a><a href="#/atlas/drills">Practice drills <ArrowUpRight size={17} /></a></div>
      <div className="chips" aria-label="Article categories">
        {["All", ...new Set(articles.map((a) => taxonomy[articleCategory(a.category)]))].map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="chips" aria-label="Reading level">{["All", "Newbie", "Intermediate"].map(item => <button key={item} aria-pressed={level === item} onClick={() => setLevel(item)}>{item === "All" ? "All reading levels" : item}</button>)}</div>
      <div className="article-grid">
        {articles
          .filter((a) => (cat === "All" || taxonomy[articleCategory(a.category)] === cat) && (level === "All" || a.readerLevel === level))
          .map((a) => (
            <ArticleCard key={a.id} a={a} />
          ))}
      </div>
      <section className="reading-paths"><h2>Follow a reading path</h2><div className="article-grid">{wikiCatalog.readingPaths.map(path => <div className="reading-path-card" key={path.id}><h3>{path.title}</h3><ol>{path.chapterIds.map(id => { const article = articles.find(item => item.id === resolveArticleId(id)); return article && <li key={id}><a href={link(article.id)}>{article.title}</a></li>; })}</ol></div>)}</div><a className="text-link" href="#/atlas/glossary">Glossary <ArrowUpRight size={17} /></a></section>
    </div>
  );
}
function EquipmentGuide() {
  return (
    <section className="equipment-guide">
      <div className="section-heading">
        <h2>The kit, piece by piece.</h2>
        <a className="text-link" href="#/atlas/suppliers">
          Supplier directory <ArrowUpRight size={16} />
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
            <a href="#/atlas/resources">Source library</a>
          </details>
        ))}
      </div>
      <p className="equipment-note">
        Check fit with your club and use the event rulebook to confirm which equipment is permitted.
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
        <a href="#/atlas/wiki">Articles</a>
      </div>
    );
  return (
    <div className="page article-page">
      <PageHeading tag={taxonomy[articleCategory(a.category)]} title={a.title} body={a.summary} />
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
            <details className="article-sources"><summary>Open {a.sourceIds.length} supporting source note{a.sourceIds.length === 1 ? "" : "s"}</summary>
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
            Source library
          </a>
        </aside>
      </div>
    </div>
  );
}
function Source({ r }: { r: (typeof resources)[number] }) {
  const entry = sourceForUrl(r.url);
  const local = entry ? entryHref(entry.id) : earlierReferences[r.id] ? earlierHref(r.id) : undefined;
  return <div className="source" data-resource-id={r.id}>
    <a href={local ?? r.url}>{entry?.title ?? r.title}</a>
    <p>{entry?.publisher ?? r.publisher}</p>
  </div>;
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
        title="World map"
        body="Find national organisations, clubs and pools. Some markers show a city or suburb. Open a listing for venue details and contact the club before visiting."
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
                    const local = source && sourceForUrl(source.url);
                    return local ? (
                      <p key={id}><a href={entryHref(local.id)}>{local.title}</a> · {local.publisher} · Reviewed <time dateTime={local.checkedOn}>{readingDate(local.checkedOn)}</time></p>
                    ) : null;
                  })}
                </details>
              )}
              <a href={p.url} target="_blank" rel="noreferrer">
                {p.url === "#/" ? "TimberWhales club" : "Visit organization"} <ExternalLink size={15} />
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
// Retain original supplier descriptions in Evidence. These are the descriptions
// and order details that readers see when comparing suppliers.
function supplierText(text: string) {
  return text.replace("Catalog advertises", "The shop advertises")
    .replace("Detailed shipping-policy page returned a verification challenge.", "Confirm the shipping terms directly with the shop.")
    .replace(/(?:personal|player)-equipment catalog/g, "range of personal equipment")
    .replace("Australian specialist catalog with", "Australian specialist shop offering")
    .replace("Dedicated club catalog includes", "The club range includes");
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
        title="Supplier directory"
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
            <a href={entryHref(sourceByRecord.get("suppliers:suppliers:"+s.id)!.id)}>
              {s.name}
            </a>
            <p>{supplierText(s.note)}</p>
            <div className="gear-tags">
              {s.categories.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <dl>
              <dt>Canada shipping</dt>
              <dd>
                {s.canadaShipping === "Canada shipping not verified" ? "Contact the shop" : s.canadaShipping || "Contact the shop"}
                <p className="shipping-evidence">{orderNotes[s.id]?.delivery ?? supplierText(s.shippingEvidence)}</p>
              </dd>
              <dt>Custom orders</dt>
              <dd>{orderNotes[s.id]?.custom ?? supplierText(s.customOrders)}</dd>
              <dt>Club orders</dt>
              <dd>{orderNotes[s.id]?.club ?? supplierText(s.clubOrders)}</dd>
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
