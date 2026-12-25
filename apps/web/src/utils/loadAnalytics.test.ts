import { loadAnalytics } from './loadAnalytics.ts'

describe('loadAnalytics', () => {
  it('adds the Google Analytics script once', () => {
    loadAnalytics()
    loadAnalytics()

    const scripts = document.querySelectorAll<HTMLScriptElement>('script#analytics')
    expect(scripts).toHaveLength(1)
    expect(scripts[0].src).toContain('googletagmanager.com/gtag/js?id=G-')
    expect(window.dataLayer).toHaveLength(2)
  })
})
