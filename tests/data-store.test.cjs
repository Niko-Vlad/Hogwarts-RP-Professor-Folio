const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { atomicWriteJson, readJsonWithBackupRecovery: read, writeJsonAtomicallyWithBackup: write } = require('../electron/data-store.cjs');

const cache = path.resolve('.build-cache/tests');
fs.mkdirSync(cache, { recursive: true });
function fixture(t) {
  const dir = fs.mkdtempSync(path.join(cache, 'store-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return { dir, data: path.join(dir, 'folio-data.json'), backup: path.join(dir, 'folio-data.backup.json') };
}
const payload = (name, updatedAt = 1) => ({ version: 1, professorName: name, updatedAt });

test('fresh profile saves, rotates a backup, and loads the newest revision', (t) => {
  const { data, backup } = fixture(t);
  assert.equal(read(data).exists, false);
  write(data, payload('First'));
  write(data, payload('Second', 2));
  assert.deepEqual(read(data).data, payload('Second', 2));
  assert.deepEqual(JSON.parse(fs.readFileSync(backup, 'utf8')), payload('First'));
});

test('repeated flushes preserve the previous distinct revision', (t) => {
  const { data, backup } = fixture(t);
  write(data, payload('First'));
  write(data, payload('Second', 2));
  write(data, payload('Second', 2));
  assert.deepEqual(JSON.parse(fs.readFileSync(backup, 'utf8')), payload('First'));
});

test('out-of-order saves cannot overwrite newer changes or rotate their backup', (t) => {
  const { data, backup } = fixture(t);
  write(data, payload('First'));
  write(data, payload('Newest', 3));
  assert.throws(() => write(data, payload('Delayed', 2)), { statusCode: 409 });
  assert.equal(read(data).data.professorName, 'Newest');
  assert.equal(JSON.parse(fs.readFileSync(backup, 'utf8')).professorName, 'First');
});

test('corrupt primary is preserved and restored from a valid backup', (t) => {
  const { dir, data, backup } = fixture(t);
  fs.writeFileSync(data, '{broken');
  fs.writeFileSync(backup, JSON.stringify(payload('Recovered')));
  const result = read(data);
  assert.equal(result.recoveredFromBackup, true);
  assert.equal(result.data.professorName, 'Recovered');
  assert.equal(JSON.parse(fs.readFileSync(data, 'utf8')).professorName, 'Recovered');
  const quarantined = fs.readdirSync(dir).filter((name) => name.includes('.corrupt-'));
  assert.equal(quarantined.length, 1);
  assert.equal(fs.readFileSync(path.join(dir, quarantined[0]), 'utf8'), '{broken');
});

for (const broken of ['{broken', 'null', '[]', '{"version":2}', '{}']) {
  test(`unrecoverable data (${broken}) blocks reads and writes without overwriting files`, (t) => {
    const { data, backup } = fixture(t);
    fs.writeFileSync(data, broken);
    fs.writeFileSync(backup, 'broken backup');
    assert.throws(() => read(data));
    assert.throws(() => write(data, payload('Replacement')));
    assert.equal(fs.readFileSync(data, 'utf8'), broken);
    assert.equal(fs.readFileSync(backup, 'utf8'), 'broken backup');
  });
}

test('corrupt primary with no backup is never treated as a fresh profile', (t) => {
  const { data } = fixture(t);
  fs.writeFileSync(data, 'broken');
  assert.throws(() => read(data));
  assert.throws(() => write(data, payload('Replacement')));
  assert.equal(fs.readFileSync(data, 'utf8'), 'broken');
});

test('backup protection failure leaves primary intact and cleans temporary files', (t) => {
  const { dir, data, backup } = fixture(t);
  write(data, payload('Original'));
  fs.mkdirSync(backup);
  assert.throws(() => write(data, payload('Replacement', 2)));
  assert.equal(read(data).data.professorName, 'Original');
  assert.equal(fs.readdirSync(dir).some((name) => name.endsWith('.tmp')), false);
});

test('failed atomic rename leaves original target and no temporary files', (t) => {
  const { dir } = fixture(t);
  const target = path.join(dir, 'directory');
  fs.mkdirSync(target);
  assert.throws(() => atomicWriteJson(target, '{}'));
  assert.equal(fs.statSync(target).isDirectory(), true);
  assert.equal(fs.readdirSync(dir).some((name) => name.endsWith('.tmp')), false);
});
