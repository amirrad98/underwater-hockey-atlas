// Device-only persistence. Every access to browser storage stays inside a
// try block: private windows, blocked site data and quota errors must never
// stop the whiteboard from working. Nothing here talks to a server.
import { parseBoardJson, parseSavedList, serialize, type Board, type SavedBoard } from './state';
import { parseFormationList, type SavedFormation } from './formations';

const CURRENT_KEY = 'uwh-whiteboard:current';
const SAVED_KEY = 'uwh-whiteboard:saved';

export type ReadResult = { board: Board | null; corrupt: boolean; available: boolean };

export function readCurrent(): ReadResult {
  try {
    const raw = window.localStorage.getItem(CURRENT_KEY);
    if (raw === null) return { board: null, corrupt: false, available: true };
    const board = parseBoardJson(raw);
    return { board, corrupt: !board, available: true };
  } catch {
    return { board: null, corrupt: false, available: false };
  }
}

export function writeCurrent(board: Board): boolean {
  try {
    window.localStorage.setItem(CURRENT_KEY, serialize(board));
    return true;
  } catch {
    return false;
  }
}

export function readSaved(): { boards: SavedBoard[]; dropped: number; available: boolean } {
  try {
    return { ...parseSavedList(window.localStorage.getItem(SAVED_KEY)), available: true };
  } catch {
    return { boards: [], dropped: 0, available: false };
  }
}

export function writeSaved(boards: SavedBoard[]): boolean {
  try {
    if (boards.length) window.localStorage.setItem(SAVED_KEY, JSON.stringify(boards));
    else window.localStorage.removeItem(SAVED_KEY);
    return true;
  } catch {
    return false;
  }
}

const FORMATIONS_KEY = 'uwh-whiteboard:formations';

export function readFormations(): { formations: SavedFormation[]; dropped: number; available: boolean } {
  try {
    return { ...parseFormationList(window.localStorage.getItem(FORMATIONS_KEY)), available: true };
  } catch {
    return { formations: [], dropped: 0, available: false };
  }
}

export function writeFormations(formations: SavedFormation[]): boolean {
  try {
    if (formations.length) window.localStorage.setItem(FORMATIONS_KEY, JSON.stringify(formations));
    else window.localStorage.removeItem(FORMATIONS_KEY);
    return true;
  } catch {
    return false;
  }
}
