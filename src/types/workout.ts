export type Exercise = {
  id: string
  name: string
  sets: string
  reps: string
  completed: boolean
}

export type WorkoutDay = {
  id: string
  name: string
  title: string
  exercises: Exercise[]
}

export const WORKOUT_PLAN: WorkoutDay[] = [
  {
    id: "day-a",
    name: "DIA A",
    title: "PEITO • OMBRO • TRÍCEPS (PUSH)",
    exercises: [
      { id: "a1", name: "Supino reto com barra", sets: "4", reps: "6–8", completed: false },
      { id: "a2", name: "Supino inclinado com halteres", sets: "3", reps: "8–10", completed: false },
      { id: "a3", name: "Desenvolvimento militar (barra ou halter)", sets: "3", reps: "6–8", completed: false },
      { id: "a4", name: "Elevação lateral", sets: "3", reps: "12–15", completed: false },
      { id: "a5", name: "Paralelas ou mergulho em banco", sets: "3", reps: "8–12", completed: false },
      { id: "a6", name: "Tríceps na polia (corda ou barra)", sets: "3", reps: "10–12", completed: false },
      { id: "a7", name: "Prancha abdominal", sets: "3", reps: "30–60s", completed: false },
    ],
  },
  {
    id: "day-b",
    name: "DIA B",
    title: "COSTAS • BÍCEPS (PULL)",
    exercises: [
      { id: "b1", name: "Barra fixa ou puxada na frente", sets: "4", reps: "6–10", completed: false },
      { id: "b2", name: "Remada curvada com barra", sets: "3", reps: "6–8", completed: false },
      { id: "b3", name: "Remada unilateral com halter", sets: "3", reps: "8–10", completed: false },
      { id: "b4", name: "Face pull", sets: "3", reps: "12–15", completed: false },
      { id: "b5", name: "Rosca direta com barra", sets: "3", reps: "8–10", completed: false },
      { id: "b6", name: "Rosca alternada ou martelo", sets: "3", reps: "10–12", completed: false },
      { id: "b7", name: "Elevação de pernas (solo ou barra)", sets: "3", reps: "10–15", completed: false },
    ],
  },
  {
    id: "day-c",
    name: "DIA C",
    title: "PERNAS • GLÚTEOS • CORE",
    exercises: [
      { id: "c1", name: "Agachamento livre", sets: "4", reps: "6–8", completed: false },
      { id: "c2", name: "Levantamento terra romeno", sets: "3", reps: "8–10", completed: false },
      { id: "c3", name: "Leg press", sets: "3", reps: "10–12", completed: false },
      { id: "c4", name: "Cadeira extensora", sets: "3", reps: "12–15", completed: false },
      { id: "c5", name: "Mesa flexora", sets: "3", reps: "12–15", completed: false },
      { id: "c6", name: "Panturrilha em pé ou sentado", sets: "4", reps: "12–20", completed: false },
      { id: "c7", name: "Abdominal crunch ou máquina", sets: "3", reps: "12–15", completed: false },
    ],
  },
]
