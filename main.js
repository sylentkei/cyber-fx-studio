// Cyber FX Studio – Electron-Hauptprozess
const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1500,
    height: 920,
    minWidth: 1100,
    minHeight: 680,
    backgroundColor: '#07070d',
    title: 'Cyber FX Studio',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'app', 'index.html'));

  // Externe Links im Standardbrowser öffnen, nie im Programmfenster
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e) => e.preventDefault());

  // F12 = Entwicklerwerkzeuge, F11 = Vollbild
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F12') win.webContents.toggleDevTools();
    if (input.key === 'F11') win.setFullScreen(!win.isFullScreen());
  });
}

ipcMain.handle('file:save', async (_e, { defaultName, content, filters }) => {
  const res = await dialog.showSaveDialog(win, {
    defaultPath: defaultName,
    filters: filters || [{ name: 'Alle Dateien', extensions: ['*'] }]
  });
  if (res.canceled || !res.filePath) return { ok: false };
  fs.writeFileSync(res.filePath, content, 'utf8');
  return { ok: true, path: res.filePath };
});

ipcMain.handle('file:open', async (_e, { filters }) => {
  const res = await dialog.showOpenDialog(win, {
    properties: ['openFile'],
    filters: filters || [{ name: 'Alle Dateien', extensions: ['*'] }]
  });
  if (res.canceled || !res.filePaths.length) return { ok: false };
  return { ok: true, path: res.filePaths[0], content: fs.readFileSync(res.filePaths[0], 'utf8') };
});

ipcMain.handle('file:reveal', (_e, p) => { shell.showItemInFolder(p); });

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
