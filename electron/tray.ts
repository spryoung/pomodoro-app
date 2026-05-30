import { Tray, Menu, nativeImage, BrowserWindow } from 'electron'
import { IPC } from './ipcChannels'
import path from 'path'

let tray: Tray | null = null

export function createTray(win: BrowserWindow) {
  // Use a simple colored icon; in production replace with a real .png
  const icon = nativeImage.createEmpty()
  tray = new Tray(icon)
  tray.setToolTip('番茄钟')
  updateTrayMenu(win, 'idle')
}

export function updateTrayMenu(win: BrowserWindow, status: 'idle' | 'running' | 'paused') {
  if (!tray) return
  const menu = Menu.buildFromTemplate([
    {
      label: status === 'running' ? '暂停' : '开始',
      click: () => win.webContents.send(status === 'running' ? IPC.TRAY_PAUSE : IPC.TRAY_START),
    },
    {
      label: '跳过',
      click: () => win.webContents.send(IPC.TRAY_SKIP),
    },
    { type: 'separator' },
    {
      label: '显示窗口',
      click: () => { win.show(); win.focus() },
    },
    { type: 'separator' },
    { label: '退出', role: 'quit' },
  ])
  tray.setContextMenu(menu)
}
