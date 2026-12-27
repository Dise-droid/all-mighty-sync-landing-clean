// One set on a table: a floor that changes surface, and one phone standing on it.
// Each beat's scenery follows what is on the phone's screen or what the text names (see BEATS).
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createFloors } from "./floors.js";
import { createHoops } from "./hoops.js";
import { buildPhone } from "./phone.js";
import { pickScreen } from "./picks.js";
import { buildProps, mat, mesh, DISCIPLINES, STEPS, stepX, stepZ } from "./props.js";

gsap.registerPlugin(ScrollTrigger);

// HOME: order must match the .beat sections in index.html. The other pages bring their own list (pages/*.js).
// The camera distance is not listed: frame() backs off until the whole floor and phone fit the free space.
// yaw/pitch: camera orbit. look: its target. turn: phone yaw. px/pz: phone position. props: what stands on the floor.
const STAGE = { floor: "stage", props: ["curtain", "cast"], pitch: 0.2, look: [0.1, 1.85, 0], px: -0.8 };
const HOME = [
  // Lana's next class is Contemporary Teens, Adem's is Football U12: half studio, half pitch
  { screen: "parent-home", floor: "split", yaw: -0.42, pitch: 0.3, look: [0, 1.75, 0], turn: -0.3, px: 0, props: ["mirrorL", "barre", "goalR", "ball", "flame"] },
  // the mess flies in, and today's class in Studio A is what remains
  { screen: "teacher-home", floor: "studio", yaw: 0.02, pitch: 0.16, look: [0.1, 1.95, 0], turn: -0.1, props: ["mirrorL", "mirrorR", "clutter"] },
  // Contemporary Teens: 7 students, 6 present (green), 1 late (orange)
  { screen: "attendance-class", floor: "studio", yaw: 0.3, pitch: 0.24, look: [0.3, 1.9, 0], turn: 0.16, props: ["mirrorL", "mirrorR", "barre", "klass"] },
  // the month on the phone, laid out on the floor, with a marker on every day that has a class
  { screen: "schedule-calendar", floor: "calendar", yaw: 0.06, pitch: 0.55, look: [-0.25, 1.75, 0], turn: 0.1, px: -1.5, pz: -0.9, props: ["days"] },
  // one student's results over the season: one marker, rising steps
  { screen: "portfolio-dance", video: "portfolio-dance", floor: "studio", yaw: 0.08, pitch: 0.2, look: [0.25, 1.9, 0], turn: -0.16, props: ["mirrorL", "mirrorR", "steps"] },
  // one amount for two children: Lana (dance) and Adem (football)
  { screen: "payments-parent", floor: "split", yaw: 0.02, pitch: 0.4, look: [0.1, 1.7, 0], turn: -0.06, px: 0, props: ["mirrorL", "goalR", "siblings"] },
  // "Adem: Saturday training", from the coach
  { screen: "messages-inbox", floor: "pitch", yaw: 0.4, pitch: 0.36, look: [0.2, 1.8, 0], turn: 0.24, props: ["goalL", "goalR", "ball", "training"] },
  // the four roles are the cast on one stage; the spotlight moves to whoever is speaking
  { ...STAGE, screen: "terminology", yaw: 0.2, turn: 0.1, role: 0 },
  { ...STAGE, screen: "teacher-classes", yaw: 0.1, turn: 0.02, role: 1 },
  { ...STAGE, screen: "student-home", yaw: 0.24, turn: 0.14, role: 2 },
  { ...STAGE, screen: "attendance-parent", yaw: 0.12, turn: 0, role: 3 },
  // the visitor picks the scenery and the screen (picks.js): the routine player for dance, a portfolio for most others
  { screen: "formation-editor", video: "formation-play", yaw: 0.16, pitch: 0.32, look: [-0.35, 1.6, 0], turn: 0.12, px: -0.95, pz: -0.4, picker: true },
  // several organizations, one marker moving between them
  { screen: "parent-home", video: "parent-home", floor: "quad", yaw: -0.2, pitch: 0.46, look: [0.1, 1.6, 0], turn: -0.18, px: 0, props: ["travel"] },
  { screen: "branding", floor: "plain", yaw: -0.22, pitch: 0.24, look: [0.1, 1.9, 0], turn: -0.2, px: 0, brand: 1, props: ["flame"] },
  { screen: "teacher-home", floor: "plain", yaw: 0, pitch: 0.24, look: [0, 1.8, 0], turn: 0, px: 0, brand: 1, props: ["trio"] },
];
const BASE = { screen: "schedule-calendar", floor: "plain", yaw: 0.2, pitch: 0.28, look: [0.1, 1.8, 0], turn: 0.1, px: -0.45, pz: 0, brand: 0, props: [] };

const SET = 0.8; // size of the floor and props next to the phone
const { lerp, clamp } = THREE.MathUtils;
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const pop = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 1.9 * (t - 1) ** 3 + 0.9 * (t - 1) ** 2);
const breathe = () => new Promise((r) => setTimeout(r)); // let the page respond between heavy steps

export async function createScene(canvas, sections, plain, lang0, beats = HOME) {
  const BEATS = beats.map((b) => ({ ...BASE, ...b })), LAST = BEATS.length - 1;
  const PICKER = BEATS.findIndex((b) => b.picker), beatWith = (prop) => BEATS.findIndex((b) => b.props.includes(prop));
  if (sections.length !== BEATS.length) throw new Error("BEATS and .beat sections differ");
  const small = matchMedia("(max-width:820px)");
  // The scenes follow the reader's own scrolling, so they move for everyone. With "Reduce Motion" on, the extras are left out:
  // no zooming between scenes, no smoothed wheel, no tilt. The pause button (paused) stops all movement.
  const gentle = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  // the default shadows rely on hardware depth comparison, which left everything shaded in iPhone Safari
  if (small.matches) renderer.shadowMap.type = THREE.VSMShadowMap;
  await breathe();

  const world = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 1, 60);
  world.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const sun = new THREE.DirectionalLight("#fff0d6", 2.6);
  sun.position.set(-4, 8, 6); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small.matches ? 1024 : 2048); sun.shadow.radius = 5; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 22 });
  const sky = new THREE.HemisphereLight("#fff8ea", "#e8c79c", 0.7);
  const spot = new THREE.SpotLight("#ffdf9e", 0, 0, 0.17, 0.5, 0); spot.position.set(1.5, 7, 4);
  world.add(sun, sky, spot, spot.target);
  await breathe();

  const floorTex = createFloors(renderer);
  const baseM = mat("#fff6e2"), set = new THREE.Group();
  set.scale.setScalar(SET); world.add(set); set.add(mesh(new RoundedBoxGeometry(7.7, 0.34, 5.2, 4, 0.1), baseM, 0, -0.185, 0));
  const first = floorTex("split");
  const fu = { fa: { value: first }, fb: { value: first }, ft: { value: 0 }, fc: { value: new THREE.Vector2(0.5, 0.5) } };
  const floorM = new THREE.MeshStandardMaterial({ roughness: 0.75, map: first });
  floorM.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, fu);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform sampler2D fa, fb; uniform float ft; uniform vec2 fc;")
      // the new surface spreads out from under the phone
      .replace("#include <map_fragment>", `
        float fd = length((vMapUv - fc) * vec2(7.5, 5.)), fr = ft * 7.1, fk = 1. - smoothstep(fr - .03, fr, fd);
        float ring = (1. - smoothstep(0., .07, abs(fd - fr))) * step(.001, ft) * step(ft, .999);
        diffuseColor.rgb *= mix(mix(texture2D(fa, vMapUv).rgb, texture2D(fb, vMapUv).rgb, fk), vec3(1., .97, .88), ring);`);
  };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 5), floorM);
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.001; floor.receiveShadow = true;
  const table = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.13, color: "#7a4a12" }));
  table.rotation.x = -Math.PI / 2; table.position.y = -0.36; table.receiveShadow = true;
  set.add(floor); world.add(table);
  await breathe();

  const { stand, uniforms, metal } = buildPhone();
  world.add(stand);
  await breathe();
  const { P, X } = buildProps();
  // two more phones for the closing scene
  const side = [-1, 1].map((d) => {
    const p = buildPhone(metal);
    p.stand.position.set(d * 2.15, 0, 0.35); p.stand.rotation.set(-0.07, -d * 0.32, 0); p.stand.scale.setScalar(0.9);
    return p;
  });
  P.trio = new THREE.Group(); P.trio.add(...side.map((p) => p.stand));
  set.add(...Object.values(P)); world.add(P.trio);
  await breathe();

  // --- screens, per language: loaded as the reader gets near
  const loader = new THREE.TextureLoader();
  const blank = new THREE.DataTexture(new Uint8Array([254, 251, 240, 255]), 1, 1); blank.colorSpace = THREE.SRGBColorSpace; blank.needsUpdate = true;
  let tex = {}, current = null;
  const videos = {};
  function screen(name) {
    if (tex[name]) return tex[name];
    const l = current, e = (tex[name] = { t: blank });
    e.ready = loader.loadAsync(`/home-media/${l}/${name}.webp`).then((t) => {
      if (l !== current) return t.dispose();
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      renderer.initTexture(t); e.t = t;
    }).catch((err) => console.error(err));
    return e;
  }
  function dropVideo(k) { const v = videos[k]; v.el.pause(); v.el.removeAttribute("src"); v.el.load(); v.t.dispose(); delete videos[k]; }
  function setLang(l) {
    if (l === current) return Promise.resolve();
    Object.keys(videos).forEach(dropVideo);
    const old = tex; tex = {}; current = l;
    // keep showing the old language until the new screens arrive
    for (const k in old) { const o = old[k].t, e = screen(k); if (o !== blank) { e.t = o; e.ready.then(() => o.dispose()); } }
    return screen(BEATS[0].screen).ready;
  }
  function tendVideos(b) {
    BEATS.forEach((x, i) => {
      if (!x.video) return;
      if (paused) { videos[x.video]?.el.pause(); return; }
      const d = Math.abs(b - i), k = x.video;
      if (d < 0.9 && !videos[k]) {
        const el = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, preload: "auto" });
        el.src = `/home-media/${current}/${k}.${el.canPlayType('video/webm; codecs="vp9"') ? "webm" : "mp4"}`;
        const t = new THREE.VideoTexture(el); t.colorSpace = THREE.SRGBColorSpace;
        videos[k] = { el, t };
      }
      const v = videos[k];
      if (!v) return;
      if (d > 2) dropVideo(k);
      else if (d < 0.55 && v.el.paused) v.el.play().catch(() => {});
      else if (d >= 0.55 && !v.el.paused) v.el.pause();
    });
  }
  function screenTex(i, d = shownDisc) {
    if (i === PICKER && d !== "dance") return [screen(pickScreen(d)).t, 0];
    const v = d_video(i);
    return v ? [v.t, 1] : [screen(BEATS[i].screen).t, 0];
  }
  function d_video(i) { const v = videos[BEATS[i].video]; return v && v.el.readyState >= 2 && v.el.currentTime > 0 ? v : null; }

  // --- choices made by the visitor
  let disc = "dance", discFrom = "studio", discT = 1;
  let shownDisc = "dance", fromDisc = "dance", discS = 1; // the screen follows once its picture has loaded
  const amt = {}; for (const n in P) amt[n] = DISCIPLINES.dance.includes(n) ? 1 : 0;
  function setDiscipline(d) { if (d !== disc) { discFrom = DISCIPLINES[disc][0]; disc = d; discT = 0; if (d !== "dance") screen(pickScreen(d)); } }
  function dropPick(d) { // phones have little memory for pictures: keep only the one in use
    const n = pickScreen(d);
    if (d === "dance" || d === shownDisc || d === disc || !tex[n] || tex[n].t === blank) return;
    tex[n].t.dispose(); delete tex[n];
  }
  const accent = new THREE.Color("#E88E24"), shown = accent.clone(), tmp = new THREE.Color();
  const BLACK = new THREE.Color("#26231f"), CREAM = new THREE.Color("#fff6e2"), WHITE = new THREE.Color("#fff"), FLAME = new THREE.Color("#E07C10"), GLOW = new THREE.Color("#e88400"), ORANGE = new THREE.Color("#E88E24");
  const floorOf = (i) => (i === PICKER ? DISCIPLINES[disc][0] : BEATS[i].floor);
  const amount = (i, n) => (i === PICKER ? amt[n] : +BEATS[i].props.includes(n));

  // --- scroll: each section hands over to the next while it enters
  const lenis = new Lenis({ autoRaf: false, anchors: true, smoothWheel: !gentle.matches });
  const prog = sections.map(() => 0);
  sections.forEach((s, i) => {
    if (!i) return;
    const set = (t) => (prog[i] = t.progress);
    ScrollTrigger.create({ trigger: s, start: "top 95%", end: "top 15%", onUpdate: set, onRefresh: set });
  });
  lenis.on("scroll", ScrollTrigger.update);
  // 0..1 while a section is held on screen, after its scenery has settled
  const held = (i) => { const r = sections[i].getBoundingClientRect(), h = innerHeight; return clamp((h * 0.15 - r.top) / Math.max(1, r.height - h * 0.8), 0, 1); };

  const aim = { x: 0, y: 0 }, tilt = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; } }, { passive: true });
  // Android reports tilt without a prompt. iOS needs a permission dialog, so it is not asked for.
  if (typeof DeviceOrientationEvent !== "undefined" && !DeviceOrientationEvent.requestPermission)
    addEventListener("deviceorientation", (e) => { if (e.gamma != null) { aim.x = clamp(e.gamma / 60, -0.5, 0.5); aim.y = clamp((e.beta - 45) / 90, -0.5, 0.5); } }, { passive: true });

  // Zooming only stretches the picture the browser already has. So once a zoom settles, the canvas shrinks to the
  // part being looked at (plus a margin) and draws only that, at full sharpness.
  const stage = canvas.parentElement, vv = window.visualViewport;
  let W = 1, H = 1, quality = 1, zoom = 1, zoomTimer, resized = false;
  function resize() {
    W = stage.clientWidth || W; H = stage.clientHeight || H;
    place();
  }
  function place() {
    let x = 0, y = 0, w = W, h = H;
    if (zoom > 1) {
      const r = stage.getBoundingClientRect(), pad = 0.2; // a margin, for moving around while zoomed
      const clip = (from, size, max) => { const lo = clamp(Math.round(from - size * pad), 0, max - 1); return [lo, clamp(Math.round(from + size * (1 + pad)), lo + 1, max) - lo]; };
      [x, w] = clip(vv.offsetLeft - r.left, vv.width, W);
      [y, h] = clip(vv.offsetTop - r.top, vv.height, H);
    }
    const ratio = Math.min(devicePixelRatio, 2) * quality * zoom, key = [x, y, w, h, ratio, W, H].join();
    if (key === place.key) return;
    place.key = key;
    Object.assign(canvas.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
    renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
    camera.setViewOffset(W, H, x - (small.matches ? 0 : W * 0.215), y, w, h);
  }
  vv?.addEventListener("resize", () => {
    clearTimeout(zoomTimer);
    if (zoom > 1) { zoom = 1; resized = true; } // the whole picture while the fingers move
    zoomTimer = setTimeout(() => { zoom = vv.scale > 1.05 ? Math.min(vv.scale, 5) : 1; resized = true; }, 160);
  });
  new ResizeObserver(() => (resized = true)).observe(stage); resize();

  // dancers' places in the routine, as fractions of the floor (from the floor plan on the phone)
  const FORM = [[[0.21, 0.4], [0.38, 0.4], [0.5, 0.4], [0.62, 0.22], [0.79, 0.4]], [[0.5, 0.25], [0.17, 0.56], [0.71, 0.41], [0.29, 0.41], [0.83, 0.56]], [[0.35, 0.7], [0.5, 0.55], [0.65, 0.7], [0.4, 0.35], [0.62, 0.35]]];
  const QUADS = [[1.8, 1.25], [1.8, -1.1], [-1.9, -1.1], [-1.9, 1.3]];
  const look = new THREE.Vector3(), inPhone = new THREE.Vector3();
  let last = 0, flow = 0, close = 0;
  const inPicker = () => PICKER >= 0 && Math.abs(flow - PICKER) < 0.02;
  // the hidden basketball game (hoops.js): playable while the court is on show
  const game = PICKER < 0 ? null : createHoops({ canvas, camera, ball: X.bball, scale: SET, ready: () => !paused && disc === "basketball" && amt.bball === 1 && inPicker() });

  function frame(time) {
    const still = paused, sm = small.matches, k = SET;
    const dt = still ? 9 : Math.min(0.05, time - last); last = time;
    if (still) time = 0;
    if (still || gentle.matches) aim.x = aim.y = 0;
    // follow the scroll with a touch of weight, so a quick flick does not make the scenes jerk
    const sum = prog.reduce((a, b) => a + b, 0);
    flow = Math.abs(sum - flow) > 1.6 || Math.abs(sum - flow) < 0.0005 ? sum : flow + (sum - flow) * (1 - Math.exp(-dt * 14));
    const raw = still ? Math.round(sum) : flow, i = Math.min(Math.floor(raw), LAST), j = Math.min(i + 1, LAST), f = raw - i, t = ease(f);
    const A = BEATS[i], B = BEATS[j], at = (n) => lerp(A[n], B[n], t), soft = (r) => 1 - Math.exp(-dt * r);
    tilt.x += (aim.x - tilt.x) * soft(4); tilt.y += (aim.y - tilt.y) * soft(4);

    const yaw = at("yaw") + tilt.x * 0.14, pitch = at("pitch") + tilt.y * 0.06;
    look.set(...[0, 1, 2].map((n) => lerp(A.look[n], B.look[n], t)));
    look.x = 0; if (sm) look.y += 0.6;
    // Back off until everything fits: the floor's corners in the width (beside the text on wide screens),
    // its front edge above the bottom, the top of the phone below the menu bar.
    const v = Math.tan((camera.fov * Math.PI) / 360), m = v * camera.aspect * (sm ? 0.94 : 0.54), nav = 1 - 150 / H;
    const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
    let dist = 0;
    const fit = (x, y, z, up) => {
      const u = x * cy - z * sy, d = x * sy + z * cy, h = y * cp - d * sp; // right, towards the camera, up
      dist = Math.max(dist, d * cp + y * sp + Math.max(Math.abs(u) / m, Math.abs(h) / (v * up)));
    };
    for (const x of [-3.85 * k, 3.85 * k]) for (const z of [-2.6 * k, 2.6 * k]) fit(x, -0.3 - look.y, z, 0.95);
    fit(0, 4.6 - look.y, at("pz") * k, nav);
    if (!gentle.matches) dist += Math.sin(Math.PI * t) * 1.6; // a little further mid-change, so the whole floor is seen turning
    close += ((game?.playing() && sm ? 1 : 0) - close) * soft(5);
    if (close > 0.001) { // on a phone, the camera comes closer to the hoop while someone plays
      const lx = 2.05 * k, ly = 1.2 * k, back = dist; dist = 0;
      for (const x of [0.35, 3.75]) for (const y of [-0.1, 2.75]) { // same sums as fit(), seen from the new middle
        const dx = x * k - lx, dy = y * k - ly, u = dx * cy - 0.8 * k * sy, d = dx * sy + 0.8 * k * cy;
        dist = Math.max(dist, d * cp + dy * sp + Math.max(Math.abs(u) / m, Math.abs(dy * cp - d * sp) / (v * (dy > 0 ? nav : 0.95))));
      }
      const e = close; dist = lerp(back, dist, e); look.x = lerp(look.x, lx, e); look.y = lerp(look.y, ly, e);
    }
    camera.position.set(look.x + Math.sin(yaw) * Math.cos(pitch) * dist, look.y + Math.sin(pitch) * dist, look.z + Math.cos(yaw) * Math.cos(pitch) * dist);
    camera.lookAt(look);

    // disciplines run on a timer, because they follow a tap and not the scroll
    discT = Math.min(1, discT + dt / 1.1);
    for (const n in amt) amt[n] += clamp((DISCIPLINES[disc].includes(n) ? 1 : 0) - amt[n], -dt * 2.6, dt * 1.7);
    if (discS < 1) { discS = Math.min(1, discS + dt / 0.6); if (discS === 1) dropPick(fromDisc); }
    else if (shownDisc !== disc && (disc === "dance" || screen(pickScreen(disc)).t !== blank)) { fromDisc = shownDisc; shownDisc = disc; discS = 0; }

    const px = at("px"), pz = at("pz") * k;
    stand.position.set(px, 0, pz);
    stand.rotation.set(-0.07, at("turn") + tilt.x * 0.25, 0);

    fu.fc.value.set(0.5 + px / k / 7.5, 0.5 - pz / k / 5);
    const a = i === PICKER && f === 0 ? discFrom : floorOf(i), b = i === PICKER && f === 0 ? floorOf(i) : floorOf(j);
    fu.fa.value = floorTex(a); fu.fb.value = floorTex(b);
    fu.ft.value = a === b ? 0 : i === PICKER && f === 0 ? ease(discT) : t;
    [uniforms.a.value, uniforms.av.value] = screenTex(i);
    [uniforms.b.value, uniforms.bv.value] = screenTex(j);
    uniforms.t.value = i === j ? 0 : ease(clamp((f - 0.25) / 0.5, 0, 1));
    if (i === PICKER && f === 0 && discS < 1) { // a new choice: the old screen fades into the new one
      [uniforms.a.value, uniforms.av.value] = screenTex(i, fromDisc); [uniforms.b.value, uniforms.bv.value] = screenTex(i);
      uniforms.t.value = ease(discS);
    }
    if (BEATS[i + 2]) screen(BEATS[i + 2].screen); // one ahead

    for (const n in P) {
      const p = amount(i, n), q = amount(j, n);
      const s = p === q ? p : q > p ? p + (q - p) * pop((f - 0.45) / 0.5) : q + (p - q) * (1 - ease(Math.min(1, f / 0.45)));
      P[n].visible = s > 0.004; P[n].scale.y = Math.max(s, 0.004);
    }

    // accent colour, chosen by the visitor
    const br = at("brand");
    shown.lerp(accent, soft(6));
    metal.color.lerpColors(BLACK, shown, br); metal.metalness = lerp(0.85, 0.35, br);
    baseM.color.lerpColors(CREAM, shown, br);
    floorM.color.lerpColors(WHITE, tmp.lerpColors(WHITE, shown, 0.22), br);
    X.flameMesh.material.color.lerpColors(FLAME, shown, br); X.flameMesh.material.emissive.lerpColors(GLOW, shown, br);
    X.glow.intensity = P.flame.visible ? (0.6 + Math.sin(time * 2.1) * 0.12) * P.flame.scale.y : 0;
    X.flameMesh.rotation.y = Math.sin(time * 0.6) * 0.12;

    // house lights down on the stage, spotlight on the role that is speaking
    const inA = A.role !== undefined, inB = B.role !== undefined, on = (inA ? 1 - t : 0) + (inB ? t : 0), who = inA && inB ? lerp(A.role, B.role, t) : inA ? A.role : inB ? B.role : 0;
    sun.intensity = 2.6 * (1 - on * 0.5); sky.intensity = 0.7 * (1 - on * 0.5); world.environmentIntensity = 0.55 * (1 - on * 0.35); spot.intensity = 5 * on;
    if (on > 0) {
      const u = Math.floor(who);
      spot.target.position.lerpVectors(X.cast[u].position, X.cast[Math.min(3, u + 1)].position, who - u).multiplyScalar(k);
      X.cast.forEach((c, n) => { const near = clamp(1 - Math.abs(who - n), 0, 1); c.material.color.lerpColors(CREAM, ORANGE, near); c.scale.setScalar(1.15 + near * 0.45); });
    }

    if (P.clutter.visible) { // everything flies into the phone as the reader scrolls
      const h = still ? 0 : held(beatWith("clutter")) * 1.25;
      inPhone.set(px, 2.2, pz + 0.2).divideScalar(k);
      for (const o of X.clutter) {
        const u = o.userData, g = ease(clamp((h - u.d * 0.6) / 0.45, 0, 1));
        o.position.lerpVectors(u.p, inPhone, g);
        o.position.x += Math.sin(g * 2.4) * (1 - g) * 0.6; o.position.y += Math.sin(time * 0.9 + u.d * 20) * 0.05 * (1 - g);
        o.position.z += Math.sin(Math.PI * g) * 1.1; // in an arc, so nothing cuts through the side of the phone
        o.rotation.set(u.r[0] + g * 2, u.r[1] + g * 3, u.r[2]); o.scale.setScalar(Math.max(0.001, 1 - g)); o.visible = g < 0.99;
      }
    }
    if (P.steps.visible) { // progress climbs with the scroll
      const c = still ? 4 : held(beatWith("steps")) * 4, n = Math.min(3, Math.floor(c)), m = ease(c - n);
      X.climber.position.set(lerp(stepX(n), stepX(n + 1), m), lerp(STEPS[n], STEPS[n + 1], m) + Math.sin(Math.PI * m) * 0.22, lerp(stepZ(n), stepZ(n + 1), m));
    }
    if (P.dancers.visible) {
      const c = time / 2.8, n = Math.floor(c), m = ease(clamp((c - n) * 1.5, 0, 1)), p = FORM[n % 3], q = FORM[(n + 1) % 3];
      X.dancers.forEach((d, k) => d.position.set((lerp(p[k][0], q[k][0], m) - 0.5) * 5 + 0.95, 0, (lerp(p[k][1], q[k][1], m) - 0.5) * 3.4 + 0.75));
    }
    if (P.travel.visible) {
      const c = time / 2.2, n = Math.floor(c), m = ease(clamp((c - n) * 1.8, 0, 1)), p = QUADS[n % 4], q = QUADS[(n + 1) % 4];
      X.traveller.position.set(lerp(p[0], q[0], m), Math.sin(Math.PI * m) * 0.7, lerp(p[1], q[1], m));
    }
    const roll = Math.sin(time * 0.7) * 0.35 * clamp(raw - beatWith("training") + 1, 0, 1);
    X.ball.position.x = 1.75 + roll; X.ball.rotation.z = -roll / 0.17;
    if (!game || game.idle()) X.bball.position.set(1.2, 0.2 + Math.abs(Math.sin(time * 3.2)) * 0.75, 1.1);
    game?.update(time, dt);
    X.vball.position.set(1.6 * Math.cos(time * 1.1), 1.2 + Math.abs(Math.sin(time * 1.1)) * 0.9, 0.9);
    X.bag.rotation.z = Math.sin(time * 1.6) * 0.09;
    ["parent-home", "portfolio-dance"].forEach((n, k) => { const u = side[k].uniforms; u.a.value = u.b.value = P.trio.visible ? screen(n).t : blank; });
    tendVideos(raw);
    renderer.render(world, camera);
  }

  await setLang(lang0);
  side.forEach((p) => { p.uniforms.a.value = p.uniforms.b.value = blank; });
  uniforms.a.value = uniforms.b.value = blank;
  ScrollTrigger.refresh();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  await renderer.compileAsync(world, camera);
  frame(0);
  // some graphics drivers report no error and show nothing: then main.js brings back the still pictures.
  // Copying the canvas is the test, because reading from the GPU can look fine while the page stays empty.
  const probe = Object.assign(document.createElement("canvas"), { width: 32, height: 32 }).getContext("2d");
  probe.drawImage(canvas, 0, 0, 32, 32);
  if (!probe.getImageData(0, 0, 32, 32).data.some(Boolean)) { lenis.destroy(); ScrollTrigger.killAll(); throw new Error("3D shows nothing on this device"); }

  // slower phones: draw fewer pixels until scrolling is smooth
  let seen = 0, slow = 0, prev = 0;
  function pace(time) {
    const gap = time - prev; prev = time;
    if (gap > 0.5) return; // back from another tab
    seen++; if (gap > 0.04) slow++; // a steady 30 per second is fine: iPhones do that in Low Power Mode
    if (seen < 45) return;
    if (slow > 22 && Math.min(devicePixelRatio, 2) * quality > 1) { quality = Math.max(1 / Math.min(devicePixelRatio, 2), quality * 0.75); resized = true; }
    seen = slow = 0;
  }
  gsap.ticker.lagSmoothing(0);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
    if (document.hidden) return;
    const c = stage.getBoundingClientRect(), p = plain.getBoundingClientRect();
    // nothing to draw when the stage is off-screen or fully covered by the plain sections
    if (c.bottom <= 0 || (p.top <= 0 && p.bottom >= c.bottom)) { for (const k in videos) videos[k].el.pause(); return; }
    // both clear the canvas, so they come right before drawing: after it, visitors would see an empty frame
    pace(time);
    if (resized) { resized = false; resize(); } else if (zoom > 1) place();
    frame(time);
  });
  // draw the remaining floors while nothing else happens, so scrolling never waits for one
  const later = [...new Set(BEATS.map((_, i) => floorOf(i)))], idle = window.requestIdleCallback || ((f) => setTimeout(f, 60));
  const warm = () => { const n = later.shift(); if (n) { floorTex(n); idle(warm); } };
  idle(warm);
  return { setPaused: (p) => { paused = p; }, setLang, setDiscipline, onGame: (f) => game?.onTell(f), setAccent: (c) => accent.set(c) };
}
