// What rolls on a street: the shared list's ground vehicles, each a small hull of her own, drawn by her own art pass.
import { buildShip, mulberry } from "./ship.js";
import * as U from "./universe.mjs";

const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const hex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/**
 * What rolls on a street (the shared list's VEHICLES that keep to the ground): a buggy, a ground car, a van. Each is
 * a small hull of her own on wheels at a frontier world and on hover pads anywhere further along. Build one with
 * buildVehicle; the flying ones on that list are ships and the space car, built as they always were.
 * w, h: her side picture in px at scale 1. sec, deck, rows: her hull and rooms, as a ship type's. wheels: [where
 * along her, radius]. axle: the row her axles run on, a share of her height. glass: her cabin's cut (a GLASS entry of
 * her own). seat: where her driver's seat back shows through the side glass, a share of the glass's length.
 * head, tail: her lamps, each [the row it starts on as a share of her height, rows tall at scale 1].
 */
export const GROUND = {
  // 2.9 m: an open runabout: a tub on big tyres, a roll cage over two seats, a short flat hood, a bar across her nose
  buggy: { w: 23, h: 16, deck: [0.2, 0.7], sec: [[0, 0.12, 0.5, 0.44, 0.62, 0.7], [0.12, 0.2, 0.44, 0.06, 0.7, 0.7], [0.2, 0.56, 0.06, 0.06, 0.7, 0.7], [0.56, 0.72, 0.06, 0.44, 0.7, 0.7], [0.72, 0.95, 0.44, 0.47, 0.7, 0.7], [0.95, 1, 0.47, 0.54, 0.7, 0.62]],
    rows: [[["engine", 0.14], ["bridge", 0.58], ["reactor", 0.28]]], wheels: [[0.19, 3], [0.81, 3]], axle: 0.75, plainRoof: true, ownTrim: true, spear: -1,
    glass: { cols: [0, 1.01], rows: [0, 1.01], noseRows: [0, 1.01], r: 0, belt: 0.44, end: 0.72, min: 2 }, open: true, seat: 0.45, head: [0.5, 2], tail: [0.5, 1] },
  // 3.6 m: a three-box saloon: a boot, a cabin with a raked screen front and back, a hood, chrome at both ends
  groundcar: { w: 28, h: 15, deck: [0.24, 0.8], sec: [[0, 0.05, 0.54, 0.48, 0.7, 0.8], [0.05, 0.2, 0.48, 0.47, 0.8, 0.8], [0.2, 0.33, 0.47, 0.07, 0.8, 0.8], [0.33, 0.55, 0.07, 0.07, 0.8, 0.8], [0.55, 0.72, 0.07, 0.47, 0.8, 0.8], [0.72, 0.95, 0.47, 0.5, 0.8, 0.8], [0.95, 1, 0.5, 0.57, 0.8, 0.72]],
    rows: [[["engine", 0.16], ["bridge", 0.56], ["reactor", 0.28]]], wheels: [[0.19, 2], [0.8, 2]], axle: 0.8, plainRoof: true, ownTrim: true, chrome: true, spear: -1, crease: 0.64,
    glass: { cols: [0, 0.3, 0.62, 1.01], rows: [0, 1.01], noseRows: [0, 1.01], r: 0, belt: 0.47, end: 0.72, min: 2 }, seat: 0.52, head: [0.55, 2], tail: [0.55, 2] },
  // 4.4 m: a panel van, one box from her tail to her screen
  van: { w: 34, h: 19, deck: [0.2, 0.78], sec: [[0, 0.04, 0.2, 0.12, 0.74, 0.78], [0.04, 0.68, 0.12, 0.12, 0.78, 0.78], [0.68, 0.82, 0.12, 0.42, 0.78, 0.78], [0.82, 0.97, 0.42, 0.48, 0.78, 0.78], [0.97, 1, 0.48, 0.56, 0.78, 0.72]], rows: [[["engine", 0.14], ["cargo", 0.42], ["bridge", 0.26], ["reactor", 0.18]]], wheels: [[0.18, 3], [0.8, 3]], plainRoof: true, head: [0.52, 2], tail: [0.3, 2] },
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
}

/**
 * Build a vehicle of the shared list's VEHICLES. opt: seed or address (her seed is the address's), tech (1 wheels, 2
 * and 3 hover pads; default 1), paint (a "#rrggbb" of your own; default one of eight civil paints by her seed),
 * faction (for a flying one), scale. A ship like any other comes back: the same layers, the same damage.
 */
export function buildVehicle(id, opt = {}) {
  const v = U.VEHICLES[id]; if (!v) throw new Error("ship-gen: no vehicle " + id);
  if (!v.ground) return buildShip(v.ship === "car" ? { ...opt, cockpit: "car" } : { ...opt, type: v.ship });
  const seed = opt.seed ?? (opt.address ? U.seedOf(opt.address) & 0x7fffffff : 1), tech = opt.tech || 1, paint = opt.paint ? rgb(opt.paint) : CIVIL[mulberry(seed ^ 0x51ed)() * CIVIL.length | 0];
  const G = GROUND[id], s = buildShip({ seed, scale: opt.scale, type: { ...G, glass: undefined, glassCut: G.glass, id, name: v.name, len: v.len, car: true, ground: true, drive: v.drive[tech], armor: 1, sag: 0, bells: [], fin: 0, skeg: 0, guns: [], art,
    style: { hull: ramp7(paint), accent: CHROME, win: "#bfe8e0", family: "round", glass: "wrap", door: "hinged" } } });
  s.vehicle = id; s.drive = v.drive[tech]; return s;
}
