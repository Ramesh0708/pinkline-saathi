// PinkLine Saathi server: serves the built app (dist/) and POST /api/guide (Gemini, server-side key).
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL, byId } from '../src/data/stations.ts';
import { layoutFor } from '../src/data/layout.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 8080;
// Cloud Run requires the process to listen on all interfaces, not only IPv6 or localhost.
const HOST = process.env.HOST || '0.0.0.0';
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

const EXTRA_FB = {
  en: ' Toilets are inside the paid area only — use them before you tap out. If you need a lift, follow lift signs or ask staff; official lift numbers for Pink Line stations are in the plan card. Reported: the Maha Metro Civil Court platform is about 33 m (108 ft) deep, "three floors down", and the Pink Line link is a ~150 m foot overbridge; lifts are priority for seniors and persons with disability. If it is late, reports say PMPML buses generally ran until about 10:30 PM and autos can be scarce near 11 PM — this is not a timetable; plan your ride home before going underground.',
  hi: ' शौचालय केवल टिकट क्षेत्र के अंदर हैं — गेट से निकलने से पहले इस्तेमाल करें। लिफ़्ट चाहिए तो संकेतों का पालन करें या स्टाफ़ से पूछें; पिंक लाइन स्टेशनों के आधिकारिक लिफ़्ट नंबर प्लान कार्ड में हैं। रिपोर्ट के अनुसार महा मेट्रो सिविल कोर्ट का प्लेटफ़ॉर्म लगभग 33 मीटर (108 फ़ीट) गहरा है, "तीन मंज़िल नीचे", और पिंक लाइन से जुड़ाव लगभग 150 मीटर का पैदल ओवरब्रिज है; लिफ़्ट ज्येष्ठ नागरिकों और दिव्यांग व्यक्तियों के लिए प्राथमिकता हैं। रात हो तो रिपोर्ट के अनुसार पीएमपीएमएल बसें आमतौर पर लगभग 10:30 तक चलती थीं और 11 बजे के आसपास ऑटो कम मिल सकते हैं — यह समय-सारणी नहीं है; भूमिगत जाने से पहले घर की सवारी पक्की करें।',
  mr: ' स्वच्छतागृहे फक्त तिकीट क्षेत्रात आत आहेत — गेटमधून बाहेर पडण्याआधी वापरा. लिफ्ट हवी असल्यास फलक पाहा किंवा कर्मचाऱ्यांना विचारा; पिंक लाइन स्थानकांचे अधिकृत लिफ्ट क्रमांक प्लॅन कार्डमध्ये आहेत. बातम्यांनुसार महा मेट्रो सिव्हिल कोर्टचा प्लॅटफॉर्म सुमारे 33 मीटर (108 फूट) खोल आहे, "तीन मजले खाली", आणि पिंक लाइनशी जोडणी सुमारे 150 मीटरचा पादचारी पूल आहे; लिफ्ट ज्येष्ठ नागरिक आणि दिव्यांग व्यक्तींसाठी प्राधान्याने आहेत. रात्र झाली तर बातम्यांनुसार पीएमपीएमएल बस साधारणतः 10:30 पर्यंत चालत होत्या आणि 11 वाजता ऑटो कमी मिळू शकतात — ही वेळापत्रक नाही; भूमिगत जाण्याआधी घरी जाण्याची सवारी ठरवा.',
};
const FALLBACK = {
  en: 'No connection to the assistant right now. Your saved plan is still on this phone. Change at Civil Court (District Court). You need a second QR ticket for the other network. Download both tickets before you go underground. Check exit names on site — signs may only say Exit.' + EXTRA_FB.en,
  hi: 'अभी सहायक से कनेक्शन नहीं है। आपकी सहेजी हुई योजना इसी फ़ोन पर है। बदलाव सिविल कोर्ट (जिला न्यायालय) पर करें। दूसरे नेटवर्क के लिए दूसरा QR टिकट चाहिए। दोनों टिकट भूमिगत जाने से पहले डाउनलोड करें। बाहर निकलने का नाम साइट पर जाँचें — बोर्ड पर केवल Exit लिखा हो सकता है।' + EXTRA_FB.hi,
  mr: 'आत्ता सहाय्यकाशी कनेक्शन नाही. तुमची जतन केलेली योजना याच फोनवर आहे. बदल सिव्हिल कोर्ट (जिल्हा न्यायालय) इथे करा. दुसऱ्या नेटवर्कसाठी दुसरा QR तिकीट लागेल. दोन्ही तिकीट भूमिगत जाण्याआधी डाउनलोड करा. बाहेर पडण्याचे नाव जागेवर तपासा — फलकावर फक्त Exit असू शकते.' + EXTRA_FB.mr,
};

const SYSTEM = `You are PinkLine Saathi, a helper for getting on and off Pune Metro's Pink Line (Line 3).
Use only the station list, interchange rules, and saved plan provided in this request.
Do not invent train timings, frequencies, fares, crowd levels, ridership, last-train times, or station layouts.
If a Pink Line station is marked open:false, say it is not yet open and suggest the nearest open station from the list.
Transfers between the Pink Line and Maha Metro change at Civil Court (District Court). Do not send riders to change at Shivajinagar Line 3; that interchange is not complete.
When the trip crosses operators, warn that two QR codes are required, and that tickets should be downloaded before going underground, because signal is weak or missing at Civil Court, Swargate, Mandai, Shivajinagar and Kasba Peth.
Exit signs at Civil Court, Swargate, Mandai, Kasba Peth and PCMC may say only "Exit" with no road name: tell riders to check which exit leads to their road and to verify on site.
Toilets at Pune Metro stations are inside the paid area only: tell riders to use them before tapping out (reported, Pune Mirror, 23 Jul 2025).
Do not invent lift locations or corridors. For Pink Line stations, the "officialLayout" field (gates, platforms, lifts, escalators and facilities exactly as listed on punerimetro.in, checked 5 Dec 2026) is the only source for gates, lifts and facilities: quote it as the operator station page and say nothing it does not list (for example no toilet is listed there). For Maha Metro stations, or when no layout is given, tell the rider to follow lift signs or ask station staff. Reported, not official: Maha Metro Civil Court underground Purple Line platform is about 33 m (108 ft) deep, "three floors down" (Indian Express 19 Jan 2023; TOI 11 Aug 2023); the Aqua Line platform is elevated; the Pink Line connects via a ~150 m foot overbridge and District Court (Line 3) initially has only one staircase (FPJ 3 Nov 2026). Riders who need a lift should use the lifts; lifts are priority for seniors and persons with disability. Verify on site.
If the rider is travelling late, or asks about last trains or last-mile options at night: as reported (check at the station, not a live timetable) Pink Line first trains are 6:00 AM from Maan and from District Court; last train Maan to District Court is 10:30 PM; last train District Court to Maan is 11:40 PM (Free Press Journal, 3 Nov 2026). Maha Metro Purple/Aqua service is 6:00 AM to 11:00 PM (punemetrorail.org/time-table, w.e.f. 15 Aug 2025); per-station last-train times are not published, so say service until 11 PM. Reports say PMPML buses generally ran until about 10:30 PM and autos can be scarce near 11 PM (Times of India, 12 Feb 2025). Phrase all of this as reported, and tell them to plan their ride home before going underground. For officialLayout entries, nearby emergency (hospital, police, fire) and transport places may be quoted exactly as listed, and you may mention India emergency number 112. Do not invent other numbers or distances.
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

function officialLayout(from, to) {
  // Operator-published layout (punerimetro.in, checked 5 Dec 2026) for the Pink Line stations in the saved plan, plus District Court.
  const ids = new Set(['PMR23']);
  for (const s of [from, to]) if (s && s.network === 'pink') ids.add(s.id);
  const out = {};
  for (const id of ids) { const l = layoutFor(id); if (l) out[byId(id).en] = { source: l.url, gates: l.gates, platforms: l.platforms, liftsAndEscalators: l.lifts, facilities: l.facilities, emergency: l.emergency, transport: l.transport }; }
  return out;
}

function buildRequest(text, lang, plan) {
  const from = plan && byId(plan.fromId), to = plan && byId(plan.toId);
  const savedPlan = from && to ? { from: from.en, fromNetwork: from.network, to: to.en, toNetwork: to.network,
    crossesOperators: from.network !== to.network, changeAt: from.network !== to.network ? 'Civil Court (District Court)' : null } : null;
  const user = JSON.stringify({
    language: lang,
    riderQuestion: String(text).slice(0, 500),
    savedPlan,
    riderFlags: { needLift: !!(plan && plan.needLift), travellingLate: !!(plan && plan.travellingLate) },
    officialLayout: officialLayout(from, to),
    stations: stationData,
  });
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

function requestPath(req) {
  try { return new URL(req.url || '/', 'http://localhost').pathname; }
  catch { return '/'; }
}

const server = http.createServer(async (req, res) => {
  try {
    const pathname = requestPath(req);
    // Cloud Run reserves some paths ending in "z" (including /healthz) at the Google frontend.
    // Keep /healthz for local checks; probes and uptime checks on Cloud Run must use /health.
    if (pathname === '/health' || pathname === '/healthz') return send(res, 200, { ok: true });
    if (pathname.startsWith('/api/guide')) {
      if (req.method !== 'POST') return send(res, 405, { error: 'POST only' });
      const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim();
      let body = {};
      try { body = await readBody(req); } catch { return send(res, 400, { error: 'bad json' }); }
      const lang = ['en', 'hi', 'mr'].includes(body.lang) ? body.lang : 'en';
      if (limited(ip)) return send(res, 429, { fallback: true, rateLimited: true, language: lang, spokenReply: FALLBACK[lang], warning: '' });
      if (!body.text || typeof body.text !== 'string') return send(res, 400, { error: 'text required' });
      try {
        const g = await callGemini(body.text, lang, { ...(body.plan || {}), needLift: !!body.needLift, travellingLate: !!body.travellingLate });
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
});

server.on('error', (err) => {
  console.error('server failed to start:', err);
  process.exit(1);
});

server.listen(PORT, HOST, async () => {
  try { await stat(path.join(DIST, 'index.html')); }
  catch { console.error('dist/index.html is missing; run npm run build before serving the app'); }
  console.log(`PinkLine Saathi on ${HOST}:${PORT}`);
});
