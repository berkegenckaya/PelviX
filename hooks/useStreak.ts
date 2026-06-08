import { useState, useEffect, useCallback } from 'react'
import { storage } from '../utils/storage'
import { buildUpdatedStats, todayISO } from '../utils/streakUtils'
import type { UserStats } from '../types'

const DEFAULT_STATS: UserStats = {
  streak: 0,
  longestStreak: 0,
  totalSessions: 0,
  lastSessionDate: null,
  weeklyCompletions: [],
}

export function useStreak() {
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  const reload = useCallback(() => setRefreshKey(k => k + 1), [])

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    const load = async () => {
      const loaded = await storage.getStats()
      if (!cancelled) {
        setStats(loaded ?? DEFAULT_STATS)
        setIsLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [refreshKey])

  const incrementStreak = useCallback(async () => {
    const today = todayISO()
    const updated = buildUpdatedStats(stats, today)
    setStats(updated)
    await storage.saveStats(updated)
  }, [stats])

  return {
    streak: stats.streak,
    longestStreak: stats.longestStreak,
    totalSessions: stats.totalSessions,
    weeklyCompletions: stats.weeklyCompletions,
    incrementStreak,
    reload,
    isLoading,
  }
}
