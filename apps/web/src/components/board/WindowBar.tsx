import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useRoute } from '../../common/hooks/useRoute'
import { useFlagStore } from '../../common/store/useFlagStore'
import { useInstallStore } from '../../common/store/useInstallStore'
import { LanguageMenu } from './LanguageMenu'

// Entries for a menu dropdown. These are visual only — `check` renders a
// leading ✓, `shortcut` right-aligns a hint, and a null entry is a separator.
type MenuEntry = {
  // Identifies the entry; `key` names its translation.
  label: string
  key: string
  check?: boolean
  shortcut?: string
} | null

const gameMenuEntries: MenuEntry[] = [
  { label: 'New', key: 'new', shortcut: 'F2' },
  null,
  { label: 'Beginner', key: 'beginner' },
  { label: 'Intermediate', key: 'intermediate' },
  { label: 'Expert', key: 'expert' },
  { label: 'Custom...', key: 'custom' },
  null,
  { label: 'Marks (?)', key: 'marks' },
  { label: 'Color', key: 'color' },
  null,
  { label: 'Best Times...', key: 'bestTimes' },
  null,
  // Opens the list of languages.
  { label: 'Language', key: 'language' },
  null,
  // Listed only while the browser offers to install the game.
  { label: 'Install App', key: 'install' },
  { label: 'Exit', key: 'exit' },
]

const helpMenuEntries: MenuEntry[] = [
  { label: 'Help Topics', key: 'helpTopics' },
  { label: 'Cookie Settings', key: 'cookieSettings' },
  null,
  { label: 'About Minesweeper', key: 'about' },
]

// Difficulty entries show a ✓ against the active one instead of a static check.
const difficultyLabels = ['Beginner', 'Intermediate', 'Expert', 'Custom...']

type Menu = 'game' | 'help'

type WindowBarProps = {
  onSelect?: (label: string) => void
  activeDifficulty?: string
}

// The classic Windows Minesweeper menu bar with "Game" and "Help" dropdowns.
// Only one is open at a time; selecting an entry invokes `onSelect`.
export const WindowBar = ({ onSelect, activeDifficulty }: WindowBarProps) => {
  const { t } = useTranslation()
  const { locale, page, navigate } = useRoute()
  const [openMenu, setOpenMenu] = useState<Menu | null>(null)
  const menuBarRef = useRef<HTMLDivElement>(null)
  const marks = useFlagStore((state) => state.marks)
  const toggleMarks = useFlagStore((state) => state.toggleMarks)
  const color = useFlagStore((state) => state.color)
  const toggleColor = useFlagStore((state) => state.toggleColor)
  const offer = useInstallStore((state) => state.offer)
  const install = useInstallStore((state) => state.install)

  useEffect(() => {
    if (!openMenu) return
    const handleClickOutside = (event: MouseEvent) => {
      if (!menuBarRef.current?.contains(event.target as Node)) setOpenMenu(null)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [openMenu])

  // Accelerators: G opens the Game menu, H the Help menu; F2 (reset) closes both.
  // Keystrokes aimed at a text field are ignored.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      const key = event.key.toLowerCase()
      if (key === 'g') setOpenMenu((menu) => (menu === 'game' ? null : 'game'))
      else if (key === 'h') setOpenMenu((menu) => (menu === 'help' ? null : 'help'))
      else if (event.key === 'F2') setOpenMenu(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleSelect = (label: string) => {
    setOpenMenu(null)
    if (label === 'Marks (?)') return toggleMarks()
    if (label === 'Color') return toggleColor()
    if (label === 'Install App') return install()
    onSelect?.(label)
  }

  const isChecked = (entry: { label: string; check?: boolean }) => {
    if (entry.label === 'Marks (?)') return marks
    if (entry.label === 'Color') return color
    if (difficultyLabels.includes(entry.label)) return entry.label === activeDifficulty
    return !!entry.check
  }

  const renderMenu = (menu: Menu, label: string, entries: MenuEntry[]) => (
    <span className="menuItemWrapper">
      <span
        className={`menuItem${openMenu === menu ? ' active' : ''}`}
        onClick={() => setOpenMenu((current) => (current === menu ? null : menu))}
      >
        {label}
      </span>
      {openMenu === menu && (
        <div className="menuDropdown" role="menu">
          {entries.map((entry, index) =>
            entry === null ? (
              <div key={`separator-${index}`} className="menuSeparator" />
            ) : entry.label === 'Language' ? (
              <LanguageMenu
                key={entry.label}
                locale={locale}
                onSelect={(other) => {
                  setOpenMenu(null)
                  navigate(page, other)
                }}
              />
            ) : (
              <div
                key={entry.label}
                className="menuDropdownItem"
                role="menuitem"
                onClick={() => handleSelect(entry.label)}
              >
                <span className="menuCheck">{isChecked(entry) ? '✓' : ''}</span>
                <span className="menuLabel">{t(`menu.${entry.key}`)}</span>
                <span className="menuShortcut">{entry.shortcut ?? ''}</span>
              </div>
            ),
          )}
        </div>
      )}
    </span>
  )

  return (
    <div className="menuBar" ref={menuBarRef}>
      {renderMenu(
        'game',
        t('menu.game'),
        gameMenuEntries.filter((entry) => offer || entry?.label !== 'Install App'),
      )}
      {renderMenu('help', t('menu.help'), helpMenuEntries)}
    </div>
  )
}
