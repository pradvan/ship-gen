// What damage looks like: the effects the MultiPirates game draws round a ship being shot apart, ported from its renderer so a ship
// looks the same wherever she is shot. Sparks, debris in her own colours, flames and smoke out of her holes, tanks that
// bleed, air jetting from a holed room, her crew going out with it, cockpit-gen's fireballs by what blew, shock rings and
// rays, the white-out of a reactor, lightning as her power goes, pieces cut off her tumbling away, her engine flames, her
// guns on their mounts, and our own rounds: tracers, a missile on its smoke, a beam.
//
// Everything is drawn on whole pixels of a small scene (one scene pixel is one ship pixel: scale the scene up, unsmoothed).
// No clock: step() once a 60 Hz frame, draw() as often as asked. The only thing it needs from the host is a canvas maker.
import { canMove, canFire, roomsOf, mulberry } from "./ship.js";
import { createBlasts, snapR as kitSnap } from "./blast.js";

const DT = 1 / 60, TAU = Math.PI * 2;
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const dith = (x, y) => (BAYER[y & 3][x & 3] + 0.5) / 16;
const FIRE = ["#fffbe0", "#ffe27a", "#ffb030", "#f0701e", "#b8361a", "#5a1c14", "#2a1410"];
const LEAK = { fuel: ["#d4e060", "#869238"], engine: ["#b8f4ff", "#3a9ad0"], reactor: ["#fff0a0", "#f0701e"] };
const ACT_LIFE = { vent: 1.5, fire: 0.6, dark: 1, gun: 1.7 };
function line(ctx, x0, y0, x1, y1, color, w0 = 1, w1 = w0) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); ctx.fillStyle = color;
  for (let i = 0; i <= n; i++) { const u = i / n, w = Math.max(1, Math.round(w0 + (w1 - w0) * u)); ctx.fillRect(Math.round(x0 + (x1 - x0) * u - (w - 1) / 2), Math.round(y0 + (y1 - y0) * u - (w - 1) / 2), w, w); }
}

// ---------- turning a piece on the pixel grid without smoothing: a quarter turn, then three shears (every pixel lands once) ----------
const ROT = new Map();
const rotIdx = (a, N) => Math.round(a / (TAU / N)) & (N - 1), rotD = (w, h) => Math.ceil(Math.hypot(w, h)) + 4;
function rotMap(w, h, N, i) {
  const key = w + "x" + h + ":" + N + ":" + i; let m = ROT.get(key); if (m) return m;
  const D = rotD(w, h), map = new Int32Array(D * D).fill(-1), q = Math.round((i * 4) / N) & 3, r = (i * TAU) / N - (Math.round((i * 4) / N) * Math.PI) / 2;
  const a = -Math.tan(r / 2), b = Math.sin(r), hx = w >> 1, hy = h >> 1, c = D >> 1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let u = x - hx, v = y - hy; for (let k = 0; k < q; k++) { const t = u; u = -v; v = t; }
    if (r) { u += Math.round(a * v); v += Math.round(b * u); u += Math.round(a * v); }
    const dx = u + c, dy = v + c; if (dx >= 0 && dy >= 0 && dx < D && dy < D) map[dy * D + dx] = y * w + x;
  }
  m = { D, map }; ROT.set(key, m); while (ROT.size > 600) ROT.delete(ROT.keys().next().value); return m;
}

// ---------- which fireball for what (the MultiPirates game's tables) ----------
/** The radii the fireballs are painted at. A blast asks for a size and gets the nearest. */
export const BLAST_RADII = [8, 12, 16, 24, 32, 48, 64];
const snapR = kitSnap;
/** A slug on her hull pops (a small fireball) once in this many hits, or when it reaches inside her; never two within POP_GAP steps. */
export const POP_EVERY = 4, POP_GAP = 12;
/** At most this many blasts live at once; past it the smallest goes first. */
export const MAX_BLASTS = 12;
/** What a room goes up as: [recipe, flavour]. Anything else is a plain burst of fuel. */
export const ROOM_BLAST = { reactor: ["reactor", "reactor"], fuel: ["fuel", "fuel"], engine: ["fuel", "oil"], weapons: ["string", "oil"], bridge: ["crackle", "electric"] };
/** A room of type `type` destroyed, its blast radius R (0 for none): the recipe, flavour and size. */
export function roomBlast(type, R) { const [recipe, flav] = ROOM_BLAST[type] || ["burst", "fuel"]; return { recipe, flav, R: type === "reactor" ? 12 : snapR(Math.max(8, R || 0)) }; }
/** Her end when she is shot apart: her fuel goes up if a tank is whole, else her magazine strings off along her, else her back breaks. */
export function endOf(rooms) {
  const live = (t) => rooms.find((r) => r && r.type === t && !r.dead);
  const fuel = live("fuel"); if (fuel) return { recipe: "fuel", flav: "fuel", R: 24, room: fuel };
  const guns = live("weapons"); if (guns) return { recipe: "string", flav: "oil", R: 12, room: guns };
  return { recipe: "rupture", flav: "fuel", R: 24, room: null };
}
/** What her fires cook off as, room by room: a small pop in the flavour of what burns there. */
export function cookOff(type) { return { recipe: "pop", flav: type === "reactor" ? "electric" : (ROOM_BLAST[type] || ["burst", "fuel"])[1], R: 8 }; }

/**
 * The effects of one scene. o: { canvasOf(w, h): a canvas (default OffscreenCanvas), seed }.
 * Use: view(W, H, ox, oy) says how big the scene is and where the ship's top left sits in it; each 60 Hz frame step(ship);
 * after land() call landed(), after stepDamage() call happened(); draw(ctx, ship) paints the ship and everything round her.
 */
export function createFx(o = {}) {
  const canvasOf = o.canvasOf || ((w, h) => new OffscreenCanvas(w, h)), rnd = mulberry(o.seed ?? 77);
  let W = 400, H = 250, ox = 0, oy = 0, frame = 0, flash = 0, slugN = 0, popAt = -99, K = 1, beam = null, gunSide = 0, FB = new Int8Array(0);
  let parts = [], booms = [], rings = [], rays = [], stars = [], pending = [], acts = [], chunks = [], calls = [], shots = [];
  const kit = createBlasts({ envKey: canvasOf, canvasOf, emit() {}, calm: () => false });
  for (const [flav, R] of [["fuel", 8], ["fuel", 12], ["oil", 12], ["fuel", 16], ["electric", 8], ["oil", 8], ["electric", 12]]) kit.want(flav, R); // the small ones, painted ahead a little a step
  const gunSt = new WeakMap(), pics = new WeakMap();
  const P = (x, y) => [ox + x, oy + y];

  // a ceiling for slow machines: past 450 half the smoke goes first, nothing past 700. Speeds are for a scale 1 ship: K carries them.
  const add = (k, x, y, vx, vy, life, col, size = 1) => { const n = parts.length; if (n >= 700 || (n > 450 && k === "smoke" && (n & 1))) return; const q = { k, x, y, vx: vx * K, vy: vy * K, t: 0, life, col, size }; parts.push(q); return q; };
  const call = (text, x, y, col = "#ffd24a") => { calls.push({ text, x, y, col, t: 0, life: 1.8 }); if (calls.length > 12) calls.shift(); };
  function blastAdd(recipe, x, y, f) {
    const L = kit.list; if (L.length >= MAX_BLASTS) { let k = 0; for (let i = 1; i < L.length; i++) if (L[i].R < L[k].R) k = i; if (L[k].R > snapR(f.R || 24)) return; L.splice(k, 1); } // full: the smallest goes, unless this one is smaller still
    kit.add(recipe, x, y, { R: f.R, flav: f.flav, dir: f.dir, delay: f.delay, quiet: true });
  }

  /** One effect, as the MultiPirates game's sim asks its renderer for them: { k: "blast" | "boom" | "sparks" | "debris" | "ric" | "tink" | "puff" | "crew" | "flare" | "act", ... } in scene pixels. */
  function emit(f) {
    if (f.k === "act") { acts.push({ ...f, t: 0, life: ACT_LIFE[f.what] || 1 }); return; }
    if (f.k === "crew") { for (let k = 0; k < f.n; k++) { const a = f.a + (rnd() - 0.5) * 1.6, v = 8 + rnd() * 16; add("crew", f.x + (rnd() - 0.5) * 6, f.y + (rnd() - 0.5) * 4, Math.cos(a) * v - 3, Math.sin(a) * v, 7 + rnd() * 6, ["#e8e4d0", "#ffb030", "#9ad8ff"][(rnd() * 3) | 0], (rnd() * 8) | 0); } return; }
    if (f.k === "boom") {
      if (f.rays) for (let k = 0; k < f.rays; k++) rays.push({ x: f.x, y: f.y, a: (k / f.rays) * TAU + rnd() * 0.5, len: 12 + rnd() * f.r * 2.6, t: 0, life: 0.3 + rnd() * 0.25 });
      if (f.again) for (let k = 0; k < f.again; k++) pending.push({ t: 0.06 + rnd() * (f.slow || 0.5), f: { k: "boom", x: f.x + (rnd() - 0.5) * (f.spread || f.r * 2), y: f.y + (rnd() - 0.5) * (f.spread ? f.spread * 0.3 : f.r * 2), r: Math.max(3, f.r * (0.35 + rnd() * 0.5)), rays: f.spread && rnd() < 0.3 ? 5 : 0 } });
      if (f.r >= 6) { rings.push({ x: f.x, y: f.y, r: f.r * (f.big ? 3.2 : 1.9), t: 0, life: 0.3 + f.r * 0.014 }); if (f.r >= 12) rings.push({ x: f.x, y: f.y, r: f.r * 2.8, t: -0.12, life: 0.5 + f.r * 0.014 }); for (let k = 0; k < f.r / 2; k++) { const a = rnd() * TAU, v = 6 + rnd() * 22; add("ember", f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, 1.2 + rnd() * 2.2, null); } }
      if (f.big) { flash = 5; for (let k = 0; k < 12; k++) rays.push({ x: f.x, y: f.y, a: (k / 12) * TAU + rnd() * 0.4, len: 40 + rnd() * 70, t: 0, life: 0.5 + rnd() * 0.3 }); }
      booms.push({ x: f.x, y: f.y, r: f.r, t: 0, life: 0.3 + f.r * 0.022 }); for (let k = 0; k < f.r * 1.6; k++) { const a = rnd() * TAU, v = (20 + rnd() * 70) * (0.5 + f.r / 30); add("spark", f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, 0.3 + rnd() * 0.6, null); } for (let k = 0; k < f.r / 3; k++) add("smoke", f.x + (rnd() - 0.5) * f.r, f.y + (rnd() - 0.5) * f.r, (rnd() - 0.5) * 8, (rnd() - 0.5) * 8, 1.2 + rnd() * 1.4, null);
    }
    else if (f.k === "blast") { // one of her blasts: the fireball by recipe and flavour; the reactor whites out the view with long rays; a chain (again) pops along her
      blastAdd(f.recipe, f.x, f.y, f);
      if (f.big) { flash = 5; for (let k = 0; k < 12; k++) rays.push({ x: f.x, y: f.y, a: (k / 12) * TAU + rnd() * 0.4, len: 40 + rnd() * 70, t: 0, life: 0.5 + rnd() * 0.3 }); }
      const cx = f.ax ?? f.x, cy = f.ay ?? f.y, sp = f.spread || f.R * 2;
      for (let k = 0; k < (f.again | 0); k++) pending.push({ t: 0.06 + rnd() * (f.slow || 0.5), f: { k: "blast", recipe: "pop", x: cx + (rnd() - 0.5) * sp, y: cy + (rnd() - 0.5) * (f.spread ? sp * 0.3 : sp), R: Math.min(f.R, rnd() < 0.3 ? 12 : 8), flav: f.popFlav || (f.end === "reactor" ? (rnd() < 0.3 ? "electric" : "fuel") : rnd() < 0.5 ? "oil" : "fuel"), rays: f.rays && rnd() < 0.3 ? 5 : 0 } }); // pops after it, never bigger than it
      for (let k = 0; k < (f.rays | 0); k++) rays.push({ x: f.x, y: f.y, a: (k / f.rays) * TAU + rnd() * 0.5, len: 12 + rnd() * f.R * 2.6, t: 0, life: 0.3 + rnd() * 0.25 });
    }
    else if (f.k === "puff") { const a = f.a || 0; for (let k = 0; k < 4 + ((rnd() * 3) | 0); k++) { const b = a + (rnd() - 0.5) * 0.7, v = 10 + rnd() * 26; add("smoke", f.x, f.y, Math.cos(b) * v, Math.sin(b) * v, 0.5 + rnd() * 0.6, null); } for (let k = 0; k < 2; k++) { const b = a + (rnd() - 0.5) * 0.5, v = 50 + rnd() * 50; add("spark", f.x, f.y, Math.cos(b) * v, Math.sin(b) * v, 0.12 + rnd() * 0.12, null); } }
    else if (f.k === "tink") { stars.push({ x: f.x, y: f.y, t: 0, z: 1 }); for (let k = 0; k < 3; k++) { const a = rnd() * TAU, v = 30 + rnd() * 40; add("spark", f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, 0.08 + rnd() * 0.1, null); } }
    else if (f.k === "ric") { stars.push({ x: f.x, y: f.y, t: 0, z: 2 }); const a = rnd() * TAU; for (let k = 0; k < 7; k++) { const v = 70 + rnd() * 90, b = a + (rnd() - 0.5) * 0.5; add("spark", f.x, f.y, Math.cos(b) * v, Math.sin(b) * v, 0.12 + rnd() * 0.2, null); } } // a round glancing off armour
    else if (f.k === "sparks") { if (f.n >= 7) stars.push({ x: f.x, y: f.y, t: 0, z: 3 }); for (let k = 0; k < f.n; k++) { const a = rnd() * TAU, v = 15 + rnd() * 60; add("spark", f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, 0.15 + rnd() * 0.35, null); } }
    else if (f.k === "debris") for (let i = 0; i + 4 < f.list.length; i += 5) { const a = rnd() * TAU, v = (4 + rnd() * 26) * f.v; add("debris", f.list[i], f.list[i + 1], Math.cos(a) * v - 4, Math.sin(a) * v, 2 + rnd() * 4, `rgb(${f.list[i + 2] | 0},${f.list[i + 3] | 0},${f.list[i + 4] | 0})`, rnd() < 0.2 ? 2 : 1); }
    else if (f.k === "flare") stars.push({ x: f.x, y: f.y, t: 0, z: Math.max(2, Math.min(10, Math.round(f.r * 0.55))) });
  }
  /** The pieces a hit knocked off (punch's out list, in ship pixels), thrown at speed v. */
  function debris(out, v) { if (!out || !out.length) return; const l = []; for (let i = 0; i + 4 < out.length; i += 5) l.push(ox + out[i], oy + out[i + 1], out[i + 2], out[i + 3], out[i + 4]); emit({ k: "debris", list: l, v }); }

  /** A round has landed: q is what land() returned for it (null: it flew through a hole), (x, y) where, out its debris list. */
  function landed(s, q, x, y, out) {
    if (!q) return; K = s.scale || 1; const [sx, sy] = P(x, y);
    for (const t of q.guns || []) { const ty = t.side === "top" ? t.y - 2 * K : t.y + 2 * K, [px, py] = P(t.x, ty); call("GUN DESTROYED", px, py - 6); emit({ k: "act", what: "gun", rx: t.x, ry: ty, up: t.side === "top" }); emit({ k: "blast", recipe: "burst", x: px, y: py, R: 8 * K, flav: "fuel" }); }
    if (q.kind === "missile") { emit({ k: "blast", recipe: "burst", x: sx, y: sy, R: q.R || 12 * K, flav: "fuel" }); debris(out, 1.6); return; }
    if (q.glanced) { emit({ k: "ric", x: sx, y: sy }); return; } // armour too thick for one round
    const isBeam = q.kind === "beam"; if (q.fire) call("FIRE", sx, sy - 8, "#ff8a3a");
    emit({ k: "sparks", x: sx, y: sy, n: isBeam ? 2 : 10 });
    if (!isBeam) { if (((q.hit && q.hit.inners) || ++slugN % POP_EVERY === 0) && frame - popAt >= POP_GAP) { popAt = frame; emit({ k: "blast", recipe: "pop", x: sx, y: sy, R: 8, flav: "fuel" }); } else emit({ k: "boom", x: sx, y: sy, r: 3 }); } // small hits stay small: a flash, and a pop now and then or when it reaches inside
    debris(out, isBeam ? 0.5 : 1);
  }
  const holeOf = (s, r, x, y) => { let best = null, bd = 1e9, alt = null, ad = 1e9;
    for (let yy = r.y0; yy <= r.y1; yy++) for (let xx = r.x0; xx <= r.x1; xx++) { const p = yy * s.w + xx; if (s.room[p] !== r.id || !s.plate0[p]) continue; const d = (xx - x) ** 2 + (yy - y) ** 2; if (!s.plate[p]) { if (d < bd) { bd = d; best = [xx, yy]; } } else if (d < ad) { ad = d; alt = [xx, yy]; } }
    return best || alt || [x, y]; };
  /** Where a room's air goes out: the hole in her skin and the way out of it (a hole in the belly blows down, one in the back up, one in the stern aft). */
  function ventOut(s, r) { const [hx, hy] = holeOf(s, r, (r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2); let a = -1, b = -1;
    for (let y = 0; y < s.h; y++) if (s.plate0[y * s.w + hx]) { if (a < 0) a = y; b = y; }
    let dx = 0, dy = hy < (a + b) / 2 ? -1 : 1; const end = hx < s.w * 0.12 ? -1 : hx > s.w * 0.9 ? 1 : 0; if (end) { dx = end; dy *= 0.5; }
    const l = Math.hypot(dx, dy); return { rx: hx + 0.5, ry: hy + 0.5, dx: dx / l, dy: dy / l, up: dy < 0 }; }
  /** Things have happened aboard her: ev is what stepDamage() returned, out its debris list. */
  function happened(s, ev, out) {
    K = s.scale || 1;
    for (const e of ev) { const r = e.room, [x, y] = r ? P((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2) : P(e.x ?? s.w / 2, e.y ?? s.h / 2);
      if (e.what === "blown") { call(r.label + (e.R > 8 * K ? " BLOWN" : " OUT"), x, y - 8); const [qx, qy] = P(e.x, e.y); emit({ k: "blast", ...roomBlast(r.type, e.R), x: qx, y: qy, dir: qx < ox + s.w / 2 ? 0 : Math.PI }); }
      else if (e.what === "dead" && !ev.some((q) => q.what === "blown" && q.room === r)) { call(r.label + " OUT", x, y - 8); emit({ k: "blast", ...roomBlast(r.type, 0), x, y }); if (r.type === "reactor") call("REACTOR BREACH", x, y - 18, "#ff5a48"); kit.want("reactor", 48); }
      else if (e.what === "gun") { const [px, py] = P(e.gun.x, e.gun.y); emit({ k: "blast", recipe: "pop", x: px, y: py, R: 8, flav: "fuel" }); }
      else if (e.what === "airless") { call(r.label + " VENTED", x, y - 8, "#9ad8ff"); emit({ k: "act", what: "vent", ...ventOut(s, r) }); if (r.crewed) emit({ k: "crew", x, y: oy + s.h / 2, n: 2 + ((rnd() * 3) | 0), a: rnd() < 0.5 ? -1.57 : 1.57 }); } // the crew go out with the air, in their suits
      else if (e.what === "fire") { call("FIRE", x, y - 8, "#ff8a3a"); emit({ k: "act", what: "fire", rx: (r.x0 + r.x1) / 2, ry: (r.y0 + r.y1) / 2 }); }
      else if (e.what === "dark") { emit({ k: "act", what: "dark", rx: s.w / 2, ry: s.h / 2 }); call("POWER OUT", ox + s.w / 2, oy - 6); }
      else if (e.what === "breach") emit({ k: "blast", recipe: "reactor", flav: "reactor", x, y, R: 48, big: true });
      else if (e.what === "boom") emit({ k: "blast", recipe: "burst", x, y, R: 16, flav: e.y > s.h * 0.5 ? "oil" : "fuel" });
      else if (e.what === "destroyed" && e.by !== "reactor") { const e0 = endOf(s.rooms), [px, py] = P(s.w / 2, s.h / 2), at = e0.room ? P((e0.room.x0 + e0.room.x1) / 2, (e0.room.y0 + e0.room.y1) / 2) : [px, py]; // shot apart, she goes by what is left in her, then a string of pops along her length
        emit({ k: "blast", recipe: e0.recipe, flav: e0.flav, R: e0.R, x: at[0], y: at[1], dir: e0.recipe === "string" ? (at[0] < px ? 0 : Math.PI) : e0.recipe === "rupture" ? -Math.PI / 2 : undefined, end: e0.recipe, again: 16, ax: px, ay: py, spread: Math.max(30, s.w * 0.85), slow: 2.2 }); }
      else if (e.what === "piece") { const pc = e.piece, [mx, my] = P(pc.x + pc.w / 2, pc.y + pc.h / 2), cx = mx - (ox + s.w / 2), cy = my - (oy + s.h / 2), l = Math.hypot(cx, cy) || 1;
        if (pc.img) { chunks.push({ x: mx - pc.w / 2, y: my - pc.h / 2, w: pc.w, h: pc.h, img: pc.img, vx: ((cx / l) * (3 + rnd() * 6) - 5) * K, vy: ((cy / l) * (3 + rnd() * 6) + (rnd() - 0.5) * 3) * K, rot: 0, vr: (rnd() - 0.5) * 0.5, t: 0 }); if (pc.n > 150 * K * K) call("CUT LOOSE", mx, my - pc.h / 2); if (chunks.length > 14) chunks.shift(); }
        else debris([pc.x, pc.y, ...pc.col], 0.6); }
    }
    debris(out, 2);
  }

  /** Fire one of our rounds at (x, y) in ship pixels: a slug's tracer or a missile on its smoke flies there, then arrive() is called (land it then). */
  function shoot(kind, x, y, arrive) { gunSide ^= 1; shots.push({ k: kind === "missile" ? "missile" : "slug", side: gunSide, x: ox + x, y: oy + y, t: 0, dur: kind === "missile" ? 1.05 : 0.2, arrive }); }
  /** Our beam is on (x, y) this frame (ship pixels), or off (no arguments). */
  function beamOn(x, y) { beam = x == null ? null : [ox + x, oy + y]; }

  // ---------- one 60 Hz step ----------
  function act1(s, a) { const x = ox + a.rx, y = oy + a.ry, d = a.up ? -1 : 1, u = a.t / a.life;
    if (a.what === "vent") { // the air goes out of the hole in a jet, the way the hole faces, and what was loose goes with it
      let jx = a.dx ?? 0, jy = a.dy ?? d; const jl = Math.hypot(jx, jy) || 1; jx /= jl; jy /= jl;
      const n = u < 0.5 ? 4 : 2; for (let k = 0; k < n; k++) { const sp = (60 + rnd() * 110) * (1 - u * 0.5), side = (rnd() - 0.5) * 46 * (1 + u); add("air", x + jx * 3 - jy * (rnd() - 0.5) * 7, y + jy * 3 + jx * (rnd() - 0.5) * 7, jx * sp - jy * side, jy * sp + jx * side, 0.35 + rnd() * 0.6, null, 1); }
      if (rnd() < 0.25) { const sp = 30 + rnd() * 50, side = (rnd() - 0.5) * 30; add("debris", x, y, jx * sp - jy * side, jy * sp + jx * side, 1 + rnd(), ["#e8e4d0", "#c8ccd8", "#8a96a8"][(rnd() * 3) | 0], 1); } }
    else if (a.what === "fire") { for (let k = 0; k < 3; k++) add("flame", x + (rnd() - 0.5) * 10, y + (rnd() - 0.5) * 4, (rnd() - 0.5) * 26, -18 - rnd() * 44, 0.3 + rnd() * 0.45, null, 2); if (rnd() < 0.6) add("ember", x, y, (rnd() - 0.5) * 50, -30 - rnd() * 40, 0.5 + rnd() * 0.5, null); }
    else if (a.what === "gun") { if (!a.on) { a.on = true; for (let k = 0; k < 6; k++) add("debris", x, y, (rnd() - 0.5) * 70, d * (25 + rnd() * 60), 1 + rnd() * 0.8, k & 1 ? "#8a96a8" : "#39424e", k < 2 ? 3 : 2); for (let k = 0; k < 12; k++) add("spark", x, y, (rnd() - 0.5) * 120, d * rnd() * 90, 0.2 + rnd() * 0.4, null); }
      if (rnd() < 0.5) add("smoke", x + (rnd() - 0.5) * 4, y, (rnd() - 0.5) * 8 - 6, d * (6 + rnd() * 10), 0.8 + rnd() * 0.9, null); if (rnd() < 0.2) add("spark", x, y, (rnd() - 0.5) * 60, d * rnd() * 50, 0.2, null); }
  }
  function leaks(s) { // fire seen through the holes, tanks that bleed, broken machinery arcing, and air blowing out of them
    const aft = -1;
    for (const r of s.rooms) {
      if (!r) continue; const fire = r.fire > 0, vent = r.open > r.total * 0.03 && r.air > 0.15; if (!fire && !vent && !(r.hurt && !r.dead) && !(LEAK[r.type] && r.open > 0 && !r.dead)) continue;
      for (let k = fire ? 2 + Math.round(r.fire * 5) : 2; k > 0; k--) {
        const x = r.x0 + ((rnd() * (r.x1 - r.x0 + 1)) | 0), y = r.y0 + ((rnd() * (r.y1 - r.y0 + 1)) | 0), p = y * s.w + x; if (s.room[p] !== r.id || s.plate[p]) continue;
        const qx = ox + x, qy = oy + y;
        if (fire && s.inner[p]) add("flame", qx, qy, (rnd() - 0.5) * 7 + aft * 3, -3 - rnd() * 9, 0.3 + rnd() * 0.5 * (0.5 + r.fire), null, rnd() < r.fire ? 2 : 1);
        if (fire && rnd() < 0.1 + r.fire * 0.2) add("smoke", qx, qy, aft * (20 + rnd() * 14), -3 - rnd() * 6, 1.8 + rnd() * 2, null); // smoke streams aft
        if (LEAK[r.type] && !r.dead && s.inner[p] && rnd() < 0.25) add("drop", qx, qy, aft * (10 + rnd() * 12), (y > s.h / 2 ? 1 : -1) * (2 + rnd() * 9), 1.2 + rnd() * 1.4, LEAK[r.type][0], LEAK[r.type][1]); // a holed tank or pipe bleeds
        if (r.hurt && !r.dead && s.power && s.inner[p] && rnd() < 0.05) for (let q = 0; q < 3; q++) add("spark", qx, qy, (rnd() - 0.5) * 50, (rnd() - 0.5) * 50, 0.15 + rnd() * 0.25, null);
        if (vent && s.plate0[p]) { const a = Math.atan2(y - s.h / 2, x - s.w / 2) + (rnd() - 0.5), sp = 24 + rnd() * 40 * r.air; add("vent", qx, qy, Math.cos(a) * sp, Math.sin(a) * sp, 0.25 + rnd() * 0.35, null); }
      }
    }
  }
  function stepParts() {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.t += DT; if (p.t >= p.life || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
      p.x += p.vx * DT; p.y += p.vy * DT;
      if (p.k === "spark") { p.vx *= 0.94; p.vy *= 0.94; } else if (p.k === "air") { p.vx *= 0.95; p.vy *= 0.95; } else if (p.k === "ember") { p.vx *= 0.975; p.vy *= 0.975; } else if (p.k === "smoke") { p.vx *= 0.985; p.vy *= 0.985; }
    }
  }
  /** One 60 Hz step of everything round ship s. */
  function step(s) {
    frame++; K = (s && s.scale) || 1;
    for (let i = pending.length - 1; i >= 0; i--) if ((pending[i].t -= DT) <= 0) { const f = pending[i].f; pending.splice(i, 1); emit(f); } // the pops that follow a blast
    for (let i = shots.length - 1; i >= 0; i--) { const q = shots[i]; q.t += DT; if (q.k === "missile" && (frame & 1)) { const [x, y, z] = missileAt(q); add("smoke", x, y + z, (rnd() - 0.5) * 4, 6, 0.5, null); } if (q.t >= q.dur) { shots.splice(i, 1); if (q.arrive) q.arrive(); } }
    if (s) {
      const at = (r) => [ox + r.x0 + rnd() * (r.x1 - r.x0), oy + r.y0 + rnd() * (r.y1 - r.y0)];
      for (const r of s.rooms) if (r && r.fire > 0 && !r.dead && rnd() < 0.025) { const [x, y] = at(r); emit({ k: "blast", x, y, ...cookOff(r.type) }); } // her fires cook things off
      if (s.lost && (s.lostT = (s.lostT || 0) + DT) < 7 && rnd() < 0.07) { const r = s.rooms[(rnd() * s.rooms.length) | 0]; if (r) { const [x, y] = at(r); emit({ k: "blast", recipe: "pop", x, y, R: rnd() < 0.3 ? 12 : 8, flav: rnd() < 0.5 ? "oil" : "fuel" }); } } // a ship going down keeps blowing
      for (let i = acts.length - 1; i >= 0; i--) { const a = acts[i]; a.t += DT; if (a.t >= a.life) { acts.splice(i, 1); continue; } act1(s, a); }
      leaks(s);
      for (const t of s.turrets) { if (t.gone) continue; const x = ox + t.x, y = oy + t.y, dy = t.side === "top" ? -1 : 1; // a wrecked gun smokes; hit, it spits sparks; half gone, it smokes
        if (t.stun > 0) { if (rnd() < 0.5) add("spark", x + (rnd() - 0.5) * 6, y + dy, (rnd() - 0.5) * 50, -rnd() * 40, 0.2 + rnd() * 0.2, null); }
        if (t.hp <= 0) { if (rnd() < 0.05) add("smoke", x + (rnd() - 0.5) * 4, y + dy, (rnd() - 0.5) * 4, -4 - rnd() * 5, 1 + rnd(), null); } else if (t.hp < t.hp0 * 0.5 && rnd() < 0.08) add("smoke", x + (rnd() - 0.5) * 4, y + dy, (rnd() - 0.5) * 4, -3 - rnd() * 5, 0.8 + rnd(), null); }
    }
    for (const c of chunks) { c.t += DT; c.x += c.vx * DT; c.y += c.vy * DT; c.rot += c.vr * DT; if (c.t < 5 && rnd() < 0.2) add(rnd() < 0.5 ? "ember" : "smoke", c.x + rnd() * c.w, c.y + rnd() * c.h, -c.vx * 0.5 + (rnd() - 0.5) * 6, -c.vy * 0.5 + (rnd() - 0.5) * 6, 0.8 + rnd(), null); }
    if (chunks.length && (chunks[0].t > 40 || Math.abs(chunks[0].x - W / 2) > W)) chunks.shift();
    stepParts();
    for (let i = booms.length - 1; i >= 0; i--) if ((booms[i].t += DT) >= booms[i].life) booms.splice(i, 1);
    for (let i = rings.length - 1; i >= 0; i--) if ((rings[i].t += DT) >= rings[i].life) rings.splice(i, 1);
    for (let i = rays.length - 1; i >= 0; i--) if ((rays[i].t += DT) >= rays[i].life) rays.splice(i, 1);
    for (let i = stars.length - 1; i >= 0; i--) if (++stars[i].t > 4) stars.splice(i, 1);
    for (let i = calls.length - 1; i >= 0; i--) if ((calls[i].t += DT) >= calls[i].life) calls.splice(i, 1);
    if (flash > 0) flash--;
    kit.step(); kit.warm(1500);
  }

  // ---------- the picture ----------
  const missileAt = (p) => { const u = p.t / p.dur, gx = W / 2 + (p.side ? 30 : -30), gy = H + 12, e = 1 - (1 - u) ** 2; return [Math.round(gx + (p.x - gx) * e), Math.round(gy + (p.y - gy) * e - Math.sin(u * 3.14) * 16), Math.max(1, Math.round(6 * (1 - e)))]; };
  function shipPic(s) { // her picture on a canvas of her own, brought up to date over the rectangle that changed
    let k = pics.get(s); if (!k) { const cv = canvasOf(s.w, s.h), cx = cv.getContext("2d"); k = { cv, cx, im: cx.createImageData(s.w, s.h) }; pics.set(s, k); s.dirty[0] = 0; s.dirty[1] = 0; s.dirty[2] = s.w; s.dirty[3] = s.h; }
    const d = s.dirty; if (d[2] > d[0]) { for (let y = d[1]; y < d[3]; y++) { const a = (y * s.w + d[0]) * 4; k.im.data.set(s.img.subarray(a, (y * s.w + d[2]) * 4), a); } k.cx.putImageData(k.im, 0, 0, d[0], d[1], d[2] - d[0], d[3] - d[1]); d[0] = d[2] = 0; }
    return k.cv;
  }
  function plumes(ctx, s) { // the engines: flame streams aft, off the side picture
    if (!canMove(s)) return; const rough = roomsOf(s, "engine").some((r) => r.hurt); if (rough && ((frame >> 2) % 5 === 0 || rnd() < 0.2)) return; // a hurt engine misses beats
    const run = rough ? 0.7 : 1;
    for (const b of s.bells) { if (!s.inner[b.y * s.w + b.x + 2]) continue;
      const len = Math.round((b.r * 3 + ((frame >> 1) % 3) * 2 * K + rnd() * 3 * K) * run), x1 = ox + b.x - 1, cy = oy + b.y;
      for (let i = 0; i < len; i++) { const u = i / len, hw = Math.round((b.r - 1) * (1 - u * u)), x = x1 - i; for (let j = -hw; j <= hw; j++) { const q = Math.abs(j) / (hw + 1) + u * 0.9 + (dith(x, cy + j + frame) - 0.5) * 0.5; if (q > 1.25) continue; ctx.fillStyle = q < 0.3 ? "#f4feff" : q < 0.6 ? "#9eeaff" : q < 0.9 ? "#3ab4f0" : "#1c5cb0"; ctx.fillRect(x, cy + j, 1, 1); } }
    }
  }
  function turrets(ctx, s) { // her guns, each on its mount: the barrel leans forward and sweeps, a wrecked one hangs
    const H6 = s.fac.hull, blink = (frame >> 2) & 1;
    for (const t of s.turrets) {
      if (t.gone || t.hide) continue; const up = t.side === "top", dy = up ? -1 : 1, live = t.hp > 0, kind = t.kind, len = kind === "cannon" ? 8 : kind === "beam" ? 6 : 5, ready = live && canFire(s, t), py = dy * 2;
      let st = gunSt.get(t); if (!st) gunSt.set(t, st = { ang: up ? -0.6 : 0.6, ph: (t.x * 0.37) % 6.28 });
      const want = (up ? -0.6 : 0.6) + Math.sin((frame / 60) * 0.3 + st.ph) * 0.3; if (live) { const d = want - st.ang; st.ang += d > 0.035 ? 0.035 : d < -0.035 ? -0.035 : d; }
      const ca = Math.cos(st.ang), sa = Math.sin(st.ang);
      ctx.save(); ctx.translate(ox + t.x, oy + t.y); if (K !== 1) ctx.scale(K, K);
      const A3 = s.fac.accent, dot = (i, j, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(ca * i - sa * j), Math.round(py + sa * i + ca * j), 1, 1); };
      /** A bar along her aim from i0 to i1, j0..j1 across it: dark round the outside, lit on the side the light falls. */
      const bar = (i0, i1, j0, j1, lit, mid, dark) => { for (let i = i0; i <= i1; i += 0.5) for (let j = j0 - 1; j <= j1 + 1; j += 0.5) dot(i, j, H6[0]); for (let i = i0; i <= i1; i += 0.5) for (let j = j0; j <= j1; j += 0.5) dot(i, j, (up ? j <= j0 : j >= j1) ? lit : j0 === j1 ? lit : (up ? j >= j1 : j <= j0) ? dark : mid); };
      if (live && kind === "cannon") { // two barrels side by side, a brake on each muzzle
        bar(2, 10, -1, -1, H6[5], H6[4], H6[2]); bar(2, 10, 1, 1, H6[4], H6[3], H6[2]); bar(9, 10, -2, 2, H6[5], H6[3], H6[1]); dot(11, -1, "#06070c"); dot(11, 1, "#06070c"); bar(3, 4, -2, 2, H6[4], H6[3], H6[1]);
      } else if (live && kind === "beam") { // an emitter: coils round a short barrel, a lens that is lit while she has power
        bar(2, 7, -1, 1, A3[2], A3[1], A3[0]); for (const i of [3, 5]) for (let j = -2; j <= 2; j++) dot(i, j, j === (up ? -2 : 2) ? H6[5] : H6[2]);
        const on = ready && s.power; dot(8, -1, on ? "#bff4ff" : H6[2]); dot(8, 0, on ? "#ffffff" : H6[3]); dot(8, 1, on ? "#7fe0ff" : H6[1]); if (on && blink) dot(9, 0, "#7fe0ff"); dot(8, -2, H6[0]); dot(8, 2, H6[0]);
      } else if (live) { // a box of tubes, the warheads showing
        bar(1, 7, -2, 2, H6[5], H6[3], H6[1]); for (const j of [-1.5, 0, 1.5]) { dot(8, j, "#06070c"); dot(7.5, j, ready ? "#e04a30" : H6[1]); } for (let i = 2; i <= 6; i += 2) dot(i, up ? -2 : 2, A3[1]);
      }
      // the housing on its barbette, over the root of the weapon
      const R = (x, a, w2, h2, col) => { ctx.fillStyle = col; ctx.fillRect(x, up ? -a - h2 + 1 : a, w2, h2); }, body = live ? H6[3] : H6[1];
      R(-6, 0, 13, 2, H6[0]); R(-5, 0, 11, 1, live ? H6[2] : H6[1]); R(-5, 1, 11, 1, live ? H6[4] : H6[2]); // the barbette: a ring on her skin
      R(-4, 1, 9, 5, H6[0]); R(-3, 2, 7, 3, body); R(-3, up ? 4 : 2, 7, 1, live ? H6[5] : H6[2]); R(-3, up ? 2 : 4, 7, 1, live ? H6[2] : H6[1]); R(2, 2, 1, 3, live ? H6[2] : H6[1]); // the housing: lit on top, a seam down its face
      R(-2, 3, 2, 1, live ? A3[1] : H6[1]); // her side's mark
      if (!live) { R(-1, 2, 3, 2, "#0a0a0e"); ctx.fillStyle = H6[1]; ctx.fillRect(1, py, 4, 1); ctx.fillRect(5, py + 1, 2, 1); ctx.fillRect(7, py + 2, 1, 1); } // a wrecked gun: a hole in the housing, the barrel hangs
      else { R(0, 3, 1, 1, ready ? (s.power ? "#5fe08a" : blink ? "#ff5a48" : H6[0]) : H6[0]); } // her ready lamp: green, red with the power out
      ctx.restore();
    }
  }
  function drawParts(ctx) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i], u = p.t / p.life, x = Math.round(p.x), y = Math.round(p.y);
      if (p.k === "spark") { ctx.fillStyle = u < 0.25 ? "#ffffff" : u < 0.55 ? "#ffe27a" : u < 0.8 ? "#ffb030" : "#b8361a"; ctx.fillRect(x, y, 1, 1); }
      else if (p.k === "debris") { if (u > 0.8 && ((x + y + frame) & 1)) continue; ctx.fillStyle = p.col; ctx.fillRect(x, y, p.size, p.size); }
      else if (p.k === "flame") { ctx.fillStyle = FIRE[Math.min(5, (u * 6) | 0)]; const z = u < 0.5 ? p.size : 1; ctx.fillRect(x, y, z, z); }
      else if (p.k === "drop") { ctx.fillStyle = u < 0.5 ? p.col : p.size; if (u < 0.8 || ((x + frame) & 1)) ctx.fillRect(x, y, 1, 1); }
      else if (p.k === "air") { ctx.fillStyle = u < 0.3 ? "#ffffff" : u < 0.65 ? "#bfe8ff" : "#5f8fb8"; if (u < 0.7 || ((x + y + frame) & 1)) ctx.fillRect(x, y, u < 0.2 ? 2 : 1, 1); }
      else if (p.k === "ember") { if (((frame + i) & 3) === 0) continue; ctx.fillStyle = u < 0.3 ? "#ffe27a" : u < 0.7 ? "#ffb030" : "#b8361a"; ctx.fillRect(x, y, 1, 1); }
      else if (p.k === "crew") { const turn = ((p.t * 1.5 + p.size) | 0) & 3; if (u > 0.85 && (frame & 2)) continue; ctx.fillStyle = p.col; if (turn & 1) ctx.fillRect(x, y, 2, 1); else ctx.fillRect(x, y, 1, 2); ctx.fillStyle = "#7fe0ff"; ctx.fillRect(x + (turn === 3 ? 1 : 0), y + (turn === 2 ? 1 : 0), 1, 1); } // someone in a suit, tumbling
      else if (p.k === "vent") { ctx.fillStyle = u < 0.4 ? "#eaf6ff" : u < 0.7 ? "#9ab8d4" : "#4a6484"; ctx.fillRect(x, y, 1, 1); }
      else { const z = 1 + ((u * 4) | 0); ctx.fillStyle = u < 0.3 ? "#3a3438" : u < 0.65 ? "#26242a" : "#17161c"; for (let a = 0; a < z; a++) for (let b = 0; b < z; b++) if (dith(x + a, y + b) > u * 0.9) ctx.fillRect(x + a, y + b, 1, 1); } // smoke: a puff that grows and thins
    }
  }
  function chunkPic(c) { // a piece cut off her, turning as it drifts: its frames are made once, it never changes
    if (!c.rf) { c.rf = {}; c.N = Math.max(c.w, c.h) > 24 ? 32 : 16; } const i = rotIdx(c.rot || 0, c.N); let f = c.rf[i]; if (f) return f;
    const { D, map } = rotMap(c.w, c.h, c.N, i); f = canvasOf(D, D); const cx = f.getContext("2d"), im = cx.createImageData(D, D), d = im.data, src = c.img;
    for (let q = 0; q < map.length; q++) { const m = map[q] * 4; if (m < 0 || !src[m + 3]) continue; const o4 = q * 4; d[o4] = src[m]; d[o4 + 1] = src[m + 1]; d[o4 + 2] = src[m + 2]; d[o4 + 3] = 255; }
    cx.putImageData(im, 0, 0); c.rf[i] = f; return f;
  }
  function explosions(ctx) { // the small flash of a hit: a disc of fire on the pixel grid, burning out from the middle
    for (const b of booms) { const u = b.t / b.life, R = Math.max(1, b.r * (1 - (1 - u) ** 3)), cx = Math.round(b.x), cy = Math.round(b.y), Ri = Math.ceil(R), S = Ri * 2 + 1, lv = FB.length >= S * S ? FB : (FB = new Int8Array(S * S * 2));
      for (let y = -Ri; y <= Ri; y++) for (let x = -Ri; x <= Ri; x++) { const d = Math.hypot(x, y) / R, k = d > 1 ? 9 : u * 7.5 - 1.2 + (1 - d) * (u > 0.45 ? 2.6 : -1.5) + d * 1.6 + (dith(cx + x, cy + y) - 0.5) * 1.6; lv[(y + Ri) * S + x + Ri] = k >= 6.5 ? -1 : k < 0 ? 0 : k | 0; }
      for (let c = 0; c < 7; c++) { ctx.fillStyle = FIRE[c]; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (lv[y * S + x] !== c) continue; let e = x; while (e + 1 < S && lv[y * S + e + 1] === c) e++; ctx.fillRect(cx - Ri + x, cy - Ri + y, e - x + 1, 1); x = e; } } }
  }
  function shocks(ctx) { // a ring of pixels racing out from a blast, the long rays of a big one, the star of a hit, the white-out
    for (const q of rings) { if (q.t < 0) continue; const u = q.t / q.life, R = q.r * (1 - (1 - u) ** 2), n = Math.max(12, Math.ceil(R * 6.3)), cx = Math.round(q.x), cy = Math.round(q.y); ctx.fillStyle = u < 0.25 ? "#ffffff" : u < 0.5 ? "#ffe27a" : u < 0.75 ? "#f0701e" : "#7a2a1a";
      for (let k = 0; k < n; k++) { const a = (k / n) * TAU, x = Math.round(cx + Math.cos(a) * R), y = Math.round(cy + Math.sin(a) * R * 0.8); if (dith(x, y) > u * 1.1 - 0.1) ctx.fillRect(x, y, 1, 1); } }
    for (const q of rays) { const u = q.t / q.life, a0 = q.len * u * 0.7, a1 = q.len * Math.min(1, u * 2.4); line(ctx, q.x + Math.cos(q.a) * a0, q.y + Math.sin(q.a) * a0, q.x + Math.cos(q.a) * a1, q.y + Math.sin(q.a) * a1, u < 0.4 ? "#fffbe0" : u < 0.7 ? "#ffb030" : "#b8361a", u < 0.4 ? 2 : 1, 1); }
    for (const q of stars) { const x = Math.round(q.x), y = Math.round(q.y), z = q.t < 2 ? q.z : 1; ctx.fillStyle = q.t < 3 ? "#ffffff" : "#ffe27a"; ctx.fillRect(x - z, y, z * 2 + 1, 1); ctx.fillRect(x, y - z, 1, z * 2 + 1); }
    if (flash > 0) { ctx.fillStyle = "#fffbe0"; if (flash > 2) ctx.fillRect(0, 0, W, H); else for (let y = 0; y < H; y += 2) ctx.fillRect(0, y + (flash & 1), W, 1); }
  }
  function arcs(ctx, s) { // the power going: lightning crawls over her for a moment
    for (const a of acts) if (a.what === "dark" && ((frame >> 1) & 1 || a.t < 0.3)) for (let n = 0; n < 2; n++) { let x = ox + rnd() * s.w, y = oy + s.h * (0.3 + rnd() * 0.4);
      for (let k = 0; k < 5; k++) { const nx = x + (rnd() - 0.5) * 26, ny = y + (rnd() - 0.5) * 16; line(ctx, x, y, nx, ny, k & 1 ? "#ffffff" : "#9ad8ff"); x = nx; y = ny; } ctx.fillStyle = "#ffffff"; ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3); }
  }
  function ours(ctx) { // our own rounds: a slug's tracer, a missile on its smoke, the beam
    for (const p of shots) { const u = p.t / p.dur;
      if (p.k === "slug") { const gx = W / 2 + (p.side ? 30 : -30), gy = H + 12, a = Math.max(0, u - 0.3), w = Math.max(1, Math.round(3 * (1 - u))); line(ctx, gx + (p.x - gx) * a, gy + (p.y - gy) * a, gx + (p.x - gx) * u, gy + (p.y - gy) * u, "#ffb030", w + 1, w); line(ctx, gx + (p.x - gx) * (u - 0.08), gy + (p.y - gy) * (u - 0.08), gx + (p.x - gx) * u, gy + (p.y - gy) * u, "#fffbe0", w, w); }
      else { const [x, y, z] = missileAt(p); ctx.fillStyle = "#d8dce8"; ctx.fillRect(x - (z >> 1), y - (z >> 1), z, z); ctx.fillStyle = (frame & 2) ? "#ffe27a" : "#ff8a3a"; ctx.fillRect(x - (z >> 1), y + (z >> 1) + 1, z, Math.max(1, z >> 1)); } }
    if (beam) { const [x, y] = beam, f = frame & 1, nx = W / 2, ny = H + 12; line(ctx, nx, ny, x, y, "#1c8adc", 7, 3); line(ctx, nx, ny, x, y, f ? "#7fe0ff" : "#3ad0ff", 4, 1); line(ctx, nx, ny, x, y, "#f4feff", 2, 1); ctx.fillStyle = "#ffffff"; ctx.fillRect(Math.round(x) - 1 - f, Math.round(y) - 1 - f, 3 + f * 2, 3 + f * 2); }
  }
  /** Paint the scene on ctx (W x H scene pixels, already cleared or painted with your sky): pieces adrift, her engine flames, the
   *  ship, her guns, then every effect, in the order the MultiPirates game lays them. */
  function draw(ctx, s) {
    for (const c of chunks) { const f = chunkPic(c), D = f.width; ctx.drawImage(f, Math.round(c.x + c.w / 2 - D / 2), Math.round(c.y + c.h / 2 - D / 2)); }
    if (s) { K = s.scale || 1; plumes(ctx, s); ctx.drawImage(shipPic(s), ox, oy); turrets(ctx, s); }
    drawParts(ctx); if (s) arcs(ctx, s); explosions(ctx); kit.draw(ctx, "in"); shocks(ctx); ours(ctx);
  }
  return {
    /** The scene is W x H pixels and the ship's top left is at (x, y) in it. */
    view(w, h, x, y) { W = w; H = h; ox = Math.round(x); oy = Math.round(y); },
    step, draw, landed, happened, shoot, beam: beamOn, emit, debris, call,
    /** Start over (a new ship): nothing left in the air. */
    clear() { parts = []; booms = []; rings = []; rays = []; stars = []; pending = []; acts = []; chunks = []; calls = []; shots = []; flash = 0; slugN = 0; popAt = -99; beam = null; kit.clear(); },
    /** The call-outs alive now, for the host to letter: [{ text, x, y, col, t, life }] in scene pixels. */
    get calls() { return calls; },
    get count() { return parts.length + booms.length + rings.length + rays.length + chunks.length + shots.length + kit.count + kit.smoke; },
  };
}
