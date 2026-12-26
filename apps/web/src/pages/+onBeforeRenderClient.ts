let started: Promise<unknown> | undefined

// MSW is the backend in every environment — the handlers run the game against
// IndexedDB. The app becomes interactive only once the worker is in control, otherwise
// the first board request escapes to the network and the origin answers 404. It goes
// on if the worker fails, so a broken worker still shows the app.
export function onBeforeRenderClient() {
  started ??= import('../service/mocks/runtime')
    .then(({ worker }) => worker.start({ onUnhandledRequest: 'bypass' }))
    .catch((error: Error) => console.error('msw worker error', error))
  return started
}
