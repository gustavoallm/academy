import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { Exercise } from "@/types/workout"
import { cn } from "@/lib/utils"

type ExerciseItemProps = {
  exercise: Exercise
  onToggle: (id: string) => void
}

export function ExerciseItem({ exercise, onToggle }: ExerciseItemProps) {
  return (
    <div className="flex items-start space-x-3 py-3 px-4 rounded-lg hover:bg-accent/50 transition-colors">
      <Checkbox
        id={exercise.id}
        checked={exercise.completed}
        onCheckedChange={() => onToggle(exercise.id)}
        className="mt-0.5"
      />
      <div className="flex-1 space-y-1">
        <Label
          htmlFor={exercise.id}
          className={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer",
            exercise.completed && "line-through text-muted-foreground"
          )}
        >
          {exercise.name}
        </Label>
        <p className="text-xs text-muted-foreground">
          {exercise.sets} × {exercise.reps} reps
        </p>
      </div>
    </div>
  )
}
