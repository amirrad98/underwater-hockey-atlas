// Replay the unmodified archived bytes with the original base URL in Chromium.
// Block subresource requests so present-day assets cannot contaminate a historical page.
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const root = process.argv[2];
if (!root || !path.isAbsolute(root)) throw Error('Supply the absolute archive observation directory');
const browser = await chromium.launch({channel:'chromium'});
try {
  for (const id of await fs.readdir(root)) {
    const folder = path.join(root, id);
    const attempts = JSON.parse(await fs.readFile(path.join(folder,'attempts.json'),'utf8'));
    for (const [index, attempt] of attempts.slice(2).entries()) {
      if (attempt.http !== 200) continue;
      const file = path.join(folder,String(index));
      const body = await fs.readFile(file);
      const page = await browser.newPage({javaScriptEnabled:false});
      try {
        if (body.subarray(0,5).toString() === '%PDF-') {
          const pdf = file+'.pdf';
          await fs.copyFile(file,pdf);
          await page.goto(new URL('file://' + pdf).href);
          continue;
        }
        const url = attempt.finalUrl.split('id_/').at(-1);
        await page.route('**/*', route => route.request().isNavigationRequest() && route.request().frame() === page.mainFrame()
          ? route.fulfill({body,contentType:'text/html; charset=utf-8'}) : route.abort());
        await page.goto(url,{waitUntil:'domcontentloaded'});
        const dom = await page.evaluate(() => ({
          title: document.title, text: document.body.innerText,
          images: [...document.images].map(i => [i.dataset.src || i.src,i.alt,i.closest('a')?.href]),
          links: [...document.querySelectorAll('a,iframe,video,source,object')].map(e => [e.href || e.src || e.data,e.textContent.trim().slice(0,120)]),
          styles: [...document.querySelectorAll('[style*=background]')].map(e => e.style.backgroundImage).filter(Boolean),
        }));
        await fs.writeFile(file+'.json', JSON.stringify(dom));
      } finally { await page.close(); }
    }
  }
} finally { await browser.close(); }
