import { useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'

const PHASE_LABELS: Record<string, string> = {
  work: '专注时间结束！',
  shortBreak: '短休息结束',
  longBreak: '长休息结束',
}

export function useTimer() {
  const { state, dispatch } = useApp()
  const { timer, settings } = state
  const phaseCompleteRef = useRef(false)

  useEffect(() => {
    if (timer.status !== 'running') return

    const id = setInterval(() => {
      dispatch({ type: 'TIMER_TICK' })
    }, 1000)

    return () => clearInterval(id)
  }, [timer.status, dispatch])

  // Detect when timer reaches 0
  useEffect(() => {
    if (timer.status === 'running' && timer.secondsRemaining === 0 && !phaseCompleteRef.current) {
      phaseCompleteRef.current = true
      dispatch({ type: 'PHASE_COMPLETE' })
      if (settings.notificationsEnabled) {
        window.api.notify(PHASE_LABELS[timer.phase] ?? '计时结束', '点击查看')
      }
    }
    if (timer.secondsRemaining > 0) {
      phaseCompleteRef.current = false
    }
  }, [timer.secondsRemaining, timer.status, timer.phase, settings.notificationsEnabled, dispatch])
}
