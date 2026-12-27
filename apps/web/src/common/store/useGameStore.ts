import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type Options } from '../../utils/generateMinesweeperGrid'

interface GameStore {
  // The board being played; 'new' until the backend has created one.
  boardId: string
  difficulty: string
  options: Options
  // The last board size entered in Custom Field.
  custom: Options
  // A won or lost board, which is not restored again.
  finishedBoardId: string | null
  markFinished: (boardId: string) => void
  // Cells clicked on the current board.
  clicks: number
  countClick: () => void
  // Time the running game spent with the page closed, and when the timer was last alive.
  pausedMs: number
  lastSeen: number | null
  // Counts the time since `lastSeen` as paused.
  resumeClock: () => void
  tickClock: () => void
  stopClock: () => void
  setBoardId: (boardId: string) => void
  // Selects a difficulty and drops the saved board so a fresh one is created.
  startGame: (difficulty: string, options: Options) => void
}

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      boardId: 'new',
      difficulty: 'Beginner',
      options: { rows: 9, cells: 9, mines: 10 },
      custom: { rows: 8, cells: 8, mines: 10 },
      finishedBoardId: null,
      markFinished: (finishedBoardId) => set({ finishedBoardId }),
      clicks: 0,
      countClick: () => set(({ clicks }) => ({ clicks: clicks + 1 })),
      pausedMs: 0,
      lastSeen: null,
      resumeClock: () =>
        set(({ pausedMs, lastSeen }) => {
          const now = Date.now()
          return { pausedMs: pausedMs + (lastSeen == null ? 0 : now - lastSeen), lastSeen: now }
        }),
      tickClock: () => set({ lastSeen: Date.now() }),
      stopClock: () => set({ lastSeen: null }),
      setBoardId: (boardId) =>
        set((state) =>
          state.boardId === boardId ? state : { boardId, clicks: 0, pausedMs: 0, lastSeen: null },
        ),
      startGame: (difficulty, options) =>
        set({
          difficulty,
          options,
          boardId: 'new',
          clicks: 0,
          pausedMs: 0,
          lastSeen: null,
          ...(difficulty === 'Custom...' && { custom: options }),
        }),
    }),
    { name: 'minesweeper-game' },
  ),
)
