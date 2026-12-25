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

async function findRenderer(parent) {
  const children = await readFile('/proc/' + parent + '/task/' + parent + '/children', 'utf8');
  for (const pid of children.trim().split(/\s+/).filter(Boolean)) {
    const dir = '/proc/' + pid;
    try {
      const args = (await readFile(dir + '/cmdline', 'utf8')).split('\0');
      if (args.includes('--type=renderer')) {
        const status = await readFile(dir + '/status', 'utf8');
        assert.match(status, /^Seccomp:\s+2$/m);
        assert.match(status, /^NoNewPrivs:\s+1$/m);
        return true;
      }
      if (args.includes('--type=zygote') && await findRenderer(pid)) return true;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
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
