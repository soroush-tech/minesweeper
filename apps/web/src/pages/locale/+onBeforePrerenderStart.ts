import { LOCALES } from '../../utils/getRoutePath'

export function onBeforePrerenderStart() {
  return LOCALES.map((locale) => `/${locale}/`)
}
