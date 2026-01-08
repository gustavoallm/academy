import { useState, useEffect } from "react"
import { Timer, Play, Pause, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import dayjs from "dayjs"
import timezone from "dayjs/plugin/timezone"
import utc from "dayjs/plugin/utc"

dayjs.extend(utc)
dayjs.extend(timezone)

export function WorkoutTimer() {
  const [isRunning, setIsRunning] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [currentTime, setCurrentTime] = useState(dayjs().tz("America/Sao_Paulo"))

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(dayjs().tz("America/Sao_Paulo"))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1)
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning])

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const secs = totalSeconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleReset = () => {
    setSeconds(0)
    setIsRunning(false)
  }

  return (
    <div className="flex flex-col gap-2 items-center w-full">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Timer className="h-3 w-3" />
        <span>{currentTime.format("HH:mm:ss")} (GMT-3)</span>
      </div>
      <div className="flex items-center gap-2 w-full justify-center">
        <div className="text-2xl font-mono font-bold">{formatTime(seconds)}</div>
        <div className="flex gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsRunning(!isRunning)}
            className="h-8 w-8"
          >
            {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleReset}
            className="h-8 w-8"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
