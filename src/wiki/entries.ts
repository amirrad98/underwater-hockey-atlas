import type { CategoryId } from './taxonomy';

export interface Entry {
  id: string;
  title: string;
  scale?: 'major';
  pageCount?: number;
  extentEdition?: string;
  extentUrl?: string;
  containerPageCount?: number;
  itemPages?: [number, number][];
  fullTextUnavailable?: true;
  fullTextUnavailableReason?: string;
  inventoryIds: string[];
  category: CategoryId;
  subcategory?: string;
  tags: string[];
  summary: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  keyFacts: { fact: string; locator?: string }[];
  quotes?: { text: string; locator: string }[];
  embeds?: { provider: 'youtube' | 'vimeo'; embedUrl: string; title: string; watchUrl: string; summary: string }[];
  access: { status: 'read' | 'partial' | 'unavailable' | 'restricted'; checkedOn: string; method: string; note: string };
  attribution: { publisher: string; url: string; language: string; rights: string; additional?: { label: string; url: string }[] };
  related: string[];
}

const loaders = import.meta.glob<Entry>('../../content/entries/*.json', { import: 'default' });
export function loadEntry(id: string): Promise<Entry | undefined> {
  return loaders[`../../content/entries/${id}.json`]?.() ?? Promise.resolve(undefined);
}
