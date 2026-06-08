import { useState, useEffect, useCallback } from 'react'
import { storage } from '../utils/storage'
import type { Session } from '../types'

function getLast7Days(): string[] {
  const days: string[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().split('T')[0])
  }
  return days
}

export function useSessionHistory() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  const reload = useCallback(() => setRefreshKey(k => k + 1), [])

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      const loaded = await storage.getSessions()
      if (!cancelled) {
        setSessions(loaded)
        setIsLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [refreshKey])

  const saveSession = useCallback(async (session: Session) => {
    await storage.saveSession(session)
    setSessions(prev => [session, ...prev])
  }, [])

  const getRecentSessions = useCallback((n: number): Session[] => {
    return sessions.slice(0, n)
  }, [sessions])

  const getWeeklyCount = useCallback((): number[] => {
    const last7 = getLast7Days()
    return last7.map(day =>
      sessions.filter(s => s.completedAt.startsWith(day)).length
    )
  }, [sessions])

  return { sessions, saveSession, getRecentSessions, getWeeklyCount, reload, isLoading }
}
