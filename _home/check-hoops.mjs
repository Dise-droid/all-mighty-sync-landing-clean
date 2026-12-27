// Local check of the hidden basketball game, with real mouse and finger flicks. PORT=4180 node check-hoops.mjs <outdir>
// The contact form is submitted too, but the request is caught here and never sent.
// Build with CODES=test first: every run takes three codes from the database.
import puppeteer from "puppeteer-core";
const out = process.argv[2], url = `http://localhost:${process.env.PORT || 4174}/`, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu"] });
for (const [n, w, h, m, lang] of [["d", 1440, 900, false, "en"], ["m", 390, 844, true, "bs"], ["w", 360, 640, true, "de"]]) {
  const p = await (await b.createBrowserContext()).newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: m ? 2 : 1, isMobile: m, hasTouch: m });
  p.on("console", (e) => ["error", "warn"].includes(e.type()) && console.log(n, e.type(), e.text()));
  p.on("pageerror", (e) => console.log(n, "PAGEERROR", e.message));
  await p.setRequestInterception(true);
  let formDown = false, codesDown = false;
  p.on("request", (r) => { if (codesDown && r.url().includes("supabase")) return r.abort(); if (!r.url().includes("web3forms")) return r.continue(); if (r.method() === "POST") { const d = JSON.parse(r.postData()); delete d.access_key; console.log(n, "form would send", JSON.stringify(d)); } r.respond({ status: formDown ? 500 : 200, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, contentType: "application/json", body: "{}" }); });
  await p.goto(url, { waitUntil: "load" }); await p.click(`[data-lang=${lang}]`); await wait(3000);
  await p.evaluate(() => document.getElementById("consent-reject").click());
  console.log(n, "code field hidden before:", await p.$eval("#code-field", (e) => e.hidden && getComputedStyle(e).display === "none"));
  await p.evaluate(() => { const r = document.getElementById("disciplines").getBoundingClientRect(); scrollTo({ top: r.top + scrollY + 60, behavior: "instant" }); });
  await wait(1500); await p.evaluate(() => document.querySelector("#disc [data-d=basketball] button").click()); await wait(2500);
  await p.screenshot({ path: `${out}/${n}0.png` });
  const find = () => p.evaluate(() => [0, ...document.getElementById("scene").ballAt()]);
  const cdp = await p.createCDPSession();
  const flick = async (x, y, dx, dy, speed, hold = 0) => { const L = Math.hypot(dx, dy), N = 8, dist = m ? 90 : 130, T = (dist / speed) * 1000; const go = (t, X, Y) => m ? cdp.send("Input.dispatchTouchEvent", { type: { d: "touchStart", m: "touchMove", u: "touchEnd" }[t], touchPoints: t === "u" ? [] : [{ x: X, y: Y }] }) : cdp.send("Input.dispatchMouseEvent", { type: { d: "mousePressed", m: "mouseMoved", u: "mouseReleased" }[t], x: X, y: Y, button: "left", buttons: 1, clickCount: 1 });
    await go("d", x, y); const sent = [], t0 = performance.now(); let X = x, Y = y; for (let i = 1; i <= N; i++) { const due = t0 + (T * i) / N; if (due > performance.now()) await wait(due - performance.now()); X = x + (dx / L) * dist * (i / N); Y = y - (dy / L) * dist * (i / N); sent.push(go("m", X, Y)); } if (hold) await wait(hold); sent.push(go("u", X, Y)); await Promise.all(sent); };
  const state = () => p.evaluate(() => { const e = document.querySelector(".hoops"); return e.hidden ? "-" : e.innerText.replace(/\s+/g, " "); });
  const y0 = await p.evaluate(() => scrollY); let ball = await find(); console.log(n, "ball", ball.join());
  await flick(ball[1], ball[2], 1, 1.4, 900, 300); await wait(400); console.log(n, "carried and let go (must not score):", await state()); await wait(1800);
  await p.screenshot({ path: `${out}/${n}1-close.png` });
  ball = await find(); console.log(n, "ball close", ball.join());
  // one flick, frame by frame: the ball must never stand still or slide sideways on its way up
  await p.evaluate(() => { const s = document.getElementById("scene"); window.path = []; const f = () => { path.push([performance.now(), ...s.ballAt()]); if (path.length < 400) requestAnimationFrame(f); }; f(); });
  await flick(ball[1], ball[2], 1, 1.4, m ? 1150 : 1550); await wait(1100);
  console.log(n, "path", (await p.evaluate(() => path)).filter((a, i, l) => i && Math.hypot(a[1] - l[i - 1][1], a[2] - l[i - 1][2]) > 0).slice(0, 34).map((a, i, l) => i ? [a[0] - l[i - 1][0], a[1] - l[i - 1][1], l[i - 1][2] - a[2]].map(Math.round).join("/") : "").join(" "));
  await wait(1500);
  const shot = async (s) => { ball = await find(); await flick(ball[1], ball[2], 1, 1.4, s); };
  // lose on purpose: one basket, then nothing
  const good = m ? 1150 : 1550;
  for (let i = 0; i < 6 && !/\/6/.test(await state()); i++) { await shot(good); await wait(500); if (!i) await p.screenshot({ path: `${out}/${n}2-air.png` }); await wait(1500); console.log(n, "first basket try", i, await state()); }
  await p.screenshot({ path: `${out}/${n}3-round.png` }); await wait(19800); console.log(n, "after 20 s:", await state()); await p.screenshot({ path: `${out}/${n}4-lost.png` });
  // win
  for (let i = 0; i < 16 && !/HOOPS|…/.test(await state()); i++) { await shot(good * (0.92 + (i % 3) * 0.08)); await wait(1750); console.log(n, "shot", i, await state()); }
  await wait(2500); console.log(n, "won:", await state()); await p.screenshot({ path: `${out}/${n}5-won.png` });
  console.log(n, "page scrolled by", await p.evaluate((y) => scrollY - y, y0), "overflowX", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await p.evaluate(() => document.querySelector(".hoops .btn")?.click()); await wait(3500); await p.screenshot({ path: `${out}/${n}6-form.png` });
  const fill = async () => { for (const [k, t] of [["ime", "Test"], ["prezime", "Test"], ["email", "test@example.com"], ["poruka", "Test"]]) await p.$eval(`[name=${k}]`, (e, t) => (e.value = t), t); };
  const send = async (what) => { await fill(); await p.click("#contactForm button"); await wait(2500); console.log(n, what, "->", await p.$eval(".form-message", (e) => e.textContent), "| field:", await p.$eval("#code-field", (e) => (e.hidden ? "hidden" : e.querySelector("input").value))); };
  const mine = await p.evaluate(() => JSON.parse(localStorage.getItem("amsync-free-month"))); console.log(n, "saved", JSON.stringify(mine).replace(/"token":"[^"]+"/, '"token":"…"'));
  formDown = true; await send("form service down"); formDown = false; await send("pressed Send again"); await send("another message, no code");
  const as = async (m) => { await p.evaluate((m) => localStorage.setItem("amsync-free-month", JSON.stringify(m)), m); await p.reload({ waitUntil: "load" }); await wait(800); };
  await as({ ...mine, token: crypto.randomUUID() }); await send("same code, someone else");
  await p.screenshot({ path: `${out}/${n}7-used.png` });
  await p.$eval("[name=kod]", (e) => (e.value = "")); await send("code deleted");
  await as({ ...mine, code: "HOOPS-00000" }); await send("made-up code");
  codesDown = true; await as(mine); await send("database down"); codesDown = false;
  await p.goto(`${url}football-club-management-software/`, { waitUntil: "load" }); await wait(500); console.log(n, "football page form code:", await p.$eval("#code-field", (e) => !e.hidden && e.innerText + e.querySelector("input").value));
}
await b.close();
process.exit();
