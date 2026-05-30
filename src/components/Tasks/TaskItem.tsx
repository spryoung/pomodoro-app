
import { useApp } from '../../context/AppContext'
import type { Task } from '../../types'

interface Props {
  task: Task
}

export function TaskItem({ task }: Props) {
  const { state, dispatch } = useApp()
  const isActive = state.activeTaskId === task.id

  return (
    <div
      className={`task-item ${task.completed ? 'completed' : ''} ${isActive ? 'active' : ''}`}
      onClick={() => !task.completed && dispatch({ type: 'SET_ACTIVE_TASK', id: isActive ? null : task.id })}
    >
      <button
        className="task-check"
        onClick={e => { e.stopPropagation(); dispatch({ type: 'COMPLETE_TASK', id: task.id }) }}
        disabled={task.completed}
        aria-label="完成任务"
      >
        {task.completed ? '✓' : '○'}
      </button>
      <span className="task-title">{task.title}</span>
      <span className="task-pomodoros">
        {task.actualPomodoros}
        {task.estimatedPomodoros ? `/${task.estimatedPomodoros}` : ''}
        {' '}🍅
      </span>
      <button
        className="task-delete"
        onClick={e => { e.stopPropagation(); dispatch({ type: 'DELETE_TASK', id: task.id }) }}
        aria-label="删除任务"
      >
        ×
      </button>
    </div>
  )
}
