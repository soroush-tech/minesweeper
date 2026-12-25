import './App.css'
import { MineSweeper } from './components/board/MineSweeper'
import { DesktopIcon, Taskbar } from './components/desktop'
import { useTrackGameFocus } from './common/hooks/useTrackGameFocus'

function App() {
  useTrackGameFocus()

  return (
    <div>
      <DesktopIcon />
      <MineSweeper />
      <Taskbar />
    </div>
  )
}

export default App
