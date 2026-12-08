import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function atomicWriteJson(targetPath: string, jsonText: string) {
  const tmpPath = `${targetPath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, jsonText, 'utf8');
  fs.renameSync(tmpPath, targetPath);
}

function folioDiskPersistencePlugin(): Plugin {
  const dataPath = path.resolve(process.cwd(), 'folio-data.json');
  const backupPath = path.resolve(process.cwd(), 'folio-data.backup.json');

  return {
    name: 'folio-disk-persistence',
    configureServer(server) {
      server.middlewares.use('/api/folio-data', (req, res, next) => {
        if (req.method === 'GET') {
          try {
            if (fs.existsSync(dataPath)) {
              try {
                const raw = fs.readFileSync(dataPath, 'utf8');
                const parsed = JSON.parse(raw);
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    exists: true,
                    recoveredFromBackup: false,
                    dataPath,
                    data: parsed,
                  })
                );
                return;
              } catch {
                try {
                  const corruptPath = path.resolve(
                    process.cwd(),
                    `folio-data.corrupt-${Date.now()}.json`
                  );
                  fs.copyFileSync(dataPath, corruptPath);
                } catch {
                  // ignore quarantine error
                }
              }
            }

            if (fs.existsSync(backupPath)) {
              try {
                const backupRaw = fs.readFileSync(backupPath, 'utf8');
                const parsedBackup = JSON.parse(backupRaw);
                try {
                  atomicWriteJson(dataPath, backupRaw);
                } catch {
                  // ignore restore write failure
                }
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    exists: true,
                    recoveredFromBackup: true,
                    dataPath,
                    data: parsedBackup,
                  })
                );
                return;
              } catch {
                // unreadable backup
              }
            }

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                exists: false,
                recoveredFromBackup: false,
                dataPath,
                data: null,
              })
            );
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                error: err instanceof Error ? err.message : 'Failed to read folio-data.json',
              })
            );
          }
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
            if (body.length > 10 * 1024 * 1024) {
              res.statusCode = 413;
              res.end(JSON.stringify({ error: 'Payload too large' }));
              req.destroy();
            }
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body);
              if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
                return;
              }
              if (fs.existsSync(dataPath)) {
                try {
                  const prevRaw = fs.readFileSync(dataPath, 'utf8');
                  JSON.parse(prevRaw);
                  atomicWriteJson(backupPath, prevRaw);
                } catch {
                  // ignore unreadable previous file
                }
              }
              atomicWriteJson(dataPath, JSON.stringify(parsed, null, 2));
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true }));
            } catch (err) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  error: err instanceof Error ? err.message : 'Invalid JSON',
                })
              );
            }
          });
          return;
        }

        next();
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
      ],
    },
  },
});
