// PinkLine Saathi server: serves the built app (dist/) and POST /api/guide (Gemini, server-side key).
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL, byId } from '../src/data/stations.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 8080;
const MODEL = 'gemini-3.5-flash-lite';
const TIMEOUT_MS = 9000;

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ico': 'image/x-icon' };

// ---- simple rate limit: 8 requests / minute per client (IPv6 grouped by /48), plus a global cap ----
const hits = new Map();
let globalHits = [];
function clientKey(ip) {
  return ip.includes(':') ? ip.split(':').slice(0, 3).join(':') : ip;
}
function limited(ip) {
  const now = Date.now();
  globalHits = globalHits.filter((t) => now - t < 60_000);
  const key = clientKey(ip);
  const arr = (hits.get(key) || []).filter((t) => now - t < 60_000);
  arr.push(now); hits.set(key, arr);
  if (hits.size > 5000) hits.clear();
  if (arr.length > 8 || globalHits.length >= 60) return true;
  globalHits.push(now);
  return false;
}

const FALLBACK = {
  en: 'No connection to the assistant right now. Your saved plan is still on this phone. Change at Civil Court (District Court). You need a second QR ticket for the other network. Download both tickets before you go underground. Check exit names on site — signs may only say Exit.',
  hi: 'अभी सहायक से कनेक्शन नहीं है। आपकी सहेजी हुई योजना इसी फ़ोन पर है। बदलाव सिविल कोर्ट (जिला न्यायालय) पर करें। दूसरे नेटवर्क के लिए दूसरा QR टिकट चाहिए। दोनों टिकट भूमिगत जाने से पहले डाउनलोड करें। बाहर निकलने का नाम साइट पर जाँचें — बोर्ड पर केवल Exit लिखा हो सकता है।',
  mr: 'आत्ता सहाय्यकाशी कनेक्शन नाही. तुमची जतन केलेली योजना याच फोनवर आहे. बदल सिव्हिल कोर्ट (जिल्हा न्यायालय) इथे करा. दुसऱ्या नेटवर्कसाठी दुसरा QR तिकीट लागेल. दोन्ही तिकीट भूमिगत जाण्याआधी डाउनलोड करा. बाहेर पडण्याचे नाव जागेवर तपासा — फलकावर फक्त Exit असू शकते.',
};

const SYSTEM = `You are PinkLine Saathi, a helper for getting on and off Pune Metro's Pink Line (Line 3).
Use only the station list, interchange rules, and saved plan provided in this request.
Do not invent train timings, frequencies, fares, crowd levels, ridership, last-train times, or station layouts.
If a Pink Line station is marked open:false, say it is not yet open and suggest the nearest open station from the list.
Transfers between the Pink Line and Maha Metro change at Civil Court (District Court). Do not send riders to change at Shivajinagar Line 3; that interchange is not complete.
When the trip crosses operators, warn that two QR codes are required, and that tickets should be downloaded before going underground, because signal is weak or missing at Civil Court, Swargate, Mandai, Shivajinagar and Kasba Peth.
Exit signs at Civil Court, Swargate, Mandai, Kasba Peth and PCMC may say only "Exit" with no road name: tell riders to verify on site. Reports say the Purple-Aqua change at District Court is six floors and lifts can be busy (verify on site).
If you cannot answer from the provided data, say so and suggest asking station staff. Keep replies short (max 3 sentences), calm and simple, suitable for seniors.
Reply in the rider's language (Marathi, Hindi, or English) as given by "language". For Marathi and Hindi write only in Devanagari script; never mix in Gujarati or any other script.
Return JSON only:
{"language":"mr"|"hi"|"en","spokenReply":"short spoken-quality answer","changeAt":"Civil Court (District Court)"|null,"needsSecondQr":boolean,"warning":"short warning or empty"}`;

const stationData = ALL.map((s) => ({ id: s.id, network: s.network === 'pink' ? 'Pink Line (Line 3)' : 'Maha Metro', order: s.index, name: s.en, marathi: s.mr, open: s.open, underground: !!s.underground }));

// Gemini is called server-side only. Primary path: Gemini on Vertex AI using the Cloud Run service
// account (no key needed). Secondary path: Gemini API key (GEMINI_API_KEY). Last resort: canned fallback.
const VERTEX_PROJECT = process.env.VERTEX_PROJECT || '';
const VERTEX_LOCATION = process.env.VERTEX_LOCATION || 'asia-south1';

async function vertexToken() {
  if (process.env.VERTEX_ACCESS_TOKEN) return process.env.VERTEX_ACCESS_TOKEN; // local testing only
  const r = await fetch('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token',
    { headers: { 'Metadata-Flavor': 'Google' } });
  if (!r.ok) throw new Error('no metadata token');
  return (await r.json()).access_token;
}

function buildRequest(text, lang, plan) {
  const from = plan && byId(plan.fromId), to = plan && byId(plan.toId);
  const savedPlan = from && to ? { from: from.en, fromNetwork: from.network, to: to.en, toNetwork: to.network,
    crossesOperators: from.network !== to.network, changeAt: from.network !== to.network ? 'Civil Court (District Court)' : null } : null;
  const user = JSON.stringify({ language: lang, riderQuestion: String(text).slice(0, 500), savedPlan, stations: stationData });
  return {
    systemInstruction: { parts: [{ text: SYSTEM }] },
    contents: [{ role: 'user', parts: [{ text: user }] }],
    generationConfig: { temperature: 0.2, responseMimeType: 'application/json', maxOutputTokens: 600 },
  };
}

async function postGemini(url, headers, body, signal) {
  const res = await fetch(url, { method: 'POST', signal, headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`gemini ${res.status}`);
  const j = await res.json();
  const out = j?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  const parsed = JSON.parse(out.replace(/^```json\s*|```$/g, ''));
  if (!parsed.spokenReply) throw new Error('bad shape');
  return parsed;
}

async function callGemini(text, lang, plan) {
  const body = buildRequest(text, lang, plan);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    let lastErr;
    if (VERTEX_PROJECT) {
      try {
        const token = await vertexToken();
        const host = VERTEX_LOCATION === 'global' ? 'aiplatform.googleapis.com' : `${VERTEX_LOCATION}-aiplatform.googleapis.com`;
        const url = `https://${host}/v1/projects/${VERTEX_PROJECT}/locations/${VERTEX_LOCATION}/publishers/google/models/${MODEL}:generateContent`;
        return { ...(await postGemini(url, { Authorization: `Bearer ${token}` }, body, ctrl.signal)), via: 'vertex' };
      } catch (e) { lastErr = e; console.error('vertex failed:', e.message); }
    }
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
      return { ...(await postGemini(url, { 'x-goog-api-key': key }, body, ctrl.signal)), via: 'gemini-api' };
    }
    throw lastErr || new Error('no Gemini credentials');
  } finally { clearTimeout(timer); }
}

function send(res, code, body, headers = {}) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}

async function readBody(req) {
  let data = '';
  for await (const chunk of req) { data += chunk; if (data.length > 20_000) throw new Error('too big'); }
  return JSON.parse(data || '{}');
}

async function serveStatic(req, res) {
  const url = new URL(req.url, 'http://x');
  let p = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = path.join(DIST, p);
  if (!file.startsWith(DIST)) return send(res, 403, { error: 'forbidden' });
  try { if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html'); }
  catch { file = path.join(DIST, 'index.html'); } // SPA fallback
  try {
    const buf = await readFile(file);
    const ext = path.extname(file);
    const cache = p.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache';
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cache });
    res.end(buf);
  } catch { send(res, 404, { error: 'not found' }); }
}

http.createServer(async (req, res) => {
  try {
    if (req.url === '/healthz') return send(res, 200, { ok: true });
    if (req.url.startsWith('/api/guide')) {
      if (req.method !== 'POST') return send(res, 405, { error: 'POST only' });
      const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim();
      let body = {};
      try { body = await readBody(req); } catch { return send(res, 400, { error: 'bad json' }); }
      const lang = ['en', 'hi', 'mr'].includes(body.lang) ? body.lang : 'en';
      if (limited(ip)) return send(res, 429, { fallback: true, rateLimited: true, language: lang, spokenReply: FALLBACK[lang], warning: '' });
      if (!body.text || typeof body.text !== 'string') return send(res, 400, { error: 'text required' });
      try {
        const g = await callGemini(body.text, lang, body.plan);
        return send(res, 200, { ...g, fallback: false, model: MODEL });
      } catch (e) {
        console.error('guide fallback:', e.message);
        return send(res, 200, { fallback: true, language: lang, spokenReply: FALLBACK[lang], changeAt: 'Civil Court (District Court)', needsSecondQr: true, warning: '' });
      }
    }
    return serveStatic(req, res);
  } catch (e) {
    console.error(e); send(res, 500, { error: 'server error' });
  }
}).listen(PORT, () => console.log(`PinkLine Saathi on :${PORT}`));
