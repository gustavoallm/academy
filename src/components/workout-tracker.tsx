import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WorkoutDayCard } from "./workout-day-card"
import { WORKOUT_PLAN, type WorkoutDay } from "@/types/workout"

export function WorkoutTracker() {
  const [workoutDays, setWorkoutDays] = useState<WorkoutDay[]>(WORKOUT_PLAN)

  const handleExerciseToggle = (dayId: string, exerciseId: string) => {
    setWorkoutDays((prevDays) =>
      prevDays.map((day) =>
        day.id === dayId
          ? {
              ...day,
              exercises: day.exercises.map((exercise) =>
                exercise.id === exerciseId
                  ? { ...exercise, completed: !exercise.completed }
                  : exercise
              ),
            }
          : day
      )
    )
  }

  return (
    <div className="container max-w-3xl mx-auto p-4 pb-8">
      <Tabs defaultValue={workoutDays[0].id} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          {workoutDays.map((day) => (
            <TabsTrigger key={day.id} value={day.id} className="text-xs sm:text-sm">
              {day.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {workoutDays.map((day) => (
          <TabsContent key={day.id} value={day.id} className="mt-0">
            <WorkoutDayCard workoutDay={day} onExerciseToggle={handleExerciseToggle} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
