import { MineField } from './MineField'
import { MinesCounter } from './MinesCounter'
import { ObserverFace } from './ObserverFace'
import { TimerCounter } from './TimerCounter'
import { createEmptyBoard } from '../../utils/createEmptyBoard'
import { type Options } from '../../utils/generateMinesweeperGrid'

// What the pre-built page shows until the game can run. It asks the backend for nothing.
export const EmptyBoard = ({ options }: { options: Options }) => {
  const board = createEmptyBoard(options)
  return (
    <div className="board">
      <div className="header">
        <MinesCounter board={board} />
        <ObserverFace board={board} changeBoard={async () => {}} />
        <TimerCounter />
      </div>
      <MineField board={board} />
    </div>
  )
}
