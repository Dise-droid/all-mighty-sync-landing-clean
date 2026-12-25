# Homepage

Source of the homepage. The other pages still come from `build/`.

- `npm install` once, then `npm run release` builds and writes `index.html`, `home-assets/` and `home-media/` to the repo root.
- `npm run build`, then `npm run serve`, previews the whole site at http://localhost:4174 (add `?static` to see the version without 3D).
- Do not edit the root `index.html` by hand: it is overwritten. Edit `_home/index.html` (structure) and `src/copy.js` (text in EN, BS, DE).
- `copy-assets.mjs` lists the files taken from `assets-src/`, which must be present to build.
- `src/scene.js`: `BEATS` lists each scene (phone screen, floor, camera, props). Its order must match the `.beat` sections.
- The camera fits the floor and phone to any screen by itself. With "Reduce Motion" on, scenes change at once and nothing moves; `?static` shows the version without 3D.
- `src/floors.js`: floor surfaces. `src/props.js`: objects and which discipline uses them.
- `consent.min.js`, `script.min.js` and `ga-config.min.js` in `/js` are shared with the other pages.

The folder starts with `_` so GitHub Pages does not publish it.
