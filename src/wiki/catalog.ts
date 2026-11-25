import catalog from '../../research/uwh_wiki_expansion.json' with { type: 'json' };
import type { Article, Resource } from '../data';

// The archive retains the manuscript. Local lessons use reader-facing wording.
function lessonParagraph(text: string) {
  if (text.startsWith('Write your own explanation and link the supporting material.'))
    return 'A public manual or video can support a lesson while its publisher still holds the rights to the original. On a source page, Reading explains the material and Evidence identifies the underlying publication. When comparing an exercise with its source, look for the author of each and the part of the publication cited.';
  return text
    .replace('Do not require a pass simply because the exercise is about passing.', 'Let the carrier keep the puck when the passing lane closes.')
    .replace('Do not confuse finishing a decorative pattern with being ready to play.', 'After the pattern, check whether you can see a receiver and keep the puck close enough for the next touch.')
    .replace('Do not rely on a player remembering to mention a problem during a busy session.', 'A shared equipment log lets the next player see which item needs attention.');
}
export const wikiCatalog = {
  ...catalog,
  chapters: catalog.chapters.map(chapter => ({
    ...chapter,
    sections: chapter.sections.map(section => ({...section, paragraphs:section.paragraphs.map(lessonParagraph), ...('steps' in section ? {steps:section.steps?.map(lessonParagraph)} : {})})),
  })),
};
export const articleAliases: Record<string, string> = { 'start-with-a-club': 'first-session', 'equipment-fit': 'equipment', 'passing-receiving': 'passing', 'rules-and-version-guide': 'rules', 'safe-practice-and-emergency-plans': 'safety' };
export const resolveArticleId = (id: string) => articleAliases[id] ?? id;

export function integrateWiki(baseArticles: Article[], baseResources: Resource[], canonical: (url: string) => string) {
  const resources = baseResources.map(source => ({ ...source, sourceRecords: [...(source.sourceRecords ?? [])] }));
  const sourceAliases: Record<string, string> = {};
  for (const source of catalog.sources) {
    const existing = resources.find(item => canonical(item.url) === canonical(source.url));
    if (existing) {
      sourceAliases[source.id] = existing.id;
      existing.sourceRecords.push({ catalog: 'wiki-expansion', ...source });
      // Preserve the original catalog's context as well as the newer inspection.
      existing.note += ` · Lesson source review (${source.checkedAt}): ${source.verificationStatus}. ${source.limitations}`;
    } else {
      const id = `lesson-${source.id}`;
      sourceAliases[source.id] = id;
      resources.push({ id, title: source.title, url: source.url, publisher: source.authority, authority: source.authority, topic: 'Learning', language: 'See source', audience: 'Players & coaches', access: 'See verification notes', status: source.verificationStatus, date: source.versionOrDate ?? source.checkedAt, checkedAt: source.checkedAt, version: source.versionOrDate ?? undefined, rights: source.reuse, jurisdiction: 'See source context', note: source.limitations, sourceRecords: [{ catalog: 'wiki-expansion', ...source }] });
    }
  }
  const expanded: Article[] = wikiCatalog.chapters.map(chapter => ({
    id: resolveArticleId(chapter.id), title: chapter.title, category: chapter.category, summary: chapter.summary,
    sections: chapter.sections.map(section => ({ ...section, body: [...section.paragraphs, ...('steps' in section ? section.steps ?? [] : []), ...('bullets' in section ? section.bullets ?? [] : [])].join('\n\n') })),
    sourceIds: chapter.sourceIds.map(id => sourceAliases[id]), related: chapter.related.map(resolveArticleId),
    learningGoals: chapter.learningObjectives, commonMistakes: chapter.commonMistakes, progressions: chapter.progressions,
    practiceSafety: chapter.practiceSafety, linkedConcepts: chapter.linkedConcepts, sourceNotes: chapter.sourceNotes.map(note => ({ ...note, sourceId: sourceAliases[note.sourceId] })),
    readerLevel: chapter.level, estimatedReadingMinutes: chapter.estimatedReadingMinutes, editorialStatus: chapter.authoringNote, updatedAt: chapter.checkedAt,
    originalLesson: chapter,
  }));
  const ids = new Set(expanded.map(article => article.id));
  return { resources, articles: [...baseArticles.filter(article => !ids.has(article.id)), ...expanded], sourceAliases };
}
