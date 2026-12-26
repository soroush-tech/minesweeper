import { FC } from 'react'
import { Display } from '../../common/components/Display'
import { calculateTimeDifferenceInSeconds } from '../../utils/calculateTimeDifferenceInSeconds.js'
import { useEffect, useState } from 'react'
import { useGameStore } from '../../common/store/useGameStore'

interface TimerCounter {
  start?: string | null
  end?: string | null
}

export const TimerCounter: FC<TimerCounter> = ({ start, end }) => {
  // `now` advances once per second while the game is running so the derived
  // elapsed time keeps ticking, without setting state in the effect body.
  const [now, setNow] = useState(() => Date.now())
  const pausedMs = useGameStore((state) => state.pausedMs)
  useEffect(() => {
    if (start == null) {
      return
    }
    const { resumeClock, tickClock, stopClock } = useGameStore.getState()
    if (end != null) {
      stopClock()
      return
    }
    // The timer is paused while the page is closed.
    resumeClock()
    const intervalId = setInterval(() => {
      tickClock()
      setNow(Date.now())
    }, 1000)
    // `pageshow` with `persisted` is a return through the back/forward cache.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) resumeClock()
    }
    window.addEventListener('pagehide', tickClock)
    window.addEventListener('pageshow', onPageShow)
    return () => {
      clearInterval(intervalId)
      window.removeEventListener('pagehide', tickClock)
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [start, end])

  const reference = end ?? new Date(now).toISOString()
  // `now` can lag behind `start` until the first interval tick, so clamp to
  // avoid rendering a negative elapsed time.
  const timeDifference =
    start == null
      ? 0
      : Math.max(
          0,
          Math.round(calculateTimeDifferenceInSeconds(start, reference) - pausedMs / 1000),
        )

  return (
    <div className="minesCounter">
      <Display display={timeDifference} initValue="0" />
    </div>
  )
}
