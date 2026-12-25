import { type MouseEvent } from 'react'
import './desktopIcon.css'
import windowIcon from '../../assets/window-icon.svg'
import shortcutIcon from '../../assets/shortcut-arrow.svg'
import { useFocusStore } from '../../common/store/useFocusStore'

// The desktop shortcut that opens the game: double-click with a mouse, a single
// tap on touch screens, or Enter from the keyboard.
export const DesktopIcon = () => {
  const openGame = useFocusStore((state) => state.openGame)

  const handleClick = (event: MouseEvent) => {
    const { pointerType } = event.nativeEvent as PointerEvent
    // Keyboard activation reports a click count of 0.
    if (event.detail === 0 || pointerType === 'touch') openGame()
  }

  return (
    <button className="desktopIcon" onClick={handleClick} onDoubleClick={openGame}>
      <span className="desktopIconImage">
        <img src={windowIcon} alt="" />
        <img className="shortcutArrow" src={shortcutIcon} alt="" />
      </span>
      Minesweeper
    </button>
  )
}
