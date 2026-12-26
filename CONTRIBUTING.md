# Contributing to PinkLine Saathi

Thanks for helping. PinkLine Saathi is an offline-first Marathi / Hindi / English line-change helper for Pune Metro's Pink Line (Line 3).

By contributing, you agree that your work is licensed under the [MIT License](LICENSE).

## Ground rules

- Do not invent timings, fares, crowd numbers, lift locations, or station layouts. Use sourced data and mark station notes **verify on site**.
- Keep Gemini and Vertex AI credentials on the server. Never commit keys, tokens, `.env` files, or screenshots that show secrets.
- Keep Marathi and Hindi UI copy in Devanagari. Do not mix in other scripts.
- If you change the service worker or cached shell assets, bump the cache name in `public/sw.js`.

## Stack

- React 19 + TypeScript + Vite (`src/`)
- Tiny Node HTTP server (`server/index.mjs`) that serves `dist/` and `POST /api/guide`
- Service worker (`public/sw.js`) for offline / airplane-mode use
- Gemini (`gemini-3.5-flash-lite`) called only on the server

`package.json` requires **Node 24**. The server imports `src/data/stations.ts` with Node's built-in type stripping.

## Local setup

```bash
npm install
npm run build
npm start
```

Open http://localhost:8080.

For UI work with hot reload, run the Node server and Vite in two terminals:

```bash
# terminal 1
npm run build && npm start

# terminal 2
npm run dev
```

Vite proxies `/api` to port 8080. Rebuild and restart `npm start` after server or production-build changes.

Useful scripts:

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with `/api` proxy |
| `npm run build` | Production Vite build into `dist/` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm start` | Serve `dist/` and `/api/guide` on `0.0.0.0:8080` (`PORT` / `HOST` override) |
| `npm test` | Typecheck, production build, and server smoke test |
| `npm run gcp-build` | Typecheck + Vite build (used by Cloud Run buildpacks) |

Before opening a pull request, run:

```bash
npm test
```

Then smoke-check the plan, saved plan, and **I'm stuck** flows in Marathi, Hindi, and English.

## Gemini / Vertex AI (optional, server-side only)

The plan, saved plan, and canned offline answers work without credentials. **I'm stuck** calls Gemini only from `server/index.mjs`.

`.env.example` lists `GEMINI_API_KEY`, but `npm start` does **not** load `.env` automatically. Export variables in your shell. Never put keys in client code, issues, or pull requests.

Primary path (Vertex AI):

- `VERTEX_PROJECT` — Google Cloud project id
- `VERTEX_LOCATION` — defaults to `asia-south1`
- `VERTEX_ACCESS_TOKEN` — local testing only; on Cloud Run the service account token is used

Secondary path:

- `GEMINI_API_KEY` — optional Gemini API key fallback

If neither path is configured, `/api/guide` returns the canned offline answer in the rider's language.

## Languages

UI strings live in `src/lib/i18n.ts`. Add every new key to English (`en`), Hindi (`hi`), and Marathi (`mr`).

Station names live in `src/data/stations.ts` (`en` / `mr` / `hi`). Speech recognition and read-aloud use `mr-IN`, `hi-IN`, and `en-IN`.

Gemini replies must stay in the rider's language. Marathi and Hindi must be Devanagari only.

## Offline mode

`public/sw.js` caches the app shell. The saved plan lives in `localStorage`. Requests to `/api/` are never cached.

After changing the service worker or shell assets:

1. Bump `CACHE` in `public/sw.js` (for example `pls-v5` → `pls-v6`).
2. Run `npm run build && npm start`.
3. Load the app once while online.
4. Go offline (airplane mode or DevTools) and confirm the app and saved plan still open.

## Pull requests

- Keep the change focused.
- Describe what you changed and how you checked it.
- Do not include secrets.
- Use the pull request template when you open the PR.
