import './App.css'
import { MineSweeper } from './components/board/MineSweeper'
import { DesktopIcon, Taskbar } from './components/desktop'
import { useTrackGameFocus } from './common/hooks/useTrackGameFocus'
import { useTrackApp } from './common/hooks/useTrackApp'

function App() {
  useTrackGameFocus()
  useTrackApp()

  return (
    <div>
      <DesktopIcon />
      <MineSweeper />
      <Taskbar />
    </div>
  )
}

export default App
