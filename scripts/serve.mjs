#!/usr/bin/env node
// Local editing for a trusted deck. Only the named HTML can be written.
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync, realpathSync, renameSync, unlinkSync, statSync } from 'node:fs';
import { basename, dirname, extname, resolve, sep } from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const input = args.find(a => !a.startsWith('--'));
if (!input || !/\.html?$/i.test(input)) throw Error('Usage: node scripts/serve.mjs deck/index.html [--bundle]');
const file = realpathSync(input), root = dirname(file);
const prefix = '/' + randomUUID() + '/';
const path = prefix + encodeURIComponent(basename(file));
const bundle = args.includes('--bundle');
if (bundle && file.endsWith('.bundle.html')) throw Error('Use --bundle on the source deck only.');
const types = { '.css':'text/css', '.js':'text/javascript', '.mjs':'text/javascript', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.gif':'image/gif', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.woff':'font/woff', '.ttf':'font/ttf', '.mp4':'video/mp4', '.mp3':'audio/mpeg', '.webm':'video/webm', '.wav':'audio/wav' };
let origin, revision = randomUUID(), source = readFileSync(file, 'utf8'), building = false;
const server = createServer(async (req, res) => {
  const reply = (code, body = '', type = 'text/plain') => {
    res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "frame-ancestors 'self'" });
    res.end(body);
  };
  try {
    if ('http://' + req.headers.host !== origin) return reply(403);
    const url = new URL(req.url, origin);
    if (!url.pathname.startsWith(prefix)) return reply(404);
    if (url.pathname !== path) {
      if (req.method !== 'GET') return reply(405);
      const asset = realpathSync(resolve(root, decodeURIComponent(url.pathname.slice(prefix.length))));
      const type = types[extname(asset).toLowerCase()];
      if (!asset.startsWith(root + sep) || !type || !statSync(asset).isFile()) return reply(404);
      return reply(200, readFileSync(asset), type);
    }
    if (req.method === 'GET') {
      const current = readFileSync(file, 'utf8');
      if (current !== source) { source = current; revision = randomUUID(); }
      if (url.searchParams.has('source')) {
        if (req.headers['if-match'] !== revision) return reply(409);
        return reply(200, source, 'text/plain; charset=utf-8');
      }
      return reply(200, source.replace(/<head\b[^>]*>/i, tag => tag + '<meta name="deck-kit-local" data-path="' + encodeURIComponent(file) + '" content="' + revision + '">'), 'text/html; charset=utf-8');
    }
    if (req.method !== 'PUT' || req.headers.origin !== origin) return reply(403);
    if (building) return reply(423);
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      if ((size += chunk.length) > Math.max(64 * 1024 ** 2, Buffer.byteLength(source) * 2)) return reply(413);
      chunks.push(chunk);
    }
    if (req.headers['if-match'] !== revision || readFileSync(file, 'utf8') !== source) return reply(409);
    const next = Buffer.concat(chunks).toString('utf8');
    if (!next.trim()) return reply(400);
    const tmp = file + '.' + randomUUID();
    try {
      writeFileSync(tmp, next, { flag: 'wx', mode: statSync(file).mode });
      renameSync(tmp, file);
    } finally { try { unlinkSync(tmp); } catch {} }
    source = next;
    revision = randomUUID();
    const done = error => {
      building = false;
      if (error) console.error(error.message);
      reply(200, JSON.stringify({ revision, bundleFailed: !!error }));
    };
    if (!bundle) return done();
    building = true;
    execFile(process.execPath, [fileURLToPath(new URL('./bundle.mjs', import.meta.url)), file], done);
  } catch { reply(req.method === 'GET' ? 404 : 500); }
});
server.listen(0, '127.0.0.1', () => {
  origin = 'http://127.0.0.1:' + server.address().port;
  console.log(origin + path);
});
