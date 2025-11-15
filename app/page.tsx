"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Dumbbell, Target, TrendingUp, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react'
import { getTodaysWorkout } from "@/lib/workout-plans"
import { getExerciseById } from "@/lib/exercises-data"
import { PageTransition } from "@/components/page-transition"
import { StaggerContainer, StaggerItem } from "@/components/stagger-container"
import { motion } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"

export default function HomePage() {
  const todaysWorkout = getTodaysWorkout()

  return (
    <ProtectedRoute>
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          {/* Hero Section */}
          <section className="container mx-auto px-4 py-16 max-w-7xl">
            <StaggerContainer className="text-center mb-16">
              <StaggerItem>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-emerald-500/20 rounded-full mb-6"
                >
                  <Dumbbell className="w-10 h-10 text-emerald-500" />
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
                  Transform Your Body with
                  <span className="text-emerald-500"> Calisthenics</span>
                </h1>
              </StaggerItem>

              <StaggerItem>
                <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto text-pretty">
                  Master bodyweight training at home with structured workout plans, exercise guides, and progress
                  tracking.
                </p>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link href="/workouts">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white text-lg px-8">
                        View Workouts
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </motion.div>
                  </Link>
                  <Link href="/exercises">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-slate-700 text-white hover:bg-slate-800 text-lg px-8 bg-transparent"
                      >
                        Browse Exercises
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </StaggerItem>
            </StaggerContainer>

            {/* Today's Workout Card */}
            {todaysWorkout && todaysWorkout.exercises.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Card className="bg-slate-800/50 border-slate-700/50 p-8 mb-16 hover:border-emerald-500/50 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-6 h-6 text-emerald-500" />
                    <h2 className="text-2xl font-bold text-white">Today's Workout</h2>
                  </div>
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-emerald-400 mb-2">{todaysWorkout.focus}</h3>
                    <p className="text-slate-400">{todaysWorkout.exercises.length} exercises • 30-45 minutes</p>
                  </div>
                  <div className="grid gap-3 mb-6">
                    {todaysWorkout.exercises.slice(0, 3).map((ex) => {
                      const exercise = getExerciseById(ex.exerciseId)
                      return exercise ? (
                        <div key={ex.exerciseId} className="flex items-center gap-3 text-slate-300">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          <span>{exercise.name}</span>
                          <span className="text-slate-500 ml-auto">
                            {ex.sets} × {ex.reps}
                          </span>
                        </div>
                      ) : null
                    })}
                    {todaysWorkout.exercises.length > 3 && (
                      <p className="text-slate-500 text-sm ml-8">+{todaysWorkout.exercises.length - 3} more exercises</p>
                    )}
                  </div>
                  <Link href="/workout-session">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white">
                        Start Today's Workout
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </motion.div>
                  </Link>
                </Card>
              </motion.div>
            )}

            {/* Features Grid */}
            <StaggerContainer delay={0.4} className="grid md:grid-cols-3 gap-6">
              <StaggerItem>
                <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="bg-slate-800/50 border-slate-700/50 p-6 hover:border-emerald-500/50 transition-colors h-full">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                      <Target className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Structured Plans</h3>
                    <p className="text-slate-400">
                      Weekly workout rotation covering all major muscle groups with proper rest days
                    </p>
                  </Card>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="bg-slate-800/50 border-slate-700/50 p-6 hover:border-emerald-500/50 transition-colors h-full">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                      <Dumbbell className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Exercise Library</h3>
                    <p className="text-slate-400">
                      Detailed instructions and demonstrations for every bodyweight exercise
                    </p>
                  </Card>
                </motion.div>
              </StaggerItem>

              <StaggerItem>
                <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="bg-slate-800/50 border-slate-700/50 p-6 hover:border-emerald-500/50 transition-colors h-full">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                      <TrendingUp className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Track Progress</h3>
                    <p className="text-slate-400">Log your reps, monitor improvements, and maintain workout streaks</p>
                  </Card>
                </motion.div>
              </StaggerItem>
            </StaggerContainer>
          </section>
        </div>
      </PageTransition>
    </ProtectedRoute>
  )
}
