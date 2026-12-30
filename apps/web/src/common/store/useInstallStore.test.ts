import { useInstallStore } from './useInstallStore'

const offer = () => {
  const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
    prompt: vi.fn(() => Promise.resolve()),
  })
  window.dispatchEvent(event)
  return event
}

describe('useInstallStore', () => {
  beforeEach(() => useInstallStore.setState({ offer: null }))

  it('holds the offer back until the player asks, and uses it once', () => {
    const event = offer()
    expect(event.defaultPrevented).toBe(true)

    useInstallStore.getState().install()
    useInstallStore.getState().install()

    expect(event.prompt).toHaveBeenCalledTimes(1)
    expect(useInstallStore.getState().offer).toBeNull()
  })

  it('drops the offer once the game is installed', () => {
    offer()

    window.dispatchEvent(new Event('appinstalled'))

    expect(useInstallStore.getState().offer).toBeNull()
  })
})
