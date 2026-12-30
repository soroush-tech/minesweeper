import { create } from 'zustand'

// The browser's offer to install the game, which not every browser makes.
export interface InstallPromptEvent extends Event {
  prompt: () => Promise<unknown>
}

interface InstallStore {
  offer: InstallPromptEvent | null
  install: () => void
}

export const useInstallStore = create<InstallStore>()((set, get) => ({
  offer: null,
  install: () => {
    get().offer?.prompt().catch(console.error)
    // An offer can be used only once.
    set({ offer: null })
  },
}))

// Listens from the start: the browser makes its offer once, early on.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    useInstallStore.setState({ offer: event as InstallPromptEvent })
  })
  window.addEventListener('appinstalled', () => useInstallStore.setState({ offer: null }))
}
