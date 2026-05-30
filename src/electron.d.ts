import type { StoreSchema } from './types'

declare global {
  interface Window {
    api: {
      store: {
        get: () => Promise<StoreSchema>
        set: (data: Partial<StoreSchema>) => Promise<void>
      }
      notify: (title: string, body: string) => Promise<void>
      tray: {
        update: (status: 'idle' | 'running' | 'paused') => Promise<void>
        onStart: (cb: () => void) => void
        onPause: (cb: () => void) => void
        onSkip: (cb: () => void) => void
        removeAll: () => void
      }
    }
  }
}
