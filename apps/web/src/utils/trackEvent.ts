import { useConsentStore } from '../common/store/useConsentStore.ts'
import { gtag } from './gtag.ts'
import { loadAnalytics } from './loadAnalytics.ts'

// Reports to Google Analytics. Nothing is sent unless the player has agreed.
export const trackEvent = (name: string, params: Record<string, unknown> = {}) => {
  if (useConsentStore.getState().consent !== 'granted') return
  // An event can happen before the consent dialog has loaded analytics.
  loadAnalytics()
  gtag('event', name, params)
}
