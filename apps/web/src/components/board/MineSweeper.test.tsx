import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { renderWithProvider } from '../../renderWithProvider'
import { server } from '../../service/mocks/server'
import { fitAppWindow } from '../../utils/fitAppWindow'
import { MineSweeper } from './MineSweeper'

vi.mock('../../utils/fitAppWindow', () => ({ fitAppWindow: vi.fn() }))

describe('MineSweeper', () => {
  afterEach(() => vi.unstubAllGlobals())

  beforeEach(() => {
    // Tests have no database, and the board is not what is tested here.
    server.use(http.get('/board/new', () => new HttpResponse(null, { status: 500 })))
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
