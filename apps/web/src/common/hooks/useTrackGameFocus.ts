import { useEffect } from 'react'
import { useFocusStore } from '../store/useFocusStore'

// The game window and its taskbar button both count as "the game".
const GAME_SELECTOR = '.minesweeper, .taskButton, .desktopIcon'

// Follows where the player clicks and whether the page has focus.
export const useTrackGameFocus = () => {
  useEffect(() => {
    const { setActive, setPageFocused } = useFocusStore.getState()
    const onMouseDown = (event: MouseEvent) =>
      setActive((event.target as Element).closest(GAME_SELECTOR) != null)
    const onBlur = () => setPageFocused(false)
    const onFocus = () => setPageFocused(true)

    document.addEventListener('mousedown', onMouseDown)
    window.addEventListener('blur', onBlur)
    window.addEventListener('focus', onFocus)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('focus', onFocus)
    }
  }, [])
}
