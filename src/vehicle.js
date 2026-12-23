// What rolls on a street: the shared list's ground vehicles, each a small hull of her own, drawn by her own art pass.
import { buildShip, mulberry, paint } from "./ship.js";
import * as U from "./universe.mjs";

const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const hex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const hash = (x, y, s = 0) => { let h = Math.imul(x * 374761393 + y * 668265263 + s * 2147483647, 1274126177); h ^= h >>> 13; h = Math.imul(h, 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/**
 * What rolls on a street (the shared list's VEHICLES that keep to the ground): a buggy, a ground car, a van. Each is
 * a small hull of her own on wheels at a frontier world and on hover pads anywhere further along. Build one with
 * buildVehicle; the flying ones on that list are ships and the space car, built as they always were.
 * w, h: her side picture in px at scale 1. sec, deck, rows: her hull and rooms, as a ship type's. wheels: [where
 * along her, radius]. axle: the row her axles run on, a share of her height. glass: her cabin's cut (a GLASS entry of
 * her own). seat: where her driver's seat back shows through the side glass, a share of the glass's length.
 * head, tail: her lamps, each [the row it starts on as a share of her height, rows tall at scale 1]. wide: how wide
 * she is in metres, for her views from above and from her ends.
 */
export const GROUND = {
  // 2.9 m: an open runabout: a tub on big tyres, a roll cage over two seats, a short flat hood, a bar across her nose
  buggy: { w: 23, h: 16, deck: [0.2, 0.7], sec: [[0, 0.12, 0.5, 0.44, 0.62, 0.7], [0.12, 0.2, 0.44, 0.06, 0.7, 0.7], [0.2, 0.56, 0.06, 0.06, 0.7, 0.7], [0.56, 0.72, 0.06, 0.44, 0.7, 0.7], [0.72, 0.95, 0.44, 0.47, 0.7, 0.7], [0.95, 1, 0.47, 0.54, 0.7, 0.62]],
    rows: [[["engine", 0.14], ["bridge", 0.58], ["reactor", 0.28]]], wheels: [[0.19, 3], [0.81, 3]], axle: 0.75, plainRoof: true, ownTrim: true, spear: -1,
    glass: { cols: [0, 1.01], rows: [0, 1.01], noseRows: [0, 1.01], r: 0, belt: 0.44, end: 0.72, min: 2 }, open: true, seat: 0.45, head: [0.5, 2], tail: [0.5, 1], wide: 1.7 },
  // 3.6 m: a three-box saloon: a boot, a cabin with a raked screen front and back, a hood, chrome at both ends
  groundcar: { w: 28, h: 15, deck: [0.24, 0.8], sec: [[0, 0.05, 0.54, 0.48, 0.7, 0.8], [0.05, 0.2, 0.48, 0.47, 0.8, 0.8], [0.2, 0.33, 0.47, 0.07, 0.8, 0.8], [0.33, 0.55, 0.07, 0.07, 0.8, 0.8], [0.55, 0.72, 0.07, 0.47, 0.8, 0.8], [0.72, 0.95, 0.47, 0.5, 0.8, 0.8], [0.95, 1, 0.5, 0.57, 0.8, 0.72]],
    rows: [[["engine", 0.16], ["bridge", 0.56], ["reactor", 0.28]]], wheels: [[0.19, 2], [0.8, 2]], axle: 0.8, plainRoof: true, ownTrim: true, chrome: true, spear: -1, crease: 0.64,
    glass: { cols: [0, 0.3, 0.62, 1.01], rows: [0, 1.01], noseRows: [0, 1.01], r: 0, belt: 0.47, end: 0.72, min: 2 }, seat: 0.52, head: [0.55, 2], tail: [0.55, 2], wide: 1.8 },
  // 4.4 m: a panel van, one box from her tail to her screen
  van: { w: 34, h: 19, deck: [0.2, 0.78], sec: [[0, 0.04, 0.2, 0.12, 0.74, 0.78], [0.04, 0.68, 0.12, 0.12, 0.78, 0.78], [0.68, 0.82, 0.12, 0.42, 0.78, 0.78], [0.82, 0.97, 0.42, 0.48, 0.78, 0.78], [0.97, 1, 0.48, 0.56, 0.78, 0.72]], rows: [[["engine", 0.14], ["cargo", 0.42], ["bridge", 0.26], ["reactor", 0.18]]], wheels: [[0.18, 3], [0.8, 3]], plainRoof: true, head: [0.52, 2], tail: [0.3, 2], wide: 2.05 },
};
const CIVIL = ["#c8483a", "#d99a2b", "#3f7fbf", "#4f9a6a", "#8a8f98", "#d8d2c0", "#7a4fa0", "#2f8f96"].map(rgb), CHROME = ["#5a6068", "#aab2bc", "#eef2f6"];
/** Seven shades of one paint, dark to light, as a faction's hull ramp is. */
const ramp7 = (c) => [0.16, 0.34, 0.52, 0.72, 0.9, 1.08, 1.3].map((m, i) => hex(c.map((v) => (i < 5 ? v * m : v + (255 - v) * (m - 1) * 1.6))));
const GLS = [[9, 14, 26], [14, 24, 44], [22, 38, 66], [34, 58, 94]], OPEN = [[30, 28, 30], [18, 18, 22]], SEAT = [[58, 48, 44], [104, 88, 76], [146, 126, 108]], LAMP = { head: [255, 246, 204], tail: [255, 64, 48] }, TRIM = [[16, 17, 21], [34, 36, 43], [62, 66, 76]];

/**
 * A ground vehicle's art, over the plating buildShip gave her: her glass with a seat back showing through it, an
 * arch round each wheel, lamps at nose and tail, a bumper at each end, and what is her own (a buggy's cage and bar,
 * a saloon's chrome). It only paints plating that is there, so her layers and her damage are a ship's.
 */
function art(s, c) {
  const { part, P, gl, H, A, k } = c, { w, h } = s, T = s.type, wheeled = s.wheels.some((q) => !q.pad);
  const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && part[P(x, y)] > 0, body = (x, y) => x >= 0 && y >= 0 && x < w && y < h && part[P(x, y)] === 1;
  const rim = (x, y) => !on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1);
  const put = (x, y, col, fl) => { if (!body(x, y)) return false; const p = P(x, y); s.pc[p * 3] = col[0]; s.pc[p * 3 + 1] = col[1]; s.pc[p * 3 + 2] = col[2]; if (fl != null) s.flag[p] = fl; return true; };
  const at = (u) => Math.round(u * (w - 1)), row = (v) => Math.round(v * h);
  const first = (y) => { for (let x = 0; x < w; x++) if (body(x, y)) return x; return -1; }, last = (y) => { for (let x = w - 1; x >= 0; x--) if (body(x, y)) return x; return -1; };
  s.glow = new Uint8Array(w * h);
  if (T.ownTrim) {
  // her glass: lighter toward the roof, and through the side window a seat back with its headrest
  if (gl) { const sx = gl.x0 + Math.round((gl.x1 - gl.x0) * (T.seat ?? 0.45));
    for (let y = 0; y < h; y++) for (let x = gl.x0; x <= gl.x1; x++) { const p = P(x, y); if (gl.kind[p] !== 2) continue; const up = gl.sill - y, tall = Math.max(1, gl.sill - gl.top[x] - k);
      let col = T.open ? OPEN[up > tall * 0.5 ? 1 : 0] : GLS[Math.max(0, Math.min(3, Math.floor((up / tall) * 3.2)))];
      if (x >= sx && x < sx + k && up < Math.round(tall * 0.78)) col = up >= Math.round(tall * 0.78) - k ? SEAT[2] : SEAT[1]; // the seat back, its headrest on top
      else if (x >= sx - k && x < sx && up < k) col = SEAT[0]; // the cushion behind it, in shadow
      s.pc[p * 3] = col[0]; s.pc[p * 3 + 1] = col[1]; s.pc[p * 3 + 2] = col[2]; s.flag[p] = 4; } }
  // an arch round each wheel: the dark of the wheel well, then her panel again
  if (wheeled) for (const q of s.wheels) for (let y = q.y - q.r - 2 * k; y <= q.y + q.r; y++) for (let x = q.x - q.r - 2 * k; x <= q.x + q.r + 2 * k; x++) { const d = Math.hypot(x - q.x, y - q.y) - q.r - 0.3; if (d > 0 && d <= k && y < q.y && body(x, y) && !rim(x, y)) put(x, y, H[1]); }
  if (T.crease) { const y = row(T.crease); for (let x = at(0.04); x <= at(0.95); x++) if (body(x, y) && !rim(x, y) && !s.wheels.some((q) => !q.pad && Math.hypot(x - q.x, y - q.y) <= q.r + 0.3 + k)) put(x, y, H[2]); } // a crease along her side
  // bumpers: chrome on a saloon, a dark bar on anything else
  const bar = T.chrome ? [A[1], A[2]] : [TRIM[1], TRIM[2]];
  for (const [u0, u1] of [[0.94, 1.01], [0, 0.07]]) for (let x = at(u0); x <= Math.min(w - 1, at(u1)); x++) { const by = c.botY[x]; for (let y = by - 2 * k + 1; y <= by; y++) if (body(x, y) && (!rim(x, y) || y === by)) put(x, y, y === by - 2 * k + 1 ? bar[1] : bar[0]); }
  }
  // lamps: white at her nose, red at her tail, each just inside her outline; they are her glow (1 a headlamp, 2 a tail lamp)
  for (const [key, g] of [["head", 1], ["tail", 2]]) { const L = T[key]; if (!L) continue; const y0 = row(L[0]);
    for (let y = y0; y < y0 + L[1] * k; y++) { const e = g === 1 ? last(y) : first(y); if (e < 0) continue; for (let i = 0; i < k; i++) { const x = g === 1 ? e - 1 - i : e + 1 + i; if (put(x, y, LAMP[key], 1)) s.glow[P(x, y)] = g; } } }
  for (let p = 0; p < w * h; p++) if (part[p] === 6 && s.flag[p] === 2) s.glow[p] = 3; // and her pads' light (3)
  const mat = new Uint8Array(w * h); for (let p = 0; p < w * h; p++) mat[p] = !part[p] ? 0 : s.glow[p] === 1 ? 3 : s.glow[p] === 2 ? 4 : s.glow[p] === 3 ? 7 : part[p] === 6 ? (s.wheels[0].pad ? 6 : 5) : gl && gl.kind[p] === 2 ? 2 : part[p] === 1 ? 1 : 8;
  MAT.set(s, mat); // what each pixel is, as a view's: her wear goes by it
  // her measures, in px at this scale, for the views that are drawn from them
  const top = Array.from(c.topY), floor = Math.max(...c.botY);
  SHAPE.set(s, { w, h, top, roof: Math.min(...top), belt: gl ? gl.sill + 1 : row(0.45), floor, hood: top[at(0.88)], trunk: top[at(0.06)], gx0: gl ? gl.x0 : at(0.3), gx1: gl ? gl.x1 : at(0.7), wheels: s.wheels.map((q) => ({ ...q })), foot: s.foot,
    head: T.head ? [row(T.head[0]), T.head[1] * k] : null, tail: T.tail ? [row(T.tail[0]), T.tail[1] * k] : null });
}
const SHAPE = new WeakMap(), MAT = new WeakMap();

/** The views a ground vehicle is drawn in: from her side (the ship she is), from above, from ahead and from behind. */
export const VEHICLE_VIEWS = ["side", "top", "front", "back"];
const inRR = (u, v, x0, y0, x1, y1, r) => { if (u < x0 || u >= x1 || v < y0 || v >= y1) return false; const qx = Math.max(0, r - (u - x0), r - (x1 - u)), qy = Math.max(0, r - (v - y0), r - (y1 - v)); return qx * qx + qy * qy <= r * r; };
const TYRE = [[18, 18, 22], [34, 34, 40]], PAD = [30, 34, 42], PADLIT = [150, 235, 255], PLATE = [214, 210, 186];
/**
 * A ground vehicle from above or from an end, drawn from her side's own measures m (px at scale 1) so the three agree:
 * as long from above as she is from the side, as tall from an end, and G.wide metres across. Returns, per pixel, a
 * colour and what it is (1 body, 2 glass, 3 a headlamp, 4 a tail lamp, 5 a tyre, 6 a pad, 7 a pad's light, 8 trim).
 */
function drawView(id, view, G, m, pal, k, hover, dead) {
  const { H, A } = pal, Wd = Math.round(G.wide * 7.8), top = view === "top", front = view === "front", W1 = top ? m.w : Wd, H1 = top ? Wd : m.h, w = W1 * k, h = H1 * k, n = w * h;
  const col = new Uint8Array(n * 3), mat = new Uint8Array(n), buggy = id === "buggy", van = id === "van", inset = buggy ? 2 : 1, bar = G.chrome ? [A[1], A[2]] : [TRIM[1], TRIM[2]], cx = Wd / 2, fl = Math.floor;
  const topAt = (u) => m.top[Math.max(0, Math.min(m.w - 1, fl(u)))], q0 = m.wheels[0], lamp = (u0, u1, v0, v1) => (u, v) => u >= u0 && u < u1 && v >= v0 && v < v1;
  const fromAbove = (u, v) => { const y0 = inset, y1 = Wd - inset, L = m.w;
    if (inRR(u, v, 0, y0, L, y1, van ? 1.6 : 2.6)) { const e = Math.min(v - y0, y1 - v), th = topAt(u);
      if (u >= L - 1.5 && e >= 1 && e < 3.2) return [LAMP.head, 3]; if (u < 1.5 && e >= 1 && e < (van ? 2.2 : 3.2)) return [LAMP.tail, 4];
      if (u >= L - 1 || u < 1) return [bar[v < cx ? 1 : 0], 8]; // her bumpers
      if (th <= m.roof) return [e < 1 ? H[3] : van && fl(u) % 5 === 2 ? H[4] : v < cx - 1 ? H[5] : H[4], 1]; // her roof, lit on the near side; a van's is ribbed
      if (th < m.belt && u >= m.gx0 - 3 && u <= m.gx1 + 1.5) return e < 2 ? [H[e < 1 ? 3 : 4], 1] : [GLS[u > (m.gx0 + m.gx1) / 2 ? (topAt(u - 1) <= m.roof ? 3 : 2) : 1], 2]; // a screen, front or back, between its pillars
      if (buggy && u > m.gx1 && fl(v) !== fl(cx) && Math.abs(v - cx) < 2.5 && fl(u) % 2 === 0 && u < L - 3) return [H[2], 1]; // louvres in a buggy's hood
      return [e < 1 ? H[3] : !buggy && u > m.gx1 && fl(v) === fl(cx) ? H[5] : v < cx ? H[4] : H[3], 1]; } // hood and boot, a crease down the hood
    if (!buggy && u >= m.gx1 - 1 && u < m.gx1 + 0.5 && (v < y0 || v >= y1)) return [TRIM[1], 8]; // her mirrors
    if (buggy) for (const q of m.wheels) if (Math.abs(u - q.x - 0.5) <= q.r + 0.5 && (v < 3 || v >= Wd - 3)) return hover ? (v < 1 || v >= Wd - 1) && !dead ? [PADLIT, 7] : [PAD, 6] : [TYRE[fl(u) % 2], 5]; // a buggy's tyres stand outside her tub
    return null; };
  const fromEnd = (u, v) => { const x0 = inset, x1 = Wd - inset, e = Math.min(u - x0, x1 - u), deck = front ? m.hood : m.trunk, L = front ? m.head : m.tail, tw = buggy ? 3 : 2;
    if (v < m.belt && inRR(u, v, x0 + 1, m.roof, x1 - 1, m.belt + 3, 2.2)) { // her cabin: a screen between its pillars under her roof
      if (L && v >= L[0] && v < L[0] + L[1] && e >= 1 && e < 3 && u >= x0 + 2 && u < x1 - 2) return [front ? LAMP.head : LAMP.tail, front ? 3 : 4]; // lamps set high, on a van's corners
      const glassy = e >= 2.5 && v >= m.roof + 2;
      if (glassy && van && !front) { const d = Math.abs(u - cx); return d >= 1 && d < cx - x0 - 3 && v >= m.roof + 3 && v < m.roof + 6 ? [GLS[1], 2] : [fl(u) === fl(cx) ? H[2] : H[4], 1]; } // a van's back is two doors, a light in each
      if (glassy) { const d = Math.abs(u - cx) - (cx - x0) * 0.42, up = m.belt - v; if (Math.abs(d) < 1 && up < (m.belt - m.roof) * 0.55) return [SEAT[up >= (m.belt - m.roof) * 0.55 - 1 ? 2 : 1], 2]; // her seats' heads
        return [G.open ? OPEN[v < m.roof + 3 ? 1 : 0] : GLS[front ? (v < m.roof + 3 ? 3 : 2) : 1], 2]; }
      return [v < m.roof + 1 ? H[5] : u < cx ? H[4] : H[3], 1]; }
    if (inRR(u, v, x0, m.belt, x1, m.floor + 1, 1.6)) {
      if (L && v >= L[0] && v < L[0] + L[1] && e >= 1 && e < 3) return [front ? LAMP.head : LAMP.tail, front ? 3 : 4];
      if (v >= m.floor - 1) return !front && Math.abs(u - cx) < 2 && v < m.floor ? [PLATE, 8] : [bar[v < m.floor ? 1 : 0], 8]; // her bumper, her plate on the back
      if (front) { if (v < deck + 1) return [H[5], 1]; if (L && v >= L[0] && v < L[0] + Math.max(2, L[1]) && e >= 3.5) return [TRIM[fl(u) % 2 ? 2 : 1], 8]; return [H[v < L?.[0] ? 4 : 3], 1]; } // her hood from ahead, her grille between her lamps
      if (buggy) { const d = Math.hypot(u - cx, v - (m.belt + m.floor) / 2 + 0.5); if (d < 2.4) return d < 0.8 ? [A[1], 8] : [TYRE[d < 1.6 ? 1 : 0], 5]; } // a spare on a buggy's back
      if (van && fl(u) === fl(cx)) return [H[2], 1]; if (van && Math.abs(u - cx) >= 1 && Math.abs(u - cx) < 2 && fl(v) === m.belt + 2) return [A[2], 8]; // the seam of a van's doors, a handle each
      if (!van && !buggy && fl(v) === deck + 1) return [H[2], 1]; // the lid of her boot
      return [H[v < deck + 1 ? 5 : u < cx ? 4 : 3], 1]; }
    if (!buggy && v >= m.belt - 1.5 && v < m.belt && (u < x0 + 1 && u >= x0 - 1 || u >= x1 - 1 && u < x1 + 1)) return [TRIM[1], 8]; // her mirrors
    const side = u < cx ? u - (buggy ? 0 : x0) : (buggy ? Wd : x1) - u; // what she stands on, under each side
    if (hover) { if (side >= 0 && side < 4 && v > m.floor && v <= m.floor + 3) return v > m.floor + 2 && !dead ? [PADLIT, 7] : [PAD, 6]; return null; }
    if (side >= 0 && side < tw && v >= q0.y - q0.r && v < m.foot + 1) return [TYRE[fl(v) % 2 && side >= 1 ? 1 : 0], 5];
    return null; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const r = (top ? fromAbove : fromEnd)((x + 0.5) / k, (y + 0.5) / k); if (!r) continue; const p = y * w + x; col.set(r[0], p * 3); mat[p] = r[1]; }
  // one fine outline round her, and a line of light along what faces up
  const solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && mat[y * w + x] > 0, edge = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (solid(x, y) && (!solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1) || !solid(x, y + 1))) edge[y * w + x] = 1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x, t = mat[p]; if (!t || t === 3 || t === 4 || t === 7) continue;
    if (edge[p]) { col.set(t === 1 ? H[0] : [10, 10, 13], p * 3); if (t === 2) mat[p] = 1; } else if (t === 1 && y > 0 && edge[p - w] && !solid(x, y - 2)) col.set(H[6], p * 3); }
  return { w, h, col, mat };
}
const STEEL = [[24, 26, 33], [36, 40, 50], [52, 58, 72]];
/** A view as a ship: one layer of plating over dark steel, in one room (her works), so paint, punch, strip, shed, cool and small take her as they take any ship. */
function asShip(d, side, view) {
  const { w, h, col, mat } = d, n = w * h, s = { type: side.type, typeId: side.typeId, cockpit: null, name: side.name, faction: null, livery: null, w, h, fac: side.fac, scale: side.scale, bell: 0, len: side.len, tough: 0, seed: side.seed,
    plate: new Uint8Array(n), plate0: new Uint8Array(n), inner: new Uint8Array(n), frame: new Uint8Array(n), fc: new Uint8Array(n * 3), pc: col, ic: new Uint8Array(n * 3), room: new Uint8Array(n), sc: new Uint8Array(n), hot: new Uint8Array(n), hotList: [],
    flag: new Uint8Array(n), glow: new Uint8Array(n), img: new Uint8ClampedArray(n * 4), rooms: [null], turrets: [], bells: [], wheels: [], solid: 0, solid0: 0, power: true, changed: false, dirty: [0, 0, w, h], glass: null, hatch: null, vehicle: side.vehicle, drive: side.drive, view };
  const r = { id: 1, type: "reactor", label: "WORKS", crewed: false, x0: 0, x1: w - 1, y0: 0, y1: h - 1, total: 0, left: 0, air: 1, fire: 0, open: 0, dead: false, hurt: false, airless: false }; s.rooms.push(r);
  for (let p = 0; p < n; p++) { const t = mat[p]; if (!t) continue; const x = p % w, y = (p / w) | 0; s.plate[p] = s.plate0[p] = 1; s.inner[p] = t === 5 || t === 6 || t === 7 ? 1 : 2; s.room[p] = 1; r.total++; r.left++; s.solid++;
    s.ic.set(STEEL[(x + y) % 5 === 0 ? 2 : x % 3 === 0 ? 0 : 1], p * 3); if ((x % (5 * s.scale) === 0 || y % (5 * s.scale) === 0) && t === 1) { s.frame[p] = 2; s.fc.set(STEEL[2], p * 3); }
    s.flag[p] = t === 2 ? 4 : t === 3 || t === 4 ? 1 : t === 7 ? 2 : 0; s.glow[p] = t === 3 ? 1 : t === 4 ? 2 : t === 7 ? 3 : 0; }
  s.solid0 = s.solid; for (let y = h - 1; y >= 0 && s.foot == null; y--) for (let x = 0; x < w; x++) if (mat[y * w + x]) { s.foot = y; break; }
  MAT.set(s, mat); paint(s, 0, 0, w, h); return s;
}

/** What a pixel of a vehicle's glow layer says: 0 dark, 1 a headlamp, 2 a tail lamp, 3 a hover pad's light. */
export const GLOW = { head: 1, tail: 2, pad: 3 };
/** How worn a ground vehicle is built: 0 clean, 1 worn, 2 wrecked. */
export const WEAR = ["clean", "worn", "wrecked"];
const RUST = [122, 72, 40], PRIMER = [128, 124, 118], DEADLAMP = [46, 42, 44];
/**
 * Wear, drawn into her own layers so it is damage like any other: road dirt and soot are scorch (sc), a missing panel
 * is plating gone (the inside shows), a dent, rust and an off-colour panel are paint. A wrecked one also has her glass
 * smashed, her lamps out, her works broken (no power, and she cannot move), and she was built on flat tyres or dead pads.
 */
function wearDown(s, lv) {
  const { w, h, scale: k } = s, mat = MAT.get(s), n = w * h, rnd = mulberry((s.seed ^ 0x3ea7) + VEHICLE_VIEWS.indexOf(s.view) * 977), top = s.view === "top", W1 = Math.ceil(w / k), H1 = Math.ceil(h / k);
  const cell = (X, Y, fn) => { for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { const x = X * k + i, y = Y * k + j; if (x >= 0 && y >= 0 && x < w && y < h && mat[y * w + x]) fn(y * w + x, x, y); } };
  const line = new Uint8Array(n); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mat[y * w + x] && (x === 0 || y === 0 || x === w - 1 || y === h - 1 || !mat[y * w + x - 1] || !mat[y * w + x + 1] || !mat[y * w + x - w] || !mat[y * w + x + w])) line[y * w + x] = 1; // her outline keeps its ink
  const is = (X, Y, t) => X >= 0 && Y >= 0 && X < W1 && Y < H1 && mat[Y * k * w + X * k] === t, tone = (p, m) => { if (line[p]) return; for (let c = 0; c < 3; c++) s.pc[p * 3 + c] = Math.min(255, s.pc[p * 3 + c] * m); }, to = (p, c, t) => !line[p] && s.pc.set(mix([s.pc[p * 3], s.pc[p * 3 + 1], s.pc[p * 3 + 2]], c, t).map(Math.round), p * 3);
  const spot = (t = 1) => { for (let q = 0; q < 60; q++) { const X = 1 + ((rnd() * (W1 - 2)) | 0), Y = 1 + ((rnd() * (H1 - 2)) | 0); if (is(X, Y, t) && is(X + 1, Y, t) && is(X, Y + 1, t)) return [X, Y]; } return null; };
  // an off-colour panel, dents with a lit lip, rust where water sits, dirt thrown up from the road
  const pn = spot(); if (pn) for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (is(pn[0] + i, pn[1] + j, 1)) cell(pn[0] + i, pn[1] + j, (p) => to(p, PRIMER, 0.5));
  for (let d = 0; d < 2 + lv * 2; d++) { const c = spot(); if (!c) continue; for (let j = 0; j < 2; j++) for (let i = 0; i < 2 + (lv > 1 ? 1 : 0); i++) if (is(c[0] + i, c[1] + j, 1)) cell(c[0] + i, c[1] + j, (p) => tone(p, i === 0 && j === 0 ? 1.18 : 0.7)); }
  for (let Y = 0; Y < H1; Y++) for (let X = 0; X < W1; X++) { if (!is(X, Y, 1) && !is(X, Y, 8)) continue; const low = top ? 0.1 : Math.max(0, (Y / H1 - 0.55) / 0.45), rim = !is(X, Y + 1, 1) || !is(X - 1, Y, 1) || !is(X + 1, Y, 1);
    if (hash(X, Y, s.seed + 71) < (rim ? 0.07 : 0.018) * lv * lv) cell(X, Y, (p) => to(p, RUST, 0.72));
    if (hash(X, Y, s.seed + 72) < low * (lv > 1 ? 0.9 : 0.55)) cell(X, Y, (p) => { s.sc[p] = Math.max(s.sc[p], 1); }); }
  s.wear = lv; if (lv < 2) { paint(s, 0, 0, w, h); return s; }
  // wrecked: soot from a fire under her hood and one more, panels gone, glass smashed, lamps out
  const fires = [[top || s.view === "side" ? W1 * 0.82 : W1 * 0.5, H1 * 0.45], [W1 * (0.2 + rnd() * 0.4), H1 * (0.3 + rnd() * 0.4)]], R = Math.max(3.5, Math.min(W1, H1) * 0.5); if (!top && s.view !== "side") fires.length = 1;
  for (let Y = 0; Y < H1; Y++) for (let X = 0; X < W1; X++) { let d = 9; for (const f of fires) d = Math.min(d, Math.hypot(X - f[0], (Y - f[1]) * 1.3) / R); const q = 1.05 - d + (hash(X, Y, s.seed + 73) - 0.5) * 0.6; if (q > 0) cell(X, Y, (p) => { s.sc[p] = Math.max(s.sc[p], q > 0.85 ? 3 : q > 0.45 ? 2 : 1); }); }
  for (let g = 0; g < 3; g++) { const c = g === 0 ? [Math.round(fires[0][0]) - 2, Math.round(fires[0][1]) - 1] : spot(); if (!c) continue; const gw = 3 + ((rnd() * 3) | 0), gh = 2 + ((rnd() * 2) | 0);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const X = c[0] + i, Y = c[1] + j, corner = (i === 0 || i === gw - 1) && (j === 0 || j === gh - 1); if (is(X, Y, 1) && !(corner && hash(X, Y, s.seed + 74) < 0.6)) cell(X, Y, (p) => { if (s.plate[p]) { s.plate[p] = 0; s.stripped = (s.stripped || 0) + 1; } }); } }
  for (let Y = 0; Y < H1; Y++) for (let X = 0; X < W1; X++) if (is(X, Y, 2)) cell(X, Y, (p) => { if (hash(X, Y, s.seed + 75) < 0.7) { s.plate[p] = 0; s.stripped = (s.stripped || 0) + 1; } else to(p, [150, 170, 190], 0.25); });
  for (let p = 0; p < n; p++) if (mat[p] === 3 || mat[p] === 4 || mat[p] === 7) { s.pc.set(mat[p] === 7 ? PAD : DEADLAMP, p * 3); s.flag[p] = 0; s.glow[p] = 0; }
  // her works are broken behind her plating: no power, no moving
  for (const r of s.rooms) if (r && r.type === "reactor") { for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) { const p = y * w + x; if (s.room[p] === r.id && s.inner[p] && s.plate[p] && hash((x / k) | 0, (y / k) | 0, s.seed + 76) < 0.7) { s.inner[p] = 0; r.left--; } } for (let y = r.y0; y <= r.y1 && r.left >= r.total * 0.42; y++) for (let x = r.x0; x <= r.x1 && r.left >= r.total * 0.42; x++) { const p = y * w + x; if (s.room[p] === r.id && s.inner[p] && s.plate[p]) { s.inner[p] = 0; r.left--; } }
    r.hurt = true; r.dead = r.left < r.total * 0.45; }
  s.power = s.rooms.some((r) => r && r.type === "reactor" && !r.dead); paint(s, 0, 0, w, h); return s;
}
/**
 * Her glow layer as a picture: { w, h, img } (RGBA), only what is lit right now, in its own colour, the rest clear. A
 * ground vehicle's is her lamps and her pads (ship.glow); any other ship's is her lit windows, her engines and her
 * mast lamp. A lamp shot off, a dead room or no power leaves it dark. Draw it over a night scene, or blur it for a halo.
 */
export function glowImage(s) {
  const n = s.w * s.h, img = new Uint8ClampedArray(n * 4);
  for (let p = 0; p < n; p++) { const f = s.flag[p] & 7, lit = s.glow ? s.glow[p] > 0 : f === 1 || f === 2 || f === 3; if (!lit || !s.plate[p] || !s.power) continue; const r = s.rooms[s.room[p]]; if (r && r.dead) continue;
    img[p * 4] = s.pc[p * 3]; img[p * 4 + 1] = s.pc[p * 3 + 1]; img[p * 4 + 2] = s.pc[p * 3 + 2]; img[p * 4 + 3] = 255; }
  return { w: s.w, h: s.h, img };
}

/**
 * Build a vehicle of the shared list's VEHICLES. opt: seed or address (her seed is the address's), tech (1 wheels, 2
 * and 3 hover pads; default 1), paint (a "#rrggbb" of your own; default one of eight civil paints by her seed),
 * faction (for a flying one), scale, wear (0 clean, the default; 1 worn; 2 wrecked: a ground vehicle only), view ("side", the default; "top", "front" or "back" for a ground vehicle). A ship
 * like any other comes back: the same layers, the same damage. A view from above or from an end is the same vehicle
 * (her seed, her paint, her length, height and width in metres) as a ship of one room and one layer of plating: it
 * is painted, hit and shed like one, and it is not turned (project) or dressed inside.
 */
export function buildVehicle(id, opt = {}) {
  const v = U.VEHICLES[id]; if (!v) throw new Error("ship-gen: no vehicle " + id);
  if (!v.ground) return buildShip(v.ship === "car" ? { ...opt, cockpit: "car" } : { ...opt, type: v.ship });
  const seed = opt.seed ?? (opt.address ? U.seedOf(opt.address) & 0x7fffffff : 1), tech = opt.tech || 1, paint = opt.paint ? rgb(opt.paint) : CIVIL[mulberry(seed ^ 0x51ed)() * CIVIL.length | 0];
  const wear = Math.max(0, Math.min(2, opt.wear | 0)), view = opt.view || "side"; if (!VEHICLE_VIEWS.includes(view)) throw new Error("ship-gen: no view " + view);
  const G = GROUND[id], s = buildShip({ seed, scale: opt.scale, type: { ...G, dead: wear > 1, glass: undefined, glassCut: G.glass, id, name: v.name, len: v.len, car: true, ground: true, drive: v.drive[tech], armor: 1, sag: 0, bells: [], fin: 0, skeg: 0, guns: [], art,
    style: { hull: ramp7(paint), accent: CHROME, win: "#bfe8e0", family: "round", glass: "wrap", door: "hinged" } } });
  s.vehicle = id; s.drive = v.drive[tech]; s.view = "side"; s.wear = 0;
  if (view === "side") return wear ? wearDown(s, wear) : s;
  const k = s.scale, one = k === 1 ? s : buildVehicle(id, { ...opt, seed, scale: 1, view: "side", wear: wear > 1 ? 2 : 0 }); // her side at scale 1 gives the measures
  const t = asShip(drawView(id, view, G, SHAPE.get(one), { H: s.fac.hull.map(rgb), A: s.fac.accent.map(rgb) }, k, s.drive === "hover", wear > 1), s, view);
  t.wear = 0; return wear ? wearDown(t, wear) : t;
}
