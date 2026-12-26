import { useEffect, useRef } from 'react'
import { type Board } from '../../utils/generateMinesweeperGrid.ts'
import { getGameParams } from '../../utils/getGameParams.ts'
import { trackEvent } from '../../utils/trackEvent.ts'
import { useGameStore } from '../store/useGameStore.ts'

// Reports when a game is resumed, started and finished.
export const useTrackGame = (board?: Board) => {
  const previous = useRef<Board>(undefined)

  useEffect(() => {
    if (!board?.id) return
    const before = previous.current
    previous.current = board
    const params = () => getGameParams(board, useGameStore.getState())

    if (before?.id !== board.id) {
      // First sight of this board: already started means it was saved earlier.
      if (board.start && !board.end) trackEvent('game_resumed', params())
      return
    }
    if (board.start && !before.start) trackEvent('level_start', params())
    if (board.end && !before.end) trackEvent('level_end', { ...params(), success: board.win })
  }, [board])
}
