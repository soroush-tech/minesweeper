import type { PageContext } from 'vike/types'
import { type PageData } from '../utils/getPageData'
import { DEFAULT_LOCALE } from '../utils/getRoutePath'

export function lang(pageContext: PageContext) {
  return (pageContext.data as PageData | undefined)?.locale ?? DEFAULT_LOCALE
}
