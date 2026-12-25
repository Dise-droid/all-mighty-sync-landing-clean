// Local check: every discipline floor. node shot-disciplines.mjs <outdir>
import puppeteer from "puppeteer-core";
const out = process.argv[2], wait = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
p.on("console", (e) => ["error", "warn"].includes(e.type()) && console.log(e.type(), e.text()));
await p.goto("http://localhost:4174/", { waitUntil: "load" });
await p.click("[data-lang=en]"); await wait(2500);
await p.evaluate(() => { const r = document.getElementById("disciplines").getBoundingClientRect(); scrollTo({ top: r.top + scrollY + 60, behavior: "instant" }); });
await wait(1500);
for (const d of await p.$$eval("#disc li", (l) => l.map((x) => x.dataset.d))) {
  await p.evaluate((d) => document.querySelector(`#disc [data-d=${d}] button`).click(), d);
  await wait(1900);
  await p.screenshot({ path: `${out}/disc-${d}.png` });
}
await b.close();
