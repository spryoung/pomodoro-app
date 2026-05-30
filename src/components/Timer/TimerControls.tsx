
import { useApp } from '../../context/AppContext'

export function TimerControls() {
  const { state, dispatch } = useApp()
  const { status } = state.timer

  return (
    <div className="timer-controls">
      {status === 'running' ? (
        <button className="btn-primary" onClick={() => dispatch({ type: 'TIMER_PAUSE' })}>暂停</button>
      ) : (
        <button className="btn-primary" onClick={() => dispatch({ type: 'TIMER_START' })}>
          {status === 'idle' ? '开始' : '继续'}
        </button>
      )}
      <button className="btn-secondary" onClick={() => dispatch({ type: 'TIMER_RESET' })}>重置</button>
      <button className="btn-secondary" onClick={() => dispatch({ type: 'TIMER_SKIP' })}>跳过</button>
    </div>
  )
}
