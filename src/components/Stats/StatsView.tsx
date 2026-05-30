
import { useApp } from '../../context/AppContext'
import { isoDate, startOfWeek, todayISO } from '../../utils/time'

export function StatsView() {
  const { state } = useApp()
  const { sessions, tasks } = state

  const workSessions = sessions.filter(s => s.phase === 'work' && s.completed)
  const today = todayISO()
  const weekStart = startOfWeek()

  const todayCount = workSessions.filter(s => isoDate(s.completedAt) === today).length
  const weekCount = workSessions.filter(s => s.completedAt >= weekStart).length
  const totalCount = workSessions.length

  // Per-task stats
  const taskStats = tasks
    .filter(t => t.actualPomodoros > 0)
    .sort((a, b) => b.actualPomodoros - a.actualPomodoros)

  // Last 7 days
  const days: { date: string; count: number }[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().slice(0, 10)
    const count = workSessions.filter(s => isoDate(s.completedAt) === dateStr).length
    days.push({ date: dateStr.slice(5), count })
  }

  const maxCount = Math.max(...days.map(d => d.count), 1)

  return (
    <div className="stats-view">
      <h2 className="stats-title">统计</h2>

      <div className="stats-summary">
        <div className="stat-card">
          <div className="stat-number">{todayCount}</div>
          <div className="stat-label">今日</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{weekCount}</div>
          <div className="stat-label">本���</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{totalCount}</div>
          <div className="stat-label">总计</div>
        </div>
      </div>

      <div className="stats-chart">
        <div className="chart-title">近7天</div>
        <div className="chart-bars">
          {days.map(d => (
            <div key={d.date} className="chart-bar-col">
              <div className="chart-bar-count">{d.count || ''}</div>
              <div
                className="chart-bar"
                style={{ height: `${(d.count / maxCount) * 80}px` }}
              />
              <div className="chart-bar-label">{d.date}</div>
            </div>
          ))}
        </div>
      </div>

      {taskStats.length > 0 && (
        <div className="stats-tasks">
          <div className="chart-title">任务统计</div>
          {taskStats.map(t => (
            <div key={t.id} className="stats-task-row">
              <span className="stats-task-title">{t.title}</span>
              <span className="stats-task-count">{t.actualPomodoros} 🍅</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
