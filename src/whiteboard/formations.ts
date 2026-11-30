// Formation library for the coach whiteboard: five shapes found in the research
// (research/uwh_formations_2026-11-30.json) plus the coach's own formations.
// A formation moves pieces, not people: applying one keeps whoever is in the water.
import {
  DEPTHS, LIMITS, POOL, POSITION_CODES, STRIKE, STRIKE_ARROWS, nextId,
  type ArrowStyle, type Board, type Depth, type Point, type PositionCode, type TeamPiece,
} from './state';

export interface FormationPiece { x: number; y: number; depth: Depth; facing: number; position: PositionCode | null }
export interface Formation { id: string; name: string; pieces: FormationPiece[]; arrows?: [ArrowStyle, Point, Point][] }
export interface LibraryFormation extends Formation { use: string; sources: string[] }
export interface SavedFormation extends Formation { savedAt: string }

const piece = (position: PositionCode, x: number, y: number, depth: Depth = 'bottom'): FormationPiece => ({ x, y, depth, facing: 0, position });

import research from '../../research/uwh_formations_2026-11-30.json';

/** Source ids → names shown in the library (see the research file). */
export const SOURCE_NAMES: Record<string, string> = {
  'sfuwh-formations': 'San Francisco UWH',
  'rumblefish-231': 'RumbleFish UWH Club',
  'wikipedia-uwh': 'Wikipedia',
};

/**
 * Spot layouts, attacking right, in spot order. Coordinates are original teaching interpretations
 * (docs/PLANS.md Milestone L oracle). Names, use sentences and sources come from the research file.
 */
const LAYOUTS: Record<string, { pieces: FormationPiece[]; arrows?: [ArrowStyle, Point, Point][] }> = {
  '132-strike': { pieces: STRIKE.map(([position, x, y, depth]) => piece(position, x, y, depth)), arrows: STRIKE_ARROWS },
  '33': { pieces: [piece('FL', 420, 190), piece('F', 455, 300), piece('FR', 420, 410),
    piece('BL', 250, 200, 'midwater'), piece('BC', 225, 300, 'midwater'), piece('BR', 250, 400, 'midwater')] },
  '231': { pieces: [piece('FL', 455, 255), piece('FR', 455, 345),
    piece('ML', 355, 175), piece('MM', 335, 300), piece('MR', 315, 425), piece('SW', 170, 300, 'midwater')] },
  '222': { pieces: [piece('FL', 445, 225), piece('FR', 445, 375), piece('ML', 330, 165), piece('MR', 330, 435),
    piece('BL', 215, 240, 'midwater'), piece('BR', 215, 360, 'midwater')] },
  '2121-box': { pieces: [piece('FL', 450, 235), piece('FR', 450, 365), piece('MM', 355, 300),
    piece('BL', 260, 195, 'midwater'), piece('BR', 260, 405, 'midwater'), piece('SW', 160, 300, 'midwater')] },
};

/** The five formations that outside sources report teams playing (3-2-1 excluded, D-10), in research order. */
export const LIBRARY: LibraryFormation[] = research.formations.map(entry => ({
  id: entry.id, name: entry.name, use: entry.use, sources: entry.sources, ...LAYOUTS[entry.id],
}));

/** Front-to-back line of a position code: forwards, mids, backs, sweeper. */
export const lineOf = (code: PositionCode | null) => code === 'SW' ? 3 : code?.startsWith('F') ? 0 : code?.startsWith('M') ? 1 : 2;

/** The pool layout of the current board, as a formation the coach can save. */
export const layoutOf = (board: Board): FormationPiece[] =>
  board.team.map(({ x, y, depth, facing, position }) => ({ x, y, depth, facing, position }));

/**
 * Lays out a formation. Players in the water stay in (team order), empty spots come from the
 * bench (bench order), leftovers go to the bench. Drawings are replaced by the formation's own
 * arrows; opposition, puck and squad are kept. The title becomes the formation name.
 */
export function applyFormation(board: Board, formation: Formation): Board {
  const water = board.team.map(item => item.memberId).filter((id): id is string => id !== null);
  const candidates = [...water, ...board.bench];
  let next: Board = { ...board, team: [], arrows: [], strokes: [] };
  const team: TeamPiece[] = [];
  formation.pieces.slice(0, LIMITS.team).forEach((item, index) => {
    let id: string;
    [id, next] = nextId(next, 't');
    team.push({ id, x: item.x, y: item.y, depth: item.depth, facing: item.facing, position: item.position, memberId: candidates[index] ?? null });
    next = { ...next, team: [...team] };
  });
  const arrows = (formation.arrows ?? []).map(([style, from, to]) => {
    let id: string;
    [id, next] = nextId(next, 'a');
    const arrow = { id, style, from: { ...from }, to: { ...to } };
    next = { ...next, arrows: [...next.arrows, arrow] };
    return arrow;
  });
  return { ...next, title: formation.name.slice(0, LIMITS.title), team, arrows, strokes: [], bench: candidates.slice(team.length) };
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const inRange = (value: unknown, min: number, max: number) => typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;

function parsePieces(value: unknown): FormationPiece[] | null {
  if (!Array.isArray(value) || !value.length || value.length > LIMITS.team) return null;
  const pieces: FormationPiece[] = [];
  for (const item of value) {
    if (!isObject(item) || !inRange(item.x, 0, POOL.width) || !inRange(item.y, 0, POOL.height) || !DEPTHS.includes(item.depth as Depth)
      || !inRange(item.facing, 0, 359) || !(item.position === null || POSITION_CODES.includes(item.position as PositionCode))) return null;
    pieces.push({ x: item.x as number, y: item.y as number, depth: item.depth as Depth, facing: item.facing as number, position: item.position as PositionCode | null });
  }
  const codes = pieces.map(item => item.position).filter(Boolean);
  return new Set(codes).size === codes.length ? pieces : null;
}

/** Saved formations: valid entries are kept, anything else is counted as dropped. */
export function parseFormationList(text: string | null): { formations: SavedFormation[]; dropped: number } {
  if (text === null) return { formations: [], dropped: 0 };
  let value: unknown;
  try { value = JSON.parse(text); } catch { return { formations: [], dropped: 1 }; }
  if (!Array.isArray(value)) return { formations: [], dropped: 1 };
  const formations: SavedFormation[] = [];
  let dropped = 0;
  for (const item of value.slice(0, 100)) {
    const pieces = isObject(item) ? parsePieces(item.pieces) : null;
    if (pieces && isObject(item) && typeof item.id === 'string' && /^[\w-]{1,40}$/.test(item.id) && typeof item.name === 'string'
      && item.name.trim() && item.name.length <= LIMITS.title && typeof item.savedAt === 'string' && !Number.isNaN(Date.parse(item.savedAt))
      && !formations.some(saved => saved.id === item.id)) formations.push({ id: item.id, name: item.name, savedAt: item.savedAt, pieces });
    else dropped++;
  }
  return { formations, dropped: dropped + Math.max(0, value.length - 100) };
}

/** Own-formation name rules (R-FORM-4): 1–60 characters after trimming, never a library name. */
export function formationNameProblem(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed || trimmed.length > LIMITS.title) return 'A formation name needs 1 to 60 characters.';
  if (LIBRARY.some(item => item.name.toLowerCase() === trimmed.toLowerCase())) return 'That name is used by a library formation.';
  return null;
}

