import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import cookieIcon from '../../assets/cookie.svg'
import { Window } from '../../common/components/Window'
import { type Consent, useConsentStore } from '../../common/store/useConsentStore'
import { loadAnalytics } from '../../utils/loadAnalytics'
import { disableAnalytics } from '../../utils/disableAnalytics'

type CookieConsentProps = {
  // True when reopened from the Help menu to change an earlier answer.
  open: boolean
  onClose: () => void
}

// Asks before using analytics cookies, and loads analytics only after a Yes.
export const CookieConsent = ({ open, onClose }: CookieConsentProps) => {
  const { t } = useTranslation()
  const consent = useConsentStore((state) => state.consent)
  const setConsent = useConsentStore((state) => state.setConsent)

  useEffect(() => {
    if (consent === 'granted') loadAnalytics()
  }, [consent])

  if (consent !== null && !open) return null

  const answer = (next: Consent) => {
    setConsent(next)
    onClose()
    // Stops analytics if it is running, and clears cookies from earlier visits.
    if (next === 'denied') disableAnalytics()
  }

  return (
    <Window
      title={t('cookies.title')}
      variant="dialog"
      className="cookieDialog"
      // The player has to answer Yes or No.
      closeDisabled
    >
      <div className="cookieBody">
        <img src={cookieIcon} alt="" />
        <p>{t('cookies.question')}</p>
      </div>
      <div className="cookieButtons">
        <button className="windowButton dialogButton" onClick={() => answer('granted')}>
          {t('buttons.yes')}
        </button>
        <button className="windowButton dialogButton" onClick={() => answer('denied')}>
          {t('buttons.no')}
        </button>
      </div>
    </Window>
  )
}
