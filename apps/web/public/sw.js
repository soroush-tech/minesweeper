/* global importScripts */
// Keeps the game available offline, and loads the mock backend. The build adds `self.PRECACHE`
// and `self.VERSION` above this line; both are missing in development, so nothing is cached.
const files = new Set(self.PRECACHE || [])
const CACHE = `minesweeper-${self.VERSION || 'dev'}`

// The page asks for this once the game runs. Caching during install would hold the worker, and
// with it the first game, until every file had arrived.
self.addEventListener('message', (event) => {
  if (event.data !== 'PRECACHE') return
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // One file that fails to load must not lose the rest.
      Promise.allSettled(
        [...files].map(async (file) => (await cache.match(file)) || cache.add(file)),
      ),
    ),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith('minesweeper-') && name !== CACHE)
            .map((name) => caches.delete(name)),
        ),
      ),
  )
})

// Registered before the mock worker's listener, so that it answers for the game's files.
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return
  if (!files.has(url.pathname)) return

  event.stopImmediatePropagation()
  // The network comes first, so a new release shows at once.
  event.respondWith(
    fetch(event.request).catch(
      async () => (await caches.match(url.pathname, { ignoreVary: true })) || Response.error(),
    ),
  )
})

importScripts('/mockServiceWorker.js')
