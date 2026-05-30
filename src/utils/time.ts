export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

export function isoDate(ts: number): string {
  return new Date(ts).toISOString().slice(0, 10)
}

export function startOfWeek(): number {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - d.getDay())
  return d.getTime()
}
