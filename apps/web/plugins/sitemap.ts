import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import type { Plugin } from 'vite'

const SITE_URL = 'https://minesweeper.is'

// `en-us/how-to-play/index.html` -> `https://minesweeper.is/en-us/how-to-play/`.
const toUrl = (file: string) =>
  `${SITE_URL}/${file
    .split(sep)
    .join('/')
    .replace(/index\.html$/, '')}`

// Lists the pre-built pages that are their own canonical address, which leaves out
// duplicates and the error page.
export const writeSitemap = (clientDir: string) => {
  const urls = readdirSync(clientDir, { recursive: true })
    .map(String)
    .filter((file) => file.endsWith('index.html'))
    .filter((file) =>
      readFileSync(resolve(clientDir, file), 'utf8').includes(
        `rel="canonical" href="${toUrl(file)}"`,
      ),
    )
    .map(toUrl)
    .sort()
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
  writeFileSync(resolve(clientDir, 'sitemap.xml'), xml)
}

// Runs after Vike has pre-rendered, which it also does in a `post` buildApp hook.
export const sitemap = (): Plugin => {
  let clientDir = ''
  return {
    name: 'sitemap',
    apply: 'build',
    configResolved({ root }) {
      clientDir = resolve(root, 'build/client')
    },
    buildApp: {
      order: 'post',
      handler: async () => writeSitemap(clientDir),
    },
  }
}
