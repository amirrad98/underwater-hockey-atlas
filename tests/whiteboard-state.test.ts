import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import {
  addArrow, addMember, addOpponent, addStroke, assign, benchToWater, blank, clearDrawings, commit, defaultSquad, deleteMember,
  drawingsAt, erase, move, parseBoard, parseBoardJson, parseSavedList, redo, removeArrow, removeFromBench, removeOpponent,
  removePlayer, renameMember, reset, returnToBench, rotate, sendToBench, serialize, setArrowStyle, setCap, setDepth, setPosition,
  setTitle, startHistory, strikeBoard, swap, undo, type Board,
} from '../src/whiteboard/state.ts'

// Literal oracle from docs/PLANS.md AC-W-4 (not imported from the implementation).
const ORACLE = {
  F: [457, 295, 'bottom'], MM: [332, 305, 'bottom'], ML: [406, 250, 'bottom'],
  MR: [422, 363, 'bottom'], BL: [208, 294, 'midwater'], BR: [128, 326, 'midwater'],
} as const

const piece = (board: Board, position: string) => board.team.find(item => item.position === position)!
const memberName = (board: Board, position: string) => board.squad.find(member => member.id === piece(board, position).memberId)?.name ?? null
const benchNames = (board: Board) => board.bench.map(id => board.squad.find(member => member.id === id)!.name)
const slots = (board: Board) => board.team.map(({ id, x, y, depth, facing, position }) => ({ id, x, y, depth, facing, position }))
const byName = (board: Board, name: string) => board.squad.find(member => member.name === name)!.id

/** The complete Strike board with an expected roster, compared field by field. */
function assertStrike(board: Board, roster: (string | null)[], bench: string[]) {
  assert.equal(board.title, '1-3-2: Strike')
  assert.deepEqual(board.team.map(item => [item.position, item.x, item.y, item.depth, item.facing]),
    Object.entries(ORACLE).map(([code, [x, y, depth]]) => [code, x, y, depth, 0]))
  assert.deepEqual(board.team.map(item => board.squad.find(m => m.id === item.memberId)?.name ?? null), roster)
  assert.deepEqual(benchNames(board), bench)
  assert.deepEqual(board.puck, { x: 500, y: 300 })
  assert.deepEqual(board.opposition, [])
  assert.deepEqual(board.strokes, [])
  assert.deepEqual(board.arrows.map(arrow => arrow.style), ['play', 'swim-flick', 'flick'])
}

test('default board is 1-3-2 Strike with the literal oracle, ten members and three arrows', () => {
  const board = strikeBoard()
  assertStrike(board, ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6'], ['Player 7', 'Player 8', 'Player 9', 'Player 10'])
  assert.deepEqual(defaultSquad().map(member => member.name), Array.from({ length: 10 }, (_, i) => `Player ${i + 1}`))
  for (const arrow of board.arrows) assert.ok(Math.hypot(arrow.from.x - 500, arrow.from.y - 300) <= 25)
  const angle = (style: string) => { const a = board.arrows.find(item => item.style === style)!; return Math.atan2(a.to.y - a.from.y, a.to.x - a.from.x) * 180 / Math.PI }
  assert.ok(Math.abs(angle('play')) <= 10)
  assert.ok(angle('swim-flick') >= -50 && angle('swim-flick') <= -20)
  assert.ok(angle('flick') >= 20 && angle('flick') <= 55)
  assert.ok(parseBoard(board), 'default board validates')
})

test('move clamps to the pool and changes only the moved piece', () => {
  const board = strikeBoard()
  const F = piece(board, 'F')
  const moved = move(board, { kind: 'team', id: F.id }, { x: 1200, y: -40 })
  assert.deepEqual([piece(moved, 'F').x, piece(moved, 'F').y], [1000, 0])
  assert.deepEqual(slots(moved).filter(item => item.position !== 'F'), slots(board).filter(item => item.position !== 'F'))
  assert.deepEqual(move(board, { kind: 'puck' }, { x: 640, y: 120 }).puck, { x: 640, y: 120 })
})

test('depth, facing and position codes', () => {
  const board = strikeBoard()
  const F = piece(board, 'F')
  assert.equal(piece(setDepth(board, { kind: 'team', id: F.id }, 'surface'), 'F').depth, 'surface')
  assert.equal(piece(rotate(board, { kind: 'team', id: F.id }, -45), 'F').facing, 315)
  assert.equal(piece(rotate(rotate(board, { kind: 'team', id: F.id }, 45), { kind: 'team', id: F.id }, 45), 'F').facing, 90)
  const exchanged = setPosition(board, F.id, 'MM')
  assert.equal(exchanged.team.find(item => item.id === F.id)!.position, 'MM')
  assert.equal(exchanged.team.find(item => item.id === piece(board, 'MM').id)!.position, 'F')
  assert.equal(setPosition(board, F.id, null).team.find(item => item.id === F.id)!.position, null)
  const [withOpponent, id] = addOpponent(board)
  assert.equal(setDepth(withOpponent, { kind: 'opponent', id: id! }, 'midwater').opposition[0].depth, 'midwater')
  assert.equal(rotate(withOpponent, { kind: 'opponent', id: id! }, 45).opposition[0].facing, 225)
})

test('roster transitions (a) to (l) keep every slot and move members exactly', () => {
  const board = strikeBoard()
  const id = (name: string) => byName(board, name)
  const F = piece(board, 'F').id, MM = piece(board, 'MM').id, MR = piece(board, 'MR').id
  // (a) assign a bench member through the player select
  let next = assign(board, F, id('Player 7'))
  assert.equal(memberName(next, 'F'), 'Player 7')
  assert.deepEqual(benchNames(next), ['Player 8', 'Player 9', 'Player 10', 'Player 1'])
  assert.deepEqual(slots(next), slots(board))
  // (b) assign a member already in the water exchanges places
  next = assign(board, F, id('Player 2'))
  assert.deepEqual([memberName(next, 'F'), memberName(next, 'MM')], ['Player 2', 'Player 1'])
  assert.deepEqual(slots(next), slots(board))
  // (c) unassign
  next = assign(board, F, null)
  assert.equal(piece(next, 'F').memberId, null)
  assert.deepEqual(benchNames(next), ['Player 7', 'Player 8', 'Player 9', 'Player 10', 'Player 1'])
  // (d) water–water swap
  next = swap(board, { kind: 'team', id: F }, { kind: 'team', id: MR })
  assert.deepEqual([memberName(next, 'F'), memberName(next, 'MR')], ['Player 4', 'Player 1'])
  assert.deepEqual(slots(next), slots(board))
  // (e) water then bench, (f) bench then water: Player 1 takes Player 8's bench place
  const expected = ['Player 7', 'Player 1', 'Player 9', 'Player 10']
  next = swap(board, { kind: 'team', id: F }, { kind: 'bench', memberId: id('Player 8') })
  assert.equal(memberName(next, 'F'), 'Player 8'); assert.deepEqual(benchNames(next), expected)
  next = swap(board, { kind: 'bench', memberId: id('Player 8') }, { kind: 'team', id: F })
  assert.equal(memberName(next, 'F'), 'Player 8'); assert.deepEqual(benchNames(next), expected)
  assert.deepEqual(slots(next), slots(board))
  // (g) the drag substitution uses the same swap
  next = swap(board, { kind: 'team', id: MM }, { kind: 'bench', memberId: id('Player 9') })
  assert.equal(memberName(next, 'MM'), 'Player 9'); assert.deepEqual(benchNames(next), ['Player 7', 'Player 8', 'Player 2', 'Player 10'])
  // (h) send to bench
  next = sendToBench(board, F)
  assert.equal(next.team.length, 5); assert.equal(next.team.some(item => item.position === 'F'), false)
  assert.deepEqual(benchNames(next), ['Player 7', 'Player 8', 'Player 9', 'Player 10', 'Player 1'])
  // (i) remove, then return to bench
  next = removePlayer(board, MR)
  assert.equal(next.team.length, 5)
  assert.equal(next.bench.includes(id('Player 4')), false)
  assert.ok(next.squad.some(member => member.name === 'Player 4'), 'member stays in the squad')
  next = returnToBench(next, id('Player 4'))
  assert.deepEqual(benchNames(next), ['Player 7', 'Player 8', 'Player 9', 'Player 10', 'Player 4'])
  // (j) bench member into the pool
  const [entered, created] = benchToWater(board, id('Player 10'), { x: 650, y: 200 })
  const newPiece = entered.team.find(item => item.id === created)!
  assert.deepEqual([newPiece.x, newPiece.y, newPiece.position, newPiece.depth, newPiece.facing], [650, 200, null, 'bottom', 0])
  assert.equal(newPiece.memberId, id('Player 10')); assert.equal(entered.bench.includes(id('Player 10')), false)
  // (k) remove from bench
  next = removeFromBench(board, id('Player 7'))
  assert.deepEqual(benchNames(next), ['Player 8', 'Player 9', 'Player 10'])
  // (l) deleting a member in the water leaves the piece unassigned
  next = deleteMember(board, id('Player 1'))
  assert.equal(piece(next, 'F').memberId, null); assert.equal(next.squad.length, 9)
})

test('Reset restores the whole Strike board with the edited roster; Blank empties it', () => {
  let board = strikeBoard()
  const F = piece(board, 'F').id
  board = move(board, { kind: 'team', id: F }, { x: 700, y: 100 })
  board = move(board, { kind: 'puck' }, { x: 800, y: 500 })
  board = setDepth(board, { kind: 'team', id: piece(board, 'BL').id }, 'surface')
  board = rotate(board, { kind: 'team', id: piece(board, 'MM').id }, 90)
  board = setPosition(board, piece(board, 'ML').id, 'MR')
  board = addOpponent(board)[0]
  board = addArrow(board, 'flick', { x: 100, y: 100 }, { x: 200, y: 200 })[0]
  board = addStroke(board, [{ x: 10, y: 10 }, { x: 50, y: 50 }])[0]
  board = renameMember(board, byName(board, 'Player 1'), 'Robin')
  board = deleteMember(board, byName(board, 'Player 10'))
  board = addMember(board)[0]
  const restored = reset(board)
  assertStrike(restored, ['Robin', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6'], ['Player 7', 'Player 8', 'Player 9', 'Player 10'])
  assert.deepEqual(restored.squad.map(member => member.name), ['Robin', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6', 'Player 7', 'Player 8', 'Player 9', 'Player 10'])

  let short = strikeBoard()
  for (const name of ['Player 5', 'Player 6', 'Player 7', 'Player 8', 'Player 9', 'Player 10']) short = deleteMember(short, byName(short, name))
  assertStrike(reset(short), ['Player 1', 'Player 2', 'Player 3', 'Player 4', null, null], [])

  let busy = removePlayer(board, piece(board, 'MR').id)
  busy = addOpponent(busy)[0]
  const empty = blank(busy)
  assert.deepEqual([empty.team, empty.opposition, empty.arrows, empty.strokes], [[], [], [], []])
  assert.deepEqual(empty.puck, { x: 500, y: 300 })
  assert.deepEqual(empty.bench, empty.squad.map(member => member.id))
  assert.deepEqual(empty.squad, busy.squad)
})

test('opposition: up to six, numbered, removable', () => {
  let board = strikeBoard()
  const ids: string[] = []
  for (let i = 0; i < 6; i++) { const [next, id] = addOpponent(board); board = next; ids.push(id!) }
  assert.deepEqual(board.opposition.map(item => item.number), [1, 2, 3, 4, 5, 6])
  assert.deepEqual(addOpponent(board), [board, null])
  board = removeOpponent(board, ids[1])
  assert.equal(board.opposition.length, 5)
  assert.equal(addOpponent(board)[0].opposition.at(-1)!.number, 2)
})

test('arrows, strokes, erasing and Clear drawings', () => {
  let board = strikeBoard()
  assert.deepEqual(addArrow(board, 'play', { x: 10, y: 10 }, { x: 14, y: 12 }), [board, null], 'too short')
  const [withArrow, arrowId] = addArrow(board, 'swim-flick', { x: 600, y: 100 }, { x: 700, y: 100 })
  board = withArrow
  assert.equal(board.arrows.find(a => a.id === arrowId)!.style, 'swim-flick')
  assert.equal(setArrowStyle(board, arrowId!, 'flick').arrows.find(a => a.id === arrowId)!.style, 'flick')
  const [withStroke, strokeId] = addStroke(board, [{ x: 600, y: 400 }, { x: 650, y: 420 }, { x: 700, y: 400 }])
  board = withStroke
  assert.deepEqual(drawingsAt(board, { x: 650, y: 104 }, 10), [arrowId])
  assert.deepEqual(drawingsAt(board, { x: 625, y: 412 }, 10), [strokeId])
  const erased = erase(board, [arrowId!, strokeId!])
  assert.equal(erased.arrows.some(a => a.id === arrowId), false)
  assert.equal(erased.strokes.length, 0)
  assert.equal(removeArrow(board, arrowId!).arrows.length, 3)
  const cleared = clearDrawings(board)
  assert.deepEqual([cleared.arrows, cleared.strokes], [[], []])
})

test('every board action is undone and redone exactly, and a new action clears redo', () => {
  const base = addOpponent(strikeBoard())[0]
  const F = piece(base, 'F').id, MM = piece(base, 'MM').id
  const o = base.opposition[0].id
  const m = (name: string) => byName(base, name)
  const actions: [string, (b: Board) => Board][] = [
    ['move team', b => move(b, { kind: 'team', id: F }, { x: 600, y: 200 })],
    ['move opposition', b => move(b, { kind: 'opponent', id: o }, { x: 800, y: 100 })],
    ['move puck', b => move(b, { kind: 'puck' }, { x: 520, y: 320 })],
    ['bench into pool', b => benchToWater(b, m('Player 7'), { x: 300, y: 500 })[0]],
    ['depth', b => setDepth(b, { kind: 'team', id: F }, 'surface')],
    ['facing', b => rotate(b, { kind: 'team', id: F }, 45)],
    ['position', b => setPosition(b, F, 'MM')],
    ['assign', b => assign(b, F, m('Player 8'))],
    ['swap', b => swap(b, { kind: 'team', id: F }, { kind: 'team', id: MM })],
    ['substitution', b => swap(b, { kind: 'team', id: F }, { kind: 'bench', memberId: m('Player 9') })],
    ['send to bench', b => sendToBench(b, F)],
    ['remove', b => removePlayer(b, F)],
    ['return to bench', b => returnToBench(removePlayer(b, F), m('Player 1'))],
    ['remove from bench', b => removeFromBench(b, m('Player 7'))],
    ['add member', b => addMember(b)[0]],
    ['rename member', b => renameMember(b, m('Player 1'), 'Sam')],
    ['cap number', b => setCap(b, m('Player 1'), '7')],
    ['delete member', b => deleteMember(b, m('Player 2'))],
    ['add opposition', b => addOpponent(b)[0]],
    ['remove opposition', b => removeOpponent(b, o)],
    ['add arrow', b => addArrow(b, 'flick', { x: 100, y: 100 }, { x: 160, y: 140 })[0]],
    ['remove arrow', b => removeArrow(b, b.arrows[0].id)],
    ['add stroke', b => addStroke(b, [{ x: 1, y: 1 }, { x: 40, y: 40 }])[0]],
    ['erase', b => erase(b, [b.arrows[1].id])],
    ['clear drawings', clearDrawings],
    ['reset', reset],
    ['blank', blank],
    ['load saved board', () => parseBoardJson(serialize(blank(strikeBoard())))!],
    ['title', b => setTitle(b, 'Press drill')],
  ]
  for (const [name, action] of actions) {
    const before = structuredClone(base)
    const after = action(base)
    assert.notDeepEqual(after, before, `${name} changes the board`)
    const history = commit(startHistory(base), after)
    assert.deepEqual(undo(history).present, before, `${name}: undo`)
    assert.deepEqual(redo(undo(history)).present, after, `${name}: redo`)
    const diverged = commit(undo(history), move(base, { kind: 'puck' }, { x: 900, y: 500 }))
    assert.deepEqual(diverged.future, [], `${name}: new action after undo clears redo`)
  }
  assert.deepEqual(base, addOpponent(strikeBoard())[0], 'actions never mutate their input')
})

function richBoard() {
  let board = strikeBoard()
  board = setCap(board, byName(board, 'Player 1'), '12')
  board = renameMember(board, byName(board, 'Player 1'), 'Alex Q')
  board = rotate(board, { kind: 'team', id: piece(board, 'F').id }, 135)
  board = setDepth(board, { kind: 'team', id: piece(board, 'ML').id }, 'surface')
  board = removePlayer(board, piece(board, 'MR').id)
  board = move(board, { kind: 'puck' }, { x: 610.5, y: 222 })
  board = addOpponent(board)[0]
  board = addArrow(board, 'swim-flick', { x: 100, y: 100 }, { x: 200, y: 160 })[0]
  board = addStroke(board, [{ x: 10, y: 10 }, { x: 20, y: 30 }, { x: 40, y: 35 }])[0]
  return board
}

test('serialize and parse round trip for the current board and named saves', () => {
  const board = richBoard()
  assert.deepEqual(parseBoardJson(serialize(board)), board)
  const saved = [{ id: 'b1', name: 'Kick-off', savedAt: '2026-11-28T10:00:00.000Z', board }]
  assert.deepEqual(parseSavedList(JSON.stringify(saved)), { boards: saved, dropped: 0 })
})

test('corrupt or wrong-shaped saved data is rejected', () => {
  const good = JSON.parse(serialize(richBoard()))
  const bad: [string, unknown][] = [
    ['wrong version', { ...good, version: 2 }],
    ['missing field', Object.fromEntries(Object.entries(good).filter(([key]) => key !== 'puck'))],
    ['extra field', { ...good, extra: true }],
    ['out of range', { ...good, puck: { x: 1001, y: 10 } }],
    ['non-numeric', { ...good, team: [{ ...good.team[0], x: '5' }, ...good.team.slice(1)] }],
    ['duplicate id', { ...good, team: [...good.team, { ...good.team[0] }] }],
    ['member placed twice', { ...good, bench: [...good.bench, good.team[0].memberId] }],
    ['unknown member', { ...good, bench: [...good.bench, 'm999'] }],
    ['unknown arrow style', { ...good, arrows: [{ ...good.arrows[0], style: 'lob' }] }],
    ['too many opposition', { ...good, opposition: Array.from({ length: 7 }, (_, i) => ({ id: `o${i}`, number: (i % 6) + 1, x: 1, y: 1, depth: 'bottom', facing: 0 })) }],
    ['oversized arrays', { ...good, arrows: Array.from({ length: 201 }, (_, i) => ({ id: `a${900 + i}`, style: 'flick', from: { x: 1, y: 1 }, to: { x: 50, y: 50 } })) }],
    ['duplicate position code', { ...good, team: good.team.map((item: { position: string | null }) => ({ ...item, position: 'F' })) }],
    ['bad depth', { ...good, team: [{ ...good.team[0], depth: 'deep' }, ...good.team.slice(1)] }],
  ]
  for (const [label, value] of bad) assert.equal(parseBoard(value), null, label)
  assert.equal(parseBoardJson('{not json'), null)
  assert.equal(parseBoardJson('null'), null)
  const list = parseSavedList(JSON.stringify([{ id: 'ok', name: 'Fine', savedAt: '2026-11-28T10:00:00.000Z', board: good }, { id: 'x', name: 'Broken', savedAt: 'yesterday', board: good }, 7]))
  assert.deepEqual([list.boards.map(item => item.name), list.dropped], [['Fine'], 2])
  assert.deepEqual(parseSavedList('[oops'), { boards: [], dropped: 1 })
})

test('localStorage is only touched in storage.ts, always inside a try block', () => {
  const dir = new URL('../src/whiteboard/', import.meta.url)
  for (const file of readdirSync(dir)) {
    const source = readFileSync(new URL(file, dir), 'utf8')
    if (file !== 'storage.ts') { assert.equal(source.includes('localStorage'), false, file); continue }
    const blocks: [number, number][] = []
    for (const match of source.matchAll(/try \{/g)) {
      let depth = 0, index = match.index! + match[0].length - 1
      for (; index < source.length; index++) { if (source[index] === '{') depth++; if (source[index] === '}' && --depth === 0) break }
      blocks.push([match.index!, index])
    }
    const uses = [...source.matchAll(/localStorage/g)].map(match => match.index!)
    assert.ok(uses.length >= 5, 'storage reads, writes and removes')
    for (const use of uses) assert.ok(blocks.some(([start, end]) => use > start && use < end), `localStorage at ${use} outside try`)
  }
})

test('the whiteboard source invents no person names', () => {
  const dir = new URL('../src/whiteboard/', import.meta.url)
  const text = readdirSync(dir).map(file => readFileSync(new URL(file, dir), 'utf8')).join('\n')
  for (const match of text.matchAll(/name: `([^`]*)`|name: '([^']*)'/g)) assert.match(match[1] ?? match[2], /^Player \$\{index \+ 1\}$|^$/)
})
