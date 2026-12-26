import { act, fireEvent, render, screen } from '@testing-library/react'
import { Taskbar } from './Taskbar'
import { useFocusStore } from '../../common/store/useFocusStore'

const format = (date: Date) => date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('Taskbar', () => {
  it("shows the player's local time and keeps it current", () => {
    vi.setSystemTime(new Date(2026, 11, 25, 15, 28, 59))
    render(<Taskbar />)
    expect(screen.getByRole('time').textContent).toBe(format(new Date(2026, 11, 25, 15, 28)))

    act(() => vi.advanceTimersByTime(1000))

    expect(screen.getByRole('time').textContent).toBe(format(new Date(2026, 11, 25, 15, 29)))
  })

  it('presses the task button in while the game is focused', () => {
    useFocusStore.setState({ active: false, pageFocused: true })
    render(<Taskbar />)
    const button = screen.getByRole('button', { name: 'Minesweeper' })
    expect(button).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(button)

    expect(button).toHaveAttribute('aria-pressed', 'true')
  })
})
