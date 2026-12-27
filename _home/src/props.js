// Objects that stand on the floor. Simple shapes built in code, no downloaded models.
import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import flamePath from "./flame.js";

export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o });
export const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; o.position.set(x, y, z); return o; };
const box = (w, h, d, m, x, y, z, r = 0.02) => mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m, x, y, z);
const rod = (len, r, m, x, y, z) => mesh(new THREE.CylinderGeometry(r, r, len, 14), m, x, y, z);

export function roundedRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
export function flameGeometry(height, depth) {
  const { paths } = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${flamePath}"/></svg>`);
  const g = new THREE.ExtrudeGeometry(paths.flatMap((p) => p.toShapes()), { depth: 22, bevelSize: 1.6, bevelThickness: 2.5, bevelSegments: 3, curveSegments: 6 });
  g.computeBoundingBox(); const b = g.boundingBox, k = height / (b.max.y - b.min.y);
  g.translate(-(b.min.x + b.max.x) / 2, -b.max.y, -11); g.rotateX(Math.PI); g.scale(k, k, depth / 22);
  return g;
}
function drawn(w, h, draw) { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; }

// A marker, like the position pins in the app's routine editor
const pinG = new THREE.LatheGeometry([[0, 0], [0.03, 0.02], [0.13, 0.3], [0.17, 0.42], [0.165, 0.5], [0.12, 0.58], [0.05, 0.625], [0, 0.63]].map((p) => new THREE.Vector2(...p)), 28);
const pin = (color, x, z, s = 1) => { const m = mesh(pinG, mat(color, { roughness: 0.35 }), x, 0, z); m.scale.setScalar(s); return m; };

export const DISCIPLINES = { // floor and objects per discipline
  dance: ["studio", "mirrorL", "mirrorR", "barre", "dancers"], football: ["pitch", "goalL", "goalR", "ball"], basketball: ["basketball", "hoops", "bball"],
  volleyball: ["volleyball", "vnet", "vball"], acting: ["stage", "curtain", "masksteps"], music: ["music", "piano", "stand"], martial: ["martial", "bag"],
  swimming: ["swimming", "lanes"], athletics: ["athletics", "hurdles"], handball: ["handball", "goalL", "goalR", "hball"], futsal: ["futsal", "goalL", "goalR", "ball"],
  breaking: ["breaking", "speakers"], fitness: ["fitness", "weights"], drawing: ["drawing", "easel"], programming: ["programming", "laptop"], other: ["tennis", "tnet", "tball"],
};
export const STEPS = [0.18, 0.36, 0.6, 0.86, 1.18];
export const stepX = (i) => 1.42 + i * 0.34, stepZ = (i) => 0.55 - i * 0.12;

export function buildProps() {
  const P = {}, add = (n, ...o) => { P[n] = new THREE.Group(); P[n].add(...o.flat()); P[n].visible = false; };
  const cream = mat("#fffaf0"), white = mat("#ffffff", { roughness: 0.4 }), steel = mat("#e9e4d8", { metalness: 0.5, roughness: 0.35 }), dark = mat("#26231f", { roughness: 0.4 }), orange = mat("#E88E24"), indigo = mat("#2D2D8C"), timber = mat("#a8693a");
  const X = {}; // handles for animation

  const glass = new THREE.MeshBasicMaterial({ toneMapped: false, map: drawn(256, 332, (c) => {
    const g = c.createLinearGradient(0, 332, 256, 0); for (const [o, k] of [[0, "#c3d6db"], [0.38, "#d3e3e6"], [0.4, "#e9f3f3"], [0.56, "#e9f3f3"], [0.58, "#d6e5e8"], [0.68, "#d6e5e8"], [0.7, "#e4f0f0"], [1, "#d8e7ea"]]) g.addColorStop(o, k);
    c.fillStyle = g; c.fillRect(0, 0, 256, 332); }) });
  const mirror = (x) => [0, 1].flatMap((i) => [box(1.8, 2.3, 0.09, cream, x + i * 1.83, 1.15, -2.4, 0.03), new THREE.Mesh(new THREE.PlaneGeometry(1.68, 2.18).translate(x + i * 1.83, 1.15, -2.35), glass)]);
  add("mirrorL", mirror(-2.76)); add("mirrorR", mirror(0.93));
  add("barre", [0.82, 0.55].map((y) => { const b = rod(2.1, 0.035, timber, -3.1, y, 0.55); b.rotation.x = Math.PI / 2; return b; }), [-0.35, 1.45].map((z) => rod(0.9, 0.035, steel, -3.1, 0.45, z)));

  const net = (v, o = 0.75) => new THREE.LineSegments(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(v, 3)), new THREE.LineBasicMaterial({ color: "#fff", transparent: true, opacity: o }));
  const goal = (side) => {
    const g = new THREE.Group(), w = 1.15, h = 0.72, d = 0.42, v = [];
    for (const z of [-w / 2, w / 2]) g.add(rod(h, 0.03, white, 0, h / 2, z));
    const bar = rod(w + 0.06, 0.03, white, 0, h, 0); bar.rotation.x = Math.PI / 2; g.add(bar);
    for (let i = 0; i <= 12; i++) { const z = -w / 2 + (i * w) / 12; v.push(0, h, z, d * 0.45, h, z, d * 0.45, h, z, d, 0, z); }
    for (let i = 0; i <= 8; i++) { const y = (i * h) / 8, x = d - (d * 0.55 * i) / 8; v.push(x, y, -w / 2, x, y, w / 2, 0, y, -w / 2, x, y, -w / 2, 0, y, w / 2, x, y, w / 2); }
    g.add(net(v)); g.position.x = side * 3.44; g.scale.x = side; return g;
  };
  add("goalR", goal(1)); add("goalL", goal(-1));

  const sphere = (r, m, x, z) => mesh(new THREE.SphereGeometry(r, 28, 20), m, x, r, z);
  const ball = sphere(0.17, white, 1.75, 1.35), spots = new THREE.IcosahedronGeometry(0.17, 0).attributes.position, seen = new Set();
  for (let i = 0; i < spots.count; i++) {
    const p = new THREE.Vector3().fromBufferAttribute(spots, i), k = p.toArray().map((n) => n.toFixed(2)).join(); if (seen.has(k)) continue; seen.add(k);
    const s = new THREE.Mesh(new THREE.CircleGeometry(0.058, 5), dark); s.position.copy(p).multiplyScalar(1.004); s.lookAt(p.clone().multiplyScalar(2)); ball.add(s);
  }
  X.ball = ball; add("ball", ball);
  const seams = (o, r, m, set) => { for (const e of set) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 6, 40), m); t.rotation.set(...e); o.add(t); } return o; };
  add("bball", X.bball = seams(sphere(0.2, mat("#d9731f"), 1.2, 1.1), 0.2, dark, [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]]));
  add("vball", X.vball = seams(sphere(0.18, mat("#f6d14f"), 1.6, 1.2), 0.18, indigo, [[0.5, 0, 0], [0, 1, 0.6], [1.6, 0.5, 0]]));
  add("hball", sphere(0.14, mat("#E84A5F"), 1.6, 1.2));
  add("tball", sphere(0.1, mat("#d6e84a"), 1.9, 1.1), sphere(0.1, mat("#d6e84a"), 2.3, 1.45), sphere(0.1, mat("#d6e84a"), -0.4, 1.7));

  const hoop = (d) => { // hoops.js knows where the ring and the board are: change both together
    const g = new THREE.Group(), v = []; g.add(rod(1.7, 0.045, dark, 0, 0.85, 0), box(0.42, 0.06, 0.06, dark, 0.2, 1.66, 0), box(0.05, 0.62, 0.95, white, 0.42, 1.78, 0), box(0.06, 0.24, 0.32, orange, 0.425, 1.68, 0));
    const r = mesh(new THREE.TorusGeometry(0.21, 0.02, 8, 32), orange, 0.68, 1.58, 0); r.rotation.x = Math.PI / 2; g.add(r);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; for (const o of [0.5, -0.5]) v.push(0.68 + 0.21 * Math.cos(a), 1.57, 0.21 * Math.sin(a), 0.68 + 0.13 * Math.cos(a + o), 1.24, 0.13 * Math.sin(a + o)); }
    g.add(net(v, 0.9)); g.position.x = -d * 3.5; g.scale.x = d; return g; };
  add("hoops", hoop(1), hoop(-1));

  const courtNet = (w, y0, y1, h) => { const v = [], n = Math.round(w * 9); for (let i = 0; i <= n; i++) { const z = -w / 2 + (i * w) / n; v.push(0, y0, z, 0, y1, z); } for (let i = 0; i <= 5; i++) { const y = y0 + ((y1 - y0) * i) / 5; v.push(0, y, -w / 2, 0, y, w / 2); }
    return [net(v, 0.85), box(0.03, 0.07, w, white, 0, y1, 0, 0.01), rod(h, 0.045, steel, 0, h / 2, -w / 2 - 0.05), rod(h, 0.045, steel, 0, h / 2, w / 2 + 0.05)]; };
  add("vnet", courtNet(3.4, 0.85, 1.35, 1.42)); add("tnet", courtNet(3.7, 0.02, 0.5, 0.55));

  const cg = new THREE.PlaneGeometry(1.7, 3, 60, 1), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) cp.setZ(i, Math.sin(cp.getX(i) * 22) * 0.07); cg.computeVertexNormals();
  const velvet = mat("#2D2D8C", { side: THREE.DoubleSide, roughness: 0.8 }), pel = new THREE.PlaneGeometry(7.4, 0.5, 200, 1), pp = pel.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 16) * 0.06); pel.computeVertexNormals();
  add("curtain", [-2.85, -1.25, 1.25, 2.85].map((x) => mesh(cg, velvet, x, 1.5, -2.25)), mesh(pel, mat("#E88E24", { side: THREE.DoubleSide }), 0, 2.85, -2.12), box(7.5, 0.1, 0.12, timber, 0, 3.08, -2.2));
  X.cast = [[1.05, 1.5], [1.65, 0.7], [2.25, 1.5], [2.8, 0.7]].map(([x, z]) => pin("#fffaf0", x, z, 1.15)); add("cast", X.cast);
  add("masksteps", box(1.1, 0.3, 0.8, timber, 1.7, 0.15, -0.6), box(0.7, 0.6, 0.6, timber, 2.35, 0.3, -1), pin("#E88E24", 1.35, 1), pin("#fffaf0", 2, 0.7), (() => { const p = pin("#fffaf0", 2.35, -1); p.position.y = 0.6; return p; })());

  const keys = drawn(512, 48, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 512, 48); c.fillStyle = "#222"; for (let i = 0; i < 28; i++) { c.fillRect(i * 18.3, 0, 1.5, 48); if (![2, 6].includes(i % 7)) c.fillRect(i * 18.3 + 13, 0, 10, 29); } });
  add("piano", box(2, 1.35, 0.5, dark, 1.4, 0.675, -1.2, 0.03), box(1.95, 0.1, 0.42, dark, 1.4, 0.6, -0.8), new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.24).rotateX(-Math.PI / 2).translate(1.4, 0.656, -0.76), new THREE.MeshStandardMaterial({ map: keys })), rod(0.6, 0.04, dark, 0.52, 0.3, -0.65), rod(0.6, 0.04, dark, 2.28, 0.3, -0.65), box(0.8, 0.09, 0.36, timber, 1.4, 0.42, -0.05), rod(0.4, 0.03, dark, 1.1, 0.2, -0.05), rod(0.4, 0.03, dark, 1.7, 0.2, -0.05));
  const sheet = box(0.6, 0.42, 0.03, cream, 2.6, 0.98, 0.9); sheet.rotation.x = -0.35; add("stand", rod(0.9, 0.022, dark, 2.6, 0.45, 0.88), rod(0.03, 0.2, dark, 2.6, 0.02, 0.88), sheet);

  X.bag = new THREE.Group(); X.bag.position.set(1.9, 2.1, 0.2); X.bag.add(rod(0.5, 0.012, dark, 0, -0.25, 0), mesh(new THREE.CapsuleGeometry(0.24, 0.85, 6, 24), mat("#b3372d"), 0, -1.12, 0));
  add("bag", rod(2.2, 0.05, dark, 2.8, 1.1, 0.2), box(1.1, 0.08, 0.08, dark, 2.35, 2.16, 0.2), box(0.7, 0.05, 0.9, dark, 2.8, 0.025, 0.2), X.bag);
  const floats = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.045, 0.045, 0.09, 10).rotateZ(Math.PI / 2), mat("#fff"), 5 * 66), M = new THREE.Matrix4(), C = new THREE.Color();
  for (let i = 0; i < 5; i++) for (let j = 0; j < 66; j++) { floats.setMatrixAt(i * 66 + j, M.makeTranslation(-3.25 + j * 0.1, 0.035, ((i + 1) * 5) / 6 - 2.5)); floats.setColorAt(i * 66 + j, C.set(Math.floor(j / 4) % 2 ? "#fffaf0" : "#E84A5F")); }
  add("lanes", floats, [0, 1, 2, 3, 4, 5].flatMap((i) => { const z = ((i + 0.5) * 5) / 6 - 2.5, b = box(0.42, 0.09, 0.45, cream, 3.42, 0.34, z); b.rotation.z = 0.14; return [b, box(0.3, 0.3, 0.32, indigo, 3.48, 0.15, z)]; }));
  add("hurdles", [0.7, 1.5, 2.3].map((x, i) => { const g = new THREE.Group(); g.add(box(0.05, 0.13, 0.95, i % 2 ? orange : white, 0, 0.52, 0), rod(0.5, 0.02, dark, 0, 0.25, -0.42), rod(0.5, 0.02, dark, 0, 0.25, 0.42), box(0.34, 0.03, 0.04, dark, 0.13, 0.015, -0.42), box(0.34, 0.03, 0.04, dark, 0.13, 0.015, 0.42)); g.position.set(x, 0, 1.75); return g; }));
  const speaker = (x, z, ry) => { const g = new THREE.Group(); g.add(box(0.7, 1.25, 0.55, dark, 0, 0.625, 0, 0.04)); for (const [y, r] of [[0.42, 0.24], [0.94, 0.14]]) { const k = mesh(new THREE.CylinderGeometry(r, r * 0.8, 0.05, 28), mat("#55504a"), 0, y, 0.28); k.rotation.x = Math.PI / 2; const o = mesh(new THREE.SphereGeometry(r * 0.42, 16, 10), orange, 0, y, 0.28); g.add(k, o); } g.position.set(x, 0, z); g.rotation.y = ry; return g; };
  add("speakers", speaker(0.9, -1.9, 0.1), speaker(2.8, -1.6, -0.35));
  const bar = new THREE.Group(), long = rod(2.3, 0.03, steel, 0, 0, 0); long.rotation.z = Math.PI / 2; bar.add(long); for (const [x, r, m] of [[0.82, 0.38, orange], [0.93, 0.3, indigo], [1.02, 0.2, dark]]) for (const s of [-1, 1]) { const p = rod(0.09, r, m, s * x, 0, 0); p.rotation.z = Math.PI / 2; bar.add(p); } bar.position.set(1.7, 0.38, 0.9);
  const bell = (x, z, s, m) => { const b = sphere(0.2 * s, m, x, z), h = mesh(new THREE.TorusGeometry(0.12 * s, 0.032 * s, 8, 24), dark, 0, 0.22 * s, 0); b.add(h); return b; };
  add("weights", bar, bell(1.2, -0.5, 1, orange), bell(1.85, -0.7, 1.2, indigo), bell(2.6, -0.6, 1.45, dark));
  const art = drawn(256, 320, (c) => { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, 256, 320); for (const [k, x, y, r] of [["#7B7BD6", 90, 120, 62], ["#E88E24", 160, 150, 70], ["#4CAF82", 110, 220, 54]]) { c.fillStyle = k + "dd"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } });
  const eas = new THREE.Group(), leg = (x, r) => { const l = rod(2, 0.035, timber, x, 0.98, 0); l.rotation.z = r; return l; }, rear = rod(2, 0.035, timber, 0, 0.95, -0.3); rear.rotation.x = 0.3; const canvas = box(1.15, 1.4, 0.06, cream, 0, 1.22, 0.1); eas.add(leg(-0.35, -0.15), leg(0.35, 0.15), rear, box(1.1, 0.06, 0.16, timber, 0, 0.5, 0.1), canvas, new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.33).translate(0, 1.22, 0.135), new THREE.MeshStandardMaterial({ map: art, roughness: 0.9 }))); eas.position.set(1.7, 0, -0.3); eas.rotation.y = 0.1;
  add("easel", eas, ["#E88E24", "#2D2D8C", "#4CAF82", "#E84A5F"].map((k, i) => [rod(0.24, 0.13, cream, 1 + i * 0.36, 0.12, 1.25), rod(0.02, 0.115, mat(k), 1 + i * 0.36, 0.245, 1.25)]).flat());
  const code = drawn(400, 256, (c) => { c.fillStyle = "#17171f"; c.fillRect(0, 0, 400, 256); const L = [[0, 90, "#7B7BD6"], [1, 150, "#E88E24"], [2, 110, "#4CAF82"], [2, 180, "#fffaf0"], [1, 70, "#E88E24"], [0, 40, "#7B7BD6"]]; L.forEach(([i, w, k], n) => { c.fillStyle = k; c.beginPath(); c.roundRect(34 + i * 30, 32 + n * 33, w, 13, 6); c.fill(); }); });
  const lap = new THREE.Group(), lid = new THREE.Group(); lid.add(box(1.9, 1.22, 0.05, steel, 0, 0.61, 0), new THREE.Mesh(new THREE.PlaneGeometry(1.78, 1.1).translate(0, 0.61, 0.03), new THREE.MeshBasicMaterial({ map: code, toneMapped: false }))); lid.position.set(0, 0.07, -0.6); lid.rotation.x = -0.25; lap.add(box(1.9, 0.08, 1.25, steel, 0, 0.04, 0), box(1.65, 0.01, 0.6, dark, 0, 0.083, -0.18, 0.004), lid); lap.position.set(1.7, 0, 0); lap.rotation.y = 0.12; add("laptop", lap);

  // Contemporary Teens as on the attendance screen: 6 present, 1 late
  add("klass", [[1.35, 1.6], [1.95, 1.05], [2.5, 1.6], [1.5, 0.4], [2.2, 0.1], [2.75, 0.65], [1.8, -0.75]].map(([x, z], i) => pin(i === 3 ? "#E8744A" : "#4CAF82", x, z)));
  // The calendar screen: orange classes on Mon and Wed, violet ones on Tue and Thu; the 7th and 8th are left out, they would stand in front of the phone
  const days = []; for (let d = 1; d <= 31; d++) { const k = d + 1, w = k % 7, r = Math.floor(k / 7); if (w >= 1 && w <= 4 && d !== 7 && d !== 8) days.push(pin(w % 2 ? "#E88E24" : "#8B5CF6", ((w + 0.68) * 7.5) / 7 - 3.75, r + 0.62 - 2.5, d === 24 ? 1.25 : 0.72)); }
  add("days", days);
  const climber = pin("#E88E24", stepX(0), stepZ(0)); X.climber = climber;
  add("steps", STEPS.map((h, i) => box(0.35, h, 0.6, i === 4 ? indigo : mat("#fff6e2"), stepX(i), h / 2, stepZ(i), 0.025)), climber);
  add("siblings", pin("#E88E24", -1.75, 1.35, 1.25), pin("#7B7BD6", 1.75, 1.2, 1.25)); // Lana and Adem, the two children on the payment
  const cone = (x, z) => mesh(new THREE.ConeGeometry(0.1, 0.24, 20), orange, x, 0.12, z);
  add("training", cone(1.15, 1.95), cone(1.85, 1.95), cone(2.55, 1.95), cone(3.2, 1.95), pin("#E88E24", 1.5, 0.75), pin("#fffaf0", 2.1, -0.6), pin("#fffaf0", 2.6, 0.5), pin("#fffaf0", 1.4, -1.3), pin("#2D2D8C", 2.3, 1.45)); // orange: Adem, indigo: the coach
  X.dancers = [0, 1, 2, 3, 4].map((i) => pin(i % 2 ? "#dc2f2f" : "#2563eb", 0, 0)); add("dancers", X.dancers);
  X.traveller = pin("#E88E24", 1.8, 1.25, 1.3); add("travel", X.traveller);

  X.flameMesh = mesh(flameGeometry(1.15, 0.24), mat("#E07C10", { emissive: "#e88400", emissiveIntensity: 0.3, roughness: 0.55, envMapIntensity: 0.4 }));
  X.glow = new THREE.PointLight("#ffb347", 0, 3); X.glow.position.set(0, 0.45, 0.75);
  const fg = new THREE.Group(); fg.add(X.flameMesh, X.glow); fg.position.set(-1.85, 0.02, 1.35); fg.rotation.y = -0.3; add("flame", fg);

  // The mess: chat bubbles, spreadsheets, paper lists. They fly into the phone as the reader scrolls.
  const bubbleShape = roundedRect(0.78, 0.44, 0.16); bubbleShape.moveTo(-0.3, -0.2);
  const bubbleG = new THREE.ExtrudeGeometry([bubbleShape, new THREE.Shape([[-0.27, -0.18], [-0.05, -0.18], [-0.3, -0.36]].map((p) => new THREE.Vector2(...p)))], { depth: 0.08, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 });
  const bubble = (k) => { const b = mesh(bubbleG, mat(k)); for (const x of [-0.18, 0, 0.18]) b.add(new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8).translate(x, 0, 0.1), k === "#fffaf0" ? dark : white)); return b; };
  const table = drawn(320, 224, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 320, 224); c.fillStyle = "#4CAF82"; c.fillRect(0, 0, 320, 34); c.strokeStyle = "#cfd8d2"; c.lineWidth = 2; for (let i = 1; i < 6; i++) c.strokeRect(-2, 34 + (i - 1) * 38, 324, 38); for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 224); c.stroke(); } c.fillStyle = "#8b938e"; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i * 3 + j * 5) % 4) c.fillRect(i * 64 + 10, 48 + j * 38, 20 + ((i * j * 7) % 26), 8); });
  const paper = drawn(200, 270, (c) => { c.fillStyle = "#fffdf4"; c.fillRect(0, 0, 200, 270); for (let i = 0; i < 8; i++) { c.strokeStyle = "#8a857a"; c.lineWidth = 3; c.strokeRect(18, 26 + i * 29, 14, 14); c.fillStyle = "#b8b2a5"; c.fillRect(44, 30 + i * 29, 70 + ((i * 37) % 70), 6); if (i % 3) { c.strokeStyle = "#E84A5F"; c.beginPath(); c.moveTo(19, 33 + i * 29); c.lineTo(25, 40 + i * 29); c.lineTo(38, 22 + i * 29); c.stroke(); } } });
  // --- for the other pages
  const stood = (o, x, z, ry = 0, k = 1) => { o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(k); return o; }, group = (...o) => { const g = new THREE.Group(); g.add(...o.flat()); return g; };
  add("talk", [["#4CAF82", 1.45, 1.35, -0.1, 1.5], ["#fffaf0", 2.55, 0.5, -0.25, 1.7], ["#7B7BD6", 1.5, -0.9, 0, 1.4]].map(([k, x, z, ry, s]) => { const b = bubble(k); b.position.y = 0.36; return stood(group(b), x, z, ry, s); }));
  const book = (k, y, ry, w = 1.1) => { const b = group(box(w, 0.17, 0.78, k, 0, 0, 0), box(w - 0.06, 0.12, 0.76, cream, 0.05, 0, 0.03, 0.005)); b.position.y = y; b.rotation.y = ry; return b; };
  add("books", stood(group(book(indigo, 0.09, 0.1), book(orange, 0.27, -0.15, 1), book(mat("#4CAF82"), 0.45, 0.2, 0.92)), 1.6, 0.9), stood(group(book(orange, 0.09, -0.4)), 2.75, 1.4), pin("#7B7BD6", 2.6, -0.3), pin("#E88E24", 1.5, -0.7));
  add("beam", box(2.5, 0.12, 0.2, timber, 1.75, 0.85, 0.7), [0.75, 2.75].flatMap((x) => [rod(0.8, 0.045, steel, x, 0.4, 0.7), box(0.12, 0.05, 0.9, steel, x, 0.025, 0.7)]), (() => { const p = pin("#E88E24", 1.9, 0.7); p.position.y = 0.91; return p; })(), box(1.5, 0.22, 0.9, orange, 1.9, 0.11, -0.9, 0.06));
  add("aid", box(1.45, 0.95, 0.55, mat("#fffdf8"), 1.75, 0.5, 0.8, 0.1), box(0.52, 0.17, 0.03, mat("#D6453D"), 1.75, 0.5, 1.08), box(0.17, 0.52, 0.03, mat("#D6453D"), 1.75, 0.5, 1.08), (() => { const h = mesh(new THREE.TorusGeometry(0.2, 0.04, 8, 24, Math.PI), dark, 1.75, 0.96, 0.8); return h; })(), pin("#E88E24", 2.85, 1.5), pin("#fffaf0", 2.8, 0));
  const list = drawn(300, 400, (c) => { c.fillStyle = "#fffdf6"; c.fillRect(0, 0, 300, 400); for (let i = 0; i < 6; i++) { const y = 46 + i * 58; c.fillStyle = i < 4 ? "#4CAF82" : "#d8cfbd"; c.beginPath(); c.roundRect(26, y, 34, 34, 8); c.fill(); if (i < 4) { c.strokeStyle = "#fff"; c.lineWidth = 5; c.beginPath(); c.moveTo(34, y + 18); c.lineTo(41, y + 25); c.lineTo(53, y + 10); c.stroke(); } c.fillStyle = "#b8b2a5"; c.fillRect(80, y + 12, 120 + ((i * 47) % 70), 10); } });
  add("clip", (() => { const g = group(box(1.25, 1.65, 0.07, timber, 0, 0.83, 0, 0.03), new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.42).translate(0, 0.78, 0.045), new THREE.MeshStandardMaterial({ map: list })), box(0.42, 0.13, 0.12, steel, 0, 1.6, 0.03)); g.rotation.x = -0.16; return stood(group(g), 1.75, 0.75, -0.22); })());
  add("podium", box(0.85, 0.75, 0.8, orange, 1.85, 0.375, 0.4), box(0.85, 0.5, 0.8, cream, 1, 0.25, 0.4), box(0.85, 0.34, 0.8, indigo, 2.7, 0.17, 0.4), [["#E88E24", 1.85, 0.75, 1.2], ["#4CAF82", 1, 0.5, 1], ["#7B7BD6", 2.7, 0.34, 1]].map(([k, x, y, s]) => { const p = pin(k, x, 0.4, s); p.position.y = y; return p; }));
  add("rooms", box(7.4, 0.62, 0.1, cream, 0, 0.31, 0), box(0.1, 0.62, 2.35, cream, 0, 0.31, -1.2), box(0.1, 0.62, 2.35, cream, 0, 0.31, 1.25), pin("#E88E24", 2.1, 1.3), pin("#4CAF82", 2.2, -1.2), pin("#7B7BD6", -2.4, -1.2));
  const house = (k, x, z, s) => { const roof = mesh(new THREE.ConeGeometry(0.68, 0.45, 4), k, 0, 0.93, 0); roof.rotation.y = Math.PI / 4; return stood(group(box(0.85, 0.72, 0.85, cream, 0, 0.36, 0), roof, box(0.2, 0.36, 0.03, k, 0, 0.18, 0.43, 0.005)), x, z, 0, s); };
  add("schools", house(orange, 1.9, -0.6, 1.35), house(indigo, 1.25, 1.25, 0.85), house(mat("#4CAF82"), 2.2, 1.45, 0.85), house(mat("#7B7BD6"), 3.05, 0.9, 0.85));

  const card = (w, h, map) => { const e = cream, f = new THREE.MeshStandardMaterial({ map, roughness: 0.9 }); return mesh(new THREE.BoxGeometry(w, h, 0.035), [e, e, e, e, f, f]); };
  const place = [[-2.7, 1.3, 1.3], [-1.9, 2.6, 0.9], [2.1, 3.4, 0.6], [2.9, 1.5, 1.2], [1.7, 0.9, 2], [-1.7, 0.6, 2], [-3, 2.75, 0.3], [2.7, 2.5, -0.7], [1.75, 2.2, 1.2], [-2.55, 3.85, 0.3], [3.2, 0.45, 0.2], [-3, 0.4, 0.2], [0.2, 0.45, 2.2], [3.1, 3.6, -0.2]];
  X.clutter = place.map((p, i) => { const o = i % 3 === 0 ? bubble(["#4CAF82", "#fffaf0", "#7B7BD6", "#E88E24", "#4CAF82"][i / 3]) : i % 3 === 1 ? card(0.95, 0.66, table) : card(0.6, 0.81, paper); o.userData = { p: new THREE.Vector3(...p), r: [Math.sin(i * 9) * 0.35, Math.sin(i * 5) * 0.5, Math.sin(i * 7) * 0.3], d: (i * 5) % 14 / 14 }; return o; });
  add("clutter", X.clutter);
  return { P, X };
}
