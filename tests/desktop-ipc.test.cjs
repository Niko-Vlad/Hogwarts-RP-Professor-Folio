const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');
const { EventEmitter } = require('node:events');

async function desktop(t) {
  const cache = path.resolve('.build-cache/tests');
  fs.mkdirSync(cache, { recursive: true });
  const dir = fs.mkdtempSync(path.join(cache, 'desktop-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const ipc = new EventEmitter();
  ipc.handle = () => {};
  const app = new EventEmitter();
  Object.assign(app, {
    requestSingleInstanceLock: () => true, whenReady: () => Promise.resolve(),
    getPath: () => dir, quit: () => {},
  });
  let win;
  class BrowserWindow extends EventEmitter {
    constructor() {
      super();
      win = this;
      this.webContents = new EventEmitter();
      this.webContents.mainFrame = { url: '' };
      this.webContents.setWindowOpenHandler = (handler) => { this.popup = handler; };
    }
    isDestroyed() { return false; }
    setMenuBarVisibility() {}
    loadURL(url) { this.webContents.mainFrame.url = url; }
  }
  let choice = 0;
  const electron = {
    app, ipcMain: ipc, BrowserWindow, dialog: { showMessageBoxSync: () => choice },
    clipboard: {}, screen: {}, globalShortcut: {}, shell: {},
  };
  const mainPath = path.resolve('electron/main.cjs');
  const realRequire = createRequire(mainPath);
  const fakeServer = { address: () => ({ port: 3456 }) };
  vm.runInNewContext(fs.readFileSync(mainPath, 'utf8'), {
    require: (name) => name === 'electron' ? electron : name === './local-server.cjs'
      ? { startLocalServer: async () => ({ srv: fakeServer, port: 3456 }) } : realRequire(name),
    __dirname: path.dirname(mainPath), Buffer,
    process: { cwd: () => dir, env: {}, pid: process.pid, platform: process.platform },
    URL,
  }, { filename: mainPath });
  await new Promise((resolve) => setImmediate(resolve));
  const event = () => ({ sender: win.webContents, senderFrame: win.webContents.mainFrame });
  return { dir, ipc, event, win, choose: (value) => { choice = value; } };
}

test('desktop close flush finishes writing before returning to the renderer', async (t) => {
  const { dir, ipc, event } = await desktop(t);
  const request = event();
  const replies = [];
  Object.defineProperty(request, 'returnValue', {
    set(value) { replies.push(value); },
    get() { return replies[0]; },
  });
  ipc.emit('desktop:flush-before-close', request, { version: 1, professorName: 'Last edit', updatedAt: 1 });
  assert.deepEqual(replies, [true]);
  assert.equal(request.returnValue, true);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'folio-data.json'), 'utf8')).professorName, 'Last edit');
});

test('untrusted windows cannot use the close flush to write files', async (t) => {
  const { dir, ipc, event } = await desktop(t);
  const request = { ...event(), senderFrame: { url: 'https://example.com' } };
  ipc.emit('desktop:flush-before-close', request, { version: 1 });
  assert.equal(request.returnValue, false);
  assert.equal(fs.existsSync(path.join(dir, 'folio-data.json')), false);
});

test('failed close save asks whether to keep the app open or discard unsaved edits', async (t) => {
  const { dir, ipc, event, choose } = await desktop(t);
  fs.writeFileSync(path.join(dir, 'folio-data.json'), 'damaged');
  const request = event();
  ipc.emit('desktop:flush-before-close', request, { version: 1 });
  assert.equal(request.returnValue, false);
  choose(1);
  ipc.emit('desktop:flush-before-close', request, { version: 1 });
  assert.equal(request.returnValue, true);
  assert.equal(fs.readFileSync(path.join(dir, 'folio-data.json'), 'utf8'), 'damaged');
});

test('desktop denies child windows even for loopback URLs', async (t) => {
  const { win } = await desktop(t);
  assert.equal(win.popup({ url: 'http://127.0.0.1:3456/' }).action, 'deny');
});
