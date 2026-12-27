import type { PageContext } from 'vike/types'
import { getPageData } from '../utils/getPageData'
import { DEFAULT_LOCALE } from '../utils/getRoutePath'
import { parseRoute } from '../utils/parseRoute'

// Runs at build time and again in the browser, so changing page needs no server.
export function data(pageContext: PageContext) {
  const route = parseRoute(pageContext.urlPathname)
  return getPageData(route?.locale ?? DEFAULT_LOCALE, route?.page ?? null)
}
