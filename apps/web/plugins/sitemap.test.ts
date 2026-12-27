// @vitest-environment node
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { sitemap, writeSitemap } from './sitemap'

describe('writeSitemap', () => {
  it('lists only pages that are their own canonical address', () => {
    const dir = mkdtempSync(join(tmpdir(), 'sitemap-'))
    const page = (path: string, canonical: string) => {
      mkdirSync(join(dir, path), { recursive: true })
      writeFileSync(
        join(dir, path, 'index.html'),
        `<link rel="canonical" href="https://minesweeper.is${canonical}"/>`,
      )
    }
    page('.', '/')
    page('en-us', '/')
    page('en-us/how-to-play', '/en-us/how-to-play/')

    writeSitemap(dir)

    const xml = readFileSync(join(dir, 'sitemap.xml'), 'utf8')
    expect(xml.match(/<loc>.*<\/loc>/g)).toEqual([
      '<loc>https://minesweeper.is/</loc>',
      '<loc>https://minesweeper.is/en-us/how-to-play/</loc>',
    ])
    rmSync(dir, { recursive: true })
  })

  it('writes the sitemap of the client build once the build is done', async () => {
    const root = mkdtempSync(join(tmpdir(), 'sitemap-'))
    mkdirSync(join(root, 'build/client'), { recursive: true })
    const plugin = sitemap() as unknown as {
      configResolved: (config: { root: string }) => void
      buildApp: { order: string; handler: () => Promise<void> }
    }

    plugin.configResolved({ root })
    await plugin.buildApp.handler()

    expect(plugin.buildApp.order).toBe('post')
    expect(readFileSync(join(root, 'build/client/sitemap.xml'), 'utf8')).toContain('<urlset')
    rmSync(root, { recursive: true })
  })
})
