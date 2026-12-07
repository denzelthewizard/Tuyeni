# Tuyeni sites — for Claude to deploy

This zip has two separate sites. Deploy them as two separate Vercel projects. Do not merge them into one app.

Pico has not given a public URL for the e-hailing site yet, and that site’s source does not define a canonical domain. Do not invent one.

## Two zip files

This handoff is two zips. Unzip both into the same folder so the models land in `tuyeni-main-site/public/lens-models/`.

- `tuyeni-sites-bundle.zip` — both sites (the licence file is already in `public/lens-models/`)
- `tuyeni-lens-models.zip` — the MediaPipe WASM and model files, about 13 MB compressed. The live `/lens` demo needs these files in place before you build.

## Folders

- **tuyeni-main-site/** — the parent company site (Tuyeni Lab Innovations CC). Vite + React + Tailwind. Pages include home, Operations systems (SiteBook is the first project on /operations), a /rides e-hailing page restyled to match the ride site (seven classes, town map, how it works, drive, FAQ; no phone mock), about, contact, and legal pages. `index.html` has `robots` set to `noindex, nofollow`. Leave that in place until Pico explicitly says it can come off at launch.
- **tuyeni-ride-site/** — the Grok-built e-hailing site (TanStack Start / Vite). Routes include home, drive, faq, about, contact, privacy, terms and driver-policy. Ride classes are in `src/lib/site.ts` (Economy, Comfort, Sport, 4x4, XL, Elite, Business). This copy is verbatim source; do not “clean up” its copy or legal text as part of deploy.

## How to build

### Main site

```bash
cd tuyeni-main-site
npm install
npm run build
```

Output is in `dist/`. It is a static SPA.

The main site links to the ride site through `VITE_EHAILING_URL`. Until that is set, the default in `src/config.js` is `/ride-site-not-deployed-yet` (a placeholder, not a real domain). After the ride site is live, set the env var to that site’s real URL (no trailing-slash preference beyond using a normal origin, e.g. `https://example.vercel.app`) and rebuild/redeploy the main site.

```bash
VITE_EHAILING_URL="https://THE-RIDE-SITE-URL" npm run build
```

On Vercel: add `VITE_EHAILING_URL` to the main project’s environment variables, then redeploy. Tuyeni Lab links stay on https://tuyeni-lab-site.vercel.app and are independent of this.

### Ride site

```bash
cd tuyeni-ride-site
npm install
npm run build
```

`npm run build` runs `vite build` and then `db:migrate`. If `DATABASE_URL` is not set, migrate prints that it is skipping and the app’s PGLite fallback applies its own schema. A production database is only needed if you set `DATABASE_URL` (for example Neon). `.grok/app-env.json` is included because `scripts/with-app-env.mjs` reads it at build time (`VITE_AUTH_ENABLED` is `"false"` there).

## Deploy

1. Create two Vercel projects.
2. Deploy `tuyeni-ride-site/` first. Note the production URL Vercel gives you.
3. In the main-site project, set `VITE_EHAILING_URL` to that URL.
4. Deploy `tuyeni-main-site/`.
5. Do not remove `noindex` from the main site unless Pico has approved going live.

## Things to be aware of (do not “fix” unless Pico asks)

The two sites disagree in places. Leave both as they are unless Pico decides otherwise:

- Legal name: the main site’s footer is “Tuyeni Lab Innovations CC (Registration CC/2025/06696)”. The ride site uses “Tuyeni Technologies CC”.
- The ride site describes itself as “Namibia’s homegrown e-hailing platform”. The main site says e-hailing is “operated by Tuyeni” and does not claim Tuyeni built the platform.
- Ride products: the main site’s /rides and /services now show the ride site’s seven classes (Economy, Comfort, Sport, 4x4, XL, Elite, Business) with its photos and fare lines. The ride site’s map shows invented-looking fleet figures (car counts, ETAs); the main site does not copy them.
- The ride site publishes a phone number, `denzel@tuyeni.app` as a privacy contact, and legal text dated 12 August 2025. The main site’s contact page omits the phone number and denzel@; its legal HTML is the existing published text.
- The main site still has its own /rides, /services, /faq and /drive-with-us pages. Header, home door, home panel and most footer e-hailing links now go to the ride site. Footer “Ride types” points at the main site’s /services (the ride site has no equivalent route). Every “Get a ride” / “Drive with Tuyeni” / FAQ link opens the ride site in a new tab.

## Tuyeni Lens live demo (main site)

The main site has a `/lens` route: a live camera demo (MediaPipe Tasks Vision: segmentation, pose, objects) that runs entirely in the browser. The runtime and models are self-hosted in `tuyeni-main-site/public/lens-models/` (about 26 MB, Apache-2.0; see the main-site README). The camera only works over **https** or on **localhost**, which Vercel provides. `tuyeni-main-site/vercel.json` adds an SPA rewrite so deep links such as `/lens` and `/operations` load directly.
