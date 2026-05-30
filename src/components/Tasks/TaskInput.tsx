import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import type { Task } from '../../types'

export function TaskInput() {
  const { dispatch } = useApp()
  const [title, setTitle] = useState('')
  const [est, setEst] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    const task: Task = {
      id: crypto.randomUUID(),
      title: trimmed,
      completed: false,
      createdAt: Date.now(),
      actualPomodoros: 0,
      estimatedPomodoros: est ? parseInt(est, 10) : undefined,
    }
    dispatch({ type: 'ADD_TASK', payload: task })
    setTitle('')
    setEst('')
  }

  return (
    <form className="task-input" onSubmit={handleSubmit}>
      <input
        className="task-input-field"
        placeholder="添加任务..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        className="task-est-field"
        type="number"
        min="1"
        max="20"
        placeholder="预计"
        value={est}
        onChange={e => setEst(e.target.value)}
        title="预计番茄数"
      />
      <button className="btn-add" type="submit">+</button>
    </form>
  )
}
