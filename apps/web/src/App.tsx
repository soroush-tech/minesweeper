import './App.css'
import { MineSweeper } from './components/board/MineSweeper'
import { Taskbar } from './components/desktop'
import { useTrackGameFocus } from './common/hooks/useTrackGameFocus'

function App() {
  useTrackGameFocus()

  return (
    <div>
      <MineSweeper />
      <Taskbar />
    </div>
  )
}

export default App
