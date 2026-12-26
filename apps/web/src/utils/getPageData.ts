import { getRoutePath, type HelpPage, type Locale } from './getRoutePath.ts'

export const SITE_URL = 'https://minesweeper.is'

const texts: Record<HelpPage | 'home', { title: string; description: string }> = {
  home: {
    title: 'Minesweeper Online - Play Classic',
    description:
      'Play Minesweeper online for free. The classic Windows puzzle game with a retro look: ' +
      'Beginner, Intermediate, Expert or a custom size.',
  },
  'how-to-play': {
    title: 'How to Play Minesweeper - Rules and Controls',
    description:
      'Learn how to play Minesweeper: reveal cells, flag mines, read the numbers and start ' +
      'a new game.',
  },
  'terms-and-conditions': {
    title: 'Terms of Use - Minesweeper Online',
    description: 'The terms for playing Minesweeper on minesweeper.is.',
  },
  'privacy-policy': {
    title: 'Privacy Policy - Minesweeper Online',
    description: 'What minesweeper.is stores and collects, and how to change your choice.',
  },
}

// Everything a page needs about itself, at build time and in the browser.
export const getPageData = (locale: Locale, page: HelpPage | null) => ({
  locale,
  page,
  url: `${SITE_URL}${getRoutePath(locale, page)}`,
  ...texts[page ?? 'home'],
})

export type PageData = ReturnType<typeof getPageData>
