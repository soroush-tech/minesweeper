import type { PageContext } from 'vike/types'
import { type PageData } from '../utils/getPageData'

export function description(pageContext: PageContext) {
  return (pageContext.data as PageData | undefined)?.description
}
