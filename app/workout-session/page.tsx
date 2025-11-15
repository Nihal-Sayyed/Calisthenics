"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from 'next/navigation'
import { getTodaysWorkout, weeklyWorkoutPlan } from "@/lib/workout-plans"
import { getExerciseById } from "@/lib/exercises-data"
import { saveWorkoutLog, getTodayDate } from "@/lib/storage"
import type { WorkoutLog } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Circle, Plus, Minus, Timer, TrendingUp, Home } from 'lucide-react'
import Link from "next/link"
import { PageTransition } from "@/components/page-transition"
import { motion, AnimatePresence } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"

interface ExerciseSession {
  exerciseId: string
  exerciseName: string
  targetSets: number
  targetReps: string
  completedSets: number
  sets: {
    reps: number
    completed: boolean
  }[]
}

export default function WorkoutSessionPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const dayParam = searchParams.get("day")

  const [exercises, setExercises] = useState<ExerciseSession[]>([])
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [workoutStarted, setWorkoutStarted] = useState(false)
  const [workoutCompleted, setWorkoutCompleted] = useState(false)
  const [restTimer, setRestTimer] = useState(0)

  // Initialize workout
  useEffect(() => {
    const workout = dayParam ? weeklyWorkoutPlan.find((w) => w.id === dayParam) : getTodaysWorkout()

    if (workout && workout.exercises.length > 0) {
      const sessions = workout.exercises.map((ex) => {
        const exercise = getExerciseById(ex.exerciseId)
        return {
          exerciseId: ex.exerciseId,
          exerciseName: exercise?.name || "",
          targetSets: ex.sets,
          targetReps: ex.reps,
          completedSets: 0,
          sets: Array(ex.sets)
            .fill(null)
            .map(() => ({ reps: 0, completed: false })),
        }
      })
      setExercises(sessions)
    }
  }, [dayParam])

  // Rest timer countdown
  useEffect(() => {
    if (restTimer > 0) {
      const timeout = setTimeout(() => setRestTimer(restTimer - 1), 1000)
      return () => clearTimeout(timeout)
    }
  }, [restTimer])

  const currentExercise = exercises[currentExerciseIndex]
  const totalExercises = exercises.length
  const completedExercises = exercises.filter((e) => e.completedSets === e.targetSets).length
  const overallProgress = totalExercises > 0 ? (completedExercises / totalExercises) * 100 : 0

  const updateSetReps = (setIndex: number, reps: number) => {
    const updated = [...exercises]
    updated[currentExerciseIndex].sets[setIndex].reps = Math.max(0, reps)
    setExercises(updated)
  }

  const completeSet = (setIndex: number) => {
    const updated = [...exercises]
    const exercise = updated[currentExerciseIndex]

    if (!exercise.sets[setIndex].completed) {
      exercise.sets[setIndex].completed = true
      exercise.completedSets++

      // Start rest timer if not the last set
      if (setIndex < exercise.targetSets - 1) {
        setRestTimer(60) // 60 seconds rest
      }
    }

    setExercises(updated)
  }

  const goToNextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1)
      setRestTimer(0)
    } else {
      finishWorkout()
    }
  }

  const goToPreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1)
      setRestTimer(0)
    }
  }

  const finishWorkout = () => {
    // Save all exercises with completed sets
    exercises.forEach((exercise) => {
      const completedSetsData = exercise.sets.filter((s) => s.completed)
      if (completedSetsData.length > 0) {
        const log: WorkoutLog = {
          id: `${Date.now()}-${exercise.exerciseId}`,
          date: getTodayDate(),
          exerciseId: exercise.exerciseId,
          exerciseName: exercise.exerciseName,
          sets: completedSetsData,
          notes: "",
        }
        saveWorkoutLog(log)
      }
    })

    setWorkoutCompleted(true)
  }

  if (exercises.length === 0) {
    return (
      <ProtectedRoute>
        <PageTransition>
          <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="bg-slate-800/50 border-slate-700/50 p-12 text-center max-w-md">
                <h2 className="text-2xl font-bold text-white mb-4">No Workout Available</h2>
                <p className="text-slate-400 mb-6">There's no workout scheduled for today or the selected day.</p>
                <Link href="/workouts">
                  <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">View Workout Plans</Button>
                </Link>
              </Card>
            </motion.div>
          </div>
        </PageTransition>
      </ProtectedRoute>
    )
  }

  if (workoutCompleted) {
    const totalSets = exercises.reduce((sum, ex) => sum + ex.completedSets, 0)
    const totalReps = exercises.reduce(
      (sum, ex) => sum + ex.sets.filter((s) => s.completed).reduce((r, s) => r + s.reps, 0),
      0,
    )

    return (
      <ProtectedRoute>
        <PageTransition>
          <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-slate-800/50 border-slate-700/50 p-12 text-center max-w-2xl">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                  className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </motion.div>

                <h1 className="text-4xl font-bold text-white mb-4">Workout Complete!</h1>
                <p className="text-xl text-slate-400 mb-8">Great job crushing your workout today</p>

                <div className="grid grid-cols-3 gap-6 mb-8">
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <div className="text-3xl font-bold text-emerald-400 mb-1">{completedExercises}</div>
                    <div className="text-sm text-slate-400">Exercises</div>
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <div className="text-3xl font-bold text-emerald-400 mb-1">{totalSets}</div>
                    <div className="text-sm text-slate-400">Sets</div>
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <div className="text-3xl font-bold text-emerald-400 mb-1">{totalReps}</div>
                    <div className="text-sm text-slate-400">Total Reps</div>
                  </motion.div>
                </div>

                <div className="flex gap-4 justify-center">
                  <Link href="/progress">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        View Progress
                      </Button>
                    </motion.div>
                  </Link>
                  <Link href="/">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700/50 bg-transparent"
                      >
                        <Home className="w-4 h-4 mr-2" />
                        Go Home
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </Card>
            </motion.div>
          </div>
        </PageTransition>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            {/* Progress Header */}
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <Card className="bg-slate-800/50 border-slate-700/50 p-6 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-xl font-bold text-white">Workout Progress</h2>
                    <p className="text-slate-400 text-sm">
                      Exercise {currentExerciseIndex + 1} of {totalExercises}
                    </p>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-lg px-4 py-2">
                    {Math.round(overallProgress)}%
                  </Badge>
                </div>
                <Progress value={overallProgress} className="h-3" />
              </Card>
            </motion.div>

            {/* Rest Timer */}
            <AnimatePresence>
              {restTimer > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-emerald-500/10 border-emerald-500/30 p-6 mb-6">
                    <div className="flex items-center justify-center gap-4">
                      <Timer className="w-6 h-6 text-emerald-400" />
                      <div className="text-center">
                        <motion.div
                          key={restTimer}
                          initial={{ scale: 1.2 }}
                          animate={{ scale: 1 }}
                          className="text-4xl font-bold text-emerald-400"
                        >
                          {restTimer}s
                        </motion.div>
                        <div className="text-sm text-emerald-300">Rest Time</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Current Exercise */}
            {currentExercise && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentExerciseIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="bg-slate-800/50 border-slate-700/50 p-8">
                    <div className="mb-6">
                      <Badge variant="outline" className="border-emerald-500 text-emerald-400 mb-3">
                        {currentExercise.completedSets} / {currentExercise.targetSets} sets completed
                      </Badge>
                      <h1 className="text-3xl font-bold text-white mb-2">{currentExercise.exerciseName}</h1>
                      <p className="text-slate-400">
                        Target: {currentExercise.targetSets} sets × {currentExercise.targetReps} reps
                      </p>
                    </div>

                    {/* Exercise Image */}
                    <div className="mb-6 rounded-lg overflow-hidden bg-slate-900/50">
                      <img
                        src={getExerciseById(currentExercise.exerciseId)?.imageUrl || "/placeholder.svg"}
                        alt={currentExercise.exerciseName}
                        className="w-full h-64 object-cover"
                      />
                    </div>

                    {/* Sets */}
                    <div className="space-y-4 mb-6">
                      {currentExercise.sets.map((set, setIndex) => (
                        <motion.div
                          key={setIndex}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: setIndex * 0.1 }}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            set.completed ? "bg-emerald-500/10 border-emerald-500/30" : "bg-slate-900/50 border-slate-700"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              {set.completed ? (
                                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                              ) : (
                                <Circle className="w-6 h-6 text-slate-500" />
                              )}
                              <span className="text-lg font-bold text-white">Set {setIndex + 1}</span>
                            </div>
                            <Badge
                              variant={set.completed ? "default" : "outline"}
                              className={set.completed ? "bg-emerald-500 text-white" : "border-slate-600 text-slate-400"}
                            >
                              {set.completed ? "Completed" : "Pending"}
                            </Badge>
                          </div>

                          {!set.completed && (
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateSetReps(setIndex, set.reps - 1)}
                                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                                >
                                  <Minus className="w-4 h-4" />
                                </Button>

                                <input
                                  type="number"
                                  value={set.reps}
                                  onChange={(e) => updateSetReps(setIndex, Number.parseInt(e.target.value) || 0)}
                                  className="w-20 text-center text-xl font-bold px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-emerald-500"
                                />

                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateSetReps(setIndex, set.reps + 1)}
                                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                                >
                                  <Plus className="w-4 h-4" />
                                </Button>

                                <span className="text-slate-400">reps</span>
                              </div>

                              <Button
                                onClick={() => completeSet(setIndex)}
                                disabled={set.reps === 0}
                                className="ml-auto bg-emerald-500 hover:bg-emerald-600 text-white"
                              >
                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                Complete Set
                              </Button>
                            </div>
                          )}

                          {set.completed && <div className="text-emerald-400 font-medium">Completed {set.reps} reps</div>}
                        </motion.div>
                      ))}
                    </div>

                    {/* Quick Add Buttons */}
                    <div className="mb-6">
                      <p className="text-sm text-slate-400 mb-3">Quick add for next incomplete set:</p>
                      <div className="flex gap-2">
                        {[5, 8, 10, 12, 15, 20].map((reps) => (
                          <motion.div key={reps} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button
                              size="sm"
                              onClick={() => {
                                const nextIncompleteSet = currentExercise.sets.findIndex((s) => !s.completed)
                                if (nextIncompleteSet !== -1) {
                                  updateSetReps(nextIncompleteSet, reps)
                                }
                              }}
                              className="bg-slate-700/50 hover:bg-slate-600 text-white"
                            >
                              {reps}
                            </Button>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex gap-4">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                        <Button
                          onClick={goToPreviousExercise}
                          disabled={currentExerciseIndex === 0}
                          variant="outline"
                          className="w-full border-slate-600 text-slate-300 hover:bg-slate-700/50 bg-transparent"
                        >
                          Previous Exercise
                        </Button>
                      </motion.div>

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                        <Button
                          onClick={goToNextExercise}
                          disabled={currentExercise.completedSets === 0}
                          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white"
                        >
                          {currentExerciseIndex === exercises.length - 1 ? "Finish Workout" : "Next Exercise"}
                        </Button>
                      </motion.div>
                    </div>
                  </Card>
                </motion.div>
              </AnimatePresence>
            )}

            {/* Exercise Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-6"
            >
              <h3 className="text-sm font-medium text-slate-400 mb-3">All Exercises</h3>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {exercises.map((ex, idx) => (
                  <motion.button
                    key={ex.exerciseId}
                    onClick={() => setCurrentExerciseIndex(idx)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                      idx === currentExerciseIndex
                        ? "bg-emerald-500 text-white"
                        : ex.completedSets === ex.targetSets
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-slate-800/50 text-slate-300 border border-slate-700"
                    }`}
                  >
                    {ex.completedSets === ex.targetSets && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                    {idx + 1}. {ex.exerciseName}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </PageTransition>
    </ProtectedRoute>
  )
}
