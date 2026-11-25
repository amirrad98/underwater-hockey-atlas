import { readingDate } from './date';
import { lazy, Suspense, useEffect, useState } from 'react';
import { BookOpen, ClipboardList, ExternalLink, Play } from 'lucide-react';
import { articles } from '../data';
import { wikiCatalog } from './catalog';
import { loadEntry, type Entry } from './entries';
import {
  accessLabels,
  categoryHref,
  entryHref,
  sourceById,
  updateQuery,
} from './navigation';
import { taxonomy } from './taxonomy';
const EvidenceRecords = lazy(() =>
  import('./ResearchView').then((m) => ({ default: m.EvidenceRecords })),
);
type Player = NonNullable<Entry['embeds']>[number];
function Media({ video }: { video: Player }) {
  const [active, setActive] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => {
      setOnline(navigator.onLine);
      if (!navigator.onLine) setActive(false);
    };
    addEventListener('online', update);
    addEventListener('offline', update);
    return () => {
      removeEventListener('online', update);
      removeEventListener('offline', update);
    };
  }, []);
  return (
    <div className="wk-video">
      <h3>{video.title}</h3>
      <p>{video.summary}</p>
      {active && online ? (
        <iframe
          src={video.embedUrl}
          title={video.title}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button disabled={!online} onClick={() => setActive(true)}>
          <Play size={16} />{' '}
          {online ? 'Load video' : 'Video requires a connection'}
        </button>
      )}
      <a href={video.watchUrl} target="_blank" rel="noreferrer">
        Watch on {video.provider === 'youtube' ? 'YouTube' : 'Vimeo'}{' '}
        <ExternalLink size={14} />
      </a>
    </div>
  );
}
function rememberedView() {
  try {
    return localStorage.getItem('wiki-source-view') === 'evidence'
      ? 'evidence'
      : 'reading';
  } catch {
    return 'reading';
  }
}
function SectionText({ section }: { section: Entry['sections'][number] }) {
  return (
    <>
      {section.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {section.bullets && (
        <ul>
          {section.bullets.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </>
  );
}
export function safetySource(e: Entry) {
  const subject = [e.title, e.subcategory, ...e.tags].join(' ');
  const underwaterExercise = /breath[- ]?hold|freediv|free.diving|hyperventilat|hypoxi|apn[oœ]?e|submersion/i;
  if (underwaterExercise.test(subject)) return true;
  if (e.category !== 'skills-coaching' && e.category !== 'learn') return false;
  return underwaterExercise.test([e.summary, ...e.sections.flatMap(s => s.paragraphs)].join(' '));
}
function SafetyNotice() {
  return (
    <section className="wk-safety">
      <h2>{wikiCatalog.safetyNotice.title}</h2>
      {wikiCatalog.safetyNotice.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <p>Observed averages in research are not safety limits.</p>
    </section>
  );
}
export default function SourcePage({
  id,
  search,
}: {
  id: string;
  search: string;
}) {
  const [entry, setEntry] = useState<Entry>();
  const card = sourceById.get(id);
  const choice = new URLSearchParams(search).get('view');
  const view =
    choice === 'evidence' || choice === 'reading' ? choice : rememberedView();
  useEffect(() => {
    let live = true;
    loadEntry(id).then((e) => {
      if (live) setEntry(e);
    });
    return () => {
      live = false;
    };
  }, [id]);
  useEffect(() => {
    if (choice !== 'reading' && choice !== 'evidence' && view === 'evidence')
      updateQuery('view', view, true);
    try {
      localStorage.setItem('wiki-source-view', view);
    } catch {
      /* An explicit URL works without storage. */
    }
  }, [choice, view]);
  if (!card)
    return (
      <div className="wk-page">
        <h1>Source not found</h1>
        <a href="#/atlas/resources">Source library</a>
      </div>
    );
  if (!entry || entry.id !== id)
    return (
      <div className="wk-page" role="status">
        Loading source…
      </div>
    );
  const gap = entry.sections.find(
    (s) => s.heading === 'What we could not verify',
  );
  const goTo = (key: string) => {
    const el = document.getElementById('source-' + key);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: 'start' });
  };
  return (
    <div className="wk-page wk-entry" data-entry={id}>
      <div className="wk-kicker">
        <a href={categoryHref(entry.category)}>{taxonomy[entry.category]}</a> /{' '}
        {card.subcategory}
      </div>
      <h1>{entry.title}</h1>
      <p className="wk-intro">{entry.summary}</p>
      <div className="wk-byline">
        <span className={'wk-status ' + entry.access.status}>
          {accessLabels[entry.access.status]}
        </span>
        <span>{entry.attribution.publisher}</span>
        <span>{entry.attribution.language}</span>
      </div>
      <div className="wk-view" role="group" aria-label="Source view">
        {(['reading', 'evidence'] as const).map((v) => (
          <button
            key={v}
            aria-pressed={view === v}
            onClick={() => updateQuery('view', v)}
          >
            {v === 'reading' ? (
              <BookOpen size={16} />
            ) : (
              <ClipboardList size={16} />
            )}{' '}
            {v === 'reading' ? 'Reading' : 'Evidence'}
          </button>
        ))}
      </div>
      {gap && (
        <section className="wk-gap">
          <h2>{gap.heading}</h2>
          <SectionText section={gap} />
        </section>
      )}
      {safetySource(entry) && <SafetyNotice />}
      {view === 'reading' ? (
        <>
          <nav className="wk-toc" aria-label="On this page">
            <strong>On this page</strong>
            {entry.sections.map(
              (s, i) =>
                s !== gap && (
                  <button key={i} onClick={() => goTo(String(i))}>
                    {s.heading}
                  </button>
                ),
            )}
            <button onClick={() => goTo('facts')}>Key facts</button>
          </nav>
          <article className="wk-prose">
            {entry.sections.map(
              (section, i) =>
                section !== gap && (
                  <section key={i}>
                    <h2 tabIndex={-1} id={'source-' + i}>
                      {section.heading}
                    </h2>
                    <SectionText section={section} />
                  </section>
                ),
            )}
            <section>
              <h2 tabIndex={-1} id="source-facts">
                Key facts
              </h2>
              <dl className="wk-facts">
                {entry.keyFacts.map((f) => (
                  <div key={f.fact}>
                    <dt>{f.locator}</dt>
                    <dd>{f.fact}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {entry.quotes?.map((q) => (
              <blockquote key={q.text}>
                {q.text}
                <cite>
                  {entry.attribution.publisher}, {q.locator}
                </cite>
              </blockquote>
            ))}
            {entry.embeds?.length && (
              <section>
                <h2>Video</h2>
                {entry.embeds.map((v) => (
                  <Media key={v.embedUrl} video={v} />
                ))}
              </section>
            )}
          </article>
        </>
      ) : (
        <>
          <nav className="wk-toc" aria-label="On this page">
            <strong>On this page</strong>
            {[
              ['access', 'Source access'],
              ['evidence', 'Catalogue evidence'],
              ['attribution', 'Attribution'],
              ['related', 'Related pages'],
            ].map(([key, label]) => (
              <button key={key} onClick={() => goTo(key)}>
                {label}
              </button>
            ))}
          </nav>
          <section className="wk-access">
            <h2 id="source-access" tabIndex={-1}>
              Source access
            </h2>
            <p>
              {accessLabels[entry.access.status]} · Checked{' '}
              {entry.access.checkedOn}
            </p>
            {entry.pageCount && <p>{entry.extentUrl && <><a href={entry.extentUrl}>{entry.extentEdition}</a> · </>}{entry.pageCount} {entry.pageCount === 1 ? 'page' : 'pages'}{entry.containerPageCount && entry.itemPages && ` · Pages ${entry.itemPages.map(([first, last]) => first === last ? first : first + '–' + last).join(', ')} of ${entry.containerPageCount}`}</p>}
            {entry.fullTextUnavailable && <p>{entry.fullTextUnavailableReason}</p>}
            <p>{entry.access.method}</p>
            <p>{entry.access.note}</p>
          </section>
          <Suspense fallback={<p>Loading catalogue records…</p>}>
            <EvidenceRecords ids={entry.inventoryIds} />
          </Suspense>
        </>
      )}
      <section className="wk-attribution">
        <h2 id="source-attribution" tabIndex={-1}>
          Attribution
        </h2>
        <p>
          {entry.attribution.publisher} · {entry.attribution.language} · Checked{' '}
          {readingDate(entry.access.checkedOn)}
        </p>
        <p>{entry.attribution.rights}</p>
        <a href={entry.attribution.url} target="_blank" rel="noreferrer">
          Original source <ExternalLink size={15} />
        </a>
        {entry.attribution.additional && (
          <ul aria-label="Additional sources">
            {entry.attribution.additional.map(({label, url}) => (
              <li key={url}><a href={url} target="_blank" rel="noreferrer">{label}</a></li>
            ))}
          </ul>
        )}
      </section>
      <section>
        <h2 id="source-related" tabIndex={-1}>
          Related pages
        </h2>
        <div className="wk-related">
          {entry.related.map((ref) => {
            const article = ref.startsWith('article:')
              ? articles.find((a) => a.id === ref.slice(8))
              : undefined;
            return (
              <a
                key={ref}
                href={article ? '#/atlas/wiki/' + article.id : entryHref(ref)}
              >
                {article?.title ?? sourceById.get(ref)?.title}
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
