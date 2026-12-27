import { calculateTimeDifferenceInSeconds } from './calculateTimeDifferenceInSeconds.js'

// Whole seconds a game has been played, leaving out the time it was paused.
export const getGameSeconds = (start: string, until: string, pausedMs: number) =>
  Math.max(0, Math.round(calculateTimeDifferenceInSeconds(start, until) - pausedMs / 1000))
