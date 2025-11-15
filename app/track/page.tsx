"use client"

import { useState, useEffect } from "react"
import { exercises } from "@/lib/exercises-data"
import { getTodaysWorkout } from "@/lib/workout-plans"
import { saveWorkoutLog, getTodayDate, getWorkoutLogsByDate } from "@/lib/storage"
import type { WorkoutLog } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Plus, Minus, Check, Calendar, Trash2 } from 'lucide-react'
import { PageTransition } from "@/components/page-transition"
import { motion, AnimatePresence } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"

interface WorkoutSession {
  exerciseId: string
  exerciseName: string
  targetSets: number
  targetReps: string
  sets: {
    reps: number
    completed: boolean
  }[]
}

export default function TrackPage() {
  const [selectedDate, setSelectedDate] = useState(getTodayDate())
  const [workoutSessions, setWorkoutSessions] = useState<WorkoutSession[]>([])
  const [savedLogs, setSavedLogs] = useState<WorkoutLog[]>([])
  const [selectedExercise, setSelectedExercise] = useState("")

  useEffect(() => {
    const logs = getWorkoutLogsByDate(selectedDate)
    setSavedLogs(logs)
  }, [selectedDate])

  useEffect(() => {
    const todaysWorkout = getTodaysWorkout()
    if (todaysWorkout && todaysWorkout.exercises.length > 0 && workoutSessions.length === 0) {
      const sessions = todaysWorkout.exercises.map((ex) => {
        const exercise = exercises.find((e) => e.id === ex.exerciseId)
        return {
          exerciseId: ex.exerciseId,
          exerciseName: exercise?.name || "",
          targetSets: ex.sets,
          targetReps: ex.reps,
          sets: [],
        }
      })
      setWorkoutSessions(sessions)
    }
  }, [])

  const addExerciseToSession = () => {
    if (!selectedExercise) return

    const exercise = exercises.find((e) => e.id === selectedExercise)
    if (!exercise) return

    const newSession: WorkoutSession = {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      targetSets: 3,
      targetReps: "8-12",
      sets: [],
    }

    setWorkoutSessions([...workoutSessions, newSession])
    setSelectedExercise("")
  }

  const addSet = (sessionIndex: number, reps: number) => {
    const updated = [...workoutSessions]
    updated[sessionIndex].sets.push({ reps, completed: true })
    setWorkoutSessions(updated)
  }

  const toggleSetCompletion = (sessionIndex: number, setIndex: number) => {
    const updated = [...workoutSessions]
    updated[sessionIndex].sets[setIndex].completed = !updated[sessionIndex].sets[setIndex].completed
    setWorkoutSessions(updated)
  }

  const updateSetReps = (sessionIndex: number, setIndex: number, reps: number) => {
    const updated = [...workoutSessions]
    updated[sessionIndex].sets[setIndex].reps = Math.max(0, reps)
    setWorkoutSessions(updated)
  }

  const removeSet = (sessionIndex: number, setIndex: number) => {
    const updated = [...workoutSessions]
    updated[sessionIndex].sets.splice(setIndex, 1)
    setWorkoutSessions(updated)
  }

  const removeExercise = (sessionIndex: number) => {
    const updated = [...workoutSessions]
    updated.splice(sessionIndex, 1)
    setWorkoutSessions(updated)
  }

  const saveWorkout = () => {
    workoutSessions.forEach((session) => {
      if (session.sets.length > 0) {
        const log: WorkoutLog = {
          id: `${Date.now()}-${session.exerciseId}`,
          date: selectedDate,
          exerciseId: session.exerciseId,
          exerciseName: session.exerciseName,
          sets: session.sets,
          notes: "",
        }
        saveWorkoutLog(log)
      }
    })

    const logs = getWorkoutLogsByDate(selectedDate)
    setSavedLogs(logs)

    setWorkoutSessions([])

    alert("Workout saved successfully!")
  }

  const getTotalReps = (session: WorkoutSession) => {
    return session.sets.reduce((sum, set) => sum + (set.completed ? set.reps : 0), 0)
  }

  return (
    <ProtectedRoute>
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="container mx-auto px-4 py-8 max-w-6xl">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Track Workout</h1>
              <p className="text-slate-400">Log your reps and sets for each exercise</p>
            </div>

            {/* Date Selector */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <Card className="bg-slate-800/50 border-slate-700/50 p-6 mb-6">
                <div className="flex items-center gap-4">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                  <label className="text-white font-medium">Workout Date:</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </Card>
            </motion.div>

            {/* Add Exercise */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <Card className="bg-slate-800/50 border-slate-700/50 p-6 mb-6">
                <h2 className="text-xl font-bold text-white mb-4">Add Exercise</h2>
                <div className="flex gap-3">
                  <select
                    value={selectedExercise}
                    onChange={(e) => setSelectedExercise(e.target.value)}
                    className="flex-1 px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="">Select an exercise...</option>
                    {exercises.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.name}
                      </option>
                    ))}
                  </select>
                  <Button
                    onClick={addExerciseToSession}
                    disabled={!selectedExercise}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Active Workout Session */}
            <AnimatePresence mode="popLayout">
              {workoutSessions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 mb-8"
                >
                  <h2 className="text-2xl font-bold text-white">Current Session</h2>

                  {workoutSessions.map((session, sessionIndex) => (
                    <motion.div
                      key={sessionIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="bg-slate-800/50 border-slate-700/50 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-white mb-2">{session.exerciseName}</h3>
                            <div className="flex gap-3 text-sm text-slate-400">
                              <span>
                                Target: {session.targetSets} sets × {session.targetReps} reps
                              </span>
                              <span>•</span>
                              <span>Total: {getTotalReps(session)} reps</span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeExercise(sessionIndex)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Sets */}
                        <div className="space-y-3 mb-4">
                          <AnimatePresence>
                            {session.sets.map((set, setIndex) => (
                              <motion.div
                                key={setIndex}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex items-center gap-3 bg-slate-900/50 p-4 rounded-lg"
                              >
                                <Badge variant="outline" className="border-slate-600 text-slate-300">
                                  Set {setIndex + 1}
                                </Badge>

                                <div className="flex items-center gap-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => updateSetReps(sessionIndex, setIndex, set.reps - 1)}
                                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </Button>

                                  <input
                                    type="number"
                                    value={set.reps}
                                    onChange={(e) =>
                                      updateSetReps(sessionIndex, setIndex, Number.parseInt(e.target.value) || 0)
                                    }
                                    className="w-16 text-center px-2 py-1 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-emerald-500"
                                  />

                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => updateSetReps(sessionIndex, setIndex, set.reps + 1)}
                                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </Button>

                                  <span className="text-slate-400 ml-2">reps</span>
                                </div>

                                <div className="flex items-center gap-2 ml-auto">
                                  <Button
                                    size="sm"
                                    variant={set.completed ? "default" : "outline"}
                                    onClick={() => toggleSetCompletion(sessionIndex, setIndex)}
                                    className={
                                      set.completed
                                        ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                                        : "border-slate-600 text-slate-300"
                                    }
                                  >
                                    <Check className="w-4 h-4" />
                                  </Button>

                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => removeSet(sessionIndex, setIndex)}
                                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>

                        {/* Quick Add Sets */}
                        <div className="flex gap-2">
                          {[5, 8, 10, 12, 15].map((reps) => (
                            <motion.div key={reps} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                size="sm"
                                onClick={() => addSet(sessionIndex, reps)}
                                className="bg-slate-700/50 hover:bg-slate-600 text-white"
                              >
                                + {reps} reps
                              </Button>
                            </motion.div>
                          ))}
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Saved Logs for Selected Date */}
            {savedLogs.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <h2 className="text-2xl font-bold text-white">Saved Workouts ({selectedDate})</h2>

                {savedLogs.map((log, index) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card className="bg-slate-800/50 border-slate-700/50 p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-bold text-white">{log.exerciseName}</h3>
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                          {log.sets.filter((s) => s.completed).length} sets completed
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        {log.sets.map((set, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-slate-300">
                            <Check className="w-4 h-4 text-emerald-500" />
                            <span>
                              Set {idx + 1}: {set.reps} reps
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-700">
                        <span className="text-slate-400">Total: {log.sets.reduce((sum, s) => sum + s.reps, 0)} reps</span>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Empty State */}
            {workoutSessions.length === 0 && savedLogs.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="bg-slate-800/50 border-slate-700/50 p-12 text-center">
                  <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No workouts tracked yet</h3>
                  <p className="text-slate-400 mb-6">
                    Start by adding an exercise above or view today's recommended workout
                  </p>
                  <Link href="/workouts">
                    <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">View Workout Plans</Button>
                  </Link>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </PageTransition>
    </ProtectedRoute>
  )
}
