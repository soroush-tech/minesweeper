import { useEffect, useState } from 'react'
import './taskbar.css'
import windowIcon from '../../assets/window-icon.svg'
import speakerIcon from '../../assets/tray-speaker.svg'
import monitorIcon from '../../assets/tray-monitor.svg'

// The player's own clock: their time zone and 12/24-hour preference.
const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

// The classic Windows taskbar. The task button and tray icons are decorative.
export const Taskbar = () => {
  const [time, setTime] = useState(() => formatTime(new Date()))
  useEffect(() => {
    const intervalId = setInterval(() => setTime(formatTime(new Date())), 1000)
    return () => clearInterval(intervalId)
  }, [])

  return (
    <footer className="taskbar">
      <span className="taskButton">
        <img src={windowIcon} alt="" />
        Minesweeper
      </span>
      <span className="tray">
        <img src={speakerIcon} alt="" />
        <img src={monitorIcon} alt="" />
        <time>{time}</time>
      </span>
    </footer>
  )
}
