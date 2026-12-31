import { type Board, generateMinesweeperGrid, type Options } from './generateMinesweeperGrid'

// The board as it looks before the backend answers: the right size, with nothing in it.
export const createEmptyBoard = (options: Options): Board => ({
  id: 'new',
  options,
  field: generateMinesweeperGrid(options),
  start: null,
  end: null,
  win: false,
})
