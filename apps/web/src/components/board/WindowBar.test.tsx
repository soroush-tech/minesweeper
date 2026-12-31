import { LOCALES } from '../../utils/getRoutePath'
import { act, render, screen, fireEvent } from '@testing-library/react'
import { WindowBar } from './WindowBar'
import { useFlagStore } from '../../common/store/useFlagStore'

const markCheckFor = (label: string) =>
  screen.getByText(label).closest('.menuDropdownItem')?.querySelector('.menuCheck')?.textContent

describe('WindowBar', () => {
  beforeEach(() => useFlagStore.setState({ marks: true, color: true }))

  it('keeps the Game dropdown closed by default', () => {
    render(<WindowBar />)
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('opens the Game dropdown on click with the expected entries', () => {
    render(<WindowBar />)
    fireEvent.click(screen.getByText('Game'))

    expect(screen.getByRole('menu')).toBeInTheDocument()
    const labels = screen
      .getAllByRole('menuitem')
      .map((item) => item.querySelector('.menuLabel')?.textContent)
    expect(labels).toEqual([
      'New',
      'Beginner',
      'Intermediate',
      'Expert',
      'Custom...',
      'Marks (?)',
      'Color',
      'Best Times...',
      'Language',
      'Exit',
    ])
  })

  it('checks the active difficulty alongside Marks and Color, and shows the shortcut', () => {
    render(<WindowBar activeDifficulty="Expert" />)
    fireEvent.click(screen.getByText('Game'))

    const checked = screen
      .getAllByRole('menuitem')
      .filter((item) => item.querySelector('.menuCheck')?.textContent === '✓')
      .map((item) => item.querySelector('.menuLabel')?.textContent)
    expect(checked).toEqual(['Expert', 'Marks (?)', 'Color'])
    expect(screen.getByText('F2')).toBeInTheDocument()
  })

  it('toggles the dropdown closed on a second Game click', () => {
    render(<WindowBar />)
    fireEvent.click(screen.getByText('Game'))
    fireEvent.click(screen.getByText('Game'))
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('closes the dropdown when clicking outside', () => {
    render(<WindowBar />)
    fireEvent.click(screen.getByText('Game'))
    fireEvent.mouseDown(document.body)
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('fires onSelect with the chosen entry and closes the dropdown', () => {
    const onSelect = vi.fn()
    render(<WindowBar onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Game'))
    fireEvent.click(screen.getByText('Expert'))

    expect(onSelect).toHaveBeenCalledWith('Expert')
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('fires onSelect with "Custom..." when Custom is clicked', () => {
    const onSelect = vi.fn()
    render(<WindowBar onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Game'))
    fireEvent.click(screen.getByText('Custom...'))

    expect(onSelect).toHaveBeenCalledWith('Custom...')
  })

  it('toggles the Marks (?) option without firing onSelect', () => {
    const onSelect = vi.fn()
    render(<WindowBar onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Game'))
    expect(markCheckFor('Marks (?)')).toBe('✓')

    fireEvent.click(screen.getByText('Marks (?)'))
    expect(useFlagStore.getState().marks).toBe(false)
    expect(onSelect).not.toHaveBeenCalled()

    fireEvent.click(screen.getByText('Game'))
    expect(markCheckFor('Marks (?)')).toBe('')
  })

  it('opens the Game dropdown with the G key', () => {
    render(<WindowBar />)
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'g' })
    expect(screen.getByRole('menu')).toBeInTheDocument()
  })

  it('opens the Help dropdown on click with its entries', () => {
    const onSelect = vi.fn()
    render(<WindowBar onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Help'))

    const labels = screen
      .getAllByRole('menuitem')
      .map((item) => item.querySelector('.menuLabel')?.textContent)
    expect(labels).toEqual(['Help Topics', 'Cookie Settings', 'About Minesweeper'])
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('fires onSelect for Help Topics and About Minesweeper', () => {
    const onSelect = vi.fn()
    render(<WindowBar onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Help'))
    fireEvent.click(screen.getByText('Help Topics'))
    expect(onSelect).toHaveBeenCalledWith('Help Topics')

    fireEvent.click(screen.getByText('Help'))
    fireEvent.click(screen.getByText('About Minesweeper'))
    expect(onSelect).toHaveBeenCalledWith('About Minesweeper')
  })

  it('opens the Help dropdown with the H key', () => {
    render(<WindowBar />)
    fireEvent.keyDown(document, { key: 'h' })
    expect(screen.getByText('Help Topics')).toBeInTheDocument()
  })

  it('opens only one menu at a time, and F2 closes any open menu', () => {
    render(<WindowBar />)
    fireEvent.click(screen.getByText('Game'))
    fireEvent.keyDown(document, { key: 'h' })
    expect(screen.queryByText('New')).not.toBeInTheDocument()
    expect(screen.getByText('Help Topics')).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'F2' })
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('toggles the Color option without firing onSelect', () => {
    const onSelect = vi.fn()
    render(<WindowBar onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Game'))
    expect(markCheckFor('Color')).toBe('✓')

    fireEvent.click(screen.getByText('Color'))
    expect(useFlagStore.getState().color).toBe(false)
    expect(onSelect).not.toHaveBeenCalled()

    fireEvent.click(screen.getByText('Game'))
    expect(markCheckFor('Color')).toBe('')
  })

  it('lists the languages beside the Language entry', () => {
    render(<WindowBar />)
    fireEvent.click(screen.getByText('Game'))
    expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument()

    const entry = screen.getByRole('menuitem', { name: /Language/ })
    fireEvent.mouseEnter(entry.parentElement!)
    expect(screen.getAllByRole('menuitemradio')).toHaveLength(LOCALES.length)
    expect(screen.getAllByRole('menuitemradio')[0]).toHaveTextContent('English')
    expect(screen.getByRole('menuitemradio', { name: /English/ })).toHaveAttribute(
      'aria-checked',
      'true',
    )

    fireEvent.mouseLeave(entry.parentElement!)
    expect(screen.queryByRole('menuitemradio')).not.toBeInTheDocument()

    fireEvent.click(entry)
    fireEvent.click(screen.getByRole('menuitemradio', { name: /Deutsch/ }))
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })
})

describe('WindowBar install entry', () => {
  it('is offered only when the browser can install the game', () => {
    const prompt = vi.fn(() => Promise.resolve())
    render(<WindowBar />)
    fireEvent.click(screen.getByText('Game'))
    expect(screen.queryByText('Install App')).toBeNull()

    act(() => {
      window.dispatchEvent(Object.assign(new Event('beforeinstallprompt'), { prompt }))
    })
    fireEvent.click(screen.getByText('Install App'))

    expect(prompt).toHaveBeenCalled()
  })

  it('lists the languages in a native dropdown in the installed app', () => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }))
    render(<WindowBar />)
    fireEvent.click(screen.getByText('Game'))
    const select = screen.getByRole('combobox', { name: 'Language' })
    expect(select).toHaveValue('en-us')
    expect(screen.getAllByRole('option')).toHaveLength(23)

    // Typing in the list does not set off the menu shortcuts.
    fireEvent.keyDown(select, { key: 'g' })
    expect(select).toBeInTheDocument()

    fireEvent.change(select, { target: { value: 'de-de' } })
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
    vi.unstubAllGlobals()
  })
})
