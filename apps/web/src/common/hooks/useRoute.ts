import { createContext, useContext, useState, type MouseEvent } from 'react'
import { DEFAULT_LOCALE, type HelpPage, type Locale } from '../../utils/getRoutePath.ts'

export interface Route {
  locale: Locale
  // The help page being shown, if any.
  page: HelpPage | null
  // Without a locale, the current one is kept.
  navigate: (page: HelpPage | null, locale?: Locale) => void
  // For clicks on links to help pages.
  followLink: (event: MouseEvent, page: HelpPage) => void
}

// Provided by the router.
export const RouteContext = createContext<Route | null>(null)

// Without a router the page is only remembered here, and links do not leave.
export const useRoute = (): Route => {
  const route = useContext(RouteContext)
  const [page, setPage] = useState<HelpPage | null>(null)
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE)
  return (
    route ?? {
      locale,
      page,
      navigate: (next, nextLocale) => {
        setPage(next)
        if (nextLocale) setLocale(nextLocale)
      },
      followLink: (event, next) => {
        event.preventDefault()
        setPage(next)
      },
    }
  )
}
