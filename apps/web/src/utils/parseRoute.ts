import { HELP_PAGES, LOCALES, type HelpPage, type Locale } from './getRoutePath.ts'

// Reads "/<locale>/" or "/<locale>/<help page>/". Null for any other address.
export const parseRoute = (pathname: string) => {
  const [locale, page, ...rest] = pathname.split('/').filter(Boolean)
  if (rest.length || !LOCALES.includes(locale as Locale)) return null
  if (page && !HELP_PAGES.includes(page as HelpPage)) return null
  return { locale: locale as Locale, page: (page as HelpPage) ?? null }
}
