
import { useApp } from './context/AppContext'
import { useTimer } from './hooks/useTimer'
import { TimerDisplay } from './components/Timer/TimerDisplay'
import { TimerControls } from './components/Timer/TimerControls'
import { PhaseIndicator } from './components/Timer/PhaseIndicator'
import { TaskList } from './components/Tasks/TaskList'
import { SettingsPanel } from './components/Settings/SettingsPanel'
import { StatsView } from './components/Stats/StatsView'

type View = 'timer' | 'tasks' | 'stats' | 'settings'

const NAV_ITEMS: { view: View; label: string }[] = [
  { view: 'timer', label: '计时' },
  { view: 'tasks', label: '任务' },
  { view: 'stats', label: '统计' },
  { view: 'settings', label: '设置' },
]

function AppInner() {
  useTimer()
  const { state, dispatch } = useApp()
  const { view, activeTaskId, tasks } = state
  const activeTask = tasks.find(t => t.id === activeTaskId)

  if (!state.loaded) {
    return <div className="loading">加载中...</div>
  }

  return (
    <div className="app">
      <div className="titlebar" />

      <nav className="nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.view}
            className={`nav-btn ${view === item.view ? 'active' : ''}`}
            onClick={() => dispatch({ type: 'SET_VIEW', view: item.view })}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main className="main">
        {view === 'timer' && (
          <div className="timer-view">
            <TimerDisplay />
            <TimerControls />
            <PhaseIndicator />
            {activeTask && (
              <div className="active-task-badge">
                当前任务：{activeTask.title}
              </div>
            )}
          </div>
        )}
        {view === 'tasks' && <TaskList />}
        {view === 'stats' && <StatsView />}
        {view === 'settings' && <SettingsPanel />}
      </main>
    </div>
  )
}

export default function App() {
  return <AppInner />
}
