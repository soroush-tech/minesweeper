import { ANALYTICS_ID } from './loadAnalytics.ts'

// Stops Google Analytics on this page and deletes the cookies it set.
export const disableAnalytics = () => {
  Object.assign(window, { [`ga-disable-${ANALYTICS_ID}`]: true })

  // The cookies may sit on this host or on a parent domain.
  const parts = window.location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)]
  document.cookie
    .split('; ')
    .map((cookie) => cookie.split('=')[0])
    .filter((name) => name.startsWith('_ga'))
    .forEach((name) => {
      domains.forEach((domain) => {
        document.cookie = `${name}=; path=/; max-age=0${domain}`
      })
    })
}
