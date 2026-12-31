import { reactivateWorker } from './reactivateWorker'

const createContainer = () => {
  const container = Object.assign(new EventTarget(), {
    controller: { postMessage: vi.fn() },
    startMessages: vi.fn(),
  })
  Object.defineProperty(navigator, 'serviceWorker', { value: container, configurable: true })
  return container
}

const reply = (container: EventTarget, type: string) =>
  container.dispatchEvent(new MessageEvent('message', { data: { type } }))

describe('reactivateWorker', () => {
  afterEach(() => {
    vi.useRealTimers()
    Reflect.deleteProperty(navigator, 'serviceWorker')
  })

  it('does nothing without a worker in control', async () => {
    await expect(reactivateWorker()).resolves.toBeUndefined()
  })

  it('waits until the worker has taken the tab back', async () => {
    const container = createContainer()
    const done = vi.fn()

    const waiting = reactivateWorker().then(done)
    expect(container.controller.postMessage).toHaveBeenCalledWith('MOCK_ACTIVATE')
    reply(container, 'KEEPALIVE_RESPONSE')
    await Promise.resolve()
    expect(done).not.toHaveBeenCalled()

    reply(container, 'MOCKING_ENABLED')
    await waiting
    expect(done).toHaveBeenCalled()
  })

  it('goes on when the worker does not answer', async () => {
    vi.useFakeTimers()
    createContainer()

    const waiting = reactivateWorker()
    await vi.advanceTimersByTimeAsync(1000)

    await expect(waiting).resolves.toBeUndefined()
  })
})
