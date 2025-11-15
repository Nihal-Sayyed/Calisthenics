import type { WorkoutDay } from "./types"

export const weeklyWorkoutPlan: WorkoutDay[] = [
  {
    id: "monday",
    day: "Monday",
    focus: "Push (Chest, Shoulders, Triceps)",
    exercises: [
      { exerciseId: "push-ups", sets: 4, reps: "8-12", restSeconds: 90 },
      { exerciseId: "pike-push-ups", sets: 3, reps: "6-10", restSeconds: 90 },
      { exerciseId: "diamond-push-ups", sets: 3, reps: "8-12", restSeconds: 90 },
      { exerciseId: "dips", sets: 3, reps: "8-12", restSeconds: 90 },
      { exerciseId: "plank", sets: 3, reps: "30-60s", restSeconds: 60 },
    ],
  },
  {
    id: "tuesday",
    day: "Tuesday",
    focus: "Pull (Back, Biceps)",
    exercises: [
      { exerciseId: "pull-ups", sets: 4, reps: "5-10", restSeconds: 120 },
      { exerciseId: "chin-ups", sets: 3, reps: "6-10", restSeconds: 90 },
      { exerciseId: "inverted-rows", sets: 3, reps: "10-15", restSeconds: 90 },
      { exerciseId: "superman", sets: 3, reps: "15-20", restSeconds: 60 },
      { exerciseId: "bicycle-crunches", sets: 3, reps: "15-20", restSeconds: 60 },
    ],
  },
  {
    id: "wednesday",
    day: "Wednesday",
    focus: "Legs & Core",
    exercises: [
      { exerciseId: "squats", sets: 4, reps: "15-20", restSeconds: 90 },
      { exerciseId: "lunges", sets: 3, reps: "10-12 each leg", restSeconds: 90 },
      { exerciseId: "jump-squats", sets: 3, reps: "10-15", restSeconds: 90 },
      { exerciseId: "leg-raises", sets: 3, reps: "12-15", restSeconds: 60 },
      { exerciseId: "plank", sets: 3, reps: "45-60s", restSeconds: 60 },
    ],
  },
  {
    id: "thursday",
    day: "Thursday",
    focus: "Rest or Active Recovery",
    exercises: [],
  },
  {
    id: "friday",
    day: "Friday",
    focus: "Upper Body Strength",
    exercises: [
      { exerciseId: "push-ups", sets: 4, reps: "10-15", restSeconds: 90 },
      { exerciseId: "pull-ups", sets: 4, reps: "5-8", restSeconds: 120 },
      { exerciseId: "dips", sets: 3, reps: "8-12", restSeconds: 90 },
      { exerciseId: "inverted-rows", sets: 3, reps: "10-12", restSeconds: 90 },
      { exerciseId: "mountain-climbers", sets: 3, reps: "20-30", restSeconds: 60 },
    ],
  },
  {
    id: "saturday",
    day: "Saturday",
    focus: "Full Body & Conditioning",
    exercises: [
      { exerciseId: "burpees", sets: 3, reps: "10-15", restSeconds: 90 },
      { exerciseId: "squats", sets: 3, reps: "15-20", restSeconds: 60 },
      { exerciseId: "push-ups", sets: 3, reps: "12-15", restSeconds: 60 },
      { exerciseId: "lunges", sets: 3, reps: "10 each leg", restSeconds: 60 },
      { exerciseId: "plank", sets: 3, reps: "45-60s", restSeconds: 60 },
    ],
  },
  {
    id: "sunday",
    day: "Sunday",
    focus: "Rest & Recovery",
    exercises: [],
  },
]

export function getTodaysWorkout(): WorkoutDay | null {
  const today = new Date().getDay() // 0 = Sunday, 1 = Monday, etc.
  const dayMap = [6, 0, 1, 2, 3, 4, 5] // Maps JS day to our array index
  return weeklyWorkoutPlan[dayMap[today]]
}

export function getWorkoutByDay(dayName: string): WorkoutDay | undefined {
  return weeklyWorkoutPlan.find((w) => w.day.toLowerCase() === dayName.toLowerCase())
}
