import { test, expect } from '@playwright/test';
import { gzipSync } from 'node:zlib';
test.use({ serviceWorkers: 'block' });
test('actual club homepage JavaScript fits the 379203-byte compressed budget', async ({
  page,
}) => {
  const scripts: Promise<{ url: string; size: number }>[] = [];
  page.on('response', (response) => {
    if (response.request().resourceType() === 'script')
      scripts.push(
        response
          .body()
          .then((body) => ({
            url: response.url(),
            size: gzipSync(body).length,
          })),
      );
  });
  await page.goto('/underwater-hockey-atlas/#/', { waitUntil: 'networkidle' });
  await expect(page.locator('h1')).toContainText('Swim as one');
  const fetched = await Promise.all(scripts);
  expect(fetched.length).toBeGreaterThan(0);
  const total = fetched.reduce((sum, s) => sum + s.size, 0);
  expect(total).toBeLessThanOrEqual(379203);
  console.log(
    'Club home requested ' +
      fetched.length +
      ' JavaScript file(s), ' +
      total +
      ' gzip bytes.',
  );
});
