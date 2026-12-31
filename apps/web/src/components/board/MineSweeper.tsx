import { useCallback, useEffect, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useHydrated } from 'vike-react/useHydrated'
import './minesweeper.css'
import windowIcon from '../../assets/window-icon.svg'
import { fitAppWindow } from '../../utils/fitAppWindow'
import { type Options } from '../../utils/generateMinesweeperGrid'
import { useFlagStore } from '../../common/store/useFlagStore'
import { useGameStore } from '../../common/store/useGameStore'
import { useRoute } from '../../common/hooks/useRoute'
import { selectGameFocused, useFocusStore } from '../../common/store/useFocusStore'
import { Window } from '../../common/components/Window'
import { WindowBar } from './WindowBar'
import { CustomField } from './CustomField'
import { HelpWindow } from './HelpWindow'
import { AboutWindow } from './AboutWindow'
import { CookieConsent } from './CookieConsent'
import { Board } from './Board'
import { EmptyBoard } from './EmptyBoard'

// Classic difficulty presets: `rows` is the board height, `cells` the width.
const presets: Record<string, Options> = {
  Beginner: { rows: 9, cells: 9, mines: 10 },
  Intermediate: { rows: 16, cells: 16, mines: 40 },
  Expert: { rows: 16, cells: 30, mines: 99 },
}

export const MineSweeper = () => {
  const queryClient = useQueryClient()
  // Saved games and answers exist only in the browser, so the pre-built page leaves them out.
  const hydrated = useHydrated()
  const color = useFlagStore((state) => state.color)
  const focused = useFocusStore(selectGameFocused)
  const open = useFocusStore((state) => state.open)
  const closeGame = useFocusStore((state) => state.closeGame)
  const custom = useGameStore((state) => state.custom)
  const options = useGameStore((state) => state.options)
  const difficulty = useGameStore((state) => state.difficulty)
  const saveGame = useGameStore((state) => state.startGame)
  const [generation, setGeneration] = useState(0)
  const [customOpen, setCustomOpen] = useState(false)
  // Help is a page of its own, with an address.
  const { page, navigate } = useRoute()
  const [aboutOpen, setAboutOpen] = useState(false)
  const [cookiesOpen, setCookiesOpen] = useState(false)

  // The installed app's window follows the size of the game.
  const rootRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const game = open && rootRef.current?.querySelector<HTMLElement>(':scope > .window')
    if (!game || !window.ResizeObserver) return
    const observer = new ResizeObserver(() => fitAppWindow(game))
    observer.observe(game)
    return () => observer.disconnect()
  }, [open])

  // Start a fresh board of the given size. Remounting Board (via the changed
  // key) resets its query id to 'new', and dropping the cached 'new' board
  // forces a refetch so the mock regenerates the field at the new dimensions.
  const startGame = useCallback(
    (label: string, newOptions: Options) => {
      saveGame(label, newOptions)
      queryClient.removeQueries({ queryKey: ['board', 'new'] })
      setGeneration((value) => value + 1)
    },
    [queryClient, saveGame],
  )

  // F2 starts a new game (Game/Help menu accelerators live in WindowBar).
  // Ignore keystrokes aimed at a text field (e.g. the Custom Field inputs).
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (event.key === 'F2' && open) {
        event.preventDefault()
        startGame(difficulty, options)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [difficulty, options, startGame, open])

  const handleSelect = (label: string) => {
    if (label === 'New') {
      // Restart the current difficulty — same as clicking the reset face.
      startGame(difficulty, options)
      return
    }
    if (label === 'Custom...') {
      setCustomOpen(true)
      return
    }
    if (label === 'Help Topics') {
      navigate('how-to-play')
      return
    }
    if (label === 'Cookie Settings') {
      setCookiesOpen(true)
      return
    }
    if (label === 'About Minesweeper') {
      setAboutOpen(true)
      return
    }
    if (presets[label]) startGame(label, presets[label])
  }

  const handleClose = () => {
    setCustomOpen(false)
    if (page) navigate(null)
    setAboutOpen(false)
    // So that reopening after a finished game asks for a fresh board.
    queryClient.removeQueries({ queryKey: ['board', 'new'] })
    closeGame()
  }

  const applyCustom = (newOptions: Options) => {
    setCustomOpen(false)
    startGame('Custom...', newOptions)
  }

  return (
    <div
      ref={rootRef}
      className={`minesweeper${color ? '' : ' grayscale'}${focused ? '' : ' blurred'}`}
    >
      {open && (
        <Window title="Minesweeper" icon={windowIcon} onClose={handleClose} heading={!page}>
          <WindowBar onSelect={handleSelect} activeDifficulty={difficulty} />
          {hydrated ? (
            <Board key={generation} options={options} />
          ) : (
            <EmptyBoard options={options} />
          )}
        </Window>
      )}
      {customOpen && (
        <CustomField initial={custom} onSubmit={applyCustom} onClose={() => setCustomOpen(false)} />
      )}
      {page && <HelpWindow onClose={() => navigate(null)} />}
      {aboutOpen && <AboutWindow onClose={() => setAboutOpen(false)} />}
      {hydrated && <CookieConsent open={cookiesOpen} onClose={() => setCookiesOpen(false)} />}
    </div>
  )
}
