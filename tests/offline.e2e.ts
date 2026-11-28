import { test, expect } from '@playwright/test';
import { scenarios, drills } from '../src/playbook/data';
import { clubProfile } from '../src/club-profile';

test('first load stores all core routes and local assets for offline reload', async ({ page, context }) => {
  test.setTimeout(90_000); // Includes decoding the complete photo collection after going offline.
  const external: string[] = [];
  page.on('request', request => { if (new URL(request.url()).origin !== 'http://127.0.0.1:4197') external.push(request.url()); });
  await page.goto('/underwater-hockey-atlas/#/atlas');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) await new Promise<void>(resolve => navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), { once: true }));
  });
  const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
  expect(scope).toBe('http://127.0.0.1:4197/underwater-hockey-atlas/');
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('UWH Wiki');
  await expect(page.locator('.wk-home .wk-category-list a')).toHaveCount(9);
  for (const route of ['atlas/wiki/passing', 'atlas/glossary/support', 'atlas/world', 'join', 'about', '', 'atlas/search?q=passing', `atlas/drills/${drills[0].id}`, `atlas/board/${scenarios[0].id}`]) {
    await page.goto(`/underwater-hockey-atlas/#/${route}`);
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { name: /not found/i })).toHaveCount(0);
    if (route.startsWith('atlas/board/')) {
      await page.getByRole('button', { name: 'Next', exact: true }).click();
      await expect(page.locator('.step-reading')).toContainText('STEP 1');
    }
    if (route === 'atlas/world') {
      const map = page.locator('.world-map');
      await expect(map).toBeVisible();
      await expect(page.locator('.world-basemap')).toHaveJSProperty('naturalWidth', 360);
      await expect(page.locator('.map-pin')).toHaveCount(13);
    }
    if (route === '') {
      await page.goto('/underwater-hockey-atlas/#/gallery');
      for (const [index, photo] of clubProfile.gallery.entries()) {
        const image = page.locator('.club-gallery img').nth(index);
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(element => (element as HTMLImageElement).decode());
        await expect(image).toHaveJSProperty('naturalWidth', photo.width);
        await expect(image).toHaveJSProperty('naturalHeight', photo.height);
        const original = await page.evaluate(async path => {
          const image = new Image();
          image.src = `/underwater-hockey-atlas/${path}`;
          await image.decode();
          return { width: image.naturalWidth, height: image.naturalHeight };
        }, photo.originalSrc);
        expect(original).toEqual({ width: photo.width, height: photo.height });
      }
      await page.goto('/underwater-hockey-atlas/#/team');
      await expect(page.locator('.club-roster-card')).toHaveCount(20);
      for (const image of await page.locator('.club-roster-card img').all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(element => (element as HTMLImageElement).decode());
        expect(await image.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      }
      expect(clubProfile.media).toHaveLength(41);
      for (const photo of clubProfile.media) {
        const dimensions = await page.evaluate(async path => {
          const response = await fetch(`/underwater-hockey-atlas/${path}`);
          const image = new Image();
          image.src = URL.createObjectURL(await response.blob());
          await image.decode();
          URL.revokeObjectURL(image.src);
          return { width: image.naturalWidth, height: image.naturalHeight, mime: response.headers.get('content-type') };
        }, photo.src);
        expect(dimensions).toEqual({ width: photo.width, height: photo.height, mime: photo.src.endsWith('.png') ? 'image/png' : 'image/jpeg' });
      }
    }
  }
  await page.evaluate(() => document.fonts.ready);
  const loadedFonts = await page.evaluate(() => Array.from(document.fonts).filter(font => font.status === 'loaded').map(font => font.family.replaceAll('"', '')));
  expect(loadedFonts).toEqual(expect.arrayContaining(['Archivo', 'Anton']));
  expect(external).toEqual([]);
});

test('worker updates delete only this project’s old caches', async ({ page }) => {
  await page.goto('/underwater-hockey-atlas/#/atlas/wiki');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.evaluate(async () => {
    for (const key of ['unrelated-project-v1', 'uwh-atlas:/other-site/:old', 'uwh-atlas:/underwater-hockey-atlas/:old']) await caches.open(key);
    for (const registration of await navigator.serviceWorker.getRegistrations()) await registration.unregister();
    await navigator.serviceWorker.register('/underwater-hockey-atlas/sw.js?test-update', { scope: '/underwater-hockey-atlas/' });
  });
  await expect.poll(() => page.evaluate(async () => (await caches.keys()).includes('uwh-atlas:/underwater-hockey-atlas/:old'))).toBe(false);
  const keys = await page.evaluate(() => caches.keys());
  expect(keys).toContain('unrelated-project-v1');
  expect(keys).toContain('uwh-atlas:/other-site/:old');
});

test('unvisited source, evidence, library and category are available offline', async ({page,context})=>{
  await page.goto('/underwater-hockey-atlas/#/');
  await page.evaluate(async()=>{
    await navigator.serviceWorker.ready;
    if(!navigator.serviceWorker.controller)await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}));
  });
  await context.setOffline(true);
  for(const [route,selector] of [['atlas/wiki/category/competition','.wk-card'],['atlas/resources','.wk-card'],['atlas/wiki/source/wuha-l1-course','.wk-video'],['atlas/wiki/source/atlantis-level2?view=evidence','.wk-record']]){
    await page.goto('/underwater-hockey-atlas/#/'+route);
    await page.reload();
    await expect(page.locator(selector).first()).toBeVisible();
    if(selector==='.wk-video'){
      await expect(page.getByText('Video requires a connection', {exact:true}).first()).toBeVisible();
      await expect(page.locator('.wk-video a').first()).toHaveAttribute('href',/^https:\/\/www.youtube.com\/watch/);
      await expect(page.locator('.wk-video iframe')).toHaveCount(0);
      await context.setOffline(false);
      await expect(page.locator('.wk-video iframe').first()).toBeVisible();
      await context.setOffline(true);
      await expect(page.locator('.wk-video iframe')).toHaveCount(0);
      await expect(page.getByText('Video requires a connection', {exact:true}).first()).toBeVisible();
    }
  }
});
