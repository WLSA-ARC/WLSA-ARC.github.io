const DOCUMENT_ID = /^[a-z0-9][a-z0-9-]{0,127}$/;
const SECTION_ID = /^[\p{L}\p{N}_-]{0,512}$/u;
const REQUEST_ID = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const PAGE_SIZE = 40;
const MAX_BYTES = 20 * 1024;
const PUBLIC_COLUMNS = 'id, section, name, body, created_at, anchor';

function isTextAnchor(anchor) {
  return anchor && Number.isSafeInteger(anchor.start) && anchor.start >= 0 && anchor.start <= 10_000_000 &&
    typeof anchor.quote === 'string' && anchor.quote.length <= 1000 && Boolean(anchor.quote.trim()) &&
    [anchor.prefix, anchor.suffix].every(text => typeof text === 'string' && text.length <= 48);
}

function publicNote(row) {
  return {...row, anchor: row.anchor ? JSON.parse(row.anchor) : null};
}

function response(status, data, origin, headers = {}) {
  return Response.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Vary': 'Origin',
      ...(origin ? {'Access-Control-Allow-Origin': origin} : {}),
      ...headers,
    },
  });
}

async function readJson(request) {
  if (!request.body || Number(request.headers.get('Content-Length')) > MAX_BYTES) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', {fatal: true});
  let bytes = 0;
  let json = '';
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) return JSON.parse(json + decoder.decode());
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) {
        await reader.cancel();
        return null;
      }
      json += decoder.decode(value, {stream: true});
    }
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

async function visitorKey(request, env, window) {
  if (!env.RATE_SECRET) throw new Error('Missing rate limit secret');
  const address = request.headers.get('CF-Connecting-IP') || 'unknown';
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(env.RATE_SECRET),
    {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
  const hash = await crypto.subtle.sign('HMAC', key, encoder.encode(`${window}:${address}`));
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function listAnnotations(db, url, document, origin) {
  const beforeParam = url.searchParams.get('before');
  const before = beforeParam === null ? Number.MAX_SAFE_INTEGER : Number(beforeParam);
  if (!Number.isSafeInteger(before) || before < 1) return response(400, {error: 'Invalid cursor.'}, origin);
  const {results} = await db.prepare(`SELECT ${PUBLIC_COLUMNS} FROM annotations
      WHERE document = ? AND id < ? ORDER BY id DESC LIMIT ?`)
    .bind(document, before, PAGE_SIZE + 1).all();
  const annotations = results.slice(0, PAGE_SIZE);
  const next = results.length > PAGE_SIZE ? annotations.at(-1).id : null;
  return response(200, {annotations: annotations.map(publicNote), next}, origin);
}

async function publishAnnotation(request, env, document, origin) {
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
    return response(415, {error: 'Expected JSON.'}, origin);
  }
  const input = await readJson(request);
  const name = typeof input?.name === 'string' ? input.name.trim() : '';
  const body = typeof input?.body === 'string' ? input.body.trim() : '';
  const section = input?.section;
  const requestId = input?.requestId;
  const anchor = input?.anchor ?? null;
  if (name.length > 40 || /\p{Cc}/u.test(name) || !body || body.length > 1200 || body.includes('\0') ||
      typeof section !== 'string' || !SECTION_ID.test(section) ||
      typeof requestId !== 'string' || !REQUEST_ID.test(requestId) || (anchor !== null && !isTextAnchor(anchor))) {
    return response(400, {error: 'Check the annotation text, name, and section.'}, origin);
  }
  const storedAnchor = anchor === null ? null : JSON.stringify({start: anchor.start, quote: anchor.quote,
    prefix: anchor.prefix, suffix: anchor.suffix});

  const db = env.DB;
  const now = Date.now();
  const window = Math.floor(now / 600_000);
  const visitor = await visitorKey(request, env, window);
  const rate = await db.prepare(`INSERT INTO annotation_rate (visitor, window, count) VALUES (?, ?, 1)
      ON CONFLICT(visitor, window) DO UPDATE SET count = count + 1 WHERE count < 30 RETURNING count`)
    .bind(visitor, window).first();
  if (!rate) return response(429, {error: 'Too many posts. Try again in a few minutes.'}, origin);

  const catalog = await fetch(`${env.ARCHIVE_ORIGIN}/annotation-targets.json`, {cf: {cacheEverything: true, cacheTtl: 60}});
  if (!catalog.ok) return response(503, {error: 'Publishing is temporarily unavailable.'}, origin);
  const documents = await catalog.json();
  if (!Array.isArray(documents) || !documents.includes(document)) {
    return response(404, {error: 'This note is not available for annotations.'}, origin);
  }

  const [, write] = await db.batch([
    db.prepare('DELETE FROM annotation_rate WHERE window < ?').bind(window - 1),
    db.prepare(`INSERT INTO annotations (request_id, document, section, name, body, created_at, anchor)
      VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(request_id) DO NOTHING RETURNING ${PUBLIC_COLUMNS}`)
      .bind(requestId, document, section, name, body, now, storedAnchor),
  ]);
  if (write.results.length) return response(201, publicNote(write.results[0]), origin);
  const previous = await db.prepare(`SELECT ${PUBLIC_COLUMNS} FROM annotations
      WHERE request_id = ? AND document = ? AND section = ? AND name = ? AND body = ? AND anchor IS ?`)
    .bind(requestId, document, section, name, body, storedAnchor).first();
  return previous ? response(200, publicNote(previous), origin) : response(409, {error: 'Please submit this annotation again.'}, origin);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    if (origin && origin !== env.ARCHIVE_ORIGIN) return response(403, {error: 'Origin not allowed.'});
    const url = new URL(request.url);
    if (url.pathname !== '/annotations') return response(404, {error: 'Not found.'}, origin);
    if (request.method === 'OPTIONS') {
      return new Response(null, {status: 204, headers: {
        'Access-Control-Allow-Origin': env.ARCHIVE_ORIGIN,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '600',
        'Vary': 'Origin',
      }});
    }
    const document = url.searchParams.get('document');
    if (!document || !DOCUMENT_ID.test(document)) return response(400, {error: 'Invalid note.'}, origin);
    try {
      if (request.method === 'GET') return await listAnnotations(env.DB, url, document, origin);
      if (request.method !== 'POST') return response(405, {error: 'Method not allowed.'}, origin, {Allow: 'GET, POST, OPTIONS'});
      if (!origin) return response(403, {error: 'Publish from the archive reading page.'});
      return await publishAnnotation(request, env, document, origin);
    } catch (error) {
      console.error('Annotation request failed', error.message);
      return response(503, {error: 'Annotations are temporarily unavailable.'}, origin);
    }
  },
};
