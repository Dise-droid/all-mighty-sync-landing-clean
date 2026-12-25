// Local check: a sheet per page (scenes + the plain sections). node shot-pages.mjs <outdir> <lang> <d|m> [slug ...]
import puppeteer from "puppeteer-core"; import sharp from "sharp"; import { readdirSync, existsSync } from "node:fs";
const [out, lang, dev, ...only] = process.argv.slice(2), m = dev === "m", wait = (t) => new Promise((r) => setTimeout(r, t));
const all = readdirSync("dist").filter((d) => existsSync(`dist/${d}/index.html`)), slugs = only.length ? only : all;
const [W, H, w] = m ? [390, 844, 260] : [1440, 900, 560], h = Math.round((w * H) / W);
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu"] });
for (const slug of slugs) {
  const p = await b.newPage(); await p.setViewport({ width: W, height: H, isMobile: m, hasTouch: m });
  p.on("pageerror", (e) => console.log(slug, "ERR", e.message)); p.on("console", (e) => ["error", "warn"].includes(e.type()) && console.log(slug, e.text())); p.on("response", (r) => r.status() >= 400 && console.log(slug, r.status(), r.url()));
  await p.goto(`http://localhost:4174/${slug}/`, { waitUntil: "load" });
  if (await p.$("#scene")) await p.waitForSelector("html.ready", { timeout: 20000 }).catch(() => console.log(slug, "3D NOT READY"));
  await p.click(`[data-lang=${lang}]`); await p.evaluate(() => { const c = document.getElementById("consent-reject"); if (c.offsetParent) c.click(); });
  const shots = [], snap = async () => shots.push(await sharp(await p.screenshot()).resize(w).toBuffer());
  const beats = await p.evaluate(() => document.querySelectorAll(".beat").length);
  for (let i = 0; i < Math.max(1, beats); i++) { if (i) await p.evaluate((i) => { const r = document.querySelectorAll(".beat")[i].getBoundingClientRect(); scrollTo({ top: r.top + scrollY - innerHeight * 0.1, behavior: "instant" }); }, i); await wait(i ? 1300 : 1700); await snap(); }
  for (const s of ["#plain", "#faq-section", "#contact-section"]) if (await p.$(s)) { await p.evaluate((s) => document.querySelector(s).scrollIntoView({ behavior: "instant" }), s); await wait(350); await snap(); }
  const over = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, [...document.querySelectorAll("[data-t]")].filter((e) => !e.textContent.trim()).length]);
  if (over[0] > 0 || over[1]) console.log(slug, "overflow/empty", over);
  await sharp({ create: { width: (w + 6) * shots.length, height: h, channels: 3, background: "#888" } }).composite(shots.map((s, i) => ({ input: s, left: i * (w + 6), top: 0 }))).png().toFile(`${out}/${slug}.png`);
  await p.close();
}
await b.close(); process.exit();
