
import { useApp } from '../../context/AppContext'

export function PhaseIndicator() {
  const { state, todayPomodoros } = useApp()
  const { pomodoroCount, phase } = state.timer
  const interval = state.settings.longBreakInterval
  const filled = pomodoroCount % interval

  return (
    <div className="phase-indicator">
      <div className="phase-dots">
        {Array.from({ length: interval }).map((_, i) => (
          <span
            key={i}
            className={`phase-dot ${i < filled ? 'filled' : ''} ${phase === 'work' && i === filled ? 'active' : ''}`}
          />
        ))}
      </div>
      <div className="today-count">今日完成 {todayPomodoros} 个番茄</div>
    </div>
  )
}
