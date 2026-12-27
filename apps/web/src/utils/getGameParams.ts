import { type Board } from './generateMinesweeperGrid.ts'
import { getGameSeconds } from './getGameSeconds.ts'

// What Analytics is told about a started game.
export const getGameParams = (
  { options, field, start, end }: Board,
  { difficulty, clicks, pausedMs }: { difficulty: string; clicks: number; pausedMs: number },
) => ({
  difficulty,
  board_size: `${options.cells}x${options.rows}`,
  mines: options.mines,
  clicks,
  cells_opened: field.flat().filter(([, isRevealed]) => isRevealed).length,
  seconds: getGameSeconds(start!, end ?? new Date().toISOString(), pausedMs),
})
