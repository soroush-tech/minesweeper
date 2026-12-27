import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Window } from '../../common/components/Window'
import { trackEvent } from '../../utils/trackEvent'

type AboutWindowProps = {
  onClose: () => void
}

// The "About Minesweeper" dialog, opened from the Help menu.
export const AboutWindow = ({ onClose }: AboutWindowProps) => {
  const { t } = useTranslation()

  useEffect(() => {
    trackEvent('help_opened', { topic: 'About' })
  }, [])

  return (
    <Window title={t('menu.about')} variant="dialog" onClose={onClose}>
      <div className="helpBody">
        <p>Minesweeper</p>
        <p>{t('about.version', { version: __APP_VERSION__ })}</p>
        <p>{t('about.remake')}</p>
        <p>{t('about.built')}</p>
        <p>
          <a href="https://github.com/soroush-tech/minesweeper" target="_blank" rel="noreferrer">
            {t('about.source')}
          </a>
        </p>
        <div className="helpButtons">
          <button className="windowButton dialogButton" onClick={onClose}>
            {t('buttons.ok')}
          </button>
        </div>
      </div>
    </Window>
  )
}
