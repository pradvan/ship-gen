// The damage rules: what a round does to a ship, and what she does as she comes apart. ship.js holds the pixels (punch, blast,
// shed, tickRooms); this is the rule book on top of them, the one the MultiPirates game fights by: a slug glances off plating too thick
// for it, a beam cuts, a warhead craters; a hit near a gun hurts the gun; a round inside may start a fire; a room that dies
// goes up and takes what is round it; a dead reactor breaches a moment later and breaks her back.
//
// Every size is in ship pixels at scale 1: a ship built at scale 2 takes them doubled (her own s.scale).
import { punch, blast, shed, tickRooms, roomAt, roomsOf, anyWorks } from "./ship.js";

/** A ship's weapons by mark (index 0 is Mk I): what one round of each does. kind: "slug" | "beam" | "missile". */
export const ROUNDS = {
  gun: [{ kind: "slug", hole: 2.6, punch: 4 }, { kind: "slug", hole: 3.3, punch: 5 }, { kind: "slug", hole: 4.0, punch: 6 }],
  beam: [{ kind: "beam", cut: 2.4, cutPow: 3 }, { kind: "beam", cut: 3.2, cutPow: 3 }, { kind: "beam", cut: 4.0, cutPow: 3 }],
  missile: [{ kind: "missile", warhead: 12, blastPow: 5 }, { kind: "missile", warhead: 16, blastPow: 5 }, { kind: "missile", warhead: 20, blastPow: 5 }],
};
/** What lands on a hull you are sitting in, by cockpit-gen's hit type: their rounds, and what you run into. */
export const HITS = {
  bullet: { kind: "slug", hole: 4.6, punch: 8 }, laser: { kind: "beam", cut: 6.3, cutPow: 8 }, missile: { kind: "missile", warhead: 23, blastPow: 10 },
  collision: { kind: "slug", hole: 8.4, punch: 9, ram: true }, thunk: { kind: "slug", hole: 3.3, punch: 8 }, chip: { kind: "slug", hole: 2.3, punch: 8 }, scrape: { kind: "slug", hole: 1.9, punch: 8 },
};
/** How big a hole a room leaves when it dies. Magazines and fuel go up hardest; the reactor has its own ending (breach). */
export const BLOW = { weapons: 10, fuel: 13, engine: 9, cargo: 6, crew: 5, bridge: 6, reactor: 0 };
/** What a hit near a gun does to the gun, by the kind of round: [reach, damage]. A warhead's reach is 0.7 of its radius. */
export const GUN_HIT = { slug: [2, 0.5], beam: [1, 0.25], missile: [0.7, 7] };
/** The chance a round that breaks something starts a fire in the room it landed in. */
export const FIRE_CHANCE = { slug: 0.05, beam: 0.012 };
/** A dead reactor breaches after this many seconds. */
export const BREACH_AFTER = 1.5;
/** She is destroyed with less than this share of her left. */
export const DESTROYED_AT = 0.4;

/** A round on a hull, at (x, y) in her own pixels. kind: "slug" | "beam" | "missile". w: { hole, punch, cut, cutPow, warhead, blastPow }.
 *  Returns what punch and blast return: null through a hole, else { plates, inners } (both 0: a slug that glanced). */
export function strike(s, kind, x, y, w, rnd, out) {
  if (kind === "missile") return blast(s, x, y, w.warhead, w.blastPow || 5, rnd, out);
  if (kind === "beam") return punch(s, x, y, w.cut, w.cutPow || 3, rnd, out, 0.6);
  const round = !w.ram; // what you run into is no bullet: bulletproof glass stops the one and not the other
  return (s.plate[Math.floor(y) * s.w + Math.floor(x)] | 0) >= w.punch ? punch(s, x, y, w.hole, 2, rnd, out, 0, round) : punch(s, x, y, w.hole, w.punch, rnd, out, 1, round); // armour too thick: it glances, the plate is weaker for it
}

/** A hit near a gun hurts the gun and breaks its aim. Returns { n: guns hit, killed: the guns it destroyed }. */
export function hitTurrets(s, x, y, r, dmg) {
  let n = 0; const killed = [];
  for (const t of s.turrets) {
    if (t.hp <= 0) continue;
    const ty = t.side === "top" ? t.y - 2 : t.y + 2;
    if (Math.abs(x - t.x) > r + 2 || Math.abs(y - ty) > r + 2) continue;
    t.hp -= dmg; t.stun = Math.max(t.stun, 0.2); t.charge = Math.max(0, t.charge - 0.12 * dmg); n++;
    if (t.hp <= 0) { t.hp = 0; killed.push(t); }
  }
  return { n, killed };
}

/** A round that broke something may start a fire in the room at (x, y). Returns the room now burning, or null. */
export function ignite(s, kind, x, y, rnd) {
  const r = roomAt(s, x, y);
  if (r && rnd() < (FIRE_CHANCE[kind] || 0) && r.fire <= 0 && r.air > 0.15) { r.fire = 0.2; return r; }
  return null;
}

/**
 * One round arrives: the whole of what it does. w is a row of ROUNDS or HITS (or your own), sized at scale 1.
 * Returns null when it flew through a hole and touched no gun, else
 * { kind, hit (punch's or blast's result, or null), glanced, guns: the guns it destroyed, fire: the room it set alight,
 * R: a warhead's radius on this ship }.
 */
export function land(s, w, x, y, rnd, out) {
  const k = s.scale || 1, kind = w.kind, W = k === 1 ? w : { ...w, hole: w.hole * k, cut: w.cut * k, warhead: w.warhead * k };
  const hit = strike(s, kind, x, y, W, rnd, out), [reach, dmg] = GUN_HIT[kind];
  const guns = hitTurrets(s, x, y, kind === "missile" ? W.warhead * reach : reach * k, dmg);
  if (kind === "missile") return { kind, hit, glanced: false, guns: guns.killed, fire: null, R: W.warhead };
  if (!hit && !guns.n) return null;
  if (kind === "slug" && hit && !hit.plates && !hit.inners && !guns.n) return { kind, hit, glanced: true, guns: [], fire: null };
  return { kind, hit, glanced: false, guns: guns.killed, fire: hit ? ignite(s, kind, x, y, rnd) : null };
}

/** A room that has died goes up, and takes what is round it. extra: more radius (a volatile ship). Returns the blast
 *  { x, y, R }, or null for a room that only goes out (the reactor: see breach). */
export function blowRoom(s, r, rnd, out, extra = 0) {
  const R = (BLOW[r.type] + (BLOW[r.type] && extra ? extra : 0)) * (s.scale || 1); if (!R) return null;
  const x = (r.x0 + r.x1) / 2 + (rnd() - 0.5) * (r.x1 - r.x0) * 0.4, y = s.h * (r.y0 > 0 ? 0.64 : r.y1 < s.h - 1 ? 0.42 : 0.52);
  blast(s, x, y, R, 5, rnd, out);
  return { x, y, R };
}

/** The reactor goes: a crater through her middle, her back cut, fires in every room with air, every gun dead. Returns
 *  { x, y, booms }: where it went, and the four blasts that follow along her, [{ t (seconds from now), x, y }], each a
 *  blast(s, x, y, 13, 6) when its time comes (BOOM). */
export const BOOM = { R: 13, pow: 6 };
export function breach(s, rnd, out) {
  const k = s.scale || 1, r = roomsOf(s, "reactor")[0], cx = r ? (r.x0 + r.x1) / 2 : s.w / 2, cy = r ? (r.y0 + r.y1) / 2 : s.h / 2, booms = [];
  blast(s, cx, cy, 24 * k, 9, rnd, out); for (let x = Math.max(0, cx - 3 * k); x < cx + 3 * k; x++) for (let y = 0; y < s.h; y += 2) punch(s, x, y, 2.5 * k, 9, rnd, null, 1);
  for (const rm of s.rooms) if (rm && rm.air > 0.15 && rnd() < 0.5) rm.fire = Math.max(rm.fire, 0.4);
  for (let n = 1; n <= 4; n++) booms.push({ t: n * 0.28, x: s.w * (0.15 + rnd() * 0.7), y: s.h * (0.35 + rnd() * 0.3) });
  for (const t of s.turrets) t.hp = 0;
  return { x: cx, y: cy, booms };
}

/** How much of her is left, 1 whole to 0; and whether that is too little (DESTROYED_AT). */
export const hullLeft = (s) => s.solid / s.solid0;
export const destroyed = (s) => !!s.breached || s.solid < s.solid0 * DESTROYED_AT;

/**
 * Time passes aboard a damaged ship: air and fire (tickRooms), rooms that die blow (blowRoom) and take their guns, a dead
 * reactor breaches BREACH_AFTER seconds on and its blasts walk along her, and pieces cut free come away (shed).
 * Call about ten times a second with the seconds since the last call. Her clocks are kept on the ship (s.melt, s.booms).
 * Returns what happened, in order: tickRooms' events ({ room, what: "dead" | "airless" | "fire" | "out" | "dark" }), then
 * { what: "blown", room, x, y, R }, { what: "gun", gun }, { what: "breach", x, y }, { what: "boom", x, y, R } and
 * { what: "piece", piece } (shed's), and once, when she is past saving, { what: "destroyed", by: "reactor" | "hull" }.
 * out collects debris as punch does.
 */
export function stepDamage(s, dt, rnd, out) {
  const ev = [], k = s.scale || 1;
  for (const e of tickRooms(s, dt, rnd, anyWorks(s, "bridge"))) {
    ev.push(e); const r = e.room; if (e.what !== "dead" || !r) continue;
    const b = blowRoom(s, r, rnd, out); if (b) ev.push({ what: "blown", room: r, ...b });
    for (const t of s.turrets) if (t.room === r.id && t.hp > 0) { t.hp = 0; ev.push({ what: "gun", gun: t }); }
    if (r.type === "reactor" && !s.melt && !s.breached) s.melt = BREACH_AFTER;
  }
  if (s.melt > 0 && (s.melt -= dt) <= 0) { s.melt = 0; s.breached = true; const b = breach(s, rnd, out); s.booms = b.booms; ev.push({ what: "breach", x: b.x, y: b.y }); }
  if (s.booms) for (const b of s.booms) if ((b.t -= dt) <= 0 && !b.done) { b.done = true; blast(s, b.x, b.y, BOOM.R * k, BOOM.pow, rnd, out); ev.push({ what: "boom", x: b.x, y: b.y, R: BOOM.R * k }); }
  // a capital ship is two million pixels: what was cut loose is looked for twice a second, not on every step she was hit
  if (s.changed && (!s.capital || (s.shedIn = (s.shedIn | 0) - 1) < 0)) { s.shedIn = 4; for (const piece of shed(s)) ev.push({ what: "piece", piece }); }
  for (const t of s.turrets) if (t.stun > 0) t.stun = Math.max(0, t.stun - dt); // a gun that was hit finds its aim again
  if (!s.lost && destroyed(s)) { s.lost = true; ev.push({ what: "destroyed", by: s.breached ? "reactor" : "hull" }); }
  return ev;
}
