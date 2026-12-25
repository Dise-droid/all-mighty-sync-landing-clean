// Local check: one screenshot per section. node shot.mjs <outdir> [lang] [d|m]
import puppeteer from "puppeteer-core";
const [out, lang = "en", only] = process.argv.slice(2);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu"] });
for (const [n, w, h, m] of [["d", 1440, 900, false], ["m", 390, 844, true]]) {
  if (only && only !== n) continue;
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: m ? 2 : 1, isMobile: m, hasTouch: m });
  p.on("console", (e) => ["error", "warn"].includes(e.type()) && console.log(n, e.type(), e.text()));
  p.on("pageerror", (e) => console.log(n, "PAGEERROR", e.message));
  p.on("response", (r) => r.status() >= 400 && console.log(n, r.status(), r.url()));
  await p.goto("http://localhost:4174/", { waitUntil: "load" });
  await p.click(`[data-lang=${lang}]`);
  await wait(3000);
  await p.screenshot({ path: `${out}/${n}00.png` });
  if (await p.$eval("#consent-banner", (e) => !e.hidden)) await p.click("#consent-reject"); // the visitor's own choice, through the banner
  const beats = await p.evaluate(() => document.querySelectorAll(".beat").length);
  for (let i = 1; i < beats; i++) {
    await p.evaluate((i) => { const r = document.querySelectorAll(".beat")[i].getBoundingClientRect(); scrollTo({ top: r.top + scrollY - innerHeight * 0.1 + Math.max(0, r.height - innerHeight * 1.4) * 0.5, behavior: "instant" }); }, i);
    await wait(1500);
    await p.screenshot({ path: `${out}/${n}${String(i).padStart(2, "0")}.png` });
  }
  for (const [k, s] of [["x1", "#get-started-section"], ["x2", "#compare"], ["x3", "#faq-section"], ["x4", "#contact-section"], ["x5", "footer"]]) {
    await p.evaluate((s) => document.querySelector(s).scrollIntoView({ behavior: "instant" }), s);
    await wait(500);
    await p.screenshot({ path: `${out}/${n}${k}.png` });
  }
  console.log(n, "overflowX", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), await p.evaluate(() => document.documentElement.className));
  await p.close();
}
await b.close();
process.exit();
