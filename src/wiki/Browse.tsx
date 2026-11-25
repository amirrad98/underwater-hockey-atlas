import topics from './topics.json' with { type: 'json' };
import { useState, useEffect, lazy, Suspense } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { taxonomy, introductions, type CategoryId } from './taxonomy';
import {
  sourceIndex,
  subSlug,
  entryHref,
  categoryHref,
  accessLabels,
  catalogNames,
  updateQuery,
  type SourceCard,
} from './navigation';
import { collections, collectionId } from './collections';
import { items, type WikiItem } from './items';
import { loadEntry } from './entries';
const Collections = lazy(() =>
  import('./ResearchView').then((m) => ({ default: m.Collections })),
);
function SourceTile({ source }: { source: SourceCard }) {
  return (
    <a className="wk-card" href={entryHref(source.id)} data-source={source.id}>
      <small>
        {taxonomy[source.category]} · {accessLabels[source.status]}
      </small>
      <strong>{source.title}</strong>
      <p>{source.summary}</p>
      <span>
        {source.publisher} <ArrowUpRight size={14} />
      </span>
    </a>
  );
}
function ItemGroups({ matches, category, scoped }: { matches: WikiItem[]; category?: CategoryId; scoped?: boolean }) {
  return [...new Set(matches.map(item => item.type))].map(type => {
    const typed = matches.filter(item => item.type === type);
    const groups = category ? [...new Set(typed.map(item => item.subcategory))] : [''];
    return (
      <section key={type} data-type={type}>
        <h2>{type} <small>{typed.length}</small></h2>
        {groups.map(group => (
          <div key={group}>
            {group && !scoped && group !== type && <h3>{group}</h3>}
            <ul className="wk-item-list">
              {typed.filter(item => !group || item.subcategory === group).map(item => (
                <li key={item.id}>
                  <a href={item.href}>{item.title}</a>
                  {!category && <> <small>{item.subcategory}</small></>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    );
  });
}
export function CategoryTiles() {
  return (
    <div className="wk-category-list">
      {Object.entries(taxonomy).map(([id, label]) => (
        <a key={id} aria-label={label} href={categoryHref(id)}>
          <BookOpen size={16} />
          <span><strong>{label}</strong><small>{sourceIndex.filter(source => source.category === id).length} sources</small><p>{introductions[id as CategoryId]}</p></span>
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
}
const unique = (values: string[]) =>
  [...new Set(values)].sort((a, b) => a.localeCompare(b));
function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}
function searchWords(query: string) {
  return normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
}
function matchesWords(text: string, terms: string[]) {
  return terms.every(term => text.includes(term));
}
function titleHits(title: string, terms: string[]) {
  const normalized = normalizeSearch(title);
  return terms.filter(term => normalized.includes(term)).length;
}
function useSourceCorpus(query: string) {
  const [full, setFull] = useState<Map<string, string>>();
  useEffect(() => {
    let active = true;
    if (query.trim()) getCorpus().then(data => { if (active) setFull(data); });
    return () => { active = false; };
  }, [query]);
  return full;
}
function matchingSources(pool: SourceCard[], terms: string[], full?: Map<string, string>) {
  if (!terms.length) return pool;
  return pool.filter(s => matchesWords(full?.get(s.id) ??
    normalizeSearch([s.title,s.summary,s.publisher,...s.catalogs].join(' ')), terms))
    .sort((a,b) => titleHits(b.title,terms) - titleHits(a.title,terms));
}
export function Browse({
  category,
  sub,
  search,
}: {
  category?: CategoryId;
  sub?: string;
  search: string;
}) {
  const params = new URLSearchParams(search);
  const query = params.get('q') || '';
  const full = useSourceCorpus(query);
  if (category && !Object.hasOwn(taxonomy, category))
    return (
      <div className="wk-page">
        <h1>Category not found</h1>
        <a href="#/atlas/resources">Source library</a>
      </div>
    );
  const chosen = params.get('category') || category;
  const pool = sourceIndex.filter((s) => !chosen || s.category === chosen);
  const localItems = items.filter((i) => i.category === category);
  const topicDescriptions: Record<string,string> = category ? topics[category] : {};
  const groups = Object.keys(topicDescriptions);
  const selectedTopic = groups.find(group => subSlug(group) === sub);
  const visible = matchingSources(pool.filter(
    (s) =>
      (!sub || subSlug(s.subcategory) === sub) &&
      (!params.get('status') || s.status === params.get('status')) &&
      (!params.get('language') || s.language === params.get('language')) &&
      (!params.get('catalog') || s.catalogs.includes(params.get('catalog')!)) &&
      (!params.get('authority') ||
        s.authorities.includes(params.get('authority')!)),
  ), searchWords(query), full);
  const controls: [string, string, string[], Record<string, string>?][] = [
    ['category', 'Wiki category', Object.keys(taxonomy), taxonomy],
    ['status', 'Reading status', Object.keys(accessLabels), accessLabels],
    ['language', 'Source language', unique(pool.map((s) => s.language))],
    [
      'catalog',
      'Source collection',
      unique(pool.flatMap((s) => s.catalogs)),
      catalogNames,
    ],
    [
      'authority',
      'Source authority',
      unique(pool.flatMap((s) => s.authorities)),
    ],
  ];
  function select(key: string, value: string) {
    if (key === 'category' && category && value !== category) {
      const next = new URLSearchParams(search);
      if (value) next.set('category', value);
      else next.delete('category');
      location.hash =
        (value ? categoryHref(value) : '#/atlas/resources') +
        (next.size ? '?' + next : '');
    } else updateQuery(key, value);
  }
  return (
    <div className="wk-page wk-browse">
      <div className="wk-kicker">
        {category ? 'Field guide category' : 'UWH Wiki'}
      </div>
      <h1>{selectedTopic ?? (category ? taxonomy[category] : 'Source library')}</h1>
      <p className="wk-intro">
        {category
          ? (topicDescriptions[selectedTopic ?? ''] || introductions[category])
          : 'Browse all 241 sources by subject, language or publisher. Open a source to read its local article and follow the citations.'}
      </p>
      {category && (
        <div className="wk-jumps" aria-label="Category contents">
          {[
            ['wk-source-list', 'Source pages'],
            ['wk-local-guides', 'Local guides'],
            ['wk-research-groups', 'Collections'],
          ]
            .filter(
              ([id]) =>
                id === 'wk-source-list' ||
                (id === 'wk-local-guides'
                  ? localItems.length > 0
                  : !sub &&
                    [
                      'learn',
                      'skills-coaching',
                      'rules-refereeing',
                      'equipment',
                      'world',
                      'clubs',
                    ].includes(category)),
            )
            .map(([id, label]) => (
              <button
                key={id}
                onClick={() => {
                  const target = document.getElementById(id);
                  target?.focus({ preventScroll: true });
                  target?.scrollIntoView();
                }}
              >
                {label} ↓
              </button>
            ))}
        </div>
      )}
      {category && (
        <nav className="wk-subgroups" aria-label="Subcategories">
          <a
            href={categoryHref(category)}
            aria-current={!sub ? 'page' : undefined}
          >
            {taxonomy[category]}
          </a>
          {groups.map((group) => (
            <a
              key={group}
              href={categoryHref(category, group)}
              aria-current={subSlug(group) === sub ? 'page' : undefined}
            >
              {group}
            </a>
          ))}
        </nav>
      )}
      {category && !sub && collections.some(group => group.category === category) && (
        <details className="wk-collection-menu" open>
          <summary>Explore collections</summary>
          <ul>{collections.filter(group => group.category === category).map(group => (
            <li key={collectionId(group)}><a href={categoryHref(category) + '?collection=' + collectionId(group)}>{group.title}</a></li>
          ))}</ul>
        </details>
      )}
      <section className="wk-filters" aria-label="Source filters">
        <div className="wk-filter-title">
          <SlidersHorizontal size={16} /> Filter sources
        </div>
        <label className="wk-filter-query">
          <Search size={17} />
          <input
            aria-label="Find a source"
            placeholder="Title, publisher or subject"
            value={params.get('q') || ''}
            onChange={(e) => updateQuery('q', e.target.value, true)}
          />
        </label>
        {controls.map(([key, label, values, names]) => (
          <label key={key}>
            {label}
            <select
              aria-label={label}
              value={params.get(key) || (key === 'category' && category) || ''}
              onChange={(e) => select(key, e.target.value)}
            >
              <option value="">All</option>
              {values.map((v) => (
                <option value={v} key={v}>
                  {names?.[v] || v.replaceAll('_', ' ')}
                </option>
              ))}
            </select>
          </label>
        ))}
        {params.size > 0 && (
          <button onClick={() => { location.hash = category ? categoryHref(category) : '#/atlas/resources'; }}>Clear source filters</button>
        )}
      </section>
      <h2 tabIndex={-1} id="wk-source-list">
        Sources <small aria-live="polite">{visible.length}</small>
      </h2>
      {visible.length ? (
        <div className="wk-card-grid">
          {visible.map((s) => (
            <SourceTile key={s.id} source={s} />
          ))}
        </div>
      ) : (
        <p>No source pages match these filters. Try fewer words or clear a filter.</p>
      )}
      {category && (
        <>
          <div id="wk-local-guides" tabIndex={-1}>
            <ItemGroups category={category} scoped={Boolean(sub)}
              matches={localItems.filter(
                (i) => !sub || subSlug(i.subcategory) === sub,
              )}
            />
          </div>
          {!sub && (
            <Suspense fallback={<p>Loading collections…</p>}>
              <div id="wk-research-groups" tabIndex={-1}>
                <Collections category={category} selected={params.get('collection')} />
              </div>
            </Suspense>
          )}
        </>
      )}
    </div>
  );
}
let corpus: Promise<Map<string, string>> | undefined;
function getCorpus() {
  return (corpus ??= Promise.all(
    sourceIndex.map(async (s) => {
      const e = await loadEntry(s.id);
      const text = e
        ? [
            e.title,
            s.publisher, ...s.catalogs,
            e.summary,
            ...e.tags,
            ...e.sections.flatMap((x) => [
              x.heading,
              ...x.paragraphs,
              ...(x.bullets ?? []),
            ]),
            ...e.keyFacts.map((f) => f.fact),
          ].join(' ')
        : '';
      return [s.id, normalizeSearch(text)] as const;
    }),
  ).then((pairs) => new Map(pairs)));
}
export function WikiSearch({ query }: { query: string }) {
  const full = useSourceCorpus(query);
  const terms = searchWords(query);
  const needle = terms.length > 0;
  const matches = needle ? items.filter(i => matchesWords(normalizeSearch(i.title+' '+i.text), terms))
    .sort((a,b) => titleHits(b.title,terms) - titleHits(a.title,terms)) : [];
  const sources = needle ? matchingSources(sourceIndex, terms, full) : [];
  return (
    <div className="wk-page">
      <div className="wk-kicker">Wiki search</div>
      <h1>{needle ? 'Results for “' + query + '”' : 'Search the atlas'}</h1>
      <label className="wk-filter-query">
        <Search size={18} />
        <input
          aria-label="Search local pages"
          value={query}
          onChange={(e) => updateQuery('q', e.target.value, true)}
          placeholder="Search sources, lessons, places and more"
        />
      </label>
      {needle && !full && <p role="status">Searching the full source text…</p>}
      {needle && full && !sources.length && !matches.length && (
        <p>No local pages match this search. Try fewer words or browse the <a href="#/atlas/resources">Source library</a>.</p>
      )}
      {sources.length > 0 && (
        <section data-type="Sources">
          <h2>
            Sources <small>{sources.length}</small>
          </h2>
          <div className="wk-card-grid">
            {sources.map((s) => (
              <SourceTile key={s.id} source={s} />
            ))}
          </div>
        </section>
      )}
      <ItemGroups matches={matches} />
    </div>
  );
}
