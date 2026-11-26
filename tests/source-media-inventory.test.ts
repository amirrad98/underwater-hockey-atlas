import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

interface Asset { provider: string; embedUrl?: string; type: string; decision: string; title: string; url: string; subject: string }
interface Review { id: string; inspection: string; media: Asset[]; attempts: { url: string; result: string; sha256?: string }[] }
const reviews = JSON.parse(readFileSync('docs/evidence/media-inventory.json','utf8')) as Review[];
const row = (id: string) => reviews.find(r => r.id === id)!;

test('inventory identifies every canonical source and distinguishes unavailable editions', () => {
  assert.deepEqual(reviews.map(r => r.id).sort(), readdirSync('content/entries').map(f => f.replace(/\.json$/, '')).sort());
  for (const r of reviews) {
    assert.ok(r.attempts.length, r.id);
    for (const a of r.attempts.filter(a => a.result === 'PDF')) assert.match(a.sha256 ?? '', /^[0-9a-f]{64}$/);
  }
  assert.match(row('ffessm-vol0').inspection, /archived source inspected/);
  assert.ok(row('ffessm-vol0').media.some(m => m.url.includes('/0001/13/') && m.title.includes('September 2025')));
  assert.ok(row('ffessm-vol0').media.some(m => m.url.includes('/0001/15/')));
  assert.equal(row('excluded-1').inspection, 'archived source inspected');
  assert.ok(row('excluded-1').media.some(m => m.title.includes('Breier')));
  assert.deepEqual(reviews.filter(r => r.inspection === 'access gap').map(r => r.id), ['boa-intro','excluded-5']);
  for (const r of reviews.filter(r => ['archived source inspected', 'publisher equivalent inspected'].includes(r.inspection))) {
    assert.ok(r.attempts.some(a => a.result === 'equivalent body' && /^[0-9a-f]{64}$/.test(a.sha256 ?? '')),r.id);
  }
});

test('source review includes hosted films and vector figures and excludes promotional chrome', () => {
  for (const id of ['club-home', 'uwhportal', 'ckpg-2023', 'ckpg-2026']) {
    assert.ok(row(id).media.some(a => a.type === 'video' && a.decision === 'watch card'),id);
  }
  assert.ok(row('club-home').media.some(a => a.title === 'Nationals highlight'));
  for (const code of ['1A','1B','1C','1D','1E','3A']) {
    assert.ok(row('cmas-rules-v13').media.some(a => a.title.startsWith('FIGURE ' + code + ' ')),code);
  }
  assert.ok(!row('uwhnews').media.some(a => /de PSP 2023/.test(a.title)));
  assert.ok(!reviews.flatMap(r => r.media).some(a => /btn_go_gray|nophoto\.gif|QR-store-link-kindle|white instagram icon|spinner\._CB/i.test(a.title+' '+a.url)));
});

test('publisher review strips parked-domain trackers and excludes cross-sport promotions', () => {
  assert.doesNotMatch(JSON.stringify(reviews), /[?&]impId=/i);
  assert.ok(!row('fvas-course').media.some(m => /cabecerafvas|bannerpescadores|calendario2026/.test(m.url)));
  assert.ok(row('fvas-course').media.some(m => /curso-intro-hockeysub/.test(m.url)));
});

test('every inventoried player has an exact privacy-enhanced host and matching provider identity', () => {
  for (const r of reviews) {
    for (const m of r.media.filter(m => m.decision === 'embed')) {
      const player = new URL((m as Asset & {embedUrl: string}).embedUrl);
      const watch = new URL(m.url);
      if (player.origin === 'https://www.youtube-nocookie.com') {
        assert.match(player.pathname,/^\/embed\/[\w-]{11}$/);
        assert.equal(watch.hostname, 'www.youtube.com');
        assert.equal(watch.searchParams.get('v'), player.pathname.split('/').pop());
      } else {
        assert.equal(player.origin, 'https://player.vimeo.com');
        assert.match(player.pathname,/^\/video\/\d+$/);
        assert.equal(watch.origin,'https://vimeo.com');
        assert.equal('/video'+watch.pathname,player.pathname);
      }
    }
  }
});

test('refused photographs exclude shop gift certificates and federation footer buttons', () => {
  const refused = reviews.flatMap(r => r.media.filter(m => m.decision.startsWith('not reusable')));
  assert.ok(!refused.some(m => /footeryt|gift.certificate/i.test(m.title+' '+m.url)));
});

test('related video placements follow the programme subject', () => {
  const routes = (a: Asset) => (a as Asset & {placements: {route: string}[]}).placements.map(p => p.route);
  for (const m of row('uwhnews').media.filter(m => /^flickback/i.test(m.title))) {
    assert.ok(!routes(m).includes('#/atlas/wiki/passing'));
    assert.ok(routes(m).includes('#/atlas/wiki/category/competition/match-broadcasts'));
  }
  const nationals = row('nationals-2026-report').media.find(m => m.title === 'Canadian nationals 2026')!;
  assert.ok(routes(nationals).includes('#/atlas/wiki/source/canada-nationals-2026'));
  assert.ok(routes(row('tasmania').media.find(m => m.title.endsWith('Tasmania promo'))!).includes('#/atlas/wiki/start-here'));
});

test('every player target shipped to the browser matches the licensed presentation ledger', () => {
  const projection: {pages:Record<string,string[]>; records:Record<string,{url:string;embedUrl?:string}>} =
    JSON.parse(readFileSync('src/wiki/media-pages.json','utf8'));
  const allowed = new Set(reviews.flatMap(r => r.media.filter(m => m.decision === 'embed').map(m =>
    m.url+' '+(m as Asset & {embedUrl:string}).embedUrl)));
  const actual = new Set(Object.values(projection.records).filter(v => v.embedUrl).map(v => v.url+' '+v.embedUrl));
  assert.deepEqual([...actual].sort(), [...allowed].sort());
});

test('roster captions and ACT camera photograph labels reflect their sources', () => {
  const portraits = reviews.flatMap(r => r.media.filter(m => m.title.startsWith('portrait-')));
  assert.equal(portraits.length, 12);
  for (const p of portraits) assert.doesNotMatch(p.subject, /\.\./);
  const photos = row('act-club').media.filter(m => /\/GOPR/i.test(m.url));
  assert.ok(photos.length);
  for (const p of photos) assert.match(p.title, /photograph/i);
});

test('supplementary fins appear with general equipment and identify the brand', () => {
  assert.ok(!row('breier').media.some(m => /Technisub/.test(m.title)));
  assert.ok(row('tuha-equipment').media.some(m => /Technisub/.test(m.title) && /Technisub/.test(m.subject)));
  const dive = row('atlantis-strike').media.find(m => m.decision === 'added')!;
  assert.doesNotMatch(JSON.stringify(dive), /approach to the first puck/i);
});

test('YouTube is spelled consistently in the ledger and shipped records', () => {
  const projection = JSON.parse(readFileSync('src/wiki/media-pages.json','utf8'));
  for (const records of [reviews.flatMap(r => r.media), Object.values(projection.records)]) {
    const youtube = (records as {provider:string}[]).filter(m => m.provider.toLowerCase() === 'youtube');
    assert.ok(youtube.length);
    assert.ok(youtube.every(m => m.provider === 'YouTube'));
  }
});

test('archived photographs retain original publisher URLs and substantive backgrounds', () => {
  for (const r of reviews.filter(r => r.inspection === 'archived source inspected')) {
    for (const m of r.media) assert.match(m.url, /^https?:\/\//);
  }
  for (const name of ['hockey_regulations.webp','hockey_how_it_work.webp','hockey_how_it_work_2.webp']) {
    assert.ok(row('cmas-regulations').media.some(m => m.url.endsWith(name) && m.decision.startsWith('not reusable')));
  }
  assert.ok(!row('bentfish').media.some(m => /splatt/.test(m.url)));
});

test('programme descriptions support every summary and each title-only label', () => {
  const reviewsById: Record<string,{providerUrl:string;summary:string;titleOnly:boolean;descriptionKind:string;descriptionExcerpt:string;reason?:string}> =
    JSON.parse(readFileSync('docs/evidence/video-descriptions.json','utf8'));
  const shipped: Record<string,{type:string;url:string;embedUrl?:string;titleOnly?:boolean;subject:string}> =
    JSON.parse(readFileSync('src/wiki/media-pages.json','utf8')).records;
  const checked = new Set<string>();
  const programmes = new Map<string,string>();
  for (const video of Object.values(shipped).filter(m => m.type === 'video')) {
    const identity = video.embedUrl ?? video.url;
    if (video.embedUrl) {
      const id = new URL(video.embedUrl).pathname.split('/').pop()!;
      const evidence = reviewsById[id];
      assert.ok(evidence, id);
      assert.equal(video.subject,evidence.summary,id);
      assert.equal(video.titleOnly,evidence.titleOnly,id);
      const claimsLimitedEvidence = /(?:\bonly\b.{0,35}\b(?:title|promotional links?)\b|\btitle\b.{0,45}\bonly\b|title[- ]only|(?:no|empty) (?:public )?description|(?:only|just|solely) (?:links|boilerplate)|(?:promotional links?|boilerplate) only)/i;
      if (claimsLimitedEvidence.test(video.subject)) assert.equal(video.titleOnly, true, id);
      if (video.titleOnly) {
        assert.ok(['empty','boilerplate'].includes(evidence.descriptionKind),id);
        assert.ok(evidence.reason,id);
        assert.equal(evidence.descriptionExcerpt.trim().length === 0, evidence.descriptionKind === 'empty',id);
      }
      checked.add(id);
    }
    assert.equal(programmes.get(video.subject) ?? identity, identity, video.subject);
    programmes.set(video.subject,identity);
  }
  assert.deepEqual([...checked].sort(), Object.keys(reviewsById).sort());
  for (const [id,detail] of Object.entries({
    MTIWlqqpIKw:/direction/, AhpAhXNYsPs:/two years/, SKtATRlnhfA:/15 May 2018/,
    '58n0ltknukw':/4.5-metre/, '77cvG8BWt5w':/Singapore/,
  })) assert.match(reviewsById[id].summary,detail,id);
});

test('chapter summaries distinguish timing, parallel games and panel discussion', () => {
  const descriptions: Record<string,{summary:string;descriptionExcerpt:string}> = JSON.parse(readFileSync('docs/evidence/video-descriptions.json','utf8'));
  for (const [id,time,subject] of [
    ['2QF68Nzl_PI','17:57','Le Chesnay'], ['YKcS92CZocU','01:15','7–0'],
    ['6cmDGgV8RKM','09:50','Saint-Malo'], ['A__7FPGDEvM','25:28','panel debates'],
    ['Rdgjsf-PpJA','00:59','two games'], ['vE3HM0Z5XLU','00:02:15','while'],
  ]) {
    assert.ok(descriptions[id].descriptionExcerpt.split('\n').some(l => l.trimStart().startsWith(time)),id);
    assert.ok(descriptions[id].summary.includes(time) && descriptions[id].summary.includes(subject),id);
  }
});

test('the French procedures reading and registers distinguish both inspected editions', () => {
  const load = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
  const entry = load('content/entries/ffessm-vol0.json');
  const extent = load('docs/evidence/source-extents.json')[entry.id];
  const review = row(entry.id);
  const original = review.attempts.find(a => a.result === 'equivalent body');
  const successor = review.attempts.find(a => a.result === 'PDF');
  assert.ok(original && successor);
  assert.equal(entry.access.status, 'read');
  assert.equal(entry.pageCount, 46);
  assert.equal(extent.pageCount, entry.pageCount);
  assert.equal(entry.extentUrl, extent.source);
  assert.equal(extent.source, original.url);
  assert.equal(extent.edition, 'September 2025 original, version 13');
  assert.equal(extent.successor.pageCount, 47);
  assert.equal(extent.successor.source, successor.url);
  assert.match(extent.successor.edition, /October 2026.*14/);
  assert.match(JSON.stringify(entry.sections), /Figures 3A–3F/);
  assert.equal(entry.fullTextUnavailable, undefined);
  const index = load('src/wiki/source-index.json');
  assert.equal(index.find((e: {id: string}) => e.id === entry.id).status, 'read');
  const gaps = load('research/embedded-gaps.json');
  assert.ok(!gaps.gaps.some((g: {entry: string}) => g.entry === entry.id));
  for (const file of ['README.md', 'docs/PROVENANCE.md']) {
    assert.match(readFileSync(file, 'utf8'), /September 2025 original \(46 pages\).*October 2026 successor \(47 pages\)/);
  }
});

test('only the two accepted access limits remain and club videos retain summarized watch links', () => {
  const gaps = reviews.filter(r => r.inspection === 'access gap');
  assert.deepEqual(gaps.map(r => r.id).sort(), ['boa-intro', 'excluded-5']);
  for (const r of gaps) {
    assert.ok(r.attempts.some(a => a.url.includes('archive.org/wayback/available')));
    assert.ok(r.attempts.some(a => a.url.includes('/cdx/search/cdx')));
  }
  const videos = reviews.flatMap(r => r.media).filter(m => m.type === 'video');
  for (const [provider, placements, distinct] of [['Instagram', 30, 5], ['UNBC TimberWhales', 8, 8]] as const) {
    const cards = videos.filter(m => m.provider === provider);
    assert.equal(cards.length, placements);
    assert.equal(new Set(cards.map(c => c.url)).size, distinct);
    assert.ok(cards.every(c => c.decision === 'watch card' && !c.embedUrl && c.subject.trim()));
  }
});

test('multi-match summaries describe the complete guide and identify representative fixtures', () => {
  const records: Record<string, {summary:string;descriptionExcerpt:string;matchCount?:number}> =
    JSON.parse(readFileSync('docs/evidence/video-descriptions.json','utf8'));
  const guides = Object.values(records).filter(r => r.matchCount !== undefined);
  const additionalIds = [
    'pk-mESgihzQ','jJ17yS4yY1k','3YrqoLxsx7w','YKcS92CZocU','6cmDGgV8RKM','KPVlkCYtrQE','GZRyRtvhpY4',
    '2QF68Nzl_PI','huT8sRdHuz4','fjqcTXbIdW0','2AwUEcmgxiE','qQMiKxDiDTw','Rdgjsf-PpJA','vE3HM0Z5XLU','ehzjD6ifj0c',
  ];
  assert.equal(Object.entries(records).filter(([id,r]) => r.matchCount && !additionalIds.includes(id)).length, 52);
  assert.equal(guides.length, 67);
  for (const id of additionalIds) assert.ok(records[id].matchCount, id);
  for (const r of Object.values(records)) {
    const matches = r.descriptionExcerpt?.split('\n').filter(l =>
      /^\d{1,2}:/.test(l) && /\bvs\b|\b\d+[-–]\d+\b|\s[-–]\s/i.test(l)) ?? [];
    if (matches.length >= 3 && !/panel|Q&A|FLICKBACK|On Avoine/.test(r.summary)) assert.ok(r.matchCount, r.summary);
    assert.doesNotMatch(r.summary, /^The (?:match list records|first listed game starts)/);
  }
  assert.equal(records['3YrqoLxsx7w'].matchCount, 47);
  assert.match(records['Rdgjsf-PpJA'].summary, /at least 29 matches/);
  assert.match(records['vE3HM0Z5XLU'].summary, /at least 42 matches/);
  assert.match(records['A__7FPGDEvM'].summary, /women’s.*25:28.*panel debates.*advantage/);
  assert.match(records['sPp0SA2_Jco'].summary, /pool by pool.*sudden death/);
  for (const r of Object.values(records)) assert.doesNotMatch(r.summary, /broadcast guide lists|^At [\d:]+, (?:the|this) (?:broadcast|guide|schedule)/i);
  for (const r of guides) {
    assert.ok(r.matchCount! >= 3 && r.descriptionExcerpt.split('\n').length >= r.matchCount!);
    assert.ok(r.summary.includes(r.matchCount + ' matches'));
    assert.ok((r.summary.match(/ v /g) ?? []).length >= 3);
  }
  assert.equal(records.MfGZhrbKTQ4.matchCount, 20);
  assert.equal(records.ki5hJPPCJGI.matchCount, 35);
  assert.equal(records.hMOnqh1sh7A.matchCount, 29);
});

test('Chicago drills retain neutral descriptions on every occurrence of a shared programme', () => {
  const drills = row('chicago-drills').media.filter(m => m.embedUrl);
  assert.equal(drills.length, 10);
  const titles = drills.map(m => m.title);
  assert.ok(titles.includes('Star drill') && titles.includes('Introduction to the flick'));
  for (const drill of drills) {
    for (const m of reviews.flatMap(r => r.media).filter(m => m.embedUrl === drill.embedUrl)) {
      assert.doesNotMatch(m.subject, /Atlantis|Chicago/i);
      assert.equal(m.subject, drill.subject);
    }
  }
});

test('the Nova promotional listing stays on its source page with a title-only label', () => {
  const projection = JSON.parse(readFileSync('src/wiki/media-pages.json','utf8'));
  const routes = (Object.entries(projection.pages) as [string,string[]][]).filter(([,ids]) =>
    ids.some(id => projection.records[id].embedUrl?.endsWith('/JoiUTu4emcE')));
  assert.deepEqual(routes.map(([route]) => route), ['#/atlas/wiki/source/nova-club']);
  const promo = row('nova-club').media.find(m => m.embedUrl?.endsWith('/JoiUTu4emcE'));
  assert.ok(promo && promo.decision === 'embed');
  const review = JSON.parse(readFileSync('docs/evidence/video-descriptions.json','utf8')).JoiUTu4emcE;
  assert.equal(review.titleOnly, true);
  assert.equal(review.descriptionKind, 'boilerplate');
});
