// Copies ONLY the pack files the page uses from ../assets-src to public/home-media.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const LANGS = ["en", "bs", "de"];
const SCREENS = ["parent/light/parent-home", "parent/light/payments-parent", "parent/light/attendance-parent", "parent/light/messages-inbox",
  "teacher/light/teacher-home", "teacher/light/attendance-class", "teacher/light/schedule-calendar", "teacher/light/teacher-classes", "teacher/light/formation-editor",
  "student/light/portfolio-dance", "student/light/student-home", "admin/light/terminology", "admin/light/branding",
  // pack 2. Not used: portfolio-athletics (imitated), hq-schools (hq-dashboard shows the same schools)
  ...["football", "basketball", "volleyball", "handball", "futsal", "acting", "music", "martial", "swimming", "drawing", "programming", "breaking", "fitness"].map((d) => `student/light/portfolio-${d}`),
  ...["custom-test-language", "custom-test-tennis", "custom-test-gymnastics", "custom-test-tutoring", "disciplines-list", "incident-report", "excuse-letter"].map((s) => `admin/light/${s}`),
  ...["formation-football", "formation-basketball", "formation-volleyball", "formation-stage", "health-alerts", "checklist", "eurofit-group"].map((s) => `teacher/light/${s}`),
  "parent/light/health-safety", "th_admin/light/th-bracket", "th_admin/light/th-standings", "vh_admin/light/vh-bookings", "hq_admin/light/hq-dashboard"];
const VIDEOS = ["portfolio-dance", "formation-play", "parent-home"];
const put = (from, to) => cpSync(new URL(`../assets-src/${from}`, import.meta.url), new URL(`public/home-media/${to}`, import.meta.url));
rmSync(new URL("public", import.meta.url), { recursive: true, force: true });
for (const l of LANGS) {
  mkdirSync(new URL(`public/home-media/${l}`, import.meta.url), { recursive: true });
  for (const s of SCREENS) put(`screens/${l}/${s}.webp`, `${l}/${s.split("/").pop()}.webp`);
  put(`renders/${l}/hero-trio.webp`, `${l}/hero-trio.webp`);
  // phones get a smaller first image
  await sharp(fileURLToPath(new URL(`../assets-src/renders/${l}/hero-trio.webp`, import.meta.url))).resize(640).webp({ quality: 78 }).toFile(fileURLToPath(new URL(`public/home-media/${l}/hero-trio-640.webp`, import.meta.url)));
  cpSync(new URL(`src/badges/${l}`, import.meta.url), new URL(`public/home-media/${l}`, import.meta.url), { recursive: true }); // official store badges
  for (const v of VIDEOS) for (const e of ["webm", "mp4"]) put(`video/${l}/${v}.${e}`, `${l}/${v}.${e}`);
}
cpSync(new URL("src/early.js", import.meta.url), new URL("public/home-media/early.js", import.meta.url));
// Picture descriptions of the pack 2 screens, from the manifest: keys "alt.<screen>" in src/alts.js.
// The Bosnian portfolio lines are put into the right case, and football is "fudbal" as in the app and on the site.
const BS = { football: "fudbal", basketball: "košarku", volleyball: "odbojku", acting: "glumu", music: "muziku" };
const { screens } = JSON.parse(readFileSync(new URL("../assets-src/manifest.json", import.meta.url), "utf8")), alts = { en: {}, bs: {}, de: {} };
for (const s of screens) if (s.pack === 2 && s.lang === "en" && SCREENS.includes(`${s.role}/light/${s.screen}`)) for (const l of LANGS) {
  const d = l === "bs" && BS[s.screen.replace("portfolio-", "")];
  alts[l][`alt.${s.screen}`] = d ? `Portfolio polaznika za ${d}: rezultati sezone i pregled` : s.alt[l].replace("Nogometna", "Fudbalska");
}
writeFileSync(new URL("src/alts.js", import.meta.url), `// Written by copy-assets.mjs from assets-src/manifest.json. Do not edit.\nexport default ${JSON.stringify(alts, null, 1)};\n`);
