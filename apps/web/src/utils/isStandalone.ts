// Whether the game runs as the installed app, in a window of its own.
export const isStandalone = () => !!window.matchMedia?.('(display-mode: standalone)').matches
