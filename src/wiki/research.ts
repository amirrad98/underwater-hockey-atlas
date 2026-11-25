import { directoryConsequences } from './collection-copy';
import { articleTitle } from '../data';
import { resolveArticleId } from './catalog';
import coaching from '../../research/uwh_coaching_equipment.json' with { type: 'json' };
import rules from '../../research/uwh_rules_safety.json' with { type: 'json' };
import world from '../../research/uwh_world_directory.json' with { type: 'json' };
import club from '../../research/uwh_timber_whales.json' with { type: 'json' };
import wiki from '../../research/uwh_wiki_expansion.json' with { type: 'json' };
import playbook from '../../research/uwh_playbook_expansion.json' with { type: 'json' };
import suppliers from '../../research/uwh_suppliers.json' with { type: 'json' };
import inventory from '../../research/resource-inventory.json' with { type: 'json' };
import { sourceByRecord } from './navigation';
import type { Collection } from './collections';
export { collections } from './collections';

export type Value =
  | string
  | number
  | boolean
  | null
  | Value[]
  | { [key: string]: Value };
export type Raw = { [key: string]: Value };
const catalogs: Record<string, Record<string, unknown>> = {
  coaching,
  rules,
  world,
  club,
  wiki,
  playbook,
  suppliers,
};
const rows = new Map(inventory.records.map((row) => [row.inventoryId, row]));
export function rawEvidence(id: string) {
  const row = rows.get(id)!;
  const records = catalogs[row.catalog][row.collection] as Raw[];
  const record = ['mediaLinks', 'notIncluded'].includes(row.collection)
    ? records[Number(row.originalId.split('-')[1])]
    : records.find((r) => r.id === row.originalId)!;
  return { row, record };
}
export const collectionItems = (c: Collection) =>
  catalogs[c.catalog][c.key] as (Raw | string)[];
export function recordTitle(item: Raw | string) {
  if (typeof item === 'string') return item;
  if (typeof item.id === 'string' && wiki.chapters.some(ch => ch.id === item.id)) return articleTitle(resolveArticleId(item.id));
  if (typeof item.id === 'string' && directoryConsequences[item.id]) return directoryConsequences[item.id];
  if (item.topic === 'Do not treat old manuals as current rulebooks') return 'Rule editions in older manuals';
  if (typeof item.supplierId === 'string') return citedSource('suppliers', item.supplierId)?.title ?? item.supplierId.replaceAll('-', ' ');
  for (const key of [
    'title',
    'name',
    'item',
    'country',
    'issue',
    'topic',
    'finding',
    'supplierId',
    'id',
    'detail',
  ])
    if (typeof item[key] === 'string') return item[key] as string;
  return 'Record';
}
export function citedSource(catalog: string, id: string) {
  return ['sources', 'resources', 'suppliers']
    .map((group) => sourceByRecord.get([catalog, group, id].join(':')))
    .find(Boolean);
}
