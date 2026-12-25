const fs = require('node:fs');
const path = require('node:path');

let sequence = 0;

function parseStoredData(raw) {
  const data = JSON.parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data) || data.version !== 1) {
    throw new Error('Unsupported or invalid Folio data. Restore a valid version 1 backup.');
  }
  return data;
}

function atomicWriteJson(targetPath, jsonText) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const tmpPath = `${targetPath}.${process.pid}.${sequence++}.tmp`;
  try {
    const fd = fs.openSync(tmpPath, 'wx');
    try {
      fs.writeFileSync(fd, jsonText, 'utf8');
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
    fs.renameSync(tmpPath, targetPath);
  } finally {
    // Failed writes must not leave temporary copies of personal data behind.
    if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
  }
}

const getBackupFilePath = (dataFilePath) =>
  path.join(path.dirname(dataFilePath), 'folio-data.backup.json');

function readJsonWithBackupRecovery(dataFilePath) {
  const backupPath = getBackupFilePath(dataFilePath);
  let damaged = false;
  if (fs.existsSync(dataFilePath)) {
    const raw = fs.readFileSync(dataFilePath, 'utf8');
    try {
      const data = parseStoredData(raw);
      return { exists: true, recoveredFromBackup: false, data, dataPath: dataFilePath };
    } catch {
      damaged = true;
      // Preserve the exact original before any attempted recovery.
      const corruptPath = path.join(path.dirname(dataFilePath), `folio-data.corrupt-${Date.now()}-${sequence++}.json`);
      fs.copyFileSync(dataFilePath, corruptPath, fs.constants.COPYFILE_EXCL);
    }
  }
  if (fs.existsSync(backupPath)) {
    const raw = fs.readFileSync(backupPath, 'utf8');
    let data;
    try {
      data = parseStoredData(raw);
    } catch {
      throw new Error('Folio data could not be recovered. Existing files were preserved; restore a valid backup.');
    }
    // Do not report recovery as successful if restoring the primary file failed.
    atomicWriteJson(dataFilePath, raw);
    return { exists: true, recoveredFromBackup: true, data, dataPath: dataFilePath };
  }
  if (damaged) {
    throw new Error('Folio data is damaged and no backup is available. Existing files were preserved.');
  }
  return { exists: false, recoveredFromBackup: false, data: null, dataPath: dataFilePath };
}

function writeJsonAtomicallyWithBackup(dataFilePath, payload) {
  const jsonText = JSON.stringify(payload, null, 2);
  parseStoredData(jsonText);
  // Refuse to overwrite unrecoverable data, including when POST arrives before GET.
  const current = readJsonWithBackupRecovery(dataFilePath);
  if (current.exists) {
    const existingRaw = fs.readFileSync(dataFilePath, 'utf8');
    if (JSON.stringify(current.data) === JSON.stringify(payload)) return;
    // A delayed request must not replace a newer edit already saved to disk.
    if (Number.isFinite(current.data.updatedAt) && Number.isFinite(payload.updatedAt) &&
        current.data.updatedAt > payload.updatedAt) {
      const error = new Error('A newer Folio edit is already saved. Reload before saving again.');
      error.statusCode = 409;
      throw error;
    }
    // If protecting the previous revision fails, leave the primary untouched.
    atomicWriteJson(getBackupFilePath(dataFilePath), existingRaw);
  }
  atomicWriteJson(dataFilePath, jsonText);
}

module.exports = { atomicWriteJson, readJsonWithBackupRecovery, writeJsonAtomicallyWithBackup };
