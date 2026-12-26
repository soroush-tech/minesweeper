import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { onCLS, onINP, onLCP, type Metric } from 'web-vitals'
import { type Board } from '../../utils/generateMinesweeperGrid.ts'
import { getGameParams } from '../../utils/getGameParams.ts'
import { trackEvent } from '../../utils/trackEvent.ts'
import { useFlagStore } from '../store/useFlagStore.ts'
import { useFocusStore } from '../store/useFocusStore.ts'
import { useGameStore } from '../store/useGameStore.ts'

const reportError = (error: unknown) =>
  // Analytics keeps at most 100 characters of a parameter.
  trackEvent('exception', { description: String(error).slice(0, 100), fatal: false })

const reportVital = ({ name, id, value, delta }: Metric) =>
  trackEvent(name, { value: delta, metric_id: id, metric_value: value, metric_delta: delta })

// Reports what happens around the game: leaving it unfinished, the window,
// settings, errors and load performance. Mount once.
export const useTrackApp = () => {
  const queryClient = useQueryClient()

  useEffect(() => {
    onCLS(reportVital)
    onINP(reportVital)
    onLCP(reportVital)
  }, [])

  useEffect(() => {
    const reportGameLeft = (reason: 'window' | 'page') => {
      const game = useGameStore.getState()
      const board = queryClient.getQueryData<Board>(['board', game.boardId])
      if (!board?.start || board.end) return
      trackEvent('game_left', {
        ...getGameParams(board, game),
        reason,
        // Lets the event outlive the page.
        transport_type: 'beacon',
      })
    }
    const onPageHide = () => {
      // A closed window was already reported.
      if (useFocusStore.getState().open) reportGameLeft('page')
    }
    const onError = (event: ErrorEvent) => reportError(event.message)
    const onRejection = (event: PromiseRejectionEvent) => reportError(event.reason)

    const unsubscribeWindow = useFocusStore.subscribe(({ open }, before) => {
      if (open === before.open) return
      trackEvent(open ? 'window_reopened' : 'window_closed')
      if (!open) reportGameLeft('window')
    })
    const unsubscribeSettings = useFlagStore.subscribe((state, before) => {
      for (const setting of ['marks', 'color'] as const) {
        if (state[setting] !== before[setting]) {
          trackEvent('setting_changed', { setting, enabled: state[setting] })
        }
      }
    })
    window.addEventListener('pagehide', onPageHide)
    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)
    return () => {
      unsubscribeWindow()
      unsubscribeSettings()
      window.removeEventListener('pagehide', onPageHide)
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onRejection)
    }
  }, [queryClient])
}
