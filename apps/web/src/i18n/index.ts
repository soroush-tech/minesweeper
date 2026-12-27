import { createInstance, type i18n as I18n } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LOCALE, type Locale } from '../utils/getRoutePath.ts'
import cs from './cs-cz.json'
import da from './da-dk.json'
import de from './de-de.json'
import el from './el-gr.json'
import en from './en-us.json'
import es from './es-es.json'
import fi from './fi-fi.json'
import fr from './fr-fr.json'
import hu from './hu-hu.json'
import it from './it-it.json'
import ja from './ja-jp.json'
import ko from './ko-kr.json'
import nb from './nb-no.json'
import nl from './nl-nl.json'
import pl from './pl-pl.json'
import pt from './pt-br.json'
import ptPT from './pt-pt.json'
import ru from './ru-ru.json'
import sk from './sk-sk.json'
import sl from './sl-si.json'
import sv from './sv-se.json'
import tr from './tr-tr.json'
import zh from './zh-cn.json'

const resources = {
  'en-us': { translation: en },
  'cs-cz': { translation: cs },
  'da-dk': { translation: da },
  'nl-nl': { translation: nl },
  'fi-fi': { translation: fi },
  'fr-fr': { translation: fr },
  'de-de': { translation: de },
  'el-gr': { translation: el },
  'hu-hu': { translation: hu },
  'it-it': { translation: it },
  'ja-jp': { translation: ja },
  'ko-kr': { translation: ko },
  'nb-no': { translation: nb },
  'pl-pl': { translation: pl },
  'pt-br': { translation: pt },
  'pt-pt': { translation: ptPT },
  'ru-ru': { translation: ru },
  'sk-sk': { translation: sk },
  'sl-si': { translation: sl },
  'es-es': { translation: es },
  'sv-se': { translation: sv },
  'tr-tr': { translation: tr },
  'zh-cn': { translation: zh },
}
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
