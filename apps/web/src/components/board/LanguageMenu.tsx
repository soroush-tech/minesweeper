import { Fragment, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { type Locale } from '../../utils/getRoutePath'
import { isStandalone } from '../../utils/isStandalone'

// Each language is listed under its own name: English first, the rest in the order of their
// English names.
const languageNames: Record<Locale, string> = {
  'en-us': 'English',
  'zh-cn': '简体中文',
  'cs-cz': 'Čeština',
  'da-dk': 'Dansk',
  'nl-nl': 'Nederlands',
  'fi-fi': 'Suomi',
  'fr-fr': 'Français',
  'de-de': 'Deutsch',
  'el-gr': 'Ελληνικά',
  'hu-hu': 'Magyar',
  'it-it': 'Italiano',
  'ja-jp': '日本語',
  'ko-kr': '한국어',
  'nb-no': 'Norsk (bokmål)',
  'pl-pl': 'Polski',
  'pt-br': 'Português (Brasil)',
  'pt-pt': 'Português (Portugal)',
  'ru-ru': 'Русский',
  'sk-sk': 'Slovenčina',
  'sl-si': 'Slovenščina',
  'es-es': 'Español',
  'sv-se': 'Svenska',
  'tr-tr': 'Türkçe',
}
const locales = Object.keys(languageNames) as Locale[]
// Two columns, read downwards, so the long list fits the screen.
const half = Math.ceil(locales.length / 2)
const columns = [locales.slice(0, half), locales.slice(half)]

type LanguageMenuProps = {
  locale: Locale
  onSelect: (locale: Locale) => void
}

// The "Language" entry of the Game menu, with its list opening to the side.
export const LanguageMenu = ({ locale, onSelect }: LanguageMenuProps) => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  // The installed app's window is too small for a list beside the menu. The system draws
  // the list of a native dropdown, which may reach past the window.
  if (isStandalone()) {
    return (
      <label className="menuDropdownItem">
        <span className="menuCheck" />
        <span className="menuLabel">{t('menu.language')}</span>
        <select
          className="menuSelect"
          aria-label={t('menu.language')}
          value={locale}
          onChange={(event) => onSelect(event.target.value as Locale)}
        >
          {locales.map((other) => (
            <option key={other} value={other} lang={other}>
              {languageNames[other]}
            </option>
          ))}
        </select>
      </label>
    )
  }

  return (
    <div
      className="menuSubmenuWrapper"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        className={`menuDropdownItem${open ? ' active' : ''}`}
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={open}
        // Only opens: a tap also counts as the pointer entering.
        onClick={() => setOpen(true)}
      >
        <span className="menuCheck" />
        <span className="menuLabel">{t('menu.language')}</span>
        <span className="menuShortcut" aria-hidden="true">
          ▶
        </span>
      </div>
      {open && (
        <div className="menuDropdown menuSubmenu" role="menu">
          {columns.map((column, index) => (
            <Fragment key={column[0]}>
              {index > 0 && <div className="menuColumnSeparator" />}
              <div className="menuColumn" role="group">
                {column.map((other) => (
                  <div
                    key={other}
                    className="menuDropdownItem"
                    role="menuitemradio"
                    aria-checked={other === locale}
                    lang={other}
                    onClick={() => onSelect(other)}
                  >
                    <span className="menuCheck">{other === locale ? '✓' : ''}</span>
                    <span className="menuLabel">{languageNames[other]}</span>
                    <span className="menuShortcut" />
                  </div>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  )
}
