"use client"

import { useState } from "react"
import { weeklyWorkoutPlan, getTodaysWorkout } from "@/lib/workout-plans"
import { getExerciseById } from "@/lib/exercises-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Dumbbell, Calendar, Clock, Target, ChevronRight, Info } from 'lucide-react'
import { PageTransition } from "@/components/page-transition"
import { motion } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"

export default function WorkoutsPage() {
  const [selectedDay, setSelectedDay] = useState(getTodaysWorkout()?.id || "monday")
  const selectedWorkout = weeklyWorkoutPlan.find((w) => w.id === selectedDay)

  return (
    <ProtectedRoute>
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Weekly Workout Plan</h1>
              <p className="text-slate-400">Comprehensive full-body training program targeting all major muscle groups</p>
            </div>

            {/* Day Selector */}
            <div className="mb-8 overflow-x-auto">
              <div className="flex gap-3 min-w-max pb-2">
                {weeklyWorkoutPlan.map((workout) => {
                  const isToday = getTodaysWorkout()?.id === workout.id
                  const isSelected = selectedDay === workout.id

                  return (
                    <motion.button
                      key={workout.id}
                      onClick={() => setSelectedDay(workout.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`
                        px-6 py-3 rounded-lg font-medium transition-all
                        ${
                          isSelected
                            ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/50"
                            : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50"
                        }
                        ${isToday && !isSelected ? "ring-2 ring-emerald-500/50" : ""}
                      `}
                    >
                      <div className="text-sm">{workout.day}</div>
                      {isToday && <div className="text-xs mt-0.5 opacity-80">Today</div>}
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {selectedWorkout && (
              <motion.div
                key={selectedWorkout.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Workout Overview Card */}
                <Card className="bg-slate-800/50 border-slate-700/50 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">{selectedWorkout.day}</h2>
                      <div className="flex items-center gap-2">
                        <Target className="w-5 h-5 text-emerald-500" />
                        <p className="text-lg text-emerald-400 font-medium">{selectedWorkout.focus}</p>
                      </div>
                    </div>

                    {selectedWorkout.exercises.length > 0 && (
                      <Link href={`/workout-session?day=${selectedWorkout.id}`}>
                        <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
                          Start Workout
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    )}
                  </div>

                  {selectedWorkout.exercises.length === 0 ? (
                    <div className="text-center py-12">
                      <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                      <p className="text-xl text-slate-400 mb-2">Rest Day</p>
                      <p className="text-slate-500">Recovery is essential for muscle growth and preventing injury</p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                      <div className="flex items-center gap-2">
                        <Dumbbell className="w-4 h-4 text-emerald-500" />
                        <span>{selectedWorkout.exercises.length} exercises</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-emerald-500" />
                        <span>30-45 min duration</span>
                      </div>
                    </div>
                  )}
                </Card>

                {/* Exercise List */}
                {selectedWorkout.exercises.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white">Exercises</h3>

                    {selectedWorkout.exercises.map((workoutExercise, index) => {
                      const exercise = getExerciseById(workoutExercise.exerciseId)
                      if (!exercise) return null

                      return (
                        <motion.div
                          key={workoutExercise.exerciseId}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden hover:border-emerald-500/50 transition-colors">
                            <div className="flex flex-col md:flex-row">
                              {/* Exercise Image */}
                              <div className="md:w-48 h-48 bg-slate-900/50 flex-shrink-0 relative">
                                <img
                                  src={exercise.imageUrl || "/placeholder.svg"}
                                  alt={exercise.name}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute top-3 left-3 bg-emerald-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                                  {index + 1}
                                </div>
                              </div>

                              {/* Exercise Details */}
                              <div className="flex-1 p-6">
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                  <div>
                                    <h4 className="text-xl font-bold text-white mb-2">{exercise.name}</h4>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                      <Badge
                                        variant="secondary"
                                        className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                                      >
                                        {exercise.difficulty}
                                      </Badge>
                                      {exercise.muscleGroups.map((group) => (
                                        <Badge key={group} variant="outline" className="border-slate-600 text-slate-300">
                                          {group}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Workout Parameters */}
                                  <div className="flex gap-6 text-center flex-shrink-0">
                                    <div>
                                      <div className="text-2xl font-bold text-emerald-400">{workoutExercise.sets}</div>
                                      <div className="text-xs text-slate-400">SETS</div>
                                    </div>
                                    <div>
                                      <div className="text-2xl font-bold text-emerald-400">{workoutExercise.reps}</div>
                                      <div className="text-xs text-slate-400">REPS</div>
                                    </div>
                                    <div>
                                      <div className="text-2xl font-bold text-emerald-400">
                                        {workoutExercise.restSeconds}s
                                      </div>
                                      <div className="text-xs text-slate-400">REST</div>
                                    </div>
                                  </div>
                                </div>

                                <p className="text-slate-400 text-sm mb-4">{exercise.description}</p>

                                <Link href={`/exercises/${exercise.id}`}>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-slate-600 text-slate-300 hover:bg-slate-700/50 bg-transparent"
                                  >
                                    <Info className="w-4 h-4 mr-2" />
                                    View Instructions
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </Card>
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </PageTransition>
    </ProtectedRoute>
  )
}
