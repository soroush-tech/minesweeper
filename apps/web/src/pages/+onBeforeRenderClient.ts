import { precacheGame } from '../utils/precacheGame'

let started: Promise<unknown> | undefined

// MSW is the backend in every environment — the handlers run the game against
// IndexedDB. The app becomes interactive only once the worker is in control, otherwise
// the first board request escapes to the network and the origin answers 404. It goes
// on if the worker fails, so a broken worker still shows the app.
export function onBeforeRenderClient() {
  started ??= import('../service/mocks/runtime')
    .then(async ({ worker }) => {
      await worker.start({
        onUnhandledRequest: 'bypass',
        // Caches the game for offline play, and loads the mock worker.
        serviceWorker: { url: '/sw.js' },
      })
      precacheGame()
    })
    .catch((error: Error) => console.error('msw worker error', error))
  return started
}
