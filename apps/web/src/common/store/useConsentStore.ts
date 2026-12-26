import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Consent = 'granted' | 'denied'

interface ConsentStore {
  // The player's answer about analytics cookies; null until they give one.
  consent: Consent | null
  setConsent: (consent: Consent) => void
}

export const useConsentStore = create<ConsentStore>()(
  persist(
    (set) => ({
      consent: null,
      setConsent: (consent) => set({ consent }),
    }),
    {
      name: 'minesweeper-consent',
      // Only a Yes is remembered; otherwise the question returns on the next visit.
      partialize: ({ consent }) => ({ consent: consent === 'granted' ? consent : null }),
    },
  ),
)
