# Website

Source of the homepage and all other pages.

- `npm install` once, then `npm run release` builds and writes `index.html`, every `<page>/index.html`, `404.html`, `llms.txt`, `.well-known/`, `home-assets/` and `home-media/` to the repo root.
- For AI assistants: `pages/guide.md` holds the facts they are told. The build turns it into `llms.txt`, `.well-known/ard.json` and the skill in `.well-known/agent-skills/` (`../_config.yml` makes GitHub Pages publish that folder). Every page is also written as Markdown (`markdown.mjs`): `/index.md`, `/<page>.md` and `/<page>/llms.txt`; `schema.jsonl` collects the structured data of all pages. `src/tools.js` lets an assistant in the browser list pages, read the answers and fill in the contact form, never send it. `node check-agents.mjs` tests all of this and the 404 page.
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

## The hidden basketball game

Disciplines section, "Basketball": the ball can be picked up and flicked at the right-hand hoop. The first basket starts the clock; 6 points (3 baskets) in 20 seconds win a code for 1 free month.

- `src/hoops.js` is the game (`WIN`, `ROUND`, `POINTS` at the top; the texts in `copy.js` name the same numbers). `src/prize.js` is the scoreboard and the code, which then appears in the contact form.
- Codes come from the app's database (`codes-config.mjs`), at most 50 a day, and each works once: it is marked as used when the contact form is sent. AMS HQ > Free-month codes lists them.
- Try it without real codes: `CODES=test npm run build`. `npm run release` stops if the build uses the test project or the production database does not answer.
- `check-hoops.mjs <outdir>` plays it with mouse and finger; it never sends the form.
