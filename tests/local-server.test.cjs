const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { startLocalServer } = require('../electron/local-server.cjs');

async function fixture(t) {
  const cache = path.resolve('.build-cache/tests');
  fs.mkdirSync(cache, { recursive: true });
  const dir = fs.mkdtempSync(path.join(cache, 'server-'));
  fs.writeFileSync(path.join(dir, 'index.html'), '<h1>Folio test</h1>');
  const data = path.join(dir, 'folio-data.json');
  const { srv, port } = await startLocalServer(dir, data);
  t.after(async () => {
    await new Promise((resolve) => { srv.close(resolve); srv.closeAllConnections(); });
    fs.rmSync(dir, { recursive: true, force: true });
  });
  return { url: `http://127.0.0.1:${port}`, data };
}

test('desktop HTTP persistence loads, saves and rejects delayed edits', async (t) => {
  const { url } = await fixture(t);
  assert.equal((await (await fetch(url + '/api/folio-data')).json()).exists, false);
  const post = (payload) => fetch(url + '/api/folio-data', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: url }, body: JSON.stringify(payload),
  });
  assert.equal((await post({ version: 1, updatedAt: 2, professorName: 'Latest' })).status, 200);
  assert.equal((await post({ version: 1, updatedAt: 1, professorName: 'Older' })).status, 409);
  assert.equal((await (await fetch(url + '/api/folio-data')).json()).data.professorName, 'Latest');
});

test('foreign origins and mismatched hosts cannot access or change local data', async (t) => {
  const { url, data } = await fixture(t);
  for (const headers of [{ Origin: 'https://example.com' }, { Host: 'example.com' }]) {
    const status = await new Promise((resolve, reject) => {
      const req = http.request(url + '/api/folio-data', { method: 'POST', headers }, (res) => {
        res.resume();
        res.on('end', () => resolve(res.statusCode));
      });
      req.on('error', reject);
      req.end('{"version":1}');
    });
    assert.equal(status, 403);
  }
  assert.equal(fs.existsSync(data), false);
});

test('malformed requests and unrecoverable data produce errors without replacing data', async (t) => {
  const { url, data } = await fixture(t);
  assert.equal((await fetch(url + '/api/folio-data', { method: 'POST', body: '{' })).status, 400);
  assert.equal((await fetch(url + '/api/folio-data', { method: 'DELETE' })).status, 405);
  fs.writeFileSync(data, 'broken');
  assert.equal((await fetch(url + '/api/folio-data')).status, 500);
  assert.equal((await fetch(url + '/api/folio-data', { method: 'POST', body: '{"version":1}' })).status, 500);
  assert.equal(fs.readFileSync(data, 'utf8'), 'broken');
});
