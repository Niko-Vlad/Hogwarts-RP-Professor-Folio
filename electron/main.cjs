const {
  app,
  BrowserWindow,
  clipboard,
  globalShortcut,
  ipcMain,
  screen,
  shell,
} = require('electron');
const fs = require('fs');
const http = require('http');
const path = require('path');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

let server = null;
let mainWindow = null;
let savedNormalBounds = null;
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
  // AppImages are mounted read-only. Keep profiles stable across upgrades.
  if (process.platform === 'linux') {
    return path.join(app.getPath('userData'), 'folio-data.json');
  }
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

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    const maxBytes = 10 * 1024 * 1024;
    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function atomicWriteJson(targetPath, jsonText) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const tmpPath = `${targetPath}.${process.pid}.tmp`;
  const fd = fs.openSync(tmpPath, 'w');
  try {
    fs.writeFileSync(fd, jsonText, 'utf8');
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }

  let lastErr = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      fs.renameSync(tmpPath, targetPath);
      return;
    } catch (err) {
      lastErr = err;
      const code = err && typeof err === 'object' ? err.code : '';
      if (code === 'EPERM' || code === 'EBUSY' || code === 'EACCES') {
        const until = Date.now() + 25 * (attempt + 1);
        while (Date.now() < until) {
          // brief retry pause for Windows Defender/indexer lock
        }
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

function getBackupFilePath(dataFilePath) {
  return path.join(path.dirname(dataFilePath), 'folio-data.backup.json');
}

function writeJsonAtomicallyWithBackup(dataFilePath, payload) {
  const backupPath = getBackupFilePath(dataFilePath);
  if (fs.existsSync(dataFilePath)) {
    try {
      const existingRaw = fs.readFileSync(dataFilePath, 'utf8');
      JSON.parse(existingRaw);
      atomicWriteJson(backupPath, existingRaw);
    } catch {
      // ignore invalid existing file when rotating backup
    }
  }
  atomicWriteJson(dataFilePath, JSON.stringify(payload, null, 2));
}

function readJsonWithBackupRecovery(dataFilePath) {
  const backupPath = getBackupFilePath(dataFilePath);
  if (fs.existsSync(dataFilePath)) {
    try {
      const raw = fs.readFileSync(dataFilePath, 'utf8');
      const parsed = JSON.parse(raw);
      return { exists: true, recoveredFromBackup: false, data: parsed, dataPath: dataFilePath };
    } catch {
      try {
        const corruptPath = path.join(
          path.dirname(dataFilePath),
          `folio-data.corrupt-${Date.now()}.json`
        );
        fs.copyFileSync(dataFilePath, corruptPath);
      } catch {
        // best-effort quarantine
      }
    }
  }

  if (fs.existsSync(backupPath)) {
    try {
      const backupRaw = fs.readFileSync(backupPath, 'utf8');
      const parsedBackup = JSON.parse(backupRaw);
      try {
        atomicWriteJson(dataFilePath, backupRaw);
      } catch {
        // ignore if restore write fails cleanly
      }
      return {
        exists: true,
        recoveredFromBackup: true,
        data: parsedBackup,
        dataPath: dataFilePath,
      };
    } catch {
      // backup unreadable too
    }
  }

  return { exists: false, recoveredFromBackup: false, data: null, dataPath: dataFilePath };
}

function startLocalServer(distDir, dataFilePath) {
  return new Promise((resolve, reject) => {
    const srv = http.createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
        const pathname = decodeURIComponent(reqUrl.pathname);

        if (pathname === '/api/folio-data') {
          if (req.method === 'GET') {
            const loaded = readJsonWithBackupRecovery(dataFilePath);
            sendJson(res, 200, loaded);
            return;
          }

          if (req.method === 'POST') {
            const rawBody = await readBody(req);
            const parsed = JSON.parse(rawBody);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
              sendJson(res, 400, { error: 'Invalid Folio JSON payload' });
              return;
            }
            writeJsonAtomicallyWithBackup(dataFilePath, parsed);
            sendJson(res, 200, { ok: true });
            return;
          }

          res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Method Not Allowed');
          return;
        }

        const safeRel = path.normalize(pathname).replace(/^([/\\])+/, '');
        let targetPath = path.join(distDir, safeRel === '' ? 'index.html' : safeRel);

        const resolvedDist = path.resolve(distDir);
        const resolvedTarget = path.resolve(targetPath);

        if (
          resolvedTarget !== resolvedDist &&
          !resolvedTarget.startsWith(resolvedDist + path.sep)
        ) {
          res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Forbidden');
          return;
        }

        if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
          targetPath = path.join(distDir, 'index.html');
        }

        const ext = path.extname(targetPath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        const data = fs.readFileSync(targetPath);
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      } catch (err) {
        sendJson(res, 500, { error: err instanceof Error ? err.message : 'Server error' });
      }
    });

    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      resolve({ srv, port: typeof addr === 'object' && addr ? addr.port : 0 });
    });
  });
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
  ipcMain.on('desktop:set-titlebar-surface', (_event, mode) => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    try {
      if (process.platform !== 'linux' && typeof mainWindow.setTitleBarOverlay === 'function') {
        mainWindow.setTitleBarOverlay(getTitleBarOverlayOptions(mode));
      }
    } catch {
      // ignore unsupported platform
    }
  });

  ipcMain.handle('desktop:set-mini-mode', (_event, enabled) => {
    if (!mainWindow || mainWindow.isDestroyed()) return false;
    const wantMini = Boolean(enabled);
    if (wantMini === isMiniMode) return isMiniMode;

    if (wantMini) {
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
    }
    return isMiniMode;
  });

  ipcMain.handle('desktop:set-global-hotkeys', (_event, enabled) => {
    return applyGlobalHotkeys(Boolean(enabled));
  });

  ipcMain.handle('desktop:write-clipboard', (_event, text) => {
    try {
      clipboard.writeText(String(text ?? ''));
      return true;
    } catch {
      return false;
    }
  });

  ipcMain.handle('desktop:get-data-path', () => {
    return resolvedDataFilePath || '';
  });

  ipcMain.handle('desktop:open-data-folder', async () => {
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
  const iconPath = path.join(__dirname, '..', 'build', 'icon.png');
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: '#11100e',
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? {} : {
      titleBarStyle: 'hidden',
      titleBarOverlay: getTitleBarOverlayOptions('dark'),
    }),
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    title: "Hogwarts Professor's Folio — 1890 Faculty Companion",
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  if (process.platform === 'linux' && process.argv.includes('--folio-report-renderer')) {
    win.webContents.once('did-finish-load', () => {
      console.log('Folio renderer PID ' + win.webContents.getOSProcessId());
    });
  }

  win.setMenuBarVisibility(false);

  const openExternalSafe = (rawUrl) => {
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        shell.openExternal(parsed.toString());
      }
    } catch {
      // Ignore malformed or disallowed protocol URLs
    }
  };

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://127.0.0.1:') || url.startsWith('http://localhost:')) {
      return { action: 'allow' };
    }
    openExternalSafe(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(`http://127.0.0.1:${port}`)) {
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
