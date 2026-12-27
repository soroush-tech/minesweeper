import { useEffect, useState } from 'react'
import { useHydrated } from 'vike-react/useHydrated'
import './taskbar.css'
import { selectGameFocused, useFocusStore } from '../../common/store/useFocusStore'
import windowIcon from '../../assets/window-icon.svg'
import speakerIcon from '../../assets/tray-speaker.svg'
import monitorIcon from '../../assets/tray-monitor.svg'

// The player's own clock: their time zone and 12/24-hour preference.
const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

// The classic Windows taskbar. The task button focuses the game; tray icons are decorative.
export const Taskbar = () => {
  const [time, setTime] = useState(() => formatTime(new Date()))
  useEffect(() => {
    const intervalId = setInterval(() => setTime(formatTime(new Date())), 1000)
    return () => clearInterval(intervalId)
  }, [])

  // The clock is the visitor's, so the pre-built page leaves it out.
  const hydrated = useHydrated()

  const open = useFocusStore((state) => state.open)
  const focused = useFocusStore(selectGameFocused)
  const setActive = useFocusStore((state) => state.setActive)

  return (
    <footer className="taskbar">
      {open && (
        <button className="taskButton" aria-pressed={focused} onClick={() => setActive(true)}>
          <img src={windowIcon} alt="" />
          <span className="taskbarLabel">Minesweeper</span>
        </button>
      )}
      <span className="tray">
        <img src={speakerIcon} alt="" />
        <img src={monitorIcon} alt="" />
        <time className="taskbarLabel">{hydrated && time}</time>
      </span>
    </footer>
  )
}
