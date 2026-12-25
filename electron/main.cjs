const {
  app,
  BrowserWindow,
  clipboard,
  dialog,
  globalShortcut,
  ipcMain,
  screen,
  shell,
} = require('electron');
const fs = require('fs');
const path = require('path');
const { startLocalServer } = require('./local-server.cjs');
const { writeJsonAtomicallyWithBackup } = require('./data-store.cjs');
const { isSameOrigin, isTrustedDesktopEvent, getExternalWebUrl } = require('./desktop-security.cjs');

let server = null;
let mainWindow = null;
let savedNormalBounds = null;
let wasMaximized = false;
let isMiniMode = false;
let resolvedDataFilePath = null;

function isDirWritable(dirPath) {
  try {
    fs.mkdirSync(dirPath, { recursive: true });
    const probeFile = path.join(dirPath, `.folio-write-probe-${process.pid}.tmp`);
    fs.writeFileSync(probeFile, '');
    fs.unlinkSync(probeFile);
    return true;
  } catch {
    return false;
  }
}

function resolveDataFilePath() {
  const candidates = [];
  if (process.env.PORTABLE_EXECUTABLE_DIR) {
    candidates.push(process.env.PORTABLE_EXECUTABLE_DIR);
  }
  if (app.isPackaged) {
    candidates.push(path.dirname(app.getPath('exe')));
  } else {
    candidates.push(process.cwd());
  }

  for (const dir of candidates) {
    if (dir && isDirWritable(dir)) {
      return path.join(dir, 'folio-data.json');
    }
  }

  const userDataDir = app.getPath('userData');
  fs.mkdirSync(userDataDir, { recursive: true });
  return path.join(userDataDir, 'folio-data.json');
}

function getTitleBarOverlayOptions(mode) {
  if (mode === 'parchment') {
    return { color: '#f5efe2', symbolColor: '#1b1510', height: 52 };
  }
  return { color: '#11100e', symbolColor: '#f6f1e7', height: 52 };
}

function applyGlobalHotkeys(enabled) {
  globalShortcut.unregisterAll();
  if (!enabled) return { ok: true, registered: [] };

  const specs = [
    { accel: 'CommandOrControl+Shift+C', action: 'copy-next-me' },
    { accel: 'CommandOrControl+Shift+M', action: 'copy-top-macro' },
  ];

  const registered = [];
  for (const s of specs) {
    try {
      const ok = globalShortcut.register(s.accel, () => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send('desktop:hotkey', s.action);
        }
      });
      if (ok) registered.push(s.accel);
    } catch {
      // ignore shortcut collision on OS
    }
  }
  return { ok: registered.length > 0, registered };
}

function registerDesktopIpc() {
  const trusted = (event) => isTrustedDesktopEvent(event, mainWindow,
    server ? `http://127.0.0.1:${server.address().port}` : '');
  const handle = (channel, handler) => ipcMain.handle(channel, (event, ...args) => {
    if (!trusted(event)) throw new Error('Untrusted desktop request.');
    return handler(event, ...args);
  });

  ipcMain.on('desktop:flush-before-close', (event, payload) => {
    // Electron sends the synchronous reply on the first assignment.
    if (!trusted(event) || !resolvedDataFilePath) {
      event.returnValue = false;
      return;
    }
    try {
      if (Buffer.byteLength(JSON.stringify(payload), 'utf8') > 10 * 1024 * 1024) {
        throw new Error('Folio data exceeds the automatic save size limit. Export a backup instead.');
      }
      writeJsonAtomicallyWithBackup(resolvedDataFilePath, payload);
      event.returnValue = true;
    } catch {
      const choice = dialog.showMessageBoxSync(mainWindow, {
        type: 'warning', title: 'Folio could not save your latest changes',
        message: 'Keep Folio open and export a backup in Settings before closing.',
        buttons: ['Keep Folio Open', 'Close Without Saving'], defaultId: 0, cancelId: 0,
      });
      event.returnValue = choice === 1;
    }
  });

  ipcMain.on('desktop:set-titlebar-surface', (event, mode) => {
    if (!trusted(event)) return;
    if (!mainWindow || mainWindow.isDestroyed()) return;
    try {
      if (typeof mainWindow.setTitleBarOverlay === 'function') {
        mainWindow.setTitleBarOverlay(getTitleBarOverlayOptions(mode));
      }
    } catch {
      // ignore unsupported platform
    }
  });

  handle('desktop:set-mini-mode', (_event, enabled) => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    const wantMini = Boolean(enabled);
    if (wantMini === isMiniMode) return isMiniMode;

    if (wantMini) {
      wasMaximized = mainWindow.isMaximized();
      if (mainWindow.isMaximized()) mainWindow.unmaximize();
      savedNormalBounds = mainWindow.getBounds();
      mainWindow.setMinimumSize(320, 460);
      const display = screen.getDisplayMatching(savedNormalBounds);
      const wa = display.workArea;
      const width = Math.min(376, Math.max(320, wa.width - 32));
      const height = Math.min(580, Math.max(460, wa.height - 48));
      const x = wa.x + wa.width - width - 20;
      const y = wa.y + 24;
      mainWindow.setBounds({ x, y, width, height });
      mainWindow.setAlwaysOnTop(true, 'floating');
      isMiniMode = true;
    } else {
      mainWindow.setAlwaysOnTop(false);
      mainWindow.setMinimumSize(960, 640);
      const restore = savedNormalBounds ?? { width: 1400, height: 900, x: undefined, y: undefined };
      const targetDisplay =
        typeof restore.x === 'number' && typeof restore.y === 'number'
          ? screen.getDisplayMatching({
              x: restore.x,
              y: restore.y,
              width: restore.width || 1400,
              height: restore.height || 900,
            })
          : screen.getPrimaryDisplay();
      const wa = targetDisplay.workArea;
      const width = Math.min(Math.max(960, restore.width || 1400), wa.width);
      const height = Math.min(Math.max(640, restore.height || 900), wa.height);
      if (typeof restore.x === 'number' && typeof restore.y === 'number') {
        const clampedX = Math.max(wa.x, Math.min(restore.x, wa.x + wa.width - width));
        const clampedY = Math.max(wa.y, Math.min(restore.y, wa.y + wa.height - height));
        mainWindow.setBounds({ x: clampedX, y: clampedY, width, height });
      } else {
        mainWindow.setSize(width, height);
        mainWindow.center();
      }
      isMiniMode = false;
      if (wasMaximized) mainWindow.maximize();
    }
    return isMiniMode;
  });

  handle('desktop:set-global-hotkeys', (_event, enabled) => {
    return applyGlobalHotkeys(Boolean(enabled));
  });

  handle('desktop:write-clipboard', (_event, text) => {
    try {
      clipboard.writeText(String(text ?? ''));
      return true;
    } catch {
      return false;
    }
  });

  handle('desktop:get-data-path', () => {
    return resolvedDataFilePath || '';
  });

  handle('desktop:open-data-folder', async () => {
    if (!resolvedDataFilePath) return false;
    try {
      if (fs.existsSync(resolvedDataFilePath)) {
        shell.showItemInFolder(resolvedDataFilePath);
        return true;
      }
      const errMsg = await shell.openPath(path.dirname(resolvedDataFilePath));
      return errMsg === '';
    } catch {
      return false;
    }
  });
}

function createWindow(port) {
  const appOrigin = `http://127.0.0.1:${port}`;
  const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: '#11100e',
    autoHideMenuBar: true,
    titleBarStyle: 'hidden',
    titleBarOverlay: getTitleBarOverlayOptions('dark'),
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    title: "Hogwarts Professor's Folio — 1890 Faculty Companion",
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.setMenuBarVisibility(false);

  const openExternalSafe = (rawUrl) => {
    const url = getExternalWebUrl(rawUrl);
    if (url) void shell.openExternal(url).catch(() => {});
  };

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!isSameOrigin(url, appOrigin)) openExternalSafe(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (!isSameOrigin(url, appOrigin)) {
      event.preventDefault();
      openExternalSafe(url);
    }
  });

  win.webContents.on('render-process-gone', () => {
    if (!win.isDestroyed()) {
      win.loadURL(`http://127.0.0.1:${port}/`);
    }
  });

  win.on('closed', () => {
    mainWindow = null;
    isMiniMode = false;
  });

  win.loadURL(`http://127.0.0.1:${port}/`);
  return win;
}

const singleInstanceLock = app.requestSingleInstanceLock();
if (!singleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    registerDesktopIpc();
    const distDir = path.join(__dirname, '..', 'dist');
    const dataFilePath = resolveDataFilePath();
    resolvedDataFilePath = dataFilePath;
    const started = await startLocalServer(distDir, dataFilePath);
    server = started.srv;
    mainWindow = createWindow(started.port);

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        mainWindow = createWindow(started.port);
      }
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });

  app.on('will-quit', () => {
    globalShortcut.unregisterAll();
    if (server) {
      server.close();
      server = null;
    }
  });
}
