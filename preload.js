const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', { savePDF: name => ipcRenderer.invoke('save-pdf', name) });
