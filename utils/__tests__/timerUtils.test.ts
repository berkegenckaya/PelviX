import { getNextPhase, getPhaseDuration, calcTotalSeconds } from '../timerUtils'
import type { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'test',
  name: 'Test',
  description: '',
  instruction: '',
  holdSeconds: 5,
  restSeconds: 3,
  repsPerSet: 3,
  sets: 2,
  difficulty: 'easy',
  durationMinutes: 2,
  benefits: [],
}

describe('getNextPhase', () => {
  it('idle → hold rep 1 set 1', () => {
    const result = getNextPhase({ phase: 'idle', currentRep: 0, currentSet: 0 }, exercise)
    expect(result).toEqual({ phase: 'hold', currentRep: 1, currentSet: 1 })
  })

  it('hold → rest (same rep and set)', () => {
    const result = getNextPhase({ phase: 'hold', currentRep: 1, currentSet: 1 }, exercise)
    expect(result).toEqual({ phase: 'rest', currentRep: 1, currentSet: 1 })
  })

  it('rest → hold next rep (mid-set)', () => {
    const result = getNextPhase({ phase: 'rest', currentRep: 1, currentSet: 1 }, exercise)
    expect(result).toEqual({ phase: 'hold', currentRep: 2, currentSet: 1 })
  })

  it('rest last rep of set → hold rep 1 of next set', () => {
    const result = getNextPhase({ phase: 'rest', currentRep: 3, currentSet: 1 }, exercise)
    expect(result).toEqual({ phase: 'hold', currentRep: 1, currentSet: 2 })
  })

  it('rest last rep of last set → done', () => {
    const result = getNextPhase({ phase: 'rest', currentRep: 3, currentSet: 2 }, exercise)
    expect(result).toEqual({ phase: 'done', currentRep: 3, currentSet: 2 })
  })
})

describe('getPhaseDuration', () => {
  it('returns holdSeconds for hold phase', () => {
    expect(getPhaseDuration('hold', exercise)).toBe(5)
  })

  it('returns restSeconds for rest phase', () => {
    expect(getPhaseDuration('rest', exercise)).toBe(3)
  })

  it('returns 0 for idle and done', () => {
    expect(getPhaseDuration('idle', exercise)).toBe(0)
    expect(getPhaseDuration('done', exercise)).toBe(0)
  })
})

describe('calcTotalSeconds', () => {
  it('calculates correct total: 2 sets × 3 reps × (5+3)s = 48', () => {
    expect(calcTotalSeconds(exercise)).toBe(48)
  })
})
