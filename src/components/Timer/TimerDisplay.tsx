
import { useApp } from '../../context/AppContext'
import { formatTime } from '../../utils/time'

const PHASE_LABEL: Record<string, string> = {
  work: '专注',
  shortBreak: '短休息',
  longBreak: '长休息',
}

const PHASE_COLOR: Record<string, string> = {
  work: '#e74c3c',
  shortBreak: '#2ecc71',
  longBreak: '#3498db',
}

export function TimerDisplay() {
  const { state } = useApp()
  const { timer, settings } = state

  const total = timer.phase === 'work'
    ? settings.workDuration
    : timer.phase === 'shortBreak'
    ? settings.shortBreakDuration
    : settings.longBreakDuration

  const progress = (total - timer.secondsRemaining) / total
  const radius = 90
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - progress)
  const color = PHASE_COLOR[timer.phase]

  return (
    <div className="timer-display">
      <div className="phase-label" style={{ color }}>{PHASE_LABEL[timer.phase]}</div>
      <div className="timer-ring-wrapper">
        <svg width="220" height="220" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
          <circle
            cx="110" cy="110" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 110 110)"
            style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }}
          />
        </svg>
        <div className="timer-time">{formatTime(timer.secondsRemaining)}</div>
      </div>
    </div>
  )
}
