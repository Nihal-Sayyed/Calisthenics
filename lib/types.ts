export type MuscleGroup = "chest" | "back" | "shoulders" | "arms" | "core" | "legs"

export type DifficultyLevel = "beginner" | "intermediate" | "advanced"

export interface Exercise {
  id: string
  name: string
  muscleGroups: MuscleGroup[]
  difficulty: DifficultyLevel
  description: string
  instructions: string[]
  tips: string[]
  videoUrl?: string
  imageUrl?: string
}

export interface WorkoutDay {
  id: string
  day: string
  focus: string
  exercises: {
    exerciseId: string
    sets: number
    reps: string
    restSeconds: number
  }[]
}

export interface WorkoutLog {
  id: string
  date: string
  exerciseId: string
  exerciseName: string
  sets: {
    reps: number
    completed: boolean
  }[]
  notes?: string
}

export interface ProgressStats {
  totalWorkouts: number
  totalReps: number
  currentStreak: number
  longestStreak: number
  favoriteExercise: string
}
