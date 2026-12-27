export const LOCALES = [
  'en-us',
  'cs-cz',
  'da-dk',
  'nl-nl',
  'fi-fi',
  'fr-fr',
  'de-de',
  'el-gr',
  'hu-hu',
  'it-it',
  'ja-jp',
  'ko-kr',
  'nb-no',
  'pl-pl',
  'pt-br',
  'pt-pt',
  'ru-ru',
  'sk-sk',
  'sl-si',
  'es-es',
  'sv-se',
  'tr-tr',
  'zh-cn',
] as const
export const HELP_PAGES = ['how-to-play', 'terms-and-conditions', 'privacy-policy'] as const

export type Locale = (typeof LOCALES)[number]
export type HelpPage = (typeof HELP_PAGES)[number]

export const DEFAULT_LOCALE: Locale = 'en-us'

// The address of a page. It ends in "/", as GitHub Pages serves it. The site root shows the
// default language's home page too, whose own address is this one.
export const getRoutePath = (locale: Locale, page: HelpPage | null) =>
  page ? `/${locale}/${page}/` : `/${locale}/`
