import { isStandalone } from './isStandalone'

// Sizes the installed app's window to the game. A browser tab is left alone, and
// a maximised window or a phone ignores the request.
export const fitAppWindow = (game: HTMLElement) => {
  if (!isStandalone()) return
  // The request is for the outer size, which includes the system's title bar.
  window.resizeTo(
    game.offsetWidth + window.outerWidth - window.innerWidth,
    game.offsetHeight + window.outerHeight - window.innerHeight,
  )
}
