import { app, BrowserWindow, ipcMain, shell } from 'electron'
import path from 'path'
import { store } from './store'
import { sendNotification } from './notifications'
import { createTray, updateTrayMenu } from './tray'
import { IPC } from './ipcChannels'

const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged

let mainWindow: BrowserWindow | null = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 680,
    minWidth: 380,
    minHeight: 600,
    resizable: true,
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#1a1a2e',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools({ mode: 'detach' })
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })
}

function registerIpcHandlers() {
  ipcMain.handle(IPC.STORE_GET, () => store.store)

  ipcMain.handle(IPC.STORE_SET, (_event, data: Record<string, unknown>) => {
    for (const [key, value] of Object.entries(data)) {
      store.set(key, value)
    }
  })

  ipcMain.handle(IPC.NOTIFY_SEND, (_event, title: string, body: string) => {
    sendNotification(title, body)
  })

  ipcMain.handle(IPC.TRAY_UPDATE, (_event, status: 'idle' | 'running' | 'paused') => {
    if (mainWindow) updateTrayMenu(mainWindow, status)
  })
}

app.whenReady().then(() => {
  createWindow()
  registerIpcHandlers()
  if (mainWindow) createTray(mainWindow)

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
