import { useEffect, useState } from 'react'
import { Window } from '../../common/components/Window'
import { helpTopics } from './helpTopics'
import { trackEvent } from '../../utils/trackEvent'

type HelpWindowProps = {
  onClose: () => void
}

// The classic two-pane Help viewer: topics on the left, the chosen one on the
// right. Opened from the "Help" menu.
export const HelpWindow = ({ onClose }: HelpWindowProps) => {
  const [selected, setSelected] = useState(helpTopics[0])

  useEffect(() => {
    trackEvent('help_opened', { topic: selected.title })
  }, [selected])

  return (
    <Window title="Help" variant="dialog" className="helpWindow" onClose={onClose}>
      <div className="helpViewer">
        <ul className="helpContents">
          {helpTopics.map((topic) => (
            <li key={topic.title}>
              <button
                className="helpTopic"
                aria-current={topic === selected}
                onClick={() => setSelected(topic)}
              >
                <span className="helpIcon" aria-hidden="true">
                  ?
                </span>
                <span className="helpTopicTitle">{topic.title}</span>
              </button>
            </li>
          ))}
        </ul>
        {/* Keyed so each topic starts scrolled to the top. */}
        <article key={selected.title} className="helpContent">
          <h2>{selected.title}</h2>
          {selected.body}
        </article>
      </div>
    </Window>
  )
}
