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

async function launch(previousRevision) {
  const child = spawn(executable, ['--folio-report-renderer'], {
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  let output = '';
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => { output += chunk; });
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
      // Sandboxed Chromium workers may hide their command line from /proc.
      // Use the PID Electron reports for this specific window instead.
      const renderer = output.match(/^Folio renderer PID (\d+)$/m)?.[1];
      if (!renderer) continue;
      const status = await readFile('/proc/' + renderer + '/status', 'utf8');
      assert.match(status, /^Seccomp:\s+2$/m);
      assert.match(status, /^NoNewPrivs:\s+1$/m);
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
