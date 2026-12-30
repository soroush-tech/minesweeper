import { precacheGame } from './precacheGame'

describe('precacheGame', () => {
  afterEach(() => {
    Reflect.deleteProperty(navigator, 'serviceWorker')
  })

  it('asks the active worker to cache the game', async () => {
    const postMessage = vi.fn()
    Object.defineProperty(navigator, 'serviceWorker', {
      value: { ready: Promise.resolve({ active: { postMessage } }) },
      configurable: true,
    })

    precacheGame()

    await vi.waitFor(() => expect(postMessage).toHaveBeenCalledWith('PRECACHE'))
  })

  it('does nothing in a browser without service workers', () => {
    expect(() => precacheGame()).not.toThrow()
  })
})
