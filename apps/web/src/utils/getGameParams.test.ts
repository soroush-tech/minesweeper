import { getGameParams } from './getGameParams.ts'

describe('getGameParams', () => {
  it('describes the game, leaving paused time out', () => {
    const board = {
      id: 'a',
      options: { rows: 1, cells: 3, mines: 1 },
      field: [
        [
          [1, true, false],
          [0, true, false],
          [0, false, false],
        ],
      ],
      start: '2026-01-01T00:00:00.000Z',
      end: '2026-01-01T00:00:30.000Z',
      win: false,
    } as Parameters<typeof getGameParams>[0]

    expect(getGameParams(board, { difficulty: 'Custom...', clicks: 1, pausedMs: 10_000 })).toEqual({
      difficulty: 'Custom...',
      board_size: '3x1',
      mines: 1,
      clicks: 1,
      cells_opened: 2,
      seconds: 20,
    })
  })
})
