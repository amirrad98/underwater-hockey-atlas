import { test, expect, type Locator, type Page, type TestInfo } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

// Coach whiteboard browser tests. Expected geometry is written here as literals
// (docs/PLANS.md AC-W-2 and AC-W-4) and is never imported from the implementation.
const base = '/underwater-hockey-atlas/';
const route = base + '#/atlas/whiteboard';
const ATTACHMENT = '/Users/amiretminanrad/.t3/userdata/attachments/d30450c9-5255-403c-92a8-5b6bed7c84a5-1954e2ed-4413-4813-bfdb-bd422dfcaf1f.png';
const COLORS = { bottom: '#111719', midwater: '#8F85BD', surface: '#7B4FE0', opposition: '#2E9E44' };
const ORACLE: Record<string, [number, number, string]> = {
  F: [457, 295, 'bottom'], MM: [332, 305, 'bottom'], ML: [406, 250, 'bottom'],
  MR: [422, 363, 'bottom'], BL: [208, 294, 'midwater'], BR: [128, 326, 'midwater'],
};

async function open(page: Page) {
  await page.goto(route);
  await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(6);
}
type Rgb = [number, number, number];
/** Pixels of a viewport screenshot at the given client points (handles device pixel ratio). */
async function pixelsAt(page: Page, points: { x: number; y: number }[]): Promise<Rgb[]> {
  const shot = await page.screenshot();
  return page.evaluate(async ([base64, pts]) => {
    const image = new Image(); image.src = 'data:image/png;base64,' + base64; await image.decode();
    const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
    const context = canvas.getContext('2d')!; context.drawImage(image, 0, 0);
    const ratio = image.width / innerWidth;
    return (pts as { x: number; y: number }[]).map(p => { const d = context.getImageData(Math.round(p.x * ratio), Math.round(p.y * ratio), 1, 1).data; return [d[0], d[1], d[2]] as [number, number, number]; });
  }, [shot.toString('base64'), points] as const);
}
/** All pixels of a clip of the viewport. */
async function clipPixels(page: Page, clip: { x: number; y: number; width: number; height: number }) {
  const shot = await page.screenshot({ clip });
  return page.evaluate(async base64 => {
    const image = new Image(); image.src = 'data:image/png;base64,' + base64; await image.decode();
    const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
    const context = canvas.getContext('2d')!; context.drawImage(image, 0, 0);
    const data = context.getImageData(0, 0, image.width, image.height).data;
    const out: { x: number; y: number; c: [number, number, number] }[] = [];
    for (let i = 0; i < data.length; i += 4) out.push({ x: (i / 4) % image.width, y: Math.floor(i / 4 / image.width), c: [data[i], data[i + 1], data[i + 2]] });
    return { width: image.width, height: image.height, pixels: out };
  }, shot.toString('base64'));
}
const near = (c: Rgb, hex: string, tolerance = 4) => [1, 3, 5].every((at, i) => Math.abs(c[i] - parseInt(hex.slice(at, at + 2), 16)) <= tolerance);
/** D-12: a piece's or arrow's focus ring and selection mark live in the top layer, in the group tagged with its id. */
async function ringOf(page: Page, item: Locator) {
  const id = await item.evaluate(g => g.getAttribute('data-id') ?? g.getAttribute('data-member-id') ?? (g.getAttribute('data-kind') === 'puck' ? 'puck' : ''));
  return page.locator(`.wb-court [data-ring-for="${id}"]`);
}
const team = (page: Page, position: string) => page.locator(`.wb-court [data-kind="team"][data-position="${position}"]`);
async function numbers(page: Page, selector: string, attributes: string[]) {
  return page.locator(selector).evaluate((element, names) => names.map(name => Number(element.getAttribute(name))), attributes);
}
async function anchor(page: Page, position: string) {
  const [x, y] = await numbers(page, `.wb-court [data-kind="team"][data-position="${position}"]`, ['data-x', 'data-y']);
  return { x, y };
}
/** Client coordinates of a court point. */
async function client(page: Page, point: { x: number; y: number }) {
  return page.locator('.wb-court').evaluate((svg, p) => {
    const m = (svg as SVGSVGElement).getScreenCTM()!;
    return { x: m.a * p.x + m.c * p.y + m.e, y: m.b * p.x + m.d * p.y + m.f };
  }, point);
}
const hasTouch = (info: TestInfo) => !!info.project.use.hasTouch;

/** Board actions sit behind "More" on phones; open it when the action is not visible. */
async function action(page: Page, name: string) {
  const target = page.getByRole('button', { name, exact: true });
  await page.locator('.wb-rail').waitFor();
  if (!(await target.isVisible())) await page.getByRole('button', { name: 'More', exact: true }).click();
  await expect(target).toBeVisible();
  return target;
}

test.describe('coach whiteboard: part 1, court, formation and legend', () => {
  test('route, title, links and copy', async ({ page }) => {
    await open(page);
    await expect(page.locator('main h1')).toHaveText('Coach whiteboard');
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText('Coach whiteboard');
    const text = (await page.locator('.wb').innerText()) + ' ' + await page.locator('.wb-court').evaluate(svg => svg.textContent ?? '');
    expect(text).toMatch(/not to scale/i);
    expect(text).toContain('the owner-supplied example');
    for (const banned of [/coming soon/i, /placeholder/i, /\bTODO\b/, /lorem/i, /©/, /courtesy of/i, /source:/i])
      expect(text).not.toMatch(banned);
    const svgText = await page.locator('.wb-court').evaluate(svg => svg.textContent ?? '');
    for (const value of [text, svgText]) expect(value).not.toMatch(/\d+(\.\d+)?\s?(m|metres|meters|ft|feet)\b/);
    await page.goto(base + '#/atlas/wiki');
    await expect(page.locator('.wiki-practice-banner').getByRole('link', { name: 'Coach whiteboard' })).toHaveAttribute('href', '#/atlas/whiteboard');
    const drawer = page.getByRole('button', { name: 'Browse wiki' });
    if (await drawer.isVisible()) await drawer.click();
    await expect(page.locator('#wiki-navigation').getByRole('link', { name: 'Coach whiteboard' })).toHaveAttribute('href', '#/atlas/whiteboard');
    await page.goto(base + '#/atlas/board');
    await page.locator('.playbook-toolbar').getByRole('link', { name: 'Coach whiteboard' }).click();
    await expect(page).toHaveURL(/#\/atlas\/whiteboard$/);
    await expect(page.locator('main h1')).toHaveText('Coach whiteboard');
  });

  test('court geometry matches the specified diagram and is original vector work', async ({ page }) => {
    await open(page);
    const geometry = await page.locator('.wb-court').evaluate(svg => {
      const box = (selector: string) => [...svg.querySelectorAll<SVGGraphicsElement>(selector)].map(element => {
        const b = element.getBBox();
        return { x: b.x, y: b.y, w: b.width, h: b.height, stroke: element.getAttribute('stroke'), width: Number(element.getAttribute('stroke-width')), dash: element.getAttribute('stroke-dasharray'), fill: element.getAttribute('fill') };
      });
      return {
        pool: box('[data-part="pool"]'), goals: box('[data-part="goal"]'), solid: box('[data-part="goal-arc"]'), dashed: box('[data-part="dashed-arc"]'),
        inner: box('[data-part="inner"]'), centre: box('[data-part="centre-line"]'), goalLine: box('[data-part="goal-line"]'),
        bench: box('[data-part="bench-box"]'), arrowLine: box('[data-part="attack-arrow"] line'), arrowHead: box('[data-part="attack-head"]'),
        headPoints: svg.querySelector('[data-part="attack-head"]')!.getAttribute('points'),
        images: svg.querySelectorAll('image').length, html: svg.outerHTML,
        paths: [...svg.querySelectorAll('path')].map(path => (path.getAttribute('d') ?? '').match(/[a-zA-Z]/g)?.length ?? 0),
      };
    });
    const near = (value: number, expected: number, tolerance: number) => expect(Math.abs(value - expected), `${value} ≈ ${expected}`).toBeLessThanOrEqual(tolerance);
    const [pool] = geometry.pool;
    expect([pool.x, pool.y, pool.w, pool.h]).toEqual([0, 0, 1000, 600]);
    expect(pool.width).toBeGreaterThanOrEqual(6);
    expect(pool.stroke?.toUpperCase()).toBe('#7A858C');
    expect(geometry.goals).toHaveLength(2);
    for (const goal of geometry.goals) { near(goal.y + goal.h / 2, 300, 2); near(goal.h, 120, 10); expect(goal.w).toBeGreaterThanOrEqual(10); }
    expect(geometry.goals.map(goal => goal.x === 0 || goal.x + goal.w === 1000)).toEqual([true, true]);
    expect(geometry.solid).toHaveLength(2);
    for (const arc of geometry.solid) { near(arc.w, 122, 10); near(arc.h / 2, 122, 10); near(arc.y + arc.h / 2, 300, 2); expect(arc.dash).toBeNull(); }
    expect(geometry.dashed).toHaveLength(2);
    for (const arc of geometry.dashed) { near(arc.w, 238, 15); near(arc.h / 2, 238, 15); expect(arc.dash).toBeTruthy(); }
    expect(geometry.solid.map(arc => Math.round(arc.x))).toEqual([0, 878]);
    const [inner] = geometry.inner;
    near(inner.x, 200, 10); near(inner.x + inner.w, 800, 10); near(inner.y, 80, 10); near(inner.y + inner.h, 520, 10);
    expect(inner.width).toBeLessThanOrEqual(2);
    for (const line of [...geometry.centre, ...geometry.goalLine]) expect(line.dash!.split(/[ ,]+/).map(Number).every(n => n <= 4)).toBe(true);
    const [centre] = geometry.centre; near(centre.x, 500, 1); expect(centre.h).toBeGreaterThanOrEqual(590);
    const [goalLine] = geometry.goalLine; near(goalLine.y, 300, 1); expect(goalLine.w).toBeGreaterThanOrEqual(960);
    expect(geometry.centre[0].dash!.split(' ').map(Number).filter((_, i) => i % 2 === 0).every(n => n <= 3)).toBe(true);
    expect(geometry.bench).toHaveLength(2);
    for (const [index, bench] of geometry.bench.entries()) { expect(bench.y).toBeGreaterThan(600); near(bench.x, [200, 600][index], 10); near(bench.x + bench.w, [400, 800][index], 10); }
    const [line] = geometry.arrowLine, [head] = geometry.arrowHead;
    expect(line.y).toBeLessThan(0); expect(line.x + line.w).toBeLessThan(400);
    expect(head.x + head.w).toBeGreaterThan(line.x + line.w);
    const tip = geometry.headPoints!.split(' ').map(pair => pair.split(',').map(Number)).sort((a, b) => b[0] - a[0])[0];
    near(tip[1], line.y, 1);
    expect(geometry.images).toBe(0);
    expect(geometry.html).not.toContain('data:');
    expect(Math.max(...geometry.paths)).toBeLessThanOrEqual(12);
    // Each swimmer has fins, body, arms, head and stick, head toward the attack at facing 0.
    const parts = await team(page, 'F').evaluate(group => {
      const get = (part: string) => group.querySelector<SVGGraphicsElement>(`[data-part="${part}"]`)!;
      return { names: ['fins', 'body', 'arms', 'head', 'stick'].filter(part => group.querySelector(`[data-part="${part}"]`)), head: Number(get('head').getAttribute('cx')), fins: get('fins').getBBox().x, color: get('head').getAttribute('fill') };
    });
    expect(parts.names).toEqual(['fins', 'body', 'arms', 'head', 'stick']);
    expect(parts.head).toBeGreaterThan(parts.fins);
    expect(parts.color).toBe(COLORS.bottom);
    expect(await team(page, 'BL').locator('[data-part="head"]').getAttribute('fill')).toBe(COLORS.midwater);
    // The owner's attachment is not shipped.
    const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(Boolean);
    if (existsSync(ATTACHMENT)) {
      const hash = createHash('sha256').update(readFileSync(ATTACHMENT)).digest('hex');
      for (const file of tracked.filter(name => /\.(png|jpe?g|webp|gif|svg)$/i.test(name)))
        expect(createHash('sha256').update(readFileSync(file)).digest('hex'), file).not.toBe(hash);
    }
    const added = execFileSync('git', ['diff', '--name-only', '--diff-filter=A', '2fba9f3', '--', 'src', 'public'], { encoding: 'utf8' });
    expect(added.split('\n').filter(name => /\.(png|jpe?g|webp|gif)$/i.test(name))).toEqual([]);
  });

  test('default 1-3-2 Strike formation, puck, arrows and legend', async ({ page }) => {
    await open(page);
    await expect(page.locator('.wb-court [data-part="title"]')).toHaveText('1-3-2: Strike');
    const at: Record<string, { x: number; y: number }> = {};
    for (const [code, [x, y, depth]] of Object.entries(ORACLE)) {
      const piece = team(page, code);
      await expect(piece).toHaveCount(1);
      at[code] = await anchor(page, code);
      expect(Math.abs(at[code].x - x)).toBeLessThanOrEqual(3);
      expect(Math.abs(at[code].y - y)).toBeLessThanOrEqual(3);
      await expect(piece).toHaveAttribute('data-depth', depth);
      await expect(piece).toHaveAttribute('data-facing', '0');
      const label = await piece.locator('[data-part="label"]').evaluate(text => { const b = (text as SVGGraphicsElement).getBBox(); return { text: text.textContent, x1: b.x, y1: b.y, x2: b.x + b.width, y2: b.y + b.height }; });
      expect(label.text).toBe(code);
      // AC-W-4: nearest point of the label's rendered text box to the piece's anchor (0, 0 in piece coordinates).
      const nearest = Math.hypot(Math.max(label.x1, 0, -label.x2), Math.max(label.y1, 0, -label.y2));
      expect(nearest).toBeLessThanOrEqual(45);
    }
    const [px, py] = await numbers(page, '.wb-court [data-kind="puck"]', ['data-x', 'data-y']);
    expect(Math.abs(px - 500)).toBeLessThanOrEqual(1); expect(Math.abs(py - 300)).toBeLessThanOrEqual(1);
    expect(await page.locator('[data-part="puck"]').getAttribute('fill')).toBe('#D7263D');
    const front = at.F.x + 34;
    expect(px - front).toBeGreaterThan(0); expect(px - front).toBeLessThanOrEqual(40);
    expect(at.MM.x).toBeLessThan(at.F.x - 80); expect(Math.abs(at.MM.y - 300)).toBeLessThanOrEqual(10);
    expect(at.ML.x).toBeLessThan(at.F.x); expect(at.ML.y).toBeLessThan(at.F.y - 30);
    expect(at.MR.x).toBeLessThan(at.F.x); expect(at.MR.y).toBeGreaterThan(at.F.y + 40);
    expect(Math.abs(at.BL.y - 300)).toBeLessThanOrEqual(10);
    expect(Math.abs(Math.hypot(at.BL.x + 22, at.BL.y - 300) - 238)).toBeLessThanOrEqual(15);
    expect(at.BR.x).toBeLessThan(at.BL.x); expect(at.BR.y).toBeGreaterThan(300); expect(at.BR.y).toBeLessThanOrEqual(340);
    expect(Math.hypot(at.BR.x, at.BR.y - 300)).toBeLessThanOrEqual(147);
    const arrows = await page.locator('.wb-court [data-kind="arrow"]').evaluateAll(groups => groups.map(group => {
      const line = group.querySelector('[data-part="arrow"]')!;
      const n = (name: string) => Number(line.getAttribute(name));
      return { style: group.getAttribute('data-style'), x1: n('x1'), y1: n('y1'), x2: n('x2'), y2: n('y2'), width: n('stroke-width'), dash: line.getAttribute('stroke-dasharray'), marker: line.getAttribute('marker-end') };
    }));
    expect(arrows.map(arrow => arrow.style)).toEqual(['play', 'swim-flick', 'flick']);
    const angle = (a: typeof arrows[number]) => Math.atan2(a.y2 - a.y1, a.x2 - a.x1) * 180 / Math.PI;
    for (const arrow of arrows) { expect(Math.hypot(arrow.x1 - 500, arrow.y1 - 300)).toBeLessThanOrEqual(25); expect(arrow.marker).toMatch(/^url\(#/); }
    const [play, swim, flick] = arrows;
    expect(Math.abs(angle(play))).toBeLessThanOrEqual(10);
    expect(angle(swim)).toBeGreaterThanOrEqual(-50); expect(angle(swim)).toBeLessThanOrEqual(-20);
    expect(angle(flick)).toBeGreaterThanOrEqual(20); expect(angle(flick)).toBeLessThanOrEqual(55);
    expect(play.dash).toBeNull();
    expect(play.width).toBeGreaterThanOrEqual(2 * Math.max(swim.width, flick.width));
    const swimDash = swim.dash!.split(' ').map(Number), flickDash = flick.dash!.split(' ').map(Number);
    expect(swimDash.some((value, i) => i % 2 === 0 && value >= 10) && swimDash.some((value, i) => i % 2 === 0 && value <= 3)).toBe(true);
    expect(flickDash.filter((_, i) => i % 2 === 0).every(value => value <= 3)).toBe(true);
    // Legend: seven symbol rows rendered with the colour or stroke of their label, and the position key.
    const rows = await page.locator('.wb-court [data-legend-row]').evaluateAll(groups => groups.map(group => {
      const head = group.querySelector('[data-part="head"]'), line = group.querySelector('[data-part="legend-arrow"]');
      return { label: group.getAttribute('data-legend-row'), text: group.querySelector('[data-part="legend-label"]')!.textContent, head: head?.getAttribute('fill') ?? null, width: line ? Number(line.getAttribute('stroke-width')) : null, dash: line?.getAttribute('stroke-dasharray') ?? null, marker: line?.getAttribute('marker-end') ?? null };
    }));
    expect(rows.map(row => row.text)).toEqual(['Opposition player', 'Player on the surface', 'Player midwater', 'Player at the bottom', 'Playing direction', 'Swim and flick', 'Flick']);
    expect(rows.slice(0, 4).map(row => row.head)).toEqual([COLORS.opposition, COLORS.surface, COLORS.midwater, COLORS.bottom]);
    expect(rows.slice(4).map(row => [row.width, row.dash])).toEqual([[play.width, null], [swim.width, swim.dash], [flick.width, flick.dash]]);
    expect(rows.slice(4).every(row => row.marker?.startsWith('url(#'))).toBe(true);
    await expect(page.locator('.wb-court [data-key-line]')).toHaveText(['F = Forward', 'MM = Mid Mid', 'BR = Right Back', 'BL = Left Back', 'ML = Left Mid', 'MR = Right Mid']);
    await expect(page.locator('.wb-court [data-kind="bench"]')).toHaveCount(4);
  });
});

type Pt = { x: number; y: number };
/** Chromium touch input through the DevTools protocol (real touch events and gestures). */
async function touchPath(page: Page, points: Pt[], whileHeld?: () => Promise<void>) {
  const session = await page.context().newCDPSession(page);
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: points[0].x, y: points[0].y, id: 1 }] });
  for (const point of points.slice(1)) await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: point.x, y: point.y, id: 1 }] });
  if (whileHeld) await whileHeld();
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await session.detach();
}
async function penPath(page: Page, points: Pt[]) {
  const session = await page.context().newCDPSession(page);
  const send = (type: string, p: Pt, buttons: number) => session.send('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, button: 'left', buttons, clickCount: 1, pointerType: 'pen' });
  await send('mousePressed', points[0], 1);
  for (const point of points.slice(1)) await send('mouseMoved', point, 1);
  await send('mouseReleased', points[points.length - 1], 0);
  await session.detach();
}
async function mousePath(page: Page, points: Pt[]) {
  await page.mouse.move(points[0].x, points[0].y);
  await page.mouse.down();
  for (const point of points.slice(1)) await page.mouse.move(point.x, point.y);
  await page.mouse.up();
}
const line = (from: Pt, to: Pt, steps = 12) => Array.from({ length: steps + 1 }, (_, i) => ({ x: from.x + (to.x - from.x) * i / steps, y: from.y + (to.y - from.y) * i / steps }));
/** On narrow screens the page scrolls; bring court points into the viewport before touching them. */
async function reveal(page: Page, points: Pt[]) {
  const ys = await Promise.all(points.map(point => client(page, point).then(c => c.y)));
  const [low, high] = [Math.min(...ys), Math.max(...ys)];
  await page.evaluate(([low, high]) => {
    // On phones the selection sheet covers the bottom of the viewport; keep targets above it.
    const sheet = document.querySelector('.wb-bar');
    const sheetTop = sheet && getComputedStyle(sheet).position === 'fixed' && getComputedStyle(sheet).display !== 'none' ? sheet.getBoundingClientRect().top : innerHeight;
    const bottom = Math.min(innerHeight, sheetTop);
    if (low < 40 || high > bottom - 30) scrollBy(0, (low + high) / 2 - bottom / 2);
  }, [low, high]);
}
/** Drags between two court points with touch when the project has touch, otherwise with the mouse. */
async function drag(page: Page, info: TestInfo, from: Pt, to: Pt) {
  await reveal(page, [from, to]);
  const path = line(await client(page, from), await client(page, to));
  if (hasTouch(info)) await touchPath(page, path); else await mousePath(page, path);
}
async function tap(page: Page, info: TestInfo, at: Pt) {
  await reveal(page, [at]);
  const point = await client(page, at);
  if (hasTouch(info)) await touchPath(page, [point]); else await page.mouse.click(point.x, point.y);
}
async function recordPointer(page: Page) {
  await page.locator('.wb-court').evaluate(svg => {
    const log: { type: string; pointerType: string; id: number }[] = [];
    (window as unknown as { pointerLog: typeof log }).pointerLog = log;
    for (const type of ['pointerdown', 'gotpointercapture', 'lostpointercapture', 'pointerup'])
      svg.addEventListener(type, event => { const e = event as PointerEvent; log.push({ type, pointerType: e.pointerType, id: e.pointerId }); }, true);
  });
}
const pointerLog = (page: Page) => page.evaluate(() => (window as unknown as { pointerLog: { type: string; pointerType: string; id: number }[] }).pointerLog);
const bar = (page: Page) => page.getByRole('toolbar', { name: 'Selection controls' });

test.describe('coach whiteboard: part 2, dragging and selection controls', () => {
  test('drag a player by touch, pen or mouse with pointer capture, without scrolling or zooming', async ({ page }, info) => {
    await open(page);
    if ((page.viewportSize()?.width ?? 0) < 700) await page.evaluate(() => {
      const stage = document.querySelector('.wb-stage')!.getBoundingClientRect();
      scrollTo(0, scrollY + stage.top + stage.height / 2 - innerHeight / 2);
    });
    const style = await page.locator('.wb-court').evaluate(svg => {
      const css = getComputedStyle(svg);
      // Chromium's CSSOM drops this WebKit-only property, so read the stylesheet text the page loaded.
      const callout = [...document.querySelectorAll('style')].some(style => /\.wb-court\s*\{[^}]*-webkit-touch-callout:\s*none/.test(style.textContent ?? ''));
      return { touchAction: css.touchAction, userSelect: css.userSelect, callout };
    });
    expect(style).toEqual({ touchAction: 'none', userSelect: 'none', callout: true });
    await recordPointer(page);
    const before = await page.evaluate(() => ({ y: scrollY, scale: visualViewport!.scale, top: visualViewport!.offsetTop }));
    await page.evaluate(() => {
      const w = window as unknown as { viewportLog: number[][] };
      w.viewportLog = [];
      const note = () => w.viewportLog.push([scrollY, visualViewport!.scale, visualViewport!.offsetTop]);
      addEventListener('scroll', note); visualViewport!.addEventListener('resize', note); visualViewport!.addEventListener('scroll', note);
    });
    const start = await anchor(page, 'F');
    const target = { x: 900, y: 560 };
    const path = line(await client(page, start), await client(page, target), 16);
    const startClient = path[0], endClient = path[path.length - 1];
    expect(Math.hypot(endClient.x - startClient.x, endClient.y - startClient.y)).toBeGreaterThanOrEqual(150);
    const kind = hasTouch(info) ? 'touch' : 'mouse';
    if (kind === 'touch') await touchPath(page, path); else await mousePath(page, path);
    const log = await pointerLog(page);
    const down = log.find(entry => entry.type === 'pointerdown')!;
    expect(down.pointerType).toBe(kind);
    expect(log.some(entry => entry.type === 'gotpointercapture' && entry.id === down.id)).toBe(true);
    expect(log.some(entry => entry.type === 'lostpointercapture' && entry.id === down.id)).toBe(true);
    const end = await anchor(page, 'F');
    expect(Math.abs(end.x - target.x)).toBeLessThanOrEqual(3);
    expect(Math.abs(end.y - target.y)).toBeLessThanOrEqual(3);
    const after = await page.evaluate(() => ({ y: scrollY, scale: visualViewport!.scale, top: visualViewport!.offsetTop }));
    expect(after).toEqual(before);
    expect(await page.evaluate(() => (window as unknown as { viewportLog: number[][] }).viewportLog)).toEqual([]);
    // A pen drags too.
    await recordPointer(page);
    const penTarget = { x: 640, y: 120 };
    await penPath(page, line(await client(page, await anchor(page, 'ML')), await client(page, penTarget)));
    const penLog = await pointerLog(page);
    expect(penLog.find(entry => entry.type === 'pointerdown')?.pointerType).toBe('pen');
    expect(penLog.some(entry => entry.type === 'gotpointercapture')).toBe(true);
    const ml = await anchor(page, 'ML');
    expect(Math.abs(ml.x - penTarget.x) + Math.abs(ml.y - penTarget.y)).toBeLessThanOrEqual(4);
  });

  test('selection happens on pointerdown and does not depend on click; drags clamp and drop on the bench', async ({ page }, info) => {
    await open(page);
    if (hasTouch(info)) {
      await reveal(page, [{ x: 500, y: 300 }]);
      const mm = await client(page, await anchor(page, 'MM'));
      await touchPath(page, [mm], async () => {
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        await expect(team(page, 'MM')).toHaveAttribute('data-selected', 'true', { timeout: 100 });
        await expect(bar(page).getByRole('button', { name: 'Rotate left' })).toBeVisible({ timeout: 100 });
      });
      await page.evaluate(() => document.addEventListener('click', event => { event.preventDefault(); event.stopImmediatePropagation(); }, true));
      await tap(page, info, await anchor(page, 'ML'));
      await expect(team(page, 'ML')).toHaveAttribute('data-selected', 'true');
    } else {
      const mm = await client(page, await anchor(page, 'MM'));
      await page.mouse.move(mm.x, mm.y);
      await page.mouse.down();
      await expect(team(page, 'MM')).toHaveAttribute('data-selected', 'true', { timeout: 100 });
      await page.mouse.up();
    }
    // Clamp: the puck dragged past the right wall stays in the pool.
    await drag(page, info, { x: 500, y: 300 }, { x: 1022, y: 320 });
    const [px, py] = await numbers(page, '.wb-court [data-kind="puck"]', ['data-x', 'data-y']);
    expect(px).toBe(1000); expect(py).toBeGreaterThanOrEqual(0); expect(py).toBeLessThanOrEqual(600);
    // A team player dropped on a bench box goes to the bench.
    await drag(page, info, await anchor(page, 'MR'), { x: 300, y: 650 });
    await expect(team(page, 'MR')).toHaveCount(0);
    await expect(page.locator('.wb-court [data-kind="bench"][data-member="Player 4"]')).toHaveCount(1);
  });

  test('control bar: depth with letter cue, facing, position code and opposition controls', async ({ page }, info) => {
    await open(page);
    await tap(page, info, await anchor(page, 'F'));
    const controls = bar(page);
    for (const name of ['Bottom (B)', 'Midwater (M)', 'Surface (S)']) await expect(controls.getByRole('radio', { name })).toBeVisible();
    for (const name of ['Rotate left', 'Rotate right', 'Swap', 'Move to…', 'Send to bench', 'Remove']) await expect(controls.getByRole('button', { name, exact: true })).toBeVisible();
    await expect(controls.getByRole('combobox', { name: 'Position' })).toBeVisible();
    await expect(controls.getByRole('combobox', { name: 'Player' })).toBeVisible();
    for (const [name, depth, letter, phrase] of [['Surface (S)', 'surface', 'S', 'on the surface'], ['Midwater (M)', 'midwater', 'M', 'midwater'], ['Bottom (B)', 'bottom', 'B', 'at the bottom']] as const) {
      await controls.getByRole('radio', { name }).click();
      await expect(team(page, 'F')).toHaveAttribute('data-depth', depth);
      await expect(team(page, 'F').locator('[data-part="head"]')).toHaveAttribute('fill', COLORS[depth]);
      await expect(team(page, 'F').locator('[data-part="badge"] text')).toHaveText(letter);
      await expect(team(page, 'F')).toHaveAttribute('aria-label', `F, Player 1, ${phrase}, facing right`);
    }
    await controls.getByRole('button', { name: 'Rotate right' }).click();
    await expect(team(page, 'F')).toHaveAttribute('data-facing', '45');
    await expect(team(page, 'F').locator('[data-part="glyph"]')).toHaveAttribute('transform', /rotate\(45\)/);
    await expect(controls).toContainText('Facing down-right');
    await controls.getByRole('button', { name: 'Rotate left' }).click();
    await controls.getByRole('button', { name: 'Rotate left' }).click();
    await expect(controls).toContainText('Facing up-right');
    await expect(team(page, 'F')).toHaveAttribute('data-facing', '315');
    const fId = await team(page, 'F').getAttribute('data-id');
    await controls.getByRole('combobox', { name: 'Position' }).selectOption('MM');
    await expect(page.locator(`[data-kind="team"][data-id="${fId}"]`)).toHaveAttribute('data-position', 'MM');
    await expect(team(page, 'F')).toHaveCount(1);
    await expect(team(page, 'F')).toHaveAttribute('data-member', 'Player 2');
    await controls.getByRole('combobox', { name: 'Position' }).selectOption('');
    await expect(page.locator(`[data-kind="team"][data-id="${fId}"]`)).toHaveAttribute('aria-label', /^No position, Player 1, /);
    await expect(page.locator(`[data-kind="team"][data-id="${fId}"] [data-part="label"]`)).toHaveCount(0);
    // Opposition controls.
    await page.getByRole('button', { name: /^Add opposition/ }).click();
    const o1 = page.locator('.wb-court [data-kind="opponent"]').first();
    await expect(o1).toHaveAttribute('data-selected', 'true');
    for (const name of ['Rotate left', 'Rotate right', 'Move to…', 'Remove']) await expect(controls.getByRole('button', { name, exact: true })).toBeVisible();
    for (const name of ['Swap', 'Send to bench']) await expect(controls.getByRole('button', { name, exact: true })).toHaveCount(0);
    await expect(controls.getByRole('combobox')).toHaveCount(0);
    for (const [name, letter, phrase] of [['Midwater (M)', 'M', 'midwater'], ['Surface (S)', 'S', 'on the surface'], ['Bottom (B)', 'B', 'at the bottom']] as const) {
      await controls.getByRole('radio', { name }).click();
      await expect(o1.locator('[data-part="badge"] text')).toHaveText(letter);
      await expect(o1).toHaveAttribute('aria-label', new RegExp(`^Opposition player 1, ${phrase}, facing `));
      await expect(o1.locator('[data-part="head"]')).toHaveAttribute('fill', COLORS.opposition);
      await expect(o1.locator('[data-part="label"]')).toHaveText('O1');
    }
    await expect(o1).toHaveAttribute('aria-label', 'Opposition player 1, at the bottom, facing left');
    await controls.getByRole('button', { name: 'Rotate right' }).click();
    await expect(o1).toHaveAttribute('data-facing', '225');
    await expect(o1).toHaveAttribute('aria-label', 'Opposition player 1, at the bottom, facing up-left');
  });

  test('keyboard only: reach, move, select and edit pieces without a pointer', async ({ page }) => {
    await open(page);
    await page.getByRole('button', { name: /^Add opposition/ }).focus();
    const focused = () => page.evaluate(() => { const e = document.activeElement!; return { kind: e.getAttribute('data-kind'), position: e.getAttribute('data-position'), member: e.getAttribute('data-member'), name: e.getAttribute('aria-label') ?? e.textContent }; });
    async function tabTo(predicate: (f: Awaited<ReturnType<typeof focused>>) => boolean, key = 'Tab') {
      for (let i = 0; i < 40; i++) { await page.keyboard.press(key); if (predicate(await focused())) return; }
      throw new Error('focus target not reached');
    }
    await tabTo(f => f.position === 'F');
    expect(await (await ringOf(page, team(page, 'F'))).locator('.wb-focus').evaluate(ring => getComputedStyle(ring).visibility)).toBe('visible');
    expect(await (await ringOf(page, team(page, 'F'))).locator('.wb-focus').getAttribute('stroke')).toBe('#C59617');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Shift+ArrowDown');
    expect(await anchor(page, 'F')).toEqual({ x: 467, y: 345 });
    await page.keyboard.press('Enter');
    await expect(team(page, 'F')).toHaveAttribute('data-selected', 'true');
    await tabTo(f => f.name === 'Rotate right', 'Shift+Tab');
    await page.keyboard.press('Enter');
    await expect(team(page, 'F')).toHaveAttribute('data-facing', '45');
    await tabTo(f => f.name?.trim() === 'Swap');
    await page.keyboard.press('Enter');
    await tabTo(f => f.position === 'MR');
    await page.keyboard.press('Enter');
    await expect(team(page, 'F')).toHaveAttribute('data-member', 'Player 4');
    await expect(team(page, 'MR')).toHaveAttribute('data-member', 'Player 1');
    await tabTo(f => f.kind === 'puck');
    expect(await page.locator('.wb-court [data-ring-for="puck"] .wb-focus').evaluate(ring => getComputedStyle(ring).visibility)).toBe('visible');
    await page.keyboard.press('ArrowLeft');
    expect(await numbers(page, '[data-kind="puck"]', ['data-x', 'data-y'])).toEqual([490, 300]);
    await page.getByRole('button', { name: /^Add opposition/ }).focus();
    await page.keyboard.press('Enter');
    await tabTo(f => f.kind === 'opponent');
    const [ox] = await numbers(page, '[data-kind="opponent"]', ['data-x']);
    await page.keyboard.press('Shift+ArrowLeft');
    expect((await numbers(page, '[data-kind="opponent"]', ['data-x']))[0]).toBe(ox - 50);
    await tabTo(f => f.kind === 'bench' && f.member === 'Player 7');
    expect(await (await ringOf(page, page.locator('[data-kind="bench"][data-member="Player 7"]'))).locator('.wb-focus').evaluate(ring => getComputedStyle(ring).visibility)).toBe('visible');
    await page.keyboard.press('Enter');
    await tabTo(f => f.name?.trim() === 'Put in pool', 'Shift+Tab');
    await page.keyboard.press('Enter');
    await expect.poll(async () => (await focused()).kind).toBe('team');
    expect((await focused()).member).toBe('Player 7');
    await expect(page.locator('[data-kind="bench"][data-member="Player 7"]')).toHaveCount(0);
    await tabTo(f => f.kind === 'arrow', 'Shift+Tab');
    expect(await page.evaluate(() => getComputedStyle(document.querySelector(`.wb-court [data-ring-for="${document.activeElement!.getAttribute('data-id')}"] .wb-focus`)!).visibility)).toBe('visible');
    await page.keyboard.press('Delete');
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(2);
  });

  test('tap without dragging: Move to… places a team player, an opposition player and the puck', async ({ page }, info) => {
    await open(page);
    const placeWith = async (select: Pt, to: Pt) => {
      await tap(page, info, select);
      await bar(page).getByRole('button', { name: 'Move to…' }).click();
      await expect(bar(page)).toContainText('Tap the pool where');
      await tap(page, info, to);
    };
    await placeWith(await anchor(page, 'BR'), { x: 150, y: 520 });
    expect(await anchor(page, 'BR')).toEqual({ x: 150, y: 520 });
    await page.getByRole('button', { name: /^Add opposition/ }).click();
    const [ox, oy] = await numbers(page, '[data-kind="opponent"]', ['data-x', 'data-y']);
    await placeWith({ x: ox, y: oy }, { x: 760, y: 90 });
    expect(await numbers(page, '[data-kind="opponent"]', ['data-x', 'data-y'])).toEqual([760, 90]);
    await placeWith({ x: 500, y: 300 }, { x: 560, y: 470 });
    expect(await numbers(page, '[data-kind="puck"]', ['data-x', 'data-y'])).toEqual([560, 470]);
  });

  test('the puck drags', async ({ page }, info) => {
    await open(page);
    await drag(page, info, { x: 500, y: 300 }, { x: 620, y: 180 });
    const [x, y] = await numbers(page, '[data-kind="puck"]', ['data-x', 'data-y']);
    expect(Math.abs(x - 620) + Math.abs(y - 180)).toBeLessThanOrEqual(4);
  });
});

const benchNames = (page: Page) => page.locator('.wb-court [data-kind="bench"]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-member')));
const memberAt = (page: Page, position: string) => team(page, position).getAttribute('data-member');
const benchCentre = async (page: Page, name: string) => {
  const [x, y] = await page.locator(`.wb-court [data-kind="bench"][data-member="${name}"]`).evaluate(group => {
    const match = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(group.getAttribute('transform') ?? '')!;
    return [Number(match[1]), Number(match[2])];
  });
  return { x, y };
};
async function select(page: Page, info: TestInfo, position: string) {
  await tap(page, info, await anchor(page, position));
  await expect(team(page, position)).toHaveAttribute('data-selected', 'true');
}
async function openSquad(page: Page) {
  await (await action(page, 'Squad')).click();
  const dialog = page.getByRole('dialog', { name: /^Squad/ });
  await expect(dialog).toBeVisible();
  return dialog;
}
const rowStatus = (dialog: ReturnType<Page['getByRole']>, name: string) =>
  dialog.locator('li').filter({ has: dialog.page().getByRole('textbox', { name: `Name of ${name}`, exact: true }) }).locator('.wb-status');

test.describe('coach whiteboard: part 3, squad, bench, swaps and opposition', () => {
  test('squad list: ten default members, add, rename, cap number and delete, kept after reload', async ({ page }) => {
    await open(page);
    let dialog = await openSquad(page);
    await expect(dialog.getByRole('textbox', { name: /^Name of / })).toHaveCount(10);
    for (let i = 1; i <= 10; i++) await expect(dialog.getByRole('textbox', { name: `Name of Player ${i}`, exact: true })).toHaveValue(`Player ${i}`);
    await expect(dialog.locator('.wb-status[data-status="water"]')).toHaveCount(6);
    await expect(dialog.locator('.wb-status[data-status="bench"]')).toHaveCount(4);
    await dialog.getByRole('button', { name: 'Add player' }).click();
    await expect(dialog.getByRole('textbox', { name: 'Name of Player 11', exact: true })).toHaveValue('Player 11');
    await expect(rowStatus(dialog, 'Player 11')).toHaveText('On the bench');
    const name = dialog.getByRole('textbox', { name: 'Name of Player 2', exact: true });
    await name.fill('Robin Lee');
    await name.press('Enter');
    await expect(dialog.getByRole('textbox', { name: 'Name of Robin Lee', exact: true })).toHaveValue('Robin Lee');
    const cap = dialog.getByRole('textbox', { name: 'Cap number for Player 3', exact: true });
    await cap.fill('12');
    await cap.press('Enter');
    await expect(dialog.getByRole('textbox', { name: 'Cap number for Player 3', exact: true })).toHaveValue('12');
    await dialog.getByRole('button', { name: 'Delete Player 10', exact: true }).click();
    await expect(dialog.getByRole('textbox', { name: /^Name of / })).toHaveCount(10);
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(team(page, 'MM')).toHaveAttribute('data-member', 'Robin Lee');
    await expect(team(page, 'ML')).toHaveAttribute('aria-label', 'ML, Player 3, at the bottom, facing right');
    expect(await benchNames(page)).toEqual(['Player 7', 'Player 8', 'Player 9', 'Player 11']);
    // Clearing a cap number works too.
    dialog = await openSquad(page);
    await dialog.getByRole('textbox', { name: 'Cap number for Player 3', exact: true }).fill('');
    await dialog.getByRole('textbox', { name: 'Cap number for Player 3', exact: true }).press('Enter');
    await dialog.getByRole('textbox', { name: 'Cap number for Player 4', exact: true }).fill('9');
    await dialog.getByRole('textbox', { name: 'Cap number for Player 4', exact: true }).press('Enter');
    await dialog.getByRole('button', { name: 'Close' }).click();
    await page.reload();
    await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(6);
    dialog = await openSquad(page);
    await expect(dialog.getByRole('textbox', { name: 'Name of Robin Lee', exact: true })).toBeVisible();
    await expect(dialog.getByRole('textbox', { name: 'Cap number for Player 3', exact: true })).toHaveValue('');
    await expect(dialog.getByRole('textbox', { name: 'Cap number for Player 4', exact: true })).toHaveValue('9');
    await expect(dialog.getByRole('textbox', { name: 'Name of Player 10', exact: true })).toHaveCount(0);
  });

  test('picking players: the player list assigns from the bench, from the water and to nobody', async ({ page }, info) => {
    await open(page);
    await select(page, info, 'F');
    const player = bar(page).getByRole('combobox', { name: 'Player' });
    await player.selectOption({ label: 'Player 7 (bench)' });
    await expect(team(page, 'F')).toHaveAttribute('data-member', 'Player 7');
    expect(await benchNames(page)).toEqual(['Player 8', 'Player 9', 'Player 10', 'Player 1']);
    await player.selectOption({ label: 'Player 2 (MM)' });
    expect([await memberAt(page, 'F'), await memberAt(page, 'MM')]).toEqual(['Player 2', 'Player 7']);
    await player.selectOption({ label: 'Unassigned' });
    await expect(team(page, 'F')).toHaveAttribute('data-member', '');
    await expect(team(page, 'F')).toHaveAttribute('aria-label', 'F, unassigned, at the bottom, facing right');
    expect(await benchNames(page)).toEqual(['Player 8', 'Player 9', 'Player 10', 'Player 1', 'Player 2']);
    expect(await anchor(page, 'F')).toEqual({ x: 457, y: 295 });
  });

  test('switching players: Swap between two water players and between water and bench, both ways', async ({ page }, info) => {
    await open(page);
    const before = { F: await anchor(page, 'F'), MR: await anchor(page, 'MR') };
    await select(page, info, 'F');
    await bar(page).getByRole('button', { name: 'Swap', exact: true }).click();
    await expect(bar(page)).toContainText('Tap the player to swap with');
    await tap(page, info, await anchor(page, 'MR'));
    expect([await memberAt(page, 'F'), await memberAt(page, 'MR')]).toEqual(['Player 4', 'Player 1']);
    expect({ F: await anchor(page, 'F'), MR: await anchor(page, 'MR') }).toEqual(before);
    await expect(team(page, 'F')).toHaveAttribute('data-depth', 'bottom');
    // (e) water then bench
    await select(page, info, 'F');
    await bar(page).getByRole('button', { name: 'Swap', exact: true }).click();
    await tap(page, info, await benchCentre(page, 'Player 8'));
    await expect(team(page, 'F')).toHaveAttribute('data-member', 'Player 8');
    expect(await benchNames(page)).toEqual(['Player 7', 'Player 4', 'Player 9', 'Player 10']);
    // (f) bench then water
    await tap(page, info, await benchCentre(page, 'Player 9'));
    await expect(bar(page)).toContainText('Player 9 · on the bench');
    await bar(page).getByRole('button', { name: 'Swap', exact: true }).click();
    await tap(page, info, await anchor(page, 'MM'));
    await expect(team(page, 'MM')).toHaveAttribute('data-member', 'Player 9');
    expect(await benchNames(page)).toEqual(['Player 7', 'Player 4', 'Player 2', 'Player 10']);
  });

  test('substitute by dragging a bench player onto a player in the water', async ({ page }, info) => {
    await open(page);
    await drag(page, info, await benchCentre(page, 'Player 9'), await anchor(page, 'MM'));
    await expect(team(page, 'MM')).toHaveAttribute('data-member', 'Player 9');
    expect(await benchNames(page)).toEqual(['Player 7', 'Player 8', 'Player 2', 'Player 10']);
    expect(await anchor(page, 'MM')).toEqual({ x: 332, y: 305 });
  });

  test('send to bench, remove from the board, return to bench, bench into the pool, remove from bench, delete a playing member', async ({ page }, info) => {
    await open(page);
    await select(page, info, 'F');
    await bar(page).getByRole('button', { name: 'Send to bench' }).click();
    await expect(team(page, 'F')).toHaveCount(0);
    expect(await benchNames(page)).toEqual(['Player 7', 'Player 8', 'Player 9', 'Player 10', 'Player 1']);
    await select(page, info, 'MR');
    await bar(page).getByRole('button', { name: 'Remove', exact: true }).click();
    await expect(team(page, 'MR')).toHaveCount(0);
    expect(await benchNames(page)).not.toContain('Player 4');
    let dialog = await openSquad(page);
    await expect(rowStatus(dialog, 'Player 4')).toHaveText('Off the board');
    await expect(rowStatus(dialog, 'Player 1')).toHaveText('On the bench');
    await dialog.locator('li', { has: page.getByRole('textbox', { name: 'Name of Player 4', exact: true }) }).getByRole('button', { name: 'Return to bench' }).click();
    await expect(rowStatus(dialog, 'Player 4')).toHaveText('On the bench');
    await dialog.getByRole('button', { name: 'Close' }).click();
    // (j) bench member into the pool with tap-to-place
    await tap(page, info, await benchCentre(page, 'Player 10'));
    await bar(page).getByRole('button', { name: 'Put in pool' }).click();
    await expect(bar(page)).toContainText('Tap the pool where');
    await tap(page, info, { x: 650, y: 200 });
    const entered = page.locator('.wb-court [data-kind="team"][data-member="Player 10"]');
    await expect(entered).toHaveAttribute('data-x', '650');
    await expect(entered).toHaveAttribute('data-y', '200');
    await expect(entered).toHaveAttribute('data-position', '');
    await expect(entered).toHaveAttribute('data-depth', 'bottom');
    // (k) remove a bench member from the board
    await tap(page, info, await benchCentre(page, 'Player 7'));
    await bar(page).getByRole('button', { name: 'Remove from board' }).click();
    expect(await benchNames(page)).not.toContain('Player 7');
    // (l) deleting a member who is in the water leaves the piece unassigned
    dialog = await openSquad(page);
    await expect(rowStatus(dialog, 'Player 7')).toHaveText('Off the board');
    await dialog.getByRole('button', { name: 'Delete Player 2', exact: true }).click();
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(team(page, 'MM')).toHaveAttribute('data-member', '');
    // Select on court from the squad list
    dialog = await openSquad(page);
    await dialog.locator('li', { has: page.getByRole('textbox', { name: 'Name of Player 3', exact: true }) }).getByRole('button', { name: 'Select on court' }).click();
    await expect(team(page, 'ML')).toHaveAttribute('data-selected', 'true');
  });

  test('Reset restores 1-3-2 Strike with the edited roster; Blank court empties the pool', async ({ page }, info) => {
    await open(page);
    await drag(page, info, await anchor(page, 'F'), { x: 700, y: 120 });
    await drag(page, info, { x: 500, y: 300 }, { x: 800, y: 450 });
    await select(page, info, 'BL');
    await bar(page).getByRole('radio', { name: 'Surface (S)' }).click();
    await bar(page).getByRole('button', { name: 'Rotate right' }).click();
    await page.getByRole('button', { name: /^Add opposition/ }).click();
    let dialog = await openSquad(page);
    const name = dialog.getByRole('textbox', { name: 'Name of Player 1', exact: true });
    await name.fill('Sam K'); await name.press('Enter');
    await dialog.getByRole('button', { name: 'Delete Player 10', exact: true }).click();
    await dialog.getByRole('button', { name: 'Add player' }).click();
    await dialog.getByRole('button', { name: 'Close' }).click();
    await (await action(page, 'Boards')).click();
    await page.getByRole('dialog', { name: 'Boards' }).getByRole('button', { name: 'Reset to 1-3-2 Strike' }).click();
    for (const [code, [x, y, depth]] of Object.entries(ORACLE)) {
      expect(await anchor(page, code)).toEqual({ x, y });
      await expect(team(page, code)).toHaveAttribute('data-depth', depth);
      await expect(team(page, code)).toHaveAttribute('data-facing', '0');
    }
    expect(await Promise.all(['F', 'MM', 'ML', 'MR', 'BL', 'BR'].map(code => memberAt(page, code)))).toEqual(['Sam K', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6']);
    expect(await benchNames(page)).toEqual(['Player 7', 'Player 8', 'Player 9', 'Player 10']);
    await expect(page.locator('.wb-court [data-kind="opponent"]')).toHaveCount(0);
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(3);
    expect(await numbers(page, '[data-kind="puck"]', ['data-x', 'data-y'])).toEqual([500, 300]);
    dialog = await openSquad(page);
    await expect(dialog.locator('.wb-status[data-status="off"]')).toHaveCount(0);
    await dialog.getByRole('button', { name: 'Close' }).click();
    // Blank court from a populated board.
    await page.getByRole('button', { name: /^Add opposition/ }).click();
    await page.getByRole('button', { name: /^Add opposition/ }).click();
    await drag(page, info, { x: 500, y: 300 }, { x: 640, y: 420 });
    await select(page, info, 'MR');
    await bar(page).getByRole('button', { name: 'Remove', exact: true }).click();
    await (await action(page, 'Boards')).click();
    await page.getByRole('dialog', { name: 'Boards' }).getByRole('button', { name: 'Blank court' }).click();
    await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(0);
    await expect(page.locator('.wb-court [data-kind="opponent"]')).toHaveCount(0);
    await expect(page.locator('.wb-court [data-kind="arrow"], .wb-court [data-kind="stroke"]')).toHaveCount(0);
    expect(await numbers(page, '[data-kind="puck"]', ['data-x', 'data-y'])).toEqual([500, 300]);
    expect(await benchNames(page)).toEqual(['Sam K', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6', 'Player 7', 'Player 8', 'Player 9', 'Player 10']);
  });

  test('opposition: up to six green players, draggable and removable', async ({ page }, info) => {
    await open(page);
    const add = page.getByRole('button', { name: /^Add opposition/ });
    for (let i = 1; i <= 6; i++) {
      await add.click();
      await expect(page.locator('.wb-court [data-kind="opponent"]')).toHaveCount(i);
    }
    await expect(add).toBeDisabled();
    await expect(add).toHaveAccessibleName('Add opposition 6/6');
    const numbersShown = await page.locator('.wb-court [data-kind="opponent"]').evaluateAll(nodes => nodes.map(node => node.getAttribute('data-number')));
    expect(numbersShown).toEqual(['1', '2', '3', '4', '5', '6']);
    for (const head of await page.locator('.wb-court [data-kind="opponent"] [data-part="head"]').all()) await expect(head).toHaveAttribute('fill', COLORS.opposition);
    const o1 = page.locator('.wb-court [data-kind="opponent"][data-number="1"]');
    const [x, y] = await numbers(page, '.wb-court [data-kind="opponent"][data-number="1"]', ['data-x', 'data-y']);
    await drag(page, info, { x, y }, { x: 880, y: 540 });
    await expect(o1).toHaveAttribute('data-x', '880');
    await expect(o1).toHaveAttribute('data-y', '540');
    await bar(page).getByRole('button', { name: 'Remove', exact: true }).click();
    await expect(page.locator('.wb-court [data-kind="opponent"]')).toHaveCount(5);
    await expect(add).toBeEnabled();
  });
});

/** The rendered board model: every piece, bench member, drawing and the puck. */
const model = (page: Page) => page.locator('.wb-court').evaluate(svg => {
  const all = (selector: string, attributes: string[]) => [...svg.querySelectorAll(selector)].map(node => attributes.map(name => node.getAttribute(name)).join('|'));
  return {
    team: all('[data-kind="team"]', ['data-id', 'data-position', 'data-member', 'data-depth', 'data-facing', 'data-x', 'data-y']),
    opposition: all('[data-kind="opponent"]', ['data-id', 'data-number', 'data-depth', 'data-facing', 'data-x', 'data-y']),
    bench: all('[data-kind="bench"]', ['data-member']),
    arrows: all('[data-kind="arrow"]', ['data-style', 'data-x1', 'data-y1', 'data-x2', 'data-y2']),
    strokes: all('[data-kind="stroke"]', ['points']),
    puck: all('[data-kind="puck"]', ['data-x', 'data-y']),
  };
});
const arrowStroke = (page: Page, selector: string) => page.locator(selector).evaluate(line => [Number(line.getAttribute('stroke-width')), line.getAttribute('stroke-dasharray'), !!line.getAttribute('marker-end')]);

test.describe('coach whiteboard: part 4, arrows, pen, eraser and history', () => {
  test('draw arrows in each style by dragging and by two taps; select and delete one', async ({ page }, info) => {
    await open(page);
    await page.getByRole('button', { name: 'Arrow', exact: true }).click();
    const styles: [string, string][] = [['Playing direction', 'play'], ['Swim and flick', 'swim-flick'], ['Flick', 'flick']];
    for (const [index, [label, style]] of styles.entries()) {
      await bar(page).getByRole('button', { name: label, exact: true }).click();
      await drag(page, info, { x: 620, y: 100 + index * 120 }, { x: 820, y: 140 + index * 120 });
      const drawn = page.locator(`.wb-court [data-kind="arrow"][data-style="${style}"]`).last();
      await expect(drawn).toHaveAttribute('data-x1', '620');
      expect(Number(await drawn.getAttribute('data-x2'))).toBeCloseTo(820, -1);
      expect(await arrowStroke(page, `.wb-court [data-kind="arrow"][data-style="${style}"] >> nth=-1 >> [data-part="arrow"]`))
        .toEqual(await arrowStroke(page, `.wb-court [data-legend-tag="${style}"] [data-part="legend-arrow"]`));
    }
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(6);
    // Two taps: start, then end.
    await bar(page).getByRole('button', { name: 'Flick', exact: true }).click();
    await tap(page, info, { x: 150, y: 520 });
    await expect(bar(page)).toContainText('Tap where the arrow ends.');
    await tap(page, info, { x: 330, y: 470 });
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(7);
    const tapped = page.locator('.wb-court [data-kind="arrow"]').last();
    expect([await tapped.getAttribute('data-x1'), await tapped.getAttribute('data-y1'), await tapped.getAttribute('data-x2'), await tapped.getAttribute('data-y2')]).toEqual(['150', '520', '330', '470']);
    // Select an arrow in the Move tool and delete it.
    await page.getByRole('button', { name: 'Move', exact: true }).click();
    await tap(page, info, { x: 720, y: 120 });
    await expect(page.locator('.wb-court [data-kind="arrow"][data-selected="true"]')).toHaveAttribute('data-style', 'play');
    await bar(page).getByRole('button', { name: 'Delete arrow' }).click();
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(6);
    await expect(page.locator('.wb-court [data-kind="arrow"][data-x1="620"][data-style="play"]')).toHaveCount(0);
  });

  test('pen, eraser by tap and by drag, and Clear drawings with undo', async ({ page }, info) => {
    await open(page);
    await page.getByRole('button', { name: 'Pen', exact: true }).click();
    await drag(page, info, { x: 600, y: 100 }, { x: 900, y: 140 });
    await drag(page, info, { x: 600, y: 480 }, { x: 900, y: 520 });
    await expect(page.locator('.wb-court [data-kind="stroke"]')).toHaveCount(2);
    await page.getByRole('button', { name: 'Arrow', exact: true }).click();
    await drag(page, info, { x: 640, y: 300 }, { x: 860, y: 300 });
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(4);
    await page.getByRole('button', { name: 'Eraser', exact: true }).click();
    await tap(page, info, { x: 750, y: 120 });
    await expect(page.locator('.wb-court [data-kind="stroke"]')).toHaveCount(1);
    await tap(page, info, { x: 750, y: 300 });
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(3);
    await drag(page, info, { x: 760, y: 440 }, { x: 760, y: 580 });
    await expect(page.locator('.wb-court [data-kind="stroke"]')).toHaveCount(0);
    await (await action(page, 'Clear drawings')).click();
    await expect(page.locator('.wb-court [data-kind="arrow"], .wb-court [data-kind="stroke"]')).toHaveCount(0);
    await expect((await action(page, 'Clear drawings'))).toBeDisabled();
    await page.getByRole('button', { name: 'Undo' }).click();
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(3);
  });

  test('undo and redo reverse and repeat every kind of board action', async ({ page }, info) => {
    await open(page);
    const undoButton = page.getByRole('button', { name: 'Undo' }), redoButton = page.getByRole('button', { name: 'Redo' });
    await expect(undoButton).toBeDisabled();
    const check = async (action: () => Promise<void>) => {
      const before = await model(page);
      await action();
      const after = await model(page);
      expect(after).not.toEqual(before);
      await undoButton.click();
      expect(await model(page)).toEqual(before);
      await redoButton.click();
      expect(await model(page)).toEqual(after);
    };
    await check(async () => drag(page, info, await anchor(page, 'F'), { x: 640, y: 200 }));
    await check(async () => { await select(page, info, 'ML'); await bar(page).getByRole('radio', { name: 'Surface (S)' }).click(); });
    await check(async () => { await select(page, info, 'MM'); await bar(page).getByRole('button', { name: 'Swap', exact: true }).click(); await tap(page, info, await anchor(page, 'BR')); });
    await check(async () => { await select(page, info, 'MR'); await bar(page).getByRole('button', { name: 'Send to bench' }).click(); });
    await check(() => page.getByRole('button', { name: /^Add opposition/ }).click());
    await check(async () => { await page.getByRole('button', { name: 'Arrow', exact: true }).click(); await drag(page, info, { x: 650, y: 480 }, { x: 850, y: 520 }); await page.getByRole('button', { name: 'Move', exact: true }).click(); });
    await check(async () => { await page.getByRole('button', { name: 'Pen', exact: true }).click(); await drag(page, info, { x: 650, y: 80 }, { x: 900, y: 120 }); await page.getByRole('button', { name: 'Move', exact: true }).click(); });
    await check(async () => (await action(page, 'Clear drawings')).click());
    await check(async () => {
      const dialog = await openSquad(page);
      const name = dialog.getByRole('textbox', { name: 'Name of Player 7', exact: true });
      await name.fill('Kai'); await name.press('Enter');
      await dialog.getByRole('button', { name: 'Close' }).click();
    });
    await check(async () => { await (await action(page, 'Boards')).click(); await page.getByRole('dialog', { name: 'Boards' }).getByRole('button', { name: 'Reset to 1-3-2 Strike' }).click(); });
    // A new action after undo clears redo.
    await undoButton.click();
    await expect(redoButton).toBeEnabled();
    await page.getByRole('button', { name: /^Add opposition/ }).click();
    await expect(redoButton).toBeDisabled();
  });
});

/** Rendered model plus every member's squad status. */
async function fullModel(page: Page) {
  const board = await model(page);
  const dialog = await openSquad(page);
  const squad = await dialog.locator('li').evaluateAll(rows => rows.map(row => [
    (row.querySelector('input.wb-cap') as HTMLInputElement).value, (row.querySelector('input.wb-name') as HTMLInputElement).value,
    row.querySelector('.wb-status')!.textContent,
  ].join('|')));
  await dialog.getByRole('button', { name: 'Close' }).click();
  return { ...board, squad };
}
async function editEverything(page: Page, info: TestInfo) {
  await drag(page, info, await anchor(page, 'F'), { x: 690, y: 140 });
  await select(page, info, 'ML');
  await bar(page).getByRole('radio', { name: 'Surface (S)' }).click();
  await bar(page).getByRole('button', { name: 'Rotate right' }).click();
  await select(page, info, 'MR');
  await bar(page).getByRole('button', { name: 'Remove', exact: true }).click();
  await drag(page, info, { x: 500, y: 300 }, { x: 560, y: 420 });
  await page.getByRole('button', { name: /^Add opposition/ }).click();
  await bar(page).getByRole('radio', { name: 'Midwater (M)' }).click();
  await page.getByRole('button', { name: 'Arrow', exact: true }).click();
  await bar(page).getByRole('button', { name: 'Swim and flick', exact: true }).click();
  await drag(page, info, { x: 640, y: 500 }, { x: 860, y: 540 });
  await page.getByRole('button', { name: 'Pen', exact: true }).click();
  await drag(page, info, { x: 120, y: 80 }, { x: 320, y: 120 });
  await page.getByRole('button', { name: 'Move', exact: true }).click();
  const dialog = await openSquad(page);
  const name = dialog.getByRole('textbox', { name: 'Name of Player 8', exact: true });
  await name.fill('Jo Park'); await name.press('Enter');
  const cap = dialog.getByRole('textbox', { name: 'Cap number for Player 2', exact: true });
  await cap.fill('5'); await cap.press('Enter');
  await dialog.getByRole('button', { name: 'Close' }).click();
}
const seed = (page: Page, key: string, value: string) =>
  page.addInitScript(([k, v]) => { try { if (!sessionStorage.getItem('seeded')) { localStorage.setItem(k, v); sessionStorage.setItem('seeded', '1'); } } catch { /* ignore */ } }, [key, value]);

test.describe('coach whiteboard: part 5, saving, reload and export', () => {
  test('reload keeps the whole board: positions, depths, facing, roster, opposition, drawings and puck', async ({ page }, info) => {
    await open(page);
    await editEverything(page, info);
    const before = await fullModel(page);
    await page.reload();
    await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(5);
    expect(await fullModel(page)).toEqual(before);
  });

  test('named boards: save, change, load and delete', async ({ page }, info) => {
    await open(page);
    await editEverything(page, info);
    const saved = await fullModel(page);
    await (await action(page, 'Boards')).click();
    const boards = page.getByRole('dialog', { name: 'Boards' });
    await boards.getByRole('textbox', { name: 'Board name' }).fill('Kick-off press');
    await boards.getByRole('button', { name: 'Save on this device' }).click();
    await expect(boards).toContainText('Saved “Kick-off press” on this device.');
    await expect(boards.locator('[data-saved-name="Kick-off press"]')).toHaveCount(1);
    await boards.getByRole('button', { name: 'Blank court' }).click();
    await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(0);
    await (await action(page, 'Boards')).click();
    await boards.locator('[data-saved-name="Kick-off press"]').getByRole('button', { name: 'Load' }).click();
    await expect(page.locator('.wb-court [data-part="title"]')).toHaveText('Kick-off press');
    expect({ ...(await fullModel(page)) }).toEqual(saved);
    await page.reload();
    await (await action(page, 'Boards')).click();
    await expect(boards.locator('[data-saved-name="Kick-off press"]')).toHaveCount(1);
    await boards.getByRole('button', { name: 'Delete Kick-off press' }).click();
    await expect(boards.locator('[data-saved-name]')).toHaveCount(0);
    await expect(boards).toContainText('No boards are saved on this device yet.');
  });

  test('corrupt saved data is rejected with a notice and the page still works', async ({ page }, info) => {
    await seed(page, 'uwh-whiteboard:current', '{"version":1,"title":"x","squad":[{"id":"m1"}');
    await open(page);
    await expect(page.locator('.wb-notice')).toContainText('could not be read, so the whiteboard started from 1-3-2 Strike');
    expect(await anchor(page, 'F')).toEqual({ x: 457, y: 295 });
    await drag(page, info, await anchor(page, 'F'), { x: 600, y: 200 });
    expect(await anchor(page, 'F')).toEqual({ x: 600, y: 200 });
  });

  test('a corrupt named board is skipped and the valid ones load', async ({ page }) => {
    await open(page);
    const good = await page.evaluate(() => localStorage.getItem('uwh-whiteboard:current'));
    await page.evaluate(board => localStorage.setItem('uwh-whiteboard:saved', JSON.stringify([
      { id: 'b1', name: 'Good one', savedAt: '2026-11-28T10:00:00.000Z', board: JSON.parse(board!) },
      { id: 'b2', name: 'Broken', savedAt: '2026-11-28T10:00:00.000Z', board: { version: 1, title: 'Broken' } },
    ])), good);
    await page.reload();
    await expect(page.locator('.wb-notice')).toContainText('1 saved board could not be read and was skipped.');
    await (await action(page, 'Boards')).click();
    const boards = page.getByRole('dialog', { name: 'Boards' });
    await expect(boards.locator('[data-saved-name]')).toHaveCount(1);
    await expect(boards.locator('[data-saved-name="Good one"]')).toHaveCount(1);
  });

  for (const [label, script] of [
    ['the localStorage getter', () => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); }],
    ['getItem', () => { Storage.prototype.getItem = () => { throw new Error('blocked'); }; }],
    ['setItem', () => { Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }; }],
  ] as const) {
    test(`storage failure (${label} throws): the page loads, editing works and saving says so`, async ({ page }, info) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(String(error)));
      await page.addInitScript(script);
      await open(page);
      await drag(page, info, await anchor(page, 'F'), { x: 620, y: 220 });
      expect(await anchor(page, 'F')).toEqual({ x: 620, y: 220 });
      await (await action(page, 'Boards')).click();
      const boards = page.getByRole('dialog', { name: 'Boards' });
      await boards.getByRole('button', { name: 'Save on this device' }).click();
      await expect(boards).toContainText('Could not save on this device.');
      expect(errors).toEqual([]);
    });
  }

  test('storage failure (removeItem throws): deleting the last saved board says it could not save, and nothing breaks', async ({ page }, info) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(String(error)));
    await page.addInitScript(() => { Storage.prototype.removeItem = () => { throw new Error('blocked'); }; });
    await open(page);
    await (await action(page, 'Boards')).click();
    const boards = page.getByRole('dialog', { name: 'Boards' });
    await boards.getByRole('button', { name: 'Save on this device' }).click();
    await expect(boards).toContainText('Saved “1-3-2: Strike” on this device.');
    await boards.getByRole('button', { name: 'Delete 1-3-2: Strike' }).click();
    await expect(boards).toContainText('Could not save on this device.');
    await boards.getByRole('button', { name: 'Close' }).click();
    await drag(page, info, await anchor(page, 'F'), { x: 620, y: 220 });
    expect(await anchor(page, 'F')).toEqual({ x: 620, y: 220 });
    expect(errors).toEqual([]);
  });

  test('Export image downloads a PNG of the board with the legend', async ({ page }, info) => {
    await open(page);
    await drag(page, info, await anchor(page, 'F'), { x: 700, y: 120 });
    await page.evaluate(() => {
      const descriptor = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src')!;
      Object.defineProperty(HTMLImageElement.prototype, 'src', { ...descriptor, set(value: string) {
        if (value.startsWith('data:image/svg+xml')) (window as unknown as { exportSvg: string }).exportSvg = value;
        descriptor.set!.call(this, value);
      } });
    });
    const download = page.waitForEvent('download');
    await (await action(page, 'Export image')).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe('1-3-2-strike.png');
    const bytes = readFileSync((await file.path())!);
    expect([...bytes.subarray(0, 8)]).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    // Decode in the page and probe pixels. Export: landscape view box x -30, y -80, two pixels per unit.
    const probe = await page.evaluate(async base64 => {
      const blob = await (await fetch('data:image/png;base64,' + base64)).blob();
      const bitmap = await createImageBitmap(blob);
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const context = canvas.getContext('2d')!;
      context.drawImage(bitmap, 0, 0);
      const data = context.getImageData(0, 0, bitmap.width, bitmap.height).data;
      const at = (u: number, v: number) => { const x = Math.round((u + 30) * 2), y = Math.round((v + 80) * 2), i = (y * bitmap.width + x) * 4; return [data[i], data[i + 1], data[i + 2]]; };
      const any = (u1: number, v1: number, u2: number, v2: number, test: (p: number[]) => boolean) => {
        for (let u = u1; u <= u2; u += 0.5) for (let v = v1; v <= v2; v += 0.5) if (test(at(u, v))) return true;
        return false;
      };
      const near = (p: number[], hex: string, tol = 40) => [1, 3, 5].every((k, i) => Math.abs(p[i] - parseInt(hex.slice(k, k + 2), 16)) <= tol);
      const dark = (p: number[]) => p.every(c => c < 80);
      const nonWhite = (p: number[]) => p.some(c => c < 225);
      let border = true;
      for (let x = 0; x < bitmap.width; x++) for (const y of [0, 7, bitmap.height - 8, bitmap.height - 1]) { const i = (y * bitmap.width + x) * 4; if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) border = false; }
      for (let y = 0; y < bitmap.height; y++) for (const x of [0, 7, bitmap.width - 8, bitmap.width - 1]) { const i = (y * bitmap.width + x) * 4; if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) border = false; }
      const legendRow = (i: number) => 40 + i * 60;
      return {
        width: bitmap.width, border,
        puck: near(at(500, 300), '#D7263D', 50),
        outline: [at(500, 0), at(500, 600), at(0, 150), at(1000, 150)].every(p => near(p, '#7A858C')),
        goals: [at(7, 300), at(993, 300)].every(p => near(p, '#7A858C')),
        movedF: any(718, 116, 726, 124, dark), oldF: any(476, 292, 482, 298, dark),
        arrows: [[530, 300, 560, 300], [520, 260, 560, 284], [520, 316, 548, 346]].map(([u1, v1, u2, v2]) => any(Math.min(u1, u2), Math.min(v1, v2), Math.max(u1, u2), Math.max(v1, v2), dark)),
        legendGlyphs: ['#2E9E44', '#7B4FE0', '#8F85BD', '#111719'].map((hex, i) => any(1115, legendRow(i) - 6, 1140, legendRow(i) + 6, p => near(p, hex, 30))),
        legendArrows: [4, 5, 6].map(i => any(1062, legendRow(i) - 3, 1140, legendRow(i) + 3, dark)),
        labels: [0, 1, 2, 3, 4, 5, 6].map(i => any(1168, legendRow(i) - 12, 1320, legendRow(i) + 8, nonWhite)),
        key: [0, 1, 2, 3, 4, 5].map(k => any(1052, 450 + 30 + k * 34 - 16, 1240, 450 + 30 + k * 34 + 2, nonWhite)),
      };
    }, bytes.toString('base64'));
    expect(probe.width).toBeGreaterThanOrEqual(1200);
    expect(probe).toMatchObject({ border: true, puck: true, outline: true, goals: true, movedF: true, oldF: false });
    expect(probe.arrows).toEqual([true, true, true]);
    expect(probe.legendGlyphs).toEqual([true, true, true, true]);
    expect(probe.legendArrows).toEqual([true, true, true]);
    expect(probe.labels).toEqual(Array(7).fill(true));
    expect(probe.key).toEqual(Array(6).fill(true));
    // The exported markup has the page's captions, with no backing boxes and no selection marks (D-8).
    const captions = (root: Document | Element) => [...root.querySelectorAll('[data-part="caption"] text, [data-kind="bench"] [data-part="name"]')].map(text => text.textContent).join('|')
      + '#' + [...root.querySelectorAll('[data-part="caption-mask"], [data-part="caption-mask-outer"]')].map(rect => [rect.getAttribute('data-part'), ...['x', 'y', 'width', 'height', 'fill'].map(name => rect.getAttribute(name))].join(',')).join('|');
    const exported = await page.evaluate(() => {
      const svg = decodeURIComponent((window as unknown as { exportSvg: string }).exportSvg.split(',')[1]);
      const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
      return { backings: doc.querySelectorAll('[data-part="caption-backing"]').length, selected: doc.querySelectorAll('.wb-selected').length,
        captions: [...doc.querySelectorAll('[data-part="caption"] text, [data-kind="bench"] [data-part="name"]')].map(text => text.textContent).join('|')
          + '#' + [...doc.querySelectorAll('[data-part="caption-mask"], [data-part="caption-mask-outer"]')].map(rect => [rect.getAttribute('data-part'), ...['x', 'y', 'width', 'height', 'fill'].map(name => rect.getAttribute(name))].join(',')).join('|') };
    });
    const onScreen = await page.locator('.wb-court').evaluate((svg, fn) => new Function('root', `return (${fn})(root)`)(svg), captions.toString());
    expect(exported.captions.length).toBeGreaterThan(0);
    expect(exported).toEqual({ backings: 0, selected: 0, captions: onScreen });
  });
});

test.describe('coach whiteboard: owner feedback 2026-11-30, selection and caption text', () => {
  test('a selected piece shows one solid highlight around its swimmer, and caption text has nothing behind it', async ({ page }, info) => {
    await open(page);
    const court = page.locator('.wb-court');
    // No visible box, stroke, filter or shadow (D-8); each line has one pool-coloured mask right before its text (D-10).
    expect(await court.locator('[data-part="caption-backing"]').count()).toBe(0);
    const decorated = await court.evaluate(svg => {
      const problems: string[] = [];
      const texts = [...svg.querySelectorAll<SVGTextElement>('[data-part="caption"] text, [data-kind="bench"] [data-part="name"]')];
      const plain = (m: Element, fill: string) => m.tagName === 'rect' && m.getAttribute('fill') === fill && !m.hasAttribute('stroke') && !m.hasAttribute('rx') && (m.getAttribute('fill-opacity') ?? '1') === '1';
      for (const text of texts) {
        const style = getComputedStyle(text);
        if (style.stroke !== 'none' || style.filter !== 'none' || style.textShadow !== 'none') problems.push(`${text.textContent} is decorated`);
        const bench = !!text.closest('[data-kind="bench"]');
        if (bench) {
          // A bench name has exactly one white mask, painted immediately before it.
          const mask = text.previousElementSibling;
          if (!mask || mask.getAttribute('data-part') !== 'caption-mask' || !plain(mask, '#FFFFFF') || text.parentElement!.querySelectorAll('[data-part^="caption-mask"]').length !== 1) problems.push(`${text.textContent} bench mask`);
          else { const t = text.getBBox(), m = (mask as SVGGraphicsElement).getBBox();
            if (!(m.x <= t.x - 1 && m.y <= t.y - 1 && m.x + m.width >= t.x + t.width + 1 && m.y + m.height >= t.y + t.height + 1)) problems.push(`${text.textContent} mask does not contain its text with 1 unit to spare`);
            const size = Number(text.getAttribute('font-size'));
            if (m.width > text.getComputedTextLength() + 4 + 0.6 || m.height > size * 1.2 + 3 + 0.2) problems.push(`${text.textContent} bench mask larger than allowed`); }
          continue;
        }
        // The text is the last child of its line group; before it come exactly the masks the plan describes, and nothing else.
        const line = text.parentElement!;
        if (line.lastElementChild !== text) problems.push(`${text.textContent} is not last in its line`);
        const before = [...line.children].filter(child => child !== text);
        const outer = before.filter(m => m.getAttribute('data-part') === 'caption-mask-outer'), inner = before.filter(m => m.getAttribute('data-part') === 'caption-mask');
        if (before.length !== outer.length + inner.length || outer.length > 1 || inner.length > 1) { problems.push(`${text.textContent} line holds other elements`); continue; }
        if (outer.length && inner.length && before.indexOf(outer[0]) > before.indexOf(inner[0])) problems.push(`${text.textContent} outer mask after inner`);
        if ((inner.length && !plain(inner[0], '#F4FAFD')) || (outer.length && !plain(outer[0], '#FFFFFF'))) problems.push(`${text.textContent} mask style`);
        // Court units for every box.
        const toCourt = svg.getScreenCTM()!.inverse();
        const court = (e: SVGGraphicsElement) => { const b = e.getBBox(), m = toCourt.multiply(e.getScreenCTM()!); const p = svg.createSVGPoint();
          p.x = b.x; p.y = b.y; const a = p.matrixTransform(m); p.x = b.x + b.width; p.y = b.y + b.height; const c = p.matrixTransform(m);
          return { x1: a.x, y1: a.y, x2: c.x, y2: c.y }; };
        const t = court(text), I = { x1: 4, y1: 4, x2: 996, y2: 596 }, O = { x1: -4, y1: -4, x2: 1004, y2: 604 };
        const want = { x1: t.x1 - 1, y1: t.y1 - 1, x2: t.x2 + 1, y2: t.y2 + 1 };
        const within = (a: typeof t, b: typeof t, e = 0.15) => a.x1 >= b.x1 - e && a.y1 >= b.y1 - e && a.x2 <= b.x2 + e && a.y2 <= b.y2 + e;
        const meet = (a: typeof t, b: typeof t) => ({ x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1), x2: Math.min(a.x2, b.x2), y2: Math.min(a.y2, b.y2) });
        const empty = (a: typeof t) => a.x2 <= a.x1 || a.y2 <= a.y1;
        const same = (a: typeof t, b: typeof t) => within(a, b) && within(b, a);
        if (!outer.length && !inner.length) { if (!empty(meet(want, O))) problems.push(`${text.textContent} has no mask though it reaches the pool or outline`); continue; }
        if (inner.length && !within(court(inner[0] as SVGGraphicsElement), I)) problems.push(`${text.textContent} blue mask leaves the pool interior`);
        if (outer.length) {
          const o = court(outer[0] as SVGGraphicsElement);
          if (!within(o, O)) problems.push(`${text.textContent} white mask leaves the outline band`);
          if (within(want, I)) problems.push(`${text.textContent} has a white mask though it lies inside the pool interior`);
          // D-8: no white shows inside the pool — the blue part is exactly the white part's share of the interior.
          const share = meet(o, I);
          if (empty(share) ? inner.length > 0 : !inner.length || !same(court(inner[0] as SVGGraphicsElement), share)) problems.push(`${text.textContent} blue mask is not the white mask's share of the interior`);
        }
        const cover = court((outer[0] ?? inner[0]) as SVGGraphicsElement);
        if (!within(meet(want, O), cover, 0.05)) problems.push(`${text.textContent} mask does not cover its text with 1 unit to spare`);
        const size = Number(text.getAttribute('font-size'));
        for (const m of [...outer, ...inner]) { const r = court(m as SVGGraphicsElement);
          if (r.x2 - r.x1 > text.getComputedTextLength() + 4 + 0.6 || r.y2 - r.y1 > size * 1.2 + 3 + 0.2) problems.push(`${text.textContent} mask larger than allowed`); }
      }
      return problems;
    });
    expect(decorated).toEqual([]);
    // Select ML by touch or mouse: one solid, filled highlight that turns with the swimmer and does not reach the caption.
    const ml = team(page, 'ML');
    await tap(page, info, await anchor(page, 'ML'));
    await expect(ml).toHaveAttribute('data-selected', 'true');
    const marks = await ml.evaluate(group => {
      const rings = ((g: Element) => g.ownerSVGElement!.querySelector(`[data-ring-for="${g.getAttribute('data-id') ?? g.getAttribute('data-member-id') ?? 'puck'}"]`)!)(group);
      const selected = [...rings.querySelectorAll<SVGGraphicsElement>('.wb-selected')];
      const visibleFocus = [...rings.querySelectorAll('.wb-focus')].filter(ring => getComputedStyle(ring).visibility === 'visible').length;
      const box = (element: Element) => element.getBoundingClientRect();
      const halo = box(selected[0]), caption = box(group.querySelector('[data-part="caption"]')!);
      const overlap = !(halo.right <= caption.left || caption.right <= halo.left || halo.bottom <= caption.top || caption.bottom <= halo.top);
      const glyph = box(group.querySelector('[data-part="glyph"]')!), badge = box(group.querySelector('[data-part="badge"]')!);
      const contains = (outer: DOMRect, inner: DOMRect) => outer.left <= inner.left && outer.top <= inner.top && outer.right >= inner.right && outer.bottom >= inner.bottom;
      return { count: selected.length, dash: selected[0].getAttribute('stroke-dasharray'), fill: selected[0].getAttribute('fill-opacity'),
        transform: selected[0].getAttribute('transform'), visibleFocus, overlap, hugs: contains(halo, glyph) && contains(halo, badge) };
    });
    expect(marks).toMatchObject({ count: 1, dash: null, fill: '0.18', transform: 'rotate(0)', visibleFocus: 0, hugs: true });
    expect(marks.overlap, 'the highlight overlaps ML\'s caption box').toBe(false);
    // Turning the piece turns the highlight with it, still around the glyph and clear of the caption.
    await bar(page).getByRole('button', { name: 'Rotate right' }).click();
    await expect((await ringOf(page, ml)).locator('.wb-selected')).toHaveAttribute('transform', 'rotate(45)');
    const turned = await ml.evaluate(group => {
      const box = (element: Element) => element.getBoundingClientRect();
      const halo = ((g: Element) => g.ownerSVGElement!.querySelector(`[data-ring-for="${g.getAttribute('data-id') ?? g.getAttribute('data-member-id') ?? 'puck'}"]`)!)(group).querySelector('.wb-selected')!;
      // The rotated capsule's own outline (not its bounding box) must contain the glyph: check the glyph's corners in the capsule's frame.
      const svg = group.ownerSVGElement!;
      const toLocal = (x: number, y: number) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return p.matrixTransform((halo as SVGGraphicsElement).getScreenCTM()!.inverse()); };
      // Glyph and badge boxes in their own frames, mapped into the capsule's frame.
      const inCapsule = (element: SVGGraphicsElement) => { const b = element.getBBox(), m = (halo as SVGGraphicsElement).getScreenCTM()!.inverse().multiply(element.getScreenCTM()!);
        return [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].every(([x, y]) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(m); return q.x >= -66.01 && q.x <= 42.01 && q.y >= -16.01 && q.y <= 16.01; }); };
      const caption = [...group.querySelectorAll('[data-part="caption"] text')].map(box);
      const overlap = caption.some(c => [[c.left, c.top], [c.right, c.top], [c.left, c.bottom], [c.right, c.bottom], [(c.left + c.right) / 2, (c.top + c.bottom) / 2]]
        .some(([x, y]) => { const p = toLocal(x, y); return p.x > -66 && p.x < 42 && p.y > -16 && p.y < 16; }));
      // The badge is a circle (radius 10, stroke 2.5): its centre in the capsule frame plus 11.25 must stay inside.
      const badge = group.querySelector<SVGGraphicsElement>('[data-part="badge"] circle')!;
      const centre = svg.createSVGPoint(); centre.x = 0; centre.y = 0;
      const c = centre.matrixTransform((halo as SVGGraphicsElement).getScreenCTM()!.inverse().multiply(badge.getScreenCTM()!));
      const badgeIn = c.x - 11.25 >= -66.01 && c.x + 11.25 <= 42.01 && Math.abs(c.y) + 11.25 <= 16.01;
      return { glyph: inCapsule(group.querySelector<SVGGraphicsElement>('[data-part="glyph"]')!) && badgeIn, overlap };
    });
    expect(turned).toEqual({ glyph: true, overlap: false });
  });

  test('the selection mark: 3:1 stroke contrast, and the same single solid style for opposition, puck and bench', async ({ page }, info) => {
    const lum = (hex: string) => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    await open(page);
    await select(page, info, 'F');
    const color = (await (await ringOf(page, team(page, 'F'))).locator('.wb-selected').getAttribute('stroke'))!;
    expect((lum('#F4FAFD') + 0.05) / (lum(color) + 0.05)).toBeGreaterThanOrEqual(3);
    const single = async (selector: string) => (await ringOf(page, page.locator(selector))).evaluate(group => [...group.querySelectorAll('.wb-selected')].map(mark =>
      ({ tag: mark.tagName, dash: mark.getAttribute('stroke-dasharray'), fill: mark.getAttribute('fill-opacity'), stroke: mark.getAttribute('stroke'), r: mark.getAttribute('r'), rx: mark.getAttribute('rx') })));
    await (await action(page, 'Add opposition 0/6')).click();
    const o1 = page.locator('.wb-court [data-kind="opponent"]').first();
    const o1At = await numbers(page, '.wb-court [data-kind="opponent"]', ['data-x', 'data-y']);
    await tap(page, info, { x: o1At[0], y: o1At[1] });
    await expect(o1).toHaveAttribute('data-selected', 'true');
    expect(await single('.wb-court [data-kind="opponent"]')).toEqual([{ tag: 'rect', dash: null, fill: '0.18', stroke: color, r: null, rx: '16' }]);
    const puckAt = await numbers(page, '.wb-court [data-kind="puck"]', ['data-x', 'data-y']);
    await tap(page, info, { x: puckAt[0], y: puckAt[1] });
    await expect(page.locator('.wb-court [data-kind="puck"]')).toHaveAttribute('data-selected', 'true');
    expect(await single('.wb-court [data-kind="puck"]')).toEqual([{ tag: 'circle', dash: null, fill: '0.18', stroke: color, r: '18', rx: null }]);
    const bench = page.locator('.wb-court [data-kind="bench"]').first();
    const benchAt = await bench.evaluate(group => { const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(group.getAttribute('transform')!)!; return { x: Number(m[1]), y: Number(m[2]) }; });
    await tap(page, info, benchAt);
    await expect(bench).toHaveAttribute('data-selected', 'true');
    expect(await (await ringOf(page, bench)).evaluate(group => [...group.querySelectorAll('.wb-selected')].map(mark =>
      ({ tag: mark.tagName, dash: mark.getAttribute('stroke-dasharray'), fill: mark.getAttribute('fill-opacity'), rx: mark.getAttribute('rx') })))).toEqual([{ tag: 'rect', dash: null, fill: '0.18', rx: '10' }]);
  });

  for (const situation of ['default layout', 'O1 at (560, 240)'] as const) test(`caption masks and text in the ${situation}: structure, clearance, paint order and pointer events`, async ({ page }, info) => {
    await page.setViewportSize({ width: 1180, height: 820 });
    await open(page);
    if (situation === 'O1 at (560, 240)') {
      await (await action(page, 'Add opposition 0/6')).click();
      const at = await numbers(page, '.wb-court [data-kind="opponent"]', ['data-x', 'data-y']);
      await drag(page, info, { x: at[0], y: at[1] }, { x: 560, y: 240 });
      expect(await numbers(page, '.wb-court [data-kind="opponent"]', ['data-x', 'data-y'])).toEqual([560, 240]);
      await expect(page.locator('.wb-court [data-kind="opponent"] [data-part="caption"] text')).toHaveText(['O1']);
    }
    const problems = await page.locator('.wb-court').evaluate(svg => {
      const out: string[] = [];
      const scale = (svg as SVGSVGElement).getScreenCTM()!.a;
      const rect = (e: Element) => e.getBoundingClientRect();
      const gap = (a: DOMRect, b: DOMRect) => Math.max(b.left - a.right, a.left - b.right, b.top - a.bottom, a.top - b.bottom) / scale;
      const solids = [...svg.querySelectorAll('[data-kind="team"] [data-part="glyph"] > *, [data-kind="team"] [data-part="badge"], [data-kind="opponent"] [data-part="glyph"] > *, [data-kind="opponent"] [data-part="badge"], [data-kind="bench"] [data-part="glyph"] > *, [data-part="puck"]')]
        .map(e => ({ r: rect(e), owner: e.closest('[data-kind]')!.getAttribute('data-id') ?? e.closest('[data-kind]')!.getAttribute('data-member-id') ?? 'puck' }));
      const masks = [...svg.querySelectorAll('[data-part="caption-mask"], [data-part="caption-mask-outer"]')];
      const texts = [...svg.querySelectorAll('[data-part="caption"] text, [data-kind="bench"] [data-part="name"]')];
      // Clearance: no mask overlaps any glyph part, badge or the puck; court caption text keeps more than 2 units.
      for (const m of masks) for (const s of solids) if (gap(rect(m), s.r) < 0) out.push(`a mask of ${m.closest('[data-kind]')!.getAttribute('data-id') ?? m.closest('[data-kind]')!.getAttribute('data-member-id')} overlaps ${s.owner}`);
      for (const t of svg.querySelectorAll('[data-part="caption"] text')) for (const s of solids) if (gap(rect(t), s.r) <= 2) out.push(`"${t.textContent}" within 2 units of ${s.owner}`);
      // Court captions in the pool interior have exactly one blue mask right before their text.
      for (const t of svg.querySelectorAll('[data-part="caption"] text')) {
        const prev = t.previousElementSibling;
        if (!prev || prev.getAttribute('data-part') !== 'caption-mask' || prev.getAttribute('fill') !== '#F4FAFD') out.push(`"${t.textContent}" has no blue mask right before it`);
      }
      // Paint order: every caption after the court markings, arrows and strokes.
      const after = [svg.querySelector('[data-part="court"]')!, svg.querySelector('[data-part="arrows"]')!, svg.querySelector('[data-part="strokes"]')!];
      for (const c of svg.querySelectorAll('[data-part="caption"]')) for (const a of after) if (!(a.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING)) out.push('a caption is painted before a court marking, arrow or stroke');
      // Pointer events: none on every caption text and mask, and the centre of each caption text box never hits a caption element.
      for (const e of [...texts, ...masks]) if (getComputedStyle(e).pointerEvents !== 'none') out.push(`"${e.textContent || e.getAttribute('data-part')}" takes pointer events`);
      for (const t of svg.querySelectorAll('[data-part="caption"] text')) { const r = rect(t); const hit = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
        if (hit?.closest('[data-part="caption"]')) out.push(`elementFromPoint at "${t.textContent}" hit a caption element`); }
      return out;
    });
    expect(problems).toEqual([]);
  });

  test('rings are drawn above every label background', async ({ page }, info) => {
    await page.setViewportSize({ width: 1180, height: 820 });
    await open(page);
    const structure = () => page.locator('.wb-court').evaluate(svg => {
      const problems: string[] = [];
      const layer = svg.querySelector('[data-part="piece-marks"]');
      if (!layer) return ['no piece-marks layer'];
      for (const element of svg.querySelectorAll('.wb-piece, [data-part^="caption"]'))
        if (!(element.compareDocumentPosition(layer) & Node.DOCUMENT_POSITION_FOLLOWING)) problems.push('a piece, caption or mask comes after the ring layer');
      const ids = [...svg.querySelectorAll('[data-kind="team"], [data-kind="opponent"], [data-kind="arrow"]')].map(g => g.getAttribute('data-id'))
        .concat([...svg.querySelectorAll('[data-kind="bench"]')].map(g => g.getAttribute('data-member-id')), ['puck']);
      const groups = [...layer.querySelectorAll(':scope > g[data-ring-for]')].map(g => g.getAttribute('data-ring-for'));
      if (JSON.stringify([...ids].sort()) !== JSON.stringify([...groups].sort())) problems.push(`ring groups ${groups.length} for ${ids.length} items`);
      for (const g of layer.querySelectorAll(':scope > g[data-ring-for]')) {
        if (g.querySelectorAll('.wb-focus').length !== 1) problems.push(`${g.getAttribute('data-ring-for')} has ${g.querySelectorAll('.wb-focus').length} focus rings`);
        for (const e of g.querySelectorAll('*')) if (getComputedStyle(e).pointerEvents !== 'none') problems.push(`${g.getAttribute('data-ring-for')} takes pointer events`);
      }
      for (const e of svg.querySelectorAll('.wb-focus, .wb-selected, [data-part="arrow-selection"]')) if (!layer.contains(e)) problems.push('an overlay outside the ring layer');
      return problems;
    });
    const selectedState = (id: string) => page.locator('.wb-court').evaluate((svg, key) => {
      const layer = svg.querySelector('[data-part="piece-marks"]')!;
      const problems: string[] = [];
      for (const e of svg.querySelectorAll('.wb-ui')) if (!layer.contains(e)) problems.push('a wb-ui element outside the ring layer');
      const marks = [...svg.querySelectorAll('.wb-selected, [data-part="arrow-selection"]')];
      if (marks.length !== 1 || !marks[0].closest(`[data-ring-for="${key}"]`)) problems.push(`${marks.length} selection overlays, not one in ${key}'s group`);
      return problems;
    }, id);
    // Structure on the default board and each library formation; player selection capsules never reach another label background.
    for (const name of ['default', '3-3', '2-3-1', '2-2-2', '2-1-2-1: Box']) {
      if (name !== 'default') { await (await action(page, 'Formations')).click(); await page.getByRole('dialog', { name: 'Formations' }).getByRole('button', { name: `Use ${name}`, exact: true }).click(); }
      expect(await structure(), name).toEqual([]);
      const reach = await page.locator('.wb-court').evaluate(svg => {
        const ctm = (svg as SVGSVGElement).getScreenCTM()!; const out: string[] = [];
        const masks = [...svg.querySelectorAll('[data-part="caption-mask"], [data-part="caption-mask-outer"]')].map(m => ({ owner: m.closest('[data-kind]')!.getAttribute('data-id'), r: m.getBoundingClientRect() }));
        for (const g of svg.querySelectorAll('[data-kind="team"]')) {
          const x = Number(g.getAttribute('data-x')), y = Number(g.getAttribute('data-y')), a = Number(g.getAttribute('data-facing')) * Math.PI / 180;
          for (let i = 0; i < 48; i++) {
            const t = i / 48, u = t < 0.5 ? -66 + t * 2 * 108 : 42 - (t - 0.5) * 2 * 108, v = t < 0.5 ? -16 : 16;
            const p = (svg as SVGSVGElement).createSVGPoint(); p.x = x + u * Math.cos(a) - v * Math.sin(a); p.y = y + u * Math.sin(a) + v * Math.cos(a);
            const q = p.matrixTransform(ctm);
            for (const m of masks) if (m.owner !== g.getAttribute('data-id') && q.x > m.r.left && q.x < m.r.right && q.y > m.r.top && q.y < m.r.bottom) out.push(`${g.getAttribute('data-position')} reaches ${m.owner}`);
          }
        }
        return out;
      });
      expect(reach, name).toEqual([]);
    }
    await (await action(page, 'Formations')).click();
    await page.getByRole('dialog', { name: 'Formations' }).getByRole('button', { name: 'Use 1-3-2: Strike', exact: true }).click();
    // Differential pixel check: at every kept point (on the overlay, inside a label background) hiding the overlay changes the pixel.
    async function differential(overlay: Locator, points: { x: number; y: number }[]) {
      const kept = await page.locator('.wb-court').evaluate((svg, pts) => {
        const masks = [...svg.querySelectorAll('[data-part="caption-mask"], [data-part="caption-mask-outer"]')].map(m => m.getBoundingClientRect());
        const ctm = (svg as SVGSVGElement).getScreenCTM()!;
        return (pts as { x: number; y: number }[]).map(p => { const q = (svg as SVGSVGElement).createSVGPoint(); q.x = p.x; q.y = p.y; const c = q.matrixTransform(ctm); return { x: c.x, y: c.y }; })
          .filter(c => masks.some(r => c.x > r.left + 1 && c.x < r.right - 1 && c.y > r.top + 1 && c.y < r.bottom - 1));
      }, points);
      expect(kept.length, 'kept points inside label backgrounds').toBeGreaterThanOrEqual(3);
      const shown = await pixelsAt(page, kept);
      await overlay.evaluate(e => { (e as SVGElement).style.visibility = 'hidden'; });
      const hidden = await pixelsAt(page, kept);
      await overlay.evaluate(e => { (e as SVGElement).style.visibility = ''; });
      shown.forEach((c, i) => expect(Math.max(...c.map((v, k) => Math.abs(v - hidden[i][k]))), `point ${i}`).toBeGreaterThan(10));
    }
    // (a) MR keyboard-focused and not selected: its focus ring.
    await page.getByRole('button', { name: 'Formations', exact: true }).focus();
    for (let i = 0; i < 60; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(() => document.activeElement?.getAttribute('data-position')) === 'MR') break; }
    const mr = team(page, 'MR');
    await expect(mr).toHaveAttribute('data-selected', 'false');
    const mrRing = (await ringOf(page, mr)).locator('.wb-focus');
    expect(await mrRing.evaluate(r => getComputedStyle(r).visibility)).toBe('visible');
    const [mx, my] = await numbers(page, '.wb-court [data-kind="team"][data-position="MR"]', ['data-x', 'data-y']);
    const radius = Number(await mrRing.getAttribute('r'));
    await differential(mrRing, Array.from({ length: 24 }, (_, i) => ({ x: mx + radius * Math.cos(i / 24 * 2 * Math.PI), y: my + radius * Math.sin(i / 24 * 2 * Math.PI) })));
    // (b) the test-(3) Flick arrow selected: its selection line.
    await page.getByRole('button', { name: 'Arrow', exact: true }).click();
    await bar(page).getByRole('button', { name: 'Flick', exact: true }).click();
    await drag(page, info, { x: 300, y: 214 }, { x: 560, y: 214 });
    await page.getByRole('button', { name: 'Move', exact: true }).click();
    const arrow = page.locator('.wb-court [data-kind="arrow"][data-style="flick"]').last();
    const [x1, y1, x2, y2] = (await Promise.all(['data-x1', 'data-y1', 'data-x2', 'data-y2'].map(a => arrow.getAttribute(a)))).map(Number);
    const along = Array.from({ length: 24 }, (_, i) => ({ x: x1 + (x2 - x1) * (i + 0.5) / 24, y: y1 + (y2 - y1) * (i + 0.5) / 24 }));
    await tap(page, info, { x: x1 + (x2 - x1) * 0.12, y: y1 + (y2 - y1) * 0.12 });
    await expect(arrow).toHaveAttribute('data-selected', 'true');
    const arrowId = (await arrow.getAttribute('data-id'))!;
    expect(await structure()).toEqual([]);
    expect(await selectedState(arrowId)).toEqual([]);
    await differential((await ringOf(page, arrow)).locator('[data-part="arrow-selection"]'), along);
    // (c) the same arrow keyboard-focused and not selected: its focus line.
    await page.keyboard.press('Escape');
    await tap(page, info, { x: 700, y: 520 });
    await expect(arrow).toHaveAttribute('data-selected', 'false');
    await page.getByRole('button', { name: 'Formations', exact: true }).focus();
    for (let i = 0; i < 80; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(() => document.activeElement?.getAttribute('data-id')) === arrowId) break; }
    expect(await page.evaluate(() => document.activeElement?.getAttribute('data-id'))).toBe(arrowId);
    await differential((await ringOf(page, arrow)).locator('.wb-focus'), along);
    // Selected states of AC-W-27: ML, O1, the puck and a bench member each leave exactly one selection overlay, in their own group.
    await select(page, info, 'ML');
    expect(await selectedState((await team(page, 'ML').getAttribute('data-id'))!)).toEqual([]);
    expect(await structure()).toEqual([]);
    await (await action(page, 'Add opposition 0/6')).click();
    const o1 = page.locator('.wb-court [data-kind="opponent"]').first();
    const o1At = await numbers(page, '.wb-court [data-kind="opponent"]', ['data-x', 'data-y']);
    await tap(page, info, { x: o1At[0], y: o1At[1] });
    await expect(o1).toHaveAttribute('data-selected', 'true');
    expect(await selectedState((await o1.getAttribute('data-id'))!)).toEqual([]);
    expect(await structure()).toEqual([]);
    const puckAt = await numbers(page, '.wb-court [data-kind="puck"]', ['data-x', 'data-y']);
    await tap(page, info, { x: puckAt[0], y: puckAt[1] });
    await expect(page.locator('.wb-court [data-kind="puck"]')).toHaveAttribute('data-selected', 'true');
    expect(await selectedState('puck')).toEqual([]);
    expect(await structure()).toEqual([]);
    const bench = page.locator('.wb-court [data-kind="bench"]').first();
    const benchAt = await bench.evaluate(group => { const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(group.getAttribute('transform')!)!; return { x: Number(m[1]), y: Number(m[2]) }; });
    await tap(page, info, benchAt);
    await expect(bench).toHaveAttribute('data-selected', 'true');
    expect(await selectedState((await bench.getAttribute('data-member-id'))!)).toEqual([]);
    expect(await structure()).toEqual([]);
  });

  test('only the item with keyboard focus shows a ring, and a tap on empty water drops it', async ({ page }, info) => {
    await page.setViewportSize({ width: 1180, height: 820 });
    await open(page);
    const visible = () => page.locator('.wb-court').evaluate(svg => [...svg.querySelectorAll('.wb-focus')]
      .filter(r => getComputedStyle(r).visibility === 'visible').map(r => r.closest('[data-ring-for]')!.getAttribute('data-ring-for')));
    await page.getByRole('button', { name: 'Formations', exact: true }).focus();
    for (let i = 0; i < 60; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(() => document.activeElement?.getAttribute('data-position')) === 'F') break; }
    const fId = (await team(page, 'F').getAttribute('data-id'))!;
    expect(await visible()).toEqual([fId]);
    await page.keyboard.press('Tab');
    const next = await page.evaluate(() => document.activeElement?.getAttribute('data-id') ?? document.activeElement?.getAttribute('data-member-id') ?? (document.activeElement?.getAttribute('data-kind') === 'puck' ? 'puck' : null));
    expect(next).not.toBe(fId);
    expect(await visible()).toEqual([next]);
    const before = await page.locator('.wb-court [data-kind="team"], .wb-court [data-kind="puck"]').evaluateAll(gs => gs.map(g => [g.getAttribute('data-x'), g.getAttribute('data-y')]));
    await tap(page, info, { x: 700, y: 520 });
    expect(await visible()).toEqual([]);
    expect(await page.evaluate(() => document.activeElement?.closest('.wb-court [data-ring-for], .wb-court .wb-piece') ?? null)).toBeNull();
    await page.keyboard.press('ArrowRight');
    expect(await page.locator('.wb-court [data-kind="team"], .wb-court [data-kind="puck"]').evaluateAll(gs => gs.map(g => [g.getAttribute('data-x'), g.getAttribute('data-y')]))).toEqual(before);
  });

  test("Player 5 clear of BL's glyph and the court lines at 1180×820", async ({ page }) => {
    await page.setViewportSize({ width: 1180, height: 820 });
    await open(page);
    const bl = team(page, 'BL');
    const name = bl.locator('[data-part="caption"] [data-part="name"]');
    await expect(name).toHaveText('Player 5');
    const gap = await bl.evaluate(group => {
      const scale = group.ownerSVGElement!.getScreenCTM()!.a;
      const t = group.querySelector('[data-part="name"]')!.getBoundingClientRect();
      const parts = [...group.querySelectorAll('[data-part="glyph"] > *, [data-part="badge"]')].map(e => e.getBoundingClientRect());
      return Math.min(...parts.map(b => Math.max(b.left - t.right, t.left - b.right, b.top - t.bottom, t.top - b.bottom))) / scale;
    });
    expect(gap).toBeGreaterThan(2);
    // With the text itself hidden, every pixel inside its box is the pool fill: no court line shows through.
    const box = (await name.boundingBox())!;
    await name.evaluate(text => { (text as SVGElement).style.visibility = 'hidden'; });
    const shot = await page.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height } });
    await name.evaluate(text => { (text as SVGElement).style.visibility = ''; });
    const off = await page.evaluate(async base64 => {
      const image = new Image(); image.src = 'data:image/png;base64,' + base64; await image.decode();
      const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
      const context = canvas.getContext('2d')!; context.drawImage(image, 0, 0);
      const data = context.getImageData(0, 0, image.width, image.height).data;
      let count = 0;
      for (let i = 0; i < data.length; i += 4) if (Math.abs(data[i] - 0xF4) > 4 || Math.abs(data[i + 1] - 0xFA) > 4 || Math.abs(data[i + 2] - 0xFD) > 4) count++;
      return { count, pixels: data.length / 4 };
    }, shot.toString('base64'));
    expect(off.pixels).toBeGreaterThan(100);
    expect(off.count, 'pixels inside Player 5 that are not the pool fill').toBe(0);
    // The line is really there: with Player 5's masks removed (text still hidden) the arc shows inside the text box.
    await name.evaluate(text => { (text as SVGElement).style.visibility = 'hidden'; text.parentElement!.querySelectorAll<SVGElement>('[data-part^="caption-mask"]').forEach(m => { m.style.visibility = 'hidden'; }); });
    const bare = await clipPixels(page, { x: box.x, y: box.y, width: box.width, height: box.height });
    expect(bare.pixels.filter(p => !near(p.c, '#F4FAFD')).length, 'arc pixels inside Player 5 with its masks removed').toBeGreaterThanOrEqual(20);
  });

  test('caption masks hide the pool outline', async ({ page }, info) => {
    await page.setViewportSize({ width: 1180, height: 820 });
    await open(page);
    await drag(page, info, await anchor(page, 'F'), { x: 500, y: 40 });
    expect(await anchor(page, 'F')).toEqual({ x: 500, y: 40 });
    const f = team(page, 'F');
    // The test needs a caption line of F whose mask box crosses the pool interior's edge: it then has an outer (white) mask.
    const line = f.locator('[data-part="caption"] > g', { has: page.locator('[data-part="caption-mask-outer"]') }).filter({ has: page.locator('[data-part="caption-mask"]') }).first();
    await expect(line).toHaveCount(1);
    // A real crossing: the line has both a white part (outline band) and a blue part (pool interior).
    const text = line.locator('text');
    const box = (await text.boundingBox())!;
    const clip = { x: box.x, y: box.y, width: box.width, height: box.height };
    await text.evaluate(t => { (t as SVGElement).style.visibility = 'hidden'; });
    const masked = await clipPixels(page, clip);
    // Between the white and blue masks there may be one seam column or row whose colour lies between the two.
    const between = (c: Rgb) => [[0xF4, 0xFF], [0xFA, 0xFF], [0xFD, 0xFF]].every(([lo, hi], i) => c[i] >= lo - 4 && c[i] <= hi + 4);
    const bad = masked.pixels.filter(p => !near(p.c, '#F4FAFD') && !near(p.c, '#FFFFFF') && !between(p.c));
    expect(bad.length, 'outline pixels showing through the masks').toBe(0);
    await line.evaluate(g => g.querySelectorAll<SVGElement>('[data-part^="caption-mask"]').forEach(m => { m.style.visibility = 'hidden'; }));
    const bare = await clipPixels(page, clip);
    expect(bare.pixels.filter(p => !near(p.c, '#F4FAFD', 12) && !near(p.c, '#FFFFFF', 12)).length, 'outline pixels with the masks removed').toBeGreaterThanOrEqual(5);
  });

  test('caption masks hide arrows and pen strokes', async ({ page }, info) => {
    await page.setViewportSize({ width: 1180, height: 820 });
    await open(page);
    await page.getByRole('button', { name: 'Arrow', exact: true }).click();
    await bar(page).getByRole('button', { name: 'Flick', exact: true }).click();
    await drag(page, info, { x: 300, y: 214 }, { x: 560, y: 214 });
    await page.getByRole('button', { name: 'Pen', exact: true }).click();
    await drag(page, info, { x: 300, y: 222 }, { x: 560, y: 222 });
    await page.getByRole('button', { name: 'Move', exact: true }).click();
    // Which of Player 3's caption lines the arrow (y 214) or stroke (y 222) crosses, by geometry in court units.
    const ml = team(page, 'ML');
    const crossed = await ml.evaluate(group => {
      const svg = group.ownerSVGElement!; const inverse = svg.getScreenCTM()!.inverse();
      return [...group.querySelectorAll('[data-part="caption"] > g')].map((g, index) => {
        const r = g.querySelector('text')!.getBoundingClientRect(); const p = svg.createSVGPoint();
        p.x = r.left; p.y = r.top; const a = p.matrixTransform(inverse); p.x = r.right; p.y = r.bottom; const b = p.matrixTransform(inverse);
        return { index, text: g.querySelector('text')!.textContent, crosses: [214, 222].some(y => y >= a.y && y <= b.y) && a.x < 560 && b.x > 300 };
      }).filter(item => item.crosses);
    });
    expect(crossed.length, 'a caption line of Player 3 that the arrow or stroke crosses').toBeGreaterThan(0);
    const line = ml.locator('[data-part="caption"] > g').nth(crossed[0].index);
    const text = line.locator('text');
    const box = (await text.boundingBox())!;
    const clip = { x: box.x, y: box.y, width: box.width, height: box.height };
    await text.evaluate(t => { (t as SVGElement).style.visibility = 'hidden'; });
    const masked = await clipPixels(page, clip);
    expect(masked.pixels.filter(p => !near(p.c, '#F4FAFD')).length, 'arrow or stroke pixels showing through the mask').toBe(0);
    await line.evaluate(g => g.querySelectorAll<SVGElement>('[data-part^="caption-mask"]').forEach(m => { m.style.visibility = 'hidden'; }));
    const bare = await clipPixels(page, clip);
    expect(bare.pixels.filter(p => !near(p.c, '#F4FAFD', 12)).length, 'arrow or stroke pixels with the mask removed').toBeGreaterThanOrEqual(5);
  });
});

test.describe('coach whiteboard: formation library (Milestone L)', () => {
  // Literal oracle from docs/PLANS.md Milestone L (not imported). [code, x, y, depth] in spot order.
  const LIB: Record<string, [string, number, number, string][]> = {
    '1-3-2: Strike': [['F', 457, 295, 'bottom'], ['MM', 332, 305, 'bottom'], ['ML', 406, 250, 'bottom'], ['MR', 422, 363, 'bottom'], ['BL', 208, 294, 'midwater'], ['BR', 128, 326, 'midwater']],
    '3-3': [['FL', 420, 190, 'bottom'], ['F', 455, 300, 'bottom'], ['FR', 420, 410, 'bottom'], ['BL', 250, 200, 'midwater'], ['BC', 225, 300, 'midwater'], ['BR', 250, 400, 'midwater']],
    '2-3-1': [['FL', 455, 255, 'bottom'], ['FR', 455, 345, 'bottom'], ['ML', 355, 175, 'bottom'], ['MM', 335, 300, 'bottom'], ['MR', 315, 425, 'bottom'], ['SW', 170, 300, 'midwater']],
    '2-2-2': [['FL', 445, 225, 'bottom'], ['FR', 445, 375, 'bottom'], ['ML', 330, 165, 'bottom'], ['MR', 330, 435, 'bottom'], ['BL', 215, 240, 'midwater'], ['BR', 215, 360, 'midwater']],
    '2-1-2-1: Box': [['FL', 450, 235, 'bottom'], ['FR', 450, 365, 'bottom'], ['MM', 355, 300, 'bottom'], ['BL', 260, 195, 'midwater'], ['BR', 260, 405, 'midwater'], ['SW', 160, 300, 'midwater']],
  };
  const LIBRARY_NAMES = Object.keys(LIB);
  const GUIDANCE = 'Start with an empty pool, drag players in from the bench, set each position in the selection controls, then come back here and save it as a formation.';
  async function openFormations(page: Page) {
    await (await action(page, 'Formations')).click();
    const dialog = page.getByRole('dialog', { name: 'Formations' });
    await expect(dialog).toBeVisible();
    return dialog;
  }
  async function use(page: Page, name: string, info?: TestInfo) {
    const button = (await openFormations(page)).getByRole('button', { name: `Use ${name}`, exact: true });
    if (info && hasTouch(info)) await button.tap(); else await button.click();
    await expect(page.getByRole('dialog', { name: 'Formations' })).toHaveCount(0);
  }
  const stored = (page: Page) => page.evaluate(() => localStorage.getItem('uwh-whiteboard:current'));
  const roster = (page: Page) => page.locator('.wb-court [data-kind="team"]').evaluateAll(groups => groups.map(g => [g.getAttribute('data-position'), g.getAttribute('data-member')]));
  const codes = (page: Page) => page.locator('.wb-court [data-kind="team"]').evaluateAll(groups => groups.map(g => g.getAttribute('data-position')));
  const benchNames = (page: Page) => page.locator('.wb-court [data-kind="bench"]').evaluateAll(groups => groups.map(g => g.getAttribute('data-member')));
  const layout = (page: Page) => page.locator('.wb-court [data-kind="team"]').evaluateAll(groups => groups.map(g =>
    [g.getAttribute('data-position'), Number(g.getAttribute('data-x')), Number(g.getAttribute('data-y')), g.getAttribute('data-depth')]));
  const benchPoint = (page: Page, name: string) => page.locator(`.wb-court [data-kind="bench"][data-member="${name}"]`).evaluate(group => {
    const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(group.getAttribute('transform')!)!; return { x: Number(m[1]), y: Number(m[2]) };
  });

  test('the Formations dialog lists the five researched formations, each diagram on its own anchors', async ({ page }) => {
    await open(page);
    const dialog = await openFormations(page);
    const entries = dialog.locator('[data-formation]');
    expect(await entries.evaluateAll(items => items.map(item => item.getAttribute('data-formation')))).toEqual(LIBRARY_NAMES);
    await expect(dialog.locator('[data-formation="3-2-1"]')).toHaveCount(0);
    for (const name of LIBRARY_NAMES) {
      const entry = dialog.locator(`[data-formation="${name}"]`);
      const dots = await entry.locator('[data-diagram-dot]').evaluateAll(groups => groups.map(g => {
        const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(g.getAttribute('transform')!)!; return [g.getAttribute('data-diagram-dot'), Number(m[1]), Number(m[2]), g.querySelector('text')?.textContent];
      }));
      expect(dots, name).toEqual(LIB[name].map(([code, x, y]) => [code, x, y, code]));
      await expect(entry).toContainText('Read front to back');
      await expect(entry.locator('[data-part="sources"]')).toContainText('Sources: ');
      await expect(entry.getByRole('button', { name: `Use ${name}`, exact: true })).toBeVisible();
    }
    await expect(dialog.locator('[data-formation="3-3"]')).toContainText('SFUWH calls the 3-3 the standard beginner formation, and Wikipedia calls 3-3 the typical playing formation.');
    await expect(dialog.locator('[data-formation="2-1-2-1: Box"] [data-part="sources"]')).toHaveText('Sources: Wikipedia, RumbleFish UWH Club');
    await expect(dialog).toContainText(GUIDANCE);
  });

  test('Use keeps the people: spot i takes the i-th water player, the bench fills the rest, undo restores, reload keeps it', async ({ page }, info) => {
    await open(page);
    await use(page, '1-3-2: Strike', info);
    expect(await roster(page)).toEqual([['F', 'Player 1'], ['MM', 'Player 2'], ['ML', 'Player 3'], ['MR', 'Player 4'], ['BL', 'Player 5'], ['BR', 'Player 6']]);
    expect(await layout(page)).toEqual(LIB['1-3-2: Strike']);
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(3);
    // Player 7 in for ML by the player list, which works the same at every size; then one opposition player.
    await select(page, info, 'ML');
    await bar(page).getByRole('combobox', { name: 'Player' }).selectOption({ label: 'Player 7 (bench)' });
    await (await action(page, 'Add opposition 0/6')).click();
    // A pen stroke on the board is cleared by Use (as arrows are).
    await page.getByRole('button', { name: 'Pen', exact: true }).click();
    await drag(page, info, { x: 650, y: 80 }, { x: 900, y: 120 });
    await page.getByRole('button', { name: 'Move', exact: true }).click();
    await expect(page.locator('.wb-court [data-kind="stroke"]')).toHaveCount(1);
    const before = await stored(page);
    const puck = await numbers(page, '.wb-court [data-kind="puck"]', ['data-x', 'data-y']);
    await use(page, '3-3', info);
    expect(await roster(page)).toEqual([['FL', 'Player 1'], ['F', 'Player 2'], ['FR', 'Player 7'], ['BL', 'Player 4'], ['BC', 'Player 5'], ['BR', 'Player 6']]);
    expect(await layout(page)).toEqual(LIB['3-3']);
    // Choosing Player 7 from the player list sent Player 3 to the end of the bench (AC-W-8 behaviour).
    expect(await benchNames(page)).toEqual(['Player 8', 'Player 9', 'Player 10', 'Player 3']);
    await expect(page.locator('.wb-court [data-kind="arrow"]')).toHaveCount(0);
    await expect(page.locator('.wb-court [data-kind="stroke"]')).toHaveCount(0);
    expect(JSON.parse((await stored(page))!).strokes).toEqual([]);
    await expect(page.locator('.wb-court [data-kind="opponent"]')).toHaveCount(1);
    expect(await numbers(page, '.wb-court [data-kind="puck"]', ['data-x', 'data-y'])).toEqual(puck);
    expect(JSON.parse((await stored(page))!).title).toBe('3-3');
    await (await action(page, 'Undo')).click();
    expect(await stored(page)).toEqual(before);
    await use(page, '2-3-1', info);
    const applied = [await roster(page), await layout(page)];
    expect(applied[1]).toEqual(LIB['2-3-1']);
    await page.reload();
    await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(6);
    expect([await roster(page), await layout(page)]).toEqual(applied);
  });

  test('position codes: ten options, a new code on the court, and a key that lists the codes in use', async ({ page }, info) => {
    await open(page);
    await select(page, info, 'F');
    const position = bar(page).getByRole('combobox', { name: 'Position' });
    expect(await position.locator('option').evaluateAll(options => options.map(o => (o as HTMLOptionElement).value).filter(Boolean)))
      .toEqual(['F', 'FL', 'FR', 'MM', 'ML', 'MR', 'BL', 'BC', 'BR', 'SW']);
    await position.selectOption('FL');
    await expect(team(page, 'FL').locator('[data-part="label"]')).toHaveText('FL');
    await expect(page.locator('.wb-court [data-key-line]')).toHaveText(['MM = Mid Mid', 'BR = Right Back', 'BL = Left Back', 'ML = Left Mid', 'MR = Right Mid', 'FL = Left Forward']);
    await use(page, '2-3-1', info);
    await expect(page.locator('.wb-court [data-key-line]')).toHaveText(['MM = Mid Mid', 'ML = Left Mid', 'MR = Right Mid', 'FL = Left Forward', 'FR = Right Forward', 'SW = Sweeper']);
    await (await openFormations(page)).getByRole('button', { name: 'Blank court' }).click();
    await expect(page.locator('.wb-court [data-key-line]')).toHaveText(['F = Forward', 'MM = Mid Mid', 'BR = Right Back', 'BL = Left Back', 'ML = Left Mid', 'MR = Right Mid']);
  });

  test('own formations: save, reload, use with its title, refuse library names, delete; nothing is sent anywhere', async ({ page }, info) => {
    await open(page);
    await drag(page, info, await anchor(page, 'F'), { x: 600, y: 200 });
    await page.evaluate(() => document.fonts.ready);
    // Requests are recorded only while saving, applying and deleting: none may happen.
    const requests: string[] = [];
    page.on('request', request => requests.push(`${request.method()} ${request.url()}`));
    let dialog = await openFormations(page);
    await expect(dialog.getByText('No formations are saved on this device yet.')).toBeVisible();
    await dialog.getByLabel('Formation name').fill('2-1-2-1: box');
    await dialog.getByRole('button', { name: 'Save as formation' }).click();
    await expect(dialog).toContainText('That name is used by a library formation.');
    await expect(dialog.locator('[data-my-formation]')).toHaveCount(0);
    await dialog.getByLabel('Formation name').fill('Our press');
    await dialog.getByRole('button', { name: 'Save as formation' }).click();
    await expect(dialog).toContainText('Saved formation “Our press” on this device.');
    await dialog.getByRole('button', { name: 'Close' }).click();
    expect(requests).toEqual([]);
    await page.reload();
    await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(6);
    await page.evaluate(() => document.fonts.ready);
    requests.length = 0;
    await use(page, '3-3', info);
    expect(await anchor(page, 'F')).toEqual({ x: 455, y: 300 });
    dialog = await openFormations(page);
    await expect(dialog.locator('[data-my-formation="Our press"]')).toContainText('6 players');
    await dialog.getByRole('button', { name: 'Use Our press', exact: true }).click();
    expect(await anchor(page, 'F')).toEqual({ x: 600, y: 200 });
    expect(await roster(page)).toEqual([['F', 'Player 1'], ['MM', 'Player 2'], ['ML', 'Player 3'], ['MR', 'Player 4'], ['BL', 'Player 5'], ['BR', 'Player 6']]);
    expect(JSON.parse((await stored(page))!).title).toBe('Our press');
    dialog = await openFormations(page);
    await dialog.getByRole('button', { name: 'Delete Our press' }).click();
    await expect(dialog).toContainText('Deleted formation “Our press”.');
    expect(requests).toEqual([]);
    await page.reload();
    await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(6);
    dialog = await openFormations(page);
    await expect(dialog.locator('[data-my-formation]')).toHaveCount(0);
    await dialog.getByRole('button', { name: 'Blank court' }).click();
    dialog = await openFormations(page);
    await expect(dialog.getByRole('button', { name: 'Save as formation' })).toBeDisabled();
    await expect(dialog).toContainText('Put at least one player in the pool to save a formation.');
  });

  test('a damaged saved-formation list keeps the valid entries with a notice; a failing save says so', async ({ page }) => {
    const good = { id: 'f1', name: 'Kept', savedAt: new Date(0).toISOString(), pieces: [{ x: 450, y: 300, depth: 'bottom', facing: 0, position: 'F' }] };
    await seed(page, 'uwh-whiteboard:formations', JSON.stringify([good, { id: 'f2', name: 'Broken', pieces: 'x' }]));
    await open(page);
    await expect(page.locator('.wb-notice')).toContainText('1 saved formation could not be read and was skipped.');
    let dialog = await openFormations(page);
    await expect(dialog.locator('[data-my-formation]')).toHaveCount(1);
    await dialog.getByRole('button', { name: 'Close' }).click();
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(String(error)));
    await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }; });
    dialog = await openFormations(page);
    await dialog.getByLabel('Formation name').fill('Late');
    await dialog.getByRole('button', { name: 'Save as formation' }).click();
    await expect(dialog).toContainText('Could not save on this device.');
    await dialog.getByRole('button', { name: 'Use Kept', exact: true }).click();
    expect(await codes(page)).toEqual(['F']);
    expect(errors).toEqual([]);
  });

  test('blocked storage on load: the library still works and My formations says it cannot read', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(String(error)));
    await page.addInitScript(() => { Storage.prototype.getItem = () => { throw new Error('blocked'); }; });
    await open(page);
    const dialog = await openFormations(page);
    await expect(dialog).toContainText('Saved formations cannot be read on this device.');
    await dialog.getByRole('button', { name: 'Use 3-3', exact: true }).click();
    expect(await codes(page)).toEqual(['FL', 'F', 'FR', 'BL', 'BC', 'BR']);
    expect(errors).toEqual([]);
  });

  test('make one from blank: bring players in, set positions, save, and use it again later', async ({ page }, info) => {
    await open(page);
    let dialog = await openFormations(page);
    await expect(dialog).toContainText(GUIDANCE);
    await dialog.getByRole('button', { name: 'Blank court' }).click();
    await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(0);
    const spots = [{ x: 450, y: 300 }, { x: 330, y: 200 }, { x: 220, y: 330 }];
    for (const [index, spot] of spots.entries()) {
      await drag(page, info, await benchPoint(page, `Player ${index + 1}`), spot);
      await expect(page.locator('.wb-court [data-kind="team"]')).toHaveCount(index + 1);
    }
    for (const [index, code] of ['F', 'ML', 'BL'].entries()) {
      const piece = page.locator(`.wb-court [data-kind="team"][data-member="Player ${index + 1}"]`);
      const at = await numbers(page, `.wb-court [data-kind="team"][data-member="Player ${index + 1}"]`, ['data-x', 'data-y']);
      await tap(page, info, { x: at[0], y: at[1] });
      await expect(piece).toHaveAttribute('data-selected', 'true');
      await bar(page).getByRole('combobox', { name: 'Position' }).selectOption(code);
      await expect(piece).toHaveAttribute('data-position', code);
    }
    dialog = await openFormations(page);
    await dialog.getByLabel('Formation name').fill('Three');
    await dialog.getByRole('button', { name: 'Save as formation' }).click();
    await dialog.getByRole('button', { name: 'Use 3-3', exact: true }).click();
    expect(await codes(page)).toEqual(['FL', 'F', 'FR', 'BL', 'BC', 'BR']);
    await use(page, 'Three');
    expect(await roster(page)).toEqual([['F', 'Player 1'], ['ML', 'Player 2'], ['BL', 'Player 3']]);
    for (const [index, code] of ['F', 'ML', 'BL'].entries()) expect(await anchor(page, code)).toEqual(spots[index]);
    expect(await benchNames(page)).toEqual(['Player 4', 'Player 5', 'Player 6', 'Player 7', 'Player 8', 'Player 9', 'Player 10']);
    expect(JSON.parse((await stored(page))!).title).toBe('Three');
  });

  test('touch or mouse: open Formations and Use 2-2-2', async ({ page }, info) => {
    await open(page);
    await use(page, '2-2-2', info);
    expect(await layout(page)).toEqual(LIB['2-2-2']);
  });

  test('keyboard: reach Use 3-3 with Tab and apply it with Enter; Escape closes and returns focus', async ({ page }, info) => {
    await open(page);
    await (await action(page, 'Formations')).focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Formations' });
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    const expected = info.project.name === 'mobile' ? 'More' : 'Formations';
    await expect.poll(() => page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe(expected);
    await (await action(page, 'Formations')).focus();
    await page.keyboard.press('Enter');
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Tab');
      if (await page.evaluate(() => document.activeElement?.getAttribute('aria-label')) === 'Use 3-3') break;
    }
    expect(await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe('Use 3-3');
    await page.keyboard.press('Enter');
    expect(await codes(page)).toEqual(['FL', 'F', 'FR', 'BL', 'BC', 'BR']);
  });

  test('the Formations control is reachable, and the open dialog has no axe violations', async ({ page }, info) => {
    await open(page);
    const control = page.getByRole('button', { name: 'Formations', exact: true });
    if (info.project.name === 'mobile') {
      await expect(control).toBeHidden();
      await page.getByRole('button', { name: 'More', exact: true }).click();
    }
    await expect(control).toBeVisible();
    await control.click();
    await expect(page.getByRole('dialog', { name: 'Formations' })).toBeVisible();
    const results = await new AxeBuilder({ page }).include('.wb-dialog').analyze();
    expect(results.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`)).toEqual([]);
  });

  test('the Formations control is visible at 1024×768', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await open(page);
    await expect(page.getByRole('button', { name: 'Formations', exact: true })).toBeVisible();
  });

  test('the Formations control is visible at 768×1024, and inside More at 390×664 where Use 3-3 applies', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await open(page);
    await expect(page.getByRole('button', { name: 'Formations', exact: true })).toBeVisible();
    await page.setViewportSize({ width: 390, height: 664 });
    await expect(page.getByRole('button', { name: 'Formations', exact: true })).toBeHidden();
    await page.getByRole('button', { name: 'More', exact: true }).click();
    await page.getByRole('button', { name: 'Formations', exact: true }).click();
    const button = page.getByRole('dialog', { name: 'Formations' }).getByRole('button', { name: 'Use 3-3', exact: true });
    await button.scrollIntoViewIfNeeded();
    await button.click();
    expect(await codes(page)).toEqual(['FL', 'F', 'FR', 'BL', 'BC', 'BR']);
  });

  test('own formation names: Save needs a name, the field takes 60 characters, and the same name replaces the entry', async ({ page }, info) => {
    await open(page);
    let dialog = await openFormations(page);
    const field = dialog.getByLabel('Formation name');
    await expect(field).toHaveAttribute('maxlength', '60');
    await field.fill('');
    await expect(dialog.getByRole('button', { name: 'Save as formation' })).toBeDisabled();
    await field.fill('   ');
    await expect(dialog.getByRole('button', { name: 'Save as formation' })).toBeDisabled();
    await field.fill('Our press');
    await dialog.getByRole('button', { name: 'Save as formation' }).click();
    await dialog.getByRole('button', { name: 'Close' }).click();
    await drag(page, info, await anchor(page, 'F'), { x: 620, y: 220 });
    dialog = await openFormations(page);
    await dialog.getByLabel('Formation name').fill('Our press');
    await dialog.getByRole('button', { name: 'Save as formation' }).click();
    await expect(dialog.locator('[data-my-formation="Our press"]')).toHaveCount(1);
    await dialog.getByRole('button', { name: 'Use 3-3', exact: true }).click();
    await use(page, 'Our press');
    expect(await anchor(page, 'F')).toEqual({ x: 620, y: 220 });
  });

  test('every library formation keeps captions clear of glyphs, badges, the puck and each other at 1180×820, and label backgrounds off them', async ({ page }) => {
    await page.setViewportSize({ width: 1180, height: 820 });
    await open(page);
    for (const name of ['default', ...LIBRARY_NAMES]) {
      if (name !== 'default') await use(page, name);
      expect(await codes(page)).toEqual(name === 'default' ? ['F', 'MM', 'ML', 'MR', 'BL', 'BR'] : LIB[name].map(([code]) => code));
      const problems = await page.locator('.wb-court').evaluate(svg => {
        const scale = (svg as SVGSVGElement).getScreenCTM()!.a;
        const rect = (e: Element) => e.getBoundingClientRect();
        const gap = (a: DOMRect, b: DOMRect) => Math.max(b.left - a.right, a.left - b.right, b.top - a.bottom, a.top - b.bottom) / scale;
        const texts = [...svg.querySelectorAll('[data-kind="team"] [data-part="caption"] text')].map(t => ({ t, r: rect(t), owner: t.closest('[data-kind]')!.getAttribute('data-position') }));
        const solids = [...svg.querySelectorAll('[data-kind="team"] [data-part="glyph"] > *, [data-kind="team"] [data-part="badge"], [data-part="puck"]')]
          .map(e => ({ r: rect(e), owner: e.closest('[data-kind]')!.getAttribute('data-position') ?? 'puck' }));
        const out: string[] = [];
        // Label backgrounds never overlap any glyph part, badge or the puck.
        for (const m of svg.querySelectorAll('[data-part="caption-mask"], [data-part="caption-mask-outer"]'))
          for (const s of solids) if (gap(rect(m), s.r) < 0) out.push(`a mask of ${m.closest('[data-kind]')!.getAttribute('data-position')} overlaps ${s.owner}`);
        for (const a of texts) {
          for (const s of solids) if (gap(a.r, s.r) <= 2) out.push(`${a.owner} "${a.t.textContent}" touches ${s.owner}`);
          for (const b of texts) if (a !== b && a.owner !== b.owner && gap(a.r, b.r) < 0) out.push(`${a.owner} "${a.t.textContent}" overlaps ${b.owner} "${b.t.textContent}"`);
        }
        return out;
      });
      expect(problems, name).toEqual([]);
    }
  });
});
