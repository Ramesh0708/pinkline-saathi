# PinkLine Saathi · पिंक लाइन साथी

**Every app tells you the route. PinkLine Saathi gets you through the change, even when the signal drops.**

An offline-first, Marathi / Hindi / English **line-change helper** for getting on and off Pune Metro's **Pink Line (Line 3)**. It stays with you from platform to doorstep.
Built solo by Ramesh Choudhary on hack day at **Build with Gemini: Pune Metro Edition (GDG Pune), 5 Dec 2026**.
Theme: **Urban Mobility**.

- Live (Cloud Run): https://pinkline-saathi-814509898859.asia-south1.run.app
- Stack: React + TypeScript + Vite, a tiny Node server, Gemini API (`gemini-3.5-flash-lite`), Google Cloud Run (asia-south1)

## The problem (sourced)

- The Shivajinagar Line 3 interchange is still incomplete (as of 4 Dec 2026), so transfers go via Civil Court (District Court). — Times of India, 4 Dec 2026
- Maha Metro (Purple / Aqua) and the Pink Line use separate fare systems, so riders scan **two QR codes**; a single QR was promised in about three months. — Times of India, 15 Nov 2026
- Underground at Civil Court, Swargate, Mandai, Shivajinagar and Kasba Peth, signal is weak or gone, so app and UPI tickets fail. — Hindustan Times, 11 Nov 2025; Times of India, 7 Sep 2026
- Ticket app / WhatsApp booking has crashed, debiting money without a ticket. — Free Press Journal, 6 Oct 2025
- Exit signs often say only "Exit", with no road name. — Times of India, 24 Jun 2025
- Maha Metro Civil Court Purple Line platform is reported ~33 m (108 ft) deep, "three floors down" (Indian Express 19 Jan 2023; TOI 11 Aug 2023); Aqua Line platform is elevated; the Pink Line link is a reported ~150 m foot overbridge and District Court (Line 3) initially has one staircase (FPJ 3 Nov 2026). Lifts are priority for seniors / PwD.
- Toilets at Pune Metro stations are inside the paid area only, so riders have to use them before tapping out. — Pune Mirror, 23 Jul 2025
- After the last metro, last-mile options can be scarce: reports said PMPML buses generally ran until about 10:30 PM, and autos can be hard to find near 11 PM. — Times of India, 12 Feb 2025

## What it does

1. **Pick from / to** (23 Pink Line stations with open / not-open flags, plus Maha Metro stations named in sourced reports).
2. **Local, deterministic change logic** (no network needed):
   - Pink ↔ Maha Metro: change at **Civil Court (District Court)** — never at Shivaji Nagar Line 3 (not open).
   - **Second-QR warning** whenever the trip crosses the two fare systems.
   - Step-by-step instructions in **Marathi, Hindi or English**, with read-aloud (`speechSynthesis`).
   - Not-yet-open Pink Line stops: says so and suggests the nearest open stop (guidance, not an official diversion).
3. **Save before you go down**: the plan is stored in `localStorage` with a reminder to download both QR tickets before going underground.
4. **Works in airplane mode**: a service worker caches the app shell, so the app and the saved plan open offline.
5. **I'm stuck**: type or speak (Web Speech API, `mr-IN` / `hi-IN` / `en-IN`). The server calls Gemini (`gemini-3.5-flash-lite`, on Vertex AI via the Cloud Run service account, or the Gemini API key as a secondary path), grounded **only** in the app's station list, interchange rules and your saved plan, with a 9 s timeout. If Gemini or the network fails, a canned offline answer is shown in your language.
6. **Exit notes**, each marked **verify on site**.
7. **Before you exit**: a reminder that toilets are inside the paid area only, plus the exit-name caution.
8. **Need the lift** toggle: lift-first wording for seniors and accessibility. It never invents lift locations. For the Civil Court change it notes the reported depth (~33 m, "three floors down") and ~150 m overbridge, and that lifts are priority for seniors and PwD. For Pink Line stations it shows the operator official lift numbers (src/data/layout.ts, from punerimetro.in, checked 5 Dec 2026).
9. **Travelling late** (or after 9:30 PM on the device): sourced last-train times marked "as reported, check at station", plus a reported last-mile warning to plan the ride home before going underground.

## Screenshots

| Home (Marathi) | Change plan | Saved plan, airplane mode | I'm stuck (Gemini) |
| --- | --- | --- | --- |
| ![](screenshots-demo/01-home-mr.png) | ![](screenshots-demo/02-result-mr-hinjawadi-to-swargate.png) | ![](screenshots-demo/03-saved-plan-offline-airplane-mode.png) | ![](screenshots-demo/06-im-stuck-gemini-mr.png) |

## Data and limits

- Pink Line station list: [punerimetro.in station list](https://www.punerimetro.in/route/station-list); open/closed flags per ET Infra reporting, 26 Nov 2026.
- It does **not** invent timings, frequencies, fares, crowd numbers or station layouts. Last-train times shown in the app are sourced and marked "as reported, check at station". Station-specific exit / lift notes are marked "verify on site".
- Not an official Maha Metro or PMRDA / Pune IT City Metro app.

## Run locally

```bash
npm install
npm run build
npm start   # http://localhost:8080
# optional Gemini API fallback (never commit the key):
# GEMINI_API_KEY=your_key npm start
# dev UI with hot reload (proxying /api to :8080): npm run dev
```

Requires Node 24 (the server imports the shared station data from `src/data/stations.ts` using Node's built-in type stripping). The plan and offline fallback work without Gemini credentials. See [CONTRIBUTING.md](CONTRIBUTING.md) for Vertex AI / Gemini env vars, language guidance, and service worker notes.

Check a change with `npm test` (typecheck, production build, and a server smoke test).

## Deploy to Cloud Run

```bash
gcloud run deploy pinkline-saathi --source . --region asia-south1 \
  --allow-unauthenticated --max-instances 2 --min-instances 0 \
  --set-env-vars VERTEX_PROJECT=YOUR_PROJECT,VERTEX_LOCATION=asia-south1
```

`--source .` uses the repo `Dockerfile` (Node 24, production build, listen on `0.0.0.0:$PORT`). If you deploy without the Dockerfile, buildpacks run `npm run gcp-build` and `npm start`.

The Cloud Run service account needs `roles/aiplatform.user`. A Gemini API key (`GEMINI_API_KEY`) is an optional fallback, not required when Vertex AI is available. Missing Gemini credentials do **not** stop the container: `/api/guide` returns the canned offline answer.

Health checks and uptime probes must use `GET /health`. Cloud Run's frontend intercepts `/healthz`, so that path never reaches the container on `*.run.app`.

## Security

- Gemini is called **only** on the server (Vertex AI via the Cloud Run service account, or an optional `GEMINI_API_KEY`). Nothing is sent to the browser or committed.
- `/api/guide` has a simple rate limit (8 requests / minute per client, IPv6 grouped by /48, plus a global 60 / minute cap) and a 9 s Gemini timeout.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Bug reports and feature requests are welcome via the GitHub issue templates.

## License

[MIT](LICENSE)
