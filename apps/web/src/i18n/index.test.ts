import { getI18n } from './index.ts'
import de from './de-de.json'
import en from './en-us.json'

const keys = (value: object, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object' ? keys(child, `${prefix}${key}.`) : `${prefix}${key}`,
  )

describe('translations', () => {
  it('has the same texts in every language', () => {
    expect(keys(de)).toEqual(keys(en))
  })

  it('keeps one instance per language', () => {
    expect(getI18n('de-de').t('menu.game')).toBe('Spiel')
    expect(getI18n('en-us').t('menu.game')).toBe('Game')
    expect(getI18n('de-de')).toBe(getI18n('de-de'))
  })
})
