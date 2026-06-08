import type { UserStats } from '../types'

const DEFAULT_STATS: UserStats = {
  streak: 0,
  longestStreak: 0,
  totalSessions: 0,
  lastSessionDate: null,
  weeklyCompletions: [],
}

export function todayISO(): string {
  return new Date().toISOString().split('T')[0]
}

function daysBetween(a: string, b: string): number {
  const msPerDay = 86400000
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / msPerDay)
}

export function calculateNewStreak(stats: UserStats, today: string): number {
  const { lastSessionDate, streak } = stats
  if (!lastSessionDate) return 1
  const diff = daysBetween(lastSessionDate, today)
  if (diff === 0) return streak
  if (diff === 1) return streak + 1
  return 1
}

export function updateWeeklyCompletions(completions: string[], today: string): string[] {
  const set = new Set([...completions, today])
  const sorted = Array.from(set).sort()
  return sorted.slice(-7)
}

export function buildUpdatedStats(stats: UserStats | null, today: string): UserStats {
  const base = stats ?? DEFAULT_STATS
  const newStreak = calculateNewStreak(base, today)
  const newLongest = Math.max(base.longestStreak, newStreak)
  const newCompletions = updateWeeklyCompletions(base.weeklyCompletions, today)

  return {
    streak: newStreak,
    longestStreak: newLongest,
    totalSessions: base.totalSessions + 1,
    lastSessionDate: today,
    weeklyCompletions: newCompletions,
  }
}
