# Team Megabyte — website

Next.js 14 (App Router) + Tailwind CSS + Framer Motion + three.js.
Design: "Fight Night / Home Crowd" — black & white first, with small touches of team red (`#E5322D`) and Pakistan green (`#23A55A`).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # what Vercel runs on every push
```

## Where things live

| What | Where |
| --- | --- |
| Text, names, results, sponsors | `data/*.ts` (`site`, `robots`, `team`, `awards`, `sponsors`, `media`) |
| Photos and videos | `public/media/…` (`hero`, `reels`, `photos`, `robots`, `team`, `sponsors`) |
| 3D model | `public/models/megabyte-v2.glb` (set per robot in `data/robots.ts` → `model`) |
| Fonts (self-hosted) | `app/fonts` — Anton, Instrument Serif, Instrument Sans |
| Colours, buttons, shared styles | `tailwind.config.js`, `app/globals.css` |
| Pages | `app/page.tsx` (home), `app/robots`, `app/competitions`, `app/awards`, `app/team`, `app/sponsors` |
| Sections / components | `components/home`, `components/site`, `components/robots`, `components/fx` (particles, grain) |

### Common edits

- **Replace the home hero video:** there are two files in `public/media/hero/`:
  `hero-reel.mp4` (desktop/tablet — three vertical clips side by side, 1636×960) and
  `hero-reel-mobile.mp4` (phones — one vertical clip, 540×960). Keep the same names, H.264, no audio.
  Start each on a frame where Megabyte is clearly visible, and replace the matching `.jpg` with that first frame.
- **Hero try-out (old site videos):** `data/site.ts` → `heroPanels` plays `public/videos/video1–3.mp4` side by side on
  desktop/tablet. Set `heroPanels` to `null` to switch back to `hero-reel.mp4`. (While it's on, keep `public/videos`.)
- **Season reel:** `public/media/reels/season-reel.mp4` — a vertical reel shown whole, with sound.
- **Team photo ("Built by friends"):** `data/site.ts` → `teamBanner` (shown uncropped; set `width`/`height`).
- **Album / trophy wall photos:** `data/media.ts` → `album` and `data/awards.ts` → `trophyWall`.
  Both are shown uncropped, so set each photo's `width`/`height` in pixels.
- **Swap or add a clip (knockouts, crowd, journey, pit):** every short video is listed in `data/media.ts` → `clips`,
  with a comment saying which page and section uses it. Drop the new file in `public/media/reels/`, change `src`/`poster`.
  Vertical clips: 540×960, H.264. Add `sound: true` if the file keeps its audio — it then gets a "Sound on" button.
- **Fix a result or add a title:** `data/awards.ts`.
- **Update a robot's specs or record:** `data/robots.ts`.
- **Change a team member's photo or bio:** `data/team.ts` + `public/media/team/`.
- **Add a sponsor logo:** put a white, transparent PNG in `public/media/sponsors/` and set `logo` in `data/sponsors.ts`.
- **Placeholders** are written in `[brackets]` — search for `[` in `data/` and `components/` to find them.

### Colour

Team photos, robots and fight footage are shown in their original colour.

## Old files

`components/Navbar.tsx`, `Footer.tsx`, `Modelviewer.tsx`, `ParticlesBackground.tsx`, `Milestonetimeline.tsx`,
`hooks/useScrollReveal.ts`, and `public/images` are no longer used by the new design and can be deleted
(the old videos have been re-cut into `public/media/reels/journey-*.mp4` and `slowmo-hit.mp4`).
Also unused now: `public/media/reels/fight.*`, `fight-red.*`, `hit-red.*`, `cage.*`, `arena.*`.

## Deploying to Hostinger (static files)

The site is a static export (`next.config.js` → `output: 'export'`).

1. `npm install` (first time only), then `npm run build` — this creates the `out/` folder.
2. In Hostinger hPanel → File Manager → `public_html`, delete the old files and upload **everything inside `out/`**
   (including the hidden `.htaccess`). Or zip `out/`'s contents, upload the zip, and extract it in `public_html`.
3. Visit the domain. Re-run step 1–2 whenever you change content.

Vercel still works too — it detects the static export automatically.
