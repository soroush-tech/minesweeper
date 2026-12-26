import { gtag } from './gtag.ts'

export const ANALYTICS_ID = 'G-FGZKK2H1Q4'

// Adds Google Analytics to the page. Call only once the player has agreed.
export const loadAnalytics = () => {
  // Undo an earlier No given on this page.
  Object.assign(window, { [`ga-disable-${ANALYTICS_ID}`]: false })
  if (document.getElementById('analytics')) return

  gtag('js', new Date())
  gtag('config', ANALYTICS_ID)

  const script = document.createElement('script')
  script.id = 'analytics'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`
  document.head.appendChild(script)
}
