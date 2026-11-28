// Original SVG court, swimmer glyphs and legend for the coach whiteboard.
// Every shape is a simple primitive with presentation attributes inline, so the
// same markup can be serialised for the PNG export.
import type { KeyboardEvent, PointerEvent, Ref } from 'react';
import {
  BENCH_BOXES, POOL, POSITION_NAMES, ARROW_NAMES, memberById,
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
export const VIEWBOX: Record<Layout, { x: number; y: number; width: number; height: number }> = {
  landscape: { x: -30, y: -90, width: 1450, height: 800 },
  portrait: { x: -30, y: -90, width: 1060, height: 1130 },
};
const LEGEND: Record<Layout, { symbols: Point; key: Point; row: number; keyRow: number }> = {
  landscape: { symbols: { x: 1050, y: 10 }, key: { x: 1050, y: 450 }, row: 60, keyRow: 34 },
  portrait: { symbols: { x: 0, y: 745 }, key: { x: 600, y: 745 }, row: 40, keyRow: 40 },
};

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

/** Badge position behind the fins, kept upright whatever the facing. */
const badgeAt = (facing: number) => {
  const angle = facing * Math.PI / 180;
  return { x: Math.round(-52 * Math.cos(angle)), y: Math.round(-52 * Math.sin(angle)) };
};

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

export interface CourtProps {
  board: Board;
  layout: Layout;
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
}

const isSelected = (selection: Selection | null, kind: Selection['kind'], id?: string) =>
  !!selection && selection.kind === kind && (kind === 'puck' || ('id' in selection && selection.id === id));

export function Court(props: CourtProps) {
  const { board, layout, hitRadius, selection, markerId, preview, hidden } = props;
  const box = VIEWBOX[layout];
  const legend = LEGEND[layout];
  const key = (sel: Selection) => (event: KeyboardEvent<SVGGElement>) => props.onPieceKey?.(sel, event);
  const ring = (on: boolean) => on ? <circle className="wb-ui wb-selected" r={hitRadius * 0.82} fill="none" stroke="#1AA7E6" strokeWidth="3" strokeDasharray="6 5" /> : null;
  const focusRing = <circle className="wb-focus" r={hitRadius * 0.95} fill="none" stroke="#C59617" strokeWidth="4" />;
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
    <g data-part="attack-arrow">
      <text x="12" y="-68" fontFamily={FONT} fontSize="15" fontWeight="700" letterSpacing="1.5" fill="#43596C">ATTACK</text>
      <line x1="12" y1="-46" x2="200" y2="-46" stroke="#111719" strokeWidth="7" />
      <polygon data-part="attack-head" points="198,-58 224,-46 198,-34" fill="#111719" />
    </g>
    <g data-part="court">
      <rect data-part="pool" x="0" y="0" width={POOL.width} height={POOL.height} fill="#F4FAFD" stroke={LINE} strokeWidth="8" />
      <rect data-part="inner" x="200" y="80" width="600" height="440" fill="none" stroke="#C9D2D8" strokeWidth="1.5" />
      <line data-part="centre-line" x1="500" y1="4" x2="500" y2="596" stroke={LINE} strokeWidth="2" strokeDasharray="2 4" />
      <line data-part="goal-line" x1="14" y1="300" x2="986" y2="300" stroke={LINE} strokeWidth="2" strokeDasharray="2 4" />
      <path data-part="goal-arc" data-side="left" d="M0 178 A122 122 0 0 1 0 422" fill="none" stroke={LINE} strokeWidth="5" />
      <path data-part="goal-arc" data-side="right" d="M1000 178 A122 122 0 0 0 1000 422" fill="none" stroke={LINE} strokeWidth="5" />
      <path data-part="dashed-arc" data-side="left" d="M0 62 A238 238 0 0 1 0 538" fill="none" stroke={LINE} strokeWidth="5" strokeDasharray="14 9" />
      <path data-part="dashed-arc" data-side="right" d="M1000 62 A238 238 0 0 0 1000 538" fill="none" stroke={LINE} strokeWidth="5" strokeDasharray="14 9" />
      <rect data-part="goal" data-side="left" x="0" y="240" width="14" height="120" fill={LINE} />
      <rect data-part="goal" data-side="right" x="986" y="240" width="14" height="120" fill={LINE} />
      {BENCH_BOXES.map((bench, index) => <rect key={index} data-part="bench-box" x={bench.x} y={bench.y} width={bench.width} height={bench.height} fill="#FFFFFF" stroke={LINE} strokeWidth="6" />)}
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
          role="button" tabIndex={0} aria-pressed={selected} aria-label={arrowName(board, arrow)} onKeyDown={key(sel)}>
          <line data-part="hit" x1={arrow.from.x} y1={arrow.from.y} x2={arrow.to.x} y2={arrow.to.y} stroke="transparent" strokeWidth={hitRadius * 2} strokeLinecap="round" />
          {selected && <line className="wb-ui" x1={arrow.from.x} y1={arrow.from.y} x2={arrow.to.x} y2={arrow.to.y} stroke="#1AA7E6" strokeOpacity=".35" strokeWidth="18" strokeLinecap="round" />}
          <line className="wb-focus" x1={arrow.from.x} y1={arrow.from.y} x2={arrow.to.x} y2={arrow.to.y} stroke="#C59617" strokeOpacity=".55" strokeWidth="22" strokeLinecap="round" />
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
        aria-label={teamName(board, piece)} onKeyDown={key(sel)}>
        <circle data-part="hit" r={hitRadius} fill="transparent" />
        {ring(selected)}{focusRing}
        <Swimmer color={color} facing={piece.facing} />
        <Badge depth={piece.depth} color={color} {...badgeAt(piece.facing)} />
        {piece.position && <text data-part="label" y="-20" textAnchor="middle" fontFamily={FONT} fontSize="24" fontWeight="700" fill="#111719">{piece.position}</text>}
        {member && <text data-part="name" y="31" textAnchor="middle" fontFamily={FONT} fontSize="13" fill="#43596C">{member.name.length > 14 ? member.name.slice(0, 13) + '…' : member.name}</text>}
      </g>;
    })}
    {board.opposition.map(piece => {
      const sel: Selection = { kind: 'opponent', id: piece.id };
      const selected = isSelected(selection, 'opponent', piece.id);
      return <g key={piece.id} className="wb-piece" data-kind="opponent" data-id={piece.id} data-number={piece.number} data-depth={piece.depth}
        data-facing={piece.facing} data-x={piece.x} data-y={piece.y} data-selected={selected} data-dragging={props.dragging === piece.id}
        transform={`translate(${piece.x} ${piece.y})`} role="button" tabIndex={0} aria-pressed={selected}
        aria-label={opponentName(piece)} onKeyDown={key(sel)}>
        <circle data-part="hit" r={hitRadius} fill="transparent" />
        {ring(selected)}{focusRing}
        <Swimmer color={COLORS.opposition} facing={piece.facing} />
        <Badge depth={piece.depth} color={COLORS.opposition} {...badgeAt(piece.facing)} />
        <text data-part="label" y="-20" textAnchor="middle" fontFamily={FONT} fontSize="22" fontWeight="700" fill="#1F6B2E">O{piece.number}</text>
      </g>;
    })}
    <g className="wb-piece" data-kind="puck" data-x={board.puck.x} data-y={board.puck.y} data-selected={isSelected(selection, 'puck')}
      data-dragging={props.dragging === 'puck'} transform={`translate(${board.puck.x} ${board.puck.y})`} role="button" tabIndex={0}
      aria-pressed={isSelected(selection, 'puck')} aria-label="Puck" onKeyDown={key({ kind: 'puck' })}>
      <circle data-part="hit" r={hitRadius * 0.75} fill="transparent" />
      {ring(isSelected(selection, 'puck'))}
      <circle className="wb-focus" r={hitRadius * 0.7} fill="none" stroke="#C59617" strokeWidth="4" />
      <circle data-part="puck" r="8" fill={PUCK} />
    </g>
    {benchSlots(board).map(({ member, x, y, width, height }) => {
      const sel: Selection = { kind: 'bench', id: member.id };
      const selected = isSelected(selection, 'bench', member.id);
      return <g key={member.id} className="wb-piece" data-kind="bench" data-member-id={member.id} data-member={member.name}
        data-selected={selected} data-dragging={props.dragging === member.id} transform={`translate(${x} ${y})`}
        role="button" tabIndex={0} aria-pressed={selected} aria-label={benchName(member)} onKeyDown={key(sel)}>
        <rect data-part="hit" x={-Math.max(width, hitRadius * 2) / 2} y={-Math.max(height, hitRadius * 2) / 2 + 10} width={Math.max(width, hitRadius * 2)} height={Math.max(height, hitRadius * 2)} fill="transparent" />
        {selected && <rect className="wb-ui wb-selected" x={-width / 2 + 4} y={-24} width={width - 8} height={height - 8} fill="none" stroke="#1AA7E6" strokeWidth="3" strokeDasharray="6 5" />}
        <rect className="wb-focus" x={-width / 2 + 2} y={-26} width={width - 4} height={height - 4} fill="none" stroke="#C59617" strokeWidth="4" />
        <Swimmer color={COLORS.bottom} scale={0.6} />
        <text y="34" textAnchor="middle" fontFamily={FONT} fontSize="14" fill="#111719">{member.name.length > 11 ? member.name.slice(0, 10) + '…' : member.name}</text>
      </g>;
    })}
    {preview?.stroke && preview.stroke.length > 1 && <polyline className="wb-ui" points={preview.stroke.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={PEN} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
    {preview?.arrow && <g className="wb-ui" opacity=".75"><ArrowShape arrow={preview.arrow} markerId={markerId} part="arrow-preview" /></g>}
    {preview?.ghost && <g className="wb-ui" data-part="ghost" opacity=".55" transform={`translate(${preview.ghost.x} ${preview.ghost.y})`}><Swimmer color={COLORS.bottom} /></g>}
    {preview?.tapStart && <circle className="wb-ui" data-part="arrow-start" cx={preview.tapStart.x} cy={preview.tapStart.y} r="8" fill="#1AA7E6" />}
    <g data-part="legend" fontFamily={FONT}>
      <g data-part="legend-symbols" transform={`translate(${legend.symbols.x} ${legend.symbols.y})`}>
        {([
          ['Opposition player', <g key="o" transform="translate(58 0)"><Swimmer color={COLORS.opposition} scale={0.85} /></g>, COLORS.opposition],
          ['Player on the surface', <g key="s" transform="translate(58 0)"><Swimmer color={COLORS.surface} scale={0.85} /><Badge depth="surface" color={COLORS.surface} x={-48} y={0} /></g>, COLORS.surface],
          ['Player midwater', <g key="m" transform="translate(58 0)"><Swimmer color={COLORS.midwater} scale={0.85} /><Badge depth="midwater" color={COLORS.midwater} x={-48} y={0} /></g>, COLORS.midwater],
          ['Player at the bottom', <g key="b" transform="translate(58 0)"><Swimmer color={COLORS.bottom} scale={0.85} /><Badge depth="bottom" color={COLORS.bottom} x={-48} y={0} /></g>, COLORS.bottom],
          ...(['play', 'swim-flick', 'flick'] as ArrowStyle[]).map(style => [ARROW_NAMES[style], <ArrowShape key={style} arrow={{ style, from: { x: 10, y: 0 }, to: { x: 92, y: 0 } }} markerId={markerId} part="legend-arrow" />, style] as const),
        ] as const).map(([label, symbol, tag], index) => <g key={label} data-legend-row={label} data-legend-tag={tag} transform={`translate(0 ${30 + index * legend.row})`}>
          {symbol}
          <text data-part="legend-label" x="116" y="8" fontSize="22" fill="#111719">{label}</text>
        </g>)}
      </g>
      <g data-part="legend-key" transform={`translate(${legend.key.x} ${legend.key.y})`}>
        {(['F', 'MM', 'BR', 'BL', 'ML', 'MR'] as const).map((code, index) =>
          <text key={code} data-key-line={code} x="0" y={30 + index * legend.keyRow} fontSize="22" fill="#111719">{code} = {POSITION_NAMES[code]}</text>)}
      </g>
    </g>
  </svg>;
}
