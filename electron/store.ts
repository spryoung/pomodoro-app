import Store from 'electron-store'
import type { StoreSchema } from '../src/types'

const defaults: StoreSchema = {
  settings: {
    workDuration: 1500,
    shortBreakDuration: 300,
    longBreakDuration: 900,
    longBreakInterval: 4,
    notificationsEnabled: true,
    autoStartBreaks: false,
    autoStartPomodoros: false,
  },
  tasks: [],
  sessions: [],
  activeTaskId: null,
}

export const store = new Store<StoreSchema>({ defaults })
