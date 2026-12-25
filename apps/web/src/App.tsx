import './App.css'
import { MineSweeper } from './components/board/MineSweeper'
import { Taskbar } from './components/desktop'

function App() {
  return (
    <div>
      <MineSweeper />
      <Taskbar />
    </div>
  )
}

export default App
