import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Session, UserStats } from '../types'

const KEYS = {
  SESSIONS: 'pelvix:sessions',
  STATS: 'pelvix:stats',
} as const

export const storage = {
  async getSessions(): Promise<Session[]> {
    try {
      const raw = await AsyncStorage.getItem(KEYS.SESSIONS)
      if (!raw) return []
      return JSON.parse(raw) as Session[]
    } catch (error) {
      console.error('[storage] Failed to load sessions:', error)
      return []
    }
  },

  async saveSession(session: Session): Promise<void> {
    try {
      const existing = await storage.getSessions()
      const updated = [session, ...existing]
      await AsyncStorage.setItem(KEYS.SESSIONS, JSON.stringify(updated))
    } catch (error) {
      console.error('[storage] Failed to save session:', error)
    }
  },

  async getStats(): Promise<UserStats | null> {
    try {
      const raw = await AsyncStorage.getItem(KEYS.STATS)
      if (!raw) return null
      return JSON.parse(raw) as UserStats
    } catch (error) {
      console.error('[storage] Failed to load stats:', error)
      return null
    }
  },

  async saveStats(stats: UserStats): Promise<void> {
    try {
      await AsyncStorage.setItem(KEYS.STATS, JSON.stringify(stats))
    } catch (error) {
      console.error('[storage] Failed to save stats:', error)
    }
  },
}
