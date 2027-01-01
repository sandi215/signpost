# IRIS 5 Hackathon — submission form draft (English, copy-paste ready)

Deadline: 31 Dec 2026 23:59 ET = 1 Jan 2027 11:59 WIB. Entry is final, no edits.
Fill the two bracketed links after deploy + video upload. Everything else is final.

---

## Project name
SignPost — Sign to be understood, anywhere

## One-line pitch
SignPost turns ASL signing into big, clear English text and voice for work, the
road, and everyday services — the places where a Deaf signer and a hearing
stranger must understand each other in seconds, with no interpreter.

## Description
I am an independent developer from Indonesia, and my world is field work:
deliveries, warehouses, roadside stops, service counters. Those are exactly the
places where communication breaks down for Deaf people — a driver at a loading
dock, a customer at a counter, a worker asking for help — and where there is
never an interpreter standing by.

SignPost is a phone-first web app built around that moment. The signer taps
"Sign now" and signs to the camera for five seconds. The Sign-Speak IRIS 5 API
recognizes the signing, and the English appears in huge bold text that can be
read at arm's length, with a confidence indicator. One tap speaks it aloud for
the hearing partner. The partner types a reply, which is shown back in giant
text — nothing is ever audio-only.

Three details matter most to me:

1. **Honest confidence.** IRIS 5 returns a confidence score for every
   recognition. SignPost shows it as a percentage bar, and below 75% it says
   "Not fully sure — please check, or sign again" instead of presenting a
   guess as a Deaf person's words. In a safety or money conversation, a wrong
   sentence shown confidently is worse than asking once more.
2. **Built for real field conditions.** One-tap quick phrases (Emergency /
   Work & delivery / Everyday) for when signing is impractical — gloves on,
   hands full, bad light. Short 5-second clips in single-recognition mode keep
   latency and API minutes low on prepaid mobile data. The whole app is one
   HTML file with zero dependencies, so it loads on a weak connection and a
   cheap Android phone, one-handed, with 52px tap targets, high contrast,
   aria-live results, and a vibration cue when a result lands.
3. **Anyone can try it.** Judges and users without a camera, ASL, or an API key
   can tap "Try a sample sign" and walk the full flow with clearly-labelled
   sample results. When the server has no key configured, the app says
   "Sample mode" in plain sight — it never fakes a live result.

A running conversation history keeps both sides oriented, so a multi-step
exchange ("Where is the loading dock?" → "Gate 3, please sign here") stays
visible instead of disappearing after each sentence.

Roadmap: WebRTC live captions with IRIS 5 Glimpse for flowing conversation,
offline phrase packs with queued clips for dead-signal areas, saved phrase
sets per job site, and more sign languages as Sign-Speak expands coverage.

## How it uses the Sign-Speak API (integration)
- Endpoint: `POST https://api.sign-speak.com/recognize-sign`
- Model: `iris.5.glance` (IRIS 5), `request_class: BLOCKING`,
  `single_recognition_mode: true`
- Input: base64 video clip recorded in-browser (MediaRecorder, 720p, 5s) or an
  uploaded signing clip, plus a context `hint`
  ("Workplace, roadside and everyday service conversation.")
- Output handling: prediction regions are joined into one sentence; the log-e
  confidence is converted with `exp()` and shown to the user, with a re-sign
  prompt under 75%
- Architecture: the browser never holds the API key. A small proxy
  (`api/recognize.js` serverless / `server/proxy.mjs` self-hosted) keeps
  `SIGNSPEAK_API_KEY` in server environment variables and forwards requests.
  Without a key the proxy returns labelled mock predictions (sample mode).

## Links
- Try it (free, no account): [DEMO URL — fill after deploy]
- Demo video (≤3 min): [YOUTUBE UNLISTED URL — fill after upload]
- Source code / technical verification: [GITHUB REPO URL — fill after publish]
  (fallback if repo publish is blocked: the demo page itself + this description;
  code is one HTML file and one proxy file)

## What is new
Everything. SignPost was designed and built for this hackathon: the app, the
confidence-aware UI, the quick-phrase system, sample mode, and the key-safe
proxy are all new work.

## Entrant
Sandi Supriatna — independent developer, Indonesia (solo entry).
Registered with sandixhunter@gmail.com.

## Notes for whoever submits (delete before pasting anywhere public)
- Winner paperwork: affidavit + W-8BEN must return within 1 business day of the
  ~5 Jan email. Watch Gmail closely 5–7 Jan.
- Do NOT paste any API key into the form, repo, or video.
- If live mode is not yet enabled at submit time, the form text above is still
  accurate: it describes sample mode honestly.
