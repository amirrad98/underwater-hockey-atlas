import { test, expect } from '@playwright/test';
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

test('each source and related page presents its inventoried players and watch links', async ({page}) => {
  test.setTimeout(240000);
  const remote: string[] = [];
  page.on('request', request => {
    if (request.resourceType() === 'image' && /^https?:/.test(request.url()) && new URL(request.url()).hostname !== '127.0.0.1') {
      remote.push(request.url());
    }
  });
  for (const [route, byIdentity] of pages) {
    await page.goto('/underwater-hockey-atlas/'+route);
    const cards = page.locator('.wk-page-media [data-watch-url]');
    await expect(cards,route).toHaveCount(byIdentity.size);
    expect(await cards.evaluateAll(nodes => nodes.map(n => ({
      url:n.querySelector('a')?.href, title:n.querySelector('h3')?.textContent, load:!!n.querySelector('button'),
    }))),route).toEqual([...byIdentity.values()].map(m => ({url:m.url,title:m.title,load:!!m.embedUrl})));
    await expect(page.locator('.wk-page-media iframe')).toHaveCount(0);
  }
  expect(remote).toEqual([]);
});

test('collection media follows the selected collection with other query filters present', async ({page}) => {
  await page.goto('/underwater-hockey-atlas/#/atlas/wiki/category/clubs?collection=club-activities&q=hockey');
  await expect(page.locator('[data-watch-url="https://www.instagram.com/reel/DfQ9bdRB9Yd/"]')).toBeVisible();
  await page.goto('/underwater-hockey-atlas/#/atlas/wiki/category/clubs?collection=club-open_questions');
  await expect(page.locator('[data-watch-url="https://www.instagram.com/reel/DfQ9bdRB9Yd/"]')).toHaveCount(0);
});
