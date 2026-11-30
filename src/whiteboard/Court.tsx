// Original SVG court, swimmer glyphs and legend for the coach whiteboard.
// Every shape is a simple primitive with presentation attributes inline, so the
// same markup can be serialised for the PNG export.
import { useEffect, useState, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactNode, type Ref } from 'react';
import { badgeOffset, placeCaptions, textWidth, type CaptionItem, type CaptionLine } from './labels';
import {
  BENCH_BOXES, POOL, POSITION_NAMES, KEY_ORDER, DEFAULT_KEY, STRIKE_TITLE, ARROW_NAMES, memberById,
  type Arrow, type ArrowStyle, type Board, type Depth, type Point, type TeamPiece, type Opponent, type Member,
} from './state';

export const COLORS = { bottom: '#111719', midwater: '#8F85BD', surface: '#7B4FE0', opposition: '#2E9E44' } as const;
const LINE = '#7A858C';
const PUCK = '#D7263D';
const PEN = '#0B6FA4';
const FONT = 'Archivo, Helvetica, Arial, sans-serif';
export const BADGE: Record<Depth, string> = { bottom: 'B', midwater: 'M', surface: 'S' };
export const DEPTH_PHRASE: Record<Depth, string> = { bottom: 'at the bottom', midwater: 'midwater', surface: 'on the surface' };
export const DEPTH_LABEL: Record<Depth, string> = { bottom: 'Bottom', midwater: 'Midwater', surface: 'Surface' };
const DIRECTIONS = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'];
export const facingName = (degrees: number) => DIRECTIONS[Math.round(degrees / 45) % 8];

export type Layout = 'landscape' | 'portrait';
type Box = { x: number; y: number; width: number; height: number };
export const VIEWBOX: Record<Layout, Box> = {
  landscape: { x: -30, y: -80, width: 1450, height: 782 },
  portrait: { x: -15, y: -80, width: 1030, height: 1000 },
};
/** The drawing without the legend (court, bench, title and attack arrow). */
export const COURT_VIEWBOX: Record<Layout, Box> = {
  landscape: { x: -30, y: -80, width: 1060, height: 782 },
  portrait: { x: -15, y: -80, width: 1030, height: 782 },
};
export const viewBoxFor = (layout: Layout, legend: boolean) => (legend ? VIEWBOX : COURT_VIEWBOX)[layout];
/** Legend rows: one column beside the court in landscape, three columns under it in portrait. */
function legendRow(layout: Layout, index: number): Point {
  if (layout === 'landscape') return { x: 0, y: 30 + index * 60 };
  return index < 4 ? { x: 0, y: 30 + index * 44 } : { x: 370, y: 30 + (index - 4) * 44 };
}
const LEGEND: Record<Layout, { symbols: Point; key: Point; keyRow: number; size: number }> = {
  landscape: { symbols: { x: 1050, y: 10 }, key: { x: 1050, y: 450 }, keyRow: 34, size: 22 },
  portrait: { symbols: { x: 0, y: 716 }, key: { x: 705, y: 716 }, keyRow: 30, size: 20 },
};

const SELECT = '#1A8FD6';
/** Pool and bench fills: caption masks use the colour they sit on, so lines never show through text (D-10). */
export const POOL_FILL = '#F4FAFD';
const BENCH_FILL = '#FFFFFF';
const round1 = (value: number) => Math.round(value * 10) / 10;
/** Rendered text width in court units, measured with the court font; falls back to an estimate. */
let measureContext: CanvasRenderingContext2D | null | undefined;
function measure(text: string, size: number, weight: number, fallback: number) {
  if (measureContext === undefined) measureContext = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
  if (!measureContext) return fallback;
  measureContext.font = `${weight} ${size}px ${FONT}`;
  return measureContext.measureText(text).width;
}
/** Re-renders once web fonts are ready so caption masks are measured with the real font. */
function useFontsReady() {
  const [, setReady] = useState(0);
  useEffect(() => { let live = true; document.fonts?.ready.then(() => { if (live) setReady(n => n + 1); }); return () => { live = false; }; }, []);
}
const MASK_PAD = 2;
const POOL_INTERIOR = { x1: 4, y1: 4, x2: 996, y2: 596 };
/** The pool rectangle grown by half the outline's width: the outline band's outer edge. */
const POOL_OUTER = { x1: -4, y1: -4, x2: 1004, y2: 604 };
const shortName = (name: string) => name.length > 14 ? name.slice(0, 13) + '…' : name;
/** A bench name: long names are shortened to 14 characters and squeezed to the slot width. */
function BenchName({ name, width, size }: { name: string; width: number; size: number }) {
  const shown = shortName(name);
  const squeeze = shown.length * size * 0.56 > width;
  const shownWidth = squeeze ? width : measure(shown, size, 500, shown.length * size * 0.56 + 6);
  return <><rect data-part="caption-mask" shapeRendering="crispEdges" x={round1(-shownWidth / 2 - MASK_PAD)} y={round1(38 - size * 0.96 - MASK_PAD / 2)} width={round1(shownWidth + 2 * MASK_PAD)} height={round1(size * 1.2 + 1.5 * MASK_PAD)} fill={BENCH_FILL} />
  <text data-part="name" y="38" textAnchor="middle" fontFamily={FONT} fontSize={round1(size)} fontWeight={500} fill="#111719"
    textLength={squeeze ? round1(width) : undefined} lengthAdjust={squeeze ? 'spacingAndGlyphs' : undefined}>{shown}</text></>;
}

export type Selection =
  | { kind: 'team' | 'opponent' | 'bench' | 'arrow'; id: string }
  | { kind: 'puck' };

export function teamName(board: Board, piece: TeamPiece) {
  const member = memberById(board, piece.memberId);
  return `${piece.position ?? 'No position'}, ${member?.name ?? 'unassigned'}, ${DEPTH_PHRASE[piece.depth]}, facing ${facingName(piece.facing)}`;
}
export const opponentName = (piece: Opponent) => `Opposition player ${piece.number}, ${DEPTH_PHRASE[piece.depth]}, facing ${facingName(piece.facing)}`;
export const benchName = (member: Member) => `${member.name}${member.cap ? ` (cap ${member.cap})` : ''}, on the bench`;
export const arrowName = (board: Board, arrow: Arrow) =>
  `${ARROW_NAMES[arrow.style]} arrow ${board.arrows.filter(item => item.style === arrow.style).indexOf(arrow) + 1}`;

/** Top-down swimmer: fins, body line, arms, head and stick, facing +x. */
function Swimmer({ color, facing = 0, scale = 1 }: { color: string; facing?: number; scale?: number }) {
  const width = 3.2;
  return <g data-part="glyph" data-rotation={facing} transform={`rotate(${facing}) scale(${scale})`}>
    <polyline data-part="fins" points="-40,-9 -28,0 -40,9" fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
    <line data-part="body" x1="-28" y1="0" x2="8" y2="0" stroke={color} strokeWidth={width} strokeLinecap="round" />
    <polyline data-part="arms" points="18,-10 8,0 18,10" fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
    <circle data-part="head" cx="22" cy="0" r="7" fill={color} />
    <path data-part="stick" d="M16 13 H33 V4" fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
  </g>;
}

const badgeAt = badgeOffset;

function Badge({ depth, color, x = -52, y = 0 }: { depth: Depth; color: string; x?: number; y?: number }) {
  return <g data-part="badge" transform={`translate(${x} ${y})`}>
    <circle r="10" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
    <text y="4.5" textAnchor="middle" fontFamily={FONT} fontSize="13" fontWeight="700" fill="#111719">{BADGE[depth]}</text>
  </g>;
}

export const ARROW_STROKE: Record<ArrowStyle, { width: number; dash?: string }> = {
  play: { width: 7 },
  'swim-flick': { width: 3, dash: '12 5 2 5 2 5' },
  flick: { width: 3, dash: '2 5' },
};

function ArrowShape({ arrow, markerId, color = '#111719', part = 'arrow' }: { arrow: Pick<Arrow, 'style' | 'from' | 'to'>; markerId: string; color?: string; part?: string }) {
  const stroke = ARROW_STROKE[arrow.style];
  return <line data-part={part} data-style={arrow.style} x1={arrow.from.x} y1={arrow.from.y} x2={arrow.to.x} y2={arrow.to.y}
    stroke={color} strokeWidth={stroke.width} strokeDasharray={stroke.dash} strokeLinecap="butt"
    markerEnd={`url(#${markerId}-${arrow.style === 'play' ? 'solid' : 'open'})`} />;
}

function benchSlots(board: Board) {
  const members = board.bench.map(id => memberById(board, id)).filter((member): member is Member => !!member);
  const perBox = Math.max(1, Math.ceil(members.length / 2));
  return members.map((member, index) => {
    const box = BENCH_BOXES[index < perBox ? 0 : 1];
    const slot = index < perBox ? index : index - perBox;
    const width = box.width / perBox;
    return { member, x: box.x + width * (slot + 0.5), y: box.y + 28, width, height: box.height };
  });
}
export const benchPositions = (board: Board) => new Map(benchSlots(board).map(slot => [slot.member.id, { x: slot.x, y: slot.y }]));

export interface TextSizes { name: number; label: number; showNames: boolean }
export interface CourtProps {
  board: Board;
  layout: Layout;
  legend: boolean;
  text: TextSizes;
  hitRadius: number;
  selection: Selection | null;
  markerId: string;
  svgRef?: Ref<SVGSVGElement>;
  preview?: { arrow?: Pick<Arrow, 'style' | 'from' | 'to'>; stroke?: Point[]; tapStart?: Point; ghost?: Point };
  hidden?: Set<string>;
  dragging?: string | null;
  onPointerDown?: (event: PointerEvent<SVGSVGElement>) => void;
  onPointerMove?: (event: PointerEvent<SVGSVGElement>) => void;
  onPointerUp?: (event: PointerEvent<SVGSVGElement>) => void;
  onPointerCancel?: (event: PointerEvent<SVGSVGElement>) => void;
  onPieceKey?: (selection: Selection, event: KeyboardEvent<SVGGElement>) => void;
  /** The item that has keyboard focus (its id, or 'puck'); only its focus ring shows (D-12). */
  focusKey?: string | null;
  onPieceFocus?: (key: string | null) => void;
}

const isSelected = (selection: Selection | null, kind: Selection['kind'], id?: string) =>
  !!selection && selection.kind === kind && (kind === 'puck' || ('id' in selection && selection.id === id));

export function Court(props: CourtProps) {
  useFontsReady();
  const { board, layout, hitRadius, selection, markerId, preview, hidden, text } = props;
  const box = viewBoxFor(layout, props.legend);
  const captionLines = (piece: TeamPiece): CaptionLine[] => {
    const member = memberById(board, piece.memberId);
    return [
      ...(piece.position ? [{ text: piece.position, size: text.label, bold: true }] : []),
      ...(text.showNames && member ? [{ text: shortName(member.name), size: text.name }] : []),
    ];
  };
  const captionItems: CaptionItem[] = [
    ...board.team.map(piece => ({ id: piece.id, x: piece.x, y: piece.y, facing: piece.facing, lines: captionLines(piece) })),
    ...board.opposition.map(piece => ({ id: piece.id, x: piece.x, y: piece.y, facing: piece.facing, lines: [{ text: `O${piece.number}`, size: text.label * 0.9, bold: true }] })),
  ];
  const captions = placeCaptions(captionItems, [{ kind: 'circle', c: board.puck, r: 12 }]);
  /**
   * A caption line's background (D-10, D-12): pool blue inside the pool interior (4 units in from the pool
   * rectangle), white (the canvas colour) for any part outside it, which leaves a white gap in the grey outline.
   */
  const maskRects = (item: { x: number; y: number }, x: number, y: number, width: number, height: number) => {
    const x1 = item.x + x, y1 = item.y + y, x2 = x1 + width, y2 = y1 + height;
    const inside = x1 >= POOL_INTERIOR.x1 && y1 >= POOL_INTERIOR.y1 && x2 <= POOL_INTERIOR.x2 && y2 <= POOL_INTERIOR.y2;
    const ix1 = Math.max(x1, POOL_INTERIOR.x1), iy1 = Math.max(y1, POOL_INTERIOR.y1), ix2 = Math.min(x2, POOL_INTERIOR.x2), iy2 = Math.min(y2, POOL_INTERIOR.y2);
    // The white part covers only the outline band, never the canvas beyond it (the title stays whole).
    const ox1 = Math.max(x1, POOL_OUTER.x1), oy1 = Math.max(y1, POOL_OUTER.y1), ox2 = Math.min(x2, POOL_OUTER.x2), oy2 = Math.min(y2, POOL_OUTER.y2);
    return <>
      {!inside && ox2 > ox1 && oy2 > oy1 && <rect data-part="caption-mask-outer" x={round1(ox1 - item.x)} y={round1(oy1 - item.y)} width={round1(ox2 - ox1)} height={round1(oy2 - oy1)} fill={BENCH_FILL} shapeRendering="crispEdges" />}
      {ix2 > ix1 && iy2 > iy1 && <rect data-part="caption-mask" x={round1(ix1 - item.x)} y={round1(iy1 - item.y)} width={round1(ix2 - ix1)} height={round1(iy2 - iy1)} fill={POOL_FILL} shapeRendering="crispEdges" />}
    </>;
  };
  const caption = (item: { id: string; x: number; y: number }, lines: CaptionLine[], color: string) => {
    const place = captions.get(item.id);
    if (!place || !lines.length) return null;
    let y = place.top - item.y;
    // The position label takes the line nearest the swimmer.
    const ordered = place.top + place.height / 2 < item.y ? [...lines].reverse() : lines;
    return <g data-part="caption" data-caption-for={item.id}>{ordered.map(line => {
      y += line.size * 1.2;
      // A label shifts toward its swimmer within the caption box.
      const half = textWidth(line) / 2, left = place.cx - place.width / 2 + half, right = place.cx + place.width / 2 - half;
      const x = line.bold ? Math.min(right, Math.max(left, item.x)) : place.cx;
      const width = measure(line.text, line.size, line.bold ? 700 : 500, textWidth(line)), top = y - line.size * 1.2;
      return <g key={line.text + line.size}>
        {maskRects(item, x - item.x - width / 2 - MASK_PAD, top - MASK_PAD / 2, width + 2 * MASK_PAD, line.size * 1.2 + 1.5 * MASK_PAD)}
        <text data-part={line.bold ? 'label' : 'name'} x={round1(x - item.x)} y={round1(y - line.size * 0.24)}
          textAnchor="middle" fontFamily={FONT} fontSize={round1(line.size)} fontWeight={line.bold ? 700 : 500} fill={line.bold ? color : '#33495C'}>{line.text}</text>
      </g>;
    })}</g>;
  };
  const legend = LEGEND[layout];
  // The key lists the codes in use (the owner example's six when none are), squeezed to fit up to ten lines.
  const used = new Set(board.team.map(piece => piece.position));
  const keyCodes = used.size && [...used].some(code => code) ? KEY_ORDER.filter(code => used.has(code)) : DEFAULT_KEY;
  const keyRow = keyCodes.length > 6 ? legend.keyRow * 6 / keyCodes.length : legend.keyRow;
  const key = (sel: Selection) => (event: KeyboardEvent<SVGGElement>) => props.onPieceKey?.(sel, event);
  // Selection: a soft blue capsule hugging the swimmer and its badge, turned with it.
  const ring = (on: boolean, facing = 0) => on
    ? <rect className="wb-ui wb-selected" x={-66} y={-16} width={108} height={32} rx={16} transform={`rotate(${facing})`}
        fill={SELECT} fillOpacity="0.18" stroke={SELECT} strokeWidth="3" />
    : null;
  const focusRing = <circle className="wb-focus" r={hitRadius * 0.95} fill="none" stroke="#C59617" strokeWidth="4" />;
  const focusProps = (id: string) => ({
    onFocus: (event: FocusEvent<SVGGElement>) => props.onPieceFocus?.(event.currentTarget.matches(':focus-visible') ? id : null),
    onBlur: () => props.onPieceFocus?.(null),
  });
  /** One ring group per item in the top layer: its focus ring, and its selection mark while selected (D-12). */
  const ringGroup = (id: string, selected: boolean, children: ReactNode, transform?: string) =>
    <g key={id} data-ring-for={id} data-focused={props.focusKey === id && !selected} transform={transform}>{children}</g>;
  return <svg ref={props.svgRef} className="wb-court" data-layout={layout}
    viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`} preserveAspectRatio="xMidYMid meet"
    role="group" aria-label={`Court: ${board.title}. Drag pieces, or focus a piece with Tab and move it with the arrow keys.`}
    onPointerDown={props.onPointerDown} onPointerMove={props.onPointerMove} onPointerUp={props.onPointerUp} onPointerCancel={props.onPointerCancel}
    onContextMenu={event => event.preventDefault()}>
    <defs>
      <marker id={`${markerId}-solid`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" markerUnits="strokeWidth" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" fill="#111719" />
      </marker>
      <marker id={`${markerId}-open`} viewBox="0 0 12 12" refX="9" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto">
        <polyline points="2,1 10,6 2,11" fill="none" stroke="#111719" strokeWidth="2.4" />
      </marker>
    </defs>
    <rect data-part="canvas" x={box.x} y={box.y} width={box.width} height={box.height} fill="#FFFFFF" />
    <text data-part="title" x="500" y="-48" textAnchor="middle" fontFamily={FONT} fontSize="34" fontWeight="600" fill="#0C2A52">{board.title}</text>
    <text data-part="scale-note" x="1000" y="-14" textAnchor="end" fontFamily={FONT} fontSize="15" fill="#43596C">{board.title === STRIKE_TITLE ? 'Not to scale · default board drawn after the owner-supplied example' : 'Not to scale'}</text>
    <g data-part="attack-arrow">
      <text x="12" y="-58" fontFamily={FONT} fontSize="15" fontWeight="700" letterSpacing="1.5" fill="#43596C">ATTACK</text>
      <line x1="12" y1="-40" x2="200" y2="-40" stroke="#111719" strokeWidth="7" />
      <polygon data-part="attack-head" points="198,-52 224,-40 198,-28" fill="#111719" />
    </g>
    <g data-part="court">
      <rect data-part="pool" x="0" y="0" width={POOL.width} height={POOL.height} fill={POOL_FILL} stroke={LINE} strokeWidth="8" />
      <rect data-part="inner" x="200" y="80" width="600" height="440" fill="none" stroke="#C9D2D8" strokeWidth="1.5" />
      <line data-part="centre-line" x1="500" y1="4" x2="500" y2="596" stroke={LINE} strokeWidth="2" strokeDasharray="2 4" />
      <line data-part="goal-line" x1="14" y1="300" x2="986" y2="300" stroke={LINE} strokeWidth="2" strokeDasharray="2 4" />
      <path data-part="goal-arc" data-side="left" d="M0 178 A122 122 0 0 1 0 422" fill="none" stroke={LINE} strokeWidth="5" />
      <path data-part="goal-arc" data-side="right" d="M1000 178 A122 122 0 0 0 1000 422" fill="none" stroke={LINE} strokeWidth="5" />
      <path data-part="dashed-arc" data-side="left" d="M0 62 A238 238 0 0 1 0 538" fill="none" stroke={LINE} strokeWidth="5" strokeDasharray="14 9" />
      <path data-part="dashed-arc" data-side="right" d="M1000 62 A238 238 0 0 0 1000 538" fill="none" stroke={LINE} strokeWidth="5" strokeDasharray="14 9" />
      <rect data-part="goal" data-side="left" x="0" y="240" width="14" height="120" fill={LINE} />
      <rect data-part="goal" data-side="right" x="986" y="240" width="14" height="120" fill={LINE} />
      {BENCH_BOXES.map((bench, index) => <rect key={index} data-part="bench-box" x={bench.x} y={bench.y} width={bench.width} height={bench.height} fill={BENCH_FILL} stroke={LINE} strokeWidth="6" />)}
      <text x="500" y="660" textAnchor="middle" fontFamily={FONT} fontSize="15" fontWeight="700" letterSpacing="1.5" fill="#43596C">BENCH</text>
    </g>
    <g data-part="strokes">
      {board.strokes.filter(stroke => !hidden?.has(stroke.id)).map(stroke => <polyline key={stroke.id} data-kind="stroke" data-id={stroke.id}
        points={stroke.points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={PEN} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />)}
    </g>
    <g data-part="arrows">
      {board.arrows.filter(arrow => !hidden?.has(arrow.id)).map(arrow => {
        const sel: Selection = { kind: 'arrow', id: arrow.id };
        const selected = isSelected(selection, 'arrow', arrow.id);
        return <g key={arrow.id} className="wb-piece wb-arrow" data-kind="arrow" data-id={arrow.id} data-style={arrow.style} data-selected={selected}
          data-x1={arrow.from.x} data-y1={arrow.from.y} data-x2={arrow.to.x} data-y2={arrow.to.y}
          role="button" tabIndex={0} aria-pressed={selected} aria-label={arrowName(board, arrow)} onKeyDown={key(sel)} {...focusProps(arrow.id)}>
          <line data-part="hit" x1={arrow.from.x} y1={arrow.from.y} x2={arrow.to.x} y2={arrow.to.y} stroke="transparent" strokeWidth={hitRadius * 2} strokeLinecap="round" />
          <ArrowShape arrow={arrow} markerId={markerId} />
        </g>;
      })}
    </g>
    {board.team.map(piece => {
      const sel: Selection = { kind: 'team', id: piece.id };
      const selected = isSelected(selection, 'team', piece.id);
      const member = memberById(board, piece.memberId);
      const color = COLORS[piece.depth];
      return <g key={piece.id} className="wb-piece" data-kind="team" data-id={piece.id} data-position={piece.position ?? ''}
        data-member={member?.name ?? ''} data-member-id={piece.memberId ?? ''} data-depth={piece.depth} data-facing={piece.facing}
        data-x={piece.x} data-y={piece.y} data-selected={selected} data-dragging={props.dragging === piece.id}
        transform={`translate(${piece.x} ${piece.y})`} role="button" tabIndex={0} aria-pressed={selected}
        aria-label={teamName(board, piece)} onKeyDown={key(sel)} {...focusProps(piece.id)}>
        <circle data-part="hit" r={hitRadius} fill="transparent" />
        <Swimmer color={color} facing={piece.facing} />
        <Badge depth={piece.depth} color={color} {...badgeAt(piece.facing)} />
        {caption(piece, captionLines(piece), '#111719')}
      </g>;
    })}
    {board.opposition.map(piece => {
      const sel: Selection = { kind: 'opponent', id: piece.id };
      const selected = isSelected(selection, 'opponent', piece.id);
      return <g key={piece.id} className="wb-piece" data-kind="opponent" data-id={piece.id} data-number={piece.number} data-depth={piece.depth}
        data-facing={piece.facing} data-x={piece.x} data-y={piece.y} data-selected={selected} data-dragging={props.dragging === piece.id}
        transform={`translate(${piece.x} ${piece.y})`} role="button" tabIndex={0} aria-pressed={selected}
        aria-label={opponentName(piece)} onKeyDown={key(sel)} {...focusProps(piece.id)}>
        <circle data-part="hit" r={hitRadius} fill="transparent" />
        <Swimmer color={COLORS.opposition} facing={piece.facing} />
        <Badge depth={piece.depth} color={COLORS.opposition} {...badgeAt(piece.facing)} />
        {caption(piece, [{ text: `O${piece.number}`, size: text.label * 0.9, bold: true }], '#1F6B2E')}
      </g>;
    })}
    <g className="wb-piece" data-kind="puck" data-x={board.puck.x} data-y={board.puck.y} data-selected={isSelected(selection, 'puck')}
      data-dragging={props.dragging === 'puck'} transform={`translate(${board.puck.x} ${board.puck.y})`} role="button" tabIndex={0}
      aria-pressed={isSelected(selection, 'puck')} aria-label="Puck" onKeyDown={key({ kind: 'puck' })} {...focusProps('puck')}>
      <circle data-part="hit" r={hitRadius} fill="transparent" />
      <circle data-part="puck" r="8" fill={PUCK} />
    </g>
    {benchSlots(board).map(({ member, x, y, width, height }) => {
      const sel: Selection = { kind: 'bench', id: member.id };
      const selected = isSelected(selection, 'bench', member.id);
      return <g key={member.id} className="wb-piece" data-kind="bench" data-member-id={member.id} data-member={member.name}
        data-selected={selected} data-dragging={props.dragging === member.id} transform={`translate(${x} ${y})`}
        role="button" tabIndex={0} aria-pressed={selected} aria-label={benchName(member)} onKeyDown={key(sel)} {...focusProps(member.id)}>
        <rect data-part="hit" x={-Math.max(width, hitRadius * 2) / 2} y={-Math.max(height, hitRadius * 2) / 2 + 10} width={Math.max(width, hitRadius * 2)} height={Math.max(height, hitRadius * 2)} fill="transparent" />
        <Swimmer color={COLORS.bottom} scale={0.6} />
        {text.showNames && <BenchName name={member.name} width={width - 8} size={text.name} />}
      </g>;
    })}
    {preview?.stroke && preview.stroke.length > 1 && <polyline className="wb-ui" points={preview.stroke.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={PEN} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
    {preview?.arrow && <g className="wb-ui" opacity=".75"><ArrowShape arrow={preview.arrow} markerId={markerId} part="arrow-preview" /></g>}
    {preview?.ghost && <g className="wb-ui" data-part="ghost" opacity=".55" transform={`translate(${preview.ghost.x} ${preview.ghost.y})`}><Swimmer color={COLORS.bottom} /></g>}
    {preview?.tapStart && <circle className="wb-ui" data-part="arrow-start" cx={preview.tapStart.x} cy={preview.tapStart.y} r="8" fill="#1AA7E6" />}
    <g data-part="piece-marks" pointerEvents="none">
      {board.team.map(piece => { const selected = isSelected(selection, 'team', piece.id);
        return ringGroup(piece.id, selected, <>{ring(selected, piece.facing)}{focusRing}</>, `translate(${piece.x} ${piece.y})`); })}
      {board.opposition.map(piece => { const selected = isSelected(selection, 'opponent', piece.id);
        return ringGroup(piece.id, selected, <>{ring(selected, piece.facing)}{focusRing}</>, `translate(${piece.x} ${piece.y})`); })}
      {ringGroup('puck', isSelected(selection, 'puck'), <>
        {isSelected(selection, 'puck') && <circle className="wb-ui wb-selected" r="18" fill={SELECT} fillOpacity="0.18" stroke={SELECT} strokeWidth="3" />}
        <circle className="wb-focus" r={hitRadius * 0.7} fill="none" stroke="#C59617" strokeWidth="4" />
      </>, `translate(${board.puck.x} ${board.puck.y})`)}
      {benchSlots(board).map(({ member, x, y, width, height }) => { const selected = isSelected(selection, 'bench', member.id);
        return ringGroup(member.id, selected, <>
          {selected && <rect className="wb-ui wb-selected" x={-width / 2 + 4} y={-24} width={width - 8} height={height - 8} rx="10" fill={SELECT} fillOpacity="0.18" stroke={SELECT} strokeWidth="3" />}
          <rect className="wb-focus" x={-width / 2 + 2} y={-26} width={width - 4} height={height - 4} fill="none" stroke="#C59617" strokeWidth="4" />
        </>, `translate(${x} ${y})`); })}
      {board.arrows.filter(arrow => !hidden?.has(arrow.id)).map(arrow => { const selected = isSelected(selection, 'arrow', arrow.id);
        return ringGroup(arrow.id, selected, <>
          {selected && <line className="wb-ui" data-part="arrow-selection" x1={arrow.from.x} y1={arrow.from.y} x2={arrow.to.x} y2={arrow.to.y} stroke="#1AA7E6" strokeOpacity=".35" strokeWidth="18" strokeLinecap="round" />}
          <line className="wb-focus" x1={arrow.from.x} y1={arrow.from.y} x2={arrow.to.x} y2={arrow.to.y} stroke="#C59617" strokeOpacity=".55" strokeWidth="22" strokeLinecap="round" />
        </>); })}
    </g>
    <g data-part="legend" fontFamily={FONT} display={props.legend ? undefined : 'none'}>
      <g data-part="legend-symbols" transform={`translate(${legend.symbols.x} ${legend.symbols.y})`}>
        {([
          ['Opposition player', <g key="o" transform="translate(58 0)"><Swimmer color={COLORS.opposition} scale={0.85} /></g>, COLORS.opposition],
          ['Player on the surface', <g key="s" transform="translate(58 0)"><Swimmer color={COLORS.surface} scale={0.85} /><Badge depth="surface" color={COLORS.surface} x={-48} y={0} /></g>, COLORS.surface],
          ['Player midwater', <g key="m" transform="translate(58 0)"><Swimmer color={COLORS.midwater} scale={0.85} /><Badge depth="midwater" color={COLORS.midwater} x={-48} y={0} /></g>, COLORS.midwater],
          ['Player at the bottom', <g key="b" transform="translate(58 0)"><Swimmer color={COLORS.bottom} scale={0.85} /><Badge depth="bottom" color={COLORS.bottom} x={-48} y={0} /></g>, COLORS.bottom],
          ...(['play', 'swim-flick', 'flick'] as ArrowStyle[]).map(style => [ARROW_NAMES[style], <ArrowShape key={style} arrow={{ style, from: { x: 10, y: 0 }, to: { x: 92, y: 0 } }} markerId={markerId} part="legend-arrow" />, style] as const),
        ] as const).map(([label, symbol, tag], index) => <g key={label} data-legend-row={label} data-legend-tag={tag} transform={`translate(${legendRow(layout, index).x} ${legendRow(layout, index).y})`}>
          {symbol}
          <text data-part="legend-label" x="116" y="8" fontSize={legend.size} fill="#111719">{label}</text>
        </g>)}
      </g>
      <g data-part="legend-key" transform={`translate(${legend.key.x} ${legend.key.y})`}>
        {keyCodes.map((code, index) =>
          <text key={code} data-key-line={code} x="0" y={30 + index * keyRow} fontSize={legend.size} fill="#111719">{code} = {POSITION_NAMES[code]}</text>)}
      </g>
    </g>
  </svg>;
}
