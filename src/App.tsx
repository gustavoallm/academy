import { WorkoutHeader } from "./components/workout-header"
import { WorkoutTracker } from "./components/workout-tracker"

function App() {
  return (
    <div className="min-h-screen bg-background">
      <WorkoutHeader />
      <main className="pb-8">
        <WorkoutTracker />
      </main>
    </div>
  )
}

export default App
