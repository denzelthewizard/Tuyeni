# Tuyeni main site (tuyeni.app)

Vite + React + React Router + Tailwind 3. Deployed by Vercel from `main`, root directory `tuyeni-main-site`. `VITE_EHAILING_URL` is set in Vercel and points at the ride site.

```
npm install
VITE_EHAILING_URL=https://tuyeni-ride.vercel.app npm run build
npm run preview
```

## Daylight redesign (26 Dec 2026)
- White ground, navy ink, the mark's sky and royal blues. One typeface: Archivo variable (self-hosted), headlines at 114% width.
- The 12 degree slant comes from the stem of the T. It is used for the home doors, the buttons, the slider thumbs and the Lens divider, and nowhere else.
- Pages load on demand; photos are WebP/AVIF. Ember red is reserved for "needs attention", green for "agrees".
- `/lab` replaces the links to `tuyeni-lab-site.vercel.app`, which returned 404.
- Interactive pieces: `FuelCheck` (sample machine, 14 L/h, 5% tolerance), `LensCompare`, `ClassPicker` (fare from the published rates in `src/data/ride.js`), Lens event log download (CSV, made in the browser).
- Every address is denzel@tuyeni.app. Forms open the visitor's email app; nothing is sent to a server.
- `noindex` stays in `index.html` until launch is approved.
- Older notes below describe earlier versions; where they disagree with this section, this section is right.

## Lens, second pass (26 Dec 2026)
- `src/lens/watch.js`: zone (drawn by the visitor), alert rules, timeline. `src/lens/report.js`: the session report as a PNG, made on the device, shared from a phone or downloaded. Alert stills are kept in memory only and follow privacy mode.
- `src/lens/forecourt.js` + `src/components/ForecourtScene.jsx`: seeded queue simulation of a station. Invented numbers, labelled as a simulation on the page.
- Object detection still covers person, cellphone, chair and desk only.

## Older notes

Internal note for Pico. Not a public page. Nothing here has been deployed, pushed or published.

## Rebuild and preview
```
cd /workspace/tuyeni-parent-site
npm install
npm run build          # writes dist/ (dist is wipeable; source is the source of truth)
npm run preview        # http://127.0.0.1:4173 (local only, SPA fallback included)
node scripts/screenshots.mjs   # needs a preview on 127.0.0.1:4180 and Chrome at /usr/bin/google-chrome
```
Stack: Vite + React + React Router + Tailwind 3 (built CSS, no runtime CDN), Inter Tight + Inter self-hosted (@fontsource). All assets are local (src/assets, public).
If this is deployed later, the host needs an SPA rewrite (all paths to /index.html), same as tuyeni.app today.

## Structure
- `/` parent home: two doors only (E-hailing, Operations) plus a persistent rider path (header "Download App", mobile "Ride", store buttons strip).
- `/rides` e-hailing landing, restyled to match the Grok-built ride site (its palette, Sora/Figtree type, 7 ride-class cards with its car photos, Namibia town map, how-it-works, why, drive block, FAQ; no phone mock). `/services` (ride types) and `/faq` use the same ride skin and content. `/drive-with-us` is the older page. All of them: e-hailing branch with a "Tuyeni / E-hailing" bar that links back to the parent.
- `/operations` SiteBook page.
- `/about`, `/contact`: lightly adjusted so they cover both branches.
- `/privacy-policy`, `/terms-of-service`, `/driver-policy`: published text unchanged (src/content/*.html).
- Footer legal line: Tuyeni Lab Innovations CC (Registration CC/2025/06696).

## Open points for Pico
1. Legal entity: the published Privacy Policy and Terms say "Tuyeni Technologies CC"; the footer says Tuyeni Lab Innovations CC. Left both as they are. Nobody has claimed a parent/subsidiary link. Worth a lawyer or CIPC check before launch.
2. Terms say Tuyeni is a marketplace and "does not provide transportation services"; the site says "E-hailing is operated by Tuyeni". Small tension; decide wording.
3. Cash vs cashless: rides step 3 says "Payment is cashless", the FAQ says cash is accepted. Both kept as on the live site.
4. App Store / Google Play buttons are href="#" placeholders, same as live. Download links go to /rides#download.
5. Live copy kept that implies in-house technology ("We provide the technology", "constantly innovating", "Leveraging modern technology"). Kept verbatim; reword if you do not want that implied.
6. Restyle (Dec 4, evening): dark ink studio system. Canvas #0A0E16 / ink #0E1420, white type, mist #A3ABB8, muted #6B7380, hairlines. The cyan→royal T (#3DD4F5→#1A5FE8, 135°) is the only colour; the gradient is used only on the mark and as a 1px underline on the active nav item. No photos, no theme toggle, no glass cards, no old teals. The stock phone-and-car picture and the dune photo were dropped. Previous screenshots: screenshots/rejected-spa/.
7. Dropped from live: footer Facebook/Instagram/Twitter links (all href="#"), the embedded Google map (now an "Open in Google Maps" link), the fake "thank you" driver form (now opens an email to denzel@tuyeni.app), the old footer line naming the wrong entity type.
8. `<meta name="robots" content="noindex, nofollow">` is in index.html for the draft. Remove it at launch.
9. "Separate hosting" and "daily backups" are written minimally ("Hosted separately.", "Backed up every day."). Confirm the exact wording you want.

## Reframe (Dec 5): company first
Home is company-led: Operations (01), E-hailing (02), Tuyeni Lab (03, links out to https://tuyeni-lab-site.vercel.app). "Get the app" lives only on the e-hailing pages (branch bar and /rides). Header CTA is "Contact". Earlier e-hailing-first screenshots: screenshots/previous-ehailing-tilt/.

## Premium pass (Dec 5, morning)
Dark studio system with atmosphere: brand glow, dune contours, cropped T, grain. Area panels, How we work, closing band, scroll reveal (respects reduced motion). Rides opener is now "Rides for getting around town." Tuyeni Lab (03) links to https://tuyeni-lab-site.vercel.app.

## $10k pass (5 Dec 2026)

- Home hero now says what Tuyeni does: "Rides, site operations and custom software." / "Built and run in Windhoek, Namibia." with three door links in the first screen (E-hailing → /rides, Operations → /operations, Tuyeni Lab ↗).
- Order is E-hailing, Operations, Tuyeni Lab everywhere (hero, nav, footer, About). "What we do" removed from the nav.
- New mocks in `src/mocks/`: SiteBookDashboard (owner view, problems first, hours, fuel vs meter, orders vs invoices, tabular numerals, captioned "Illustration, not real data."; compact layout on phones), LabEditor (code editor over a blueprint sheet). `Scaled.jsx` renders them at a fixed design width and scales to fit.
- `components/Parts.jsx`: sticky scroll walkthrough of the three parts on desktop (pinned visual, text steps); stacked on mobile.
- `components/useParallax.js` + `components/Photo.jsx`: subtle parallax on photos and mocks; off under prefers-reduced-motion. Hero text entrance is CSS and also off under reduced motion.
- Mono face: @fontsource-variable/jetbrains-mono (self-hosted).
- `npm run build && node scripts/screenshots.mjs` then `node scripts/sticky.mjs` (1440 wide, one shot per sticky step).

## Image credits

All photos are from Wikimedia Commons (Unsplash and Pexels refused automated fetches behind a bot check). Each one was graded to the Tuyeni ink duotone (luminance mapped ink #080B13 → #1C325C → #DCEEF8, 8% of the original colour kept). Originals are kept in `/workspace/tuyeni-parent-site-notes/photos/`.

| File in src/assets | Used on | Photographer | Licence | Source |
| --- | --- | --- | --- | --- |
| photo-windhoek-dusk.jpg | Home hero | Zairon | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Windhuk_Independence_Memorial_Museum_Blick_auf_Windhuk_bei_Nacht_1.jpg |
| photo-road.jpg | Home "From Windhoek, for Namibia.", About band | Pavel Špindler | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Na_silnici_B1,_oblast_Karas_-_Namibie_-_panoramio.jpg |
| photo-windhoek-aerial.jpg | Operations dashboard stage, Contact | Hp.Baumeler | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Windhoek_Luftaufnahme.jpg |
| photo-windhoek-night.jpg | E-hailing hero | Hp.Baumeler | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Windhoek_at_night.jpg |

Commercial use is allowed under all of these licences with attribution. Credits are not shown on the pages: they are in the HTML only, as a comment in `index.html` and as `data-credit`, `data-licence` and `data-source` attributes on each photo's `<img>`. The CC BY-SA images are adaptations (graded), so the graded files are themselves under CC BY-SA 4.0. If that is unwanted, swap in Unsplash/Pexels photos chosen by hand in a browser before launch.

## The name (Tuyeni)

Copy on Home ("The name") and About rests only on these sources, nothing more:
- https://wikieducator.org/Oshikwanyama/mEumbo (Oshikwanyama grammar): tu = we/us subjunctive concord; ye = go; the -eni ending is used when speaking to a group of more than two people (Natu ye = two; Natu yeni = larger group).
- The Namibian, 1999, glossing "Ituyeni" as "Oshiwambo for Let's go".
Note: the source is Oshikwanyama, a dialect of Oshiwambo. The three parts are shown as labelled components, not as a literal tu+ye+eni spelling, because the morphology was not verified beyond the above. Worth a quick check with a native speaker before launch.

## Tuyeni Lens (04)

- Fourth part on Home (hero door 04 → /#lens, panel 04 "Tuyeni Lens" / "Seeing work more clearly." / "Coming soon"), nav item "Lens" → /#lens, footer column "Tuyeni Lens" → Coming soon. No inner page.
- Picture: `src/components/LensImage.jsx`, assets `src/assets/lens-base-{1200,2400}.{avif,webp}` (graded photo), `lens-layer-{1200,2400}.{avif,webp}` (traced layer, transparent), `lens-{1200,2400}.jpg` (pre-composited fallback). The layer wipes in once on scroll; it is visible by default and static under reduced motion.
- Photo: "Dam construction.jpg" by Shahir Chundra, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Dam_construction.jpg (credited in the HTML only). The rendered picture is an adaptation, so it is CC BY-SA 4.0 too.
- How the picture was made (scripts, raw output, settings): `/workspace/tuyeni-parent-site-notes/lens/README.md`, kept outside this repo on purpose.

## E-hailing site URL

The Grok-built e-hailing site is a separate app (see the top-level README in the two-site bundle). It does not define a canonical public URL, so this site defaults `EHAILING_URL` to `/ride-site-not-deployed-yet`.

To point the E-hailing door, nav, panel, footer and /rides CTAs at the live ride site, set `VITE_EHAILING_URL` (for example `https://something.vercel.app`) at build time and rebuild. Tuyeni Lab links still go to https://tuyeni-lab-site.vercel.app. The main site’s own `/rides` page is kept and still works.


## Ride-site styling (e-hailing parts only)

`src/components/ride/RideParts.jsx` + `src/data/ride.js` port the ride site's look and content (`.ride-skin` in index.css, `ride-*` Tailwind colours, self-hosted Sora and Figtree, lucide-react icons, webp copies of its photos in `src/assets/ride/`). Fleet/ETA demo figures from the ride site's map are deliberately not shown. Every e-hailing CTA opens `EHAILING_URL` in a new tab; deep links: `/drive`, `/faq`, `/#play`. Set `VITE_EHAILING_URL` before building.

## Operations systems

Division 01 is called **Operations systems**. SiteBook is its first project, not the name of the division. The route remains `/operations`. Nav uses the full name from the `lg` breakpoint up, and "Operations" only between `md` and `lg` where the full name does not fit. The mobile menu uses the full name.

## Tuyeni Lens live demo (`/lens`)

- Order everywhere is now 01 Operations systems, 02 E-hailing, 03 Tuyeni Lens, 04 Tuyeni Lab. The Lens hero door, panel 03, nav item and footer link open `/lens`.
- `/lens` asks for the camera only when the visitor clicks **Start camera** (`getUserMedia`, video only, no audio). It then runs three MediaPipe Tasks Vision models in the browser and draws on a canvas over the video: person segmentation (ImageSegmenter), pose joints (PoseLandmarker) and object boxes with labels and scores (ObjectDetector). Each layer has a toggle and all three are on by default. Object detection runs every second frame. The front camera is mirrored. A **Switch camera** button appears when there is more than one camera.
- GPU delegate first, then CPU. If WebGL is a software renderer (SwiftShader, llvmpipe), it goes straight to CPU, because software GPU is much slower. `?delegate=cpu` or `?delegate=gpu` forces one; `?debug` logs frame times.
- States handled: unsupported browser, insecure context (not https), permission denied, no camera, model loading with a progress bar, a running FPS readout and Stop. With reduced motion, the joint glow is off.
- **Privacy:** "Runs entirely in your browser. No video is uploaded or stored." Frames go from the `<video>` element to an in-memory canvas and the WASM runtime only. Nothing is sent, saved, or written to localStorage. The models and runtime load from this site's own `/lens-models/`. A headless test logged every request: only same-origin GETs, no POSTs, no third-party hosts. MediaPipe's maintainers state that the current Web SDK has no telemetry (google-ai-edge/mediapipe#6306).
- **Self-hosted files** in `public/lens-models/`:
  - `wasm/vision_wasm_internal.js` (337 KB) and `wasm/vision_wasm_internal.wasm` (14.9 MB) from `@mediapipe/tasks-vision` (npm, Apache-2.0)
  - `selfie_segmenter.tflite` (250 KB), MediaPipe Selfie Segmentation, Apache-2.0 (model card)
  - `pose_landmarker_lite.task` (5.8 MB), MediaPipe Pose Landmarker lite (BlazePose GHUM), Apache-2.0
  - `efficientdet_lite0.tflite` (int8, 4.6 MB), MediaPipe Object Detector, COCO labels, Apache-2.0
  - `LICENSE-mediapipe-apache-2.0.txt`, the licence text shipped with the npm package
  - Source of the models: `storage.googleapis.com/mediapipe-models/...` (downloaded once at build time, not called at runtime).
- **Deploy:** `getUserMedia` only works on **https** or **localhost**. Vercel serves https, so that is fine; a plain-http host will show the "secure connection" message. `vercel.json` adds an SPA rewrite so `/lens`, `/operations`, etc. load directly, and caches `/lens-models/`.
- Headless test: `node scripts/lens-test.mjs /tmp/lens-fake.y4m` (Chrome with `--use-fake-device-for-media-stream --use-fake-ui-for-media-stream --use-file-for-fake-video-capture`). Make the y4m with ffmpeg from a photo of a person, e.g. `src/assets/ride/driver.webp` or the ride site's `public/driver.jpg`.
