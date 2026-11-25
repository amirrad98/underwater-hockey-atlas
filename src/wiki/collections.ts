import type { CategoryId } from './taxonomy';

export interface Collection {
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
    title: 'Understanding club locations',
    category: 'world',
  },
  {
    catalog: 'world',
    key: 'coverage_gaps',
    title: 'Where the directory reaches',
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
    title: 'Questions about joining',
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
    title: 'Equipment suppliers',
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
    title: 'Brands and product ranges',
    category: 'equipment',
  },
  {
    catalog: 'suppliers',
    key: 'coverageGaps',
    title: 'Ordering and delivery',
    category: 'equipment',
  },
];
export const collectionId = (group: Collection) => group.catalog + '-' + group.key;
