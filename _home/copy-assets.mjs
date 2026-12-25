// Copies ONLY the pack files the page uses from ../assets-src to public/home-media.
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const LANGS = ["en", "bs", "de"];
const SCREENS = ["parent/light/parent-home", "parent/light/payments-parent", "parent/light/attendance-parent", "parent/light/messages-inbox",
  "teacher/light/teacher-home", "teacher/light/attendance-class", "teacher/light/schedule-calendar", "teacher/light/teacher-classes", "teacher/light/formation-editor",
  "student/light/portfolio-dance", "student/light/student-home", "admin/light/terminology", "admin/light/branding"];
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
