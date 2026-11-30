// Pure board model for the coach whiteboard. No DOM, no storage: every
// function returns a new board so that history and tests can compare states.

export const POOL = { width: 1000, height: 600 } as const;
/** The two substitution boxes drawn under the pool, in court units. */
export const BENCH_BOXES = [
  { x: 200, y: 616, width: 200, height: 76 },
  { x: 600, y: 616, width: 200, height: 76 },
] as const;
export const CENTRE = { x: 500, y: 300 } as const;
export const MAX_OPPOSITION = 6;
export const LIMITS = { squad: 40, team: 40, arrows: 200, strokes: 200, points: 1000, name: 40, cap: 4, title: 60 } as const;

export type Depth = 'bottom' | 'midwater' | 'surface';
export const DEPTHS: Depth[] = ['bottom', 'midwater', 'surface'];
export type PositionCode = 'F' | 'FL' | 'FR' | 'MM' | 'ML' | 'MR' | 'BL' | 'BC' | 'BR' | 'SW';
export const POSITION_CODES: PositionCode[] = ['F', 'FL', 'FR', 'MM', 'ML', 'MR', 'BL', 'BC', 'BR', 'SW'];
/** Legend key order: the owner example's six first, then the codes added for the formation library. */
export const KEY_ORDER: PositionCode[] = ['F', 'MM', 'BR', 'BL', 'ML', 'MR', 'FL', 'FR', 'BC', 'SW'];
export const DEFAULT_KEY: PositionCode[] = ['F', 'MM', 'BR', 'BL', 'ML', 'MR'];
export const POSITION_NAMES: Record<PositionCode, string> = {
  F: 'Forward', MM: 'Mid Mid', BR: 'Right Back', BL: 'Left Back', ML: 'Left Mid', MR: 'Right Mid',
  FL: 'Left Forward', FR: 'Right Forward', BC: 'Centre Back', SW: 'Sweeper',
};
export type ArrowStyle = 'play' | 'swim-flick' | 'flick';
export const ARROW_STYLES: ArrowStyle[] = ['play', 'swim-flick', 'flick'];
export const ARROW_NAMES: Record<ArrowStyle, string> = { play: 'Playing direction', 'swim-flick': 'Swim and flick', flick: 'Flick' };

export interface Point { x: number; y: number }
export interface Member { id: string; name: string; cap: string }
export interface TeamPiece { id: string; x: number; y: number; depth: Depth; facing: number; position: PositionCode | null; memberId: string | null }
export interface Opponent { id: string; number: number; x: number; y: number; depth: Depth; facing: number }
export interface Arrow { id: string; style: ArrowStyle; from: Point; to: Point }
export interface Stroke { id: string; points: Point[] }
export interface Board {
  version: 1;
  title: string;
  squad: Member[];
  team: TeamPiece[];
  bench: string[];
  opposition: Opponent[];
  puck: Point;
  arrows: Arrow[];
  strokes: Stroke[];
  seq: number;
}

export type PieceRef = { kind: 'team' | 'opponent'; id: string } | { kind: 'puck' };
export type Slot = { kind: 'team'; id: string } | { kind: 'bench'; memberId: string };

const round = (value: number) => Math.round(value * 10) / 10;
export const clampToPool = (point: Point): Point => ({
  x: round(Math.min(POOL.width, Math.max(0, point.x))),
  y: round(Math.min(POOL.height, Math.max(0, point.y))),
});
export const normaliseFacing = (degrees: number) => ((Math.round(degrees) % 360) + 360) % 360;
export const inPool = (point: Point) => point.x >= 0 && point.x <= POOL.width && point.y >= 0 && point.y <= POOL.height;
export const benchBoxAt = (point: Point) => BENCH_BOXES.findIndex(box =>
  point.x >= box.x && point.x <= box.x + box.width && point.y >= box.y && point.y <= box.y + box.height);

function allIds(board: Board) {
  return new Set<string>([
    ...board.squad.map(item => item.id), ...board.team.map(item => item.id), ...board.opposition.map(item => item.id),
    ...board.arrows.map(item => item.id), ...board.strokes.map(item => item.id),
  ]);
}
/** Returns a fresh id and the board with its counter advanced. */
export function nextId(board: Board, prefix: string): [string, Board] {
  const taken = allIds(board);
  let seq = board.seq;
  while (taken.has(prefix + seq)) seq++;
  return [prefix + seq, { ...board, seq: seq + 1 }];
}

export function defaultSquad(): Member[] {
  return Array.from({ length: 10 }, (_, index) => ({ id: `m${index + 1}`, name: `Player ${index + 1}`, cap: '' }));
}

/** The owner-supplied 1-3-2 Strike layout: anchors in court units, attacking right. */
export const STRIKE: [PositionCode, number, number, Depth][] = [
  ['F', 457, 295, 'bottom'],
  ['MM', 332, 305, 'bottom'],
  ['ML', 406, 250, 'bottom'],
  ['MR', 422, 363, 'bottom'],
  ['BL', 208, 294, 'midwater'],
  ['BR', 128, 326, 'midwater'],
];
export const STRIKE_ARROWS: [ArrowStyle, Point, Point][] = [
  ['play', { x: 518, y: 300 }, { x: 568, y: 300 }],
  ['swim-flick', { x: 514, y: 286 }, { x: 562, y: 254 }],
  ['flick', { x: 514, y: 314 }, { x: 552, y: 350 }],
];
export const STRIKE_TITLE = '1-3-2: Strike';

/** The default board. Squad members fill F, MM, ML, MR, BL, BR in list order. */
export function strikeBoard(squad: Member[] = defaultSquad(), seq = 100): Board {
  const team = STRIKE.map(([position, x, y, depth], index) => ({
    id: `t${index + 1}`, x, y, depth, facing: 0, position, memberId: squad[index]?.id ?? null,
  }));
  return {
    version: 1,
    title: STRIKE_TITLE,
    squad: squad.map(member => ({ ...member })),
    team,
    bench: squad.slice(STRIKE.length).map(member => member.id),
    opposition: [],
    puck: { ...CENTRE },
    arrows: STRIKE_ARROWS.map(([style, from, to], index) => ({ id: `a${index + 1}`, style, from: { ...from }, to: { ...to } })),
    strokes: [],
    seq: Math.max(seq, 100),
  };
}

export const reset = (board: Board) => strikeBoard(board.squad, board.seq);

export function blank(board: Board): Board {
  return {
    ...board, team: [], opposition: [], arrows: [], strokes: [], puck: { ...CENTRE },
    bench: board.squad.map(member => member.id),
  };
}

export const memberById = (board: Board, id: string | null) => board.squad.find(member => member.id === id);
export function memberStatus(board: Board, memberId: string): { where: 'water'; piece: TeamPiece } | { where: 'bench'; index: number } | { where: 'off' } {
  const piece = board.team.find(item => item.memberId === memberId);
  if (piece) return { where: 'water', piece };
  const index = board.bench.indexOf(memberId);
  return index >= 0 ? { where: 'bench', index } : { where: 'off' };
}

function updateTeam(board: Board, id: string, change: (piece: TeamPiece) => TeamPiece): Board {
  return { ...board, team: board.team.map(piece => piece.id === id ? change(piece) : piece) };
}
function updateOpponent(board: Board, id: string, change: (piece: Opponent) => Opponent): Board {
  return { ...board, opposition: board.opposition.map(piece => piece.id === id ? change(piece) : piece) };
}

export function move(board: Board, ref: PieceRef, point: Point): Board {
  const to = clampToPool(point);
  if (ref.kind === 'puck') return board.puck.x === to.x && board.puck.y === to.y ? board : { ...board, puck: to };
  if (ref.kind === 'team') return updateTeam(board, ref.id, piece => ({ ...piece, ...to }));
  return updateOpponent(board, ref.id, piece => ({ ...piece, ...to }));
}

export function setDepth(board: Board, ref: PieceRef, depth: Depth): Board {
  if (ref.kind === 'team') return updateTeam(board, ref.id, piece => ({ ...piece, depth }));
  if (ref.kind === 'opponent') return updateOpponent(board, ref.id, piece => ({ ...piece, depth }));
  return board;
}

export function rotate(board: Board, ref: PieceRef, delta: number): Board {
  if (ref.kind === 'team') return updateTeam(board, ref.id, piece => ({ ...piece, facing: normaliseFacing(piece.facing + delta) }));
  if (ref.kind === 'opponent') return updateOpponent(board, ref.id, piece => ({ ...piece, facing: normaliseFacing(piece.facing + delta) }));
  return board;
}

/** Sets a position code. A code held by another piece is exchanged so codes stay unique. */
export function setPosition(board: Board, id: string, position: PositionCode | null): Board {
  const piece = board.team.find(item => item.id === id);
  if (!piece || piece.position === position) return board;
  const holder = position && board.team.find(item => item.position === position && item.id !== id);
  return {
    ...board,
    team: board.team.map(item => item.id === id ? { ...item, position }
      : holder && item.id === holder.id ? { ...item, position: piece.position } : item),
  };
}

/** Picks who plays a piece. A bench or off-board member comes in and the previous player goes to the end of the bench; a member already in the water exchanges places. */
export function assign(board: Board, id: string, memberId: string | null): Board {
  const piece = board.team.find(item => item.id === id);
  if (!piece || piece.memberId === memberId) return board;
  if (memberId !== null && !memberById(board, memberId)) return board;
  const previous = piece.memberId;
  if (memberId === null) {
    return { ...updateTeam(board, id, item => ({ ...item, memberId: null })), bench: previous ? [...board.bench, previous] : board.bench };
  }
  const status = memberStatus(board, memberId);
  if (status.where === 'water') {
    return { ...board, team: board.team.map(item => item.id === id ? { ...item, memberId } : item.id === status.piece.id ? { ...item, memberId: previous } : item) };
  }
  const bench = board.bench.filter(item => item !== memberId);
  return { ...updateTeam(board, id, item => ({ ...item, memberId })), bench: previous ? [...bench, previous] : bench };
}

/** Exchanges two players: water–water swaps members, water–bench substitutes in place, bench–bench reorders. */
export function swap(board: Board, a: Slot, b: Slot): Board {
  if (a.kind === 'bench' && b.kind === 'team') return swap(board, b, a);
  if (a.kind === 'team' && b.kind === 'team') {
    if (a.id === b.id) return board;
    const first = board.team.find(item => item.id === a.id), second = board.team.find(item => item.id === b.id);
    if (!first || !second) return board;
    return { ...board, team: board.team.map(item => item.id === first.id ? { ...item, memberId: second.memberId } : item.id === second.id ? { ...item, memberId: first.memberId } : item) };
  }
  if (a.kind === 'team' && b.kind === 'bench') {
    const piece = board.team.find(item => item.id === a.id);
    const index = board.bench.indexOf(b.memberId);
    if (!piece || index < 0) return board;
    const bench = [...board.bench];
    if (piece.memberId) bench[index] = piece.memberId; else bench.splice(index, 1);
    return { ...updateTeam(board, piece.id, item => ({ ...item, memberId: b.memberId })), bench };
  }
  if (a.kind === 'bench' && b.kind === 'bench') {
    const i = board.bench.indexOf(a.memberId), j = board.bench.indexOf(b.memberId);
    if (i < 0 || j < 0 || i === j) return board;
    const bench = [...board.bench];
    [bench[i], bench[j]] = [bench[j], bench[i]];
    return { ...board, bench };
  }
  return board;
}

export function sendToBench(board: Board, id: string): Board {
  const piece = board.team.find(item => item.id === id);
  if (!piece) return board;
  return { ...board, team: board.team.filter(item => item.id !== id), bench: piece.memberId ? [...board.bench, piece.memberId] : board.bench };
}

/** Takes the piece out of the water; its member leaves the board but stays in the squad. */
export function removePlayer(board: Board, id: string): Board {
  if (!board.team.some(item => item.id === id)) return board;
  return { ...board, team: board.team.filter(item => item.id !== id) };
}

export function returnToBench(board: Board, memberId: string): Board {
  if (!memberById(board, memberId) || memberStatus(board, memberId).where !== 'off') return board;
  return { ...board, bench: [...board.bench, memberId] };
}

export function removeFromBench(board: Board, memberId: string): Board {
  if (!board.bench.includes(memberId)) return board;
  return { ...board, bench: board.bench.filter(item => item !== memberId) };
}

/** A bench member enters the water at a point with no position code. */
export function benchToWater(board: Board, memberId: string, point: Point): [Board, string | null] {
  if (!board.bench.includes(memberId) || board.team.length >= LIMITS.team) return [board, null];
  const [id, next] = nextId(board, 't');
  const piece: TeamPiece = { id, ...clampToPool(point), depth: 'bottom', facing: 0, position: null, memberId };
  return [{ ...next, team: [...next.team, piece], bench: next.bench.filter(item => item !== memberId) }, id];
}

/** A free spot for a new piece: the first candidate not within 45 units of another piece. */
export function freeSpot(board: Board, candidates: Point[]): Point {
  const occupied = [...board.team, ...board.opposition, board.puck];
  return candidates.find(point => occupied.every(item => Math.hypot(item.x - point.x, item.y - point.y) >= 45)) ?? candidates[0];
}
export const TEAM_SPOTS: Point[] = [
  { x: 300, y: 300 }, { x: 300, y: 180 }, { x: 300, y: 420 }, { x: 180, y: 180 }, { x: 180, y: 420 }, { x: 420, y: 140 },
  { x: 420, y: 460 }, { x: 250, y: 520 }, { x: 250, y: 80 }, { x: 120, y: 300 },
];
export const OPPOSITION_SPOTS: Point[] = [
  { x: 620, y: 300 }, { x: 700, y: 220 }, { x: 700, y: 380 }, { x: 800, y: 300 }, { x: 860, y: 190 }, { x: 860, y: 410 },
  { x: 560, y: 160 }, { x: 560, y: 440 },
];

const cleanName = (name: string) => name.replace(/\s+/g, ' ').trim().slice(0, LIMITS.name);
const cleanCap = (cap: string) => cap.trim().slice(0, LIMITS.cap);

export function addMember(board: Board, name?: string): [Board, string | null] {
  if (board.squad.length >= LIMITS.squad) return [board, null];
  const [id, next] = nextId(board, 'm');
  const used = new Set(board.squad.map(item => item.name));
  let number = board.squad.length + 1;
  while (used.has(`Player ${number}`)) number++;
  const member = { id, name: cleanName(name ?? '') || `Player ${number}`, cap: '' };
  return [{ ...next, squad: [...next.squad, member], bench: [...next.bench, id] }, id];
}

export function renameMember(board: Board, id: string, name: string): Board {
  const clean = cleanName(name);
  const member = memberById(board, id);
  if (!member || !clean || member.name === clean) return board;
  return { ...board, squad: board.squad.map(item => item.id === id ? { ...item, name: clean } : item) };
}

export function setCap(board: Board, id: string, cap: string): Board {
  const member = memberById(board, id);
  const clean = cleanCap(cap);
  if (!member || member.cap === clean) return board;
  return { ...board, squad: board.squad.map(item => item.id === id ? { ...item, cap: clean } : item) };
}

/** Deletes a member from the squad; a piece they played stays in the water, unassigned. */
export function deleteMember(board: Board, id: string): Board {
  if (!memberById(board, id)) return board;
  return {
    ...board,
    squad: board.squad.filter(item => item.id !== id),
    bench: board.bench.filter(item => item !== id),
    team: board.team.map(item => item.memberId === id ? { ...item, memberId: null } : item),
  };
}

export function addOpponent(board: Board, point?: Point): [Board, string | null] {
  if (board.opposition.length >= MAX_OPPOSITION) return [board, null];
  const [id, next] = nextId(board, 'o');
  const numbers = new Set(board.opposition.map(item => item.number));
  let number = 1;
  while (numbers.has(number)) number++;
  const spot = clampToPool(point ?? freeSpot(board, OPPOSITION_SPOTS));
  return [{ ...next, opposition: [...next.opposition, { id, number, ...spot, depth: 'bottom', facing: 180 }] }, id];
}

export function removeOpponent(board: Board, id: string): Board {
  if (!board.opposition.some(item => item.id === id)) return board;
  return { ...board, opposition: board.opposition.filter(item => item.id !== id) };
}

export const MIN_ARROW = 12;
export function addArrow(board: Board, style: ArrowStyle, from: Point, to: Point): [Board, string | null] {
  const start = clampToPool(from), end = clampToPool(to);
  if (Math.hypot(end.x - start.x, end.y - start.y) < MIN_ARROW || board.arrows.length >= LIMITS.arrows) return [board, null];
  const [id, next] = nextId(board, 'a');
  return [{ ...next, arrows: [...next.arrows, { id, style, from: start, to: end }] }, id];
}

export function removeArrow(board: Board, id: string): Board {
  if (!board.arrows.some(item => item.id === id)) return board;
  return { ...board, arrows: board.arrows.filter(item => item.id !== id) };
}

export function setArrowStyle(board: Board, id: string, style: ArrowStyle): Board {
  return { ...board, arrows: board.arrows.map(item => item.id === id ? { ...item, style } : item) };
}

export function addStroke(board: Board, points: Point[]): [Board, string | null] {
  const clean = points.map(clampToPool).slice(0, LIMITS.points);
  if (clean.length < 2 || board.strokes.length >= LIMITS.strokes) return [board, null];
  const [id, next] = nextId(board, 's');
  return [{ ...next, strokes: [...next.strokes, { id, points: clean }] }, id];
}

export function erase(board: Board, ids: Iterable<string>): Board {
  const remove = new Set(ids);
  if (!board.arrows.some(item => remove.has(item.id)) && !board.strokes.some(item => remove.has(item.id))) return board;
  return { ...board, arrows: board.arrows.filter(item => !remove.has(item.id)), strokes: board.strokes.filter(item => !remove.has(item.id)) };
}

export function clearDrawings(board: Board): Board {
  if (!board.arrows.length && !board.strokes.length) return board;
  return { ...board, arrows: [], strokes: [] };
}

export function setTitle(board: Board, title: string): Board {
  const clean = title.replace(/\s+/g, ' ').trim().slice(0, LIMITS.title);
  return !clean || clean === board.title ? board : { ...board, title: clean };
}

export function distanceToSegment(point: Point, from: Point, to: Point) {
  const dx = to.x - from.x, dy = to.y - from.y;
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((point.x - from.x) * dx + (point.y - from.y) * dy) / length)) : 0;
  return Math.hypot(point.x - (from.x + t * dx), point.y - (from.y + t * dy));
}

/** Arrows and strokes within `radius` units of a point. */
export function drawingsAt(board: Board, point: Point, radius: number): string[] {
  const hits = board.arrows.filter(item => distanceToSegment(point, item.from, item.to) <= radius).map(item => item.id);
  for (const stroke of board.strokes)
    if (stroke.points.some((p, index) => index > 0 && distanceToSegment(point, stroke.points[index - 1], p) <= radius)) hits.push(stroke.id);
  return hits;
}

// History ------------------------------------------------------------------

export interface History { past: Board[]; present: Board; future: Board[] }
export const HISTORY_LIMIT = 150;
export const startHistory = (board: Board): History => ({ past: [], present: board, future: [] });
export function commit(history: History, next: Board): History {
  if (next === history.present) return history;
  return { past: [...history.past, history.present].slice(-HISTORY_LIMIT), present: next, future: [] };
}
export function undo(history: History): History {
  if (!history.past.length) return history;
  return { past: history.past.slice(0, -1), present: history.past[history.past.length - 1], future: [history.present, ...history.future] };
}
export function redo(history: History): History {
  if (!history.future.length) return history;
  return { past: [...history.past, history.present], present: history.future[0], future: history.future.slice(1) };
}

// Validation ----------------------------------------------------------------

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const isId = (value: unknown): value is string => typeof value === 'string' && /^[a-z][a-z0-9-]{0,23}$/.test(value);
const isNumberIn = (value: unknown, min: number, max: number): value is number => typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max;
const isPoint = (value: unknown): value is Point => isObject(value) && isNumberIn(value.x, 0, POOL.width) && isNumberIn(value.y, 0, POOL.height);
const isDepth = (value: unknown): value is Depth => DEPTHS.includes(value as Depth);
const hasOnly = (value: Record<string, unknown>, keys: string[]) => Object.keys(value).every(key => keys.includes(key)) && keys.every(key => key in value);

/** Returns a board only when every field has the expected shape, range and cross-references. */
export function parseBoard(value: unknown): Board | null {
  if (!isObject(value) || value.version !== 1) return null;
  if (!hasOnly(value, ['version', 'title', 'squad', 'team', 'bench', 'opposition', 'puck', 'arrows', 'strokes', 'seq'])) return null;
  const { title, squad, team, bench, opposition, puck, arrows, strokes, seq } = value;
  if (typeof title !== 'string' || !title.trim() || title.length > LIMITS.title) return null;
  if (!Array.isArray(squad) || squad.length > LIMITS.squad) return null;
  if (!Array.isArray(team) || team.length > LIMITS.team) return null;
  if (!Array.isArray(bench) || bench.length > LIMITS.squad) return null;
  if (!Array.isArray(opposition) || opposition.length > MAX_OPPOSITION) return null;
  if (!Array.isArray(arrows) || arrows.length > LIMITS.arrows) return null;
  if (!Array.isArray(strokes) || strokes.length > LIMITS.strokes) return null;
  if (!isPoint(puck) || !hasOnly(puck as unknown as Record<string, unknown>, ['x', 'y'])) return null;
  if (!isNumberIn(seq, 0, 1e9) || !Number.isInteger(seq)) return null;
  for (const member of squad)
    if (!isObject(member) || !hasOnly(member, ['id', 'name', 'cap']) || !isId(member.id)
      || typeof member.name !== 'string' || !member.name.trim() || member.name.length > LIMITS.name
      || typeof member.cap !== 'string' || member.cap.length > LIMITS.cap) return null;
  for (const piece of team)
    if (!isObject(piece) || !hasOnly(piece, ['id', 'x', 'y', 'depth', 'facing', 'position', 'memberId']) || !isId(piece.id)
      || !isPoint(piece) || !isDepth(piece.depth) || !isNumberIn(piece.facing, 0, 359)
      || !(piece.position === null || POSITION_CODES.includes(piece.position as PositionCode))
      || !(piece.memberId === null || isId(piece.memberId))) return null;
  for (const piece of opposition)
    if (!isObject(piece) || !hasOnly(piece, ['id', 'number', 'x', 'y', 'depth', 'facing']) || !isId(piece.id)
      || !isNumberIn(piece.number, 1, MAX_OPPOSITION) || !Number.isInteger(piece.number)
      || !isPoint(piece) || !isDepth(piece.depth) || !isNumberIn(piece.facing, 0, 359)) return null;
  for (const arrow of arrows)
    if (!isObject(arrow) || !hasOnly(arrow, ['id', 'style', 'from', 'to']) || !isId(arrow.id)
      || !ARROW_STYLES.includes(arrow.style as ArrowStyle) || !isPoint(arrow.from) || !isPoint(arrow.to)) return null;
  for (const stroke of strokes)
    if (!isObject(stroke) || !hasOnly(stroke, ['id', 'points']) || !isId(stroke.id) || !Array.isArray(stroke.points)
      || stroke.points.length < 2 || stroke.points.length > LIMITS.points || !stroke.points.every(isPoint)) return null;
  const memberIds = new Set((squad as Member[]).map(member => member.id));
  const ids = [...memberIds, ...(team as TeamPiece[]).map(p => p.id), ...(opposition as Opponent[]).map(p => p.id),
    ...(arrows as Arrow[]).map(a => a.id), ...(strokes as Stroke[]).map(s => s.id)];
  if (new Set(ids).size !== ids.length) return null;
  const placed = [...(team as TeamPiece[]).map(p => p.memberId).filter((id): id is string => id !== null), ...(bench as unknown[])];
  if (!placed.every(id => typeof id === 'string' && memberIds.has(id)) || new Set(placed).size !== placed.length) return null;
  const codes = (team as TeamPiece[]).map(p => p.position).filter(code => code !== null);
  if (new Set(codes).size !== codes.length) return null;
  const numbers = (opposition as Opponent[]).map(p => p.number);
  if (new Set(numbers).size !== numbers.length) return null;
  return structuredClone(value) as unknown as Board;
}

export function parseBoardJson(text: string): Board | null {
  try {
    return parseBoard(JSON.parse(text));
  } catch {
    return null;
  }
}
export const serialize = (board: Board) => JSON.stringify(board);

export interface SavedBoard { id: string; name: string; savedAt: string; board: Board }
export function parseSavedList(text: string | null): { boards: SavedBoard[]; dropped: number } {
  if (text === null) return { boards: [], dropped: 0 };
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return { boards: [], dropped: 1 };
  }
  if (!Array.isArray(value)) return { boards: [], dropped: 1 };
  const boards: SavedBoard[] = [];
  let dropped = 0;
  for (const item of value.slice(0, 100)) {
    const board = isObject(item) ? parseBoard(item.board) : null;
    if (board && isObject(item) && typeof item.id === 'string' && /^[\w-]{1,40}$/.test(item.id) && typeof item.name === 'string'
      && item.name.trim() && item.name.length <= LIMITS.title && typeof item.savedAt === 'string' && !Number.isNaN(Date.parse(item.savedAt))
      && !boards.some(saved => saved.id === item.id)) boards.push({ id: item.id, name: item.name, savedAt: item.savedAt, board });
    else dropped++;
  }
  dropped += Math.max(0, value.length - 100);
  return { boards, dropped };
}
