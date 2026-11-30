import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import {
  ArrowLeftRight, Armchair, Check, LayoutGrid, Ellipsis, List, Crosshair, Eraser, FolderOpen, ImageDown, LogOut, Maximize, Minimize, MousePointer2,
  MoveUpRight, Pencil, Plus, Redo2, RotateCcw, RotateCw, Save, Trash2, Undo2, UserMinus, UserPlus, Users, X,
} from 'lucide-react';
import {
  ARROW_NAMES, ARROW_STYLES, DEPTHS, MAX_OPPOSITION, MIN_ARROW, POSITION_CODES, POSITION_NAMES, TEAM_SPOTS,
  addArrow, addMember, addOpponent, addStroke, assign, benchBoxAt, benchToWater, blank, clampToPool, clearDrawings, commit,
  deleteMember, distanceToSegment, drawingsAt, erase, freeSpot, inPool, memberById, memberStatus, move, redo, removeArrow,
  removeFromBench, removeOpponent, removePlayer, renameMember, reset, returnToBench, rotate, sendToBench, setCap, setDepth,
  setPosition, setTitle, startHistory, strikeBoard, swap, undo,
  type ArrowStyle, type Board, type History, type PieceRef, type Point, type PositionCode, type SavedBoard, type Slot,
} from './state';
import { readCurrent, readFormations, readSaved, writeCurrent, writeFormations, writeSaved } from './storage';
import { LIBRARY, SOURCE_NAMES, applyFormation, formationNameProblem, layoutOf, type Formation, type FormationPiece, type SavedFormation } from './formations';
import { BADGE, COLORS, Court, DEPTH_LABEL, viewBoxFor, arrowName, benchPositions, facingName, type Layout, type Selection } from './Court';
import { downloadPng } from './export';
import './whiteboard.css';

type Tool = 'select' | 'arrow' | 'pen' | 'eraser';
type Pending = { type: 'swap'; from: Slot } | { type: 'place'; target: Selection } | null;
type Gesture =
  | { type: 'drag'; pointerId: number; target: Selection; startX: number; startY: number; offset: Point; moved: boolean; point: Point; pointer: Point }
  | { type: 'arrow'; pointerId: number; from: Point; to: Point; startX: number; startY: number; moved: boolean }
  | { type: 'pen'; pointerId: number; points: Point[] }
  | { type: 'erase'; pointerId: number; ids: Set<string> };

const SAVE_FAILED = 'Could not save on this device.';
const pieceRef = (selection: Selection): PieceRef | null =>
  selection.kind === 'puck' ? { kind: 'puck' } : selection.kind === 'team' || selection.kind === 'opponent' ? { kind: selection.kind, id: selection.id } : null;
const pieceSelector = (selection: Selection) => selection.kind === 'puck' ? '[data-kind="puck"]'
  : selection.kind === 'bench' ? `[data-kind="bench"][data-member-id="${selection.id}"]` : `[data-kind="${selection.kind}"][data-id="${selection.id}"]`;

function initialState() {
  const current = readCurrent();
  const saved = readSaved();
  const formations = readFormations();
  const notices: string[] = [];
  if (current.corrupt) notices.push('The board kept on this device could not be read, so the whiteboard started from 1-3-2 Strike.');
  if (saved.dropped) notices.push(`${saved.dropped} saved board${saved.dropped === 1 ? '' : 's'} could not be read and ${saved.dropped === 1 ? 'was' : 'were'} skipped.`);
  if (formations.dropped) notices.push(`${formations.dropped} saved formation${formations.dropped === 1 ? '' : 's'} could not be read and ${formations.dropped === 1 ? 'was' : 'were'} skipped.`);
  // If a saved list could not be read, never write it: that would overwrite entries the page cannot see.
  return { history: startHistory(current.board ?? strikeBoard()), saved: saved.boards, savedReadable: saved.available,
    formations: formations.formations, formationsReadable: formations.available, notice: notices.join(' ') || null };
}

export default function Whiteboard() {
  const [initial] = useState(initialState);
  const [history, setHistory] = useState<History>(initial.history);
  const board = history.present;
  const [saved, setSaved] = useState<SavedBoard[]>(initial.saved);
  const [myFormations, setMyFormations] = useState<SavedFormation[]>(initial.formations);
  const [notice, setNotice] = useState<string | null>(initial.notice);
  const [kept, setKept] = useState(true);
  const [tool, setTool] = useState<Tool>('select');
  const [arrowStyle, setArrowStyle] = useState<ArrowStyle>('play');
  const [selection, setSelection] = useState<Selection | null>(null);
  const [pending, setPending] = useState<Pending>(null);
  const [tapStart, setTapStart] = useState<Point | null>(null);
  const [dialog, setDialog] = useState<'squad' | 'boards' | 'formations' | null>(null);
  const [presenting, setPresenting] = useState(false);
  const [layout, setLayout] = useState<Layout>('landscape');
  const [arrange, setArrange] = useState<'side' | 'top'>('top');
  const [legend, setLegend] = useState(true);
  const [hintSeen, setHintSeen] = useState(false);
  const [more, setMore] = useState(false);
  // The item with keyboard focus; only its focus ring shows (D-12).
  const [focusKey, setFocusKey] = useState<string | null>(null);
  const moreButton = useRef<HTMLButtonElement>(null);
  const formationsButton = useRef<HTMLButtonElement | null>(null);
  const morePanel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!more) return;
    morePanel.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
    const close = (event: globalThis.KeyboardEvent) => { if (event.key === 'Escape') { setMore(false); moreButton.current?.focus(); } };
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [more]);
  useEffect(() => { if (selection || tool !== 'select') setHintSeen(true); }, [selection, tool]);
  const [scale, setScale] = useState(0.6);
  const [transient, setTransient] = useState<{ id: string; point: Point } | null>(null);
  const [preview, setPreview] = useState<{ arrow?: { style: ArrowStyle; from: Point; to: Point }; stroke?: Point[]; ghost?: Point }>({});
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const gesture = useRef<Gesture | null>(null);
  const fullscreen = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const measureBar = useRef<HTMLDivElement>(null);
  const [barHeight, setBarHeight] = useState(52);
  const sample = useMemo(() => strikeBoard(), []);
  // Reserve the height the team controls need, so selecting never resizes the court.
  useLayoutEffect(() => {
    const element = measureBar.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setBarHeight(Math.ceil(element.getBoundingClientRect().height)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const svg = useRef<SVGSVGElement>(null);
  const markerId = 'wb' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const hitRadius = Math.max(30, 22 / scale + 1);
  // Text keeps a readable on-screen size: names at least 12.5 px, labels larger.
  const nameUnits = Math.max(18, (presenting ? 14.5 : 12.5) / scale);
  const text = { name: nameUnits, label: Math.max(nameUnits * 1.45, 10.5 / scale, 26), showNames: nameUnits <= 30 };

  // History changes run synchronously against the latest state so that a
  // handler can read the id a change created.
  const latest = useRef(history);
  useEffect(() => { latest.current = history; }, [history]);
  const setHistoryNow = useCallback((change: (current: History) => History) => {
    const next = change(latest.current);
    latest.current = next;
    setHistory(next);
  }, []);
  const apply = useCallback((change: (board: Board) => Board) => setHistoryNow(current => commit(current, change(current.present))), [setHistoryNow]);
  const applyWith = useCallback(<T,>(change: (board: Board) => [Board, T]): T => {
    let value!: T;
    setHistoryNow(current => { const [next, result] = change(current.present); value = result; return commit(current, next); });
    return value;
  }, [setHistoryNow]);

  useEffect(() => { setKept(writeCurrent(board)); }, [board]);

  // Drop a selection whose piece no longer exists (after undo, delete or load).
  useEffect(() => {
    if (!selection) return;
    const exists = selection.kind === 'puck' || (selection.kind === 'team' ? board.team.some(p => p.id === selection.id)
      : selection.kind === 'opponent' ? board.opposition.some(p => p.id === selection.id)
        : selection.kind === 'arrow' ? board.arrows.some(a => a.id === selection.id) : board.bench.includes(selection.id));
    if (!exists) { setSelection(null); setPending(null); }
  }, [board, selection]);

  // Route chrome: hide the footer, collapse the wiki navigation, size to the viewport.
  useLayoutEffect(() => {
    document.documentElement.classList.add('wb-route');
    return () => document.documentElement.classList.remove('wb-route', 'wb-presenting');
  }, []);
  useLayoutEffect(() => { document.documentElement.classList.toggle('wb-presenting', presenting); }, [presenting]);
  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const fit = () => {
      const wide = innerWidth >= 700;
      if (!wide) element.style.height = '';
      else {
        const top = element.getBoundingClientRect().top + scrollY;
        element.style.height = Math.max(300, Math.floor(innerHeight - top)) + 'px';
      }
      const { width, height } = element.getBoundingClientRect();
      setArrange(wide && width / Math.max(1, height) > 1.2 ? 'side' : 'top');
    };
    fit();
    addEventListener('resize', fit);
    // The site header, wiki bar and breadcrumbs above the board can change height.
    const observer = new ResizeObserver(fit);
    for (const selector of ['header', '.atlas-bar', '.wk-sidebar', '.wk-crumbs']) {
      const chrome = document.querySelector(selector);
      if (chrome) observer.observe(chrome);
    }
    return () => { removeEventListener('resize', fit); observer.disconnect(); };
  }, [presenting]);
  useLayoutEffect(() => {
    const element = stage.current;
    if (!element) return;
    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width) return;
      const fitScale = (name: Layout) => {
        const box = viewBoxFor(name, legend);
        return Math.min(width / box.width, innerWidth < 700 ? Infinity : height / box.height);
      };
      const next: Layout = innerWidth < 700 ? 'portrait' : fitScale('landscape') >= fitScale('portrait') ? 'landscape' : 'portrait';
      setLayout(next);
      setScale(fitScale(next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [legend]);

  const exitPresentation = useCallback(() => {
    setPresenting(false);
    if (fullscreen.current) {
      fullscreen.current = false;
      try {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
      } catch { /* Full screen is optional. */ }
    }
  }, []);
  const startPresentation = () => {
    setPresenting(true);
    const element = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
    try {
      if (element.requestFullscreen) element.requestFullscreen().then(() => { fullscreen.current = true; }, () => undefined);
      else if (element.webkitRequestFullscreen) { element.webkitRequestFullscreen(); fullscreen.current = true; }
    } catch { /* Presentation still hides the site chrome without full screen. */ }
  };
  useEffect(() => {
    const change = () => { if (!document.fullscreenElement && fullscreen.current) { fullscreen.current = false; setPresenting(false); } };
    document.addEventListener('fullscreenchange', change);
    return () => document.removeEventListener('fullscreenchange', change);
  }, []);

  const focusPiece = useCallback((target: Selection) => {
    requestAnimationFrame(() => svg.current?.querySelector<SVGGElement>(pieceSelector(target))?.focus({ preventScroll: true }));
  }, []);

  // Keyboard shortcuts for history and leaving modes.
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (dialog) return;
      const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z' && !typing) {
        event.preventDefault();
        setHistoryNow(current => event.shiftKey ? redo(current) : undo(current));
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'y' && !typing) {
        event.preventDefault();
        setHistoryNow(redo);
      } else if (event.key === 'Escape') {
        if (pending || tapStart) { setPending(null); setTapStart(null); }
        else if (presenting) exitPresentation();
        else if (selection) setSelection(null);
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [dialog, pending, tapStart, presenting, selection, exitPresentation, setHistoryNow]);

  const toCourt = (event: { clientX: number; clientY: number }): Point => {
    const matrix = svg.current?.getScreenCTM();
    if (!matrix) return { x: 0, y: 0 };
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    return { x: point.x, y: point.y };
  };

  const benchSpots = useMemo(() => benchPositions(board), [board]);
  const hitTest = (point: Point): Selection | null => {
    const candidates: [Selection, number][] = [];
    for (const piece of board.team) candidates.push([{ kind: 'team', id: piece.id }, Math.hypot(piece.x - point.x, piece.y - point.y)]);
    for (const piece of board.opposition) candidates.push([{ kind: 'opponent', id: piece.id }, Math.hypot(piece.x - point.x, piece.y - point.y)]);
    candidates.push([{ kind: 'puck' }, Math.hypot(board.puck.x - point.x, board.puck.y - point.y) / 0.75]);
    for (const [id, spot] of benchSpots) candidates.push([{ kind: 'bench', id }, Math.hypot(spot.x - point.x, spot.y - point.y)]);
    const best = candidates.filter(([, distance]) => distance <= hitRadius).sort((a, b) => a[1] - b[1])[0];
    if (best) return best[0];
    const arrow = board.arrows.map(item => [item, distanceToSegment(point, item.from, item.to)] as const)
      .filter(([, distance]) => distance <= hitRadius).sort((a, b) => a[1] - b[1])[0];
    return arrow ? { kind: 'arrow', id: arrow[0].id } : null;
  };

  const slotOf = (target: Selection): Slot | null => target.kind === 'team' ? { kind: 'team', id: target.id }
    : target.kind === 'bench' ? { kind: 'bench', memberId: target.id } : null;

  const completeSwap = (from: Slot, target: Selection) => {
    const to = slotOf(target);
    if (!to || (from.kind === to.kind && (from.kind === 'team' ? from.id === (to as { id: string }).id : from.memberId === (to as { memberId: string }).memberId))) return false;
    apply(current => swap(current, from, to));
    setPending(null);
    const teamId = from.kind === 'team' ? from.id : to.kind === 'team' ? to.id : null;
    setSelection(teamId ? { kind: 'team', id: teamId } : null);
    return true;
  };

  const placeAt = (point: Point, target: Selection) => {
    if (!inPool(point)) return;
    if (target.kind === 'bench') {
      const created = applyWith(current => benchToWater(current, target.id, point));
      if (created) { setSelection({ kind: 'team', id: created }); focusPiece({ kind: 'team', id: created }); }
    } else {
      const ref = pieceRef(target);
      if (ref) apply(current => move(current, ref, point));
    }
    setPending(null);
  };

  const onPointerDown = (event: PointerEvent<SVGSVGElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (gesture.current) return;
    const point = toCourt(event);
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* Capture is unavailable for synthetic pointers. */ }
    if (event.pointerType === 'mouse') event.preventDefault();
    const base = { pointerId: event.pointerId };
    if (tool === 'arrow') {
      gesture.current = { type: 'arrow', ...base, from: point, to: point, startX: event.clientX, startY: event.clientY, moved: false };
      return;
    }
    if (tool === 'pen') {
      gesture.current = { type: 'pen', ...base, points: [clampToPool(point)] };
      return;
    }
    if (tool === 'eraser') {
      const ids = new Set(drawingsAt(board, point, hitRadius * 0.6));
      gesture.current = { type: 'erase', ...base, ids };
      setHidden(new Set(ids));
      return;
    }
    if (pending?.type === 'place') { placeAt(point, pending.target); return; }
    const hit = hitTest(point);
    if (pending?.type === 'swap') {
      if (hit) completeSwap(pending.from, hit);
      return;
    }
    if (!hit) {
      setSelection(null);
      // A tap on empty water with the Move tool drops keyboard focus, so no ring lingers (D-12).
      if (inPool(point)) {
        const active = document.activeElement;
        if (active instanceof SVGElement && active.closest('.wb-court')) active.blur();
        setFocusKey(null);
      }
      return;
    }
    setSelection(hit);
    focusPiece(hit);
    if (hit.kind === 'arrow') return;
    const origin = hit.kind === 'team' ? board.team.find(p => p.id === hit.id)!
      : hit.kind === 'opponent' ? board.opposition.find(p => p.id === hit.id)!
        : hit.kind === 'puck' ? board.puck : benchSpots.get(hit.id)!;
    gesture.current = {
      type: 'drag', ...base, target: hit, startX: event.clientX, startY: event.clientY,
      offset: { x: point.x - origin.x, y: point.y - origin.y }, moved: false, point: { x: origin.x, y: origin.y }, pointer: point,
    };
  };

  const dragKey = (target: Selection) => target.kind === 'puck' ? 'puck' : target.id;
  const onPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const point = toCourt(event);
    if (current.type === 'drag') {
      if (!current.moved && Math.hypot(event.clientX - current.startX, event.clientY - current.startY) > 4) current.moved = true;
      if (!current.moved) return;
      const raw = { x: point.x - current.offset.x, y: point.y - current.offset.y };
      current.pointer = point;
      current.point = current.target.kind === 'bench' ? raw : clampToPool(raw);
      if (current.target.kind === 'bench') setPreview({ ghost: current.point });
      else setTransient({ id: dragKey(current.target), point: current.point });
    } else if (current.type === 'arrow') {
      current.to = point;
      if (!current.moved && Math.hypot(event.clientX - current.startX, event.clientY - current.startY) > 6) current.moved = true;
      if (current.moved) setPreview({ arrow: { style: arrowStyle, from: clampToPool(current.from), to: clampToPool(point) } });
    } else if (current.type === 'pen') {
      const last = current.points[current.points.length - 1];
      const next = clampToPool(point);
      if (Math.hypot(next.x - last.x, next.y - last.y) >= 3) {
        current.points.push(next);
        setPreview({ stroke: [...current.points] });
      }
    } else {
      for (const id of drawingsAt(board, point, hitRadius * 0.6)) current.ids.add(id);
      setHidden(new Set(current.ids));
    }
  };

  const endGesture = () => {
    gesture.current = null;
    setTransient(null);
    setPreview({});
    setHidden(new Set());
  };

  const onPointerUp = (event: PointerEvent<SVGSVGElement>) => {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const point = toCourt(event);
    if (current.type === 'drag' && current.moved) {
      const target = current.target;
      // The release point is authoritative; intermediate moves may be coalesced.
      const raw = { x: point.x - current.offset.x, y: point.y - current.offset.y };
      current.point = target.kind === 'bench' ? raw : clampToPool(raw);
      if (target.kind === 'team' && benchBoxAt(point) >= 0) {
        const memberId = board.team.find(p => p.id === target.id)?.memberId;
        apply(b => sendToBench(b, target.id));
        setSelection(memberId ? { kind: 'bench', id: memberId } : null);
      } else if (target.kind === 'bench') {
        const piece = board.team.map(p => [p, Math.hypot(p.x - point.x, p.y - point.y)] as const)
          .filter(([, distance]) => distance <= hitRadius).sort((a, b) => a[1] - b[1])[0]?.[0];
        if (piece) {
          apply(b => swap(b, { kind: 'team', id: piece.id }, { kind: 'bench', memberId: target.id }));
          setSelection({ kind: 'team', id: piece.id });
        } else if (inPool(current.point)) {
          placeAt(current.point, target);
        }
      } else {
        const ref = pieceRef(target);
        if (ref) apply(b => move(b, ref, current.point));
      }
    } else if (current.type === 'arrow') {
      if (current.moved && Math.hypot(point.x - current.from.x, point.y - current.from.y) >= MIN_ARROW) {
        apply(b => addArrow(b, arrowStyle, current.from, point)[0]);
        setTapStart(null);
      } else if (tapStart) {
        apply(b => addArrow(b, arrowStyle, tapStart, point)[0]);
        setTapStart(null);
      } else if (inPool(point)) setTapStart(clampToPool(point));
    } else if (current.type === 'pen') {
      apply(b => addStroke(b, current.points)[0]);
    } else if (current.type === 'erase') {
      for (const id of drawingsAt(board, point, hitRadius * 0.6)) current.ids.add(id);
      if (current.ids.size) apply(b => erase(b, current.ids));
    }
    endGesture();
  };

  const onPieceKey = (target: Selection, event: KeyboardEvent<SVGGElement>) => {
    const steps: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const step = steps[event.key];
    const ref = pieceRef(target);
    if (step && ref) {
      event.preventDefault();
      const distance = event.shiftKey ? 50 : 10;
      const origin = ref.kind === 'puck' ? board.puck : ref.kind === 'team' ? board.team.find(p => p.id === ref.id) : board.opposition.find(p => p.id === ref.id);
      if (origin) apply(b => move(b, ref, { x: origin.x + step[0] * distance, y: origin.y + step[1] * distance }));
      setSelection(target);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (pending?.type === 'swap') completeSwap(pending.from, target);
      else setSelection(target);
    } else if ((event.key === 'Delete' || event.key === 'Backspace') && target.kind === 'arrow') {
      event.preventDefault();
      apply(b => removeArrow(b, target.id));
      setSelection(null);
    }
  };

  const chooseTool = (next: Tool) => {
    setTool(next);
    setPending(null);
    setTapStart(null);
    if (next !== 'select') setSelection(null);
  };

  const addOpposition = () => {
    const created = applyWith(addOpponent);
    if (created) { setTool('select'); setSelection({ kind: 'opponent', id: created }); }
  };

  const onExport = async () => {
    if (!svg.current) return;
    try {
      await downloadPng(svg.current, board.title);
    } catch {
      setNotice('The image could not be created in this browser.');
    }
  };

  const displayBoard = useMemo<Board>(() => {
    if (!transient) return board;
    if (transient.id === 'puck') return { ...board, puck: transient.point };
    return {
      ...board,
      team: board.team.map(p => p.id === transient.id ? { ...p, ...transient.point } : p),
      opposition: board.opposition.map(p => p.id === transient.id ? { ...p, ...transient.point } : p),
    };
  }, [board, transient]);

  const dragging = transient?.id ?? (preview.ghost && gesture.current?.type === 'drag' ? dragKey(gesture.current.target) : null);
  const selectedName = selection ? describe(board, selection) : '';

  const clearAll = () => { apply(clearDrawings); setSelection(s => s?.kind === 'arrow' ? null : s); };
  const noDrawings = !board.arrows.length && !board.strokes.length;
  return <div ref={root} className="wb" data-presenting={presenting} data-arrange={arrange} data-more={more}
    style={{ '--wb-bar-min': barHeight + 'px' } as CSSProperties}>
    <div className="wb-head">
      <h1>Coach whiteboard</h1>
      <div ref={morePanel} id="wb-more-panel" className="wb-actions" role="toolbar" aria-label="Board actions">
        <ToolButton className="wb-phone-only" icon={<Trash2 />} label="Clear drawings" disabled={noDrawings} onClick={clearAll} />
        <ToolButton icon={<Users />} label="Squad" onClick={() => setDialog('squad')} />
        <ToolButton icon={<LayoutGrid />} label="Formations" onClick={event => { formationsButton.current = event.currentTarget; setDialog('formations'); }} />
        <ToolButton icon={<FolderOpen />} label="Boards" onClick={() => setDialog('boards')} />
        <ToolButton icon={<List />} label="Legend" pressed={legend} onClick={() => setLegend(value => !value)} />
        <ToolButton icon={<ImageDown />} label="Export image" onClick={onExport} />
        {presenting
          ? <ToolButton icon={<Minimize />} label="Exit presentation" onClick={exitPresentation} />
          : <ToolButton icon={<Maximize />} label="Present" onClick={startPresentation} />}
      </div>
    </div>
    <div className="wb-rail" role="toolbar" aria-label="Drawing tools">
      <ToolButton icon={<MousePointer2 />} label="Move" pressed={tool === 'select'} onClick={() => chooseTool('select')} />
      <ToolButton icon={<MoveUpRight />} label="Arrow" pressed={tool === 'arrow'} onClick={() => chooseTool('arrow')} />
      <ToolButton icon={<Pencil />} label="Pen" pressed={tool === 'pen'} onClick={() => chooseTool('pen')} />
      <ToolButton icon={<Eraser />} label="Eraser" pressed={tool === 'eraser'} onClick={() => chooseTool('eraser')} />
      <ToolButton icon={<Undo2 />} label="Undo" disabled={!history.past.length} onClick={() => setHistoryNow(undo)} />
      <ToolButton icon={<Redo2 />} label="Redo" disabled={!history.future.length} onClick={() => setHistoryNow(redo)} />
      <ToolButton className="wb-wide-only" icon={<Trash2 />} label="Clear drawings" disabled={noDrawings} onClick={clearAll} />
      <ToolButton icon={<UserPlus />} label={`Add opposition ${board.opposition.length}/${MAX_OPPOSITION}`} disabled={board.opposition.length >= MAX_OPPOSITION} onClick={addOpposition} />
      <button ref={moreButton} type="button" className="wb-btn wb-more" aria-label="More" title="More" aria-expanded={more} aria-controls="wb-more-panel" onClick={() => setMore(value => !value)}><Ellipsis /></button>
    </div>
    <div className="wb-bar" aria-label="Selection controls" role="toolbar">
      {pending?.type === 'swap' ? <>
        <span className="wb-hint" role="status">Tap the player to swap with {selectedName || 'the selected player'}, or focus one and press Enter.</span>
        <button className="wb-btn" onClick={() => setPending(null)}><X /> Cancel</button>
      </> : pending?.type === 'place' ? <>
        <span className="wb-hint" role="status">Tap the pool where {describe(board, pending.target)} should go.</span>
        {pending.target.kind === 'bench' && <button className="wb-btn" onClick={() => {
          const target = pending.target as { kind: 'bench'; id: string };
          placeAt(freeSpot(board, TEAM_SPOTS), target);
        }}><Crosshair /> Place at a free spot</button>}
        <button className="wb-btn" onClick={() => setPending(null)}><X /> Cancel</button>
      </> : tool !== 'select' ? <ToolHint tool={tool} arrowStyle={arrowStyle} setArrowStyle={setArrowStyle} tapStart={!!tapStart} />
        : selection ? <SelectionControls board={board} selection={selection} apply={apply} applyWith={applyWith}
          onSelect={setSelection} onPending={setPending} focusPiece={focusPiece} onDone={() => setSelection(null)} />
          : <span className="wb-hint" data-hint={hintSeen ? undefined : 'first-use'}>{hintSeen ? 'Nothing selected.' : 'Tap a player to edit it, or drag it to move.'}{kept ? '' : ' This board is not being kept on this device.'}</span>}
    </div>
    <div ref={measureBar} className="wb-bar wb-bar-measure" aria-hidden="true" inert>
      <SelectionControls board={sample} selection={{ kind: 'team', id: sample.team[0].id }} apply={() => undefined} applyWith={() => undefined as never}
        onSelect={() => undefined} onPending={() => undefined} focusPiece={() => undefined} onDone={() => undefined} />
    </div>
    <div ref={stage} className="wb-stage" style={{ '--wb-aspect': `${viewBoxFor(layout, legend).width} / ${viewBoxFor(layout, legend).height}` } as CSSProperties}>
      {notice && <p className="wb-notice" role="status">{notice}<button className="wb-icon" aria-label="Dismiss message" onClick={() => setNotice(null)}><X /></button></p>}
      <Court board={displayBoard} layout={layout} legend={legend} text={text} hitRadius={hitRadius} selection={selection} markerId={markerId} svgRef={svg}
        preview={{ ...preview, tapStart: tapStart ?? undefined }} hidden={hidden} dragging={dragging}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={endGesture} onPieceKey={onPieceKey}
        focusKey={focusKey} onPieceFocus={setFocusKey} />
    </div>
    {dialog === 'squad' && <SquadDialog board={board} apply={apply} onClose={() => setDialog(null)}
      onSelect={target => { setDialog(null); setTool('select'); setSelection(target); focusPiece(target); }} />}
    {dialog === 'boards' && <BoardsDialog board={board} saved={saved} onClose={() => setDialog(null)}
      onSave={name => {
        if (!initial.savedReadable) return SAVE_FAILED;
        const titled = setTitle(board, name);
        const entry: SavedBoard = { id: 'b' + Date.now().toString(36), name: name.trim(), savedAt: new Date().toISOString(), board: titled };
        const next = [entry, ...saved.filter(item => item.name !== entry.name)];
        if (!writeSaved(next)) return SAVE_FAILED;
        if (titled !== board) apply(() => titled);
        setSaved(next);
        return `Saved “${entry.name}” on this device.`;
      }}
      onLoad={entry => { apply(() => structuredClone(entry.board)); setSelection(null); setDialog(null); }}
      onDelete={entry => {
        if (!initial.savedReadable) return SAVE_FAILED;
        const next = saved.filter(item => item.id !== entry.id);
        if (!writeSaved(next)) return SAVE_FAILED;
        setSaved(next);
        return `Deleted “${entry.name}”.`;
      }}
      onReset={() => { apply(reset); setSelection(null); setDialog(null); }}
      onBlank={() => { apply(blank); setSelection(null); setDialog(null); }} />}
    {dialog === 'formations' && <FormationsDialog board={board} mine={myFormations} readable={initial.formationsReadable}
      onClose={() => {
        setDialog(null);
        // Focus goes back to the control that opened the dialog, or to More when that control is folded away.
        requestAnimationFrame(() => {
          const opener = formationsButton.current;
          if (opener?.isConnected && opener.offsetParent !== null) opener.focus(); else moreButton.current?.focus();
        });
      }}
      onUse={formation => { apply(current => applyFormation(current, formation)); setSelection(null); setDialog(null); }}
      onSave={name => {
        const problem = formationNameProblem(name);
        if (problem) return problem;
        if (!initial.formationsReadable) return SAVE_FAILED;
        const entry: SavedFormation = { id: 'f' + Date.now().toString(36), name: name.trim(), savedAt: new Date().toISOString(), pieces: layoutOf(board) };
        const next = [entry, ...myFormations.filter(item => item.name !== entry.name)];
        if (!writeFormations(next)) return SAVE_FAILED;
        setMyFormations(next);
        return `Saved formation “${entry.name}” on this device.`;
      }}
      onDelete={entry => {
        if (!initial.formationsReadable) return SAVE_FAILED;
        const next = myFormations.filter(item => item.id !== entry.id);
        if (!writeFormations(next)) return SAVE_FAILED;
        setMyFormations(next);
        return `Deleted formation “${entry.name}”.`;
      }}
      onBlank={() => { apply(blank); setSelection(null); setDialog(null); }} />}
  </div>;
}

function describe(board: Board, selection: Selection) {
  if (selection.kind === 'puck') return 'the puck';
  if (selection.kind === 'team') {
    const piece = board.team.find(p => p.id === selection.id);
    if (!piece) return '';
    const member = memberById(board, piece.memberId);
    return [piece.position, member?.name].filter(Boolean).join(' · ') || 'this player';
  }
  if (selection.kind === 'opponent') {
    const piece = board.opposition.find(p => p.id === selection.id);
    return piece ? `O${piece.number}` : '';
  }
  if (selection.kind === 'bench') return memberById(board, selection.id)?.name ?? '';
  const arrow = board.arrows.find(a => a.id === selection.id);
  return arrow ? arrowName(board, arrow) : '';
}

function ToolButton({ icon, label, pressed, disabled, onClick, className }: { icon: ReactNode; label: string; pressed?: boolean; disabled?: boolean; onClick: (event: MouseEvent<HTMLButtonElement>) => void; className?: string }) {
  return <button type="button" className={className ? `wb-btn ${className}` : 'wb-btn'} aria-label={label} title={label} aria-pressed={pressed} disabled={disabled} onClick={onClick}>{icon}<span className="wb-label">{label}</span></button>;
}

function ToolHint({ tool, arrowStyle, setArrowStyle, tapStart }: { tool: Tool; arrowStyle: ArrowStyle; setArrowStyle: (style: ArrowStyle) => void; tapStart: boolean }) {
  if (tool === 'arrow') return <>
    <div className="wb-group" role="group" aria-label="Arrow style">
      {ARROW_STYLES.map(style => <button key={style} type="button" className="wb-btn" aria-pressed={arrowStyle === style} onClick={() => setArrowStyle(style)}>
        <svg className="wb-arrow-icon" viewBox="0 0 44 12" aria-hidden="true"><line x1="2" y1="6" x2="34" y2="6" stroke="currentColor" strokeWidth={style === 'play' ? 4 : 2} strokeDasharray={style === 'play' ? undefined : style === 'flick' ? '1.5 3' : '7 3 1.5 3'} /><polyline points="32,1 41,6 32,11" fill={style === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" /></svg>
        {ARROW_NAMES[style]}</button>)}
    </div>
    <span className="wb-hint" role="status">{tapStart ? 'Tap where the arrow ends.' : 'Drag on the court to draw, or tap the start and then the end.'}</span>
  </>;
  return <span className="wb-hint" role="status">{tool === 'pen' ? 'Draw freehand on the court with a finger, pencil or mouse.' : 'Tap or drag across a drawing to erase it.'}</span>;
}

function SelectionControls({ board, selection, apply, applyWith, onSelect, onPending, focusPiece, onDone }: {
  board: Board; selection: Selection; apply: (change: (board: Board) => Board) => void; applyWith: <T>(change: (board: Board) => [Board, T]) => T;
  onSelect: (selection: Selection | null) => void; onPending: (pending: Pending) => void; focusPiece: (selection: Selection) => void; onDone: () => void;
}) {
  const done = <button type="button" className="wb-btn" aria-label="Done" title="Done" onClick={onDone}><Check /></button>;
  if (selection.kind === 'puck') return <>
    <strong className="wb-title">Puck</strong>
    <button type="button" className="wb-btn" onClick={() => onPending({ type: 'place', target: selection })}><Crosshair /> Move to…</button>
    {done}
  </>;
  if (selection.kind === 'arrow') {
    const arrow = board.arrows.find(a => a.id === selection.id);
    if (!arrow) return null;
    return <>
      <strong className="wb-title">{arrowName(board, arrow)}</strong>
      <button type="button" className="wb-btn" onClick={() => { apply(b => removeArrow(b, arrow.id)); onSelect(null); }}><Trash2 /> Delete arrow</button>
      {done}
    </>;
  }
  if (selection.kind === 'bench') {
    const member = memberById(board, selection.id);
    if (!member) return null;
    return <>
      <strong className="wb-title">{member.name} · on the bench</strong>
      <button type="button" className="wb-btn" onClick={event => {
        if (event.detail === 0) {
          const created = applyWith(b => benchToWater(b, member.id, freeSpot(b, TEAM_SPOTS)));
          if (created) { onSelect({ kind: 'team', id: created }); focusPiece({ kind: 'team', id: created }); }
        } else onPending({ type: 'place', target: selection });
      }}><Plus /> Put in pool</button>
      <button type="button" className="wb-btn" onClick={() => onPending({ type: 'swap', from: { kind: 'bench', memberId: member.id } })}><ArrowLeftRight /> Swap</button>
      <button type="button" className="wb-btn" onClick={() => { apply(b => removeFromBench(b, member.id)); onSelect(null); }}><UserMinus /> Remove from board</button>
      {done}
    </>;
  }
  const ref = { kind: selection.kind, id: selection.id } as PieceRef;
  const piece = selection.kind === 'team' ? board.team.find(p => p.id === selection.id) : board.opposition.find(p => p.id === selection.id);
  if (!piece) return null;
  const isTeam = selection.kind === 'team';
  const color = isTeam ? COLORS[piece.depth] : COLORS.opposition;
  const team = isTeam ? board.team.find(p => p.id === selection.id)! : null;
  return <>
    {!team && <strong className="wb-title">{`O${(piece as { number: number }).number}`}</strong>}
    <div className="wb-group" role="radiogroup" aria-label="Depth">
      {DEPTHS.map(depth => <button key={depth} type="button" role="radio" aria-checked={piece.depth === depth} className="wb-btn wb-depth"
        aria-label={`${DEPTH_LABEL[depth]} (${BADGE[depth]})`} title={`${DEPTH_LABEL[depth]} (${BADGE[depth]})`} onClick={() => apply(b => setDepth(b, ref, depth))}>
        <span className="wb-swatch" style={{ background: isTeam ? COLORS[depth] : color }}>{BADGE[depth]}</span>
      </button>)}
    </div>
    <div className="wb-group" role="group" aria-label="Facing">
      <button type="button" className="wb-btn" aria-label="Rotate left" onClick={() => apply(b => rotate(b, ref, -45))}><RotateCcw /></button>
      <span className="wb-facing" aria-live="polite"><span className="wb-sr">Facing </span>{facingName(piece.facing)}</span>
      <button type="button" className="wb-btn" aria-label="Rotate right" onClick={() => apply(b => rotate(b, ref, 45))}><RotateCw /></button>
    </div>
    {team && <>
      <label className="wb-field">Position
        <select value={team.position ?? ''} onChange={event => apply(b => setPosition(b, team.id, (event.target.value || null) as PositionCode | null))}>
          {POSITION_CODES.map(code => <option key={code} value={code} title={POSITION_NAMES[code]}>{code}</option>)}
          <option value="">None</option>
        </select>
      </label>
      <label className="wb-field">Player
        <select value={team.memberId ?? ''} onChange={event => apply(b => assign(b, team.id, event.target.value || null))}>
          {board.squad.map(member => {
            const status = memberStatus(board, member.id);
            const where = status.where === 'water' ? (status.piece.id === team.id ? '' : ` (${status.piece.position ?? 'in the water'})`) : status.where === 'bench' ? ' (bench)' : ' (off the board)';
            return <option key={member.id} value={member.id}>{member.name}{where}</option>;
          })}
          <option value="">Unassigned</option>
        </select>
      </label>
      <button type="button" className="wb-btn" onClick={() => onPending({ type: 'swap', from: { kind: 'team', id: team.id } })}><ArrowLeftRight /> Swap</button>
    </>}
    <button type="button" className="wb-btn" onClick={() => onPending({ type: 'place', target: selection })}><Crosshair /> Move to…</button>
    {team && <button type="button" className="wb-btn" onClick={() => {
      const memberId = team.memberId;
      apply(b => sendToBench(b, team.id));
      onSelect(memberId ? { kind: 'bench', id: memberId } : null);
    }}><Armchair /> Send to bench</button>}
    <button type="button" className="wb-btn" onClick={() => { apply(b => team ? removePlayer(b, team.id) : removeOpponent(b, selection.id)); onSelect(null); }}><LogOut /> Remove</button>
    {done}
  </>;
}

function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const element = ref.current;
    if (element && !element.open) element.showModal();
  }, []);
  return <dialog ref={ref} className="wb-dialog" aria-labelledby={titleId} onCancel={event => { event.preventDefault(); onClose(); }}>
    <div className="wb-dialog-head"><h2 id={titleId}>{title}</h2><button type="button" className="wb-btn" onClick={onClose}><X /> Close</button></div>
    {children}
  </dialog>;
}

function SquadDialog({ board, apply, onClose, onSelect }: { board: Board; apply: (change: (board: Board) => Board) => void; onClose: () => void; onSelect: (selection: Selection) => void }) {
  return <Dialog title={`Squad (${board.squad.length})`} onClose={onClose}>
    <p className="wb-dialog-note">Names and cap numbers stay on this device. Pick who plays each position from the player list in the selection controls, or swap players on the court.</p>
    <p className="wb-squad-head" aria-hidden="true"><span>Cap</span><span>Name</span><span>Where</span></p>
    <ul className="wb-squad">
      {board.squad.map(member => {
        const status = memberStatus(board, member.id);
        return <li key={member.id} data-member-id={member.id}>
          <MemberFields key={member.name + member.cap} name={member.name} cap={member.cap}
            onName={name => apply(b => renameMember(b, member.id, name))} onCap={cap => apply(b => setCap(b, member.id, cap))} />
          <span className="wb-status" data-status={status.where}>
            {status.where === 'water' ? `In the water${status.piece.position ? ' · ' + status.piece.position : ''}` : status.where === 'bench' ? 'On the bench' : 'Off the board'}
          </span>
          <span className="wb-row-actions">
            {status.where === 'water' && <button type="button" className="wb-btn" onClick={() => onSelect({ kind: 'team', id: status.piece.id })}>Select on court</button>}
            {status.where === 'bench' && <button type="button" className="wb-btn" onClick={() => apply(b => removeFromBench(b, member.id))}>Remove from board</button>}
            {status.where === 'off' && <button type="button" className="wb-btn" onClick={() => apply(b => returnToBench(b, member.id))}>Return to bench</button>}
            <button type="button" className="wb-btn" aria-label={`Delete ${member.name}`} onClick={() => apply(b => deleteMember(b, member.id))}><Trash2 /></button>
          </span>
        </li>;
      })}
    </ul>
    <button type="button" className="wb-btn wb-primary" onClick={() => apply(b => addMember(b)[0])}><UserPlus /> Add player</button>
  </Dialog>;
}

function MemberFields({ name, cap, onName, onCap }: { name: string; cap: string; onName: (name: string) => void; onCap: (cap: string) => void }) {
  const [nameDraft, setNameDraft] = useState(name);
  const [capDraft, setCapDraft] = useState(cap);
  const enter = (commitValue: () => void) => (event: KeyboardEvent<HTMLInputElement>) => { if (event.key === 'Enter') { event.preventDefault(); commitValue(); } };
  const commitName = () => { if (nameDraft.trim()) onName(nameDraft); else setNameDraft(name); };
  const commitCap = () => onCap(capDraft);
  return <>
    <input className="wb-cap" aria-label={`Cap number for ${name}`} inputMode="numeric" maxLength={4} value={capDraft}
      onChange={event => setCapDraft(event.target.value)} onBlur={commitCap} onKeyDown={enter(commitCap)} />
    <input className="wb-name" aria-label={`Name of ${name}`} maxLength={40} value={nameDraft}
      onChange={event => setNameDraft(event.target.value)} onBlur={commitName} onKeyDown={enter(commitName)} />
  </>;
}

function BoardsDialog({ board, saved, onClose, onSave, onLoad, onDelete, onReset, onBlank }: {
  board: Board; saved: SavedBoard[]; onClose: () => void; onSave: (name: string) => string; onLoad: (entry: SavedBoard) => void;
  onDelete: (entry: SavedBoard) => string; onReset: () => void; onBlank: () => void;
}) {
  const [name, setName] = useState(board.title);
  const [message, setMessage] = useState('');
  return <Dialog title="Boards" onClose={onClose}>
    <form className="wb-save" onSubmit={event => { event.preventDefault(); if (name.trim()) setMessage(onSave(name)); }}>
      <label className="wb-field">Board name<input value={name} maxLength={60} onChange={event => setName(event.target.value)} /></label>
      <button type="submit" className="wb-btn wb-primary" disabled={!name.trim()}><Save /> Save on this device</button>
    </form>
    <p className="wb-dialog-note" role="status">{message}</p>
    <h3>Saved on this device</h3>
    {saved.length ? <ul className="wb-saved">
      {saved.map(entry => <li key={entry.id} data-saved-name={entry.name}>
        <span><strong>{entry.name}</strong><small>{new Date(entry.savedAt).toLocaleString()}</small></span>
        <button type="button" className="wb-btn" onClick={() => onLoad(entry)}><FolderOpen /> Load</button>
        <button type="button" className="wb-btn" aria-label={`Delete ${entry.name}`} onClick={() => setMessage(onDelete(entry))}><Trash2 /> Delete</button>
      </li>)}
    </ul> : <p className="wb-dialog-note">No boards are saved on this device yet.</p>}
    <h3>Start again</h3>
    <div className="wb-row-actions">
      <button type="button" className="wb-btn" onClick={onReset}><RotateCcw /> Reset to 1-3-2 Strike</button>
      <button type="button" className="wb-btn" onClick={onBlank}><X /> Blank court</button>
    </div>
  </Dialog>;
}

/** A small top-down diagram of a formation: dots with position codes, attacking right. */
function FormationDiagram({ pieces }: { pieces: FormationPiece[] }) {
  const xs = pieces.map(p => p.x), ys = pieces.map(p => p.y);
  const pad = 48, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  const width = Math.max(...xs) - x0 + pad + 40, height = Math.max(...ys) - y0 + pad;
  return <svg className="wb-formation-diagram" viewBox={`${x0} ${y0} ${width} ${height}`} role="img"
    aria-label={`${pieces.length} players: ${pieces.map(p => p.position ?? 'no position').join(', ')}`}>
    <line x1={x0 + width - 36} y1={y0 + height / 2} x2={x0 + width - 10} y2={y0 + height / 2} stroke="#7A858C" strokeWidth="6" />
    <path d={`M${x0 + width - 2} ${y0 + height / 2} l-14 -10 v20 z`} fill="#7A858C" />
    {pieces.map((p, index) => <g key={index} data-diagram-dot={p.position ?? ''} transform={`translate(${p.x} ${p.y})`}>
      <circle r="34" fill={p.depth === 'bottom' ? '#111719' : COLORS[p.depth]} />
      {p.position && <text y="10" textAnchor="middle" fontSize={p.position.length > 1 ? 28 : 32} fontWeight="700" fill="#FFFFFF">{p.position}</text>}
    </g>)}
  </svg>;
}

function FormationsDialog({ board, mine, readable, onClose, onUse, onSave, onDelete, onBlank }: {
  board: Board; mine: SavedFormation[]; readable: boolean; onClose: () => void; onUse: (formation: Formation) => void;
  onSave: (name: string) => string; onDelete: (entry: SavedFormation) => string; onBlank: () => void;
}) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  return <Dialog title="Formations" onClose={onClose}>
    <p className="wb-dialog-note">Choosing a formation moves the pieces, not the people: players in the water stay in, empty spots are filled from the bench, and drawings are cleared. Undo brings back the previous board.</p>
    <h3>Formation library</h3>
    <p className="wb-dialog-note">Shapes teams play, read front to back (attackers first). The diagrams are teaching interpretations; teams adapt them.</p>
    <ul className="wb-formations">
      {LIBRARY.map(formation => <li key={formation.id} data-formation={formation.name}>
        <FormationDiagram pieces={formation.pieces} />
        <div>
          <strong>{formation.name}</strong>
          <small>Read front to back</small>
          <p>{formation.use}</p>
          <small data-part="sources">Sources: {formation.sources.map(id => SOURCE_NAMES[id]).join(', ')}</small>
        </div>
        <button type="button" className="wb-btn wb-primary" aria-label={`Use ${formation.name}`} onClick={() => onUse(formation)}><LayoutGrid /> Use</button>
      </li>)}
    </ul>
    <h3>My formations</h3>
    <form className="wb-save" onSubmit={event => { event.preventDefault(); if (name.trim() && board.team.length) setMessage(onSave(name)); }}>
      <label className="wb-field">Formation name<input value={name} maxLength={60} onChange={event => setName(event.target.value)} /></label>
      <button type="submit" className="wb-btn wb-primary" disabled={!name.trim() || !board.team.length}><Save /> Save as formation</button>
    </form>
    <p className="wb-dialog-note" role="status">{board.team.length ? message || `Saves where the ${board.team.length} player${board.team.length === 1 ? ' is' : 's are'} in the pool now, with positions, depths and facing.` : 'Put at least one player in the pool to save a formation.'}</p>
    {mine.length ? <ul className="wb-saved">
      {mine.map(entry => <li key={entry.id} data-my-formation={entry.name}>
        <span><strong>{entry.name}</strong><small>{entry.pieces.length} player{entry.pieces.length === 1 ? '' : 's'} · {new Date(entry.savedAt).toLocaleString()}</small></span>
        <button type="button" className="wb-btn" aria-label={`Use ${entry.name}`} onClick={() => onUse(entry)}><LayoutGrid /> Use</button>
        <button type="button" className="wb-btn" aria-label={`Delete ${entry.name}`} onClick={() => setMessage(onDelete(entry))}><Trash2 /> Delete</button>
      </li>)}
    </ul> : <p className="wb-dialog-note">{readable ? 'No formations are saved on this device yet.' : 'Saved formations cannot be read on this device.'}</p>}
    <h3>Make one from blank</h3>
    <p className="wb-dialog-note">Start with an empty pool, drag players in from the bench, set each position in the selection controls, then come back here and save it as a formation.</p>
    <div className="wb-row-actions"><button type="button" className="wb-btn" onClick={onBlank}><X /> Blank court</button></div>
  </Dialog>;
}

