
import { useApp } from '../../context/AppContext'
import { TaskInput } from './TaskInput'
import { TaskItem } from './TaskItem'

export function TaskList() {
  const { state } = useApp()
  const pending = state.tasks.filter(t => !t.completed)
  const done = state.tasks.filter(t => t.completed)

  return (
    <div className="task-list">
      <TaskInput />
      {pending.length === 0 && done.length === 0 && (
        <p className="task-empty">还没有任务，添加一个开始专注吧</p>
      )}
      <div className="task-section">
        {pending.map(t => <TaskItem key={t.id} task={t} />)}
      </div>
      {done.length > 0 && (
        <div className="task-section">
          <div className="task-section-label">已完成</div>
          {done.map(t => <TaskItem key={t.id} task={t} />)}
        </div>
      )}
    </div>
  )
}
