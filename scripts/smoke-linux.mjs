import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, isAbsolute } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';

const config = process.env.XDG_CONFIG_HOME;
assert(process.platform === 'linux' && config && isAbsolute(config));
assert.equal((await readdir(config)).length, 0, 'Use a fresh XDG_CONFIG_HOME');
const executable = process.argv[2] ?? resolve('squashfs-root/hogwarts-folio');
assert(isAbsolute(executable));
assert.notEqual(process.getuid(), 0, 'Launch Folio as a desktop user');
let profile;

// Chromium can spawn its children from worker threads. Walk PPid links
// instead of relying on the children of the main thread alone.
async function findRenderer(parent) {
  const parents = new Map();
  const renderers = [];
  for (const pid of await readdir('/proc')) {
    if (!/^\d+$/.test(pid)) continue;
    try {
      const status = await readFile('/proc/' + pid + '/status', 'utf8');
      parents.set(Number(pid), Number(status.match(/^PPid:\s+(\d+)/m)?.[1]));
      if (!status.includes('Uid:\t' + process.getuid() + '\t')) continue;
      const args = (await readFile('/proc/' + pid + '/cmdline', 'utf8')).split('\0');
      if (args.includes('--type=renderer')) renderers.push({ pid: Number(pid), status });
    } catch (error) {
      if (!['ENOENT', 'ESRCH', 'EACCES'].includes(error.code)) throw error;
    }
  }

  for (const renderer of renderers) {
    let pid = renderer.pid;
    while (pid && pid !== parent) pid = parents.get(pid);
    if (pid !== parent) continue;
    assert.match(renderer.status, /^Seccomp:\s+2$/m);
    assert.match(renderer.status, /^NoNewPrivs:\s+1$/m);
    return true;
  }
  return false;
}

async function launch(previousRevision) {
  const child = spawn(executable, [], { stdio: 'inherit' });
  const done = once(child, 'exit');
  try {
    for (let attempt = 0; attempt < 80; attempt++) {
      await delay(250);
      assert.equal(child.exitCode, null, 'Folio closed during startup');
      assert.equal(child.signalCode, null, 'Folio received a signal during startup');
      if (!profile) {
        const files = await readdir(config, { recursive: true });
        const found = files.find((file) => file.endsWith('/folio-data.json'));
        if (!found) continue;
        profile = resolve(config, found);
      }
      const raw = await readFile(profile, 'utf8').catch((error) => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (!raw) continue;
      const data = JSON.parse(raw);
      if (!(data.updatedAt > previousRevision)) continue;
      assert.equal(data.version, 1);
      assert(Array.isArray(data.classRoster));
      assert(Array.isArray(data.customLessons));
      const renderer = await findRenderer(child.pid);
      assert(renderer, 'No sandboxed Chromium renderer found');
      console.log('Renderer has seccomp filtering and NoNewPrivs');
      return data.updatedAt;
    }
    throw new Error('Timed out waiting for an autosave under XDG_CONFIG_HOME');
  } finally {
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM');
    await done;
  }
}

const first = await launch(0);
await launch(first);
console.log('Linux startup and profile writes passed on two launches.');
