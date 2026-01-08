import { Dumbbell } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { WorkoutTimer } from "./workout-timer"

export function WorkoutHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-auto flex-col items-center gap-3 py-4 px-4">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-6 w-6" />
            <h1 className="text-lg font-bold">Gym Tracker</h1>
          </div>
          <ThemeToggle />
        </div>
        <WorkoutTimer />
      </div>
    </header>
  )
}
