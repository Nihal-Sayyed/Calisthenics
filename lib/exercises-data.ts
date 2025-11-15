import type { Exercise, MuscleGroup, DifficultyLevel } from "./types"

export const exercises: Exercise[] = [
  // Chest Exercises
  {
    id: "push-ups",
    name: "Push-Ups",
    muscleGroups: ["chest", "shoulders", "arms"],
    difficulty: "beginner",
    description: "Classic upper body exercise targeting chest, shoulders, and triceps.",
    instructions: [
      "Start in a plank position with hands slightly wider than shoulder-width",
      "Keep your body in a straight line from head to heels",
      "Lower your body until chest nearly touches the floor",
      "Push back up to starting position",
      "Keep core engaged throughout the movement",
    ],
    tips: [
      "Don't let your hips sag or pike up",
      "Elbows should be at a 45-degree angle",
      "Breathe in on the way down, out on the way up",
    ],
    imageUrl: "/person-doing-push-ups.jpg",
  },
  {
    id: "diamond-push-ups",
    name: "Diamond Push-Ups",
    muscleGroups: ["chest", "arms"],
    difficulty: "intermediate",
    description: "Advanced push-up variation focusing on triceps and inner chest.",
    instructions: [
      "Get into push-up position",
      "Place hands close together forming a diamond shape with thumbs and index fingers",
      "Lower down keeping elbows close to body",
      "Push back up to starting position",
    ],
    tips: ["Keep core tight to prevent lower back strain", "This variation is harder than regular push-ups"],
    imageUrl: "/diamond-push-ups-exercise.jpg",
  },
  {
    id: "pike-push-ups",
    name: "Pike Push-Ups",
    muscleGroups: ["shoulders", "arms"],
    difficulty: "intermediate",
    description: "Excellent shoulder builder and handstand push-up progression.",
    instructions: [
      "Start in downward dog position with hips high",
      "Keep legs relatively straight",
      "Lower head toward ground by bending elbows",
      "Push back up to starting position",
    ],
    tips: ["The higher your hips, the more shoulder activation", "Feet can be elevated for increased difficulty"],
    imageUrl: "/pike-push-ups-shoulder-exercise.jpg",
  },

  // Back Exercises
  {
    id: "pull-ups",
    name: "Pull-Ups",
    muscleGroups: ["back", "arms"],
    difficulty: "intermediate",
    description: "Ultimate upper body pulling exercise for back and biceps.",
    instructions: [
      "Hang from a pull-up bar with palms facing away",
      "Grip slightly wider than shoulder-width",
      "Pull yourself up until chin is over the bar",
      "Lower back down with control",
      "Fully extend arms at the bottom",
    ],
    tips: [
      "Avoid swinging or using momentum",
      "Engage your core throughout",
      "Use resistance bands for assistance if needed",
    ],
    imageUrl: "/pull-ups-exercise-on-bar.jpg",
  },
  {
    id: "inverted-rows",
    name: "Inverted Rows",
    muscleGroups: ["back", "arms"],
    difficulty: "beginner",
    description: "Great pull-up progression and back developer using a low bar or table.",
    instructions: [
      "Position yourself under a sturdy table or low bar",
      "Grab the edge with an overhand grip",
      "Keep body straight from head to heels",
      "Pull chest up to the bar/table",
      "Lower back down with control",
    ],
    tips: ["The more horizontal your body, the harder it is", "Keep body rigid like a plank"],
    imageUrl: "/inverted-rows-back-exercise.jpg",
  },
  {
    id: "superman",
    name: "Superman Hold",
    muscleGroups: ["back", "core"],
    difficulty: "beginner",
    description: "Lower back and posterior chain strengthener.",
    instructions: [
      "Lie face down on the floor",
      "Extend arms straight overhead",
      "Simultaneously lift arms, chest, and legs off the ground",
      "Hold the position",
      "Lower back down with control",
    ],
    tips: ["Look down to keep neck neutral", "Focus on squeezing glutes and lower back"],
    imageUrl: "/superman-back-exercise-floor.jpg",
  },

  // Leg Exercises
  {
    id: "squats",
    name: "Bodyweight Squats",
    muscleGroups: ["legs"],
    difficulty: "beginner",
    description: "Fundamental lower body exercise for quads, glutes, and hamstrings.",
    instructions: [
      "Stand with feet shoulder-width apart",
      "Lower down as if sitting in a chair",
      "Keep chest up and knees tracking over toes",
      "Go as low as comfortable (ideally thighs parallel to ground)",
      "Push through heels to stand back up",
    ],
    tips: ["Keep weight on your heels", "Don't let knees cave inward", "Breathe in on the way down, out on the way up"],
    imageUrl: "/bodyweight-squats.png",
  },
  {
    id: "lunges",
    name: "Lunges",
    muscleGroups: ["legs"],
    difficulty: "beginner",
    description: "Single-leg exercise for balance, strength, and muscle symmetry.",
    instructions: [
      "Stand tall with feet hip-width apart",
      "Step forward with one leg",
      "Lower back knee toward ground",
      "Both knees should be at 90 degrees",
      "Push through front heel to return to start",
      "Alternate legs",
    ],
    tips: ["Keep torso upright", "Don't let front knee go past toes", "Maintain balance by engaging core"],
    imageUrl: "/lunges-leg-exercise.jpg",
  },
  {
    id: "jump-squats",
    name: "Jump Squats",
    muscleGroups: ["legs"],
    difficulty: "intermediate",
    description: "Explosive lower body power developer.",
    instructions: [
      "Start in squat position",
      "Explosively jump up",
      "Land softly back into squat position",
      "Immediately go into next rep",
    ],
    tips: ["Land softly to protect knees", "Use arms for momentum", "Great for building explosive power"],
    imageUrl: "/jump-squats-explosive-exercise.jpg",
  },
  {
    id: "pistol-squats",
    name: "Pistol Squats",
    muscleGroups: ["legs"],
    difficulty: "advanced",
    description: "Advanced single-leg squat requiring strength, balance, and mobility.",
    instructions: [
      "Stand on one leg",
      "Extend other leg straight in front",
      "Squat down on standing leg",
      "Keep extended leg off the ground",
      "Return to standing",
    ],
    tips: ["Use a support for balance when learning", "Great mobility and strength builder"],
    imageUrl: "/pistol-squats-single-leg.jpg",
  },

  // Core Exercises
  {
    id: "plank",
    name: "Plank",
    muscleGroups: ["core"],
    difficulty: "beginner",
    description: "Isometric core strengthener and full-body stabilizer.",
    instructions: [
      "Start in push-up position on forearms",
      "Keep body in straight line from head to heels",
      "Engage core, glutes, and quads",
      "Hold the position",
      "Breathe steadily",
    ],
    tips: [
      "Don't let hips sag or pike up",
      "Squeeze glutes to protect lower back",
      "Start with shorter holds and build up",
    ],
    imageUrl: "/plank-core-exercise.jpg",
  },
  {
    id: "mountain-climbers",
    name: "Mountain Climbers",
    muscleGroups: ["core", "shoulders"],
    difficulty: "intermediate",
    description: "Dynamic core exercise with cardiovascular benefits.",
    instructions: [
      "Start in push-up position",
      "Bring one knee toward chest",
      "Quickly switch legs",
      "Continue alternating at a rapid pace",
      "Keep hips level",
    ],
    tips: ["Keep core engaged throughout", "Move at a controlled pace", "Great for cardio and core"],
    imageUrl: "/mountain-climbers-exercise.png",
  },
  {
    id: "bicycle-crunches",
    name: "Bicycle Crunches",
    muscleGroups: ["core"],
    difficulty: "beginner",
    description: "Dynamic ab exercise targeting obliques and rectus abdominis.",
    instructions: [
      "Lie on your back with hands behind head",
      "Lift shoulders off ground",
      "Bring opposite elbow to opposite knee",
      "Extend other leg straight",
      "Alternate sides in a pedaling motion",
    ],
    tips: ["Focus on rotation, not speed", "Keep lower back pressed to floor", "Breathe naturally"],
    imageUrl: "/bicycle-crunches-ab-exercise.jpg",
  },
  {
    id: "leg-raises",
    name: "Leg Raises",
    muscleGroups: ["core"],
    difficulty: "intermediate",
    description: "Lower ab focused exercise.",
    instructions: [
      "Lie flat on your back",
      "Place hands under glutes for support",
      "Keep legs straight and together",
      "Raise legs up to 90 degrees",
      "Lower back down slowly without touching floor",
    ],
    tips: ["Press lower back into floor", "Move slowly for maximum effect", "Bend knees slightly if needed"],
    imageUrl: "/leg-raises-lower-ab-exercise.jpg",
  },

  // Arms Exercises
  {
    id: "dips",
    name: "Tricep Dips",
    muscleGroups: ["arms", "chest", "shoulders"],
    difficulty: "intermediate",
    description: "Excellent tricep builder using parallel bars or a chair.",
    instructions: [
      "Position hands on parallel bars or chair edge",
      "Support body weight on arms",
      "Lower body by bending elbows",
      "Go down until elbows are at 90 degrees",
      "Push back up to starting position",
    ],
    tips: [
      "Keep elbows close to body for tricep focus",
      "Lean forward for more chest activation",
      "Use feet for assistance if needed",
    ],
    imageUrl: "/tricep-dips.png",
  },
  {
    id: "chin-ups",
    name: "Chin-Ups",
    muscleGroups: ["back", "arms"],
    difficulty: "intermediate",
    description: "Pull-up variation with palms facing you, emphasizing biceps.",
    instructions: [
      "Hang from bar with palms facing toward you",
      "Hands shoulder-width apart",
      "Pull up until chin clears the bar",
      "Lower back down with control",
    ],
    tips: ["Typically easier than pull-ups", "Great for bicep development", "Focus on pulling with your back"],
    imageUrl: "/chin-ups-bicep-exercise.jpg",
  },

  // Full Body
  {
    id: "burpees",
    name: "Burpees",
    muscleGroups: ["chest", "legs", "core", "shoulders"],
    difficulty: "intermediate",
    description: "Full-body exercise combining strength and cardio.",
    instructions: [
      "Start standing",
      "Drop into a squat and place hands on ground",
      "Jump feet back into plank position",
      "Do a push-up",
      "Jump feet back to hands",
      "Explosively jump up with arms overhead",
    ],
    tips: ["Move at your own pace", "Can modify by stepping instead of jumping", "Excellent for conditioning"],
    imageUrl: "/burpees-full-body-exercise.jpg",
  },
]

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find((ex) => ex.id === id)
}

export function getExercisesByMuscleGroup(muscleGroup: MuscleGroup): Exercise[] {
  return exercises.filter((ex) => ex.muscleGroups.includes(muscleGroup))
}

export function getExercisesByDifficulty(difficulty: DifficultyLevel): Exercise[] {
  return exercises.filter((ex) => ex.difficulty === difficulty)
}
