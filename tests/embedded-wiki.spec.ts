import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import index from '../src/wiki/source-index.json' with { type: 'json' };
import { taxonomy } from '../src/wiki/taxonomy';
import { articles, places } from '../src/data';
import { wikiCatalog } from '../src/wiki/catalog';
import type { Entry } from '../src/wiki/entries';
import {
  collections,
  recordTitle,
} from '../src/wiki/research';
import { items } from '../src/wiki/items';
const entry = (id: string): Entry =>
  JSON.parse(
    readFileSync(join(process.cwd(), 'content/entries', id + '.json'), 'utf8'),
  );
const inventory = JSON.parse(readFileSync('research/resource-inventory.json','utf8')).records as {inventoryId:string;catalog:string;file:string;originalId:string;collection:string}[];
function originalRecords(catalog:string,collection:string) {
  const path = inventory.find(r=>r.catalog===catalog)!.file;
  return JSON.parse(readFileSync(path,'utf8'))[collection];
}
function originalEvidence(id:string) {
  const row = inventory.find(r=>r.inventoryId===id)!;
  const records=originalRecords(row.catalog,row.collection);
  return ['mediaLinks','notIncluded'].includes(row.collection) ? records[Number(row.originalId.split('-')[1])] : records.find((r:{id:string})=>r.id===row.originalId);
}
const path = '/underwater-hockey-atlas/';
async function go(page: Page, route: string) {
  if (page.url() === 'about:blank') await page.goto(path + '#/' + route);
  else
    await page.evaluate((r) => {
      location.hash = '/' + r;
    }, route);
}
test('every canonical source has visible local reading, attribution, gap, safety and related pages', async ({
  page,
}) => {
  test.setTimeout(300000);
  for (const row of index) {
    const source = entry(row.id);
    await go(page, 'atlas/wiki/source/' + row.id + '?view=reading');
    const root = page.locator('[data-entry="' + row.id + '"]');
    await expect(root.locator('h1')).toHaveText(source.title);
    await expect(root.locator('.wk-intro')).toHaveText(source.summary);
    await expect(
      root.getByText(source.sections[0].paragraphs[0], { exact: true }).first(),
    ).toBeVisible();
    await expect(root.locator('.wk-status')).toHaveText(
      {
        read: 'Read',
        partial: 'Partially read',
        restricted: 'Restricted',
        unavailable: 'Unavailable',
      }[source.access.status],
    );
    await expect(root.locator('.wk-attribution')).toContainText(
      source.attribution.publisher,
    );
    await expect(root.locator('.wk-attribution')).toContainText(
      source.attribution.language,
    );
    await expect(root.locator('.wk-attribution')).toContainText(
      source.attribution.rights,
    );
    await expect(
      root.getByRole('link', { name: 'Original source' }),
    ).toHaveAttribute('href', source.attribution.url);
    await expect(
      root.getByRole('navigation', { name: 'On this page' }),
    ).toBeVisible();
    expect(await root.locator('.wk-related a').count()).toBeGreaterThanOrEqual(
      2,
    );
    await expect(
      page.getByRole('navigation', { name: 'Breadcrumb' }),
    ).toContainText(source.title);
    if (source.access.status !== 'read')
      await expect(root.locator('.wk-gap h2')).toHaveText(
        'What we could not verify',
      );
    if (
      source.category === 'safety-health' ||
      /breath.hold|freediv|concussion|apnea|medical/i.test(
        source.title + ' ' + source.tags.join(' '),
      )
    ) {
      const safety = root.locator('.wk-safety');
      for (const phrase of [
        'alone',
        'hyperventilate',
        'maximum-hold',
        'not safety limits',
      ])
        await expect(safety).toContainText(phrase);
    }
  }
});
test('evidence payload matches every raw record on a duplicate and view choice survives navigation', async ({
  page,
}) => {
  const s = index.find((x) => x.id === 'atlantis-level2')!;
  await go(page, 'atlas/wiki/source/' + s.id);
  await page.getByRole('button', { name: 'Evidence', exact: true }).click();
  await expect(page).toHaveURL(/view=evidence/);
  const source = entry(s.id);
  for (const value of [source.access.checkedOn, source.access.method, source.access.note]) await expect(page.locator('.wk-access')).toContainText(value);
  for (const id of s.inventoryIds) {
    const card = page.locator('[data-evidence-id="' + id + '"]');
    await card.locator('> summary').click();
    await card.getByText('Original catalogue record', { exact: true }).click();
    expect(JSON.parse((await card.locator('pre').textContent())!)).toEqual(
      originalEvidence(id),
    );
  }
  await page.reload();
  await expect(
    page.getByRole('button', { name: 'Evidence', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await go(page, 'atlas/wiki/source/atlantis-flick');
  await expect(page).toHaveURL(/atlantis-flick\?view=evidence$/);
  await go(page, 'atlas/wiki/source/atlantis-flick?view=reading');
  await expect(
    page.getByRole('button', { name: 'Reading', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('unavailable');
      },
    }),
  );
  await page.reload();
  await page.getByRole('button', { name: 'Evidence', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Catalogue evidence' }),
  ).toBeVisible();
});
test('local search finds body text and every supported content type', async ({
  page,
}) => {
  const source = entry('atlantis-level2');
  const phrase = source.sections[0].paragraphs[0]
    .split(' ')
    .slice(3, 12)
    .join(' ');
  await go(page, 'atlas/search?q=' + encodeURIComponent(phrase));
  await expect(page.locator('[data-source="atlantis-level2"]')).toBeVisible();
  for (const type of [
    'Articles',
    'Lessons',
    'Drills',
    'Sequences',
    'Places',
    'Suppliers',
    'Glossary',
  ]) {
    const item = items.find((i) => i.type === type)!;
    await go(page, 'atlas/search?q=' + encodeURIComponent(item.title));
    const group = page.locator('[data-type="' + type + '"]');
    await expect(
      group.getByRole('link', { name: item.title, exact: true }).first(),
    ).toHaveAttribute('href', item.href);
  }
});
test('category contents reconcile with the catalogues, guides and local directory', async ({
  page,
}) => {
  test.setTimeout(120000);
  const required: Record<string, string[]> = {
    coaching: [
      'chapters',
      'practiceCards',
      'diagramSpecs',
      'equipmentChecklist',
      'qualityFlags',
    ],
    rules: ['wiki_sections', 'quality_findings', 'gaps_and_next_checks'],
    world: [
      'national_organizations',
      'representative_locations',
      'data_quality_flags',
      'coverage_gaps',
    ],
    club: ['activities', 'open_questions'],
    wiki: ['chapters', 'conceptGlossary', 'readingPaths'],
    playbook: ['formations', 'sequences', 'drills', 'concepts'],
    suppliers: [
      'suppliers',
      'notIncluded',
      'importantCorrections',
      'coverageGaps',
    ],
  };
  expect(collections.map((c) => c.catalog + ':' + c.key).sort()).toEqual(
    Object.entries(required)
      .flatMap(([catalog, keys]) => keys.map((key) => catalog + ':' + key))
      .sort(),
  );
  for (const [id, title] of Object.entries(taxonomy)) {
    await go(page, 'atlas/wiki/category/' + id);
    await expect(page.locator('h1')).toHaveText(title);
    await expect(page.locator('.wk-intro')).toBeVisible();
    const sourceIds = await page
      .locator('.wk-card[data-source]')
      .evaluateAll((cards) =>
        cards.map((c) => c.getAttribute('data-source')).sort(),
      );
    expect(sourceIds).toEqual(
      index
        .filter((s) => s.category === id)
        .map((s) => s.id)
        .sort(),
    );
    const relatedItems = items.filter((i) => i.category === id);
    const local = await page
      .locator('#wk-local-guides a')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')).sort());
    expect(local).toEqual(relatedItems.map((i) => i.href).sort());
    if (sourceIds.length + local.length > 25)
      expect(await page.locator('.wk-subgroups a').count()).toBeGreaterThan(2);
    for (const group of collections.filter((c) => c.category === id)) {
      const collection = page.locator(
        '[data-collection="' + group.catalog + ':' + group.key + '"]',
      );
      await collection.locator('> summary').click();
      const expected = originalRecords(group.catalog,group.key).map(recordTitle);
      expect(
        await collection
          .locator('> [data-record]')
          .evaluateAll((els) =>
            els.map((el) => (el.querySelector('summary') ?? el).textContent),
          ),
      ).toEqual(expected);
      await expect(
        collection.getByText(expected[0], { exact: true }).first(),
      ).toBeVisible();
      await collection.locator('> summary').click();
    }
  }
  expect(items.filter((i) => i.type === 'Places')).toHaveLength(places.length);
  expect(
    items.filter((i) => i.type === 'Articles' || i.type === 'Lessons'),
  ).toHaveLength(articles.length);
  expect(items.filter((i) => i.type === 'Glossary')).toHaveLength(
    wikiCatalog.conceptGlossary.length,
  );
  expect(articles.filter((a) => ['source', 'category'].includes(a.id))).toEqual(
    [],
  );
});
test('all library and category filters update the URL, results, reload and history', async ({
  page,
}) => {
  for (const route of ['atlas/resources', 'atlas/wiki/category/equipment']) {
    for (const [label, key] of [
      ['Reading status', 'status'],
      ['Source language', 'language'],
      ['Source catalogue', 'catalog'],
      ['Source authority', 'authority'],
      ['Wiki category', 'category'],
    ]) {
      await go(page, route);
      const select = page.getByLabel(label, { exact: true });
      const value = await select.locator('option').nth(1).getAttribute('value');
      await select.selectOption(value!);
      await expect(page).toHaveURL(new RegExp('[?&]' + key + '='));
      await page.reload();
      await expect(page.getByLabel(label, { exact: true })).toHaveValue(value!);
      const expected = index.filter(
        (s) =>
          (route.includes('category/') && key !== 'category'
            ? s.category === 'equipment'
            : true) &&
          (key === 'catalog'
            ? s.catalogs.includes(value!)
            : key === 'authority'
              ? s.authorities.includes(value!)
              : s[key as 'status' | 'language' | 'category'] === value),
      );
      await expect(page.locator('.wk-card[data-source]')).toHaveCount(
        expected.length,
      );
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(route + '$'));
    }
  }
});
test('official players wait for activation and the site switch works from the keyboard', async ({
  page,
}) => {
  const seen: string[] = [];
  await page.route(
    /https:\/\/(?:[^/]+\.)?(?:youtube(?:-nocookie)?\.com|vimeo\.com)\//,
    (route) => {
      seen.push(route.request().url());
      return route.fulfill({
        contentType: 'text/html',
        body: 'Official player boundary',
      });
    },
  );
  await go(page, 'atlas/wiki/source/wuha-l1-course');
  const player = page.locator('.wk-video').first();
  await expect(player.getByRole('link', { name: /Watch on/ })).toBeVisible();
  expect(seen).toEqual([]);
  await player.getByRole('button', { name: 'Load video' }).click();
  await expect(player.locator('iframe')).toHaveAttribute(
    'title',
    entry('wuha-l1-course').embeds![0].title,
  );
  await expect.poll(() => seen.length).toBeGreaterThan(0);
  const mode = page.getByRole('navigation', { name: 'Site mode' });
  await expect(mode.getByText('UWH Wiki')).toHaveAttribute(
    'aria-current',
    'page',
  );
  await mode.getByText('TimberWhales club').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/$/);
  await expect(mode.getByText('TimberWhales club')).toHaveAttribute(
    'aria-current',
    'page',
  );
  await mode.getByText('UWH Wiki').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/atlas$/);
});

test('original catalogue filters and search keep their own shareable state', async ({page}) => {
  await go(page,'atlas/resources?status=partial');
  await page.getByLabel('Topic',{exact:true}).selectOption({index:1});
  await page.getByRole('textbox',{name:'Search resources',exact:true}).fill('mask');
  await expect(page).toHaveURL(/originalQuery=mask/);
  await page.reload();
  await expect(page.getByRole('textbox',{name:'Search resources',exact:true})).toHaveValue('mask');
  await expect(page.getByLabel('Topic',{exact:true})).not.toHaveValue('');
  await expect(page.getByLabel('Reading status',{exact:true})).toHaveValue('partial');
  await page.getByRole('button',{name:'Reset filters'}).click();
  await expect(page).toHaveURL(/resources\?status=partial$/);
  await expect(page.locator('.resource-grid .source a[href^="#/atlas/wiki/source/"]').first()).toBeVisible();
});

test('all wiki route families have category navigation and a breadcrumb, and article contents moves focus', async ({page,isMobile}) => {
  const drill=items.find(i=>i.type==='Drills')!;
  const sequence=items.find(i=>i.type==='Sequences')!;
  const glossary=wikiCatalog.conceptGlossary[0];
  for(const [route,label] of [
    ['atlas','UWH Wiki'],['atlas/wiki','Articles'],['atlas/wiki/passing',articles.find(a=>a.id==='passing')!.title],
    ['atlas/resources','Source library'],['atlas/world','World map'],['atlas/suppliers','Supplier directory'],
    ['atlas/board','Tactical board'],[sequence.href.slice(2),sequence.title],
    ['atlas/drills','Practice drills'],[drill.href.slice(2),drill.title],
    ['atlas/glossary','Glossary'],['atlas/glossary/'+glossary.id,glossary.title],
    ['atlas/search?q=equipment','Search'],['atlas/wiki/category/equipment','Equipment & suppliers'],
    ['atlas/wiki/category/equipment/suppliers','suppliers'],
  ]){
    await go(page,route);
    await expect(page.getByRole('navigation',{name:'Breadcrumb'})).toContainText(label);
    if(isMobile)await page.getByRole('button',{name:'Browse wiki'}).click();
    await expect(page.getByRole('navigation',{name:'Wiki categories'}).locator('a[href*="/wiki/category/"]')).toHaveCount(Object.keys(taxonomy).length);
    if(isMobile)await page.getByRole('button',{name:'Browse wiki'}).click();
  }
  await go(page,'atlas/wiki/passing');
  const target=articles.find(a=>a.id==='passing')!.sections[0].heading;
  await page.locator('.article-contents').getByRole('button',{name:target,exact:true}).click();
  await expect(page.locator('#article-section-0')).toBeFocused();
});
