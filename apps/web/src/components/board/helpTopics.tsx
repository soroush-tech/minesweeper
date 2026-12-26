import { type ReactNode } from 'react'
import { type HelpPage } from '../../utils/getRoutePath'

export interface HelpTopic {
  page: HelpPage
  title: string
  body: ReactNode
}

export const helpTopics: HelpTopic[] = [
  {
    page: 'how-to-play',
    title: 'How to play',
    body: (
      <>
        <p>Clear every cell that isn&apos;t a mine.</p>
        <ul>
          <li>Left-click a cell to reveal it.</li>
          <li>Right-click to flag a mine — again for a ? when Marks is on.</li>
          <li>A number is how many mines touch that cell.</li>
          <li>Click the face (or press F2) to start a new game.</li>
        </ul>
      </>
    ),
  },
  {
    page: 'terms-and-conditions',
    title: 'Terms of Use',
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
    title: 'Privacy Policy',
    body: (
      <>
        <p>Last updated: December 26, 2026</p>
        <p>You don&apos;t need an account, and the game doesn&apos;t ask for your name or email.</p>
        <p>
          Your games, flags and settings are saved only in your browser. Clearing this site&apos;s
          data deletes them.
        </p>
        <p>
          If you click Yes to cookies, the site uses Google Analytics to measure visits. Google uses
          cookies and collects information such as the pages you view, your device and browser, and
          your approximate location. The game also tells it how you play, such as the board size,
          clicks, time and whether you won, which features you use, and how fast the page loads and
          any errors it hits. See{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Google&apos;s Privacy Policy
          </a>
          . If you click No, Google Analytics isn&apos;t loaded. You can change your answer at any
          time under Help, Cookie Settings.
        </p>
        <p>The hosting provider may log technical data such as your IP address.</p>
      </>
    ),
  },
]
