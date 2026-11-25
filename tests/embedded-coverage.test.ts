import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { articles } from '../src/data.ts';
import { taxonomy } from '../src/wiki/taxonomy.ts';
import type { Entry } from '../src/wiki/entries.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path: string) => JSON.parse(readFileSync(resolve(root, path), 'utf8'));
type Row = { inventoryId: string; file: string; originalId: string; canonicalKey: string; collection: string; url: string };
const inventory: Row[] = read('research/resource-inventory.json').records;
const groups = Map.groupBy(inventory, row => row.canonicalKey);
const byId = new Map(inventory.map(row => [row.inventoryId, row]));
type Retrieval = {canonicalKey: string; attempts: {checkedAt: string}[]};
const observations = new Map((read('docs/evidence/wiki-retrieval.json').observations as Retrieval[])
  .map(observation => [observation.canonicalKey, observation.attempts]));
const entries: Entry[] = readdirSync(resolve(root, 'content/entries')).filter(f => f.endsWith('.json')).map(file => {
  const entry = read('content/entries/' + file);
  assert.equal(file, entry.id + '.json');
  return entry;
});
const localIds = new Set(entries.map(e => e.id));
const articleIds = new Set(articles.map(a => 'article:' + a.id));
const words = (s: string) => s.toLowerCase().normalize('NFKC').match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [];
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];
}
function shingles(tokens: string[]) {
  return tokens.slice(7).map((_, i) => tokens.slice(i, i + 8).join(' '));
}
function raw(row: Row) {
  const records = read(row.file)[row.collection];
  if (row.collection === 'mediaLinks' || row.collection === 'notIncluded') {
    return records[Number(row.originalId.split('-')[1])];
  }
  const record = records.find((r: {id: string}) => r.id === row.originalId);
  assert.ok(record, row.inventoryId);
  return record;
}
// Score section prose alone: leaving the correct title and key facts on a
// substituted body must not provide matches on the body side of the check.
const sourceTerms = new Map(entries.map(entry => {
  const records = entry.inventoryIds.map(id => raw(byId.get(id)!));
  const evidence = [...records.flatMap(strings), ...entry.keyFacts.flatMap(f => [f.locator, f.fact])];
  return [entry.id, new Set(evidence.flatMap(words).filter(w => w.length >= 4 || /[0-9]/.test(w)))];
}));
const documentFrequency = new Map<string, number>();
for (const terms of sourceTerms.values()) {
  for (const term of terms) documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
}
// Terms common in the sport or in everyday prose carry little identifying information.
const bodyFrequency = new Map<string, number>();
for (const entry of entries) {
  const terms = new Set(entry.sections.flatMap(s => [...s.paragraphs, ...(s.bullets ?? [])]).flatMap(words));
  for (const term of terms) bodyFrequency.set(term, (bodyFrequency.get(term) ?? 0) + 1);
}
function assertRelevant(entry: Entry) {
  const sectionText = new Set(entry.sections.flatMap(s => [...s.paragraphs, ...(s.bullets ?? [])]).flatMap(words));
  const matches = [...sourceTerms.get(entry.id)!].filter(term =>
    sectionText.has(term) && (bodyFrequency.get(term) ?? 0) <= entries.length * 0.18 && documentFrequency.get(term)! <= entries.length * 0.12);
  assert.ok(matches.length >= 3, entry.id + ': insufficient source-specific terms: ' + matches.join(', '));
}

function nonblank(s: unknown) {
  assert.ok(typeof s === 'string' && s.trim(), 'nonempty text required');
}
function list(a: unknown, min: number) {
  assert.ok(Array.isArray(a) && a.length >= min, 'list too short');
  a.forEach(nonblank);
  assert.equal(new Set(a).size, a.length, 'duplicate list value');
}
function checkSentences(id: string, blocks: string[], seen: Map<string, string>) {
  for (const block of blocks) {
    for (const sentence of block.split(/[.?!。！？]+[”’"'»)]*(?:\s|$)/u)) {
      const parts = words(sentence);
      if (parts.length < 12) continue;
      const key = parts.join(' ');
      assert.ok(!seen.has(key) || seen.get(key) === id, 'repeated sentence with ' + seen.get(key));
      seen.set(key, id);
    }
  }
}
// The lowest observed share in a 25-word prose paragraph was 0.23.
// Check paragraphs separately so verified facts cannot disguise a word salad.
const functionWords = new Set('a an the with for from on at of in as to and or is are that can by it its they this those these has have be but which was were their not before after than between when if one both into under through over while who where'.split(' '));
function checkEntryProse(blocks: string[]) {
  const seen = new Set<string>();
  const paragraphs = new Set<string>();
  for (const block of blocks) {
    const unlabelled = block.replace(/^\s*(?:(?:point|section|item|paragraph|note|step|example)\s+)?(?:\d+|[a-z]|[ivxlcdm]+)[.):–—-]\s*/i, '');
    for (const sentence of unlabelled.split(/[.!?。！？]+[”’"'»)]*(?:\s|$)/u)) {
      const normalized = words(sentence.replace(/^.{1,36}?:\s+/, ''));
      if (normalized.length < 8) continue;
      const key = normalized.join(' ');
      assert.ok(!seen.has(key), 'duplicate sentence within entry');
      seen.add(key);
    }
    const paragraph = words(unlabelled.replace(/^.{1,36}?:\s+/, ''));
    if (paragraph.length >= 8) {
      const key = paragraph.join(' ');
      assert.ok(!paragraphs.has(key), 'duplicate paragraph within entry');
      paragraphs.add(key);
    }
  }
  for (const block of blocks) {
    const tokens = words(block);
    if (tokens.length >= 25) {
      const count = tokens.filter(word => functionWords.has(word)).length;
      assert.ok(count / tokens.length >= 0.13, 'paragraph lacks English sentence structure');
    }
  }
}
const comparisonStopwords = new Set('a an and are as at be been both but by can could did do does for from had has have in into is it its may of on or other should so than that the their them then there these they this those to was were when where which who will with would'.split(' '));
function checkSectionRestatement(e: Entry) {
  const previous: Set<string>[] = [];
  for (const section of e.sections) {
    const current = [...section.paragraphs, ...(section.bullets ?? [])]
      .flatMap(p => p.split(/(?<=[.!?])\s+/u))
      .map(sentence => new Set(words(sentence).filter(w => !comparisonStopwords.has(w))))
      .filter(tokens => tokens.size >= 6);
    for (const terms of current) {
      for (const earlier of previous) {
        const shared = [...terms].filter(t => earlier.has(t)).length;
        const similarity = shared / (terms.size + earlier.size - shared);
        assert.ok(similarity < 0.60, e.id + ': cross-section restatement in ' + section.heading);
      }
    }
    previous.push(...current);
  }
}
function validate(e: Entry, seen: Map<string, string>) {
  assert.match(e.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  nonblank(e.title);
  list(e.inventoryIds, 1);
  const row = byId.get(e.inventoryIds[0]);
  assert.ok(row, 'unknown inventory ID');
  const mapped = groups.get(row.canonicalKey)!;
  assert.deepEqual(e.inventoryIds.toSorted(), mapped.map(r => r.inventoryId).sort(), 'wrong canonical membership');
  assert.ok(Object.hasOwn(taxonomy, e.category), 'unknown taxonomy category');
  if (e.subcategory !== undefined) nonblank(e.subcategory);
  list(e.tags, 1);
  const summarySize = words(e.summary).length;
  assert.ok(summarySize >= 30 && summarySize <= 90, 'summary length');
  assert.ok(Array.isArray(e.sections) && new Set(e.sections.map(s => s.heading)).size >= 2, 'two distinct sections required');
  for (const s of e.sections) {
    nonblank(s.heading);
    list(s.paragraphs, 1);
    if (s.bullets !== undefined) list(s.bullets, 1);
  }
  assert.ok(Array.isArray(e.keyFacts) && new Set(e.keyFacts.map(f => f.fact)).size >= 3, 'three distinct facts required');
  for (const f of e.keyFacts) { nonblank(f.fact); nonblank(f.locator); }
  const limits = {read: 250, partial: 150, unavailable: 90, restricted: 90};
  assert.ok(Object.hasOwn(limits, e.access.status), 'access status');
  assert.match(e.access.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(e.access.checkedOn).toISOString().slice(0, 10), e.access.checkedOn, 'invalid check date');
  assert.ok(observations.get(row.canonicalKey)?.some(a => a.checkedAt.slice(0, 10) === e.access.checkedOn), 'date outside source reading evidence');
  if (e.access.status !== 'read') {
    const gap = e.sections.find(s => s.heading === 'What we could not verify');
    const date = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', dateStyle: 'long' }).format(new Date(e.access.checkedOn));
    assert.ok(gap?.paragraphs.some(p => p.includes(date) || p.includes(e.access.checkedOn)), 'missing dated gap');
  }
  nonblank(e.access.method);
  nonblank(e.access.note);
  for (const k of ['publisher','url','language','rights'] as const) nonblank(e.attribution[k]);
  assert.ok(mapped.some(r => r.url === e.attribution.url), 'attribution must identify the inventoried source');
  if (e.access.status !== 'read') assert.ok(e.sections.some(s => s.heading === 'What we could not verify'), 'missing gap');
  list(e.related, 2);
  assert.ok(e.related.every(id => id !== e.id && (localIds.has(id) || articleIds.has(id))), 'unresolved related target');
  assert.ok(e.related.some(id => articleIds.has(id) || entries.some(x => x.id === id && x.category !== e.category)), 'related target outside category required');
  const blocks = [...e.sections.flatMap(s => [...s.paragraphs, ...(s.bullets ?? [])]), ...e.keyFacts.map(f => f.fact)];
  const tokens = blocks.flatMap(words);
  assert.ok(tokens.length >= limits[e.access.status], 'insufficient body words: ' + tokens.length);
  const originals = new Set(shingles(mapped.flatMap(r => strings(raw(r))).flatMap(words)));
  const own = shingles(tokens);
  assert.ok(own.filter(phrase => !originals.has(phrase)).length / own.length >= 0.7, 'copied catalog shingles');
  checkSentences(e.id, blocks, seen);
  for (const block of [...blocks, e.summary]) {
    for (const quoted of block.matchAll(/“([^”]+)”|"([^"]+)"|«([^»]+)»|‘([^’]+)’|(?:^|\s)'([^']+)'(?=\s|[.,!?]|$)/gu)) {
      const phrase = quoted.slice(1).find(Boolean)!;
      assert.ok(words(phrase).length <= 30, 'inline quote exceeds 30 words');
      assert.fail('attributed quotations belong in the structured quotes field');
    }
  }
  checkEntryProse(blocks);
  const proseWords = words(e.sections.flatMap(section => section.paragraphs).join(' '));
  assert.ok(new Set(proseWords).size >= proseWords.length * 0.24, 'insufficient vocabulary diversity');
  assertRelevant(e);
  checkSectionRestatement(e);
  let quoted = 0;
  for (const q of e.quotes ?? []) {
    nonblank(q.text); nonblank(q.locator);
    const count = words(q.text).length;
    assert.ok(count <= 30, 'quote exceeds 30 words'); quoted += count;
  }
  assert.ok(quoted <= tokens.length * 0.15, 'quote fraction');
  const ids = new Set<string>();
  for (const v of e.embeds ?? []) {
    nonblank(v.title); nonblank(v.summary);
    const url = new URL(v.embedUrl);
    const watch = new URL(v.watchUrl);
    const youtube = v.provider === 'youtube';
    assert.ok(youtube || v.provider === 'vimeo');
    assert.equal(url.origin, youtube ? 'https://www.youtube-nocookie.com' : 'https://player.vimeo.com');
    assert.ok(!url.username && !url.password);
    assert.match(url.pathname, youtube ? /^\/embed\/[\w-]{11}$/ : /^\/video\/\d+$/);
    assert.equal(watch.protocol, 'https:');
    const id = url.pathname.split('/').pop()!;
    assert.ok(youtube ? ['www.youtube.com','youtube.com'].includes(watch.hostname) && watch.searchParams.get('v') === id : watch.hostname === 'vimeo.com' && watch.pathname === '/' + id);
    ids.add(id);
  }
  for (const media of mapped.filter(r => r.collection === 'mediaLinks')) {
    for (const item of raw(media).items ?? []) assert.ok(ids.has(new URL(item.url).pathname.split('/').pop()!), 'catalog video missing');
  }
}

test('each embedded entry satisfies schema, source membership, substance, rights and originality', () => {
  const seen = new Map<string, string>();
  for (const e of entries) {
    try { validate(e, seen); } catch (error) { throw new Error(e.id + ': ' + String(error), { cause: error }); }
  }
});
test('complete inventory and taxonomy are represented exactly once', () => {
  const mapped = entries.flatMap(e => e.inventoryIds);
  assert.equal(new Set(mapped).size, mapped.length);
  assert.equal(entries.length, groups.size, 'unwritten canonical sources');
  assert.deepEqual(mapped.sort(), inventory.map(r => r.inventoryId).sort());
  assert.deepEqual(new Set(entries.map(e => e.category)), new Set(Object.keys(taxonomy)));
});
const sample = entries.find(e => e.id === 'atlantis-level2')!;
for (const fixture of read('tests/fixtures/invalid-entries.json')) {
  test('reject ' + fixture.mutation, () => {
    const e = structuredClone(sample);
    const seen = new Map<string, string>();
    switch (fixture.mutation) {
      case 'link-only': e.sections = []; break;
      case 'short-body': e.sections.forEach(s => { s.paragraphs = ['One line.']; }); break;
      case 'catalog-copy': {
        const copy = e.inventoryIds.flatMap(id => strings(raw(byId.get(id)!))).join(' ');
        e.sections.forEach(s => { s.paragraphs = [copy]; }); break;
      }
      case 'duplicate-filler': {
        validate(e, seen);
        const second = structuredClone(entries.find(x => x.id === 'atlantis-star')!);
        second.sections[0].paragraphs.push(e.sections[0].paragraphs[0]);
        assert.throws(() => validate(second, seen), /repeated sentence/); return;
      }
      case 'long-quote': e.quotes = [{text: 'word '.repeat(31), locator: 'Opening'}]; break;
      case 'repeated-short-sentences': {
        const page = structuredClone(entries.find(item => item.id === 'boa-rules')!);
        for (const n of [1,2]) page.sections[0].paragraphs.push('Point '+n+': The players move together. The puck travels forward.');
        assert.throws(() => validate(page, seen), /duplicate paragraph within entry/);
        return;
      }
      case 'numbered-repetition':
      case 'random-hockey-words': {
        const bad = structuredClone(entries.find(item => item.id === 'boa-rules')!);
        const vocabulary = 'puck stick goal glove pool hockey referee swim tackle player fin mask snorkel penalty water flick pass wall shot lane formation forward'.split(' ');
        let seed = 37;
        function word() {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          return vocabulary[seed % vocabulary.length];
        }
        const repeated = fixture.mutation === 'numbered-repetition';
        const paragraphs = Array.from({ length: repeated ? 10 : 8 }, (_, n) => repeated
          ? 'Point ' + n + ': Underwater hockey is a fun team sport played at the bottom of a swimming pool by two teams of players.'
          : Array.from({length: 44}, word).join(' '));
        bad.sections = [{heading: 'Part one', paragraphs: paragraphs.slice(0, 4)}, {heading: 'Part two', paragraphs: paragraphs.slice(4)}, ...bad.sections.filter(section => section.heading === 'What we could not verify')];
        assert.throws(() => validate(bad, seen), new RegExp(fixture.message)); return;
      }
      default: assert.fail('unknown fixture');
    }
    assert.throws(() => validate(e, seen), new RegExp(fixture.message));
  });
}
test('reject missing, duplicated, foreign and misgrouped records and invalid dates', () => {
  for (const ids of [sample.inventoryIds.slice(1), [...sample.inventoryIds, sample.inventoryIds[0]], ['foreign'], [sample.inventoryIds[0], entries.find(e => e.id === 'atlantis-star')!.inventoryIds[0]]]) {
    assert.throws(() => validate({...sample, inventoryIds: ids}, new Map()), /canonical membership|duplicate list|unknown inventory/);
  }
  assert.throws(() => validate({...sample, access: {...sample.access, checkedOn: '2026-02-30'}}, new Map()), /invalid check date/);
});

test('each source-discovered player and catalogued video has a local presentation', () => {
  const ledger = read('docs/evidence/wiki-media.json') as Record<string, { source: string; items: { id: string; provider: string; basis: string }[] }>;
  for (const [slug, observation] of Object.entries(ledger)) {
    const entry = entries.find(e => e.id === slug)!;
    assert.equal(entry.attribution.url, observation.source);
    const players = new Set(entry.embeds?.map(video => video.provider + ':' + new URL(video.embedUrl).pathname.split('/').pop()));
    assert.deepEqual(players, new Set(observation.items.map(item => item.provider + ':' + item.id)), slug);
    observation.items.forEach(item => nonblank(item.basis));
  }
  for (const entry of entries.filter(e => e.embeds?.length)) assert.ok(ledger[entry.id]);
});

test('published access counts and gaps agree with every local source', () => {
  const gaps = read('research/embedded-gaps.json');
  assert.deepEqual(gaps.missingCanonicalKeys, []);
  assert.equal(gaps.representedRecords, inventory.length);
  const expected = entries.filter(e => e.access.status !== 'read');
  assert.deepEqual(gaps.gaps.map((g: {entry: string}) => g.entry).sort(), expected.map(e => e.id).sort());
  for (const status of ['read', 'partial', 'restricted', 'unavailable']) {
    assert.equal(gaps.accessCounts[status], entries.filter(e => e.access.status === status).length);
  }
  for (const entry of expected) {
    const gap = gaps.gaps.find((g: {entry: string}) => g.entry === entry.id);
    assert.equal(gap.reason, entry.sections.find(s => s.heading === 'What we could not verify')!.paragraphs.join(' '));
    assert.equal(gap.checkedOn, entry.access.checkedOn);
    assert.equal(gap.status, entry.access.status);
  }
});

test('inline quotations, typographic sentence endings and dates cannot bypass verification', () => {
  const excessive = structuredClone(sample);
  excessive.sections[0].paragraphs.push('“' + 'word '.repeat(31).trim() + '”');
  assert.throws(() => validate(excessive, new Map()), /inline quote exceeds/);
  const short = structuredClone(sample);
  short.sections[0].paragraphs.push('The author wrote “a quotation without a locator” here.');
  assert.throws(() => validate(short, new Map()), /structured quotes/);
  const seen = new Map<string, string>();
  const phrase = '“A player following the referee must wait for the signal before beginning the restart.”';
  checkSentences('first', [phrase + ' This sentence differs.'], seen);
  assert.throws(() => checkSentences('second', [phrase + ' Another ending.'], seen), /repeated sentence/);
  assert.throws(() => validate({...sample, access: {...sample.access, checkedOn: '2999-01-01'}}, new Map()), /outside source reading evidence/);
});

test('README and provenance state the same complete access totals as the live corpus', () => {
  const counts = Object.fromEntries(['read','partial','restricted','unavailable'].map(status=>[status,entries.filter(e=>e.access.status===status).length]));
  const line = counts.read+' read, '+counts.partial+' partial, '+counts.restricted+' restricted and '+counts.unavailable+' unavailable';
  for(const name of ['README.md','docs/PROVENANCE.md']) assert.ok(readFileSync(resolve(root,name),'utf8').includes(line),name);
});

test('each source has a distinct title in search and the library', () => {
  const titles = entries.map(entry => entry.title.normalize('NFKC').toLowerCase().trim());
  assert.equal(new Set(titles).size, entries.length);
});

test('every entry has a controlled topic and beginning players have a dedicated starting collection', () => {
  const topics = read('src/wiki/topics.json');
  const beginners = ['atlantis', 'atlantis-beginners', 'boa-intro', 'brazil-cbpds', 'club-gear', 'fvas-course', 'stirling-diy', 'tuha-beginners', 'uha-faq-safety', 'uha-videos'];
  assert.deepEqual(entries.filter(e => e.category === 'learn').map(e => e.id).sort(), beginners.sort());
  for (const e of entries) {
    assert.ok(Object.keys(topics[e.category]).length <= 8);
    assert.ok(topics[e.category][e.subcategory ?? '']?.length > 40, e.id);
  }
});

test('edition dates and the apnea experiment retain their primary-source context', () => {
  const reading = (id: string) => {
    const e = entries.find(entry => entry.id === id)!;
    return [e.summary, ...e.sections.flatMap(s => s.paragraphs)].join(' ');
  };
  assert.match(reading('cmas-equipment-download'), /v1\.1 June 2024/);
  assert.match(reading('ffessm-vol0'), /2025 amendment table.*2\.4\.2\.5.*2026 table explains.*version 13/);
  const study = reading('science-apnea');
  assert.match(study, /five times while pedalling.*faces immersed in thermoneutral water/);
  assert.match(study, /slowing of the heart could help explain the smaller oxygen loss/);
  assert.match(study, /Never practise breath holding alone or hyperventilate/);
});

test('entry titles identify the subject and edition without editorial notes', () => {
  for (const entry of entries) assert.doesNotMatch(entry.title, /version conflict|research note|unverified|could not verify/i);
  assert.equal(entries.find(e => e.id === 'atlantis-support')?.title, 'Atlantis Level 2: support after a pass');
});

test('source relevance rejects fluent unrelated hockey prose even with authentic BOA facts', () => {
  const boa = entries.find(e => e.id === 'boa-rules')!;
  assertRelevant(boa);
  const sentences: string[] = read('tests/fixtures/unrelated-hockey-prose.json');
  assert.equal(new Set(sentences).size, 20);
  const changed = { ...boa, sections: boa.sections.map((s, i) => ({
    heading: s.heading, paragraphs: sentences.filter((_, j) => j % boa.sections.length === i),
  })) };
  assert.throws(() => assertRelevant(changed), /insufficient source-specific terms/);
});

test('Chicago and Wellington video notes connect each topic with instruction', () => {
  for (const id of ['chicago-drills', 'wuha-l1-course']) {
    for (const video of entries.find(e => e.id === id)!.embeds!) {
      assert.doesNotMatch(video.summary, /title was available|topic only|promotional links only/);
      assert.ok(words(video.summary).length >= 9);
    }
  }
});

test('entry reading fields and attributions avoid internal source terminology', () => {
  for (const entry of entries) {
    const reading = [entry.title, entry.summary, entry.tags, entry.sections, entry.keyFacts, entry.attribution.publisher, entry.attribution.rights, entry.embeds];
    assert.doesNotMatch(strings(reading).join(' '), /\bcatalog(?:ue)?(?:s|d|ued)?\b|research record|\bindexed\b|geocod\w*|unpinned|crowd.map|version conflict|\bthe record\b|\bthis entry\b|parts of the research|led researchers|(?:supplier|source) reviewers?|should be attributed|reproducible citation|is evidence of|as evidence of|direct evidence of|a (?:history )?researcher can cite|when citing (?:this page|the document)/i, entry.id);
  }
});

test('major documents contain located, sustained coverage in section prose', () => {
  const required = ['ffessm-vol1','ffessm-vol2','ffessm-guide','atlantis','wuha-l1-standard','tssf-coaching','wuha-manual','italian-manual','atlantis-level2','usoa-training','fipsas-hockey','nob-regulations','fpas-rules','ffessm-rules','boa-rules','czech-library'];
  const additional = ["wa-junior-coaches", "ais-breathhold", "atlantis-132", "auf-breath-hold-statement", "aufq-concussion-2024", "berlin-technique", "brazil-acre-study", "chicago-drills", "cmas-antidoping-2026", "cmas-clean-education", "cmas-ref-course", "cmas-citizenship-2025", "cmas-eligibility", "cmas-internal-2024", "cmas-rules-v13", "cmas-tournament-v1", "fedas-spanish-historical", "ffessm-ie", "ffessm-ref-training", "ffessm-rifahs", "ffessm-vol0", "fipsas-circular-2025-26", "nz-concussion-2019", "quebec-instructors", "sauwhf-concussion-2024", "science-hemoptysis", "science-submersion", "sfuwh-formations", "singapore-constitution", "tuha-beginners", "tuha-training", "uwh-injury-study-2024", "uwh-spums-2022", "uwh-submersion-study-2023", "uwhref-l3-assessment", "wada-list", "wuha-l1-course", "wuha-l1-quickref", "wuha-signals-course"];
  // Check locators even on shorter works in the original inspection cohort.
  for (const id of [...required, ...additional]) {
    const entry = entries.find(e => e.id === id)!;
    assert.ok(entry.keyFacts.every(fact => fact.locator?.trim()), id);
  }
  type Extent = {pageCount: number; source: string; edition?: string; originalSource?: string; basis: string; multiChapter?: boolean; containerPageCount?: number; itemPages?: [number, number][]};
  const extents: Record<string, Extent> = read('docs/evidence/source-extents.json');
  for (const entry of entries) {
    const extent = extents[entry.id];
    assert.equal(entry.pageCount, extent?.pageCount, entry.id);
    const major = !!extent && (extent.pageCount >= 10 || extent.multiChapter === true);
    assert.equal(entry.scale, major ? 'major' : undefined, entry.id);
    if (!extent) continue;
    assert.equal(extent.source, entry.extentUrl ?? entry.attribution.url);
    if (extent.originalSource) {
      assert.equal(extent.originalSource, entry.attribution.url);
      assert.notEqual(extent.source, extent.originalSource);
      assert.equal(entry.extentEdition, extent.edition);
    }
    assert.ok(extent.basis && Number.isInteger(extent.pageCount) && extent.pageCount > 0, entry.id);
    assert.deepEqual(entry.itemPages, extent.itemPages);
    assert.equal(entry.containerPageCount, extent.containerPageCount);
    if (extent.itemPages || extent.containerPageCount) {
      const pages = new Set<number>();
      for (const [first, last] of extent.itemPages!) {
        assert.ok(Number.isInteger(first) && Number.isInteger(last) && first >= 1 && last >= first && last <= extent.containerPageCount!);
        for (let page = first; page <= last; page++) pages.add(page);
      }
      assert.equal(pages.size, entry.pageCount, entry.id);
    }
    if (!major) continue;
    assert.ok(entry.keyFacts.every(fact => fact.locator?.trim()), entry.id);
    if (entry.access.status !== 'read') {
      assert.equal(entry.fullTextUnavailable, true, entry.id);
      assert.ok(entry.fullTextUnavailableReason?.trim(), entry.id);
      assert.ok(entry.sections.some(section => section.heading === 'What we could not verify' && section.paragraphs[0]?.length), entry.id);
      continue;
    }
    assert.equal(entry.fullTextUnavailable, undefined, entry.id);
    const body = entry.sections.flatMap(section => [...section.paragraphs, ...(section.bullets ?? [])]).join(' ');
    const floor = extent.pageCount >= 40 ? 900 : 600;
    assert.ok(Math.min(words(body).length, body.trim().split(/\s+/u).length) >= floor, entry.id + ' needs ' + floor + ' body words');
  }
  for (const id of ['ffessm-guide','italian-manual','cmas-antidoping-2026','ffessm-vol2','cmas-rules-v13','wuha-manual','wuha-signals-course','fedas-spanish-historical','ffessm-vol0','france-directory-2023','hydro-school-guide','treatise-fouls-en','treatise-fouls-es','treatise-fouls-fr']) assert.ok(extents[id]?.pageCount >= 10, id);

});

test('editorial commentary is confined to one short access limitation', () => {
  const phrase = /(?:this|that|the|those) distinctions? matters?|is evidence for|(?:a|the) (?:visitor|reader|coach) looking for|does not establish/i;
  for (const entry of entries) {
    const matches = entry.sections.flatMap(s => s.paragraphs.filter(p => phrase.test(p)).map(text => ({heading:s.heading,text})));
    assert.ok(matches.length <= 1, entry.id);
    for (const m of matches) {
      assert.equal(m.heading,'What we could not verify',entry.id);
      assert.ok(words(m.text).length <= 80,entry.id);
    }
  }
});

test('every short read page has its own source inspection and retention reason', () => {
  type Review = { url: string; decision: 'expanded' | 'retained'; detail: string; baselineBodyWords?: number };
  const reviews: Record<string, Review> = read('docs/evidence/short-source-review.json');
  const baseline = Object.values(reviews).filter(review => review.baselineBodyWords !== undefined);
  assert.equal(baseline.length, 180, 'round 3 short-page cohort');
  assert.ok(baseline.every(review => Number.isInteger(review.baselineBodyWords) && review.baselineBodyWords! < 260));
  for (const [id, review] of Object.entries(reviews)) {
    assert.equal(review.url, entries.find(e => e.id === id)?.attribution.url, id);
    assert.ok(['expanded', 'retained'].includes(review.decision), id);
    nonblank(review.detail);
  }
  const reasons = new Set<string>();
  for (const entry of entries.filter(e => e.access.status === 'read')) {
    const body = entry.sections.flatMap(s => [...s.paragraphs, ...(s.bullets ?? [])]).join(' ');
    if (body.trim().split(/\s+/u).length >= 260) continue;
    const review = reviews[entry.id];
    assert.ok(review, 'missing short-source review: ' + entry.id);
    assert.equal(review.decision, 'retained', entry.id);
    assert.ok(words(review.detail).length >= 9 && !reasons.has(review.detail), entry.id);
    reasons.add(review.detail);
    assert.ok(!body.includes(review.detail), 'inspection reason leaked into Reading: ' + entry.id);
  }
});

test('rules and safety articles teach from their sources beyond the opening summary', () => {
  const sections: {slug: string}[] = read('research/uwh_rules_safety.json').wiki_sections;
  const aliases: Record<string, string> = {
    'rules-and-version-guide': 'rules',
    'safe-practice-and-emergency-plans': 'safety',
  };
  for (const { slug } of sections) {
    const article = articles.find(a => a.id === (aliases[slug] ?? slug))!;
    assert.ok(article.sections.length >= 2);
    assert.ok(article.sections.every(s => s.body !== article.summary), slug);
    assert.ok(article.sections.slice(0, 2).every(s => words(s.body).length >= 30), slug);
  }
});

test('broadcast descriptions identify each feed and distinguish the youth formats', () => {
  const broadcasts = (id: string) => entries.find(e => e.id === id)!.embeds!;
  for (const entry of entries) {
    const notes = entry.embeds?.map(video => video.summary) ?? [];
    assert.equal(new Set(notes).size, notes.length, entry.id + ': repeated video note');
  }
  const feeds = broadcasts('ffessm-video');
  assert.equal(feeds.length, 6);
  for (const video of feeds) {
    const [day, feed] = video.title.split(' · ');
    assert.ok([day, feed, 'Sarcelles', 'Division 1'].every(term => video.summary.includes(term)), video.title);
  }
  const news = broadcasts('uwhnews');
  for (const video of news.filter(v => /Cahors|Le Puy/i.test(v.title))) {
    assert.match(video.summary, /Cahors/.test(video.title) ? /three-against-three/ : /six-against-six/);
  }
});

test('B4 expansions add verifiable material beyond the former summaries', () => {
  const expected = new Map<string, RegExp[]>([
    ['fvas-course', [/prospective judges/i, /digital learning materials/i, /registration form/i, /WhatsApp group/i]],
    ['blake-evolution', [/kitchen table/i, /bicycle or bus/i, /cuttle to gully/i, /Willis had to cast the disc/i]],
    ['cmas-results', [/eighth Asian Cup/i, /Europe–Africa has six/i, /Asia–Oceania.*first five days/i]],
  ]);
  for (const [id, details] of expected) {
    const e = entries.find(entry => entry.id === id)!;
    const paragraphs = e.sections.flatMap(section => section.paragraphs).join(' ');
    for (const detail of details) assert.match(paragraphs, detail, id);
  }
});

test('round-four CMAS downloads document the inspected artifact and its extent', () => {
  const ledger = read('docs/evidence/wiki-retrieval.json').observations;
  const expected = {'cmas-corner':5,'cmas-tiebreak-2023':8,'cmas-ref-standards':5,'cmas-ref-course':12,'cmas-ref-overview':6,'cmas-ref-code-2025':4,'cmas-internal-2024':14,'cmas-citizenship-2025':11,'cmas-eligibility':11};
  for (const [id, pages] of Object.entries(expected)) {
    const e = entries.find(entry => entry.id === id)!;
    assert.equal(e.access.status,'read',id);
    assert.equal(e.pageCount,pages,id);
    const evidence = ledger.find((row: {round4Inspection?: {requestedUrl:string}}) => row.round4Inspection?.requestedUrl === e.attribution.url)?.round4Inspection;
    assert.deepEqual(evidence.inspectedPages,[1,pages]);
    assert.match(evidence.sha256,/^[0-9a-f]{64}$/);
  }
});

test('reader gap statements use ordinary publication and availability language', () => {
  for (const entry of entries.filter(e => e.access.status !== 'read')) {
    const gap = entry.sections.find(s => s.heading === 'What we could not verify')!;
    assert.doesNotMatch(gap.paragraphs.join(' '), /\b(?:DNS|certificates?|Chromium|retrieval|HTTPS?|403|404|fetch(?:ed)?|requests?)\b/i, entry.id);
  }
});

test('FPAS online course identifies the assessed modules and placement work', () => {
  const e = entries.find(item => item.id === 'fpas-course')!;
  assert.match(e.sections.flatMap(s => s.paragraphs).join(' '), /placement dossier and report/);
  assert.equal(e.scale, undefined);
});

test('source titles, publishers and subjects use reader-facing names', () => {
  for (const e of entries)
    assert.doesNotMatch([e.title,e.subcategory,e.attribution.publisher].join(' '), /historical attribution|historical supplier name|supplier history and exclusions|(?:product|category) navigation|order listing/i, e.id);
});

test('source prose omits commentary about how to report the subject', () => {
  for (const e of entries)
    assert.doesNotMatch(e.sections.flatMap(s => s.paragraphs).join(' '), /would misstate|does not turn|serve different purposes|merely writing|this explains why counting|does not give a production time/i,e.id);
});

test('results, manufacturers and broadcasts identify their subject in concrete terms', () => {
  for (const [id, details] of Object.entries({
    'cmas-results': [/5–4 in sudden death/, /China won three golds/],
    'spearmaster-home': [/pink model is soft/i, /webbing 25 millimetres/],
    'ffessm-video': [/Division 1/, /Sarcelles/, /Dinan/, /Le Chesnay/, /7 and Sunday 8 November/, /court one and court two/],
  })) {
    const e = entries.find(s => s.id === id)!;
    for (const pattern of details) assert.match(e.sections.flatMap(s => s.paragraphs).join(' '), pattern,id);
    assert.doesNotMatch(e.keyFacts.map(k => k.fact).join(' '), /icon|microphone line|product link/i,id);
  }
});

test('the BOA suffix attack fails specifically on cross-section restatement', () => {
  const fixture = read('tests/fixtures/restated-source.json');
  const e = structuredClone(entries.find(item => item.id === fixture.source)!);
  validate(e,new Map());
  const paragraphs = e.sections.slice(0, fixture.firstSections).flatMap(s => s.paragraphs)
    .map(p => p.split(/(?<=[.!?])\s+/u).map(sentence => sentence.replace(/[.!?]$/, '') + fixture.suffix).join(' '));
  e.sections.push({heading:fixture.heading, paragraphs});
  assert.throws(() => validate(e,new Map()), /cross-section restatement/);
});

test('Québec club venues appear once when the game and instructor sections are combined', () => {
  const entry = entries.find(e => e.id === 'quebec-instructors')!;
  const check = (sections: Entry['sections']) => {
    for (const venue of [/Joseph.Charbonneau/i, /Complexe Desjardins/i, /Pierre.Harvey/i]) {
      const matches = sections.filter(s => s.paragraphs.some(p => venue.test(p)));
      assert.equal(matches.length, 1, 'repeated or missing venue: ' + venue.source);
    }
  };
  check(entry.sections);
  const repeated = { heading: 'Additional clubs', paragraphs: [
    'In Montréal players practice at Joseph-Charbonneau. The two Rimouski pools are Pierre-Harvey and Complexe Desjardins.',
  ] };
  assert.throws(() => check([...entry.sections, repeated]), /repeated or missing venue/);
});

test('directories and results give readers the subject without instructions for editors', () => {
  const editorial = /\ba researcher (?:who|looking)|\b(?:an|the) atlas (?:collecting|can use|should)|\b(?:hockey|research|supplier) lead\b|\blead for researching\b|for a directory editor|in an atlas|spatial matching|a search keyed solely|keep the host and division|the navigation (?:mixes|separates)|when documenting university club recognition/i;
  for (const e of entries) {
    const fields = [e.summary, ...e.sections.flatMap(s => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]), ...e.keyFacts.map(f => f.fact)];
    for (const field of fields) assert.doesNotMatch(field, editorial, e.id);
  }
});

test('the Czech pool instructions and Portuguese course assessment each appear once', () => {
  const course = entries.find(e => e.id === 'fpas-course')!;
  const publicText = course.sections.filter(s => s.heading !== 'What we could not verify').flatMap(s => s.paragraphs);
  assert.doesNotMatch(publicText.join(' '), /learner account|login|log in/i);
  const courseText = [...publicText, ...course.keyFacts.map(f => f.fact)].join(' ');
  assert.equal((courseText.match(/(?:thirteen|13) tests/gi) ?? []).length, 1);
  const sheet = entries.find(e => e.id === 'czech-safety-2026')!;
  const pool = sheet.sections.find(s => /pool/i.test(s.heading))!;
  const instructions = pool.paragraphs.join(' ');
  assert.equal((instructions.match(/\bjump(?:ing)?\b/gi) ?? []).length, 1);
  assert.equal((instructions.match(/enter(?:ing)? the water/gi) ?? []).length, 1);
});

test('the v13 infringements are individually numbered and the sanction guide identifies repeat offences', () => {
  const sections = entries.find(entry => entry.id === 'cmas-rules-v13')!.sections;
  const clauses = sections.find(section => section.heading.includes('rule 16.3'))!.bullets!;
  assert.deepEqual(clauses.map(clause => clause.split(' — ')[0]), Array.from({length: 24}, (_, i) => '16.3.' + (i + 1)));
  assert.match(clauses[23], /flick/i);
  assert.match(sections.flatMap(section => section.paragraphs).join(' '), /17\.7\.1.*first and second.*accidental and deliberate.*third occurrence/);
});
