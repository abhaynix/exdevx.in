import http, { type IncomingMessage, type ServerResponse } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chatHandler from './api/chat.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const serverDir = path.resolve(distDir, 'server');

const MIME_TYPES: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

function sendFile(req: IncomingMessage, res: ServerResponse, filePath: string, statusCode = 200): void {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
  const isImmutableAsset = filePath.startsWith(path.join(distDir, 'assets') + path.sep);

  res.statusCode = statusCode;
  res.setHeader('Content-Type', contentType);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (isImmutableAsset) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (ext === '.html') {
    res.setHeader('Cache-Control', 'no-cache');
  }

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    }
    res.end('Internal server error');
  });
  stream.pipe(res);
}

function isSafeClientPath(target: string): boolean {
  const withinDist = target === distDir || target.startsWith(distDir + path.sep);
  const withinServerBundle = target === serverDir || target.startsWith(serverDir + path.sep);
  return withinDist && !withinServerBundle;
}

const server = http.createServer(async (req, res) => {
  const rawUrl = req.url ?? '/';
  const rawPathname = rawUrl.split('?')[0] ?? '/';

  if (rawPathname === '/api/chat' || rawPathname === '/api/chat/') {
    try {
      await chatHandler(req, res);
    } catch (err) {
      console.error('[server] /api/chat unhandled error:', err instanceof Error ? err.message : err);
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
      }
      res.end(JSON.stringify({ error: 'Internal server error' }));
    }
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Method not allowed');
    return;
  }

  let pathname: string;
  try {
    pathname = decodeURIComponent(rawPathname);
  } catch {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Bad request');
    return;
  }

  const relativePath = pathname.replace(/^\/+/, '');
  const candidate = path.resolve(distDir, relativePath);

  if (isSafeClientPath(candidate) && existsSync(candidate)) {
    const stats = statSync(candidate);
    if (stats.isFile()) {
      sendFile(req, res, candidate, 200);
      return;
    }
    if (stats.isDirectory()) {
      const indexFile = path.join(candidate, 'index.html');
      if (isSafeClientPath(indexFile) && existsSync(indexFile)) {
        sendFile(req, res, indexFile, 200);
        return;
      }
    }
  }

  const notFoundFile = path.join(distDir, '404.html');
  if (existsSync(notFoundFile)) {
    sendFile(req, res, notFoundFile, 404);
    return;
  }

  const fallbackIndex = path.join(distDir, 'index.html');
  if (existsSync(fallbackIndex)) {
    sendFile(req, res, fallbackIndex, 200);
    return;
  }

  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Not found');
});

const port = Number.parseInt(process.env.PORT ?? '3000', 10) || 3000;
server.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});
