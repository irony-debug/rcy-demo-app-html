const { app, BrowserWindow, Menu, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');
if (!app.requestSingleInstanceLock()) app.quit();
let win;
app.on('second-instance', () => { if (win) { win.restore(); win.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({ width: 1280, height: 820, title: 'RCY Manager', webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  win.loadFile(path.join(__dirname, 'app.html'));
});
app.on('window-all-closed', () => app.quit());
ipcMain.handle('save-pdf', async (e, name) => {
  const { filePath } = await dialog.showSaveDialog(win, { defaultPath: path.join(app.getPath('documents'), name), filters: [{ name: 'PDF', extensions: ['pdf'] }] });
  if (!filePath) return;
  fs.writeFileSync(filePath, await e.sender.printToPDF({ preferCSSPageSize: true, printBackground: true }));
  shell.openPath(filePath);
});
