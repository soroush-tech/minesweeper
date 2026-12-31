import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { renderWithProvider } from '../../renderWithProvider'
import { server } from '../../service/mocks/server'
import { fitAppWindow } from '../../utils/fitAppWindow'
import { MineSweeper } from './MineSweeper'
import { useFlagStore } from '../../common/store/useFlagStore'
import { useFocusStore } from '../../common/store/useFocusStore'

vi.mock('../../utils/fitAppWindow', () => ({ fitAppWindow: vi.fn() }))

describe('MineSweeper', () => {
  afterEach(() => vi.unstubAllGlobals())

  beforeEach(() => {
    // Tests have no database, and the board is not what is tested here.
    server.use(http.get('/board/new', () => new HttpResponse(null, { status: 500 })))
  })

  it('is grey both with colour off and while it has no focus', () => {
    useFlagStore.setState({ color: false })
    useFocusStore.setState({ active: false })
    const { container } = render(renderWithProvider(MineSweeper))

    expect(container.querySelector('.minesweeper')).toHaveClass('grayscale', 'blurred')
    useFlagStore.setState({ color: true })
    useFocusStore.setState({ active: true })
  })

  it('fits the app window to the game whenever the game changes size', () => {
    let resize = () => {}
    const observe = vi.fn()
    const disconnect = vi.fn()
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          resize = callback
        }
        observe = observe
        disconnect = disconnect
      },
    )
    const { unmount } = render(renderWithProvider(MineSweeper))
    const game = screen.getByText('Minesweeper').closest('.window')
    expect(observe).toHaveBeenCalledWith(game)

    resize()
    expect(fitAppWindow).toHaveBeenCalledWith(game)

    unmount()
    expect(disconnect).toHaveBeenCalled()
  })
})
