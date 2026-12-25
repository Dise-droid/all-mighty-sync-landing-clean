# Website

Source of the homepage and all other pages.

- `npm install` once, then `npm run release` builds and writes `index.html`, every `<page>/index.html`, `home-assets/` and `home-media/` to the repo root.
- `npm run build`, then `npm run serve`, previews the whole site at http://localhost:4174 (add `?static` to see the version without 3D).
- Do not edit the root `index.html` by hand: it is overwritten. Edit `_home/index.html` (structure) and `src/copy.js` (text in EN, BS, DE).
- `copy-assets.mjs` lists the files taken from `assets-src/`, which must be present to build.
- `src/scene.js`: `BEATS` lists each scene (phone screen, floor, camera, props). Its order must match the `.beat` sections.
- The camera fits the floor and phone to any screen by itself. The scenes move for everyone; with "Reduce Motion" on, without the extras (zoom between scenes, tilt, smooth wheel), and the pause button stops everything; `?static` shows the version without 3D.
- `src/floors.js`: floor surfaces. `src/props.js`: objects and which discipline uses them.
- `consent.min.js`, `script.min.js` and `ga-config.min.js` in `/js` are shared with the other pages.

The folder starts with `_` so GitHub Pages does not publish it.

## The other pages

- `pages/activities.js` (17 activity pages), `pages/platform.js` (6), `pages/about.js`, `pages/privacy.html`; texts used on many pages are in `pages/shared.js`. `make-pages.mjs` turns them into HTML. Menu, contact form and footer come from `index.html`.
- Claims must match the app. The platform pages were checked against the app repository (`0195dd53`, 24 Dec 2026). Not true, so never write it: end-to-end encryption, photos or videos in portfolios, check-out times, the student deciding about moving a portfolio.
- `check-pages.mjs` tests every page in every language (start `npm run serve` first); `shot-pages.mjs` takes screenshots.
- `../js/*.js` are the shared scripts (form, consent, analytics). After a change: `npx terser ../js/script.js --compress --mangle -o ../js/script.min.js`.
