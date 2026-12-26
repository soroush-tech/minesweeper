import { render, screen, fireEvent } from '@testing-library/react'
import { DesktopIcon } from './DesktopIcon'
import { Taskbar } from './Taskbar'
import { useFocusStore } from '../../common/store/useFocusStore'

const isOpen = () => useFocusStore.getState().open

beforeEach(() => useFocusStore.setState({ ...useFocusStore.getInitialState(), open: false }))

describe('DesktopIcon', () => {
  const renderIcon = () => {
    render(<DesktopIcon />)
    return screen.getByRole('button', { name: 'Minesweeper' })
  }

  it('opens the game on a double-click, not a single mouse click', () => {
    const icon = renderIcon()
    fireEvent.click(icon, { detail: 1 })
    expect(isOpen()).toBe(false)

    fireEvent.doubleClick(icon)
    expect(isOpen()).toBe(true)
  })

  it('opens the game from the keyboard', () => {
    fireEvent.click(renderIcon(), { detail: 0 })
    expect(isOpen()).toBe(true)
  })

  it('has no task button until the game is opened', () => {
    render(<Taskbar />)
    expect(screen.queryByRole('button', { name: 'Minesweeper' })).not.toBeInTheDocument()
  })
})
