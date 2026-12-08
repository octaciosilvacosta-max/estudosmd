// App de computador (Windows/Linux) do EstudosMD.
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

let win = null;
let pending = [];

// arquivos .md recebidos pela linha de comando ("Abrir com → EstudosMD")
function mdFiles(argv) {
  return argv.slice(1)
    .filter(a => /\.(md|markdown)$/i.test(a) && fs.existsSync(a))
    .map(a => ({ name: path.basename(a), content: fs.readFileSync(a, 'utf8') }));
}
function sendFiles(files) {
  if (!files.length) return;
  if (win && !win.webContents.isLoading()) win.webContents.send('open-files', files);
  else pending.push(...files);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', (_e, argv) => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
    sendFiles(mdFiles(argv));
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    win = new BrowserWindow({
      width: 1280,
      height: 820,
      minWidth: 360,
      minHeight: 480,
      title: 'EstudosMD',
      backgroundColor: '#f6f5f1',
      icon: path.join(__dirname, '..', 'www', 'icons', 'icon-512.png'),
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        sandbox: true,
      },
    });
    // links externos abrem no navegador do sistema
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:/.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    win.webContents.on('did-finish-load', () => {
      if (pending.length) { win.webContents.send('open-files', pending); pending = []; }
    });
    pending.push(...mdFiles(process.argv));
    win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
  });

  app.on('window-all-closed', () => app.quit());
}
