const mocks = vi.hoisted(() => ({ start: vi.fn() }))

vi.mock('../service/mocks/runtime', () => ({ worker: { start: mocks.start } }))

const load = async () => (await import('./+onBeforeRenderClient')).onBeforeRenderClient

describe('onBeforeRenderClient', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.clearAllMocks()
  })

  it('waits until the mock worker is in control', async () => {
    let activateWorker = () => {}
    mocks.start.mockReturnValue(
      new Promise<void>((resolve) => {
        activateWorker = resolve
      }),
    )
    const onBeforeRenderClient = await load()
    const done = vi.fn()

    const waiting = onBeforeRenderClient().then(done)
    await vi.waitFor(() => expect(mocks.start).toHaveBeenCalled())
    expect(done).not.toHaveBeenCalled()

    activateWorker()
    await waiting
    expect(done).toHaveBeenCalled()
    expect(mocks.start).toHaveBeenCalledWith(
      expect.objectContaining({ serviceWorker: { url: '/sw.js' } }),
    )
  })

  it('starts the worker once, however often pages render', async () => {
    mocks.start.mockResolvedValue(undefined)
    const onBeforeRenderClient = await load()

    await onBeforeRenderClient()
    await onBeforeRenderClient()

    expect(mocks.start).toHaveBeenCalledTimes(1)
  })

  it('goes on when the worker fails to start', async () => {
    const error = new Error('registration failed')
    mocks.start.mockRejectedValue(error)
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const onBeforeRenderClient = await load()

    await onBeforeRenderClient()

    expect(consoleError).toHaveBeenCalledWith('msw worker error', error)
    consoleError.mockRestore()
  })
})
