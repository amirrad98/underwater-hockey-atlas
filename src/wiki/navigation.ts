import index from './source-index.json' with { type: 'json' };
import { canonicalSourceUrl } from '../data';
import type { CategoryId } from './taxonomy';
export interface SourceCard {
  id: string;
  title: string;
  summary: string;
  category: CategoryId;
  subcategory: string;
  status: string;
  checkedOn: string;
  language: string;
  publisher: string;
  catalogs: string[];
  authorities: string[];
  inventoryIds: string[];
  urls: string[];
}
export const sourceIndex = index as SourceCard[];
export const sourceById = new Map(sourceIndex.map((s) => [s.id, s]));
export const sourceByRecord = new Map(
  sourceIndex.flatMap((s) => s.inventoryIds.map((id) => [id, s] as const)),
);
const sourceByUrl = new Map(
  sourceIndex.flatMap((s) =>
    s.urls.map((url) => [canonicalSourceUrl(url), s] as const),
  ),
);
export function sourceForUrl(url: string) {
  return sourceByUrl.get(canonicalSourceUrl(url));
}
export const entryHref = (id: string) => '#/atlas/wiki/source/' + id;
export const categoryHref = (id: string, sub?: string) =>
  '#/atlas/wiki/category/' + id + (sub ? '/' + subSlug(sub) : '');
export const subSlug = (text: string) =>
  (text === 'Former hockey suppliers' ? 'supplier-history-and-exclusions' : text)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const accessLabels: Record<string, string> = {
  read: 'Read',
  partial: 'Partially read',
  restricted: 'Restricted',
  unavailable: 'Unavailable',
};
export const catalogNames: Record<string, string> = {
  coaching: 'Coaching and equipment',
  rules: 'Rules and safety',
  world: 'World directory',
  club: 'TimberWhales',
  wiki: 'Wiki lessons',
  playbook: 'Playbook',
  suppliers: 'Suppliers',
};
export const articleCategory = (category: string): CategoryId =>
  (
    ({
      History: 'history-science',
      World: 'world',
      Rules: 'rules-refereeing',
      Safety: 'safety-health',
      Clubs: 'clubs',
      Equipment: 'equipment',
      'Getting started': 'learn',
      'Research literacy': 'history-science',
      'Match analysis': 'skills-coaching',
    }) as Record<string, CategoryId>
  )[category] ?? 'skills-coaching';
export function updateQuery(key: string, value: string, replace = false) {
  const [path, search] = location.hash.split('?');
  const params = new URLSearchParams(search);
  if (value) params.set(key, value);
  else params.delete(key);
  const next = path + (params.size ? '?' + params : '');
  if (next === location.hash) return;
  if (replace) {
    history.replaceState(null, '', next);
    dispatchEvent(new Event('hashchange'));
  } else location.hash = next;
}
