// Places each player's caption (position label and name) next to its swimmer
// so that it does not cover another swimmer, badge, the puck or another caption.
import type { Point } from './state';

export type Obstacle =
  | { kind: 'capsule'; a: Point; b: Point; r: number }
  | { kind: 'circle'; c: Point; r: number }
  | { kind: 'box'; x1: number; y1: number; x2: number; y2: number };
export interface CaptionLine { text: string; size: number; bold?: boolean }
export interface CaptionItem { id: string; x: number; y: number; facing: number; lines: CaptionLine[] }
/** Caption box in court units: centre x, top y, width and height. */
export interface CaptionBox { cx: number; top: number; width: number; height: number }

const rotatePoint = (x: number, y: number, degrees: number): Point => {
  const angle = degrees * Math.PI / 180;
  return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) };
};
export const BADGE_DISTANCE = 52;
export const badgeOffset = (facing: number) => {
  const p = rotatePoint(-BADGE_DISTANCE, 0, facing);
  return { x: Math.round(p.x), y: Math.round(p.y) };
};

/** The swimmer (fins to stick) as a capsule, plus its depth badge. */
export function swimmerObstacles(x: number, y: number, facing: number): Obstacle[] {
  const tail = rotatePoint(-42, 0, facing), front = rotatePoint(36, 0, facing), badge = badgeOffset(facing);
  return [
    { kind: 'capsule', a: { x: x + tail.x, y: y + tail.y }, b: { x: x + front.x, y: y + front.y }, r: 16 },
    { kind: 'circle', c: { x: x + badge.x, y: y + badge.y }, r: 12 },
  ];
}

export const textWidth = (line: CaptionLine) => line.text.length * line.size * (line.bold ? 0.76 : 0.6) + 8;
export const lineHeight = (line: CaptionLine) => line.size * 1.2;

const boxOf = (box: CaptionBox) => ({ x1: box.cx - box.width / 2, y1: box.top, x2: box.cx + box.width / 2, y2: box.top + box.height });
function pointToBox(p: Point, b: { x1: number; y1: number; x2: number; y2: number }) {
  const dx = Math.max(b.x1 - p.x, 0, p.x - b.x2), dy = Math.max(b.y1 - p.y, 0, p.y - b.y2);
  return Math.hypot(dx, dy);
}
export function intersects(caption: CaptionBox, obstacle: Obstacle): boolean {
  const b = boxOf(caption);
  if (obstacle.kind === 'circle') return pointToBox(obstacle.c, b) < obstacle.r;
  if (obstacle.kind === 'box') return b.x1 < obstacle.x2 && b.x2 > obstacle.x1 && b.y1 < obstacle.y2 && b.y2 > obstacle.y1;
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    if (pointToBox({ x: obstacle.a.x + (obstacle.b.x - obstacle.a.x) * t, y: obstacle.a.y + (obstacle.b.y - obstacle.a.y) * t }, b) < obstacle.r) return true;
  }
  return false;
}

const DIRECTIONS: Point[] = [
  { x: 0, y: -1 }, { x: 0, y: 1 }, { x: 1, y: 0 }, { x: -1, y: 0 },
  { x: 0.7, y: -0.7 }, { x: -0.7, y: -0.7 }, { x: 0.7, y: 0.7 }, { x: -0.7, y: 0.7 },
];
export const MAX_CAPTION_DISTANCE = 140;
/** Captions stay inside the drawn area around the pool. */
const AREA = { x1: -28, y1: -78, x2: 1028, y2: 700 };

/**
 * Greedy placement: for each caption, try eight directions, each at the
 * smallest distance that clears its own swimmer, and keep the candidate that
 * covers the fewest other obstacles and placed captions, preferring short
 * distances and the order above, below, right, left, then the diagonals.
 */
export function placeCaptions(items: CaptionItem[], extra: Obstacle[] = []): Map<string, CaptionBox> {
  const own = new Map(items.map(item => [item.id, swimmerObstacles(item.x, item.y, item.facing)]));
  const placed = new Map<string, CaptionBox>();
  for (const item of items) {
    if (!item.lines.length) continue;
    const width = Math.max(...item.lines.map(textWidth));
    const height = item.lines.reduce((total, line) => total + lineHeight(line), 0);
    const mine = own.get(item.id)!;
    const others = [...items.filter(other => other.id !== item.id).flatMap(other => own.get(other.id)!), ...extra];
    let best: { box: CaptionBox; score: number } | null = null;
    const hitsAt = (box: CaptionBox) => {
      const b = boxOf(box);
      const outside = b.x1 < AREA.x1 || b.x2 > AREA.x2 || b.y1 < AREA.y1 || b.y2 > AREA.y2 ? 1 : 0;
      return outside + others.filter(obstacle => intersects(box, obstacle)).length
        + [...placed.values()].filter(other => intersects(box, { kind: 'box', ...boxOf(other) })).length;
    };
    DIRECTIONS.forEach((direction, index) => {
      let first: { box: CaptionBox; hits: number; distance: number } | null = null;
      for (let distance = 6; distance <= MAX_CAPTION_DISTANCE - 10; distance += 4) {
        const cx = item.x + direction.x * (distance + width / 2 * Math.abs(direction.x));
        const cy = item.y + direction.y * (distance + height / 2 * Math.abs(direction.y));
        const box = { cx, top: cy - height / 2, width, height };
        if (mine.some(obstacle => intersects(box, obstacle))) continue;
        const hits = hitsAt(box);
        if (!first) first = { box, hits, distance };
        if (hits === 0) { first = { box, hits, distance }; break; }
      }
      if (!first) return;
      const score = first.hits * 1000 + first.distance + index * 3;
      if (!best || score < best.score) best = { box: first.box, score };
    });
    if (best) placed.set(item.id, (best as { box: CaptionBox }).box);
  }
  return placed;
}
