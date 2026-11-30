import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { LIBRARY, SOURCE_NAMES, applyFormation, formationNameProblem, layoutOf, lineOf, parseFormationList } from '../src/whiteboard/formations.ts'
import { addOpponent, blank, defaultSquad, deleteMember, parseBoard, parseBoardJson, parseSavedList, serialize, setPosition, strikeBoard, swap, benchToWater, type Board } from '../src/whiteboard/state.ts'

const research = JSON.parse(readFileSync(new URL('../research/uwh_formations_2026-11-30.json', import.meta.url), 'utf8'))
// Literal oracle from docs/PLANS.md AC-W-4 (not imported from the implementation).
const STRIKE_ORACLE = [['F', 457, 295], ['MM', 332, 305], ['ML', 406, 250], ['MR', 422, 363], ['BL', 208, 294], ['BR', 128, 326]]
// Literal library oracle from docs/PLANS.md Milestone L (not imported): [code, x, y, depth] in spot order, all facing 0.
const LIB: Record<string, [string, number, number, string][]> = {
  '1-3-2: Strike': [['F', 457, 295, 'bottom'], ['MM', 332, 305, 'bottom'], ['ML', 406, 250, 'bottom'], ['MR', 422, 363, 'bottom'], ['BL', 208, 294, 'midwater'], ['BR', 128, 326, 'midwater']],
  '3-3': [['FL', 420, 190, 'bottom'], ['F', 455, 300, 'bottom'], ['FR', 420, 410, 'bottom'], ['BL', 250, 200, 'midwater'], ['BC', 225, 300, 'midwater'], ['BR', 250, 400, 'midwater']],
  '2-3-1': [['FL', 455, 255, 'bottom'], ['FR', 455, 345, 'bottom'], ['ML', 355, 175, 'bottom'], ['MM', 335, 300, 'bottom'], ['MR', 315, 425, 'bottom'], ['SW', 170, 300, 'midwater']],
  '2-2-2': [['FL', 445, 225, 'bottom'], ['FR', 445, 375, 'bottom'], ['ML', 330, 165, 'bottom'], ['MR', 330, 435, 'bottom'], ['BL', 215, 240, 'midwater'], ['BR', 215, 360, 'midwater']],
  '2-1-2-1: Box': [['FL', 450, 235, 'bottom'], ['FR', 450, 365, 'bottom'], ['MM', 355, 300, 'bottom'], ['BL', 260, 195, 'midwater'], ['BR', 260, 405, 'midwater'], ['SW', 160, 300, 'midwater']],
}
const names = (board: Board, ids: (string | null)[]) => ids.map(id => board.squad.find(m => m.id === id)?.name ?? null)

test('the library has the five researched formations, in order, matching the research file', () => {
  assert.deepEqual(LIBRARY.map(f => f.name), Object.keys(LIB))
  assert.ok(!LIBRARY.some(f => f.name.startsWith('3-2-1')))
  assert.ok(research.excluded.some((e: { name: string }) => e.name === '3-2-1'))
  assert.deepEqual(LIBRARY.map(f => f.id), research.formations.map((f: { id: string }) => f.id))
  for (const [index, formation] of LIBRARY.entries()) {
    const entry = research.formations[index]
    assert.equal(formation.name, entry.name)
    assert.equal(formation.use, entry.use)
    assert.deepEqual(formation.sources, entry.sources)
    for (const id of formation.sources) {
      assert.ok(research.sources.some((s: { id: string }) => s.id === id), id)
      assert.ok(SOURCE_NAMES[id], id)
    }
  }
})

test('each library formation matches the literal oracle and its lines match its name front to back', () => {
  for (const formation of LIBRARY) {
    assert.deepEqual(formation.pieces.map(p => [p.position, p.x, p.y, p.depth]), LIB[formation.name], formation.name)
    assert.ok(formation.pieces.every(p => p.facing === 0), formation.name)
    assert.equal(formation.pieces.length, 6, formation.name)
    const codes = formation.pieces.map(p => p.position)
    assert.equal(new Set(codes).size, 6, formation.name)
    for (const p of formation.pieces) assert.ok(p.x >= 0 && p.x <= 1000 && p.y >= 0 && p.y <= 600, formation.name)
    const lines = [0, 1, 2, 3].map(line => formation.pieces.filter(p => lineOf(p.position) === line)).filter(line => line.length)
    assert.equal(lines.map(line => line.length).join('-'), formation.name.split(':')[0], formation.name)
    const meanX = lines.map(line => line.reduce((sum, p) => sum + p.x, 0) / line.length)
    for (let i = 1; i < meanX.length; i++) assert.ok(meanX[i] < meanX[i - 1], `${formation.name}: line ${i} is not behind line ${i - 1}`)
  }
  assert.deepEqual(LIBRARY[0].pieces.map(p => [p.position, p.x, p.y]), STRIKE_ORACLE)
})

test('applying keeps the people in the water, clears drawings, keeps opposition and puck, and sets the title', () => {
  let board = strikeBoard()
  board = swap(board, { kind: 'team', id: board.team.find(p => p.position === 'ML')!.id }, { kind: 'bench', memberId: 'm7' })
  ;[board] = addOpponent(board)
  const water = names(board, board.team.map(p => p.memberId))
  const next = applyFormation(board, LIBRARY[1])
  assert.deepEqual(next.team.map(p => p.position), ['FL', 'F', 'FR', 'BL', 'BC', 'BR'])
  assert.deepEqual(names(next, next.team.map(p => p.memberId)), water)
  assert.ok(water.includes('Player 7'))
  assert.deepEqual([next.arrows.length, next.strokes.length, next.opposition.length, next.title], [0, 0, 1, '3-3'])
  assert.deepEqual(next.puck, board.puck)
  assert.deepEqual(next.bench, board.bench)
  assert.ok(parseBoard(next), 'result is a valid board')
  const strike = applyFormation(next, LIBRARY[0])
  assert.deepEqual(strike.team.map(p => [p.position, p.x, p.y]), STRIKE_ORACLE)
  assert.equal(strike.arrows.length, 3)
})

test('applying fills empty spots from the bench in bench order and sends leftovers to the bench', () => {
  let few = blank(strikeBoard())
  for (const [id, x] of [['m1', 300], ['m2', 400], ['m3', 500], ['m4', 600]] as const) [few] = benchToWater(few, id, { x, y: 300 })
  const filled = applyFormation(few, LIBRARY[2])
  assert.deepEqual(names(filled, filled.team.map(p => p.memberId)), ['Player 1', 'Player 2', 'Player 3', 'Player 4', 'Player 5', 'Player 6'])
  assert.deepEqual(names(filled, filled.bench), ['Player 7', 'Player 8', 'Player 9', 'Player 10'])
  let many = strikeBoard()
  ;[many] = benchToWater(many, 'm7', { x: 700, y: 100 })
  ;[many] = benchToWater(many, 'm8', { x: 700, y: 500 })
  const over = applyFormation(many, LIBRARY[1])
  assert.equal(over.team.length, 6)
  assert.deepEqual(names(over, over.bench), ['Player 7', 'Player 8', 'Player 9', 'Player 10'])
  assert.ok(parseBoard(over))
})

test('a saved layout applies back with its positions, depths, facings and codes', () => {
  let board = blank(strikeBoard(defaultSquad()))
  ;[board] = benchToWater(board, 'm1', { x: 450, y: 300 })
  ;[board] = benchToWater(board, 'm2', { x: 350, y: 200 })
  board = setPosition(board, board.team[0].id, 'F')
  board = setPosition(board, board.team[1].id, 'ML')
  const saved = { id: 'f1', name: 'Three', savedAt: new Date(0).toISOString(), pieces: layoutOf(board) }
  const back = applyFormation(applyFormation(board, LIBRARY[1]), saved)
  assert.deepEqual(layoutOf(back), saved.pieces)
  assert.equal(back.title, 'Three')
})

test('saved formation lists keep valid entries and drop damaged ones', () => {
  const good = { id: 'f1', name: 'Ours', savedAt: new Date(0).toISOString(), pieces: [{ x: 10, y: 10, depth: 'bottom', facing: 0, position: 'SW' }] }
  const parsed = parseFormationList(JSON.stringify([good, { ...good, id: 'f2', pieces: [] }, { ...good, id: 'f3', pieces: [{ ...good.pieces[0], position: 'XX' }] }, 'junk']))
  assert.deepEqual(parsed.formations.map(f => f.id), ['f1'])
  assert.equal(parsed.dropped, 3)
  assert.deepEqual(parseFormationList('{not json'), { formations: [], dropped: 1 })
  assert.deepEqual(parseFormationList(null), { formations: [], dropped: 0 })
})

test('a short squad leaves the remaining pieces without a player', () => {
  let board = strikeBoard()
  for (const id of ['m5', 'm6', 'm7', 'm8', 'm9', 'm10']) board = deleteMember(board, id)
  board = blank(board)
  const next = applyFormation(board, LIBRARY[1])
  assert.deepEqual(names(next, next.team.map(p => p.memberId)), ['Player 1', 'Player 2', 'Player 3', 'Player 4', null, null])
  assert.deepEqual(next.bench, [])
  assert.ok(parseBoard(next))
})

test('boards with all ten codes survive save and reload; an unknown code is rejected', () => {
  let board = strikeBoard()
  ;[board] = benchToWater(board, 'm7', { x: 600, y: 100 })
  ;[board] = benchToWater(board, 'm8', { x: 600, y: 200 })
  ;[board] = benchToWater(board, 'm9', { x: 600, y: 400 })
  ;[board] = benchToWater(board, 'm10', { x: 600, y: 500 })
  const all = ['F', 'FL', 'FR', 'MM', 'ML', 'MR', 'BL', 'BC', 'BR', 'SW'] as const
  board = { ...board, team: board.team.map((piece, index) => ({ ...piece, position: all[index] })) }
  assert.deepEqual(parseBoardJson(serialize(board)), board)
  const saved = parseSavedList(JSON.stringify([{ id: 'b1', name: 'Ten', savedAt: new Date(0).toISOString(), board }]))
  assert.deepEqual(saved.boards[0].board, board)
  const bad = { ...board, team: board.team.map((piece, index) => index === 0 ? { ...piece, position: 'XX' } : piece) }
  assert.equal(parseBoard(JSON.parse(JSON.stringify(bad))), null)
})

test('own formation names: 1 to 60 characters, never a library name', () => {
  assert.equal(formationNameProblem('Our press'), null)
  assert.equal(formationNameProblem('  '), 'A formation name needs 1 to 60 characters.')
  assert.equal(formationNameProblem('x'.repeat(61)), 'A formation name needs 1 to 60 characters.')
  assert.equal(formationNameProblem('2-1-2-1: box'), 'That name is used by a library formation.')
  assert.equal(formationNameProblem(' 3-3 '), 'That name is used by a library formation.')
})

