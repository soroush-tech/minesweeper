import type { PageContext } from 'vike/types'
import { type PageData } from '../utils/getPageData'

// Vike updates the title and description on a page change, but not these.
export function onAfterRenderClient(pageContext: PageContext) {
  const url = (pageContext.data as PageData | undefined)?.url
  if (!url) return
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
}
