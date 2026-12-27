// Hidden game in the disciplines section: pick up the basketball and flick it at the hoop on the right.
// The first basket starts a round: WIN points within ROUND seconds win a code (prize.js).
// Units are those of the set (see SET in scene.js); the hoop itself is built in props.js.
import * as THREE from "three";

export const WIN = 6, ROUND = 20, POINTS = 2;
const HOME = { x: 1.2, y: 0.2, z: 1.1 }, G = 16, R = 0.14, FAST = 9; // where the ball waits, gravity, size of the ball in play, top speed in the hand
const RIM = { x: 2.82, y: 1.58, z: 0, r: 0.21 }, BOARD = { x: 3.055, y0: 1.47, y1: 2.09, z: 0.475 };
// The held ball stays in this area, well below and in front of the ring: it can only get in by being thrown.
const HAND = { x0: 0.2, x1: 1.8, y0: R, y1: 1.05 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// p: where the ball leaves the hand. dx, dy: direction of the flick (dy up). power: 1 is just right.
// The visitor flicks on a flat screen, so the depth is worked out here and the arc is made high enough to drop in.
export function launch(p, dx, dy, power) {
  const X = RIM.x - p.x, Y = RIM.y - p.y;
  if (dx <= 0 || dy <= 0 || dy / dx < 0.35 || dy / dx > 7) { const s = 6 * Math.min(power, 1.8), l = Math.hypot(dx, dy) || 1; return { x: (dx / l) * s, y: (dy / l) * s, z: 0 }; }
  const tan = clamp(dy / dx, (2 * Y) / X + 0.95, 4.5), l = Math.log(clamp(power, 0.2, 4)), off = 0.016 + 0.07 * l + 0.25 * l * Math.max(0, Math.abs(l) - 0.35);
  const x = Math.sqrt((G * X * X) / (2 * (X * tan - Y))) * (1 + off);
  return { x, y: x * tan, z: ((RIM.z - p.z) * x) / X };
}
// One small step of the flight. Returns true at the moment the ball drops through the ring.
export function step(p, v, dt) {
  const y0 = p.y, x0 = p.x;
  v.y -= G * dt; p.x += v.x * dt; p.y += v.y * dt; p.z += v.z * dt;
  if (Math.abs(p.z) < BOARD.z + R * 0.5 && p.y > BOARD.y0 - R * 0.5 && p.y < BOARD.y1 + R * 0.5 && x0 <= BOARD.x - R + 1e-6 && p.x > BOARD.x - R) { p.x = BOARD.x - R; v.x *= -0.45; }
  const ax = p.x - RIM.x, az = p.z - RIM.z, flat = Math.hypot(ax, az) || 1e-6;
  const nx = ax - (ax / flat) * RIM.r, ny = p.y - RIM.y, nz = az - (az / flat) * RIM.r, d = Math.hypot(nx, ny, nz), hit = R * 0.8;
  if (d < hit && d > 1e-6) {
    const a = nx / d, b = ny / d, c = nz / d, into = v.x * a + v.y * b + v.z * c;
    p.x += a * (hit - d); p.y += b * (hit - d); p.z += c * (hit - d);
    if (into < 0) { v.x -= 1.5 * into * a; v.y -= 1.5 * into * b; v.z -= 1.5 * into * c; }
  }
  if (p.y < R && y0 >= R && Math.abs(p.x) < 3.75 && Math.abs(p.z) < 2.5) { p.y = R; v.y = Math.abs(v.y) * 0.6; v.x *= 0.8; v.z *= 0.8; }
  return y0 > RIM.y && p.y <= RIM.y && v.y < 0 && Math.hypot(p.x - RIM.x, p.z - RIM.z) < RIM.r;
}

// ready(): may the ball be played right now? tell(state): what the scoreboard should show.
export function createHoops({ canvas, camera, ball, scale, ready }) {
  let tell = () => {}, mode = "idle"; // idle (bouncing by itself), held, air, back (returning to its place), wait
  let on = false, left = 0, points = 0, live = false, armed = false, clock = 0, touched = 0, landed = 0, scored = false, counts = false, id = null, trail = [];
  const v = { x: 0, y: 0, z: 0 }, from = new THREE.Vector3(), at = new THREE.Vector3(), edge = new THREE.Vector3();
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -HOME.z * scale), hit = new THREE.Vector3(), aim = new THREE.Vector3(), ndc = new THREE.Vector2();

  const seen = (o) => { const r = canvas.getBoundingClientRect(); o.multiplyScalar(scale).project(camera); return [r.left + ((o.x + 1) / 2) * r.width, r.top + ((1 - o.y) / 2) * r.height]; };
  if (location.hostname === "localhost") canvas.ballAt = () => seen(at.copy(ball.position)); // for check-hoops.mjs
  const near = (e, touch) => {
    const [x, y] = seen(at.copy(ball.position));
    edge.copy(ball.position); edge.y += 0.2; const [, top] = seen(edge);
    return Math.hypot(e.clientX - x, e.clientY - y) < Math.max(touch ? 44 : 30, (y - top) * 1.7);
  };
  // during a round the whole picture is the playing area, so a hurried finger never scrolls the page instead
  const canGrab = (e, touch) => on && ["idle", "wait"].includes(mode) && (live || near(e, touch));
  const follow = (e) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    if (!ray.ray.intersectPlane(plane, hit)) return false;
    const x = hit.x / scale, y = hit.y / scale;
    aim.set(clamp(x, HAND.x0, HAND.x1), clamp(y, HAND.y0, HAND.y1), HOME.z);
    return x > HAND.x1 || y > HAND.y1; // past the edge of the area
  };
  // direction and power of the flick, from the last moments of the movement
  const flick = (e) => {
    const a = trail[0], b = trail.at(-1), ms = Math.max(8, b.timeStamp - a.timeStamp), dx = b.clientX - a.clientX, dy = a.clientY - b.clientY;
    return { dx, dy, power: (Math.hypot(dx, dy) / ms) * 1000 / (e.pointerType === "mouse" ? 1500 : 1100) };
  };
  const release = (f) => {
    Object.assign(v, f ? launch(ball.position, f.dx, f.dy, f.power) : { x: 0, y: 0, z: 0 });
    mode = "air"; touched = landed = clock; armed = false; scored = false; counts = live; canvas.style.cursor = "";
  };
  const down = (e) => {
    if (id !== null || e.button > 0 || !canGrab(e, e.pointerType !== "mouse")) return;
    e.preventDefault(); id = e.pointerId; canvas.setPointerCapture?.(id);
    mode = "held"; touched = clock; trail = [e]; canvas.style.cursor = "grabbing";
    if (!live) tell({ kind: "hide" });
    follow(e);
  };
  const move = (e) => {
    if (id === null) { if (e.pointerType === "mouse") canvas.style.cursor = canGrab(e) ? "grab" : ""; return; }
    if (e.pointerId !== id || mode !== "held") return;
    trail.push(e); while (trail.length > 2 && e.timeStamp - trail[0].timeStamp > 70) trail.shift();
    // a flick leaves the hand by itself at the edge: waiting for the finger to lift would hold the ball still in mid-air
    if (follow(e)) { const f = flick(e); if (f.dy > 0 && f.power > 0.45) release(f); }
  };
  const up = (e) => {
    if (e.pointerId !== id) return;
    id = null; canvas.style.cursor = "";
    if (mode !== "held") return;
    const f = flick(e);
    release(e.type === "pointercancel" || e.timeStamp - trail.at(-1).timeStamp > 90 || f.power < 0.14 ? null : f); // null: let go, not thrown
  };
  // a finger on the ball must not scroll the page; everywhere else it does as usual
  const touch = (e) => { if (e.touches.length === 1 && (id !== null || canGrab(e.touches[0], true) || live)) e.preventDefault(); };
  function listen(yes) {
    on = yes;
    const f = yes ? "addEventListener" : "removeEventListener";
    canvas[f]("pointerdown", down); canvas[f]("pointermove", move); canvas[f]("pointerup", up); canvas[f]("pointercancel", up); canvas[f]("touchstart", touch, { passive: false });
    if (!yes) { id = null; mode = "idle"; live = armed = false; canvas.style.cursor = ""; ball.scale.setScalar(1); tell({ kind: "hide" }); }
  }
  const score = () => tell({ kind: "play", points, win: WIN, left: Math.ceil(left) });
  function finish(won) { live = false; touched = clock; tell({ kind: won ? "won" : "lost", points, win: WIN, left: 0 }); }
  function basket() {
    scored = true; v.x *= 0.15; v.z *= 0.15; v.y = Math.max(v.y, -2.2); // the net slows it down
    if (live && counts) { points += POINTS; if (points >= WIN) finish(true); else score(); }
    else if (!live) { armed = true; points = 0; left = ROUND; tell({ kind: "start", points, win: WIN, left }); }
  }

  return {
    onTell: (f) => { tell = f; },
    // 1 while someone plays: scene.js moves the camera closer on small screens
    playing: () => on && mode !== "idle",
    update(time, dt) {
      clock = time;
      if (ready() !== on) listen(!on);
      if (!on) return;
      if (live) {
        const was = Math.ceil(left); left = Math.max(0, left - dt);
        if (Math.ceil(left) !== was) score();
        if (!left && !(mode === "air" && counts && !scored)) finish(false); // a ball thrown in time still counts
      }
      if (mode !== "idle") ball.scale.setScalar(ball.scale.x + (R / 0.2 - ball.scale.x) * (1 - Math.exp(-dt * 12)));
      else ball.scale.setScalar(ball.scale.x + (1 - ball.scale.x) * (1 - Math.exp(-dt * 6)));
      if (mode === "held") { // follows the finger no faster than it will fly, so the throw continues the same movement
        const d = at.copy(aim).sub(ball.position), far = d.length(); if (far > 1e-4) ball.position.addScaledVector(d, Math.min(1, 1 - Math.exp(-dt * 30), (FAST * dt) / far));
      }
      if (mode === "air") {
        const n = Math.max(1, Math.ceil(dt * 300)), h = dt / n;
        for (let i = 0; i < n; i++) {
          const low = ball.position.y; if (step(ball.position, v, h) && !scored) { basket(); landed = clock; }
          if (low > R && ball.position.y <= R && !scored) { scored = "missed"; landed = clock; }
        }
        ball.rotation.z -= v.x * dt * 2; ball.rotation.x += v.z * dt * 2;
        const done = scored ? clock - landed > (scored === "missed" ? 0.2 : 0.45) : clock - touched > 2.6 || ball.position.y < -1.5;
        if (done) { mode = "back"; landed = clock; from.copy(ball.position); }
      } else if (mode === "back") {
        const t = Math.min(1, (clock - landed) / 0.28), e = t * (2 - t);
        ball.position.lerpVectors(from, at.set(HOME.x, R, HOME.z), e); ball.position.y += Math.sin(Math.PI * t) * 0.25;
        if (t === 1) { mode = "wait"; touched = clock; if (armed) { armed = false; live = true; score(); } }
      } else if (mode === "wait") {
        ball.position.set(HOME.x, R + Math.abs(Math.sin((clock - touched) * 5)) * 0.12, HOME.z);
        if (!live && clock - touched > 7) mode = "idle";
      }
      // idle: scene.js keeps it bouncing
    },
    idle: () => mode === "idle",
  };
}
