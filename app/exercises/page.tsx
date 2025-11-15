"use client"

import { useState } from "react"
import { exercises } from "@/lib/exercises-data"
import type { MuscleGroup, DifficultyLevel } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Filter, Search } from 'lucide-react'
import { PageTransition } from "@/components/page-transition"
import { motion, AnimatePresence } from "framer-motion"
import { ProtectedRoute } from "@/components/protected-route"

export default function ExercisesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<MuscleGroup | "all">("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | "all">("all")

  const muscleGroups: (MuscleGroup | "all")[] = ["all", "chest", "back", "shoulders", "arms", "core", "legs"]
  const difficulties: (DifficultyLevel | "all")[] = ["all", "beginner", "intermediate", "advanced"]

  // Filter exercises
  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch =
      exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMuscleGroup = selectedMuscleGroup === "all" || exercise.muscleGroups.includes(selectedMuscleGroup)
    const matchesDifficulty = selectedDifficulty === "all" || exercise.difficulty === selectedDifficulty

    return matchesSearch && matchesMuscleGroup && matchesDifficulty
  })

  return (
    <ProtectedRoute>
      <PageTransition>
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Exercise Library</h1>
              <p className="text-slate-400">Browse {exercises.length} bodyweight exercises with detailed instructions</p>
            </div>

            {/* Search and Filters */}
            <div className="space-y-4 mb-8">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search exercises..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50"
                />
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Muscle Group Filter */}
                <div className="flex-1">
                  <label className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Muscle Group
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {muscleGroups.map((group) => (
                      <button
                        key={group}
                        onClick={() => setSelectedMuscleGroup(group)}
                        className={`
                          px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize
                          ${
                            selectedMuscleGroup === group
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50"
                          }
                        `}
                      >
                        {group}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Difficulty Filter */}
                <div className="flex-1">
                  <label className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Difficulty
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {difficulties.map((diff) => (
                      <button
                        key={diff}
                        onClick={() => setSelectedDifficulty(diff)}
                        className={`
                          px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize
                          ${
                            selectedDifficulty === diff
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50"
                          }
                        `}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Results Count */}
            <motion.div
              key={filteredExercises.length}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-slate-400 mb-4"
            >
              Showing {filteredExercises.length} exercise{filteredExercises.length !== 1 ? "s" : ""}
            </motion.div>

            {/* Exercise Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${searchTerm}-${selectedMuscleGroup}-${selectedDifficulty}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredExercises.map((exercise, index) => (
                  <motion.div
                    key={exercise.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card className="bg-slate-800/50 border-slate-700/50 overflow-hidden hover:border-emerald-500/50 transition-all group h-full">
                      <div className="relative h-48 bg-slate-900/50 overflow-hidden">
                        <img
                          src={exercise.imageUrl || "/placeholder.svg"}
                          alt={exercise.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 right-3">
                          <Badge
                            className={`
                              ${exercise.difficulty === "beginner" ? "bg-green-500/90" : ""}
                              ${exercise.difficulty === "intermediate" ? "bg-yellow-500/90" : ""}
                              ${exercise.difficulty === "advanced" ? "bg-red-500/90" : ""}
                              text-white border-0
                            `}
                          >
                            {exercise.difficulty}
                          </Badge>
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="text-xl font-bold text-white mb-2">{exercise.name}</h3>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {exercise.muscleGroups.map((group) => (
                            <Badge
                              key={group}
                              variant="outline"
                              className="border-slate-600 text-slate-300 text-xs capitalize"
                            >
                              {group}
                            </Badge>
                          ))}
                        </div>

                        <p className="text-slate-400 text-sm mb-4 line-clamp-2">{exercise.description}</p>

                        <Link href={`/exercises/${exercise.id}`}>
                          <Button className="w-full bg-slate-700/50 hover:bg-emerald-500 text-white transition-colors">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* No Results */}
            {filteredExercises.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-slate-400 mb-4">No exercises found</p>
                <Button
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedMuscleGroup("all")
                    setSelectedDifficulty("all")
                  }}
                  variant="outline"
                  className="border-slate-700 text-slate-300 hover:bg-slate-800"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </PageTransition>
    </ProtectedRoute>
  )
}
