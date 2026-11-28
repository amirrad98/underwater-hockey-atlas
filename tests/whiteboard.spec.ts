import { test, expect, type Page, type TestInfo } from '@playwright/test';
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

test.describe('coach whiteboard: part 1, court, formation and legend', () => {
  test('route, title, links and copy', async ({ page }) => {
    await open(page);
    await expect(page.locator('main h1')).toHaveText('Coach whiteboard');
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText('Coach whiteboard');
    const text = await page.locator('.wb').innerText();
    expect(text).toContain('Not to scale');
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
      const label = await piece.locator('[data-part="label"]').evaluate(text => ({ text: text.textContent, y: Number(text.getAttribute('y')) }));
      expect(label.text).toBe(code);
      expect(Math.abs(label.y)).toBeLessThanOrEqual(45);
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

export { open, team, anchor, client, hasTouch, numbers };
