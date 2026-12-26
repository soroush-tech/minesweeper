import { useEffect } from 'react'
import { Window } from '../../common/components/Window'
import { trackEvent } from '../../utils/trackEvent'

type AboutWindowProps = {
  onClose: () => void
}

// The "About Minesweeper" dialog, opened from the Help menu.
export const AboutWindow = ({ onClose }: AboutWindowProps) => {
  useEffect(() => {
    trackEvent('help_opened', { topic: 'About' })
  }, [])

  return (
    <Window title="About Minesweeper" variant="dialog" onClose={onClose}>
      <div className="helpBody">
        <p>Minesweeper</p>
        <p>Version {__APP_VERSION__}</p>
        <p>A faithful remake of the classic Windows game.</p>
        <p>Built with React &amp; TypeScript — play at minesweeper.is</p>
        <p>
          <a href="https://github.com/soroush-tech/minesweeper" target="_blank" rel="noreferrer">
            Source code on GitHub
          </a>
        </p>
        <div className="helpButtons">
          <button className="windowButton dialogButton" onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </Window>
  )
}
