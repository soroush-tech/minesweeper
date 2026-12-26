import { useGameStore } from './useGameStore.ts'

const { getState, setState, getInitialState, persist } = useGameStore
const options = { rows: 16, cells: 16, mines: 40 }

beforeEach(() => {
  setState(getInitialState())
  localStorage.clear()
})

describe('useGameStore', () => {
  it('saves the board being played', () => {
    getState().setBoardId('board-1')
    expect(localStorage.getItem('minesweeper-game')).toContain('"boardId":"board-1"')
  })

  it('startGame stores the difficulty and drops the saved board', () => {
    getState().setBoardId('board-1')
    getState().startGame('Intermediate', options)

    expect(getState()).toMatchObject({ boardId: 'new', difficulty: 'Intermediate', options })
  })

  it('restores the saved game', async () => {
    localStorage.setItem(
      'minesweeper-game',
      JSON.stringify({ state: { boardId: 'board-7' }, version: 0 }),
    )
    await persist.rehydrate()

    expect(getState().boardId).toBe('board-7')
  })

  it('remembers the last custom size after another difficulty is picked', () => {
    getState().startGame('Custom...', { rows: 12, cells: 20, mines: 30 })
    getState().startGame('Intermediate', options)

    expect(getState().custom).toEqual({ rows: 12, cells: 20, mines: 30 })
  })
})
