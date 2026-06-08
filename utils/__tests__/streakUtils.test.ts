import { calculateNewStreak, updateWeeklyCompletions, buildUpdatedStats } from '../streakUtils'
import type { UserStats } from '../../types'

const base: UserStats = {
  streak: 5,
  longestStreak: 10,
  totalSessions: 20,
  lastSessionDate: null,
  weeklyCompletions: [],
}

describe('calculateNewStreak', () => {
  it('returns 1 when no previous session', () => {
    expect(calculateNewStreak({ ...base, lastSessionDate: null }, '2026-06-08')).toBe(1)
  })

  it('increments streak when last session was yesterday', () => {
    expect(calculateNewStreak({ ...base, lastSessionDate: '2026-06-07' }, '2026-06-08')).toBe(6)
  })

  it('returns same streak when last session was today', () => {
    expect(calculateNewStreak({ ...base, lastSessionDate: '2026-06-08' }, '2026-06-08')).toBe(5)
  })

  it('resets streak to 1 when gap is 2 days', () => {
    expect(calculateNewStreak({ ...base, lastSessionDate: '2026-06-06' }, '2026-06-08')).toBe(1)
  })

  it('resets streak to 1 when gap is more than 2 days', () => {
    expect(calculateNewStreak({ ...base, lastSessionDate: '2026-06-01' }, '2026-06-08')).toBe(1)
  })
})

describe('updateWeeklyCompletions', () => {
  it('adds today to empty list', () => {
    expect(updateWeeklyCompletions([], '2026-06-08')).toEqual(['2026-06-08'])
  })

  it('does not duplicate today', () => {
    const result = updateWeeklyCompletions(['2026-06-08'], '2026-06-08')
    expect(result).toEqual(['2026-06-08'])
  })

  it('keeps at most 7 unique dates', () => {
    const dates = ['2026-06-01','2026-06-02','2026-06-03','2026-06-04','2026-06-05','2026-06-06','2026-06-07']
    const result = updateWeeklyCompletions(dates, '2026-06-08')
    expect(result).toHaveLength(7)
    expect(result).not.toContain('2026-06-01')
    expect(result).toContain('2026-06-08')
  })
})

describe('buildUpdatedStats', () => {
  it('creates default stats when given null', () => {
    const result = buildUpdatedStats(null, '2026-06-08')
    expect(result.streak).toBe(1)
    expect(result.longestStreak).toBe(1)
    expect(result.totalSessions).toBe(1)
    expect(result.lastSessionDate).toBe('2026-06-08')
  })

  it('updates longestStreak when new streak exceeds it', () => {
    const stats: UserStats = { ...base, streak: 10, longestStreak: 10, lastSessionDate: '2026-06-07' }
    const result = buildUpdatedStats(stats, '2026-06-08')
    expect(result.streak).toBe(11)
    expect(result.longestStreak).toBe(11)
  })

  it('does not lower longestStreak on reset', () => {
    const stats: UserStats = { ...base, streak: 5, longestStreak: 10, lastSessionDate: '2026-06-01' }
    const result = buildUpdatedStats(stats, '2026-06-08')
    expect(result.streak).toBe(1)
    expect(result.longestStreak).toBe(10)
  })
})
