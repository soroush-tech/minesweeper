import { useEffect, useState } from 'react'
import { Options } from '../../utils/generateMinesweeperGrid.ts'
import { useBoardQuery } from './useBoardQuery.ts'
import { useQueryClient } from '@tanstack/react-query'
import { useGameStore } from '../store/useGameStore.ts'
import { isNotFound } from '../../utils/isNotFound.ts'

export const useBoard = (options?: Options) => {
  // Start from the saved board so a reload resumes the game in progress.
  // A finished board is not restored: the next visit starts a fresh one.
  const [id, setId] = useState<string>(() => {
    const { boardId, finishedBoardId } = useGameStore.getState()
    return boardId === finishedBoardId ? 'new' : boardId
  })
  const setBoardId = useGameStore((state) => state.setBoardId)
  const markFinished = useGameStore((state) => state.markFinished)
  const result = useBoardQuery(id, options)
  const queryClient = useQueryClient()
  const changeBoard = async (id: string) => {
    await queryClient.invalidateQueries({ queryKey: ['board', 'new'] })
    await queryClient.invalidateQueries({ queryKey: ['board', id] })
    await queryClient.refetchQueries({ queryKey: ['board', id] })
    setId(id)
  }

  // Adjust the active id to the freshly created board during render — React's
  // supported alternative to syncing state from fetched data in an effect.
  const fetchedId = result.data?.id
  if (result.isFetched && fetchedId && id !== fetchedId) {
    setId(fetchedId)
  }
  // The saved board no longer exists (e.g. IndexedDB was cleared): start over.
  if (id !== 'new' && isNotFound(result.error)) {
    setId('new')
  }

  useEffect(() => {
    if (id !== 'new') setBoardId(id)
  }, [id, setBoardId])

  const isFinished = result.data?.end != null
  useEffect(() => {
    if (isFinished && id !== 'new') markFinished(id)
  }, [isFinished, id, markFinished])

  return { result, changeBoard }
}
