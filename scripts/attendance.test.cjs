const { test } = require('node:test');
const assert = require('node:assert/strict');
const { buildSync } = require('esbuild');
const source = buildSync({
  entryPoints: ['src/utils/backup.ts'], bundle: true, write: false, format: 'cjs',
  define: { 'import.meta.env.BASE_URL': "'/'" },
}).outputFiles[0].text;
const backup = { exports: {} };
new Function('module', source)(backup);
const restore = (data) => backup.exports.parseBackupJson(JSON.stringify({ version: 1, ...data }));
const student = { id: 'a', name: 'Ada', calledCount: 0 };
const entry = { id: 'session', lessonId: 'lesson', lessonTitle: 'Test', subjectId: 'charms',
  subjectName: 'Charms', yearLabel: 'Years 1–2', notes: '', taughtAt: '2026-12-01T12:00:00Z' };
const record = { studentId: 'a', name: 'Ada', status: 'present' };

test('legacy rosters and logs retain unmarked status', () => {
  const result = restore({ classRoster: [student], classLogbook: [entry] });
  assert.deepEqual(result.data.classRoster, [student]);
  assert.deepEqual(result.data.classLogbook, [entry]);
});

test('profiles and historical snapshots survive a backup round trip', () => {
  const profile = { ...student, house: 'ravenclaw', profileNotes: 'Øvelse', attendance: 'absent' };
  const log = { ...entry, attendance: [record] };
  const result = restore({ classRoster: [profile], classLogbook: [log] });
  assert.deepEqual(result.data.classRoster, [profile]);
  assert.deepEqual(result.data.classLogbook, [log]);
  assert.deepEqual(restore({ classRoster: [], classLogbook: [log] }).data.classLogbook, [log]);
});

test('reject ambiguous identities and invalid attendance or profiles', () => {
  for (const data of [
    { classRoster: [student, student] },
    { classRoster: [{ ...student, profileNotes: [] }] },
    { classRoster: [{ ...student, house: 'unknown' }] },
    { classLogbook: [{ ...entry, attendance: [record, record] }] },
    { classLogbook: [{ ...entry, attendance: [{ ...record, status: 'bad' }] }] },
  ]) assert.equal(restore(data).ok, false);
});
