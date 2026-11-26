// Run from a RAM-disk export. Raw page observations are working evidence, not publication decisions.
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const out = process.argv[2];
if (!out || !path.isAbsolute(out)) throw Error('Supply an absolute RAM-disk observation directory');
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({channel:'chromium', args:['--disable-dev-shm-usage']});
const entries = await fs.readdir('content/entries');
const overrides = process.env.MEDIA_SOURCE_OVERRIDES ? JSON.parse(await fs.readFile(process.env.MEDIA_SOURCE_OVERRIDES)) : {};
const selected = new Set(process.argv.slice(3));
const queue = entries.filter(f => !selected.size || selected.has(f.slice(0,-5)));
async function inspect(url, id) {
  const context = await browser.newContext({acceptDownloads:true, ignoreHTTPSErrors:false});
  const page = await context.newPage();
  let download;
  page.on('download', d => { download = d; });
  try {
    const checkedAt = new Date().toISOString();
    const response = await page.goto(url, {waitUntil:'domcontentloaded',timeout:20000}).catch(async e => {
      await page.waitForTimeout(350);
      if (!download && !page.url().startsWith('https://')) throw e;
    });
    const mime = response?.headers()['content-type'] ?? '';
    if (download || mime.includes('application/pdf')) {
      const pdf = path.join(out,id+'.pdf');
      if (download) await download.saveAs(pdf);
      else {
        // Chromium's PDF extension replaces the navigation body with its viewer shell.
        if (url.startsWith('file:')) await fs.copyFile(new URL(url),pdf);
        else {
        const documentResponse = await context.request.get(response.url(), {timeout:45000});
        if (!documentResponse.ok()) throw Error('PDF retrieval HTTP ' + documentResponse.status());
        await fs.writeFile(pdf, await documentResponse.body());
        }
      }
      const info = execFileSync('pdfinfo',[pdf],{encoding:'utf8'});
      const images = execFileSync('pdfimages',['-list',pdf],{encoding:'utf8'});
      execFileSync('pdftotext',['-layout',pdf,path.join(out,id+'.txt')]);
      return {checkedAt,url,finalUrl:response?.url() || download.url(),format:'pdf',info,images,annotations:execFileSync('pdfinfo',['-url',pdf],{encoding:'utf8'})};
    }
    // Scroll through the document to mount responsive, deferred galleries and iframe placeholders.
    await page.waitForFunction(() => document.body?.innerText.trim().length > 100, undefined, {timeout:8000}).catch(()=>{});
    await page.waitForTimeout(800);
    await page.evaluate(async () => {
      for (let y=0; y<document.documentElement.scrollHeight && y<80000; y+=850) {
        window.scrollTo(0,y); await new Promise(r=>setTimeout(r,45));
      }
    });
    await page.waitForTimeout(350);
    const dom = await page.evaluate(()=>{
      const resolve = s=>{try{return new URL(s,document.baseURI).href}catch{return s}};
      const short = t=>(t || '').replace(/\s+/g,' ').trim().slice(0,400);
      const images = [...document.images].map(i=>({
        url:resolve(i.dataset.src || i.dataset.lazySrc || i.currentSrc || i.src),
        alt:short(i.alt || i.title), caption:short(i.closest('figure')?.querySelector('figcaption')?.textContent),
        link:i.closest('a')?.href, width:i.naturalWidth, height:i.naturalHeight
      })).filter(i=>!i.url.startsWith('data:'));
      const nodes=[...document.querySelectorAll('a[href],iframe,video,video source,[data-video-id],lite-youtube,object,embed')];
      return {title:document.title, text:document.body?.innerText.slice(0,140000) || '', images,
        links:nodes.map(n=>({tag:n.tagName,url:n.href||n.src||n.dataset.src||n.getAttribute('data')||n.getAttribute('videoid')||n.dataset.videoId, label:short(n.innerText||n.title||n.getAttribute('aria-label'))})).filter(n=>typeof n.url==='string'),
        frames:[...document.querySelectorAll('iframe')].map(i=>({url:i.src,title:i.title})),
        styles:[...document.querySelectorAll('main [style*="background"],article [style*="background"]')].map(n=>({style:n.style.backgroundImage,text:short(n.innerText)})),
        licenses:[...document.querySelectorAll('[rel~=license],a[href*="creativecommons"]')].map(n=>({url:n.href,label:short(n.textContent)}))};
    });
    return {url,checkedAt,finalUrl:page.url(),status:response?.status(),format:'html',...dom};
  } finally {await context.close();}
}
async function worker() {
  while(queue.length) {
    const file=queue.shift();
    const e=JSON.parse(await fs.readFile('content/entries/'+file));
    const attempts=[];
    for(let i=0;i<2;i++){
      try {
        const obs=await inspect(overrides[e.id] || e.attribution.url,e.id);attempts.push(obs);
        if(obs.format==='pdf'||(obs.status && obs.status<400 && obs.text.length>80 && !/just a moment|verify you are human|checking your browser/i.test(obs.title)))break;
      } catch(error){attempts.push({url:e.attribution.url,checkedAt:new Date().toISOString(),error:String(error).slice(0,650)});}
    }
    await fs.writeFile(path.join(out,file),JSON.stringify(attempts));
    console.log(e.id,attempts.at(-1).status ?? attempts.at(-1).format ?? 'error');
  }
}
try {await Promise.all(Array.from({length:8},worker));} finally {await browser.close();}
