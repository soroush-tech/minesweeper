import vikeReact from 'vike-react/config'
import type { Config } from 'vike/types'

// https://vike.dev/config
export default {
  extends: [vikeReact],
  // Every page is written to HTML at build time, for GitHub Pages.
  prerender: true,
  // GitHub Pages serves a folder at the address ending in "/".
  trailingSlash: true,
  favicon: '/minesweeper.png',
  meta: {
    // Run data() in the browser too, rather than fetching its result.
    data: { env: { server: true, client: true } },
  },
} satisfies Config
