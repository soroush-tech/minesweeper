import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import type { Plugin } from 'vite'
import { LOCALES, getRoutePath, type Locale } from '../src/utils/getRoutePath.ts'

// Files the game never asks for, or that the worker loads itself. Browsers with a service
// worker all read woff2, so the other font formats are not kept.
const SKIPPED =
  /(^|\/)(sw\.js|mockServiceWorker\.js|sitemap\.xml|404\.html)$|\.(map|txt|ttf|otf|woff)$/

// One manifest for each language, so that an installed game opens in the player's own.
const toManifest = (locale: Locale) => ({
  id: '/',
  name: 'Minesweeper',
  short_name: 'Minesweeper',
  lang: locale,
  start_url: getRoutePath(locale, null),
  scope: '/',
  display: 'standalone',
  background_color: '#306ca0',
  theme_color: '#0a246a',
  icons: [
    { src: '/minesweeper.png', sizes: '186x186', type: 'image/png' },
    { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
  ],
})

// Writes the manifests, then tells the worker which files to keep for offline play.
export const writePwaFiles = (clientDir: string) => {
  for (const locale of LOCALES) {
    const file = resolve(clientDir, `manifest-${locale}.webmanifest`)
    writeFileSync(file, JSON.stringify(toManifest(locale)))
  }

  const hash = createHash('sha256')
  const urls = readdirSync(clientDir, { recursive: true })
    .map((file) => String(file).split(sep).join('/'))
    .filter((file) => !SKIPPED.test(file) && statSync(resolve(clientDir, file)).isFile())
    .sort()
    .map((file) => {
      hash.update(file).update(readFileSync(resolve(clientDir, file)))
      // `en-us/index.html` is served at `/en-us/`.
      return `/${file.replace(/index\.html$/, '')}`
    })

  const worker = resolve(clientDir, 'sw.js')
  const version = hash.digest('hex').slice(0, 12)
  writeFileSync(
    worker,
    `self.PRECACHE = ${JSON.stringify(urls)}\nself.VERSION = '${version}'\n` +
      readFileSync(worker, 'utf8'),
  )
}

// Runs after Vike has pre-rendered, so the pages are there to be listed.
export const pwa = (): Plugin => {
  let clientDir = ''
  return {
    name: 'pwa',
    apply: 'build',
    configResolved({ root }) {
      clientDir = resolve(root, 'build/client')
    },
    buildApp: {
      order: 'post',
      handler: async () => writePwaFiles(clientDir),
    },
  }
}
