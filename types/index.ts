export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Exercise {
  id: string
  name: string
  description: string
  instruction: string
  holdSeconds: number
  restSeconds: number
  repsPerSet: number
  sets: number
  difficulty: Difficulty
  durationMinutes: number
  benefits: string[]
}

export interface Session {
  id: string
  exerciseId: string
  completedAt: string
  totalSets: number
  totalReps: number
  durationSeconds: number
}

export interface UserStats {
  streak: number
  longestStreak: number
  totalSessions: number
  lastSessionDate: string | null
  weeklyCompletions: string[]
}
