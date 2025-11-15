import type { WorkoutLog, ProgressStats } from "./types"

const STORAGE_KEYS = {
  WORKOUT_LOGS: "calisthenics_workout_logs",
  PROGRESS_STATS: "calisthenics_progress_stats",
}

// Workout Log Functions
export function saveWorkoutLog(log: WorkoutLog): void {
  const logs = getWorkoutLogs()
  logs.push(log)
  localStorage.setItem(STORAGE_KEYS.WORKOUT_LOGS, JSON.stringify(logs))
  updateProgressStats()
}

export function getWorkoutLogs(): WorkoutLog[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEYS.WORKOUT_LOGS)
  return stored ? JSON.parse(stored) : []
}

export function getWorkoutLogsByDate(date: string): WorkoutLog[] {
  const logs = getWorkoutLogs()
  return logs.filter((log) => log.date === date)
}

export function deleteWorkoutLog(id: string): void {
  const logs = getWorkoutLogs()
  const filtered = logs.filter((log) => log.id !== id)
  localStorage.setItem(STORAGE_KEYS.WORKOUT_LOGS, JSON.stringify(filtered))
  updateProgressStats()
}

// Progress Stats Functions
export function getProgressStats(): ProgressStats {
  if (typeof window === "undefined") {
    return {
      totalWorkouts: 0,
      totalReps: 0,
      currentStreak: 0,
      longestStreak: 0,
      favoriteExercise: "None",
    }
  }

  const stored = localStorage.getItem(STORAGE_KEYS.PROGRESS_STATS)
  if (stored) {
    return JSON.parse(stored)
  }

  return {
    totalWorkouts: 0,
    totalReps: 0,
    currentStreak: 0,
    longestStreak: 0,
    favoriteExercise: "None",
  }
}

function updateProgressStats(): void {
  const logs = getWorkoutLogs()

  // Calculate total workouts and reps
  const totalWorkouts = logs.length
  const totalReps = logs.reduce((sum, log) => {
    return sum + log.sets.reduce((setSum, set) => setSum + (set.completed ? set.reps : 0), 0)
  }, 0)

  // Calculate streaks
  const dates = [...new Set(logs.map((log) => log.date))].sort()
  let currentStreak = 0
  let longestStreak = 0
  let tempStreak = 0

  const today = new Date().toISOString().split("T")[0]

  for (let i = dates.length - 1; i >= 0; i--) {
    const date = dates[i]
    const prevDate = i > 0 ? dates[i - 1] : null

    if (i === dates.length - 1) {
      // Check if latest workout was today or yesterday
      const daysDiff = Math.floor((new Date(today).getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24))
      if (daysDiff <= 1) {
        tempStreak = 1
        currentStreak = 1
      }
    } else if (prevDate) {
      const daysDiff = Math.floor((new Date(date).getTime() - new Date(prevDate).getTime()) / (1000 * 60 * 60 * 24))
      if (daysDiff === 1) {
        tempStreak++
        if (i === dates.length - 1 || currentStreak > 0) {
          currentStreak = tempStreak
        }
      } else {
        longestStreak = Math.max(longestStreak, tempStreak)
        tempStreak = 1
      }
    }
  }

  longestStreak = Math.max(longestStreak, tempStreak, currentStreak)

  // Find favorite exercise
  const exerciseCounts: { [key: string]: number } = {}
  logs.forEach((log) => {
    exerciseCounts[log.exerciseName] = (exerciseCounts[log.exerciseName] || 0) + 1
  })

  const favoriteExercise =
    Object.keys(exerciseCounts).length > 0
      ? Object.keys(exerciseCounts).reduce((a, b) => (exerciseCounts[a] > exerciseCounts[b] ? a : b))
      : "None"

  const stats: ProgressStats = {
    totalWorkouts,
    totalReps,
    currentStreak,
    longestStreak,
    favoriteExercise,
  }

  localStorage.setItem(STORAGE_KEYS.PROGRESS_STATS, JSON.stringify(stats))
}

export function getTodayDate(): string {
  return new Date().toISOString().split("T")[0]
}
