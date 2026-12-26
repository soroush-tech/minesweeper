declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

// Queues a command for Google Analytics.
export function gtag(..._args: unknown[]): void
export function gtag() {
  window.dataLayer = window.dataLayer || []
  // gtag.js expects the `arguments` object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}
