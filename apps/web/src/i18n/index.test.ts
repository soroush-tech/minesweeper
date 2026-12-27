import { getI18n } from './index.ts'
import { LOCALES, type Locale } from '../utils/getRoutePath.ts'

const keys = (value: object, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object' ? keys(child, `${prefix}${key}.`) : `${prefix}${key}`,
  )

const texts = (locale: Locale) =>
  keys(getI18n(locale).getResourceBundle(locale, 'translation') as object)

describe('translations', () => {
  it.each(LOCALES)('has every text in %s', (locale) => {
    expect(texts(locale)).toEqual(texts('en-us'))
  })

  it('keeps one instance per language', () => {
    expect(getI18n('de-de').t('menu.game')).toBe('Spiel')
    expect(getI18n('en-us').t('menu.game')).toBe('Game')
    expect(getI18n('de-de')).toBe(getI18n('de-de'))
  })
})
