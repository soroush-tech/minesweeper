import MineField from './mineField.ts'
import { type Board } from './generateMinesweeperGrid.ts'
import { IndexedDB } from '../service/db/IndexedDB'

// One hidden mine next to one revealed cell.
const finishedBoard = (win: boolean): Board => ({
  id: 'board-1',
  options: { rows: 1, cells: 2, mines: 1 },
  field: [
    [
      [-1, false, false],
      [1, true, false],
    ],
  ],
  start: '2026-07-08T10:00:00.000Z',
  end: '2026-07-08T10:00:12.000Z',
  win,
})

describe('MineField.getBoard', () => {
  // The test setup already loaded MineField, so spy on the prototype instead of mocking the module.
  const getObj = vi.spyOn(IndexedDB.prototype, 'getObj')
  afterAll(() => getObj.mockRestore())

  it('keeps the mines hidden on a won game', async () => {
    getObj.mockResolvedValue(finishedBoard(true))
    const board = (await MineField.getBoard('board-1')) as Board
    expect(board.field[0][0][0]).toBe(0)
  })

  it('shows the mines on a lost game', async () => {
    getObj.mockResolvedValue(finishedBoard(false))
    const board = (await MineField.getBoard('board-1')) as Board
    expect(board.field[0][0][0]).toBe(-1)
  })
})
