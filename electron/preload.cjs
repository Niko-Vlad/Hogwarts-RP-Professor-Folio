const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('hogwartsDesktop', {
  isElectron: true,
  platform: process.platform,
  setTitleBarSurface: (mode) => {
    ipcRenderer.send('desktop:set-titlebar-surface', mode);
  },
  setMiniMode: (enabled) => ipcRenderer.invoke('desktop:set-mini-mode', Boolean(enabled)),
  setGlobalHotkeys: (enabled) => ipcRenderer.invoke('desktop:set-global-hotkeys', Boolean(enabled)),
  writeClipboard: (text) => ipcRenderer.invoke('desktop:write-clipboard', String(text ?? '')),
  getDataPath: () => ipcRenderer.invoke('desktop:get-data-path'),
  openDataFolder: () => ipcRenderer.invoke('desktop:open-data-folder'),
  flushBeforeClose: (payload) => ipcRenderer.sendSync('desktop:flush-before-close', payload),
  onHotkey: (handler) => {
    const listener = (_event, action) => handler(action);
    ipcRenderer.on('desktop:hotkey', listener);
    return () => ipcRenderer.removeListener('desktop:hotkey', listener);
  },
});
