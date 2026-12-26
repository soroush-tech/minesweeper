import type { PageContext } from 'vike/types'
import { type PageData } from '../utils/getPageData'

export function title(pageContext: PageContext) {
  return (pageContext.data as PageData | undefined)?.title ?? 'Minesweeper Online'
}
