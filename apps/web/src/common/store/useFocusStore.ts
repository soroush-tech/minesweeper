import { create } from 'zustand'

interface FocusStore {
  // Whether the last click went to the game rather than the desktop.
  active: boolean
  // Whether the browser page itself has focus.
  pageFocused: boolean
  setActive: (active: boolean) => void
  setPageFocused: (pageFocused: boolean) => void
}

export const useFocusStore = create<FocusStore>((set) => ({
  active: true,
  pageFocused: true,
  setActive: (active) => set({ active }),
  setPageFocused: (pageFocused) => set({ pageFocused }),
}))

export const selectGameFocused = (state: FocusStore) => state.active && state.pageFocused
