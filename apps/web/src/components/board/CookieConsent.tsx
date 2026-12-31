import { useEffect } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import cookieIcon from '../../assets/cookie.svg'
import { Window } from '../../common/components/Window'
import { type Consent, useConsentStore } from '../../common/store/useConsentStore'
import { useRoute } from '../../common/hooks/useRoute'
import { getRoutePath, type HelpPage } from '../../utils/getRoutePath'
import { loadAnalytics } from '../../utils/loadAnalytics'
import { disableAnalytics } from '../../utils/disableAnalytics'

type CookieConsentProps = {
  // True when reopened from the Help menu to change an earlier answer.
  open: boolean
  onClose: () => void
}

// Asks before using analytics cookies, and loads analytics only after Accept.
export const CookieConsent = ({ open, onClose }: CookieConsentProps) => {
  const { t } = useTranslation()
  const { locale, followLink } = useRoute()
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

  // A link to a page that tells more; its text comes with the sentence around it.
  const legalLink = (page: HelpPage) => (
    <a
      href={getRoutePath(locale, page)}
      keep-scroll-position="true"
      onClick={(event) => followLink(event, page)}
    />
  )

  return (
    <Window
      title={t('cookies.title')}
      variant="dialog"
      className="cookieDialog"
      // Closing the question is a No.
      onClose={() => answer('denied')}
    >
      <div className="cookieBody">
        <img src={cookieIcon} alt="" />
        <div className="cookieText">
          <p>{t('cookies.question')}</p>
          <p>
            <Trans
              t={t}
              i18nKey="cookies.details"
              components={{
                terms: legalLink('terms-and-conditions'),
                privacy: legalLink('privacy-policy'),
              }}
            />
          </p>
        </div>
      </div>
      <div className="cookieButtons">
        <button className="windowButton dialogButton" onClick={() => answer('granted')}>
          {t('buttons.accept')}
        </button>
      </div>
    </Window>
  )
}
