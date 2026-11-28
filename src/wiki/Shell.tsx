import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronRight, Compass, Layers, List, X } from 'lucide-react';
import topics from './topics.json' with { type: 'json' };
import { taxonomy } from './taxonomy';
import { articleCategory, categoryHref, sourceById, subSlug } from './navigation';
import { articles, resources } from '../data';
import { resolveArticleId, wikiCatalog } from './catalog';
import { drills, scenarios } from '../playbook/data';

export const wikiTools = [
  ['board', 'Tactical board'], ['whiteboard', 'Coach whiteboard'], ['drills', 'Practice drills'],
  ['world', 'World map'], ['suppliers', 'Supplier directory'],
] as const;

export function WikiBreadcrumbs({
  section,
  sub,
}: {
  section: string;
  sub?: string;
}) {
  const [kind, id, subgroup] = (sub ?? '').split('/');
  const entry = kind === 'source' && sourceById.get(id);
  const article =
    section === 'wiki' &&
    kind &&
    articles.find((a) => a.id === resolveArticleId(kind));
  const category = entry
    ? entry.category
    : article
      ? articleCategory(article.category)
      : kind === 'category'
        ? (id as keyof typeof taxonomy)
        : undefined;
  const toolTitles =
    section === 'glossary'
      ? wikiCatalog.conceptGlossary
      : section === 'drills'
        ? drills
        : section === 'board'
          ? scenarios
          : [];
  const toolTitle =
    section === 'resources' && kind === 'reference'
      ? resources.find((r) => r.id === id)?.title
      : toolTitles.find((item) => item.id === kind)?.title;
  const title = entry
    ? entry.title
    : article
      ? article.title
      : subgroup
        ? Object.keys(topics[category as keyof typeof topics] ?? {}).find(name => subSlug(name) === subgroup) ?? subgroup.replaceAll('-', ' ')
        : toolTitle;
  const names: Record<string, string> = {
    wiki: 'Articles',
    resources: 'Source library',
    glossary: 'Glossary',
    world: 'World map',
    suppliers: 'Supplier directory',
    board: 'Tactical board',
    whiteboard: 'Coach whiteboard',
    drills: 'Practice drills',
    search: 'Search',
  };
  return (
    <nav className="wk-crumbs" aria-label="Breadcrumb">
      <a href="#/atlas">UWH Wiki</a>
      {category && taxonomy[category] ? (
        <>
          <ChevronRight />
          <a href={categoryHref(category)}>{taxonomy[category]}</a>
        </>
      ) : (
        section && (
          <>
            <ChevronRight />
            <span>{names[section] ?? section}</span>
          </>
        )
      )}
      {title && (
        <>
          <ChevronRight />
          <span aria-current="page">{title}</span>
        </>
      )}
    </nav>
  );
}
export function WikiSidebar({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector('a')?.focus();
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    addEventListener('keydown', escape);
    return () => removeEventListener('keydown', escape);
  }, [open]);
  return (
    <div className="wk-sidebar">
      <button
        ref={trigger}
        className="wk-drawer-toggle"
        aria-expanded={open}
        aria-controls="wiki-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <List />} Browse wiki
      </button>
      <nav
        id="wiki-navigation"
        ref={panel}
        className={open ? 'open' : ''}
        aria-label="Wiki categories"
        onClick={() => setOpen(false)}
      >
        <a className="wk-nav-title" href="#/atlas/wiki" aria-current={path === "#/atlas/wiki" || (path.startsWith("#/atlas/wiki/") && !path.includes("/category/") && !path.includes("/source/")) ? "page" : undefined}>
          <BookOpen /> Articles
        </a>
        <a className="wk-library-link" href="#/atlas/resources">
          <Layers /> Source library
        </a>
        <span className="wk-nav-label">Categories</span>
        {Object.entries(taxonomy).map(([id, label]) => (
          <a
            key={id}
            href={categoryHref(id)}
            aria-current={
              path.startsWith(categoryHref(id)) ? 'page' : undefined
            }
          >
            {label}
          </a>
        ))}
        {wikiTools.map(([id, title]) => <a key={id} href={"#/atlas/"+id} aria-current={path.startsWith("#/atlas/"+id) ? "page" : undefined}>{title}</a>)}
        <a className="wk-library-link" href="#/atlas/glossary">
          <Compass /> Glossary
        </a>
      </nav>
    </div>
  );
}
export function SiteSwitch({ wiki }: { wiki: boolean }) {
  return (
    <nav className="site-switch" aria-label="Site mode">
      <a href="#/" aria-current={!wiki ? 'page' : undefined}>
        TimberWhales club
      </a>
      <a href="#/atlas" aria-current={wiki ? 'page' : undefined}>
        UWH Wiki
      </a>
    </nav>
  );
}
