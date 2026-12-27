import { useConsentStore } from '../common/store/useConsentStore.ts'
import { trackEvent } from './trackEvent.ts'

const sent = () => (window.dataLayer ?? []).map((args) => Array.from(args as ArrayLike<unknown>))

describe('trackEvent', () => {
  afterEach(() => useConsentStore.setState({ consent: null }))

  it('sends nothing without consent', () => {
    trackEvent('level_start')
    useConsentStore.setState({ consent: 'denied' })
    trackEvent('level_start')

    expect(sent()).toEqual([])
  })

  it('configures analytics before the first event', () => {
    useConsentStore.setState({ consent: 'granted' })

    trackEvent('level_start', { difficulty: 'Beginner' })

    expect(sent().map(([command]) => command)).toEqual(['js', 'config', 'event'])
    expect(sent()[2]).toEqual(['event', 'level_start', { difficulty: 'Beginner' }])
  })
})
