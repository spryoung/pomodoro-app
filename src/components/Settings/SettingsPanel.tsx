import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import type { Settings } from '../../types'

function minutesToSeconds(m: number) { return m * 60 }
function secondsToMinutes(s: number) { return Math.round(s / 60) }

export function SettingsPanel() {
  const { state, dispatch } = useApp()
  const s = state.settings
  const [form, setForm] = useState({
    workDuration: secondsToMinutes(s.workDuration),
    shortBreakDuration: secondsToMinutes(s.shortBreakDuration),
    longBreakDuration: secondsToMinutes(s.longBreakDuration),
    longBreakInterval: s.longBreakInterval,
    notificationsEnabled: s.notificationsEnabled,
    autoStartBreaks: s.autoStartBreaks,
    autoStartPomodoros: s.autoStartPomodoros,
  })

  function handleSave() {
    const settings: Settings = {
      workDuration: minutesToSeconds(form.workDuration),
      shortBreakDuration: minutesToSeconds(form.shortBreakDuration),
      longBreakDuration: minutesToSeconds(form.longBreakDuration),
      longBreakInterval: form.longBreakInterval,
      notificationsEnabled: form.notificationsEnabled,
      autoStartBreaks: form.autoStartBreaks,
      autoStartPomodoros: form.autoStartPomodoros,
    }
    dispatch({ type: 'SAVE_SETTINGS', payload: settings })
  }

  function num(field: keyof typeof form, value: string) {
    setForm(f => ({ ...f, [field]: parseInt(value, 10) || 0 }))
  }

  function toggle(field: keyof typeof form) {
    setForm(f => ({ ...f, [field]: !f[field] }))
  }

  return (
    <div className="settings-panel">
      <h2 className="settings-title">设置</h2>

      <div className="settings-group">
        <label className="settings-label">专注时长（分钟）</label>
        <input className="settings-input" type="number" min="1" max="120"
          value={form.workDuration} onChange={e => num('workDuration', e.target.value)} />
      </div>

      <div className="settings-group">
        <label className="settings-label">短休息时长（分钟）</label>
        <input className="settings-input" type="number" min="1" max="60"
          value={form.shortBreakDuration} onChange={e => num('shortBreakDuration', e.target.value)} />
      </div>

      <div className="settings-group">
        <label className="settings-label">长休息时长（分钟）</label>
        <input className="settings-input" type="number" min="1" max="60"
          value={form.longBreakDuration} onChange={e => num('longBreakDuration', e.target.value)} />
      </div>

      <div className="settings-group">
        <label className="settings-label">长休息间隔（番茄数）</label>
        <input className="settings-input" type="number" min="2" max="10"
          value={form.longBreakInterval} onChange={e => num('longBreakInterval', e.target.value)} />
      </div>

      <div className="settings-toggle">
        <label>
          <input type="checkbox" checked={form.notificationsEnabled}
            onChange={() => toggle('notificationsEnabled')} />
          <span>启用桌面通知</span>
        </label>
      </div>

      <div className="settings-toggle">
        <label>
          <input type="checkbox" checked={form.autoStartBreaks}
            onChange={() => toggle('autoStartBreaks')} />
          <span>自动开始休息</span>
        </label>
      </div>

      <div className="settings-toggle">
        <label>
          <input type="checkbox" checked={form.autoStartPomodoros}
            onChange={() => toggle('autoStartPomodoros')} />
          <span>休息后自动开始专注</span>
        </label>
      </div>

      <button className="btn-primary settings-save" onClick={handleSave}>保存</button>
    </div>
  )
}
