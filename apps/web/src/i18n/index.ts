import { createInstance, type i18n as I18n } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LOCALE, type Locale } from '../utils/getRoutePath.ts'
import de from './de-de.json'
import en from './en-us.json'

const resources = { 'en-us': { translation: en }, 'de-de': { translation: de } }
const instances = new Map<Locale, I18n>()

// One ready instance per language, so pre-rendering one page cannot change another's.
export const getI18n = (locale: Locale) => {
  let instance = instances.get(locale)
  if (!instance) {
    instance = createInstance()
    // Components outside a provider use the default language.
    if (locale === DEFAULT_LOCALE) instance.use(initReactI18next)
    void instance.init({
      lng: locale,
      lowerCaseLng: true,
      fallbackLng: DEFAULT_LOCALE,
      resources,
      initAsync: false,
      interpolation: { escapeValue: false },
    })
    instances.set(locale, instance)
  }
  return instance
}

getI18n(DEFAULT_LOCALE)
