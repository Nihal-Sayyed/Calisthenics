"use client"

import { getExerciseById } from "@/lib/exercises-data"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react'
import { PageTransition } from "@/components/page-transition"
import { StaggerContainer, StaggerItem } from "@/components/stagger-container"
import { motion } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"

export default async function ExerciseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const exercise = getExerciseById(id)

  if (!exercise) {
    return (
      <ProtectedRoute>
        <PageTransition>
          <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="bg-slate-800/50 border-slate-700/50 p-8 text-center max-w-md">
                <AlertCircle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Exercise Not Found</h2>
                <p className="text-slate-400 mb-6">The exercise you're looking for doesn't exist.</p>
                <Link href="/exercises">
                  <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">Back to Exercise Library</Button>
                </Link>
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
          <div className="container mx-auto px-4 py-8 max-w-5xl">
            {/* Back Button */}
            <Link href="/exercises">
              <Button variant="ghost" className="text-slate-400 hover:text-white mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Exercises
              </Button>
            </Link>

            {/* Exercise Header */}
            <StaggerContainer className="mb-8">
              <StaggerItem>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge
                    className={`
                      ${exercise.difficulty === "beginner" ? "bg-green-500" : ""}
                      ${exercise.difficulty === "intermediate" ? "bg-yellow-500" : ""}
                      ${exercise.difficulty === "advanced" ? "bg-red-500" : ""}
                      text-white border-0
                    `}
                  >
                    {exercise.difficulty}
                  </Badge>
                  {exercise.muscleGroups.map((group) => (
                    <Badge key={group} variant="outline" className="border-slate-600 text-slate-300 capitalize">
                      {group}
                    </Badge>
                  ))}
                </div>
              </StaggerItem>
              <StaggerItem>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{exercise.name}</h1>
              </StaggerItem>
              <StaggerItem>
                <p className="text-xl text-slate-400">{exercise.description}</p>
              </StaggerItem>
            </StaggerContainer>

            {/* Exercise Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden mb-8 hover:border-emerald-500/50 transition-colors">
                <div className="relative h-96 bg-slate-900/50">
                  <img
                    src={exercise.imageUrl || "/placeholder.svg"}
                    alt={exercise.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Card>
            </motion.div>

            {/* Instructions Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="bg-slate-800/50 border-slate-700/50 p-8 mb-6">
                <h2 className="text-2xl font-bold text-white mb-6">How to Perform</h2>
                <div className="space-y-4">
                  {exercise.instructions.map((instruction, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                      className="flex gap-4"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 font-bold">
                        {index + 1}
                      </div>
                      <p className="text-slate-300 pt-1">{instruction}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Tips Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <Card className="bg-slate-800/50 border-slate-700/50 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Pro Tips</h2>
                <div className="space-y-3">
                  {exercise.tips.map((tip, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                      className="flex gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <p className="text-slate-300">{tip}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-8 text-center"
            >
              <Link href="/track">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white">
                    Start Training with This Exercise
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </PageTransition>
    </ProtectedRoute>
  )
}
