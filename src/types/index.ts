export type TimerPhase = 'work' | 'shortBreak' | 'longBreak'
export type TimerStatus = 'idle' | 'running' | 'paused'

export interface Settings {
  workDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  longBreakInterval: number
  notificationsEnabled: boolean
  autoStartBreaks: boolean
  autoStartPomodoros: boolean
}

export interface Task {
  id: string
  title: string
  completed: boolean
  createdAt: number
  completedAt?: number
  estimatedPomodoros?: number
  actualPomodoros: number
}

export interface Session {
  id: string
  taskId?: string
  phase: TimerPhase
  startedAt: number
  completedAt: number
  completed: boolean
}

export interface StoreSchema {
  settings: Settings
  tasks: Task[]
  sessions: Session[]
  activeTaskId: string | null
}

export interface TimerState {
  phase: TimerPhase
  status: TimerStatus
  secondsRemaining: number
  pomodoroCount: number
}
