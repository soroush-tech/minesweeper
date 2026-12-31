// Asks the worker to keep the game's files for offline play, without waiting for it.
export const precacheGame = () => {
  const { serviceWorker } = navigator
  if (!serviceWorker) return

  const ask = (worker: ServiceWorker | null) => worker?.postMessage('PRECACHE')
  serviceWorker.ready.then(({ active }) => ask(active)).catch(console.error)
  // A release brings a new worker while the page is open. It drops the old files, so it is
  // asked too.
  serviceWorker.addEventListener('controllerchange', () => ask(serviceWorker.controller))
}
