import { useEffect } from 'react'
import cookieIcon from '../../assets/cookie.svg'
import { Window } from '../../common/components/Window'
import { type Consent, useConsentStore } from '../../common/store/useConsentStore'
import { loadAnalytics } from '../../utils/loadAnalytics'
import { disableAnalytics } from '../../utils/disableAnalytics'
import { reloadPage } from '../../utils/reloadPage'

type CookieConsentProps = {
  // True when reopened from the Help menu to change an earlier answer.
  open: boolean
  onClose: () => void
}

// Asks before using analytics cookies, and loads analytics only after a Yes.
export const CookieConsent = ({ open, onClose }: CookieConsentProps) => {
  const consent = useConsentStore((state) => state.consent)
  const setConsent = useConsentStore((state) => state.setConsent)

  useEffect(() => {
    if (consent === 'granted') loadAnalytics()
  }, [consent])

  if (consent !== null && !open) return null

  const answer = (next: Consent) => {
    setConsent(next)
    onClose()
    if (next === 'denied') {
      // Also clears cookies left from before the site asked.
      disableAnalytics()
      // Analytics already running can only be removed by reloading.
      if (consent === 'granted') reloadPage()
    }
  }

  return (
    <Window
      title="Cookies"
      variant="dialog"
      className="cookieDialog"
      // Closing without ever answering counts as No.
      onClose={consent === null ? () => answer('denied') : onClose}
    >
      <div className="cookieBody">
        <img src={cookieIcon} alt="" />
        <p>
          We use Google Analytics cookies to see how the game is used. Do you want to allow them?
        </p>
      </div>
      <div className="cookieButtons">
        <button className="windowButton dialogButton" onClick={() => answer('granted')}>
          Yes
        </button>
        <button className="windowButton dialogButton" onClick={() => answer('denied')}>
          No
        </button>
      </div>
    </Window>
  )
}
