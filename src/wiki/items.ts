import topics from './topics.json' with { type: 'json' };
import { earlierReferences, earlierHref } from './earlier-references';
import { articles, places, resources } from '../data';
import { drills, scenarios } from '../playbook/data';
import { suppliers } from '../suppliers';
import { articleCategory, entryHref, sourceByRecord } from './navigation';
import { wikiCatalog } from './catalog';
import type { CategoryId } from './taxonomy';
export interface WikiItem {
  id: string;
  title: string;
  type: string;
  category: CategoryId;
  subcategory: string;
  href: string;
  text: string;
  description: string;
}
const subjectByArticle: Record<string,string> = {
  'start-here':'Game introductions', 'learning-path':'First sessions and courses', 'first-session':'First sessions and courses',
  history:'History and development','world-guide':'International directories',rules:'International rulebooks and regulations',
  'referee-pathway':'Referee education and assessment','fouls-signals-and-interpretations':'Referee education and assessment',
  'equipment-and-pool-compliance':'International rulebooks and regulations', safety:'Breath-hold safety',
  'concussion-and-return-to-play':'Concussion and medical response','fitness-and-evidence':'Concussion and medical response',
  'safeguarding-and-clean-sport':'Clean sport','timber-whales':'TimberWhales in Prince George',
  'puck-control':'Individual technique',passing:'Individual technique','read-the-strike':'Individual technique',
  'team-support':'Team play and analysis',formations:'Team play and analysis',transition:'Team play and analysis',
  'small-sided-games':'Coach education and manuals','video-review':'Team play and analysis',
  equipment:'Equipment guidance and specifications','equipment-care':'Equipment guidance and specifications',
  'diy-boundaries':'Club and pool equipment','coaching-pathways':'Coach education and manuals','library-navigation':'Research studies',
};
export const items: WikiItem[] = [
  ...Object.entries(earlierReferences).map(([id, ref]) => {
    const resource = resources.find((r) => r.id === id)!;
    return {
      id,
      title: resource.title,
      type: 'Earlier Atlas references',
      category: ref.category,
      subcategory: ref.category === 'equipment' ? 'Equipment guidance and specifications' : ref.category === 'competition' ? 'Events and results' : ref.category === 'world' ? 'North America' : 'Game introductions',
      href: earlierHref(id),
      text: ref.paragraphs.join(' '),
      description: resource.note,
    };
  }),
  ...articles.map((a) => ({
    id: a.id,
    title: a.id === 'timber-whales' ? 'About' : a.title,
    type: a.originalLesson ? 'Lessons' : 'Articles',
    category: articleCategory(a.category),
    subcategory: subjectByArticle[a.id],
    href: a.id === 'timber-whales' ? '#/about' : '#/atlas/wiki/' + a.id,
    text: JSON.stringify(a),
    description: a.summary,
  })),
  ...drills.map((d) => ({
    id: d.id,
    title: d.title,
    type: 'Drills',
    category: 'skills-coaching' as const,
    subcategory: 'Coach education and manuals',
    href: '#/atlas/drills/' + d.id,
    text: JSON.stringify(d),
    description: d.purpose,
  })),
  ...scenarios.map((s) => ({
    id: s.id,
    title: s.title,
    type: 'Sequences',
    category: 'skills-coaching' as const,
    subcategory: 'Team play and analysis',
    href: '#/atlas/board/' + s.id,
    text: JSON.stringify(s),
    description: s.purpose,
  })),
  ...places.map((p) => ({
    id: p.id,
    title: p.name,
    type: 'Places',
    category: 'world' as const,
    subcategory: Object.hasOwn(topics.world,p.region) ? p.region : 'International directories',
    href: '#/atlas/world?place=' + encodeURIComponent(p.id),
    text: JSON.stringify(p),
    description: p.description,
  })),
  ...suppliers.map((s) => ({
    id: s.id,
    title: s.name,
    type: 'Suppliers',
    category: 'equipment' as const,
    subcategory: 'Suppliers',
    href: entryHref(sourceByRecord.get('suppliers:suppliers:' + s.id)!.id),
    text: JSON.stringify(s),
    description: s.note,
  })),
  ...wikiCatalog.conceptGlossary.map((c) => ({
    id: c.id,
    title: c.title,
    type: 'Glossary',
    category: 'skills-coaching' as const,
    subcategory: 'Team play and analysis',
    href: '#/atlas/glossary/' + c.id,
    text: c.definition,
    description: c.definition,
  })),
];
