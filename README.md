# SignPost — Sign to be understood, anywhere

**SignPost turns ASL signing into big, clear English text and voice** — for work,
the road, and everyday services, where there is no interpreter.

Built by **Sandi Supriatna** (Indonesia, independent developer) for the
**Sign-Speak IRIS 5 Hackathon**. Inspired by field work: deliveries, warehouses,
roadside stops and service counters are exactly the places where a Deaf signer
and a hearing stranger must understand each other in seconds, with no interpreter
and often no shared written language fluency.

## How it works

1. The signer taps **Sign now** and signs to the phone camera for 5 seconds
   (or uploads a signing clip).
2. The clip goes to a small server proxy, which calls the Sign-Speak
   **IRIS 5** recognition API (`POST https://api.sign-speak.com/recognize-sign`,
   model `iris.5.glance`, `single_recognition_mode`, `request_class: BLOCKING`,
   with a workplace/roadside context hint).
3. The recognized English appears in **42px bold text**, with a confidence
   indicator. Low-confidence results are flagged honestly — *"Not fully sure —
   please check, or sign again"* — instead of being presented as fact.
4. **Speak result** reads it aloud (text-to-speech) for the hearing partner.
5. The hearing partner types a reply, shown back in giant text. Nothing is
   audio-only.
6. **Quick phrases** (Emergency / Work & delivery / Everyday) work with one tap
   when signing is impractical — gloves on, hands full, bad light.
7. A running conversation history keeps both sides oriented, and the phone
   vibrates when a result lands.

## Try it without a camera, ASL, or an API key

**Sample mode** is built in: tap **▶ Try a sample sign** to walk the full flow
(recognition → confidence → voice → history) with labelled demo results.
When no API key is configured on the server, the proxy returns clearly-labelled
mock predictions and the UI badge says so. Nothing is faked silently.

## Run it

```bash
# Sample mode (no key needed) — serves the demo + mock proxy on :8787
node server/proxy.mjs
# open http://localhost:8787

# Live IRIS 5 mode — key stays server-side, never in the browser
SIGNSPEAK_API_KEY=your_key_here node server/proxy.mjs
```

Deploying to a serverless host (e.g. Vercel): the repo root `index.html` is the
static app and `api/recognize.js` is the proxy function. Set
`SIGNSPEAK_API_KEY` in the host's environment variables and redeploy — the UI
badge switches from "Sample mode" to "Live — IRIS 5 recognition connected"
automatically. You can also point the UI at any proxy with `?proxy=https://…/recognize`.

## Design choices

- **Confidence-aware, not confidence-blind.** IRIS 5 returns log-e confidence;
  SignPost converts it (`exp()`), shows a percentage bar, and asks for a re-sign
  below 75% instead of guessing at a Deaf person's words.
- **Short clips, single-recognition mode.** 5-second clips and
  `single_recognition_mode: true` keep latency and API minutes low — important
  on prepaid data and a hackathon credit budget.
- **Accessibility first.** High contrast, huge type, 52px tap targets,
  `aria-live` results, visible focus rings, vibration cue, no audio-only
  information, works one-handed on a cheap Android phone.
- **Key safety.** The API key lives only in server environment variables.
  The browser never sees it.
- **Zero dependencies.** One HTML file + one small Node proxy. No build step,
  no CDN, loads on a weak connection.

## Files

| File | What |
| --- | --- |
| `public/index.html` / `index.html` | The whole app (camera, upload, samples, phrases, TTS, history) |
| `server/proxy.mjs` | Local/self-hosted proxy + static server |
| `api/recognize.js` | Serverless proxy (Vercel-style) |
| `docs/SUBMIT-FORM.md` | Hackathon submission text |
| `docs/VIDEO-SCRIPT.md` | ≤3-minute demo video script |

## Roadmap

- WebRTC live captions with IRIS 5 Glimpse for flowing conversation
- Offline phrase pack + queued clips for dead-signal areas
- More sign languages as Sign-Speak expands coverage
- Saved workplace phrase sets per job site

## License

MIT. Sign-Speak and IRIS 5 are trademarks of their owner; this is an
independent hackathon project using their public API.
