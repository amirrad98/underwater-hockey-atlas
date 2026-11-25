import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import index from '../src/wiki/source-index.json' with { type: 'json' };
import { articles, resources } from '../src/data';
import { sourceForUrl, entryHref, subSlug } from '../src/wiki/navigation';
import { taxonomy } from '../src/wiki/taxonomy';
import { earlierReferences, earlierHref } from '../src/wiki/earlier-references';
import { wikiCatalog } from '../src/wiki/catalog';
import { clubProfile } from '../src/club-profile';
import { items } from '../src/wiki/items';
import { drills, scenarios } from '../src/playbook/data';
const base = '/underwater-hockey-atlas/';
test('axe finds no serious or critical violations on club and wiki reading routes', async ({
  page,
}) => {
  test.setTimeout(150000);
  const bad: { route: string; rule: string; nodes: string[] }[] = [];
  for (const [route, selector] of [
    ['', 'h1'],
    ['atlas', 'h1'],
    ['atlas/wiki/category/learn', '.wk-card'],
    ['atlas/wiki/source/atlantis-level2', '.wk-toc'],
    ['atlas/wiki/source/atlantis-level2?view=evidence', '.wk-record'],
    ['atlas/search?q=equipment', '[data-type="Sources"]'],
  ]) {
    await page.goto(base + '#/' + route);
    await page.locator(selector).first().waitFor();
    const result = await new AxeBuilder({ page }).analyze();
    for (const v of result.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    ))
      bad.push({
        route,
        rule: v.id,
        nodes: v.nodes.map((n) => n.target.join(' ')).slice(0, 12),
      });
  }
  expect(bad).toEqual([]);
});
test('every article, lesson and inventoried TimberWhales citation opens its corresponding local page', async ({
  page,
}) => {
  test.setTimeout(90000);
  for (const article of articles.filter((a) => a.id !== 'timber-whales')) {
    await page.goto(base + '#/atlas/wiki/' + article.id);
    await page.locator('.article-sources > summary').click();
    for (const id of article.sourceIds) {
      const resource = resources.find((r) => r.id === id)!;
      const local = sourceForUrl(resource.url);
      if (!local) expect(earlierReferences[id]).toBeDefined();
      const href = local ? entryHref(local.id) : earlierHref(id);
      await expect(
        page.locator('.source-list [data-resource-id="' + id + '"] a').first(),
      ).toHaveAttribute('href', href);
    }
    for (const note of article.sourceNotes ?? []) {
      const local = sourceForUrl(note.url)!;
      await expect(
        page.locator('[data-lesson-citation="' + note.sourceId + '"]').first(),
      ).toHaveAttribute('href', entryHref(local.id));
    }
  }
  await page.goto(base + '#/about');
  const evidence = page.locator('.club-evidence').last();
  await evidence.locator('summary').click();
  for (const source of clubProfile.sources) {
    const local = sourceForUrl(source.url);
    const galleryTargets: Record<string,string> = {club_gallery_2023_2024:'#/gallery?season=2023-2024',club_gallery_2024_2025:'#/gallery?season=2024-2025'};
    const href=local ? entryHref(local.id) : galleryTargets[source.id];
    expect(href).toBeTruthy();
    await expect(evidence.locator('[data-club-citation="'+source.id+'"]')).toHaveAttribute('href',href);
  }
  await page.goto(base+'#/gallery?season=2024-2025');
  await expect(page.locator('h1')).toHaveText('2024–2025 team gallery notice');
  await page.getByRole('link',{name:/View the 2023–2024 photographs/}).click();
  await expect(page.locator('.club-photo-grid figure')).toHaveCount(clubProfile.gallery.length);
});
test('all wiki routes fit phone and desktop widths, with branded readable text and keyboard navigation', async ({
  page,
  isMobile,
}) => {
  test.setTimeout(420000);
  await page.setViewportSize({ width: isMobile ? 375 : 1280, height: 900 });
  await page.goto(base + '#/atlas/wiki/source/atlantis-level2?view=reading');
  const prose = page.locator('.wk-prose');
  await expect(prose).toBeVisible();
  const measure = await prose.evaluate((el) => {
    const style = getComputedStyle(el);
    const ruler = document.createElement('span');
    ruler.style.cssText = 'position:absolute;visibility:hidden;width:1ch';
    el.append(ruler);
    const ch = ruler.getBoundingClientRect().width;
    ruler.remove();
    return {
      family: style.fontFamily,
      chars: el.getBoundingClientRect().width / ch,
      navy: getComputedStyle(document.documentElement)
        .getPropertyValue('--tw-navy')
        .trim(),
    };
  });
  expect(measure.family).toMatch(/Archivo/);
  expect(measure.navy.toLowerCase()).toBe('#0c2a52');
  if (!isMobile) {
    expect(measure.chars).toBeGreaterThanOrEqual(60);
    expect(measure.chars).toBeLessThanOrEqual(80);
  }
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await skip.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  expect(
    await skip.evaluate((el) => getComputedStyle(el).outlineStyle),
  ).not.toBe('none');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  if (isMobile) {
    const toggle = page.getByRole('button', { name: 'Browse wiki' });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
  }
  const routes = new Set([
    'atlas',
    'atlas/wiki',
    'atlas/resources',
    'atlas/search?q=rules',
    'atlas/world',
    'atlas/suppliers',
    'atlas/board',
    'atlas/drills',
    'atlas/glossary',
  ]);
  for (const s of index)
    for (const v of ['reading', 'evidence'])
      routes.add('atlas/wiki/source/' + s.id + '?view=' + v);
  for (const [category] of Object.entries(taxonomy)) {
    routes.add('atlas/wiki/category/' + category);
    const groups = [
      ...index.filter((s) => s.category === category),
      ...items.filter((i) => i.category === category),
    ];
    for (const item of groups)
      routes.add(
        'atlas/wiki/category/' + category + '/' + subSlug(item.subcategory),
      );
  }
  for (const item of items.filter((i) => i.type === 'Places'))
    routes.add(item.href.slice(2));
  for (const a of articles) routes.add('atlas/wiki/' + a.id);
  for (const d of drills) routes.add('atlas/drills/' + d.id);
  for (const s of scenarios) routes.add('atlas/board/' + s.id);
  for (const c of wikiCatalog.conceptGlossary)
    routes.add('atlas/glossary/' + c.id);
  for (const id of Object.keys(earlierReferences))
    routes.add('atlas/resources/reference/' + id);
  const overflow: string[] = [];
  for (const route of routes) {
    await page.evaluate((r) => {
      location.hash = '/' + r;
    }, route);
    if (route.includes('/wiki/source/')) {
      const id = route.split('/source/')[1].split('?')[0];
      await page
        .locator(
          '[data-entry="' +
            id +
            '"] ' +
            (route.endsWith('evidence') ? '.wk-record' : '.wk-toc'),
        )
        .first()
        .waitFor({ state: 'attached' });
    } else {
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
    }
    await page.locator('main h1').first().waitFor({ state: 'visible' });
    const shape = await page.evaluate(() => ({
      count: document.querySelectorAll('main h1').length,
      wide: document.documentElement.scrollWidth - innerWidth,
      landmarks:
        !!document.querySelector('header') &&
        !!document.querySelector('main') &&
        !!document.querySelector('footer'),
    }));
    if (shape.wide > 1 || shape.count !== 1 || !shape.landmarks)
      overflow.push(route + ' ' + JSON.stringify(shape));
  }
  expect(overflow).toEqual([]);
});
