// @vitest-environment node
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pwa, writePwaFiles } from './pwa'

describe('writePwaFiles', () => {
  let dir = ''
  const read = (file: string) => readFileSync(join(dir, file), 'utf8')

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'pwa-'))
    mkdirSync(join(dir, 'en-us'))
    for (const file of ['en-us/index.html', 'app.js', 'app.js.map', 'mockServiceWorker.js']) {
      writeFileSync(join(dir, file), file)
    }
    writeFileSync(join(dir, 'sw.js'), '// worker\n')
  })
  afterEach(() => rmSync(dir, { recursive: true, force: true }))

  it('lists the files to keep above the worker', () => {
    writePwaFiles(dir)

    const [list, version, code] = read('sw.js').split('\n')
    const urls: string[] = JSON.parse(list.replace('self.PRECACHE = ', ''))
    expect(urls).toEqual(expect.arrayContaining(['/en-us/', '/app.js']))
    expect(urls).not.toContain('/app.js.map')
    expect(urls).not.toContain('/mockServiceWorker.js')
    expect(urls).not.toContain('/sw.js')
    expect(version).toMatch(/^self\.VERSION = '[0-9a-f]{12}'$/)
    expect(code).toBe('// worker')
  })

  it('writes a manifest that opens the game in its language', () => {
    writePwaFiles(dir)

    expect(JSON.parse(read('manifest-de-de.webmanifest'))).toMatchObject({
      lang: 'de-de',
      start_url: '/de-de/',
      display: 'standalone',
    })
  })

  it('runs after the pages have been built', async () => {
    const plugin = pwa() as any
    plugin.configResolved({ root: dir })
    mkdirSync(resolve(dir, 'build/client'), { recursive: true })
    writeFileSync(resolve(dir, 'build/client/sw.js'), '')

    await plugin.buildApp.handler()

    expect(read('build/client/sw.js')).toContain('self.PRECACHE')
  })
})
