// Asks the worker to keep the game's files for offline play, without waiting for it.
export const precacheGame = () => {
  navigator.serviceWorker?.ready
    .then(({ active }) => active?.postMessage('PRECACHE'))
    .catch(console.error)
}
