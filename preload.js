const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('studio', {
  saveFile: (defaultName, content, filters) => ipcRenderer.invoke('file:save', { defaultName, content, filters }),
  openFile: (filters) => ipcRenderer.invoke('file:open', { filters }),
  reveal: (p) => ipcRenderer.invoke('file:reveal', p)
});
