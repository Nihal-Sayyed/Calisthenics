"use client"

import { useState, useEffect } from "react"
import { getProgressStats, getWorkoutLogs } from "@/lib/storage"
import type { ProgressStats, WorkoutLog } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Award, Target, Flame, Calendar, Dumbbell, ChevronDown } from 'lucide-react'
import { PageTransition } from "@/components/page-transition"
import { StaggerContainer, StaggerItem } from "@/components/stagger-container"
import { motion, AnimatePresence } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"

type TimeFilter = "all" | "week" | "month" | "3months" | "custom"

export default function ProgressPage() {
  const [stats, setStats] = useState<ProgressStats | null>(null)
  const [recentWorkouts, setRecentWorkouts] = useState<WorkoutLog[]>([])
  const [workoutsByExercise, setWorkoutsByExercise] = useState<{ [key: string]: number }>({})
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("all")
  const [filteredWorkouts, setFilteredWorkouts] = useState<WorkoutLog[]>([])
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [customStartDate, setCustomStartDate] = useState("")
  const [customEndDate, setCustomEndDate] = useState("")

  const filterWorkoutsByDate = (logs: WorkoutLog[], filter: TimeFilter): WorkoutLog[] => {
    const now = new Date()
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    switch (filter) {
      case "week": {
        const weekAgo = new Date(startOfDay)
        weekAgo.setDate(weekAgo.getDate() - 7)
        return logs.filter((log) => new Date(log.date) >= weekAgo)
      }
      case "month": {
        const monthAgo = new Date(startOfDay)
        monthAgo.setMonth(monthAgo.getMonth() - 1)
        return logs.filter((log) => new Date(log.date) >= monthAgo)
      }
      case "3months": {
        const threeMonthsAgo = new Date(startOfDay)
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3)
        return logs.filter((log) => new Date(log.date) >= threeMonthsAgo)
      }
      case "custom": {
        if (customStartDate && customEndDate) {
          return logs.filter((log) => {
            const logDate = new Date(log.date)
            return logDate >= new Date(customStartDate) && logDate <= new Date(customEndDate)
          })
        }
        return logs
      }
      case "all":
      default:
        return logs
    }
  }

  const calculateFilteredStats = (logs: WorkoutLog[]) => {
    const totalWorkouts = logs.length
    const totalReps = logs.reduce((sum, log) => {
      return sum + log.sets.reduce((setSum, set) => setSum + (set.completed ? set.reps : 0), 0)
    }, 0)

    // Calculate exercises count
    const exerciseCounts: { [key: string]: number } = {}
    logs.forEach((log) => {
      exerciseCounts[log.exerciseName] = (exerciseCounts[log.exerciseName] || 0) + 1
    })

    return { totalWorkouts, totalReps, exerciseCounts }
  }

  useEffect(() => {
    // Load progress stats
    const progressStats = getProgressStats()
    setStats(progressStats)

    // Load all workout logs
    const logs = getWorkoutLogs()

    const filtered = filterWorkoutsByDate(logs, timeFilter)
    setFilteredWorkouts(filtered)

    // Get recent workouts (last 10 from filtered results)
    const recent = [...filtered].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 10)
    setRecentWorkouts(recent)

    // Calculate workouts by exercise for filtered period
    const { exerciseCounts } = calculateFilteredStats(filtered)
    setWorkoutsByExercise(exerciseCounts)
  }, [timeFilter, customStartDate, customEndDate])

  if (!stats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-slate-400">
          Loading progress...
        </motion.div>
      </div>
    )
  }

  const { totalWorkouts: filteredTotalWorkouts, totalReps: filteredTotalReps } =
    calculateFilteredStats(filteredWorkouts)
  const topExercises = Object.entries(workoutsByExercise)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  return (
    <ProtectedRoute>
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Header */}
            <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Your Progress</h1>
                <p className="text-slate-400">Track your fitness journey and achievements</p>
              </div>

              <div className="relative">
                <Button
                  variant="outline"
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  className="bg-slate-800/50 border-slate-700 text-white hover:bg-slate-700 min-w-[160px]"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  {timeFilter === "all" && "All Time"}
                  {timeFilter === "week" && "Last 7 Days"}
                  {timeFilter === "month" && "Last Month"}
                  {timeFilter === "3months" && "Last 3 Months"}
                  {timeFilter === "custom" && "Custom Range"}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>

                <AnimatePresence>
                  {showDatePicker && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-64 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50 p-4"
                    >
                      <div className="space-y-2">
                        {[
                          { value: "all", label: "All Time" },
                          { value: "week", label: "Last 7 Days" },
                          { value: "month", label: "Last Month" },
                          { value: "3months", label: "Last 3 Months" },
                          { value: "custom", label: "Custom Range" },
                        ].map((option) => (
                          <button
                            key={option.value}
                            onClick={() => {
                              setTimeFilter(option.value as TimeFilter)
                              if (option.value !== "custom") {
                                setShowDatePicker(false)
                              }
                            }}
                            className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                              timeFilter === option.value
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "text-slate-300 hover:bg-slate-700"
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}

                        {timeFilter === "custom" && (
                          <div className="pt-2 border-t border-slate-700 space-y-3">
                            <div>
                              <label className="text-xs text-slate-400 mb-1 block">Start Date</label>
                              <input
                                type="date"
                                value={customStartDate}
                                onChange={(e) => setCustomStartDate(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-sm text-white"
                              />
                            </div>
                            <div>
                              <label className="text-xs text-slate-400 mb-1 block">End Date</label>
                              <input
                                type="date"
                                value={customEndDate}
                                onChange={(e) => setCustomEndDate(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-sm text-white"
                              />
                            </div>
                            <Button
                              size="sm"
                              onClick={() => setShowDatePicker(false)}
                              className="w-full bg-emerald-600 hover:bg-emerald-700"
                            >
                              Apply
                            </Button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Stats Grid */}
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StaggerItem>
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                        <Dumbbell className="w-6 h-6 text-emerald-400" />
                      </div>
                      <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                        {timeFilter === "all" && "All Time"}
                        {timeFilter === "week" && "7 Days"}
                        {timeFilter === "month" && "Month"}
                        {timeFilter === "3months" && "3 Months"}
                        {timeFilter === "custom" && "Custom"}
                      </Badge>
                    </div>
                    <div className="text-4xl font-bold text-white mb-1">{filteredTotalWorkouts}</div>
                    <div className="text-sm text-slate-400">Total Workouts</div>
                  </Card>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border-blue-500/30 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <Target className="w-6 h-6 text-blue-400" />
                      </div>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Total</Badge>
                    </div>
                    <div className="text-4xl font-bold text-white mb-1">{filteredTotalReps.toLocaleString()}</div>
                    <div className="text-sm text-slate-400">Reps Completed</div>
                  </Card>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 border-orange-500/30 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                        <Flame className="w-6 h-6 text-orange-400" />
                      </div>
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">Active</Badge>
                    </div>
                    <div className="text-4xl font-bold text-white mb-1">{stats.currentStreak}</div>
                    <div className="text-sm text-slate-400">Day Streak</div>
                  </Card>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border-purple-500/30 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <Award className="w-6 h-6 text-purple-400" />
                      </div>
                      <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Record</Badge>
                    </div>
                    <div className="text-4xl font-bold text-white mb-1">{stats.longestStreak}</div>
                    <div className="text-sm text-slate-400">Best Streak</div>
                  </Card>
                </motion.div>
              </StaggerItem>
            </StaggerContainer>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Top Exercises */}
              <Card className="bg-slate-800/50 border-slate-700/50 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-emerald-500" />
                  <h2 className="text-2xl font-bold text-white">Top Exercises</h2>
                </div>

                {topExercises.length > 0 ? (
                  <div className="space-y-4">
                    {topExercises.map(([exercise, count], index) => (
                      <motion.div
                        key={exercise}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4"
                      >
                        <div
                          className={`
                          w-8 h-8 rounded-full flex items-center justify-center font-bold
                          ${index === 0 ? "bg-yellow-500/20 text-yellow-400" : ""}
                          ${index === 1 ? "bg-slate-500/20 text-slate-400" : ""}
                          ${index === 2 ? "bg-orange-500/20 text-orange-400" : ""}
                          ${index > 2 ? "bg-slate-700 text-slate-400" : ""}
                        `}
                        >
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-medium mb-1">{exercise}</div>
                          <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(count / topExercises[0][1]) * 100}%` }}
                              transition={{ duration: 0.8, delay: index * 0.1 }}
                              className="bg-emerald-500 h-full rounded-full"
                            />
                          </div>
                        </div>
                        <div className="text-emerald-400 font-bold">{count}</div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    No workout data for this period. Adjust the time filter or start tracking!
                  </div>
                )}

                {stats.favoriteExercise !== "None" && timeFilter === "all" && (
                  <div className="mt-6 pt-6 border-t border-slate-700">
                    <div className="flex items-center gap-2 text-sm text-slate-400 mb-1">
                      <Award className="w-4 h-4 text-emerald-500" />
                      <span>All-Time Favorite</span>
                    </div>
                    <div className="text-lg font-bold text-white">{stats.favoriteExercise}</div>
                  </div>
                )}
              </Card>

              {/* Recent Activity */}
              <Card className="bg-slate-800/50 border-slate-700/50 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="w-6 h-6 text-emerald-500" />
                  <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
                </div>

                {recentWorkouts.length > 0 ? (
                  <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {recentWorkouts.map((workout, index) => (
                      <motion.div
                        key={workout.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-slate-900/50 p-4 rounded-lg hover:bg-slate-900 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="font-medium text-white">{workout.exerciseName}</div>
                          <Badge variant="outline" className="border-slate-600 text-slate-400 text-xs">
                            {new Date(workout.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span>{workout.sets.length} sets</span>
                          <span>•</span>
                          <span>{workout.sets.reduce((sum, s) => sum + s.reps, 0)} total reps</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    No workouts in this time period. Try adjusting the filter!
                  </div>
                )}
              </Card>
            </motion.div>

            {/* Motivational Card */}
            {filteredTotalWorkouts > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <Card className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-500/30 p-8 mt-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">Keep Up The Great Work!</h3>
                  <p className="text-slate-400 text-lg">
                    {timeFilter === "all" ? (
                      <>
                        You've completed {stats.totalWorkouts} workout{stats.totalWorkouts !== 1 ? "s" : ""} and{" "}
                        {stats.totalReps.toLocaleString()} reps. Your dedication is paying off!
                      </>
                    ) : (
                      <>
                        In this period, you've completed {filteredTotalWorkouts} workout
                        {filteredTotalWorkouts !== 1 ? "s" : ""} and {filteredTotalReps.toLocaleString()} reps!
                      </>
                    )}
                  </p>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </PageTransition>
    </ProtectedRoute>
  )
}
