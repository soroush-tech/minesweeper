import { precacheGame } from './precacheGame'

const setServiceWorker = (active: { postMessage: () => void }) => {
  const container = Object.assign(new EventTarget(), {
    ready: Promise.resolve({ active }),
    controller: null as typeof active | null,
  })
  Object.defineProperty(navigator, 'serviceWorker', { value: container, configurable: true })
  return container
}

describe('precacheGame', () => {
  afterEach(() => {
    Reflect.deleteProperty(navigator, 'serviceWorker')
  })

  it('asks the active worker to cache the game', async () => {
    const postMessage = vi.fn()
    setServiceWorker({ postMessage })

    precacheGame()

    await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith('PRECACHE'))
  })

  it('asks a new worker that takes over too', () => {
    const container = setServiceWorker({ postMessage: vi.fn() })
    const postMessage = vi.fn()

    precacheGame()
    container.controller = { postMessage }
    container.dispatchEvent(new Event('controllerchange'))

    expect(postMessage).toHaveBeenCalledWith('PRECACHE')
  })

  it('does nothing in a browser without service workers', () => {
    expect(() => precacheGame()).not.toThrow()
  })
})
