import path from 'node:path';
import { createRequire } from 'node:module';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Use the desktop store in development too, so recovery behavior stays identical.
const require = createRequire(import.meta.url);
const { readJsonWithBackupRecovery, writeJsonAtomicallyWithBackup } = require('./electron/data-store.cjs');

function folioDiskPersistencePlugin(): Plugin {
  const dataPath = path.resolve(process.cwd(), 'folio-data.json');
  return {
    name: 'folio-disk-persistence',
    configureServer(server) {
      server.middlewares.use('/api/folio-data', (req, res) => {
        const reply = (status: number, payload: unknown) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(payload));
        };
        const origin = req.headers.origin;
        const host = req.headers.host;
        if (!host || (origin && origin !== `http://${host}` && origin !== `https://${host}`)) {
          reply(403, { error: 'Cross-origin Folio access is not allowed.' });
          return;
        }
        if (req.method === 'GET') {
          try {
            reply(200, readJsonWithBackupRecovery(dataPath));
          } catch (err) {
            reply(500, { error: err instanceof Error ? err.message : 'Could not read Folio data.' });
          }
          return;
        }
        if (req.method !== 'POST') {
          reply(405, { error: 'Method not allowed.' });
          return;
        }
        const chunks: Buffer[] = [];
        let bytes = 0;
        let oversized = false;
        req.on('data', (chunk: Buffer) => {
          if (oversized) return;
          bytes += chunk.length;
          if (bytes > 10 * 1024 * 1024) {
            oversized = true;
            chunks.length = 0;
            reply(413, { error: 'Payload too large.' });
            return;
          }
          chunks.push(chunk);
        });
        req.on('error', () => {
          if (!res.writableEnded) reply(400, { error: 'Incomplete request.' });
        });
        req.on('end', () => {
          if (oversized) return;
          try {
            const payload = JSON.parse(Buffer.concat(chunks).toString('utf8'));
            writeJsonAtomicallyWithBackup(dataPath, payload);
            reply(200, { ok: true });
          } catch (err) {
            const code = (err as { statusCode?: number }).statusCode;
            reply(code || (err instanceof SyntaxError ? 400 : 500), {
              error: err instanceof Error ? err.message : 'Could not save Folio data.',
            });
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), folioDiskPersistencePlugin()],
  server: {
    watch: {
      ignored: [
        '**/folio-data.json',
        '**/folio-data.*.tmp',
        '**/folio-data.backup.json',
        '**/folio-data.backup.json.*.tmp',
        '**/folio-data.corrupt-*.json',
        '**/.build-cache/**',
      ],
    },
  },
});
