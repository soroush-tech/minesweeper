import vikeReact from 'vike-react/config'
import type { Config } from 'vike/types'

// https://vike.dev/config
export default {
  extends: [vikeReact],
  // Every page is written to HTML at build time, for GitHub Pages.
  prerender: true,
  title: 'Minesweeper Online - Play Classic',
  description:
    'Play Minesweeper online for free. The classic Windows puzzle game with a retro look: ' +
    'Beginner, Intermediate, Expert or a custom size.',
  favicon: '/minesweeper.png',
  lang: 'en',
} satisfies Config
