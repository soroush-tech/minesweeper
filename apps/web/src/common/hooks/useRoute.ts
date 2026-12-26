import { createContext, useContext, useState, type MouseEvent } from 'react'
import { DEFAULT_LOCALE, type HelpPage, type Locale } from '../../utils/getRoutePath.ts'

export interface Route {
  locale: Locale
  // The help page being shown, if any.
  page: HelpPage | null
  navigate: (page: HelpPage | null) => void
  // For clicks on links to help pages.
  followLink: (event: MouseEvent, page: HelpPage) => void
}

// Provided by the router.
export const RouteContext = createContext<Route | null>(null)

// Without a router the page is only remembered here, and links do not leave.
export const useRoute = (): Route => {
  const route = useContext(RouteContext)
  const [page, setPage] = useState<HelpPage | null>(null)
  return (
    route ?? {
      locale: DEFAULT_LOCALE,
      page,
      navigate: setPage,
      followLink: (event, next) => {
        event.preventDefault()
        setPage(next)
      },
    }
  )
}
