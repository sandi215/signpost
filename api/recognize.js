// SignPost serverless proxy (Vercel-style). Keeps the Sign-Speak API key
// server-side: set SIGNSPEAK_API_KEY in the host's environment variables.
// Without a key it returns a clearly-labelled mock prediction (sample mode),
// so the full UI flow can be tried by anyone, free, with no key in the browser.
//
// GET  /api/recognize            -> { mode: "live" | "mock" }
// POST /api/recognize { payload: base64Video, model?, hint? }
//   live: forwards to https://api.sign-speak.com/recognize-sign (IRIS 5)
//   mock: returns { mock: true, prediction: [...] }

const MOCK = {
  mock: true,
  prediction: [{
    timestamp_start_sec: 0,
    timestamp_end_sec: 2.4,
    text: 'Hello, I need help with this delivery.',
    confidence: Math.log(0.87),
  }],
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  const key = process.env.SIGNSPEAK_API_KEY || '';

  if (req.method === 'GET') {
    return res.status(200).json({ mode: key ? 'live' : 'mock', model: 'iris.5.glance' });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method not allowed' });

  let input = req.body;
  if (typeof input === 'string') {
    try { input = JSON.parse(input); } catch { return res.status(400).json({ error: 'bad json' }); }
  }
  if (!input || !input.payload) return res.status(400).json({ error: 'payload required' });
  if (input.payload.length > 12_000_000) return res.status(413).json({ error: 'clip too large, keep it under ~8 MB' });

  if (!key) return res.status(200).json(MOCK);

  try {
    const upstream = await fetch('https://api.sign-speak.com/recognize-sign', {
      method: 'POST',
      headers: { 'X-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        payload: input.payload,
        request_class: 'BLOCKING',
        single_recognition_mode: true,
        model: input.model || 'iris.5.glance',
        ...(input.hint ? { hint: input.hint } : {}),
      }),
    });
    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader('Content-Type', 'application/json');
    return res.send(text);
  } catch (err) {
    return res.status(502).json({ error: 'recognition upstream unreachable', detail: String(err && err.message || err) });
  }
}
