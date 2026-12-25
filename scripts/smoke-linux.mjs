import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, isAbsolute } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';

const config = process.env.XDG_CONFIG_HOME;
assert(process.platform === 'linux' && config && isAbsolute(config));
assert.equal((await readdir(config)).length, 0, 'Use a fresh XDG_CONFIG_HOME');
const executable = resolve('squashfs-root/hogwarts-folio');
let profile;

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
