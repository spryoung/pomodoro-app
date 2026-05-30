import React, { createContext, useContext, useReducer, useEffect } from 'react'
import type { Task, Session, Settings, TimerState, StoreSchema } from '../types'
import { todayISO, isoDate } from '../utils/time'

interface AppState {
  timer: TimerState
  tasks: Task[]
  sessions: Session[]
  settings: Settings
  activeTaskId: string | null
  loaded: boolean
  view: 'timer' | 'tasks' | 'stats' | 'settings'
}

type Action =
  | { type: 'LOAD'; payload: StoreSchema }
  | { type: 'TIMER_TICK' }
  | { type: 'TIMER_START' }
  | { type: 'TIMER_PAUSE' }
  | { type: 'TIMER_RESET' }
  | { type: 'TIMER_SKIP' }
  | { type: 'PHASE_COMPLETE' }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'COMPLETE_TASK'; id: string }
  | { type: 'DELETE_TASK'; id: string }
  | { type: 'SET_ACTIVE_TASK'; id: string | null }
  | { type: 'SAVE_SETTINGS'; payload: Settings }
  | { type: 'SET_VIEW'; view: AppState['view'] }

const defaultSettings: Settings = {
  workDuration: 1500,
  shortBreakDuration: 300,
  longBreakDuration: 900,
  longBreakInterval: 4,
  notificationsEnabled: true,
  autoStartBreaks: false,
  autoStartPomodoros: false,
}

function initialTimer(settings: Settings): TimerState {
  return {
    phase: 'work',
    status: 'idle',
    secondsRemaining: settings.workDuration,
    pomodoroCount: 0,
  }
}

function nextPhase(
  current: TimerState,
  settings: Settings
): Pick<TimerState, 'phase' | 'secondsRemaining' | 'pomodoroCount'> {
  if (current.phase === 'work') {
    const newCount = current.pomodoroCount + 1
    if (newCount % settings.longBreakInterval === 0) {
      return { phase: 'longBreak', secondsRemaining: settings.longBreakDuration, pomodoroCount: newCount }
    }
    return { phase: 'shortBreak', secondsRemaining: settings.shortBreakDuration, pomodoroCount: newCount }
  }
  return { phase: 'work', secondsRemaining: settings.workDuration, pomodoroCount: current.pomodoroCount }
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOAD':
      return {
        ...state,
        tasks: action.payload.tasks,
        sessions: action.payload.sessions,
        settings: action.payload.settings,
        activeTaskId: action.payload.activeTaskId,
        timer: initialTimer(action.payload.settings),
        loaded: true,
      }

    case 'TIMER_START':
      return { ...state, timer: { ...state.timer, status: 'running' } }

    case 'TIMER_PAUSE':
      return { ...state, timer: { ...state.timer, status: 'paused' } }

    case 'TIMER_RESET':
      return { ...state, timer: initialTimer(state.settings) }

    case 'TIMER_TICK': {
      if (state.timer.secondsRemaining <= 0) return state
      return { ...state, timer: { ...state.timer, secondsRemaining: state.timer.secondsRemaining - 1 } }
    }

    case 'PHASE_COMPLETE': {
      const next = nextPhase(state.timer, state.settings)
      const session: Session = {
        id: crypto.randomUUID(),
        taskId: state.activeTaskId ?? undefined,
        phase: state.timer.phase,
        startedAt: Date.now() - state.settings.workDuration * 1000,
        completedAt: Date.now(),
        completed: true,
      }
      const updatedTasks = state.timer.phase === 'work' && state.activeTaskId
        ? state.tasks.map(t =>
            t.id === state.activeTaskId ? { ...t, actualPomodoros: t.actualPomodoros + 1 } : t
          )
        : state.tasks
      const autoStart = state.timer.phase === 'work'
        ? state.settings.autoStartBreaks
        : state.settings.autoStartPomodoros
      return {
        ...state,
        timer: {
          ...state.timer,
          ...next,
          status: autoStart ? 'running' : 'idle',
        },
        sessions: [...state.sessions, session],
        tasks: updatedTasks,
      }
    }

    case 'TIMER_SKIP': {
      const next = nextPhase(state.timer, state.settings)
      return {
        ...state,
        timer: { ...state.timer, ...next, status: 'idle' },
      }
    }

    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] }

    case 'COMPLETE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.id ? { ...t, completed: true, completedAt: Date.now() } : t
        ),
      }

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.id),
        activeTaskId: state.activeTaskId === action.id ? null : state.activeTaskId,
      }

    case 'SET_ACTIVE_TASK':
      return { ...state, activeTaskId: action.id }

    case 'SAVE_SETTINGS':
      return {
        ...state,
        settings: action.payload,
        timer: state.timer.status === 'idle' ? initialTimer(action.payload) : state.timer,
      }

    case 'SET_VIEW':
      return { ...state, view: action.view }

    default:
      return state
  }
}

const initialState: AppState = {
  timer: initialTimer(defaultSettings),
  tasks: [],
  sessions: [],
  settings: defaultSettings,
  activeTaskId: null,
  loaded: false,
  view: 'timer',
}

interface AppContextValue {
  state: AppState
  dispatch: React.Dispatch<Action>
  todayPomodoros: number
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Load persisted data on mount
  useEffect(() => {
    window.api.store.get().then(data => dispatch({ type: 'LOAD', payload: data }))
  }, [])

  // Persist tasks, settings, sessions, activeTaskId on change
  useEffect(() => {
    if (!state.loaded) return
    window.api.store.set({
      tasks: state.tasks,
      sessions: state.sessions,
      settings: state.settings,
      activeTaskId: state.activeTaskId,
    })
  }, [state.tasks, state.sessions, state.settings, state.activeTaskId, state.loaded])

  // Sync tray status
  useEffect(() => {
    if (!state.loaded) return
    window.api.tray.update(state.timer.status)
  }, [state.timer.status, state.loaded])

  // Register tray event listeners
  useEffect(() => {
    window.api.tray.onStart(() => dispatch({ type: 'TIMER_START' }))
    window.api.tray.onPause(() => dispatch({ type: 'TIMER_PAUSE' }))
    window.api.tray.onSkip(() => dispatch({ type: 'TIMER_SKIP' }))
    return () => window.api.tray.removeAll()
  }, [])

  const todayPomodoros = state.sessions.filter(
    s => s.phase === 'work' && s.completed && isoDate(s.completedAt) === todayISO()
  ).length

  return (
    <AppContext.Provider value={{ state, dispatch, todayPomodoros }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
