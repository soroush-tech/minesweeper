import { HELP_PAGES, LOCALES } from '../../utils/getRoutePath'

export function onBeforePrerenderStart() {
  return LOCALES.flatMap((locale) => HELP_PAGES.map((page) => `/${locale}/${page}/`))
}
