import { renderHook } from '@testing-library/react'
import { useTrackGame } from './useTrackGame.ts'
import { trackEvent } from '../../utils/trackEvent.ts'
import { type Board } from '../../utils/generateMinesweeperGrid.ts'

vi.mock('../../utils/trackEvent.ts', () => ({ trackEvent: vi.fn() }))

const makeBoard = (overrides: Partial<Board> = {}): Board => ({
  id: 'a',
  options: { rows: 9, cells: 9, mines: 10 },
  field: [],
  start: null,
  end: null,
  win: false,
  ...overrides,
})

const start = '2026-01-01T00:00:00.000Z'
const names = () => vi.mocked(trackEvent).mock.calls.map(([name]) => name)

describe('useTrackGame', () => {
  beforeEach(() => vi.mocked(trackEvent).mockClear())

  const track = (first?: Board) =>
    renderHook(({ board }) => useTrackGame(board), { initialProps: { board: first } })

  it('reports a game starting and finishing', () => {
    const { rerender } = track(makeBoard())
    rerender({ board: makeBoard({ start }) })
    rerender({ board: makeBoard({ start, end: start, win: true }) })

    expect(names()).toEqual(['level_start', 'level_end'])
    expect(vi.mocked(trackEvent).mock.calls[1][1]).toMatchObject({ success: true })
  })

  it('reports a saved game being resumed, once', () => {
    const { rerender } = track()
    rerender({ board: makeBoard({ start }) })
    rerender({ board: makeBoard({ start }) })

    expect(names()).toEqual(['game_resumed'])
  })
})
