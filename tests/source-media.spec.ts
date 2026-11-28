import { auditAtlas, officialEmbedUrl } from './official-players';

import { test, expect, type Request } from '@playwright/test';
import { readFileSync } from 'node:fs';

interface RecordItem { type: string; decision: string; title: string; url: string; embedUrl?: string; placements?: { route: string }[] }
interface SourceReview { id: string; media: RecordItem[] }
const ledger: SourceReview[] = JSON.parse(readFileSync('docs/evidence/media-inventory.json','utf8'));
const pages = new Map<string,Map<string,RecordItem>>();
for (const entry of ledger) {
  for (const m of entry.media.filter(m => m.type === 'video' && ['watch card','embed'].includes(m.decision))) {
    for (const route of ['#/atlas/wiki/source/'+entry.id, ...(m.placements ?? []).map(p => p.route)]) {
      const cards = pages.get(route) ?? new Map<string,RecordItem>();
      if (!cards.has(m.embedUrl ?? m.url)) cards.set(m.embedUrl ?? m.url,m);
      pages.set(route,cards);
    }
  }
}

const providerHost = /^https:\/\/(?:(?:[\w-]+\.)*youtube(?:-nocookie)?\.com|player\.vimeo\.com)\//;

for (const [slug, ceiling] of [
  ['category/competition/match-broadcasts', 0],
  ['source/uwhnews', 0],
  ['fouls-signals-and-interpretations', 6],
] as const) {
  test('bounds initial player requests on '+slug, async ({page, isMobile}) => {
    const width = isMobile ? 390 : 1440;
    await page.setViewportSize({width, height: isMobile ? 844 : 1000});
    const attempts: string[] = [];
    page.on('request', request => {
      if (providerHost.test(request.url())) attempts.push(request.url());
    });
    // Count navigation attempts even when the provider is unreachable.
    await page.route(providerHost, route => route.abort());
    const route = '#/atlas/wiki/'+slug;
    await page.goto('/underwater-hockey-atlas/'+route);
    const cards = page.locator('.wk-video');
    await expect(cards).toHaveCount(pages.get(route)!.size);
    const groups = page.locator('.wk-video-group');
    if (ceiling === 0) {
      expect(await groups.count()).toBeGreaterThan(0);
      await expect(page.locator('.wk-video-group[open]')).toHaveCount(0);
    } else {
      await expect(cards).toHaveCount(21);
      await expect(groups).toHaveCount(0);
    }
    await page.waitForLoadState('networkidle');
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    console.log(width+'px '+slug+' initial provider requests = '+attempts.length);
    expect(attempts.length).toBeLessThanOrEqual(ceiling);

    if (ceiling === 0) await groups.first().locator('summary').click();
    const frame = cards.locator('iframe').first();
    const url = await frame.getAttribute('src');
    await frame.scrollIntoViewIfNeeded();
    await expect.poll(() => attempts).toContain(url);
    const layout = await frame.evaluate(el => {
      const rect = el.getBoundingClientRect();
      const card = el.closest('article')!.getBoundingClientRect();
      return {ratio: rect.width / rect.height, inside: rect.left >= card.left && rect.right <= card.right,
        width: rect.width, overflow: document.documentElement.scrollWidth > innerWidth};
    });
    expect(layout.ratio).toBeCloseTo(16 / 9, 2);
    expect(layout.inside).toBe(true);
    expect(layout.width).toBeLessThanOrEqual(720);
    expect(layout.overflow).toBe(false);
  });
}

function isExternalAtlasImage(request: Request) {
  if (request.resourceType() !== 'image' || !/^https?:/.test(request.url())) return false;
  if (new URL(request.url()).hostname === '127.0.0.1') return false;
  // Provider artwork belongs to the loaded player. Include requests from all
  // other documents in the site's existing local-image guarantee.
  for (let frame = request.frame(); frame.parentFrame(); frame = frame.parentFrame()!) {
    if (officialEmbedUrl.test(frame.url())) return false;
  }
  return true;
}

test('each source and related page presents its inventoried players and watch links', async ({page}) => {
  test.setTimeout(240000);
  const remote: string[] = [];
  page.on('request', request => {
    if (isExternalAtlasImage(request)) {
      remote.push(request.url());
    }
  });
  for (const [route, byIdentity] of pages) {
    await page.goto('/underwater-hockey-atlas/'+route);
    const cards = page.locator('.wk-page-media [data-watch-url]');
    await expect(cards,route).toHaveCount(byIdentity.size);
    await page.locator('.wk-video-group').evaluateAll(groups => {
      for (const group of groups) (group as HTMLDetailsElement).open = true;
    });
    const official = [...byIdentity.values()].filter(m => m.embedUrl);
    await expect(cards.locator('iframe')).toHaveCount(official.length);
    await expect(cards.locator('button')).toHaveCount(0);
    const actual = await cards.evaluateAll(nodes => nodes.map(n => ({
      url:n.querySelector('a')?.href, title:n.querySelector('h3')?.textContent, embed:n.querySelector('iframe')?.src,
      lazy:n.querySelector('iframe')?.loading, titleAttr:n.querySelector('iframe')?.title,
    })));
    const expected = [...byIdentity.values()].map(m => ({url:m.url,title:m.title,embed:m.embedUrl, lazy:m.embedUrl ? 'lazy' : undefined, titleAttr:m.embedUrl ? m.title : undefined}));
    // Collection order follows event and description coverage. Compare every programme identity.
    if (byIdentity.size >= 24 || route.split('?')[0] === '#/atlas/wiki/category/rules-refereeing') {
      actual.sort((a,b) => a.url!.localeCompare(b.url!));
      expected.sort((a,b) => a.url.localeCompare(b.url));
    }
    expect(actual,route).toEqual(expected);
    const unavailable = await cards.locator('iframe').evaluateAll(frames => frames.filter(frame => {
      const rect = frame.getBoundingClientRect();
      const card = frame.closest('article')!.getBoundingClientRect();
      return frame.tabIndex < 0 || frame.closest('[hidden], [inert], [aria-hidden="true"]') ||
        !frame.checkVisibility() || rect.width === 0 || Math.abs(rect.height - rect.width * 9/16) > 1 ||
        rect.left < card.left || rect.right > Math.min(card.right, innerWidth);
    }).map(frame => frame.title));
    expect(unavailable, route).toEqual([]);
    const valid = cards.locator('iframe[allowfullscreen][referrerpolicy="strict-origin-when-cross-origin"][allow~="picture-in-picture;"]:not([allow*="autoplay"])');
    await expect(valid).toHaveCount(official.length);
  }
  expect(remote).toEqual([]);
});

test('collection media follows the selected collection with other query filters present', async ({page}) => {
  await page.goto('/underwater-hockey-atlas/#/atlas/wiki/category/clubs?collection=club-activities&q=hockey');
  await expect(page.locator('[data-watch-url="https://www.instagram.com/reel/DfQ9bdRB9Yd/"]')).toBeVisible();
  await page.goto('/underwater-hockey-atlas/#/atlas/wiki/category/clubs?collection=club-open_questions');
  await expect(page.locator('[data-watch-url="https://www.instagram.com/reel/DfQ9bdRB9Yd/"]')).toHaveCount(0);
});

interface ImageItem { type: string; file: string; alt: string; width: number; height: number; decision: string; licence: string; credit: string; placements?: {route:string}[] }
const imageLedger: {id:string;media:ImageItem[]}[] = JSON.parse(readFileSync('docs/evidence/media-inventory.json','utf8'));
const imagePages = new Map<string,Map<string,ImageItem>>();
for (const row of imageLedger) {
  for (const item of row.media.filter(m => m.decision === 'added' || m.decision === 'existing permitted club file')) {
    for (const route of ['#/atlas/wiki/source/'+row.id,...(item.placements ?? []).map(p=>p.route)]) {
      const images=imagePages.get(route) ?? new Map<string,ImageItem>();
      images.set(item.file,item);
      imagePages.set(route,images);
    }
  }
}

test('each published picture loads locally with dimensions, description and visible attribution', async ({page}) => {
  test.setTimeout(180000);
  const remote:string[]=[];
  page.on('request',r=>{if(isExternalAtlasImage(r)) remote.push(r.url());});
  for (const [route,images] of imagePages) {
    await page.goto('/underwater-hockey-atlas/'+route);
    await expect(page.locator('[data-picture]'),route).toHaveCount(images.size);
    for (const image of images.values()) {
      const figure=page.locator('[data-picture="'+image.file+'"]');
      const img=figure.locator('img');
      await img.scrollIntoViewIfNeeded();
      await expect.poll(()=>img.evaluate(i=>(i as HTMLImageElement).naturalWidth)).toEqual(image.width);
      await expect(img).toHaveAttribute('loading','lazy');
      await expect(img).toHaveAttribute('width',String(image.width));
      await expect(img).toHaveAttribute('height',String(image.height));
      await expect(img).toHaveAttribute('alt',image.alt);
      await expect(figure.locator('figcaption')).toContainText(image.credit);
      if (image.decision === 'added') {
        await expect(figure.getByText(/Supplementary illustration from Wikimedia Commons/)).toBeVisible();
        await expect(figure.getByRole('link', {name: /Wikimedia Commons/})).toBeVisible();
      }
      await expect(figure.getByRole('link',{name:image.licence,exact:true})).toBeVisible();
    }
  }
  expect(remote).toEqual([]);
});

const mediaRoutes = [...new Set([...pages.keys(),...imagePages.keys()])].sort();
for (let i=0;i<mediaRoutes.length;i+=8) {
  test('media page accessibility, routes '+(i+1)+'–'+Math.min(i+8,mediaRoutes.length), async ({page}) => {
    test.setTimeout(180000);
    for (const route of mediaRoutes.slice(i,i+8)) {
      await page.goto('/underwater-hockey-atlas/'+route);
      await page.locator('.wk-page-media').waitFor();
      const result=await auditAtlas(page);
      expect(result.violations.filter(v=>v.impact==='critical'||v.impact==='serious').map(v=>[v.id,v.nodes.map(n=>n.target)]),route).toEqual([]);
    }
  });
}

test('rendered site images resolve locally on every source and main navigation route', async ({page}) => {
  test.setTimeout(240000);
  const external = new Set<string>();
  page.on('request',r=>{
    if(isExternalAtlasImage(r)) external.add(r.url());
  });
  const routes = new Set(['#/','#/about','#/join','#/team','#/gallery','#/atlas','#/atlas/wiki','#/atlas/resources',
    '#/atlas/world','#/atlas/drills','#/atlas/suppliers','#/atlas/search','#/atlas/board','#/atlas/glossary',
    ...ledger.map(e=>'#/atlas/wiki/source/'+e.id),...mediaRoutes]);
  for (const route of routes) {
    await page.goto('/underwater-hockey-atlas/'+route);
    if (route.includes('/wiki/source/')) await page.locator('.wk-entry[data-entry="'+route.split('/').at(-1)+'"]').waitFor();
    else await page.locator('main h1').first().waitFor();
    const hosts=await page.locator('img').evaluateAll(imgs => imgs.flatMap(img => [img.currentSrc,img.src]).filter(url => /^https?:/.test(url) && new URL(url).origin!==location.origin));
    expect(hosts,route).toEqual([]);
  }
  expect([...external]).toEqual([]);
});

test('YouTube watch links expose the provider name to readers and assistive technology', async ({page}) => {
  await page.goto('/underwater-hockey-atlas/#/atlas/wiki/source/chicago');
  const links = page.locator('.wk-page-media a[href*="youtube.com/watch"]');
  await expect(links).toHaveCount(21);
  for (const link of await links.all()) {
    await expect(link).toHaveAccessibleName('Watch on YouTube');
    await expect(link).toHaveText('Watch on YouTube');
  }
});

test('referee cards link to the exact rulebook clause printed on the card', async ({page}) => {
  await page.goto('/underwater-hockey-atlas/#/atlas/wiki/fouls-signals-and-interpretations');
  const links = page.locator('.wk-video a[href*="&clause="]');
  await expect(links).toHaveCount(15);
  for (const [clause, example] of [
    ['16.3.3', 'next teammate in possession'],
    ['16.3.19', 'pushing off an opponent'],
    ['13.1.14', 'Blocking another player’s route'],
    ['13.1.16', 'Using the body or glove to stop the shot'],
  ]) {
    await expect(page.locator('.wk-video').filter({has:page.locator('a[href$="&clause='+clause+'"]')})).toContainText(example);
  }
  for (const link of await links.all()) {
    const card = link.locator('xpath=ancestor::article');
    if ((await link.getAttribute('href'))?.endsWith('clause=16.3.5')) {
      await expect(card).toContainText('gloving');
      await expect(card.locator('p')).toHaveCount(2);
    } else {
      await expect(card.locator('p')).toHaveCount(1);
    }
  }
  await expect(page.locator('article').filter({has:page.getByRole('heading',{name:'Puck out of Bounds',exact:true})}).getByRole('link',{name:'Rule 13.1.25'})).toBeVisible();
  const references = await links.evaluateAll(nodes => nodes.map(a => ({
    url:(a as HTMLAnchorElement).href,
    text:a.parentElement!.innerText.split(' · ')[1],
  })));
  for (const {url,text} of references) {
    await page.goto(url);
    const clause = url.split('&clause=')[1];
    const target = page.locator('[id="rule-'+clause+'"]');
    await expect(target).toHaveText(clause+' — '+text);
    await expect(target).toBeFocused();
    await expect(target).toBeInViewport();
  }
});

for (const [source, keyword] of [
  ['category/competition/match-broadcasts','cahors'], ['source/uwhnews','cahors'],
  ['category/rules-refereeing','puck'], ['category/rules-refereeing?collection=rules-wiki_sections','puck'],
  ['source/stirling-diy','scrimmage'], ['source/singapore','scrimmage'],
]) {
  test('large video collection opens event groups for a title search on '+source, async ({page}) => {
    const route = '#/atlas/wiki/'+source;
    await page.goto('/underwater-hockey-atlas/'+route);
    const section = page.locator('.wk-page-media section').filter({has:page.getByRole('searchbox')});
    const groups = section.locator('details');
    const expected = pages.get(route)!;
    await expect(section.locator('[data-watch-url]')).toHaveCount(expected.size);
    expect(await groups.count()).toBeGreaterThan(1);
    for (const group of await groups.all()) {
      const labels = await group.locator('article').evaluateAll(cards => cards.map(card =>
        card.querySelector('p small')?.textContent?.includes('Title only') ?? false));
      expect(labels).toEqual([...labels].sort((a,b) => Number(a) - Number(b)));
      await expect(group.locator('summary')).toContainText('('+labels.length+')');
    }
    if (source.includes('match-broadcasts') || source.endsWith('uwhnews')) {
      for (const name of ['French Open League', 'French championships']) {
        await expect(section.locator('summary').filter({hasText:name+' · season not stated'})).toBeVisible();
        await expect(section.locator('summary').filter({hasText:new RegExp('^'+name+'\\s*\\(')})).toHaveCount(0);
      }
    }
    if (source.includes('rules-refereeing')) {
      await expect(groups.locator('summary').filter({hasText:'Infringements'})).toBeVisible();
      expect(await section.evaluate(el => el.getBoundingClientRect().height)).toBeLessThan(650);
    }
    await expect(section.locator('details[open]')).toHaveCount(0);
    expect(await section.evaluate(el=>el.getBoundingClientRect().height)).toBeLessThan(2100);
    const firstGroup = groups.first();
    const toggle = firstGroup.locator('summary');
    await toggle.focus();
    await toggle.press('Enter');
    await expect(firstGroup.locator('article').first()).toBeVisible();
    await toggle.press('Enter');
    await expect(firstGroup.locator('article').first()).toBeHidden();
    const filter = section.getByRole('searchbox');
    await filter.fill(keyword);
    const hits = [...expected.values()].filter(m => m.title.toLowerCase().includes(keyword));
    expect(hits.length).toBeGreaterThan(0);
    await expect(section.locator('details:not([open])')).toHaveCount(0);
    await expect(section.locator('article:visible')).toHaveCount(hits.length);
    await filter.fill('no-matching-programme-here');
    await expect(section.getByText('No matching videos.')).toBeVisible();
    await filter.fill('');
    await expect(section.locator('details[open]')).toHaveCount(0);
    await expect(section.locator('article')).toHaveCount(expected.size);
  });
}
