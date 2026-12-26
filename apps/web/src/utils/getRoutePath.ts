export const LOCALES = ['en-us', 'de-de'] as const
export const HELP_PAGES = ['how-to-play', 'terms-and-conditions', 'privacy-policy'] as const

export type Locale = (typeof LOCALES)[number]
export type HelpPage = (typeof HELP_PAGES)[number]

export const DEFAULT_LOCALE: Locale = 'en-us'

// The address of a page. It ends in "/", as GitHub Pages serves it; the home page in
// the default language is the site root.
export const getRoutePath = (locale: Locale, page: HelpPage | null) => {
  if (page) return `/${locale}/${page}/`
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`
}
