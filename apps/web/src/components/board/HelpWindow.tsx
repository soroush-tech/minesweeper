import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Window } from '../../common/components/Window'
import { helpTopics } from './helpTopics'
import { trackEvent } from '../../utils/trackEvent'
import { useRoute } from '../../common/hooks/useRoute'
import { getRoutePath } from '../../utils/getRoutePath'

type HelpWindowProps = {
  onClose: () => void
}

// The classic two-pane Help viewer: topics on the left, the chosen one on the
// right. Opened from the "Help" menu.
export const HelpWindow = ({ onClose }: HelpWindowProps) => {
  const { t } = useTranslation()
  const { locale, page, followLink } = useRoute()
  const selected = helpTopics.find((topic) => topic.page === page) ?? helpTopics[0]

  useEffect(() => {
    trackEvent('help_opened', { topic: selected.name })
  }, [selected])

  return (
    <Window title={t('help.title')} variant="dialog" className="helpWindow" onClose={onClose}>
      <div className="helpViewer">
        <ul className="helpContents">
          {helpTopics.map((topic) => (
            <li key={topic.page}>
              <a
                className="helpTopic"
                href={getRoutePath(locale, topic.page)}
                aria-current={topic === selected ? 'page' : undefined}
                keep-scroll-position="true"
                onClick={(event) => followLink(event, topic.page)}
              >
                <span className="helpIcon" aria-hidden="true">
                  ?
                </span>
                <span className="helpTopicTitle">{t(topic.titleKey)}</span>
              </a>
            </li>
          ))}
        </ul>
        {/* Keyed so each topic starts scrolled to the top. */}
        <article key={selected.page} className="helpContent">
          <h1>{t(selected.titleKey)}</h1>
          {!selected.translated && t('help.englishOnly') && (
            <p>
              <em>{t('help.englishOnly')}</em>
            </p>
          )}
          <div className="helpText" lang={selected.translated ? undefined : 'en'}>
            {selected.body}
          </div>
        </article>
      </div>
    </Window>
  )
}
