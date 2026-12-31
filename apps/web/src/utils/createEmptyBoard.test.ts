import { createEmptyBoard } from './createEmptyBoard'

describe('createEmptyBoard', () => {
  it('makes an unstarted board of the given size', () => {
    const board = createEmptyBoard({ rows: 2, cells: 3, mines: 1 })

    expect(board).toMatchObject({ id: 'new', start: null, end: null, win: false })
    expect(board.field).toHaveLength(2)
    expect(board.field[0]).toEqual([
      [0, false, false],
      [0, false, false],
      [0, false, false],
    ])
  })
})
