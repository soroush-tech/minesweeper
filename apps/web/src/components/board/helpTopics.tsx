import { type ReactNode } from 'react'
import { type HelpPage } from '../../utils/getRoutePath'
import { HowToPlay } from './HowToPlay'

export interface HelpTopic {
  page: HelpPage
  // Names the topic in Analytics, whatever the language.
  name: string
  titleKey: string
  // False where the text is English in every language.
  translated: boolean
  body: ReactNode
}

export const helpTopics: HelpTopic[] = [
  {
    page: 'how-to-play',
    name: 'How to play',
    titleKey: 'help.howToPlay',
    translated: true,
    body: <HowToPlay />,
  },
  {
    page: 'terms-and-conditions',
    name: 'Terms of Use',
    titleKey: 'help.terms',
    translated: false,
    body: (
      <>
        <p>Last updated: December 25, 2026</p>
        <p>
          minesweeper.is is a free game run by the operator of minesweeper.is. By playing it you
          agree to these terms.
        </p>
        <p>
          The game is provided &quot;as is&quot;, without any warranty. It may change, be
          unavailable or stop at any time, and saved games may be lost.
        </p>
        <p>
          To the extent the law allows, the operator is not liable for any loss or damage from using
          the game.
        </p>
        <p>Please don&apos;t disrupt the site or use it for anything unlawful.</p>
        <p>The source code is licensed under the Prosperity Public License 3.0.</p>
        <p>These terms may be updated. Playing after an update means you accept the new version.</p>
      </>
    ),
  },
  {
    page: 'privacy-policy',
    name: 'Privacy Policy',
    titleKey: 'help.privacy',
    translated: false,
    body: (
      <>
        <p>Last updated: December 31, 2026</p>
        <p>You don&apos;t need an account, and the game doesn&apos;t ask for your name or email.</p>
        <p>
          Your games, flags and settings are saved only in your browser. Clearing this site&apos;s
          data deletes them.
        </p>
        <p>
          The site asks to use cookies to collect gameplay data and to continue your game. If you
          click Accept, it uses Google Analytics to measure visits. Google uses cookies and collects
          information such as the pages you view, your device and browser, and your approximate
          location. The game also tells it how you play, such as the board size, clicks, time and
          whether you won, which features you use, and how fast the page loads and any errors it
          hits. See{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Google&apos;s Privacy Policy
          </a>
          . If you close the question instead, Google Analytics isn&apos;t loaded. You can change
          your answer at any time under Help, Cookie Settings.
        </p>
        <p>The hosting provider may log technical data such as your IP address.</p>
      </>
    ),
  },
]
