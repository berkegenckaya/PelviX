import { useState, useEffect, useRef, useCallback } from 'react'
import * as Haptics from 'expo-haptics'
import { getNextPhase, getPhaseDuration, calcTotalSeconds } from '../utils/timerUtils'
import type { TimerPhase } from '../utils/timerUtils'
import type { Exercise, Session } from '../types'

interface UseTimerOptions {
  exercise: Exercise
  onDone: (session: Omit<Session, 'id' | 'completedAt'>) => void
}

export function useTimer({ exercise, onDone }: UseTimerOptions) {
  const [phase, setPhase] = useState<TimerPhase>('idle')
  const [currentRep, setCurrentRep] = useState(0)
  const [currentSet, setCurrentSet] = useState(0)
  const [elapsedInPhase, setElapsedInPhase] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const startTimeRef = useRef<number>(Date.now())
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const phaseDuration = getPhaseDuration(phase, exercise)
  const timeLeft = Math.max(0, phaseDuration - elapsedInPhase)
  const progress = phaseDuration > 0 ? elapsedInPhase / phaseDuration : 0

  const advancePhase = useCallback(() => {
    setPhase(prev => {
      const next = getNextPhase({ phase: prev, currentRep, currentSet }, exercise)
      setCurrentRep(next.currentRep)
      setCurrentSet(next.currentSet)
      setElapsedInPhase(0)

      if (next.phase === 'done') {
        setIsPlaying(false)
        onDone({
          exerciseId: exercise.id,
          totalSets: exercise.sets,
          totalReps: exercise.sets * exercise.repsPerSet,
          durationSeconds: calcTotalSeconds(exercise),
        })
      }

      return next.phase
    })
  }, [currentRep, currentSet, exercise, onDone])

  useEffect(() => {
    if (!isPlaying || phase === 'idle' || phase === 'done') return

    intervalRef.current = setInterval(() => {
      setElapsedInPhase(prev => {
        const next = prev + 1
        if (next >= phaseDuration) {
          return prev
        }
        return next
      })
    }, 1000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isPlaying, phase, phaseDuration])

  useEffect(() => {
    if (isPlaying && elapsedInPhase >= phaseDuration && phaseDuration > 0) {
      advancePhase()
    }
  }, [elapsedInPhase, phaseDuration, isPlaying, advancePhase])

  const toggle = useCallback(() => {
    setIsPlaying(prev => {
      if (!prev && phase === 'idle') {
        const next = getNextPhase({ phase: 'idle', currentRep: 0, currentSet: 0 }, exercise)
        setPhase(next.phase)
        setCurrentRep(next.currentRep)
        setCurrentSet(next.currentSet)
        setElapsedInPhase(0)
        startTimeRef.current = Date.now()
      }
      return !prev
    })
  }, [phase, exercise])

  const skip = useCallback(() => {
    if (phase === 'idle' || phase === 'done') return
    advancePhase()
  }, [phase, advancePhase])

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setPhase('idle')
    setCurrentRep(0)
    setCurrentSet(0)
    setElapsedInPhase(0)
    setIsPlaying(false)
  }, [])

  const prevPhaseRef = useRef<TimerPhase>('idle')
  useEffect(() => {
    if (phase === prevPhaseRef.current) return
    prevPhaseRef.current = phase
    if (phase === 'hold' || phase === 'rest') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {})
    } else if (phase === 'done') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {})
    }
  }, [phase])

  return {
    timeLeft,
    progress,
    phase,
    currentRep,
    currentSet,
    isPlaying,
    toggle,
    skip,
    reset,
  }
}
