const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { readJsonWithBackupRecovery, writeJsonAtomicallyWithBackup } = require('./data-store.cjs');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    const maxBytes = 10 * 1024 * 1024;
    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function startLocalServer(distDir, dataFilePath) {
  return new Promise((resolve, reject) => {
    const srv = http.createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
        const pathname = decodeURIComponent(reqUrl.pathname);

        if (pathname === '/api/folio-data') {
          const expectedHost = '127.0.0.1:' + srv.address().port;
          if (req.headers.host !== expectedHost ||
              (req.headers.origin && req.headers.origin !== 'http://' + expectedHost)) {
            sendJson(res, 403, { error: 'Folio data is only accessible from this application.' });
            return;
          }
          if (req.method === 'GET') {
            const loaded = readJsonWithBackupRecovery(dataFilePath);
            sendJson(res, 200, loaded);
            return;
          }

          if (req.method === 'POST') {
            const rawBody = await readBody(req);
            const parsed = JSON.parse(rawBody);
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
              sendJson(res, 400, { error: 'Invalid Folio JSON payload' });
              return;
            }
            writeJsonAtomicallyWithBackup(dataFilePath, parsed);
            sendJson(res, 200, { ok: true });
            return;
          }

          res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Method Not Allowed');
          return;
        }

        const safeRel = path.normalize(pathname).replace(/^([/\\])+/, '');
        let targetPath = path.join(distDir, safeRel === '' ? 'index.html' : safeRel);

        const resolvedDist = path.resolve(distDir);
        const resolvedTarget = path.resolve(targetPath);

        if (
          resolvedTarget !== resolvedDist &&
          !resolvedTarget.startsWith(resolvedDist + path.sep)
        ) {
          res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Forbidden');
          return;
        }

        if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
          targetPath = path.join(distDir, 'index.html');
        }

        const ext = path.extname(targetPath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        const data = fs.readFileSync(targetPath);
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      } catch (err) {
        sendJson(res, err.statusCode || (err instanceof SyntaxError ? 400 : 500), { error: err instanceof Error ? err.message : 'Server error' });
      }
    });

    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      resolve({ srv, port: typeof addr === 'object' && addr ? addr.port : 0 });
    });
  });
}

module.exports = { startLocalServer };
