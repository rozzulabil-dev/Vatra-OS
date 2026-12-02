import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.TSN_WEB_PORT) || 80;
const INQUIRY_LOG = process.env.TSN_INQUIRY_LOG || (process.platform === 'linux' ? '/var/log/tsn-inquiries.jsonl' : path.join(__dirname, 'inquiries.jsonl'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const ALLOWED_STATIC_EXTS = new Set(['.html', '.css', '.js', '.png', '.jpg', '.svg', '.ico']);

function setSecurityHeaders(res) {
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'self'"
  );
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  setSecurityHeaders(res);
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  if (req.method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'tsn-web', company: 'Vantara Infrastructure Technology', domain: 'techsolutionnusantara.my.id', version: '4.0.0' });
    return;
  }

  if (req.method === 'POST' && pathname === '/api/inquiry') {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size <= 32768) chunks.push(c);
    });
    req.on('end', () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        const entry = {
          ts: new Date().toISOString(),
          name: String(body.name || '').slice(0, 120),
          company: String(body.company || '').slice(0, 120),
          email: String(body.email || '').slice(0, 120),
          whatsapp: String(body.whatsapp || '').slice(0, 40),
          product: String(body.product || 'VatraOS / VatraCloud Inquiry').slice(0, 120),
          notes: String(body.notes || '').slice(0, 1000)
        };
        if (!entry.name || (!entry.email && !entry.whatsapp)) {
          sendJson(res, 400, { ok: false, error: 'Name and Email/WhatsApp are required.' });
          return;
        }
        try {
          fs.appendFileSync(INQUIRY_LOG, `${JSON.stringify(entry)}\n`, 'utf8');
        } catch {
          // ignore if log dir is read-only
        }
        sendJson(res, 200, { ok: true, message: 'Inquiry recorded. Tim Tech Solution Nusantara akan menghubungi Anda.' });
      } catch {
        sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  const relPath = pathname === '/' ? '/index.html' : pathname;
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(__dirname, safePath);
  const ext = path.extname(fullPath).toLowerCase();
  const baseName = path.basename(fullPath);

  if (
    !fullPath.startsWith(__dirname) ||
    baseName.startsWith('.') ||
    !ALLOWED_STATIC_EXTS.has(ext) ||
    !fs.existsSync(fullPath) ||
    fs.statSync(fullPath).isDirectory()
  ) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
    return;
  }

  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(fullPath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[tsn-web] listening on http://0.0.0.0:${PORT}`);
});
