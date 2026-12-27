import type { PageContext } from 'vike/types'
import { parseRoute } from '../../utils/parseRoute'

export function route(pageContext: PageContext) {
  const match = parseRoute(pageContext.urlPathname)
  return match != null && match.page == null && { routeParams: { locale: match.locale } }
}
