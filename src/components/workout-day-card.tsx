import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { WorkoutDay } from "@/types/workout"
import { ExerciseItem } from "./exercise-item"
import { CheckCircle2 } from "lucide-react"

type WorkoutDayCardProps = {
  workoutDay: WorkoutDay
  onExerciseToggle: (dayId: string, exerciseId: string) => void
}

export function WorkoutDayCard({ workoutDay, onExerciseToggle }: WorkoutDayCardProps) {
  const completedCount = workoutDay.exercises.filter((ex) => ex.completed).length
  const totalCount = workoutDay.exercises.length
  const progress = (completedCount / totalCount) * 100
  const isFullyCompleted = completedCount === totalCount

  return (
    <Card className="w-full">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <CardTitle className="text-base sm:text-lg">{workoutDay.name}</CardTitle>
            <p className="text-xs sm:text-sm text-muted-foreground font-medium">
              {workoutDay.title}
            </p>
          </div>
          {isFullyCompleted && (
            <Badge variant="default" className="flex items-center gap-1 bg-green-600 hover:bg-green-700">
              <CheckCircle2 className="h-3 w-3" />
              Completo
            </Badge>
          )}
        </div>
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {completedCount} de {totalCount} exercícios completados
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        {workoutDay.exercises.map((exercise) => (
          <ExerciseItem
            key={exercise.id}
            exercise={exercise}
            onToggle={(exerciseId) => onExerciseToggle(workoutDay.id, exerciseId)}
          />
        ))}
      </CardContent>
    </Card>
  )
}
