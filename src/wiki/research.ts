import coaching from '../../research/uwh_coaching_equipment.json' with { type: 'json' };
import rules from '../../research/uwh_rules_safety.json' with { type: 'json' };
import world from '../../research/uwh_world_directory.json' with { type: 'json' };
import club from '../../research/uwh_timber_whales.json' with { type: 'json' };
import wiki from '../../research/uwh_wiki_expansion.json' with { type: 'json' };
import playbook from '../../research/uwh_playbook_expansion.json' with { type: 'json' };
import suppliers from '../../research/uwh_suppliers.json' with { type: 'json' };
import inventory from '../../research/resource-inventory.json' with { type: 'json' };
import { sourceByRecord } from './navigation';
import type { CategoryId } from './taxonomy';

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
interface Collection {
  catalog: string;
  key: string;
  title: string;
  category: CategoryId;
}
export const collections: Collection[] = [
  {
    catalog: 'coaching',
    key: 'chapters',
    title: 'Coaching chapters',
    category: 'skills-coaching',
  },
  {
    catalog: 'coaching',
    key: 'practiceCards',
    title: 'Practice cards',
    category: 'skills-coaching',
  },
  {
    catalog: 'coaching',
    key: 'diagramSpecs',
    title: 'Coaching diagrams',
    category: 'skills-coaching',
  },
  {
    catalog: 'coaching',
    key: 'equipmentChecklist',
    title: 'Equipment checklist',
    category: 'equipment',
  },
  {
    catalog: 'coaching',
    key: 'qualityFlags',
    title: 'Coaching source quality',
    category: 'skills-coaching',
  },
  {
    catalog: 'rules',
    key: 'wiki_sections',
    title: 'Rules and safety guides',
    category: 'rules-refereeing',
  },
  {
    catalog: 'rules',
    key: 'quality_findings',
    title: 'Rules review findings',
    category: 'rules-refereeing',
  },
  {
    catalog: 'rules',
    key: 'gaps_and_next_checks',
    title: 'Open rules questions',
    category: 'rules-refereeing',
  },
  {
    catalog: 'world',
    key: 'national_organizations',
    title: 'National organisations',
    category: 'world',
  },
  {
    catalog: 'world',
    key: 'representative_locations',
    title: 'Representative locations',
    category: 'world',
  },
  {
    catalog: 'world',
    key: 'data_quality_flags',
    title: 'Location verification notes',
    category: 'world',
  },
  {
    catalog: 'world',
    key: 'coverage_gaps',
    title: 'World directory gaps',
    category: 'world',
  },
  {
    catalog: 'club',
    key: 'activities',
    title: 'TimberWhales activities',
    category: 'clubs',
  },
  {
    catalog: 'club',
    key: 'open_questions',
    title: 'Club research questions',
    category: 'clubs',
  },
  {
    catalog: 'wiki',
    key: 'chapters',
    title: 'Local lessons',
    category: 'skills-coaching',
  },
  {
    catalog: 'wiki',
    key: 'conceptGlossary',
    title: 'Concept glossary',
    category: 'skills-coaching',
  },
  {
    catalog: 'wiki',
    key: 'readingPaths',
    title: 'Reading paths',
    category: 'skills-coaching',
  },
  {
    catalog: 'playbook',
    key: 'formations',
    title: 'Team formations',
    category: 'skills-coaching',
  },
  {
    catalog: 'playbook',
    key: 'sequences',
    title: 'Tactical sequences',
    category: 'skills-coaching',
  },
  {
    catalog: 'playbook',
    key: 'drills',
    title: 'Practice drills',
    category: 'skills-coaching',
  },
  {
    catalog: 'playbook',
    key: 'concepts',
    title: 'Tactical concepts',
    category: 'skills-coaching',
  },
  {
    catalog: 'suppliers',
    key: 'suppliers',
    title: 'Supplier directory records',
    category: 'equipment',
  },
  {
    catalog: 'suppliers',
    key: 'notIncluded',
    title: 'Suppliers outside the directory',
    category: 'equipment',
  },
  {
    catalog: 'suppliers',
    key: 'importantCorrections',
    title: 'Supplier corrections',
    category: 'equipment',
  },
  {
    catalog: 'suppliers',
    key: 'coverageGaps',
    title: 'Supplier research gaps',
    category: 'equipment',
  },
];
export const collectionItems = (c: Collection) =>
  catalogs[c.catalog][c.key] as (Raw | string)[];
export function recordTitle(item: Raw | string) {
  if (typeof item === 'string') return item;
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
