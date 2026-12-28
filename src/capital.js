// A capital ship: too big to be a type, each her own hull, drawn true size and laid out by hand from her numbers.
//
// The first is the Kestrel hull, HSC-07, the drop carrier you walk in Hardstep: 275 m, so 2,145 px at the kit's 7.8 px
// a metre. She is a ship like any other (the same layers, the same damage, peel, shed, the turned view), only long: a
// game or the lab moves a camera along her. Her rooms are the shared list's (CAPITALS.kestrel), each on its own level,
// placed along her in the order you meet them aboard, and dressed by src/inside.js.
//
// Her frame of reference is her own, in units of 1.6 m: X from the stern (-94) to the bow (78), Y up from her keel
// (-2) to her mast (72). We look at her starboard side, so the island, the stack and the bridge's glass face us and her
// bow is to the right; the port outrigger shows only where it runs out past her stern.

import { COCKPIT_CUTS } from "./cuts.js";
import { paint, mulberry, PX_PER_M, gradeFor} from "./ship.js";
import { prepEnds } from "./view.js";
import { dress } from "./inside.js";
import * as U from "./universe.mjs";

const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const hash = (x, y, s = 0) => { let h = Math.imul(x * 374761393 + y * 668265263 + s * 2147483647, 1274126177); h ^= h >>> 13; h = Math.imul(h, 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const GLYPH = { H: ["101", "101", "111", "101", "101"], S: ["111", "100", "111", "001", "111"], C: ["111", "100", "100", "100", "111"], 0: ["111", "101", "101", "101", "111"], 7: ["111", "001", "001", "010", "010"], 1: ["010", "110", "010", "010", "111"], 2: ["111", "001", "111", "100", "111"], 3: ["111", "001", "011", "001", "111"] };

/**
 * The capital hulls. box: her extent in her own units (x stern to bow, y keel to mast top); unit: metres a unit.
 * style: her paint, as a faction's (navy grey steel; her livery stripe's ochre as the accent until the list says whose
 * she is). decks: each level's floor and deckhead (y). rooms: where each room of the list stands, as boxes
 * [x0, x1, y0, y1] (a room may be more than one box). tiers: how many floors a room is cut into (her decks are 16 to
 * 19 m tall: a mess or a row of berths is several floors of one room). shafts: each lift's shaft. links: the doors
 * between rooms. drives: [y, face x, radius, root x]. mounts: where each mount of the list stands.
 */
export const CAPITAL_HULLS = {
  kestrel: {
    box: { x: [-94, 78], y: [-2, 72] }, unit: 1.6, armor: 3,
    style: { hull: ["#0a0c12", "#1c2029", "#3a4050", "#4c5468", "#5c6478", "#80869a", "#c2c8d4"], accent: ["#4a3010", "#96642c", "#d8a050"], win: "#ffd28c", family: "straight", glass: "plain", door: "blast" },
    decks: { 0: [50, 56], 1: [18, 30], 2: [8, 18], 3: [-2, 8] },
    rooms: {
      bridge: [[-2, 20, 50, 56]],
      war: [[46, 78, 18, 30]], corridor: [[-58, 46, 18, 20.4]], "empty-1a": [[34, 46, 20.4, 30]], quarters: [[18, 28, 20.4, 30]], sim: [[2, 15, 20.4, 30]], medbay: [[-12, 2, 20.4, 30]],
      lounge: [[-24, -12, 20.4, 30]], heads: [[-30, -24, 20.4, 30]], berths: [[-44, -30, 20.4, 30]], mess: [[-58, -44, 20.4, 30]],
      hangar: [[-58, 20, 8, 18], [-57, -41, -2, 5.6]], ready: [[20, 28, 13, 18]], passage: [[20, 28, 8, 13]], engineering: [[-74, -61, -2, 30]],
      "airlock-1": [[34, 40, 10.6, 16]], "airlock-2": [[34, 40, 4.6, 10]], "airlock-3": [[34, 40, -1.4, 4]],
      spine3: [[-58, 28, 5.6, 8]], range: [[20, 28, -2, 5.6]], market: [[6, 20, -2, 5.6]], magazine: [[-4, 6, -2, 5.6]], "empty-3a": [[-10, -4, -2, 5.6]], workshop: [[-20, -10, -2, 5.6]], cargo: [[-41, -23, -2, 5.6]],
    },
    tiers: { bridge: 2, "empty-1a": 4, quarters: 4, sim: 4, medbay: 4, lounge: 2, heads: 4, berths: 4, mess: 4, ready: 2, passage: 2, range: 3, market: 3, magazine: 2, workshop: 2 },
    shafts: { fore1: [31, 34, -2, 30], fore2: [28, 31, -2, 30], freight: [-23, -20, -2, 10.5], island: [15, 18, 18, 54], aft: [-61, -58, -2, 30] },
    links: [["corridor", "war"], ["corridor", "quarters"], ["corridor", "sim"], ["corridor", "mess"], ["corridor", "berths"], ["corridor", "heads"], ["corridor", "medbay"], ["corridor", "lounge"], ["corridor", "empty-1a"],
      ["passage", "ready"], ["passage", "hangar"], ["ready", "hangar"], ["passage", "airlock-1"], ["passage", "airlock-2"], ["passage", "airlock-3"],
      ["spine3", "market"], ["spine3", "range"], ["spine3", "cargo"], ["spine3", "workshop"], ["cargo", "workshop"], ["spine3", "empty-3a"], ["spine3", "magazine"], ["market", "magazine"]],
    drives: [[6, -94, 4, -86], [11, -87, 7.6, -78], [5.5, -84, 3.6, -78], [15.5, -84, 3.6, -78]],
    mounts: { "mount-a": { x: 37, up: 1.2, dir: 1 }, "mount-b": { x: 27, up: 4.8, dir: 1 }, "mount-x": { x: -56, up: 1.2, dir: -1 }, "mount-aa1": { x: 38, near: true }, "mount-aa2": { x: 38 }, "mount-aa3": { x: -62, near: true }, "mount-aa4": { x: -62 }, cells: { x: -25 } },
    number: "HSC 07",
  },
};

// what a pixel of her outside is, beside its part: each is painted its own way
const T = { HULL: 0, DARK: 1, ISLE: 2, POD: 3, HOUSE: 4, GUN: 5, BARB: 6, TUB: 7, SPON: 8, STRAKE: 9, CELL: 10, VENT: 11, FAR: 12, BARREL: 13, MAST: 14, STACK: 15, MOUTH: 16 };
const BASE = { [T.DARK]: 2.6, [T.ISLE]: 4.2, [T.HOUSE]: 4.8, [T.GUN]: 4.2, [T.BARB]: 2.8, [T.TUB]: 2.8, [T.SPON]: 4.4, [T.STRAKE]: 3, [T.CELL]: 2.6, [T.VENT]: 3, [T.FAR]: 2.2, [T.BARREL]: 3.6, [T.MAST]: 3.4, [T.STACK]: 2.6 };
const GLS = [[7, 10, 20], [11, 18, 34], [17, 29, 52], [26, 44, 74]], COWL = [3, 4, 8];

/**
 * The pane of the carrier's bridge at a point of its glass box (ux -2 to 20, uy 50 to 56), or -1 for its edge. From her cut:
 * where her posts stand along her side, and how high the rail runs. The box is drawn far larger than the cut's grid, so its
 * lines are ruled, not stepped.
 */
const pane = (() => { const rows = COCKPIT_CUTS.kestrel.rows.split("/").map((r) => r.replace(/(\d+)(.)/g, (_, n, ch) => ch.repeat(+n))).filter((r) => /[a-z]/.test(r)), W = rows[0].length, foot = rows[Math.floor(rows.length * 0.7)];
  const posts = [...foot].flatMap((ch, x) => (x && ch !== "." && foot[x - 1] !== "." && ch !== foot[x - 1] ? [x / W] : [])), mid = Math.floor(((posts[posts.length - 1] + 1) / 2) * W), col = rows.map((r) => r[mid]).filter((ch) => ch !== "."), rail = col.lastIndexOf(col[0]) / col.length;
  return (ux, uy) => { const u = (ux + 1.7) / 21.4, v = (55.6 - uy) / 5.2; return u < 0 || u >= 1 || v < 0 || v >= 1 ? -1 : posts.filter((p) => u >= p).length * 2 + (v > rail ? 1 : 0); }; })();
/**
 * Build a capital ship of the shared list's CAPITALS ("kestrel"). opt: seed or address (her seed is the address's),
 * tough (extra hit points on her plate). She is built at scale 1 only: true size. A ship like any other comes back
 * (arrays only, no canvas), with her own extras: s.capital (her id), s.levels, s.lifts (each shaft and the levels it
 * stops at), s.mounts; each room carries key (its id in the list), kind (its BIG_ROOMS kind), level, and type (the
 * small-ship room it counts as, which the damage rules go by).
 */
export function buildCapital(id = "kestrel", opt = {}) {
  const rec = U.CAPITALS[id], sp = CAPITAL_HULLS[id]; if (!rec || !sp) throw new Error("ship-gen: no capital " + id);
  const seed = opt.seed ?? (opt.address ? U.seedOf(opt.address) & 0x7fffffff : 1), tier = opt.tough || 0, rnd = mulberry(seed), grade = gradeFor(opt.grade, id), thick = U.GLASS_GRADES[grade].plate;
  const [BX0, BX1] = sp.box.x, [BY0, BY1] = sp.box.y, w = Math.round(rec.len * PX_PER_M), Q = (w - 1) / (BX1 - BX0), h = Math.round((BY1 - BY0) * Q), n = w * h;
  const X = (v) => Math.round((v - BX0) * Q), Y = (v) => Math.round((BY1 - v) * Q), P = (x, y) => y * w + x;
  const fac = { name: rec.name.toLowerCase(), ...sp.style };
  const type = { id, name: rec.name, kind: rec.type, capital: true, len: rec.len, w, h, armor: sp.armor, role: rec.role, maker: rec.maker, guns: rec.mounts.map((m) => m[2]), style: sp.style };
  const s = { type, typeId: id, capital: id, cockpit: null, name: rec.name, faction: null, livery: null, w, h, fac, scale: 1, bell: 0, len: rec.len, tough: tier, seed,
    plate: new Uint8Array(n), plate0: new Uint8Array(n), inner: new Uint8Array(n), frame: new Uint8Array(n), fc: new Uint8Array(n * 3), pc: new Uint8Array(n * 3), ic: new Uint8Array(n * 3), room: new Uint8Array(n), sc: new Uint8Array(n), hot: new Uint8Array(n), hotList: [],
    flag: new Uint8Array(n), img: new Uint8ClampedArray(n * 4), rooms: [null], turrets: [], bells: [], solid: 0, solid0: 0, power: true, changed: false, dirty: [0, 0, w, h], glass: null, hatch: null };
  // ----- the silhouette -----
  const part = new Uint8Array(n), tag = new Uint8Array(n), shade = new Float32Array(n);
  /** Fill a box given in her own units. test(x, y in units): false leaves a pixel out. over: paint over what is there. */
  const fill = (pt, tg, x0, x1, y0, y1, test, over = true) => { const ya = Math.max(0, Y(y1)), yb = Math.min(h, Y(y0)), xa = Math.max(0, X(x0)), xb = Math.min(w, X(x1));
    for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) { const p = P(x, y); if (!over && part[p]) continue; if (test && !test(x / Q + BX0, BY1 - y / Q)) continue; part[p] = pt; tag[p] = tg; shade[p] = (y - ya) / Math.max(1, yb - ya - 1); } };
  const m = sp.mounts, drv = sp.drives;
  // the outrigger down her port side, seen past her stern, and the drive at its end
  fill(2, T.FAR, -86, -78, 0, 12, (x, y) => y >= (-80 - x) * 0.25 - 1);
  const bell = (i) => { const [cy, face, r, root] = drv[i], len = root - face; s.bells.push({ x: X(face), y: Y(cy), r: Math.round(r * Q * 0.8) });
    fill(4, 1 + i, face, root, cy - r, cy + r, (x, y) => Math.abs(y - cy) < r * (0.84 + 0.16 * Math.min(1, (root - x) / len))); };
  bell(0);
  // decks 2 and 3: the long hull, square at the stern and at the airlocks' face; deck 1 out over them to the bow's point
  fill(1, T.HULL, -74, 40, -2, 18, (x, y) => y >= -2 + Math.max(0, x - 39.3) && y >= -2 + Math.max(0, -73.3 - x));
  fill(1, T.HULL, -74, 78, 16, 30, (x, y) => y <= 30 - Math.max(0, x - 70) * 0.3 && (x < 40 ? y >= 18 : y >= 16 + Math.max(0, x - 60) * (6.5 / 18)), false);
  fill(1, T.DARK, -78, -74, 0, 24); // the stern's block, and her three drives out of it
  bell(1); bell(2); bell(3);
  // the roof: vents and hatches by her seed, clear of what stands on it
  const taken = (x, bw) => x + bw > 50 || (x + bw > -20 && x < 22) || (x + bw > -38 && x < -12) || ["mount-a", "mount-b", "mount-x"].some((k) => x + bw > m[k].x - 8 && x < m[k].x + 8);
  for (let i = 0; i < 60; i++) { const x = -70 + rnd() * 116, bw = 2 + rnd() * 4, bh = 0.5 + rnd() * 1.2, vent = rnd() < 0.4; if (!taken(x, bw)) fill(2, vent ? T.VENT : T.DARK, x, x + bw, 30, 30 + bh); }
  fill(2, T.CELL, -36, -14, 30, 30.7); // the missile cells, flush in her roof
  // the main battery on her middle line: A and B forward (B raised to fire over A), X aft
  for (const k of ["mount-x", "mount-b", "mount-a"]) { const { x: mx, up, dir } = m[k], by = 30 + up;
    fill(2, T.BARB, mx - 5.2, mx + 5.2, 30, by, (x, y) => Math.abs(x - mx) < 5.2 - (y - 30) * 0.12);
    fill(2, T.GUN, mx - 6, mx + 6, by, by + 3.6, (x, y) => (x - mx) * dir <= 5.4 - Math.max(0, y - by - 1.6) * 1.1 && (x - mx) * dir >= -5.8 + Math.max(0, y - by - 2.6) * 0.8);
    const b0 = Math.min(mx + 4 * dir, mx + 18.2 * dir), b1 = Math.max(mx + 4 * dir, mx + 18.2 * dir);
    fill(3, T.BARREL, b0, b1, by + 1.5, by + 2.7, (x, y) => { const d = (x - mx) * dir, half = d < 8 ? 0.6 : d > 17 ? 0.5 : 0.32; return Math.abs(y - by - 2.1) < half; }, false); }
  // the island on her starboard roof: base, tower, the brackets that carry the glass out over her side, the bridge's glass box, its roof, the sensor house, the mast
  fill(2, T.STACK, -18, -6, 30, 45, (x, y) => x >= -18 + (y - 30) * (2 / 15) && x <= -6 - (y - 30) / 15);
  fill(2, T.ISLE, -6, 20, 30, 40); fill(2, T.ISLE, -1, 18, 40, 50);
  fill(2, T.DARK, -6.5, 20.5, 39.5, 40); fill(2, T.DARK, -1.5, 18.5, 44, 45); fill(2, T.DARK, -2.5, 20.5, 49.5, 50);
  for (const x of [-1, 5, 11, 17]) fill(2, T.DARK, x, x + 1, 45, 49.5);
  fill(2, T.POD, -2, 20, 50, 56); fill(2, T.DARK, -3, 21, 56, 57); fill(2, T.HOUSE, 3, 15, 57, 61);
  fill(3, T.MAST, 8.5, 9.5, 61, 70); fill(3, T.MAST, 6.5, 11.5, 66, 66.5); fill(3, T.MAST, 7, 11, 69.6, 71.4, (x, y) => Math.abs(y - 69.8 - (x - 9) * (x - 9) * 0.35) < 0.35);
  // the airlocks' mouths in her square face, and the door in her belly
  const locks = ["airlock-1", "airlock-2", "airlock-3"].map((k) => sp.rooms[k][0]);
  for (const [, , y0, y1] of locks) for (let y = Y(y1 - 0.5); y < Y(y0 + 0.5); y++) for (let x = X(38.2); x < X(40); x++) { part[P(x, y)] = 0; tag[P(x, y)] = 0; }
  // ----- her hull line in every column, for the shading and the frame -----
  const topY = new Int16Array(w).fill(-1), botY = new Int16Array(w).fill(-1);
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (part[P(x, y)] === 1) { if (topY[x] < 0) topY[x] = y; botY[x] = y; }
  // ----- rooms: the list's, each on its level, then the lift shafts, then her drive room (not a room you walk: it is what moves her) -----
  const lifts = [], deckOf = (k) => rec.rooms.find((r) => r[0] === k)[2];
  const mk = (key, kind, level, boxes, ty) => { const r = { id: s.rooms.length, key, kind, level, type: ty || U.BIG_ROOMS[kind].as, label: (kind ? U.BIG_ROOMS[kind].name : "Drives").toUpperCase(), crewed: kind ? U.BIG_ROOMS[kind].crewed : false,
      x0: w, x1: -1, y0: h, y1: -1, boxes: boxes.map(([a, b, c, d]) => [X(a), X(b) - 1, Y(d), Y(c) - 1]), total: 0, left: 0, air: 1, fire: 0, open: 0, dead: false, hurt: false, airless: false };
    s.rooms.push(r); return r; };
  for (const [key, kind, level] of rec.rooms) mk(key, kind, level, sp.rooms[key]);
  for (const key in rec.lifts) { const r = mk(key, "lift", Math.min(...rec.lifts[key]), [sp.shafts[key]]); r.lift = true; r.stops = rec.lifts[key].slice(); lifts.push(r); }
  mk("drives", null, 2, [[-78, -74, 0, 24]], "engine");
  const claim = (r) => { for (const [x0, x1, y0, y1] of r.boxes) for (let y = Math.max(0, y0); y <= Math.min(h - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(w - 1, x1); x++) { const p = P(x, y); if ((part[p] !== 1 && part[p] !== 2) || s.room[p]) continue; s.room[p] = r.id;
    if (x < r.x0) r.x0 = x; if (x > r.x1) r.x1 = x; if (y < r.y0) r.y0 = y; if (y > r.y1) r.y1 = y; } };
  for (const r of lifts) claim(r); for (const r of s.rooms) if (r && !r.lift) claim(r); // a shaft is its own room through every deck it passes
  // ----- the plating -----
  const H = fac.hull.map(rgb), A = fac.accent.map(rgb), WIN = rgb(fac.win), put = (arr, p, c) => { arr[p * 3] = c[0]; arr[p * 3 + 1] = c[1]; arr[p * 3 + 2] = c[2]; };
  const edge = (x, y) => x < 0 || y < 0 || x >= w || y >= h || !part[P(x, y)];
  const PW = Math.round(6 * Q), PH = Math.round(3 * Q), yRoof = Y(30); // panels six units long and three high, each its own shade
  const num = sp.number, NP = 1.6, NX = -12, NY = 20.6, numAt = (x, y) => { const u = x - NX, wd = num.length * 4 * NP - NP; if (u < 0 || u >= wd || y < NY || y >= NY + 5 * NP) return false; const c = Math.floor(u / NP), g = GLYPH[num[Math.floor(c / 4)]]; return !!g && c % 4 !== 3 && g[4 - Math.floor((y - NY) / NP)][c % 4] === "1"; };
  const lockNo = (x, y) => { for (let i = 0; i < 3; i++) { const u = Math.floor((x - 35.4) / 0.45), v = Math.floor((locks[i][3] - 0.9 - y) / 0.45); if (u >= 0 && u < 3 && v >= 0 && v < 5 && GLYPH[i + 1][v][u] === "1") return true; } return false; };
  const strake = (x, y) => { for (let i = 0; i < 5; i++) { const x0 = 44 + 5.5 * i, yy = 19.2 + 0.15 * i; if (x >= x0 && x < x0 + 9 && Math.abs(y - yy) < 0.6) return true; } return false; };
  const tub = (x, y) => (Math.abs(x - 38) < 5 || Math.abs(x + 62) < 5) && y >= 26 && y < 28.5;
  let panes = 0; const lights = new Set();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = P(x, y), pt = part[p]; if (!pt) continue;
    const ux = x / Q + BX0, uy = BY1 - y / Q, tg = tag[p], v = shade[p]; let c, hp = sp.armor + Math.min(2, tier), lit = 0;
    const out = edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1);
    if (pt === 4) { const [cy, face, r] = drv[tg - 1], t = (uy - cy) / r; // a drive: a ringed bell, its face lit
      c = H[clamp(Math.round(4.7 - (t + 1) * 1.6 - (tg === 1 ? 1 : 0)), 1, 5)]; if ((ux - BX0) % 1.5 < 0.17) c = H[1]; hp = 2; if (ux < face + 0.5 && Math.abs(t) < 0.74) { c = Math.abs(t) < 0.45 ? [214, 248, 255] : [150, 220, 250]; lit = 2; } }
    else if (tg === T.POD) { // the bridge's glass: her own windows as her pilot sees them (COCKPIT_CUTS), the consoles' light low behind it
      const id = pane(ux, uy), left = pane(ux - 3 / Q, uy), up = pane(ux, uy + 3 / Q), fr = id < 0 || (left >= 0 && left !== id) || (up >= 0 && up !== id);
      if (fr) c = H[uy > 55.6 || (id >= 0 && pane(ux - 1 / Q, uy) !== id) || (id >= 0 && pane(ux, uy + 1 / Q) !== id) ? 5 : 3]; else { lights.add(id); c = GLS[clamp(Math.floor(((uy - 50.4) / 5.2) * 4), 0, 3)]; hp = thick; lit = 4; panes++;
        if (uy < 51.9) { const cw = (ux + 2) % 5; if (cw > 1.2 && cw < 4.4) { c = COWL; if (uy > 51.5 && Math.floor(ux * 3) % 3 === 0) { c = hash(x, y, seed) < 0.6 ? WIN : [127, 216, 255]; lit = 1; } } } } }
    else if (pt === 3) { c = H[clamp(Math.round(BASE[tg] + 1 - v * 2), 1, 5)]; hp = 1; if (tg === T.BARREL) { const mk2 = ["mount-a", "mount-b", "mount-x"].map((k) => m[k]).find((q) => Math.abs(ux - q.x) < 19 && Math.abs(uy - 32.1 - q.up) < 1); if (mk2 && (ux - mk2.x) * mk2.dir > 17.9) c = H[1]; } }
    else if (pt === 2) { // what is built on her: lit from above, each kind its own steel
      let lv = BASE[tg] + 1.1 - v * 2.2; const pu = Math.floor(x / (PW >> 1)), pv = Math.floor(y / PH), q = hash(pu, pv, seed + 3); if (tg === T.ISLE || tg === T.GUN || tg === T.HOUSE) lv += q < 0.16 ? 0.9 : q > 0.86 ? -0.8 : 0;
      c = H[clamp(Math.round(lv), 1, 6)]; hp = 2;
      if ((tg === T.ISLE || tg === T.HOUSE) && (x % (PW >> 1) === 0 || y % PH === 0)) c = H[clamp(Math.round(lv) - 2, 1, 6)];
      if (tg === T.ISLE) { const row = (uy >= 34 && uy < 34.5) || (uy >= 37 && uy < 37.5) || (ux > 0 && ux < 17 && ((uy >= 42 && uy < 42.5) || (uy >= 47 && uy < 47.5))); // the island's ports
        if (row && ((ux + 6) % 2.5) < 0.5 && ux > -5.2 && ux < 19.2) { if (hash(Math.floor(ux / 2.5), Math.floor(uy), seed) < 0.8) { c = WIN; lit = 1; } else c = H[1]; } }
      if (tg === T.GUN) { const mk2 = ["mount-a", "mount-b", "mount-x"].map((k) => m[k]).find((q) => Math.abs(ux - q.x) < 7); if (mk2 && Math.abs(uy - 30 - mk2.up - 1.1) < 0.2 && Math.abs(ux - mk2.x) < 3.6) c = A[1]; } // her mark on each gunhouse
      if (tg === T.STACK) { if (Math.abs(uy - 42.4) < 0.45) c = A[1]; else if (Math.abs(uy - 36) < 0.1 || (uy > 31 && uy < 41 && Math.abs(((ux + 18) % 3) - 1.5) < 0.09)) c = H[1]; if (uy > 44.2 && ux > -15 && ux < -8) { c = [255, 176, 80]; lit = 1; } } // the stack: a band in her colour, its mouth lit
      if (tg === T.CELL) c = Math.floor((ux + 36) / 4.4) !== Math.floor((ux + 36 - 0.3) / 4.4) ? H[1] : uy > 30.4 ? A[1] : H[2];
      if (tg === T.VENT && (x & 1)) c = H[1];
      if (tg === T.FAR && uy > 7.8 && uy < 8.3 && ((Math.floor(ux * 2) % 8) + 8) % 8 < 2) { c = [70, 110, 150]; lit = 1; }
      const up = y > 0 ? tag[p - w] : 0; if (tg !== T.FAR && part[p - w] && up !== tg && !out) c = H[Math.min(6, clamp(Math.round(lv), 1, 6) + 1)]; // a lit top edge where it stands on something
    } else { // her flank
      const v0 = (y - topY[x]) / Math.max(1, botY[x] - topY[x]), pu = Math.floor(x / PW), pv = Math.floor((y - yRoof) / PH), q = hash(pu, pv, seed), tone = tg === T.DARK ? -1.4 : q < 0.16 ? 1 : q > 0.86 ? -1 : 0;
      let lv = clamp(Math.round(4.7 - v0 * 2.3 + tone), 1, 6); if (v0 > 0.96) lv = Math.min(6, lv + 1); // a little light bounced back under her belly
      c = H[lv]; if (uy >= 8 && uy < 18 && ux > -74 && ux < 40) hp++; // the hangar deck's belt
      const sx = x % PW, sy = (y - yRoof) % PH, half = hash(pu, pv, seed + 7) < 0.45 && sx === (PW >> 1);
      if (sx === 0 || sy === 0) c = H[Math.max(1, lv - 2)]; else if (half) c = H[Math.max(1, lv - 1)]; else if (sx === 1 && (y & 3) === 1 && lv < 6) c = H[lv + 1]; // seams and their rivets
      else if (hash(x >> 1, y >> 1, seed + 5) > 0.985 && lv > 2) c = H[lv - 1]; // grime
      if (y === Y(18) || y === Y(8)) c = H[Math.max(1, lv - 2)]; // where her decks run
      if (tg === T.HULL) {
        if (uy >= 18.5 && uy < 19.5 && ux > -72 && ux < 52) c = A[clamp(lv - 3, 0, 2)]; // her livery stripe
        if (strake(ux, uy)) c = H[Math.max(1, lv - 2)]; // the bow's strakes: armour proud of her flanks
        if (ux > -46 && ux < -4 && uy >= 6 && uy < 13) { const e = Math.min(ux + 46, -4 - ux); c = H[clamp(lv + (uy > 12.4 ? 2 : e < 1.5 ? -1 : 1), 1, 6)]; if (uy < 6.4) c = H[1]; if (uy >= 10 && uy < 10.5 && ((Math.floor(ux * 2) % 6) + 6) % 6 < 2 && e > 2) { c = [255, 196, 120]; lit = 1; } } // the boat gallery under the island
        if (tub(ux, uy)) { const e = Math.min(Math.abs(Math.abs(ux - 38) - 5), Math.abs(Math.abs(ux + 62) - 5)); c = uy < 27 ? H[1] : e < 0.4 || uy > 28.1 ? H[4] : H[2]; } // an AA tub's gallery and its shield
        if (numAt(ux, uy)) c = H[6]; // her number
        else if (((uy >= 22 && uy < 22.5) || (uy >= 25 && uy < 25.5)) && ux > -70 && ux < 44 && !(ux > NX - 1 && ux < NX + 38) && !tub(ux, uy) && Math.floor(ux * 2) % 4 === 0) { if (hash(Math.floor(ux * 2), Math.floor(uy), seed) < 0.78) { c = WIN; lit = 1; } else c = H[1]; } // the crew deck's ports
        if (ux > 48 && ux < 76.4 && uy >= 22 && uy < 25.2 && uy < 30 - Math.max(0, ux - 70) * 0.3 - 1.2) { const fr = ((ux - 48) % 2.4) < 0.2 || uy > 24.95 || uy < 22.2; if (fr) c = H[4]; else { c = GLS[clamp(Math.floor(((uy - 22) / 3.2) * 4), 0, 3)]; hp = 1; lit = 4; if (uy < 22.9 && Math.floor(ux * 2.5) % 4 === 0) { c = [127, 216, 255]; lit = 1; } } } // the war room's glass, wrapped round her bow
        if (ux > 33.4 && ux < 38.2) { for (const [, , y0, y1] of locks) if (uy > y0 && uy < y1 && (uy > y1 - 0.5 || uy < y0 + 0.5 || ux > 37.7)) c = (Math.floor((ux + uy) / 0.45) & 1) ? [214, 170, 40] : [30, 26, 20]; if (lockNo(ux, uy)) c = H[6]; if (ux > 37.7) for (const [, , y0, y1] of locks) if (uy > y0 + 0.5 && uy < y1 - 0.5) { c = [255, 176, 60]; lit = 1; } } // hazard paint round each mouth, its number beside it
        if (uy < -1.5 && ux > -59 && ux < -39) c = (Math.floor(ux / 0.8) & 1) ? [214, 168, 40] : [34, 30, 24]; // the recovery door in her belly, edge on
        if (uy >= 25.8 && uy < 26.2 && ux > -67 && ux < 37 && ((ux + 66) % 6) < 0.4 && !tub(ux, uy)) { c = [80, 255, 120]; lit = 1; } // running lights: green to starboard
      }
    }
    if (pt === 4 && ((part[p - 1] === 4 && tag[p - 1] !== tg) || (part[p + w] === 4 && tag[p + w] !== tg) || (part[p - w] === 4 && tag[p - w] !== tg))) { c = H[0]; lit = 0; } // one bell before another
    if (out) { c = H[0]; lit = 0; } else if (edge(x, y - 2) && pt !== 4 && !lit) c = H[6];
    else if (pt !== 4 && !lit && tg && tg !== T.DARK && x > 0 && y > 0 && ((part[p - 1] && tag[p - 1] !== tg && tag[p - 1] !== T.DARK) || (part[p + w] && tag[p + w] !== tg))) c = H[1]; // an outline where one thing stands before another
    put(s.pc, p, c); s.plate[p] = s.plate0[p] = hp; s.flag[p] = lit;
  }
  { const p = P(X(9), Y(71.6)); if (part[p]) { put(s.pc, p, [255, 70, 50]); s.flag[p] = 3; } const q = P(X(-12), Y(45) - 1); if (part[q + w]) { part[q] = 3; put(s.pc, q, [255, 70, 50]); s.plate[q] = s.plate0[q] = 1; s.flag[q] = 3; } } // the mast's lamp and the stack's
  // ----- the inside: her steel, her frame, then each room dressed -----
  const FR = ["#1c2029", "#3a4252", "#56617a", "#7482a0", "#a4b0c8"].map(rgb).map((c, i) => { const hc = H[Math.min(6, i + 1)]; return [Math.round(c[0] * 0.72 + hc[0] * 0.28), Math.round(c[1] * 0.72 + hc[1] * 0.28), Math.round(c[2] * 0.72 + hc[2] * 0.28)]; }), ST = ["#12141c", "#1e222e", "#2b3040", "#3d4458", "#5a6480"].map(rgb);
  const WALL = { bridge: [0.8, 1.05, 1.3], reactor: [1.5, 1.0, 0.7], engine: [0.85, 1.1, 1.25], weapons: [1.25, 1.1, 0.8], fuel: [1.1, 1.2, 0.75], cargo: [1.3, 1.1, 0.85], crew: [1.35, 1.05, 1.05] };
  const RIB = 20, TIER = 30, deckRows = [Y(18), Y(8)];
  const frameAt = (x, y, p) => { // ribs, deck beams with lightening holes, a keel, bulkheads where one room meets the next, a brace across each bay
    if (edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1)) return [3, y > botY[x] - 2 ? FR[1] : FR[2]];
    if (part[p] === 2) return x % RIB < 2 ? [3, FR[2]] : (y - yRoof) % TIER === 0 ? [2, FR[1]] : null;
    if (y > botY[x] - 4) return [4, y === botY[x] - 3 ? FR[3] : FR[1]];
    for (const d of deckRows) if (y >= d && y < d + 3 && y > topY[x] + 3) return y === d + 1 && x % 6 >= 2 && x % 6 < 4 ? null : [4, y === d ? FR[4] : FR[3]];
    const rm = s.room[p]; if (rm !== s.room[p - 1] || rm !== s.room[p + 1] || rm !== s.room[p - 2] || rm !== s.room[p + 2]) return [4, rm !== s.room[p - 1] ? FR[3] : FR[2]];
    if (x % RIB < 2) return [3, (y - yRoof) % 8 === 4 ? FR[4] : x % RIB === 0 ? FR[3] : FR[2]];
    const ty = (((y - yRoof) % TIER) + TIER) % TIER; if (ty === 0) return [3, FR[3]]; if (ty === 1) return [2, FR[1]];
    if (ty >= 4 && ty < 6) { const q = (x * 3) % 39; return [2, q < 1 ? FR[4] : ty === 4 ? A[2] : A[1]]; } // a pipe run under every floor
    const bay = Math.floor(x / RIB), band = Math.floor((y - yRoof) / TIER); if (hash(bay, band, seed + 11) < 0.3) return null;
    const u = (x % RIB) / RIB, vv = ty / TIER, cross = hash(bay, band, seed + 23) < 0.3, d1 = Math.abs(u - vv) * RIB, d2 = Math.abs(u - (1 - vv)) * RIB, dd = cross ? Math.min(d1, d2) : (bay + band) & 1 ? d1 : d2;
    return dd < 0.75 ? [2, dd < 0.3 ? FR[2] : FR[1]] : null; };
  const skin = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = P(x, y); if (!part[p]) continue;
    const wall = edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1) || edge(x - 2, y) || edge(x + 2, y) || edge(x, y - 2) || edge(x, y + 2), r = s.rooms[s.room[p]], deck = part[p] === 1 && (deckRows.includes(y) || deckRows.includes(y - 1)) && !(r && (r.lift || r.key === "engineering" || r.key === "drives"));
    let c = ST[1]; if (x % 6 === 0) c = ST[2]; if ((y + (x >> 1)) % 8 === 0 && x % 6 > 2) c = ST[0];
    if (deck) c = ST[4]; else if (r) { const t = WALL[r.type], up = 1.2; c = [Math.min(255, c[0] * t[0] * up), Math.min(255, c[1] * t[1] * up), Math.min(255, c[2] * t[2] * up)]; }
    if (wall) c = ST[3]; if (part[p] === 4) c = ST[(x & 1) + 1];
    if (wall || part[p] > 2 || deck) skin[p] = 1;
    put(s.ic, p, c); s.inner[p] = part[p] === 3 ? 1 : 2;
    if (part[p] === 1 || part[p] === 2) { const f = frameAt(x, y, p); if (f) { s.frame[p] = f[0]; put(s.fc, p, f[1]); } } }
  // each room is cut into the floors it has, and each floor is dressed as that room
  const look = (r) => (r.lift ? "lift" : r.kind === "cargo" ? "hold" : r.kind || r.type);
  for (const r of s.rooms) { if (!r) continue; const cells = [], lk = look(r);
    r.boxes.forEach(([x0, x1, y0, y1], b) => {
      if (r.lift) return cells.push({ x0, x1, y0, y1, look: "lift", stopsY: r.stops.map((d) => Y(sp.decks[d][0]) - 1) });
      if (r.key === "hangar") return cells.push({ x0, x1, y0, y1, look: b ? "well" : "hangar" });
      if (r.key === "engineering") { const yd = Y(18); cells.push({ x0, x1, y0: yd, y1, look: "reactor" }); for (let i = 0, nt = 4, th = (yd - y0) / nt; i < nt; i++) cells.push({ x0, x1, y0: Math.round(y0 + i * th), y1: Math.round(y0 + (i + 1) * th) - 1, look: "engineering" }); return; }
      if (r.key === "war") { const ym = Y(25.2); cells.push({ x0, x1, y0: ym, y1, look: "warroom" }); const yq = Math.round((y0 + ym) / 2); cells.push({ x0, x1, y0, y1: yq - 1, look: "bridge" }, { x0, x1, y0: yq, y1: ym - 1, look: "bridge" }); return; }
      if (r.key === "drives") { for (let i = 0; i < 3; i++) cells.push({ x0, x1, y0: Math.round(y0 + ((y1 + 1 - y0) * i) / 3), y1: Math.round(y0 + ((y1 + 1 - y0) * (i + 1)) / 3) - 1, look: "engine" }); return; }
      const nt = sp.tiers[r.key] || 1, th = (y1 + 1 - y0) / nt; for (let i = 0; i < nt; i++) cells.push({ x0, x1, y0: Math.round(y0 + i * th), y1: Math.round(y0 + (i + 1) * th) - 1, look: lk, ladder: nt > 1 && i > 0 }); });
    r.cells = cells; }
  dress(s, { part, k: 1, seed, skin, bell: 0, guns: ["cannon", "missile"] });
  for (let p = 0; p < n; p++) if (part[p]) { s.solid++; const r = s.room[p]; if (r) { s.rooms[r].total++; s.rooms[r].left++; } }
  s.solid0 = s.solid;
  // ----- her mounts: the main battery is drawn on her (too big for a sprite), the AA guns on the side we see stand on their tubs -----
  const mag = s.rooms.find((r) => r && r.key === "magazine").id;
  for (const [mid, cls, kind] of rec.mounts) { const q = m[mid], main = cls === "main", hp = (main ? 60 : 16) + tier * 10;
    const x = X(q.x), y = main ? Y(30 + q.up + 3.6) - 1 : cls === "aa" ? Y(28.5) - 1 : Y(30.7) - 1;
    s.turrets.push({ kind, x, y, side: "top", room: mag, hp, hp0: hp, charge: rnd() * 0.5, stun: 0, flash: 0, mount: mid, cls, hide: !(cls === "aa" && q.near) }); }
  s.levels = Object.keys(rec.decks).map((d) => ({ id: +d, name: rec.decks[d] }));
  s.lifts = lifts.map((r) => ({ id: r.key, levels: r.stops, room: r.id, x0: r.x0, x1: r.x1, y0: r.y0, y1: r.y1 }));
  s.mounts = rec.mounts.map(([mid, cls, kind]) => ({ id: mid, cls, kind }));
  s.links = sp.links.map((l) => l.slice());
  s.fixtures = Object.entries(rec.fixtures || {}).flatMap(([room, list]) => list.map((kind) => ({ id: room + "-" + kind, kind, room })));
  paint(s, 0, 0, w, h);
  const mask = new Uint8Array(n); for (let p = 0; p < n; p++) if (tag[p] === T.POD && part[p]) mask[p] = s.flag[p] === 4 || s.flag[p] === 1 ? 2 : 1;
  s.glass = { x0: X(-2), x1: X(20) - 1, sill: Y(50) - 1, panes, lights: lights.size, mask, grade };
  prepEnds(s, part);
  return s;
}
