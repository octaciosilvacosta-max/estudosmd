// Ponte segura entre o app de computador e a página do EstudosMD.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('estudosmd', {
  onOpenFiles: cb => ipcRenderer.on('open-files', (_e, files) => cb(files)),
});
