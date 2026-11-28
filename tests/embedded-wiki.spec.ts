import topics from '../src/wiki/topics.json' with { type: 'json' };
import {collectionNotes} from '../src/wiki/collection-copy';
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
    const references = source.attribution.additional ?? [];
    const links = root.locator('.wk-attribution li a');
    await expect(links).toHaveText(references.map(ref => ref.label));
    expect(await links.evaluateAll(nodes => nodes.map(node => node.getAttribute('href')))).toEqual(references.map(ref => ref.url));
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
      source.subcategory === 'Breath-hold safety' ||
      /breath.hold|freediv|apnea|submersion/i.test(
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
      await collection.locator('> summary').press('Enter');
      await expect(collection.locator('[data-record] details, details[data-record]')).toHaveCount(0);
      const expected = originalRecords(group.catalog,group.key).map((record: Parameters<typeof recordTitle>[0], i:number) => typeof record === 'string' ? collectionNotes[group.key]?.[i] ?? record : recordTitle(record));
      expect(
        await collection
          .locator('> [data-record]')
          .evaluateAll((els) =>
            els.map((el) => (el.querySelector('h3') ?? el).textContent),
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
      ['Source collection', 'catalog'],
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
test('official players appear directly and the site switch works from the keyboard', async ({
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
  await expect(player.getByRole('button')).toHaveCount(0);
  await expect(player.locator('iframe')).toHaveAttribute('loading', 'lazy');
  await expect(player.locator('iframe')).toHaveAccessibleName(entry('wuha-l1-course').embeds![0].title);
  await player.locator('iframe').focus();
  await expect(player.locator('iframe')).toBeFocused();
  await player.locator('iframe').scrollIntoViewIfNeeded();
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

test('library filters and text query survive reload and retain local reading links', async ({page}) => {
  await go(page,'atlas/resources?status=partial');
  await page.getByLabel('Source language',{exact:true}).selectOption({index:1});
  await page.getByRole('textbox',{name:'Find a source',exact:true}).fill('mask');
  await expect(page).toHaveURL(/q=mask/);
  await page.reload();
  await expect(page.getByRole('textbox',{name:'Find a source',exact:true})).toHaveValue('mask');
  await expect(page.getByLabel('Source language',{exact:true})).not.toHaveValue('');
  await expect(page.getByLabel('Reading status',{exact:true})).toHaveValue('partial');
  await page.getByRole('button',{name:'Clear source filters'}).click();
  await expect(page.locator('a.wk-card[href^="#/atlas/wiki/source/"]')).toHaveCount(index.length);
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

test('the home page orients readers and navigation uses one name per destination', async ({page,isMobile})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width:isMobile?390:1440,height:isMobile?844:900});
  for (const item of items) expect(Object.keys(topics[item.category])).toContain(item.subcategory);
  const labels=new Map<string,string>(), paths=new Map<string,string>();
  for(const route of ['join','atlas',...Object.entries(topics).flatMap(([id,groups])=>['atlas/wiki/category/'+id,...Object.keys(groups).map(g=>'atlas/wiki/category/'+id+'/'+g.toLowerCase().replace(/[^a-z0-9]+/g,'-'))])]){
    await go(page,route);
    await expect(page.locator('main h1')).toBeVisible();
    if(route.includes('/category/')) await page.locator('.wk-subgroups').waitFor();
    const nav=page.locator('nav a');
    for(const link of await nav.all()){
      const href=await link.getAttribute('href'), label=(await link.textContent())!.trim();
      if(!href) continue;
      expect(labels.get(href) ?? label).toBe(label);
      expect(paths.get(label) ?? href).toBe(href);
      labels.set(href,label); paths.set(label,href);
    }
  }
  await go(page,'atlas');
  await expect(page.locator('.wk-home')).toBeVisible();
  const search=page.getByLabel('Search UWH Wiki');
  await expect(search).toBeInViewport();
  await expect(page.locator('.wk-home')).toContainText('first pool session');
  await expect(page.locator('.wk-home')).toContainText('Featured reading');
  for(const [id,label] of Object.entries(taxonomy)){
    const card=page.locator('.wk-category-list a[href="#/atlas/wiki/category/'+id+'"]');
    await expect(card).toContainText(label);
    await expect(card.locator('small')).toHaveText(index.filter(e=>e.category===id).length+' sources');
    await expect(card.locator('p')).not.toBeEmpty();
  }
});

test('reading pages including expanded citations have reader-facing copy',async({page})=>{
  test.setTimeout(180000);
  const routes=['join','about','atlas/world','atlas/resources',...Object.keys(taxonomy).map(id=>'atlas/wiki/category/'+id),...articles.filter(a=>a.id!=='timber-whales').map(a=>'atlas/wiki/'+a.id),...index.filter((_,i)=>i%9===0).map(s=>'atlas/wiki/source/'+s.id+'?view=reading')];
  const issues:string[]=[];
  for(const route of routes){
    await page.goto('/underwater-hockey-atlas/#/'+route);
    await page.locator('main h1').waitFor();
    if(collections.some(group => route.endsWith('/category/'+group.category))) await page.locator('.wk-collection').first().waitFor({state:'attached'});
    await page.locator('main details').evaluateAll(els=>els.forEach(e=>e.setAttribute('open','')));
    if(route==='atlas/world'){
      const citations=page.locator('.place-evidence a');
      expect(await citations.count()).toBeGreaterThan(20);
      const rows = await page.locator('.place-evidence p').evaluateAll(paragraphs => paragraphs.map(p => ({
        href: p.querySelector('a')?.getAttribute('href'), text: p.textContent,
        date: p.querySelector('time')?.getAttribute('datetime'), displayed: p.querySelector('time')?.textContent,
      })));
      expect(rows.length).toBe(await citations.count());
      for (const row of rows) {
        expect(row.href).toMatch(/^#\/atlas\/wiki\/source\//);
        const source = entry(row.href!.split('/').pop()!);
        const checked = source.access.checkedOn;
        const date = new Date(checked+'T00:00:00Z').toLocaleDateString('en-CA', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
        expect(row.date).toBe(checked);
        expect(row.displayed).toBe(date);
        expect(row.text).toContain(source.attribution.publisher+' · Reviewed '+date);
      }
      for(const text of await page.locator('.place-evidence').allTextContents()) expect(text).not.toMatch(/Indexed|See source notes|\d{4}-\d{2}-\d{2}/);
    }
    const body=await page.locator('main').innerText();
    const bad=body.match(/preserve individual dates|current-version badge|Original research catalogue|Link the original|do not (?:invent|reproduce|redistribute|claim|publish|copy)|verified_(?:content|current)|Source Ids|Original true|DOM timestamp|\d{4}-\d\d-\d\dT\d\d:\d\d|↗Read/i);
    for (const match of body.matchAll(/(?:^|[.!?]\s+|\n)(Do not\b[^.!?\n]+)/g)) {
      const safety = /^(?:Do not use maximum-hold challenges|Do not add contested sprint starts|Do not infer skin suitability|Do not infer that a material is safe on skin)/;
      if (!safety.test(match[1])) issues.push(route+' — '+match[1]);
    }
    if(bad)issues.push(route+' — '+bad[0]);
  }
  expect(issues).toEqual([]);
});
test('coaching diagrams and practice cards expose their teaching content',async({page})=>{
  await go(page,'atlas/wiki/category/skills-coaching');
  const group=page.locator('[data-collection="coaching:diagramSpecs"]');
  await group.locator('>summary').click();
  await expect(group.locator('svg[role="img"][aria-label]')).toHaveCount(18);
  const gear = group.locator('[data-record]').filter({has:page.locator('svg[aria-label*="paired with their purposes"]')});
  await expect(gear.locator('text')).toContainText(['Mask', 'vision','Snorkel + mouthguard','breathing / protection']);
  const sources = group.locator('svg[aria-label^="Six source types"]');
  await expect(sources.locator('text')).toHaveCount(6);
  const stages = group.locator('svg[aria-label^="Five connected learning stages"]');
  await expect(stages.locator('text')).toContainText(['Coach feedback','Equipment confidence','Puck control','A useful pass','Supporting a teammate','Reading a game']);
  const feedback = stages.locator('path[aria-label^="Return to equipment"]');
  await expect(feedback).toHaveAttribute('marker-end','url(#coach-feedback-tip)');
  await expect(feedback).toHaveAttribute('d','M18 145 V154 H202 V8 H18 V14');
  const sequence = group.locator('svg[aria-label^="Three frames show a pass"]');
  await expect(sequence.locator('[aria-label="Puck route"]')).toHaveCSS('stroke-dasharray','none');
  await expect(sequence.locator('[aria-label="Player movement"]')).toHaveCSS('stroke-dasharray',/3px, 2px/);
  const choices = group.locator('svg[aria-label^="Two attackers face"]');
  await expect(choices.locator('text')).toContainText(['Pass','Carry','Carrier','Teammate','Defender']);
  const pass = choices.locator('path[aria-label="Pass to teammate"]');
  const carry = choices.locator('path[aria-label="Carry into open water"]');
  await expect(pass).toHaveAttribute('marker-end','url(#choice-tip)');
  await expect(carry).toHaveAttribute('marker-end','url(#choice-tip)');
  await expect(pass).toHaveCSS('stroke-dasharray','none');
  await expect(carry).toHaveCSS('stroke-dasharray',/4px, 3px/);
  for(const card of await group.locator('[data-record]').all()){
    await expect(card.locator('svg')).toBeVisible();
    expect(await card.locator('svg').getAttribute('aria-label')).toBeTruthy();
    await expect(card.locator('figcaption')).not.toBeEmpty();
    const sizes = await card.locator('svg text').evaluateAll(nodes => nodes.map(node => {
      const text = node as SVGTextElement;
      return parseFloat(getComputedStyle(text).fontSize) * text.getScreenCTM()!.a;
    }));
    for (const size of sizes) expect(size).toBeGreaterThanOrEqual(12);
  }
});

test('every collection has a subject landing link and practice cards label their instructions', async ({ page }) => {
  for (const category of new Set(collections.map(g => g.category))) {
    await page.goto('/underwater-hockey-atlas/#/atlas/wiki/category/' + category);
    for (const group of collections.filter(g => g.category === category)) {
      const id = group.catalog + '-' + group.key;
      const link = page.locator('.wk-collection-menu').getByRole('link', { name: group.title, exact: true });
      await expect(link).toHaveAttribute('href', '#/atlas/wiki/category/' + category + '?collection=' + id);
      await link.click();
      const target = page.locator('#collection-' + id);
      await expect(target).toHaveJSProperty('open', true);
      if (group.key === 'practiceCards') {
        for (const card of await target.locator('[data-record]').all()) {
          await expect(card.getByRole('heading', {level: 3})).toBeVisible();
          for (const name of ['Purpose','Format','Players','Equipment','Watch for','Adjust'])
            await expect(card.getByRole('heading', { name, exact: true })).toBeVisible();
        }
      }
    }
  }
});

test('in-page links use the destination name on every reading surface', async ({ page }) => {
  test.setTimeout(300000);
  const names = new Map<string,string>([
    ['#/', 'TimberWhales club'], ['#/join','Join'], ['#/team','Team'], ['#/gallery','Gallery'], ['#/about','About'],
    ['#/atlas','UWH Wiki'], ['#/atlas/wiki','Articles'], ['#/atlas/resources','Source library'],
    ['#/atlas/world','World map'], ['#/atlas/drills','Practice drills'], ['#/atlas/board','Tactical board'],
    ['#/atlas/glossary','Glossary'], ['#/atlas/suppliers','Supplier directory'], ['#/atlas/search','Search'],
    ...articles.map(a => ['#/atlas/wiki/' + a.id, a.title] as [string,string]),
    ...Object.entries(taxonomy).map(([id,title]) => ['#/atlas/wiki/category/' + id, title] as [string,string]),
    ...Object.entries(topics).flatMap(([id,children]) => Object.keys(children).map(title =>
      ['#/atlas/wiki/category/' + id + '/' + title.toLowerCase().replace(/[^a-z0-9]+/g,'-'), title] as [string,string])),
  ]);
  const routes = new Set([...names.keys(), ...index.map(s => '#/atlas/wiki/source/' + s.id),
    ...items.map(i => i.href), '#/atlas/search?q=passing']);
  const errors = new Set<string>();
  for (const href of routes) {
    await go(page,href.slice(2));
    await page.locator('main h1').waitFor();
    if (collections.some(g => href.endsWith('/category/' + g.category))) await page.locator('.wk-collection').first().waitFor({state:'attached'});
    if (href.includes('/wiki/source/')) {
      const id = href.split('/wiki/source/')[1].split('?')[0];
      await expect(page.locator('main h1')).toHaveText(index.find(s => s.id === id)!.title);
    }
    await page.locator('main details').evaluateAll(nodes => nodes.forEach(d => d.setAttribute('open', '')));
    const reading = await page.locator('main').innerText();
    const internal = reading.match(/\bcatalog(?:ue)?(?:s|d|ued)?\b|research record|\bindexed\b|geocod\w*|unpinned|crowd.map|version conflict|\bthe record\b|\bthis entry\b|recent crawl|chatbot-like|NOVA crowd record|focused pass|supplier research gaps|parts of the research|led researchers|(?:supplier|source) reviewers?|should be attributed|reproducible citation|is evidence of|as evidence of|direct evidence of|a (?:history )?researcher can cite|when citing (?:this page|the document)/i);
    if (internal) errors.add(href + ' contains ' + reading.slice(Math.max(0, internal.index! - 30), internal.index! + 60));
    for (const link of await page.locator('a[href^="#/"]').evaluateAll(nodes => nodes.map(a => ({
      href: a.getAttribute('href')!, label: (a.querySelector('h3,strong')?.textContent || a.getAttribute('aria-label') || a.textContent || '').trim(),
    })))) {
      if (names.has(link.href) && names.get(link.href) !== link.label) errors.add(link.href + ' shown as ' + link.label + ' on ' + href);
    }
    const article = articles.find(a => href === '#/atlas/wiki/' + a.id && a.id !== 'timber-whales');
    if (article) {
      await expect(page.locator('h1')).toHaveText(article.title);
      await expect(page.locator('nav[aria-label="Breadcrumb"], main .breadcrumb')).toHaveCount(1);
    }
  }
  expect([...errors].slice(0,60)).toEqual([]);
});

test('source commentary stays off the affected Reading pages and library cards', async ({page}) => {
  const editorial = /parts of the research|led researchers|(?:supplier|source) reviewers?|should be attributed|reproducible citation|(?:is|as|direct) evidence of|a (?:history )?researcher can cite/i;
  const ids = ['bentfish','blake-evolution','cmas-results','nz-ref-resources','tuha-equipment','unbc-history'];
  await go(page, 'atlas/resources');
  for (const id of ids) {
    const card = page.locator('[data-source="' + id + '"]');
    await expect(card).toContainText(entry(id).summary);
    await expect(card).not.toContainText(editorial);
  }
  for (const id of ids) {
    await go(page, 'atlas/wiki/source/' + id + '?view=reading');
    await expect(page.locator('main h1')).toHaveText(entry(id).title);
    await expect(page.locator('main')).toContainText(entry(id).sections[0].paragraphs[0]);
    await expect(page.locator('main')).not.toContainText(editorial);
  }
});

test('source search and filtered collections find out-of-order accented terms', async ({ page }) => {
  for (const route of ['atlas/search', 'atlas/resources', 'atlas/wiki/category/competition']) {
    await go(page, route + '?q=r%C3%A9sults%20CMAS');
    const results = page.locator('[data-source="cmas-results"]');
    await expect(results).toBeVisible();
    const cards = page.locator('[data-source]');
    const firstTitle = await cards.first().locator('strong').innerText();
    expect(firstTitle.toLowerCase()).toContain('results');
    await expect(page.locator('main')).not.toContainText('No local pages match');
  }
});

test('safety notices follow the subject of the page', async ({ page }) => {
  for (const id of ['faas-podiums', 'cmas-tiebreak-2023', 'cmas-results', 'wada-list', 'sauwhf-concussion-2024']) {
    await go(page, 'atlas/wiki/source/'+id+'?view=reading');
    await expect(page.locator('[data-entry="'+id+'"]')).toBeVisible();
    await expect(page.locator('.wk-safety')).toHaveCount(0);
  }
  await expect(page.locator('main')).toContainText(/medical clearance/i);
  for (const id of ['ais-breathhold', 'science-apnea', 'dan-freediving-risk']) {
    await go(page, 'atlas/wiki/source/'+id+'?view=reading');
    await expect(page.locator('.wk-safety')).toContainText('not safety limits');
  }
});

test('expanded directory notes identify the Vancouver pools and equipment ordering options', async ({ page }) => {
  for (const [category, group, label, expected] of [
    ['world', 'world:data_quality_flags', 'Choosing the Vancouver pool', /NOVA at UBC Aquatic Centre.*Vancouver Aquatic Centre/],
    ['equipment', 'suppliers:importantCorrections', /More-Sport/, /goals for lease and for purchase/],
    ['equipment', 'suppliers:notIncluded', 'Hockeysub', /no confirmed ordering contact/],
  ] as const) {
    await go(page, 'atlas/wiki/category/' + category);
    const collection = page.locator('[data-collection="' + group + '"]');
    await collection.locator(':scope > summary').click();
    const item = collection.locator('article').filter({ has: page.getByRole('heading', {name: label, exact: typeof label === 'string'}) });
    await expect(item.locator('p').first()).toBeVisible();
    await expect(item).toContainText(expected);
    await expect(item).not.toContainText(/automated requests|recent crawl|focused pass|technical obstacle/i);
  }
});

test('the corrected rule, retail and event pages give decisions, products and scores', async ({ page }) => {
  for (const [id, fact] of [
    ['ffessm-rules', /French competition.*tactical opening/],
    ['uwhshop', /Breier V3 hockey fins at €235/],
    ['tasmania', /Berserkers beat the Depth Chargers 9–3/],
    ['excluded-6', /Mares Gamma mask or goggle was £14.99/],
    ['usoa-referees', /\$100 cash deposit/],
    ['uwhnz-schools', /Queen Margaret College/],
  ] as const) {
    await go(page, 'atlas/wiki/source/' + id + '?view=reading');
    const article = page.locator('[data-entry="' + id + '"]');
    await expect(article).toBeVisible();
    await article.locator('details').evaluateAll(nodes => nodes.forEach(d => d.setAttribute('open', '')));
    await expect(article).toContainText(fact);
    await expect(article).not.toContainText(/separate labels|navigation entry|more accurate to preserve the duration|earlier specialist equipment directory omitted/);
  }
});

test('directory cards and expanded articles give the actual venues, services and results', async ({page}) => {
  const facts = {
    'uha-results': 'New Zealand won elite men',
    'fedecas': 'under-19 divisions the women won gold',
    'cmas-america': 'Professional Institute of Dive Educators',
    'city-aquatics': 'water elevator',
    'ubc-geocode': 'The Life Building is about 110 metres west',
    'camo': 'Beginners pay $200 for the season',
    'canam': 'club stick set at $195',
    'sauwh-clubs': 'Dylan Petzer',
    'czech-safety-2026': 'coach’s explicit agreement before jumping',
    'fpas-course': 'six final subject tests',
  };
  await go(page, 'atlas/resources');
  for (const id of Object.keys(facts)) {
    await expect(page.locator('[data-source="' + id + '"]')).toContainText(entry(id).summary);
  }
  for (const [id, fact] of Object.entries(facts)) {
    await go(page, 'atlas/wiki/source/' + id + '?view=reading');
    const article = page.locator('[data-entry="' + id + '"]');
    await expect(article).toBeVisible();
    await article.locator('details').evaluateAll(nodes => nodes.forEach(d => d.setAttribute('open', '')));
    await expect(article).toContainText(fact);
    await expect(article).not.toContainText(/a researcher who|an atlas collecting|in an atlas|spatial matching|the navigation mixes/i);
  }
});

test('category lists give each destination its title without a repeated subject suffix', async ({page}) => {
  for (const path of ['equipment', 'equipment/suppliers']) {
    await go(page, 'atlas/wiki/category/' + path);
    const list = page.locator('#wk-local-guides [data-type="Suppliers"]');
    const suppliers = items.filter(item => item.type === 'Suppliers');
    await expect(list.locator('li')).toHaveText(suppliers.map(item => item.title));
    await expect(list.locator('li a')).toHaveText(suppliers.map(item => item.title));
    await expect(list.getByRole('heading')).toHaveCount(1);
  }
});

test('reading surfaces use the wiki name across categories, search and the footer', async ({page}) => {
  for (const route of ['atlas/search', 'atlas/search?q=Chicago', 'atlas/wiki/category/equipment', 'atlas/wiki/category/skills-coaching']) {
    await go(page, route);
    if (route.includes('/category/')) {
      await page.locator('.wk-collection').first().waitFor({state: 'attached'});
      await page.locator('main details').evaluateAll(nodes => nodes.forEach(node => (node as HTMLDetailsElement).open = true));
    }
    await expect(page.getByRole('textbox', {name:'Search UWH Wiki',exact:true}).first()).toBeVisible();
    expect(await page.locator('body').innerText()).not.toMatch(/\batlas\b/i);
  }
});

test('the Articles list and World directory use the club name TimberWhales', async ({page}) => {
  await go(page, 'atlas/wiki');
  await expect(page.locator('main .article-card h3').filter({hasText:'UNBC TimberWhales'})).toHaveCount(1);
  await go(page, 'atlas/world?place=timber-whales');
  await expect(page.locator('main')).toContainText('UNBC TimberWhales');
  await expect(page.locator('main')).not.toContainText(/Timber Whales/i);
});

test('every coaching diagram signals overflow and its far edge is reachable', async ({page}) => {
  await go(page, 'atlas/wiki/category/skills-coaching');
  for (const key of ['diagramSpecs', 'practiceCards']) {
    await page.locator('[data-collection="coaching:' + key + '"] > summary').press('Enter');
  }
  const figures = page.locator('.wk-diagram');
  await expect(figures).toHaveCount(26);
  for (const figure of await figures.all()) {
    const region = figure.getByRole('region');
    const overflow = await region.evaluate(el => el.scrollWidth - el.clientWidth);
    const hint = figure.getByText('Scroll sideways', {exact:false});
    if (page.viewportSize()!.width === 390) expect(overflow).toBeGreaterThan(0);
    if (overflow > 0) {
      await expect(hint).toBeVisible();
      await region.evaluate(el => { el.scrollLeft = el.scrollWidth; });
      expect(await region.evaluate(el => el.scrollLeft)).toBe(overflow);
    } else await expect(hint).toBeHidden();
    const sizes = await region.locator('svg text').evaluateAll(nodes => nodes.map(node =>
      parseFloat(getComputedStyle(node).fontSize) * (node as SVGTextElement).getScreenCTM()!.a));
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(12);
  }
});

test('Tasmanian pennant scores cite the results archive and retain the association homepage', async ({page}) => {
  await go(page, 'atlas/wiki/source/tasmania');
  await expect(page.getByRole('link', {name:'2026 pennant results and registration'}))
    .toHaveAttribute('href', 'https://www.underwaterhockey.com.au/pennant-2-2026.html');
  await expect(page.getByRole('link', {name:'Original source'})).toHaveAttribute('href', 'https://www.underwaterhockey.com.au/');
});

test('Colombian world championship placings cite the FEDECAS event report', async ({page}) => {
  await go(page, 'atlas/wiki/source/fedecas');
  await expect(page.getByRole('link', {name:'Colombia’s four teams at the 2026 age-group world championships'}))
    .toHaveAttribute('href','https://www.fedecas.org/#/noticias/19');
});
