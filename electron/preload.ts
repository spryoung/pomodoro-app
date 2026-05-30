import { contextBridge, ipcRenderer } from 'electron'
import { IPC } from './ipcChannels'
import type { StoreSchema } from '../src/types'

const api = {
  store: {
    get: (): Promise<StoreSchema> => ipcRenderer.invoke(IPC.STORE_GET),
    set: (data: Partial<StoreSchema>): Promise<void> => ipcRenderer.invoke(IPC.STORE_SET, data),
  },
  notify: (title: string, body: string): Promise<void> =>
    ipcRenderer.invoke(IPC.NOTIFY_SEND, title, body),
  tray: {
    update: (status: 'idle' | 'running' | 'paused'): Promise<void> =>
      ipcRenderer.invoke(IPC.TRAY_UPDATE, status),
    onStart: (cb: () => void) => ipcRenderer.on(IPC.TRAY_START, cb),
    onPause: (cb: () => void) => ipcRenderer.on(IPC.TRAY_PAUSE, cb),
    onSkip: (cb: () => void) => ipcRenderer.on(IPC.TRAY_SKIP, cb),
    removeAll: () => {
      ipcRenderer.removeAllListeners(IPC.TRAY_START)
      ipcRenderer.removeAllListeners(IPC.TRAY_PAUSE)
      ipcRenderer.removeAllListeners(IPC.TRAY_SKIP)
    },
  },
}

contextBridge.exposeInMainWorld('api', api)

export type ElectronAPI = typeof api
