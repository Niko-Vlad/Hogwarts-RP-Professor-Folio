const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadFolioDataFromDisk, saveFolioDataToDisk } = require('../src/utils/diskSync.ts');

test('validate disk lessons before hydration and stop saves on invalid data', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ exists: true, data: {
    version: 1, customLessons: [{ id: 'broken', title: 'Broken', opening: null }],
  } }));
  const result = await loadFolioDataFromDisk();
  assert.equal(result.available, false);
  assert.equal(result.exists, true);
  assert.equal(result.data, null);
  assert.match(result.error, /invalid custom lesson/);
});

test('a server read failure is surfaced instead of reporting an empty profile', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 500 }));
  const result = await loadFolioDataFromDisk();
  assert.equal(result.available, false);
  assert.match(result.error, /paused/);
});

test('fresh disk profiles and browser-only hosting remain supported', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () => Response.json({ exists: false, data: null }));
  assert.equal((await loadFolioDataFromDisk()).available, true);
  mock.mock.mockImplementation(async () => new Response('<html></html>'));
  const result = await loadFolioDataFromDisk();
  assert.equal(result.available, false);
  assert.equal(result.error, undefined);
});

test('disk save reports unsuccessful HTTP responses and network errors', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 409 }));
  assert.equal(await saveFolioDataToDisk({ version: 1 }), false);
  mock.mock.mockImplementation(async () => { throw new Error('offline'); });
  assert.equal(await saveFolioDataToDisk({ version: 1 }), false);
});
