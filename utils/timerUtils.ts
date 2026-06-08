import type { Exercise } from '../types'

export type TimerPhase = 'idle' | 'hold' | 'rest' | 'done'

export interface TimerState {
  phase: TimerPhase
  currentRep: number
  currentSet: number
}

export interface NextPhaseResult {
  phase: TimerPhase
  currentRep: number
  currentSet: number
}

export function getNextPhase(state: TimerState, exercise: Exercise): NextPhaseResult {
  const { phase, currentRep, currentSet } = state
  const { repsPerSet, sets } = exercise

  if (phase === 'idle') {
    return { phase: 'hold', currentRep: 1, currentSet: 1 }
  }

  if (phase === 'hold') {
    return { phase: 'rest', currentRep, currentSet }
  }

  // phase === 'rest': advance rep or set
  if (currentRep < repsPerSet) {
    return { phase: 'hold', currentRep: currentRep + 1, currentSet }
  }

  if (currentSet < sets) {
    return { phase: 'hold', currentRep: 1, currentSet: currentSet + 1 }
  }

  return { phase: 'done', currentRep, currentSet }
}

export function getPhaseDuration(phase: TimerPhase, exercise: Exercise): number {
  if (phase === 'hold') return exercise.holdSeconds
  if (phase === 'rest') return exercise.restSeconds
  return 0
}

export function calcTotalSeconds(exercise: Exercise): number {
  return exercise.sets * exercise.repsPerSet * (exercise.holdSeconds + exercise.restSeconds)
}
