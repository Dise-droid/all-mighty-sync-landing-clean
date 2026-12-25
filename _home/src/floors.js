// Floor surfaces, drawn in code when first needed. The floor is 7.5 x 5 units.
import { CanvasTexture, SRGBColorSpace } from "three";
const W = 1536, H = 1024, LINE = "#fffdf5";

function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) / 2147483647); }
function planks(c, hue = 33, sat = 40, light = 66, rows = 22) {
  c.fillStyle = `hsl(${hue} ${sat}% ${light - 8}%)`; c.fillRect(0, 0, W, H);
  const r = rng(7), ph = H / rows;
  for (let j = 0; j < rows; j++) for (let x = -r() * 380; x < W; ) {
    const w = 290 + r() * 260;
    c.fillStyle = `hsl(${hue + r() * 4} ${sat + r() * 8}% ${light + r() * 7}%)`; c.fillRect(x, j * ph, w - 1.5, ph - 1.5); x += w;
  }
}
const fill = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, W, H); };
const pen = (c, w = 6, col = LINE) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); };
const ln = (c, ...p) => { c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); };
const circ = (c, x, y, r, a = 0, b = Math.PI * 2) => { c.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); c.arc(x, y, r, a, b); };

function studio(c) { // with the app's routine-editor grid, 12 x 8 m
  planks(c); pen(c, 1.5, "rgba(255,255,255,.4)");
  for (let i = 1; i < 12; i++) ln(c, (i * W) / 12, 0, (i * W) / 12, H);
  for (let j = 1; j < 8; j++) ln(c, 0, (j * H) / 8, W, (j * H) / 8);
  c.stroke(); pen(c, 4, "rgba(255,255,255,.85)"); ln(c, W / 2, 0, W / 2, H); ln(c, 0, H / 2, W, H / 2); c.stroke();
}
function pitch(c) {
  for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? "#5c9a62" : "#69a86d"; c.fillRect((i * W) / 12, 0, W / 12 + 1, H); }
  const m = 60, s = (W - 2 * m) / 105, py = H - 2 * m;
  const box = (d, w) => { const h = (w / 68) * py; c.rect(m, (H - h) / 2, d * s, h); c.rect(W - m - d * s, (H - h) / 2, d * s, h); };
  pen(c); c.rect(m, m, W - 2 * m, py); ln(c, W / 2, m, W / 2, H - m); circ(c, W / 2, H / 2, 9.15 * s); box(16.5, 40.3); box(5.5, 18.3);
  circ(c, m + 11 * s, H / 2, 9.15 * s, -0.93, 0.93); circ(c, W - m - 11 * s, H / 2, 9.15 * s, Math.PI - 0.93, Math.PI + 0.93); c.stroke();
  c.fillStyle = LINE; for (const x of [m + 11 * s, W / 2, W - m - 11 * s]) { c.beginPath(); c.arc(x, H / 2, 7, 0, 7); c.fill(); }
}
function basketball(c) {
  planks(c, 30, 48, 62); const m = 60, s = (W - 2 * m) / 28, y = H / 2;
  c.fillStyle = "#c96f1fcc"; c.fillRect(m, y - 2.45 * s, 5.8 * s, 4.9 * s); c.fillRect(W - m - 5.8 * s, y - 2.45 * s, 5.8 * s, 4.9 * s);
  pen(c); c.rect(m, m, W - 2 * m, H - 2 * m); ln(c, W / 2, m, W / 2, H - m); circ(c, W / 2, y, 1.8 * s);
  for (const d of [1, -1]) {
    const X = (v) => (d > 0 ? m + v * s : W - m - v * s), a = d > 0 ? 0 : Math.PI;
    ln(c, X(0), y - 2.45 * s, X(5.8), y - 2.45 * s, X(5.8), y + 2.45 * s, X(0), y + 2.45 * s);
    circ(c, X(5.8), y, 1.8 * s, a - Math.PI / 2, a + Math.PI / 2);
    circ(c, X(1.575), y, 6.75 * s, a - 1.35, a + 1.35);
    ln(c, X(0), y - 6.59 * s, X(3.05), y - 6.59 * s); ln(c, X(0), y + 6.59 * s, X(3.05), y + 6.59 * s);
  }
  c.stroke();
}
function volleyball(c) {
  fill(c, "#3d8f86"); const m = 150, h = (W - 2 * m) / 2; c.fillStyle = "#e39a4a"; c.fillRect(m, (H - h) / 2, W - 2 * m, h);
  pen(c, 7); c.rect(m, (H - h) / 2, W - 2 * m, h); for (const k of [0, -h / 3, h / 3]) ln(c, W / 2 + k, (H - h) / 2, W / 2 + k, (H + h) / 2); c.stroke();
}
function handball(c, floor = "#4f86b8", area = "#e2b04c") {
  fill(c, floor); const m = 60, s = (W - 2 * m) / 40, y = H / 2;
  const D = (X, d, r) => { const a = d > 0 ? 0 : Math.PI, g = 1.5 * s; c.moveTo(X, y - g - r * s); c.arc(X, y - g, r * s, -Math.PI / 2, a, d < 0); c.lineTo(X + d * r * s, y + g); c.arc(X, y + g, r * s, a, Math.PI / 2, d < 0); };
  c.fillStyle = area; for (const [X, d] of [[m, 1], [W - m, -1]]) { c.beginPath(); D(X, d, 6); c.fill(); }
  pen(c); c.rect(m, m, W - 2 * m, H - 2 * m); ln(c, W / 2, m, W / 2, H - m); D(m, 1, 6); D(W - m, -1, 6); c.stroke();
  c.setLineDash([22, 18]); pen(c, 5); D(m, 1, 9); D(W - m, -1, 9); c.stroke(); c.setLineDash([]);
}
function futsal(c) { planks(c, 28, 44, 58); const m = 60, s = (W - 2 * m) / 40, y = H / 2;
  pen(c); c.rect(m, m, W - 2 * m, H - 2 * m); ln(c, W / 2, m, W / 2, H - m); circ(c, W / 2, y, 3 * s);
  for (const [X, d] of [[m, 1], [W - m, -1]]) { const a = d > 0 ? 0 : Math.PI, g = 1.5 * s; c.moveTo(X, y - g - 6 * s); c.arc(X, y - g, 6 * s, -Math.PI / 2, a, d < 0); c.lineTo(X + d * 6 * s, y + g); c.arc(X, y + g, 6 * s, a, Math.PI / 2, d < 0); }
  c.stroke(); c.fillStyle = LINE; for (const x of [m + 6 * s, m + 10 * s, W - m - 6 * s, W - m - 10 * s, W / 2]) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } }
function tennis(c) {
  fill(c, "#b9603a"); const r = rng(3); for (let i = 0; i < 5000; i++) { c.fillStyle = r() > 0.5 ? "#ffffff0a" : "#0000000a"; c.fillRect(r() * W, r() * H, 5, 3); }
  const m = 130, s = (W - 2 * m) / 23.77, y = H / 2, a = 5.485 * s * 1.25, b = 4.115 * s * 1.25;
  pen(c, 7); c.rect(m, y - a, W - 2 * m, 2 * a); ln(c, m, y - b, W - m, y - b); ln(c, m, y + b, W - m, y + b);
  for (const k of [-6.4 * s, 6.4 * s]) ln(c, W / 2 + k, y - b, W / 2 + k, y + b); ln(c, W / 2 - 6.4 * s, y, W / 2 + 6.4 * s, y); c.stroke();
}
function stage(c) { planks(c, 22, 34, 46, 16); pen(c, 3, "#fffdf566"); for (const [x, y] of [[0.36, 0.62], [0.5, 0.5], [0.64, 0.62], [0.78, 0.5]]) ln(c, x * W - 12, y * H, x * W + 12, y * H, x * W, y * H, x * W, y * H - 12, x * W, y * H + 12); c.stroke(); }
function music(c) {
  planks(c, 28, 42, 60); c.save(); c.translate(W * 0.6, H * 0.56); c.scale(1.25, 1);
  for (const [r, k] of [[330, "#2D2D8C"], [300, "#f3e3c4"], [285, "#2D2D8C"], [190, "#E88E24"], [172, "#2D2D8C"], [80, "#f3e3c4"]]) { c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = k; c.fill(); } c.restore();
}
function martial(c) {
  const n = 12, k = 8; for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { c.fillStyle = i < 2 || j < 1 || i > n - 3 || j > k - 2 ? "#c9473c" : "#ecc65a"; c.fillRect((i * W) / n, (j * H) / k, W / n - 3, H / k - 3); }
}
function swimming(c) {
  fill(c, "#3fa9c9"); const r = rng(5); pen(c, 3, "#ffffff40"); for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * H; c.moveTo(x, y); c.quadraticCurveTo(x + 18, y - 9, x + 38 + r() * 20, y); } c.stroke();
  pen(c, 16, "#1f5f86aa"); for (let i = 0; i < 6; i++) { const y = ((i + 0.5) * H) / 6; ln(c, 90, y, W - 90, y); ln(c, 90, y - 26, 90, y + 26); ln(c, W - 90, y - 26, W - 90, y + 26); } c.stroke();
}
function athletics(c) {
  fill(c, "#c4553c"); const R = H / 2 - 40, x0 = H / 2 + 10, x1 = W - H / 2 - 10, oval = (r) => { c.moveTo(x0, H / 2 - r); c.lineTo(x1, H / 2 - r); c.arc(x1, H / 2, r, -Math.PI / 2, Math.PI / 2); c.lineTo(x0, H / 2 + r); c.arc(x0, H / 2, r, Math.PI / 2, Math.PI * 1.5); };
  c.fillStyle = "#69a86d"; c.beginPath(); oval(R - 6 * 42); c.fill(); pen(c, 5); for (let i = 0; i <= 6; i++) oval(R - i * 42); ln(c, W / 2, H / 2 + R, W / 2, H / 2 + R - 252); c.stroke();
}
function breaking(c) { planks(c, 30, 18, 40, 14); c.save(); c.translate(W * 0.6, H * 0.55); c.fillStyle = "#20201f"; c.beginPath(); c.arc(0, 0, 370, 0, 7); c.fill(); pen(c, 12, "#E88E24"); c.arc(0, 0, 352, 0, 7); c.stroke(); pen(c, 5, "#ffffff66"); c.arc(0, 0, 215, 0, 7); c.stroke(); c.restore(); }
function fitness(c) { fill(c, "#4a4d52"); const r = rng(9); for (let i = 0; i < 9000; i++) { c.fillStyle = ["#6a6e75", "#3c3e42", "#E88E2455"][Math.floor(r() * 3)]; c.fillRect(r() * W, r() * H, 3, 3); } pen(c, 3, "#2f3134"); for (let i = 1; i < 6; i++) ln(c, (i * W) / 6, 0, (i * W) / 6, H); for (let i = 1; i < 4; i++) ln(c, 0, (i * H) / 4, W, (i * H) / 4); c.stroke(); }
function drawing(c) {
  fill(c, "#f4ead6"); const r = rng(21), cols = ["#E88E24", "#2D2D8C", "#4CAF82", "#E84A5F", "#4A90D9", "#7B7BD6"];
  for (let i = 0; i < 90; i++) { c.fillStyle = cols[Math.floor(r() * 6)] + "cc"; const x = r() * W, y = r() * H, s = 4 + r() ** 4 * 60; c.beginPath(); c.arc(x, y, s, 0, 7); for (let k = 0; k < 5; k++) { const a = r() * 7, d = s * (1.2 + r()); c.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, s * 0.2, 0, 7); } c.fill(); }
}
function programming(c) { fill(c, "#23234f"); pen(c, 2, "#ffffff22"); for (let i = 1; i < 24; i++) ln(c, (i * W) / 24, 0, (i * W) / 24, H); for (let i = 1; i < 16; i++) ln(c, 0, (i * H) / 16, W, (i * H) / 16); c.stroke();
  c.fillStyle = "#E88E24"; const u = W / 24; for (const [x, y] of [[3, 12], [4, 12], [5, 12], [5, 13], [6, 13], [7, 13], [8, 13], [8, 12], [8, 11], [9, 11], [10, 11], [11, 11], [11, 12], [12, 12], [13, 12], [14, 12]]) c.fillRect(x * u + 4, y * u + 4, u - 8, u - 8); c.fillStyle = "#4CAF82"; c.fillRect(15 * u + 4, 12 * u + 4, u - 8, u - 8); }
function calendar(c) { // December 2026, as on the phone: weeks start on Sunday, the 1st is a Tuesday
  fill(c, "#fffdf6"); const cw = W / 7, ch = H / 5; c.fillStyle = "#E88E24"; c.beginPath(); c.roundRect(4 * cw + 12, 3 * ch + 12, cw - 24, ch - 24, 26); c.fill();
  pen(c, 3, "#e3d6bd"); for (let i = 1; i < 7; i++) ln(c, i * cw, 0, i * cw, H); for (let j = 1; j < 5; j++) ln(c, 0, j * ch, W, j * ch); c.stroke();
  c.font = "700 58px 'Inter Variable',sans-serif"; c.textBaseline = "top"; for (let d = 1; d <= 31; d++) { const k = d + 1; c.fillStyle = d === 24 ? "#fff" : "#1A1A1A"; c.fillText(d, (k % 7) * cw + 26, Math.floor(k / 7) * ch + 26); }
}
function clip(c, x, y, w, h, draw) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); draw(c); c.restore(); }
function split(c) { clip(c, 0, 0, W / 2, H, studio); clip(c, W / 2, 0, W / 2, H, pitch); fill2(c, W / 2 - 4, 0, 8, H); }
function quad(c) { clip(c, 0, 0, W / 2, H / 2, studio); clip(c, W / 2, 0, W / 2, H / 2, pitch); clip(c, 0, H / 2, W / 2, H / 2, basketball); clip(c, W / 2, H / 2, W / 2, H / 2, swimming); fill2(c, W / 2 - 9, 0, 18, H); fill2(c, 0, H / 2 - 9, W, 18); }
const fill2 = (c, ...r) => { c.fillStyle = "#fff6e2"; c.fillRect(...r); };
function plain(c) { fill(c, "#f7ecd6"); pen(c, 2, "#ffffffb0"); for (let i = 1; i < 12; i++) ln(c, (i * W) / 12, 0, (i * W) / 12, H); for (let j = 1; j < 8; j++) ln(c, 0, (j * H) / 8, W, (j * H) / 8); c.stroke(); }

function gym(c) { fill(c, "#3f74c9"); c.fillStyle = "#5a8edf"; c.fillRect(W * 0.09, H * 0.12, W * 0.82, H * 0.76); pen(c, 7, "#ffffffd0"); c.strokeRect(W * 0.09, H * 0.12, W * 0.82, H * 0.76); c.stroke(); }
function carpet(c) { fill(c, "#e9dcc2"); const cols = ["#dccaa6", "#efe4cd", "#e3d2b0"]; for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { c.fillStyle = cols[(i * 2 + j) % 3]; c.fillRect((i * W) / 12, (j * H) / 8, W / 12 - 3, H / 8 - 3); } }

const DRAW = { gym, carpet, split, studio, pitch, calendar, stage, quad, plain, basketball, volleyball, handball, futsal, tennis, music, martial, swimming, athletics, breaking, fitness, drawing, programming };
export function createFloors(renderer) {
  const made = {}, aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return (name) => (made[name] ??= (() => {
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H; DRAW[name](cv.getContext("2d"));
    const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = aniso; renderer.initTexture(t); return t;
  })());
}
