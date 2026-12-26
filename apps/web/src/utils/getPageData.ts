import { getI18n } from '../i18n/index.ts'
import {
  DEFAULT_LOCALE,
  getRoutePath,
  LOCALES,
  type HelpPage,
  type Locale,
} from './getRoutePath.ts'

export const SITE_URL = 'https://minesweeper.is'

// Legal texts exist in English only until a translation has been reviewed.
const isTranslated = (page: HelpPage | null) => page === null || page === 'how-to-play'

const getUrl = (locale: Locale, page: HelpPage | null) => `${SITE_URL}${getRoutePath(locale, page)}`

// Everything a page needs about itself, at build time and in the browser.
export const getPageData = (locale: Locale, page: HelpPage | null) => {
  const { t } = getI18n(locale)
  return {
    locale,
    page,
    // An untranslated page points search engines to the English one.
    url: getUrl(isTranslated(page) ? locale : DEFAULT_LOCALE, page),
    // The same page in each language it is translated to.
    alternates: isTranslated(page)
      ? LOCALES.map((other) => ({ locale: other, url: getUrl(other, page) }))
      : [],
    title: t(`meta.${page ?? 'home'}.title`),
    description: t(`meta.${page ?? 'home'}.description`),
  }
}

export type PageData = ReturnType<typeof getPageData>
