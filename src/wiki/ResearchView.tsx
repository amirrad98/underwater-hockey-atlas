import { CollectionItem } from './CollectionItem';
import { collectionNotes } from './collection-copy';
import { collectionId } from './collections';
import { Fragment, useEffect } from 'react';
import { catalogNames, entryHref, sourceByRecord } from './navigation';
import {
  collections,
  collectionItems,
  citedSource,
  rawEvidence,
  recordTitle,
  type Value,
} from './research';
import { resolveArticleId } from './catalog';
import type { CategoryId } from './taxonomy';
function label(key: string) {
  const spaced = key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
  return spaced[0].toUpperCase() + spaced.slice(1);
}
function Fields({
  value,
  catalog,
  field = '',
}: {
  value: Value;
  catalog: string;
  field?: string;
}) {
  if (value === null) return <span>Unspecified</span>;
  if (Array.isArray(value))
    return (
      <ul>
        {value.map((v, i) => (
          <li key={i}>
            <Fields value={v} catalog={catalog} field={field} />
          </li>
        ))}
      </ul>
    );
  if (typeof value === 'object')
    return (
      <dl className="wk-record-fields">
        {Object.entries(value).map(([key, v]) => (
          <Fragment key={key}>
            <dt>{label(key)}</dt>
            <dd>
              <Fields value={v} catalog={catalog} field={key} />
            </dd>
          </Fragment>
        ))}
      </dl>
    );
  if (typeof value === 'string') {
    if (/^source_?ids?$/i.test(field)) {
      const source = citedSource(catalog, value);
      if (source) return <a href={entryHref(source.id)}>{source.title}</a>;
    }
    if (field === 'chapterIds')
      return (
        <a href={'#/atlas/wiki/' + resolveArticleId(value)}>
          {value.replaceAll('-', ' ')}
        </a>
      );
    if (/^https?:\/\//.test(value) && !/\s/.test(value))
      return (
        <a href={value} target="_blank" rel="noreferrer">
          {value}
        </a>
      );
  }
  return <>{String(value)}</>;
}
export function EvidenceRecords({ ids }: { ids: string[] }) {
  return (
    <section>
      <h2 id="source-evidence" tabIndex={-1}>
        Catalogue evidence
      </h2>
      {ids.map((id) => {
        const { row, record } = rawEvidence(id);
        return (
          <details
            className="wk-record"
            data-evidence-id={id}
            key={id}
            open={ids.length === 1}
          >
            <summary>
              {catalogNames[row.catalog]} · {row.originalId}
            </summary>
            <p>
              {row.collection} · {row.inventoryId}
            </p>
            <Fields value={record} catalog={row.catalog} />
            <details>
              <summary>Original catalogue record</summary>
              <pre>{JSON.stringify(record, null, 2)}</pre>
            </details>
          </details>
        );
      })}
    </section>
  );
}
export function Collections({ category, selected }: { category: CategoryId; selected: string | null }) {
  const groups = collections.filter((c) => c.category === category);
  useEffect(() => {
    const target = selected && document.getElementById('collection-' + selected);
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.querySelector('summary')?.focus({ preventScroll: true });
      target.scrollIntoView();
    }
  }, [category, selected]);
  if (!groups.length) return null;
  return (
    <section className="wk-collections">
      <h2>Research collections</h2>
      {groups.map((group) => (
        <details
          className="wk-collection"
          id={'collection-' + collectionId(group)}
          key={group.catalog + group.key}
          data-collection={group.catalog + ':' + group.key}
        >
          <summary>
            {group.title} <small>{collectionItems(group).length}</small>
          </summary>
          {collectionItems(group).map((record, i) => {
            const title = recordTitle(record);
            if (typeof record === 'string')
              return (
                <p data-record={i} key={i}>
                  {collectionNotes[group.key]?.[i] ?? record}
                </p>
              );
            const rawId = typeof record.id === 'string' ? record.id : '';
            const linked =
              group.key === 'notIncluded'
                ? sourceByRecord.get('suppliers:notIncluded:excluded-' + i)
                : sourceByRecord.get(
                    [group.catalog, group.key, rawId].join(':'),
                  );
            const href = linked
              ? entryHref(linked.id)
              : group.key === 'chapters' && group.catalog === 'wiki'
                ? '#/atlas/wiki/' + resolveArticleId(rawId)
                : group.key === 'drills'
                  ? '#/atlas/drills/' + rawId
                  : group.key === 'sequences'
                    ? '#/atlas/board/' + rawId
                    : group.key === 'conceptGlossary'
                      ? '#/atlas/glossary/' + rawId
                      : undefined;
            return (
              <details className="wk-record" data-record={i} key={i}>
                <summary>{title}</summary>
                <CollectionItem record={record} kind={group.key} catalog={group.catalog} index={i} href={href} />
              </details>
            );
          })}
        </details>
      ))}
    </section>
  );
}
