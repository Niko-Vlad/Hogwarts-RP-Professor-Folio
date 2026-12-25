const { test } = require('node:test');
const assert = require('node:assert/strict');
const { isSameOrigin, isTrustedDesktopEvent, getExternalWebUrl } = require('../electron/desktop-security.cjs');

const origin = 'http://127.0.0.1:3456';
test('app navigation compares parsed origins rather than URL prefixes', () => {
  assert.equal(isSameOrigin(origin + '/?lesson=test', origin), true);
  for (const url of [origin + '7/', origin + '@example.com/', 'http://localhost:3456/', 'file:///test', 'invalid']) {
    assert.equal(isSameOrigin(url, origin), false, url);
  }
});

test('desktop APIs accept only the app main frame from the app window', () => {
  const frame = { url: origin + '/' };
  const win = { isDestroyed: () => false, webContents: { mainFrame: frame } };
  const event = { sender: win.webContents, senderFrame: frame };
  assert.equal(isTrustedDesktopEvent(event, win, origin), true);
  assert.equal(isTrustedDesktopEvent({ ...event, sender: {} }, win, origin), false);
  assert.equal(isTrustedDesktopEvent({ ...event, senderFrame: { url: frame.url } }, win, origin), false);
  frame.url = 'https://example.com';
  assert.equal(isTrustedDesktopEvent(event, win, origin), false);
  assert.equal(isTrustedDesktopEvent(event, null, origin), false);
});

test('external links allow only web protocols', () => {
  assert.equal(getExternalWebUrl('https://github.com/Niko-Vlad/Hogwarts-RP-Professor-Folio'),
    'https://github.com/Niko-Vlad/Hogwarts-RP-Professor-Folio');
  for (const url of ['file:///C:/Windows/notepad.exe', 'javascript:alert(1)', 'ms-settings:privacy', 'invalid']) {
    assert.equal(getExternalWebUrl(url), null);
  }
});
