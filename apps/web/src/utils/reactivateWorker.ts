const REPLY_TIMEOUT = 1000

// The mock worker keeps its list of tabs in memory, so a worker the browser stopped and started
// again lets requests through to the network. This puts the tab back on the list.
export const reactivateWorker = (): Promise<void> =>
  new Promise((resolve) => {
    const container = navigator.serviceWorker
    const controller = container?.controller
    if (!controller) {
      resolve()
      return
    }
    const done = () => {
      clearTimeout(timeout)
      container.removeEventListener('message', onMessage)
      resolve()
    }
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === 'MOCKING_ENABLED') done()
    }
    const timeout = setTimeout(done, REPLY_TIMEOUT)
    container.addEventListener('message', onMessage)
    container.startMessages()
    controller.postMessage('MOCK_ACTIVATE')
  })
