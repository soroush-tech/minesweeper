export const LOCALES = ['en-us', 'de-de'] as const
export const HELP_PAGES = ['how-to-play', 'terms-and-conditions', 'privacy-policy'] as const

export type Locale = (typeof LOCALES)[number]
export type HelpPage = (typeof HELP_PAGES)[number]

export const DEFAULT_LOCALE: Locale = 'en-us'

// The address of a page. It ends in "/", as GitHub Pages serves it. The site root shows the
// default language's home page too, whose own address is this one.
export const getRoutePath = (locale: Locale, page: HelpPage | null) =>
  page ? `/${locale}/${page}/` : `/${locale}/`
