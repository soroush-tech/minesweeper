import { fitAppWindow } from './fitAppWindow'

const game = { offsetWidth: 280, offsetHeight: 360 } as HTMLElement

const setStandalone = (matches: boolean) =>
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches }))

describe('fitAppWindow', () => {
  const resizeTo = vi.fn()

  beforeEach(() => {
    vi.stubGlobal('resizeTo', resizeTo)
    vi.stubGlobal('innerWidth', 1000)
    vi.stubGlobal('outerWidth', 1016)
    vi.stubGlobal('innerHeight', 700)
    vi.stubGlobal('outerHeight', 739)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    resizeTo.mockClear()
  })

  it('sizes the app window to the game and the title bar around it', () => {
    setStandalone(true)
    fitAppWindow(game)
    expect(resizeTo).toHaveBeenCalledWith(296, 399)
  })

  it('leaves a browser tab alone', () => {
    setStandalone(false)
    fitAppWindow(game)
    expect(resizeTo).not.toHaveBeenCalled()
  })

  it('does nothing where the display mode cannot be asked', () => {
    vi.stubGlobal('matchMedia', undefined)
    fitAppWindow(game)
    expect(resizeTo).not.toHaveBeenCalled()
  })
})
