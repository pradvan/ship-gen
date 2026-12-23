// The inside of a ship, room by room: what you see with her plating off. Each room is a small lit scene in the kit's
// pixel style: a panelled back wall, a darker dado, lamps on the deckhead that throw a stippled pool of light, a doorway
// through each bulkhead, and what the room is for standing on its deck with a dark outline and a lit top edge.
//
// Every room rolls its own dice from the ship's seed and its place in her, before a pixel is drawn, so the same seed
// furnishes the same ship at any scale, and two seeds furnish two different ships. Sizes are in units of her scale (U);
// outlines, seams and lamps stay one pixel fine.

const mulberry = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const dith = (x, y) => (BAYER[y & 3][x & 3] + 0.5) / 16;
const HEX = new Map(), C = (h) => { let c = HEX.get(h); if (!c) HEX.set(h, (c = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)])); return c; };
const ramp = (...h) => h.map(C);

/** A room's own colours. wall: dado, panel, panel in the light; floor: the deck's tread; lamp: its light. */
const THEME = {
  bridge: { wall: ramp("#0f1626", "#18233a", "#22324f"), floor: C("#3a4a66"), lamp: C("#bfe8ff") },
  reactor: { wall: ramp("#1c1210", "#2a1a16", "#3a241c"), floor: C("#5a4636"), lamp: C("#ffb060") },
  engine: { wall: ramp("#10161e", "#18222e", "#22303f"), floor: C("#3c4a5c"), lamp: C("#9fe6ff") },
  weapons: { wall: ramp("#16170f", "#222418", "#303322"), floor: C("#4c4e38"), lamp: C("#ffe0a0") },
  fuel: { wall: ramp("#14160c", "#1e2212", "#2b301a"), floor: C("#4a4e2c"), lamp: C("#fff0b0") },
  cargo: { wall: ramp("#17130f", "#231d17", "#322920"), floor: C("#52463a"), lamp: C("#ffd9a0") },
  crew: { wall: ramp("#1a1320", "#281d2e", "#382a3e"), floor: C("#55425a"), lamp: C("#ffdf9a") },
};
const STEEL = ramp("#0c0e14", "#262b38", "#414a5e", "#66728c", "#98a6c0"); // outline, shadow, body, lit, edge
const LIGHTS = ramp("#5fe08a", "#ffb030", "#ff5a48", "#7fe0ff", "#fff2a8");
const CRATES = [ramp("#1c1309", "#6e5026", "#a47a40", "#d6ad6a"), ramp("#0a201f", "#2a726c", "#3c9488", "#86dcc8"), ramp("#1f0d0a", "#8a3c28", "#b05438", "#e89468"), ramp("#10131c", "#3c465c", "#56627e", "#8e9cba"), ramp("#1a1a0a", "#77782a", "#a0a23c", "#d8da74")];
const TANKS = [ramp("#1a1c08", "#565e22", "#869238", "#b4c050", "#dfe88a"), ramp("#221004", "#8a4416", "#c0682a", "#e89848", "#ffd08a"), ramp("#14171c", "#5a6474", "#8894a6", "#b8c4d4", "#eef4fa"), ramp("#081820", "#1e5a78", "#3a8aa8", "#7fc8e0", "#d0f4ff")];
const BLANKETS = ramp("#8a3c4c", "#3c6a8a", "#4a8a5a", "#a07a30", "#6a4a8a", "#8a8a96");

/** Dress every room of a ship. o: { part (the build's part map), k (scale), seed, skin (1 where the hull wall and the decks are, left alone), bell, guns (the kinds she mounts) }. */
export function dress(s, o) { for (const r of s.rooms) if (r) room(s, r, o); }

function room(s, r, { part, k: U, seed, skin, bell, guns = [] }) {
  const w = s.w, T = THEME[r.type] || THEME.cargo, rnd = mulberry((Math.imul(seed | 0, 7919) + Math.imul(r.id, 104729) + 17) | 0), pick = (n) => (rnd() * n) | 0, any = (a) => a[pick(a.length)];
  // ----- her dice, rolled before anything is measured: the same at any scale -----
  const D = { seam: 6 + pick(4), off: pick(6), lampAt: rnd(), kind: pick(3), kind2: pick(3), tint: pick(4), order: rnd(), a: rnd(), b: rnd(), c: rnd(), lights: Array.from({ length: 24 }, () => pick(5)), blankets: Array.from({ length: 12 }, () => pick(BLANKETS.length)), crates: [pick(5), pick(5), pick(5)], piles: Array.from({ length: 40 }, () => rnd()), dots: Array.from({ length: 40 }, () => rnd()) };
  const X0 = Math.max(r.x0, bell + 1), X1 = r.x1, own = (x, y) => x >= X0 && x <= X1 && y >= r.y0 && y <= r.y1 && s.room[y * w + x] === r.id && !skin[y * w + x] && part[y * w + x] !== 3;
  const fl = new Int16Array(X1 - X0 + 1).fill(-1), ce = new Int16Array(X1 - X0 + 1).fill(-1);
  for (let x = X0; x <= X1; x++) for (let y = r.y0; y <= r.y1; y++) if (own(x, y)) { if (ce[x - X0] < 0) ce[x - X0] = y; fl[x - X0] = y; }
  let top = 1e9, bot = -1, xa = -1, xb = -1; for (let x = X0; x <= X1; x++) if (fl[x - X0] >= 0) { if (xa < 0) xa = x; xb = x; top = Math.min(top, ce[x - X0]); bot = Math.max(bot, fl[x - X0]); }
  if (bot < 0) return; const rw = xb - xa + 1, rh = bot - top + 1, ic = s.ic;
  const put = (x, y, c, hp = 3) => { x |= 0; y |= 0; if (!own(x, y)) return; const p = (y * w + x) * 3; ic[p] = c[0]; ic[p + 1] = c[1]; ic[p + 2] = c[2]; s.inner[y * w + x] = hp; };
  const tone = (x, y, f, c, a) => { if (!own(x, y)) return; const p = (y * w + x) * 3; for (let i = 0; i < 3; i++) ic[p + i] = Math.max(0, Math.min(255, ic[p + i] * f + (c ? c[i] * a : 0))); };
  /** The deck under a span, and the deckhead over it (the tightest of its columns), or null where she has no room there. */
  const span = (x0, x1) => { let f = 1e9, c = -1; for (let x = x0; x <= x1; x++) { if (x < xa || x > xb || fl[x - X0] < 0) return null; f = Math.min(f, fl[x - X0]); c = Math.max(c, ce[x - X0]); } return { f, c, h: f - c }; };

  // ----- the room itself: wall, dado, deck, bulkheads and their doorways -----
  const SEAM = D.seam * U, dadoY = top + Math.round(rh * 0.62), tall = rh >= 10 * U, door = 6 * U;
  const beyond = (x) => { const y = bot - 2 * U; return x >= 0 && x < w && y >= 0 && s.room[y * w + x] && s.room[y * w + x] !== r.id; };
  const doorL = tall && xa === r.x0 && beyond(xa - 1), doorR = tall && xb === r.x1 && beyond(xb + 1);
  for (let x = xa; x <= xb; x++) { const f = fl[x - X0], c0 = ce[x - X0]; if (f < 0) continue;
    for (let y = c0; y <= f; y++) { if (!own(x, y)) continue; const q = (x - xa + D.off * U) % SEAM; let c = y > dadoY ? T.wall[0] : T.wall[1];
      if (q === 0) c = STEEL[0]; else if (q === 1 && y <= dadoY) c = T.wall[2]; // a panel seam, its edge catching the light
      if (y === dadoY) c = T.wall[2]; else if (y === dadoY + 1) c = STEEL[0]; // the rail along the dado
      if (y - c0 < U) c = STEEL[1]; else if (y - c0 === U) c = STEEL[0]; // the deckhead and its shadow
      if (y === f) c = (x - xa) % (4 * U) === 0 ? STEEL[1] : T.floor; else if (y === f - 1 && rh > 6 * U) c = STEEL[0]; // the deck's tread
      const edge = (x === xa && xa === r.x0) || (x === xb && xb === r.x1);
      if (edge) { const open = (x === xa ? doorL : doorR) && y < f && y >= f - door; c = open ? (y === f - door ? STEEL[4] : T.wall[0]) : x === xa ? STEEL[2] : STEEL[3]; } // a bulkhead, and the doorway through it with its lintel
      put(x, y, c, 2); } }
  // lamps on the deckhead: each throws a pool that widens down the wall, stippled at its edge, and lights the deck under it
  const nl = Math.max(1, Math.round(rw / (18 * U))), lamps = []; for (let i = 0; i < nl; i++) lamps.push(Math.round(xa + ((i + 0.3 + 0.4 * D.lampAt) * rw) / nl));
  if (rh >= 6 * U) for (let x = xa; x <= xb; x++) { const f = fl[x - X0], c0 = ce[x - X0]; if (f < 0) continue;
    for (let y = c0 + U + 1; y <= f; y++) { let best = 0; for (const lx of lamps) { const dy = y - c0 - U, half = 2 * U + dy * 0.62, dx = Math.abs(x - lx); if (dx > half) continue; const a = 0.55 * (1 - dy / (rh + 2 * U)) * (dx > half - 2 * U && dith(x, y) < 0.5 ? 0.35 : 1); if (a > best) best = a; }
      const corner = Math.min(x - xa, xb - x) < 2 * U ? 0.8 : 1; tone(x, y, corner * (0.82 + best), T.lamp, best * 0.16); } }
  for (const lx of lamps) { const sp = span(lx - U, lx + U); if (!sp) continue; for (let i = -U; i <= U; i++) put(lx + i, sp.c + U, i === 0 || U > 1 ? [255, 255, 255] : T.lamp, 2); for (let i = -U - 1; i <= U + 1; i++) put(lx + i, sp.c + U - 1, STEEL[2], 2); }

  // ----- the pieces every room is furnished from -----
  /** A box with a dark outline, a lit top edge and a shaded foot. */
  const box = (x, y, bw, bh, R, hp = 3) => { for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) put(x + i, y + j, i === 0 || j === 0 || i === bw - 1 || j === bh - 1 ? R[0] : j === 1 ? R[3] : j === bh - 2 || i === bw - 2 ? R[1] : R[2], hp); };
  /** A round tank or pipe seen from the side: shaded across its short way. across: true for one lying down. */
  const tube = (x, y, bw, bh, R, across, hp = 3) => { for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { const t = across ? (j + 0.5) / bh : (i + 0.5) / bw, e = i === 0 || j === 0 || i === bw - 1 || j === bh - 1, cut = (i === 0 || i === bw - 1) && (j === 0 || j === bh - 1) && bw > 3 && bh > 3; if (cut) continue;
    put(x + i, y + j, e ? R[0] : t < 0.3 ? R[3] : t < 0.42 ? R[4] || R[3] : t < 0.7 ? R[2] : R[1], hp); } };
  const disc = (cx, cy, rad, f, hp = 3) => { for (let y = Math.floor(cy - rad); y <= cy + rad; y++) for (let x = Math.floor(cx - rad); x <= cx + rad; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / rad; if (d <= 1) { const c = f(d, x, y); if (c) put(x, y, c, hp); } } };
  /** Light on the wall round something that glows: stepped rings, stippled where they meet. */
  const glow = (cx, cy, rad, c, str) => { for (let y = Math.floor(cy - rad); y <= cy + rad; y++) for (let x = Math.floor(cx - rad); x <= cx + rad; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / rad; if (d >= 1) continue; const a = Math.floor((1 - d) * 4 + dith(x, y) * 0.9) / 4 * str; tone(x, y, 1 + a * 0.5, c, a * 0.35); } };
  const lit = (x, y, i) => put(x, y, LIGHTS[D.lights[i % D.lights.length]], 3);
  const stripes = (x, y, bw, bh, hp = 3) => { for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) put(x + i, y + j, ((i + j) / U | 0) % 2 ? C("#f0cc30") : C("#18180c"), hp); };
  const line = (xA, yA, xB, yB, c, hp = 3) => { const n = Math.max(Math.abs(xB - xA), Math.abs(yB - yA), 1); for (let i = 0; i <= n; i++) put(Math.round(xA + ((xB - xA) * i) / n), Math.round(yA + ((yB - yA) * i) / n), c, hp); };
  /** A screen on the back wall: a dark glass in a frame, with something on it. */
  const screen = (x, y, bw, bh, col, what) => { box(x, y, bw, bh, [STEEL[0], C("#0a1220"), C("#0c1a2c"), C("#12263c")]); const n = Math.max(3, (bw * bh) / (10 * U * U) | 0);
    if (what === 0) { let px = x + 2, py = y + bh - 3; for (let i = 0; i < n; i++) { const nx = x + 2 + Math.round(D.dots[i] * (bw - 5)), ny = y + 2 + Math.round(D.dots[i + 9] * (bh - 5)); if (i < 4) line(px, py, nx, ny, C("#1e5a78")); put(nx, ny, i % 3 ? col : [255, 255, 255]); px = nx; py = ny; } } // a chart: stars and a course
    else if (what === 1) for (let i = 2; i < bw - 2; i += 2) { const bhh = 1 + Math.round(D.dots[i % 40] * (bh - 5)); for (let j = 0; j < bhh; j++) put(x + i, y + bh - 3 - j, j === bhh - 1 ? [255, 255, 255] : LIGHTS[D.lights[i % 24] % 3]); } // bars
    else { for (let i = 2; i < bw - 2; i++) put(x + i, y + (bh >> 1) + Math.round(Math.sin(i * 0.9 + D.a * 6) * (bh - 5) * 0.4), col); for (let j = 2; j < bh - 2; j += 2) put(x + 2, y + j, C("#1e5a78")); } // a trace
    glow(x + bw / 2, y + bh / 2, Math.max(bw, bh) * 0.9, col, 0.5); };

  const make = {
    // ----- crew: bunks with their blankets, lockers, a mess table, something green -----
    bunk: (x, sp, n) => { const bw = 9 * U; if (sp.h < 5 * U) return 0; const tiers = Math.max(1, Math.min(3, ((sp.h - 2 * U) / (4 * U)) | 0)), hgt = tiers * 4 * U;
      for (let j = 0; j <= hgt; j++) { put(x, sp.f - 1 - j, STEEL[1]); put(x + bw - 1, sp.f - 1 - j, STEEL[1]); }
      for (let t = 0; t < tiers; t++) { const y = sp.f - 1 - t * 4 * U - U; for (let i = 0; i < bw; i++) { put(x + i, y, STEEL[0]); for (let j = 1; j <= U; j++) put(x + i, y - j, i < 3 * U ? C("#f4f0e6") : j === U ? C("#d8d2c8") : C("#b4aea8"), 2); }
        const bl = BLANKETS[D.blankets[(n * 3 + t) % 12]]; for (let i = 4 * U; i < bw - 1; i++) for (let j = 1; j <= U + 1; j++) put(x + i, y - j, j === U + 1 ? [Math.min(255, bl[0] * 1.35), Math.min(255, bl[1] * 1.35), Math.min(255, bl[2] * 1.35)] : bl, 2); }
      return bw + U; },
    locker: (x, sp, n) => { const bw = 3 * U, bh = Math.min(sp.h - 2 * U, 8 * U); if (bh < 4 * U) return 0; const R = [STEEL[0], ...[["#2a5a56", "#3c7e78", "#62aea4"], ["#3a4458", "#56627e", "#8090b0"], ["#5a3424", "#804a30", "#b06c48"]][D.blankets[n % 12] % 3].map(C)];
      box(x, sp.f - bh, bw, bh, R); for (let i = 1; i < bw - 1; i++) { put(x + i, sp.f - bh + 2 * U, STEEL[0]); put(x + i, sp.f - bh + 2 * U + 2, STEEL[0]); } put(x + bw - 2, sp.f - (bh >> 1), STEEL[4]); return bw; },
    table: (x, sp) => { const bw = 7 * U; if (sp.h < 6 * U) return 0; const y = sp.f - 3 * U; for (let i = 0; i < bw; i++) { put(x + i, y, C("#c8a070")); put(x + i, y + 1, C("#5a4028")); } for (let j = 2; j < 3 * U; j++) put(x + (bw >> 1), y + j, STEEL[1]);
      for (const sx of [x - U, x + bw - U]) for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 2 * U; i++) put(sx + i, sp.f - 1 - j, j === 2 * U - 1 ? C("#8a96aa") : STEEL[1]);
      put(x + 2 * U, y - 1, [255, 255, 255]); for (let j = 1; j <= 2 * U; j++) put(x + bw - 2 * U, y - j, j > U ? C("#3c8a50") : C("#58c070")); return bw + 2 * U; },
    plant: (x, sp) => { if (sp.h < 6 * U) return 0; for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 2 * U; i++) put(x + U + i, sp.f - 1 - j, j === 2 * U - 1 ? C("#d08050") : C("#9a5030"));
      disc(x + 2 * U, sp.f - 4 * U, 2.2 * U, (d, px, py) => (dith(px, py) < 0.25 && d > 0.5 ? null : d > 0.75 ? C("#1e5a30") : dith(px, py) < 0.5 ? C("#3c9a50") : C("#62c870")), 2); return 4 * U; },
    // ----- bridge: stations facing forward, each with its screens and a seat -----
    station: (x, sp, n) => { const bw = 8 * U; if (sp.h < 6 * U) return 0; for (let j = 0; j < 3 * U; j++) { put(x + U, sp.f - 1 - j, STEEL[1]); } for (let i = 0; i < 2 * U + 1; i++) put(x + i, sp.f - 1 - 2 * U, STEEL[3]); // her seat
      box(x + 4 * U, sp.f - 3 * U, 4 * U, 3 * U, STEEL); for (let i = 1; i < 4 * U - 1; i++) lit(x + 4 * U + i, sp.f - 3 * U + 1, n * 5 + i);
      const sc = LIGHTS[D.lights[n % 24] % 2 ? 3 : 0]; for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 3 * U; i++) put(x + 5 * U + i, sp.f - 4 * U - 1 - j, i === 0 || j === 2 * U - 1 ? STEEL[0] : (i + j) % 3 ? sc : [255, 255, 255]); return bw + U; },
    rack: (x, sp, n) => { const bw = 4 * U, bh = Math.min(sp.h - 2 * U, 9 * U); if (bh < 4 * U) return 0; box(x, sp.f - bh, bw, bh, STEEL); for (let j = 2; j < bh - 2; j += 2) for (let i = 1; i < bw - 1; i += 2) { if (D.dots[(i + j + n * 7) % 40] < 0.7) lit(x + i, sp.f - bh + j, i + j * 3 + n); } return bw + U; },
    chair: (x, sp) => { const bw = 5 * U; if (sp.h < 7 * U) return 0; for (let i = 0; i < bw; i++) for (let j = 0; j < U; j++) put(x + i, sp.f - 1 - j, STEEL[2]); // a dais, and the captain's chair on it
      for (let j = 0; j < 4 * U; j++) put(x + U, sp.f - 1 - U - j, j > 3 * U - 1 ? C("#c05038") : C("#7a2c20")); for (let i = 0; i < 3 * U; i++) put(x + U + i, sp.f - 1 - 2 * U, C("#c05038")); put(x + 4 * U - 1, sp.f - 2 - 2 * U, LIGHTS[3]); return bw + U; },
    // ----- cargo: crates, drums -----
    crates: (x, sp, n) => { const R = CRATES[D.crates[n % 3]], bw = (4 + Math.round(D.piles[n % 40] * 4)) * U; let y = sp.f, lim = sp.c + 3 * U, i = 0, cw = bw;
      while (y - 3 * U > lim && D.piles[(n * 5 + i + 3) % 40] > (i ? 0.3 : 0.04)) { const bh = (3 + Math.round(D.piles[(n * 3 + i + 9) % 40] * 3)) * U; if (y - bh < lim) break; const Rc = i ? CRATES[D.crates[(n + i) % 3]] : R; box(x + ((bw - cw) >> 1), y - bh, cw, bh, Rc);
        for (let j = 0; j < bh; j++) for (let q = 0; q < cw; q++) { const px = x + ((bw - cw) >> 1) + q, py = y - bh + j; if (own(px, py)) s.flag[py * w + px] |= 8; } // marked as cargo: a game may spill it
        if (cw > 4 * U) for (let j = 1; j < bh - 1; j++) put(x + ((bw - cw) >> 1) + (cw >> 1), y - bh + j, Rc[1]); else put(x + (bw >> 1), y - (bh >> 1) - 1, Rc[3]); y -= bh; cw = Math.max(3 * U, cw - 2 * U * Math.round(D.piles[(n + i + 20) % 40])); i++; }
      return i ? bw + 1 : 0; },
    drums: (x, sp, n) => { if (sp.h < 5 * U) return 0; const cnt = 1 + Math.round(D.piles[(n + 30) % 40] * 2), R = TANKS[(D.tint + n) % 4]; for (let i = 0; i < cnt; i++) { tube(x + i * 3 * U, sp.f - 4 * U, 3 * U, 4 * U, R, false, 2); for (let q = 0; q < 3 * U; q++) put(x + i * 3 * U + q, sp.f - 3 * U, R[0], 2); } return cnt * 3 * U + U; },
    // ----- guns: what she fires, racked -----
    shells: (x, sp) => { const bw = Math.min(14 * U, sp.wide); if (sp.h < 6 * U || bw < 6 * U) return 0; const tip = D.kind2 ? C("#e04a30") : C("#f0cc30");
      for (let y = sp.f - 1; y - 4 * U > sp.c + U; y -= 4 * U) { for (let i = 0; i < bw; i++) put(x + i, y, STEEL[1]); for (let i = U; i < bw - U; i += 2 * U) for (let q = 0; q < U; q++) { for (let j = 1; j <= 2 * U; j++) put(x + i + q, y - j, j === 1 ? C("#7a5a1c") : q === 0 ? C("#f0cc50") : C("#b08a30")); for (let j = 0; j < U; j++) put(x + i + q, y - 2 * U - 1 - j, tip); } }
      for (let y = sp.c + 2 * U; y < sp.f; y++) { put(x, y, STEEL[3]); put(x + bw - 1, y, STEEL[1]); } return bw + U; },
    missiles: (x, sp) => { const bw = Math.min(12 * U, sp.wide); if (sp.h < 5 * U || bw < 8 * U) return 0;
      for (let y = sp.f - 1; y - 3 * U > sp.c + U; y -= 3 * U) { for (let j = 0; j < 2 * U; j++) for (let i = U; i < bw - U; i++) { const nose = i >= bw - 3 * U, tail = i < 2 * U; put(x + i, y - 1 - j, nose ? (j === 2 * U - 1 ? C("#ff7a5a") : C("#c8382a")) : tail ? STEEL[1] : j === 2 * U - 1 ? C("#f2f4f8") : j === 0 ? C("#7c8698") : C("#c2c8d4")); } for (let i = 0; i < bw; i += 4 * U) put(x + i, y, STEEL[3]); }
      for (let y = sp.c + 2 * U; y < sp.f; y++) put(x, y, STEEL[2]); return bw + U; },
    cells: (x, sp, n) => { const bw = 4 * U, bh = Math.min(sp.h - 2 * U, 8 * U); if (bh < 5 * U) return 0; box(x, sp.f - bh, bw, bh, STEEL); for (let j = 2; j < bh - 2; j++) for (let q = 0; q < Math.max(1, 2 * U - 2); q++) put(x + U + q + (U > 1 ? 0 : 0), sp.f - bh + j, j % (2 * U) === 0 ? C("#1e5a78") : q ? C("#7fe0ff") : C("#d0f8ff"));
      put(x + (bw >> 1), sp.f - bh - 1, C("#c88a48")); if (n % 2 === 0) glow(x + bw / 2, sp.f - bh / 2, bh * 0.9, C("#7fe0ff"), 0.45); return bw + U; },
    hoist: (x, sp) => { if (sp.h < 7 * U) return 0; for (let y = sp.c + U + 1; y < sp.f; y++) { put(x + U, y, STEEL[3]); put(x + U + 1, y, STEEL[1]); } box(x, sp.f - 5 * U, 3 * U + 1, 3 * U, [STEEL[0], C("#6a5a1c"), C("#b0942c"), C("#f0cc50")]); return 4 * U + 1; },
    ammo: (x, sp) => { if (sp.h < 4 * U) return 0; box(x, sp.f - 3 * U, 5 * U, 3 * U, [STEEL[0], C("#3a3c1c"), C("#5a5e2c"), C("#8a8e48")]); stripes(x + 1, sp.f - 2 * U, 5 * U - 2, U); return 6 * U; },
    console: (x, sp, n) => { if (sp.h < 5 * U) return 0; box(x, sp.f - 4 * U, 4 * U, 4 * U, STEEL); for (let i = 1; i < 4 * U - 1; i += U > 1 ? 2 : 1) { lit(x + i, sp.f - 4 * U + 1, n + i); lit(x + i, sp.f - 4 * U + 1 + U, n + i + 7); } return 5 * U; },
  };
  /** Stand things along the deck from one end to the other, in the order rolled, until the room is full. */
  const furnish = (list, from = xa + 2 * U, to = xb - 2 * U) => { let x = from, n = 0, miss = 0; while (x < to && miss < list.length) { const name = list[n % list.length], sp = span(x, Math.min(to, x + 3 * U)); if (!sp) { x += U; continue; } sp.wide = to - x; const used = make[name](x, sp, n); n++; if (!used || x + used > to + U) { miss++; if (!used) continue; } else miss = 0; x += used + (D.piles[n % 40] < 0.3 ? 2 * U : 0); } };
  const mid = span(Math.round((xa + xb) / 2) - U, Math.round((xa + xb) / 2) + U) || { f: bot, c: top, h: rh }, cx = (xa + xb) / 2, cy = (mid.f + mid.c) / 2, small = rw < 8 * U || rh < 6 * U;

  if (r.type === "crew") {
    if (!small && rh > 9 * U && rw > 16 * U) screen(Math.round(xa + rw * (0.25 + 0.5 * D.a)) - 3 * U, top + 2 * U + 1, 6 * U, 3 * U + 1, LIGHTS[3], 2);
    furnish([["bunk", "bunk", "locker", "locker", "plant"], ["table", "locker", "bunk", "plant", "bunk"], ["locker", "bunk", "table", "bunk", "locker"]][D.kind]);
  } else if (r.type === "bridge") {
    if (!small && rh > 9 * U) { const bw = Math.min(Math.round(rw * 0.5), 22 * U), bh = Math.min(7 * U, Math.round(rh * 0.38)); screen(Math.round(cx - bw / 2 + (D.a - 0.5) * rw * 0.2), top + 2 * U + 1, bw, bh, LIGHTS[3], D.kind); }
    furnish([["rack", "station", "station", "chair", "station"], ["station", "chair", "station", "station", "rack"], ["rack", "rack", "station", "station", "station"]][D.kind2]);
  } else if (r.type === "cargo") {
    furnish(D.order < 0.5 ? ["crates", "crates", "drums", "crates"] : ["drums", "crates", "crates", "crates"], xa + U, xb - U);
  } else if (r.type === "weapons") {
    const has = (kind) => guns.includes(kind), main = has("missile") && has("cannon") ? (D.order < 0.5 ? "missiles" : "shells") : has("missile") ? "missiles" : has("beam") && !has("cannon") ? "cells" : "shells", side = has("beam") && main !== "cells" ? "cells" : main === "shells" ? "ammo" : "hoist";
    furnish(D.kind === 0 ? [main, "hoist", side, "console", side] : D.kind === 1 ? ["console", side, "hoist", main, main] : [side, main, "console", "hoist", main]);
  } else if (r.type === "fuel") {
    const R = TANKS[D.tint], kind = small ? 0 : D.kind;
    if (kind === 1 && rh >= 12 * U) { // tanks lying down, one over the other on saddles
      const rows = Math.max(1, Math.min(3, (rh / (8 * U)) | 0)), th = Math.min(7 * U, ((rh - 2 * U) / rows | 0) - U);
      for (let i = 0; i < rows; i++) { const y = mid.f - (i + 1) * (th + U); tube(xa + 3 * U, y, rw - 6 * U, th, R, true, 2); stripes(xa + 3 * U + Math.round((rw - 6 * U) * (0.2 + 0.5 * D.a)), y + 1, 2 * U, th - 2, 2); for (const sx of [xa + 5 * U, xb - 6 * U]) for (let j = 0; j < U; j++) for (let q = 0; q < 2 * U; q++) put(sx + q, y + th + j, STEEL[2], 2); }
    } else if (kind === 2 && rh >= 10 * U) { // spheres on cradles, banded at the waist
      const rad = Math.min(rh * 0.4, 9 * U), cnt = Math.max(1, ((rw - 2 * U) / (rad * 2 + 2 * U)) | 0), gap = (rw - cnt * rad * 2) / (cnt + 1);
      for (let i = 0; i < cnt; i++) { const sx = xa + gap * (i + 1) + rad * (2 * i + 1), sp = span(Math.round(sx - 2 * U), Math.round(sx + 2 * U)) || mid, sy = sp.f - 2 * U - rad; disc(sx, sy, rad, (d, px, py) => { const lx = (px - sx) / rad, ly = (py - sy) / rad, t = lx * 0.5 + ly * 0.7; return d > 0.9 ? R[0] : Math.abs(py + 0.5 - sy) < U * 0.6 ? R[1] : t < -0.45 ? R[4] : t < -0.1 ? R[3] : t < 0.4 ? R[2] : R[1]; }, 2);
        for (let j = 0; j < 2 * U; j++) for (let q = -2 * U; q <= 2 * U; q++) if (Math.abs(q) > 2 * U - 2 - j || j === 2 * U - 1) put(sx + q, sp.f - 1 - j, STEEL[2], 2); }
    } else { // tanks standing, domed, with a hazard band, a gauge and a feed to the deckhead
      const cnt = Math.max(1, Math.round(rw / (12 * U))), tw = Math.max(4, Math.min(10 * U, ((rw - 2 * U) / cnt | 0) - 2 * U)), gap = (rw - cnt * tw) / (cnt + 1);
      for (let i = 0; i < cnt; i++) { const x = Math.round(xa + gap * (i + 1) + tw * i), sp = span(x, x + tw - 1); if (!sp || sp.h < 5 * U) continue; const y = sp.c + 3 * U, bh = sp.f - y;
        tube(x, y, tw, bh, R, false, 2); if (bh > 8 * U) stripes(x + 1, y + Math.round(bh * 0.3), tw - 2, 2 * U, 2);
        for (let j = 0; j < Math.min(bh - 4, 6 * U); j++) put(x + tw - 2, sp.f - 2 - j, j < Math.round(D.dots[i] * 6 * U) ? LIGHTS[0] : STEEL[0], 2); // how full she is
        for (let j = sp.c + U + 1; j < y; j++) { put(x + (tw >> 1), j, STEEL[3], 2); put(x + (tw >> 1) + 1, j, STEEL[1], 2); } put(x + 1, sp.f - 2, C("#e04a30"), 2); }
    }
  } else if (r.type === "reactor") {
    const kind = small ? 0 : D.kind, hot = kind === 1 ? ramp("#1e5a78", "#3aa0d0", "#9fe6ff", "#f0fcff") : ramp("#8a2a14", "#f0701e", "#ffd24a", "#fffbe0");
    const core = (sx, sy, R) => { glow(sx, sy, R * 2.6, hot[1], 1); // the containment: a ring bolted round a core too bright to look at
      for (const [dx, dy] of [[1, 0], [-1, 0]]) for (let i = R * 1.1; i < rw; i++) { const x = Math.round(sx + dx * i); put(x, sy - 1, C("#2a5a6a")); put(x, sy, (x & 3) === 0 ? C("#d0f8ff") : C("#7fe0ff")); put(x, sy + 1, C("#1c3c4a")); if (((x - xa) % (6 * U)) === 0) for (let j = -2; j <= 2; j++) put(x, sy + j, STEEL[3]); }
      for (let y = Math.round(sy + R); y < mid.f; y++) for (let q = -U; q <= U; q++) put(sx + q, y, q < 0 ? STEEL[3] : STEEL[1]); for (let y = mid.c + U + 1; y < sy - R; y++) { put(sx - 1, y, STEEL[3]); put(sx, y, STEEL[1]); }
      disc(sx, sy, R * 1.2, (d, px, py) => { const up = px + py < sx + sy; return d > 0.9 ? STEEL[0] : d > 0.74 ? (up ? STEEL[4] : STEEL[2]) : d > 0.68 ? STEEL[0] : d > 0.5 ? (dith(px, py) < 0.5 ? hot[0] : hot[1]) : d > 0.3 ? (dith(px, py) < 0.4 ? hot[1] : hot[2]) : hot[3]; }, 5);
      for (let a = 0; a < 8; a++) put(sx + Math.cos(a * 0.785 + 0.39) * R * 0.98, sy + Math.sin(a * 0.785 + 0.39) * R * 0.98, STEEL[0], 5); };
    if (kind === 1 && rh >= 12 * U) { // a column of plasma between two caps, clamped along its length
      const x = Math.round(cx), y0 = mid.c + 3 * U, y1 = mid.f - 2 * U; glow(cx, cy, rh * 0.9, hot[1], 1);
      for (let y = y0; y <= y1; y++) for (let q = -2 * U; q <= 2 * U; q++) { const a = Math.abs(q) / (2 * U), band = (y - y0) % (4 * U) === 0; put(x + q, y, band ? (q < 0 ? STEEL[4] : STEEL[2]) : a > 0.8 ? STEEL[0] : a > 0.5 ? hot[1] : a > 0.2 ? hot[2] : hot[3], 5); }
      for (const y of [y0 - 2 * U, y1 + 1]) box(x - 4 * U, y, 8 * U + 1, 2 * U, STEEL, 4);
      for (const sx of [x - 7 * U, x + 5 * U]) for (let y = y0 + U; y < y1 - 2 * U; y += 3 * U) box(sx, y, 3 * U, 2 * U, [STEEL[0], C("#6a3a1c"), C("#b06a30"), C("#e8a860")], 4);
    } else if (kind === 2 && rw > rh * 1.9 && rh >= 9 * U) { const R = Math.min(rh * 0.3, rw * 0.16); core(Math.round(cx - rw * 0.22), Math.round(cy), R); core(Math.round(cx + rw * 0.22), Math.round(cy), R); }
    else core(Math.round(cx), Math.round(cy), Math.max(2, Math.min(rw, rh) * 0.34));
    if (!small) { for (let x = xa + 1; x < xb; x++) if (own(x, fl[x - X0])) put(x, fl[x - X0], ((x - xa) / (2 * U) | 0) % 2 ? C("#f0cc30") : C("#18180c"), 2); // a hazard line along the deck
      const at = D.order < 0.5 ? xa + 2 * U : xb - 6 * U, sp = span(at, at + 3 * U); if (sp && rw > 22 * U) make.console(at, sp, 3); }
  } else if (r.type === "engine") {
    const rows = Math.max(1, (rh / (9 * U)) | 0), th = Math.max(3, Math.min(6 * U, ((rh - U) / rows | 0) - 2 * U)), R = [STEEL[0], C("#2a3244"), C("#434e66"), C("#6c7a96"), C("#a0aec8")], x1 = small ? xb - U : xb - 6 * U, block = !small && D.kind === 2 && rows > 1;
    if (block) { // one drive block: cooling fins over a chamber with a slit you can see the fire through
      const y0 = top + 3 * U, bh = mid.f - y0 - U; box(xa + 2 * U, y0, x1 - xa - 2 * U, bh, R, 3); for (let x = xa + 3 * U; x < x1 - U; x += 2) for (let y = y0 + 2; y < y0 + bh * 0.45; y++) put(x, y, R[x % 4 ? 3 : 1]);
      const sy = Math.round(y0 + bh * 0.7); glow((xa + x1) / 2, sy, bh * 0.6, C("#4fd8ff"), 0.8); for (let x = xa + 4 * U; x < x1 - 2 * U; x++) for (let j = -U; j <= U; j++) put(x, sy + j, j === 0 ? C("#e0fbff") : Math.abs(j) === U ? STEEL[0] : (x & 3) ? C("#4fd8ff") : C("#b8f4ff"), 4);
    } else for (let i = 0; i < rows; i++) { const y = Math.round(top + U + 1 + ((i + 0.5) * (rh - U)) / rows - th / 2); // turbines, banded, with the feed that lights them running underneath
      tube(xa + U, y, x1 - xa - U, th, R, true, 3); for (let x = xa + U + 3 * U; x < x1 - 1; x += 6 * U) for (let j = 0; j < th; j++) { put(x, y + j, R[0]); put(x + 1, y + j, j < th * 0.4 ? R[4] : R[2]); }
      for (let x = xa + U; x < x1; x++) { put(x, y + th + (U > 1 ? 1 : 0), (x - xa) % (3 * U) ? C("#4fd8ff") : C("#e0fbff"), 3); tone(x, y + th + 1 + (U > 1 ? 1 : 0), 1.3, C("#4fd8ff"), 0.2); } }
    if (!small) { box(x1 + U, top + 3 * U, 3 * U, Math.max(4 * U, mid.f - top - 5 * U), STEEL, 3); for (let j = 0; j < 6; j++) lit(x1 + U + 1 + (j % Math.max(1, 3 * U - 2)), top + 3 * U + 2 + j * 2, j); } // the manifold forward, with her gauges
  }
}
