import { create } from 'zustand'
import type { Session } from '../types'

interface SessionStore {
  activeSession: Partial<Session> | null
  setActiveSession: (s: Partial<Session>) => void
  clearSession: () => void
}

export const useSessionStore = create<SessionStore>((set) => ({
  activeSession: null,
  setActiveSession: (s) => set({ activeSession: s }),
  clearSession: () => set({ activeSession: null }),
}))
