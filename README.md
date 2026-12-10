# PowerBox Beckenham — V8 Luxury Athlete Edition (web)

Member app for PowerBox Beckenham (9–10 Goodwood Parade, Elmers End,
Beckenham BR3 3QZ). Built from the supplied V8 React code, with the real
studio photos as local default assets. Frameless, full-viewport web app —
no phone frame, no fake status bar.

## Deploy to Vercel (import from GitHub)

1. In Vercel, click **Add New → Project → Import Git Repository**.
2. Choose **habib-ahmed-code/powerbox-beckenham** (private repo).
3. Framework Preset: **Vite** (auto-detected).
4. Build Command: `npm run build` — Output Directory: `dist`.
5. Click **Deploy**. No environment variables are needed.

The live URL will be something like
`https://powerbox-beckenham.vercel.app` — no muse.ai branding anywhere.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Notes

- All photos are local files under `public/assets/` — no Unsplash or stock
  photos are loaded at runtime.
- The "Load Custom Assets" drawer (in the Profile tab, above Sign Out) lets
  the owner swap any photo live in the browser; uploads are per-session
  only and are not saved to the server.
- The app always starts fresh from the splash screen; nothing is persisted
  in localStorage.
- Payments are a Stripe UK checkout mock in this prototype — no real
  charges are made.
