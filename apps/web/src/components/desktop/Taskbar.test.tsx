import { act, render, screen } from '@testing-library/react'
import { Taskbar } from './Taskbar'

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
})
