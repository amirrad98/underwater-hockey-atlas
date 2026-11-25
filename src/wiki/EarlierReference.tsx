import { resources } from '../data';
import { earlierReferences } from './earlier-references';
import { categoryHref, entryHref, sourceById } from './navigation';
import { taxonomy } from './taxonomy';
export default function EarlierReference({ id }: { id: string }) {
  const record = earlierReferences[id];
  const resource = resources.find((r) => r.id === id);
  if (!record || !resource)
    return (
      <div className="wk-page">
        <h1>Reference not found</h1>
      </div>
    );
  return (
    <article className="wk-page wk-entry">
      <div className="wk-kicker">
        <a href={categoryHref(record.category)}>{taxonomy[record.category]}</a>{' '}
        / Earlier wiki reference
      </div>
      <h1>{resource.title}</h1>
      <p className="wk-mut">
        {resource.publisher} · {record.status}
      </p>
      <div className="wk-prose">
        {record.headings.map((h, i) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{record.paragraphs[i]}</p>
          </section>
        ))}
      </div>
      <section className="wk-attribution">
        <h2>Attribution</h2>
        <p>
          {record.method} Original UWH Wiki summary. Rights to the source remain
          with its publisher.
        </p>
        <a href={resource.url} target="_blank" rel="noreferrer">
          Original source ↗
        </a>
      </section>
      <h2>Related pages</h2>
      <a href={entryHref(record.related)}>
        {sourceById.get(record.related)?.title}
      </a>{' '}
      · <a href={categoryHref(record.category)}>{taxonomy[record.category]}</a>
    </article>
  );
}
