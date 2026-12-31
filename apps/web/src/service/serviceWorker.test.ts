// @vitest-environment node
import { readFileSync } from 'node:fs'

const code = readFileSync('public/sw.js', 'utf8')

const load = (precache?: string[]) => {
  const listeners: Record<string, (event: any) => void> = {}
  const cache = {
    add: vi.fn(() => Promise.resolve()),
    match: vi.fn((file: string) => Promise.resolve(file === '/kept.js' ? 'kept' : undefined)),
  }
  const scope = {
    PRECACHE: precache,
    VERSION: 'v2',
    location: { origin: 'https://minesweeper.is' },
    addEventListener: (type: string, listener: (event: any) => void) => {
      listeners[type] = listener
    },
  }
  const caches = {
    open: vi.fn(() => Promise.resolve(cache)),
    keys: vi.fn(() => Promise.resolve(['minesweeper-v1', 'minesweeper-v2', 'other'])),
    delete: vi.fn(() => Promise.resolve(true)),
    match: vi.fn(() => Promise.resolve<unknown>('cached')),
  }
  const fetch = vi.fn(() => Promise.resolve<unknown>('fresh'))
  const importScripts = vi.fn()
  new Function('self', 'caches', 'fetch', 'importScripts', code)(
    scope,
    caches,
    fetch,
    importScripts,
  )
  return { listeners, cache, caches, fetch, importScripts }
}

const request = (url: string, method = 'GET') => ({
  request: { url, method },
  respondWith: vi.fn(),
  stopImmediatePropagation: vi.fn(),
})

const settle = async (
  type: string,
  listeners: Record<string, (event: any) => void>,
  data?: string,
) => {
  let done: Promise<unknown> = Promise.resolve()
  listeners[type]({ data, waitUntil: (work: Promise<unknown>) => (done = work) })
  await done
}

describe('service worker', () => {
  it('loads the mock backend', () => {
    expect(load().importScripts).toHaveBeenCalledWith('/mockServiceWorker.js')
  })

  it('keeps the listed files and drops older copies', async () => {
    const { listeners, cache, caches } = load(['/en-us/', '/app.js', '/kept.js'])

    await settle('message', listeners, 'KEEPALIVE_REQUEST')
    expect(cache.add).not.toHaveBeenCalled()
    await settle('message', listeners, 'PRECACHE')
    await settle('activate', listeners)

    expect(cache.add).toHaveBeenCalledTimes(2)
    expect(caches.delete.mock.calls).toEqual([['minesweeper-v1']])
  })

  it.each([
    ['a move', 'https://minesweeper.is/board/a', 'POST'],
    ['a board', 'https://minesweeper.is/board/a', 'GET'],
    ['another site', 'https://example.com/app.js', 'GET'],
  ])('leaves %s to the mock backend or the network', (_name, url, method) => {
    const event = request(url, method)

    load(['/app.js']).listeners.fetch(event)

    expect(event.respondWith).not.toHaveBeenCalled()
  })

  it('serves a listed file from the network', async () => {
    const event = request('https://minesweeper.is/app.js?x=1')

    load(['/app.js']).listeners.fetch(event)

    expect(event.stopImmediatePropagation).toHaveBeenCalled()
    await expect(event.respondWith.mock.calls[0][0]).resolves.toBe('fresh')
  })

  it('serves the kept copy without a connection', async () => {
    const event = request('https://minesweeper.is/app.js')
    const worker = load(['/app.js'])
    worker.fetch.mockRejectedValue(new TypeError('offline'))

    worker.listeners.fetch(event)

    await expect(event.respondWith.mock.calls[0][0]).resolves.toBe('cached')
  })
})
