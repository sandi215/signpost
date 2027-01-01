// SignPost local proxy — keeps the Sign-Speak API key server-side.
// Env: SIGNSPEAK_API_KEY (required for live mode), PORT (default 8787).
//   GET  /recognize   -> { mode: "live" | "mock" }
//   POST /recognize   { payload: base64Video, model?, hint? }
//   GET  /            -> serves ../public/index.html (whole demo, one command)
// Without a key it returns a labelled mock prediction (sample mode).
// Run:  node server/proxy.mjs          (mock/sample mode)
//       SIGNSPEAK_API_KEY=... node server/proxy.mjs   (live IRIS 5)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PORT = process.env.PORT || 8787;
const KEY = process.env.SIGNSPEAK_API_KEY || '';
const INDEX = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'index.html');

const MOCK = {
  mock: true,
  prediction: [{
    timestamp_start_sec: 0, timestamp_end_sec: 2.4,
    text: 'Hello, I need help with this delivery.', confidence: Math.log(0.87),
  }],
};

const json = (res, status, obj) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
};

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.writeHead(204).end();

  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    try {
      const html = await readFile(INDEX);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(html);
    } catch { return json(res, 500, { error: 'index.html not found' }); }
  }

  if (req.url === '/recognize' && req.method === 'GET') {
    return json(res, 200, { mode: KEY ? 'live' : 'mock', model: 'iris.5.glance' });
  }
  if (req.method !== 'POST' || req.url !== '/recognize') return json(res, 404, { error: 'not found' });

  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 12_000_000) return json(res, 413, { error: 'clip too large, keep it under ~8 MB' });
  }
  let input;
  try { input = JSON.parse(body); } catch { return json(res, 400, { error: 'bad json' }); }
  if (!input.payload) return json(res, 400, { error: 'payload required' });

  if (!KEY) return json(res, 200, MOCK);

  try {
    const upstream = await fetch('https://api.sign-speak.com/recognize-sign', {
      method: 'POST',
      headers: { 'X-api-key': KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        payload: input.payload,
        request_class: 'BLOCKING',
        single_recognition_mode: true,
        model: input.model || 'iris.5.glance',
        ...(input.hint ? { hint: input.hint } : {}),
      }),
    });
    const text = await upstream.text();
    res.writeHead(upstream.status, { 'Content-Type': 'application/json' });
    return res.end(text);
  } catch (err) {
    return json(res, 502, { error: 'recognition upstream unreachable', detail: String(err && err.message || err) });
  }
});

server.listen(PORT, () =>
  console.log(`SignPost on http://localhost:${PORT} (${KEY ? 'live IRIS 5' : 'mock/sample'} mode)`));
