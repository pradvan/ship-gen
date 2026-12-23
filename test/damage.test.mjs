// The damage rules (src/damage.js): what a round does, what a dying room does, the reactor's end. Arrays only, no canvas.
import test from "node:test";
import assert from "node:assert/strict";
import { buildShip, mulberry, roomsOf, canFire, punch, strike, land, hitTurrets, ignite, blowRoom, breach, stepDamage, hullLeft, destroyed, ROUNDS, HITS, BLOW, BOOM, GUN_HIT, BREACH_AFTER, DESTROYED_AT, ROOMS } from "../src/index.js";

const mid = (r) => [(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2];
const platedAt = (s, min, max = 99) => { for (let p = 0; p < s.plate.length; p++) if (s.plate[p] >= min && s.plate[p] <= max && (s.flag[p] & 7) !== 4) { const x = p % s.w, y = (p / s.w) | 0; if (x > 8 && x < s.w - 8 && y > 4 && y < s.h - 4) return [x + 0.5, y + 0.5, p]; } return null; };
/** Shoot a room out with slugs until it is dead (under 45% left). */
const kill = (s, r, rnd) => { for (let n = 0; n < 4000 && r.left >= r.total * 0.45; n++) punch(s, r.x0 + rnd() * (r.x1 - r.x0), r.y0 + rnd() * (r.y1 - r.y0), 3, 9, rnd, null, 1); };

test("the tables: three marks of gun, beam and missile; the cockpit's seven hit types; a blast size for every room", () => {
  assert.deepEqual(Object.keys(ROUNDS), ["gun", "beam", "missile"]);
  for (const [id, marks] of Object.entries(ROUNDS)) { assert.equal(marks.length, 3, id); const size = (w) => w.hole || w.cut || w.warhead; assert.ok(size(marks[0]) < size(marks[1]) && size(marks[1]) < size(marks[2]), id + " grows by mark"); }
  assert.deepEqual(ROUNDS.gun.map((w) => w.kind), ["slug", "slug", "slug"]); assert.equal(ROUNDS.beam[0].kind, "beam"); assert.equal(ROUNDS.missile[0].kind, "missile");
  assert.deepEqual(Object.keys(HITS), ["bullet", "laser", "missile", "collision", "thunk", "chip", "scrape"]); // cockpit-gen's hit types
  for (const type of Object.keys(ROOMS)) assert.equal(typeof BLOW[type], "number", type);
  assert.equal(BLOW.reactor, 0); assert.ok(BLOW.fuel > BLOW.weapons && BLOW.weapons > BLOW.engine);
  assert.deepEqual(Object.keys(GUN_HIT), ["slug", "beam", "missile"]);
});

test("a slug glances off plating as thick as its punch (the plate is weaker for it), and goes through thinner", () => {
  const s = buildShip({ type: "cruiser", seed: 3, tough: 3 }), rnd = mulberry(1), w = ROUNDS.gun[0], thick = platedAt(s, w.punch);
  assert.ok(thick, "a tough cruiser has plating a Mk I slug cannot hole");
  const was = s.plate[thick[2]], q = strike(s, "slug", thick[0], thick[1], w, rnd);
  assert.deepEqual(q, { plates: 0, inners: 0 }); assert.ok(s.plate[thick[2]] < was && s.plate[thick[2]] > 0, "weaker, not holed");
  assert.equal(land(buildShip({ type: "cruiser", seed: 3, tough: 3 }), w, thick[0], thick[1], mulberry(1)).glanced, true);
  const t = buildShip({ type: "freighter", seed: 3 }), thin = platedAt(t, 1, w.punch - 1), q2 = strike(t, "slug", thin[0], thin[1], w, mulberry(1));
  assert.ok(q2.plates > 0, "thin plating is holed by one round"); assert.equal(t.plate[thin[2]], 0);
});

test("a beam cuts, a warhead craters: each takes more of her than a slug, and a miss through a hole is null", () => {
  const took = (w) => { const s = buildShip({ type: "freighter", seed: 3 }), r = roomsOf(s, "cargo")[0], [x, y] = mid(r); land(s, w, x, y, mulberry(2)); return s.solid0 - s.solid; };
  const gun = took(ROUNDS.gun[0]), missile = took(ROUNDS.missile[0]), big = took(HITS.missile);
  assert.ok(missile > gun * 3, `a warhead (${missile}) takes far more than a slug (${gun})`); assert.ok(big > missile, "their missile on our hull is bigger than a Mk I");
  const s = buildShip({ type: "freighter", seed: 3 }), rnd = mulberry(2), [x, y] = mid(roomsOf(s, "cargo")[0]);
  for (let n = 0; n < 60; n++) land(s, ROUNDS.beam[2], x, y, rnd);
  assert.equal(land(s, ROUNDS.gun[0], x, y, rnd), null, "the next round flies through the hole the beam cut");
  assert.equal(land(s, ROUNDS.gun[0], -40, -40, rnd), null);
});

test("sizes are at scale 1: a ship built at scale 2 takes the same round twice as wide", () => {
  const took = (scale) => { const s = buildShip({ type: "freighter", seed: 3, scale }), [x, y] = mid(roomsOf(s, "cargo")[0]); land(s, ROUNDS.missile[0], x, y, mulberry(2)); return s.stripped; };
  const a = took(1), b = took(2); assert.ok(b > a * 2.5 && b < a * 6, `about four times the plating off at twice the size (${a}, ${b})`);
});

test("a hit near a gun hurts the gun: slugs wear it down, a warhead beside it kills it", () => {
  const s = buildShip({ type: "destroyer", seed: 3 }), t = s.turrets[0], ty = t.side === "top" ? t.y - 2 : t.y + 2;
  assert.deepEqual(hitTurrets(s, t.x + 60, ty, 2, 0.5), { n: 0, killed: [] });
  const q = hitTurrets(s, t.x, ty, 2, 0.5); assert.equal(q.n, 1); assert.equal(t.hp, t.hp0 - 0.5); assert.ok(t.stun >= 0.2);
  let killed = []; for (let n = 0; n < 200 && !killed.length; n++) killed = hitTurrets(s, t.x, ty, 2, 0.5).killed;
  assert.deepEqual(killed, [t]); assert.equal(t.hp, 0); assert.ok(!canFire(s, t));
  const u = buildShip({ type: "destroyer", seed: 3 }), g = u.turrets[0];
  for (let n = 0; n < 4 && g.hp > 0; n++) land(u, ROUNDS.missile[2], g.x, g.side === "top" ? g.y + 3 : g.y - 3, mulberry(5 + n));
  assert.equal(g.hp, 0, "missiles beside a gun destroy it");
});

test("a round may start a fire in the room it lands in, only where there is air", () => {
  const s = buildShip({ type: "freighter", seed: 3 }), r = roomsOf(s, "cargo")[0], p = s.room.indexOf(r.id), x = p % s.w, y = (p / s.w) | 0;
  assert.equal(ignite(s, "slug", x, y, () => 0.9), null); assert.equal(r.fire, 0);
  assert.equal(ignite(s, "slug", x, y, () => 0.01), r); assert.equal(r.fire, 0.2);
  assert.equal(ignite(s, "slug", x, y, () => 0.01), null, "already burning");
  r.fire = 0; r.air = 0.1; assert.equal(ignite(s, "slug", x, y, () => 0.01), null, "no air, no fire");
  assert.equal(ignite(s, "slug", -5, -5, () => 0.01), null);
});

test("a room that dies goes up by what was in it: fuel hardest, the reactor not at all", () => {
  const took = (type) => { const s = buildShip({ type: "cruiser", seed: 3 }), r = roomsOf(s, type)[0], was = s.solid, b = blowRoom(s, r, mulberry(4)); return { b, lost: was - s.solid, r }; };
  const fuel = took("fuel"), crew = took("crew"), reactor = took("reactor");
  assert.equal(fuel.b.R, BLOW.fuel); assert.equal(crew.b.R, BLOW.crew); assert.ok(fuel.lost > crew.lost && crew.lost > 0);
  assert.ok(fuel.b.x >= fuel.r.x0 && fuel.b.x <= fuel.r.x1, "the blast is in the room, along her");
  assert.equal(reactor.b, null); assert.equal(reactor.lost, 0);
  const s = buildShip({ type: "cruiser", seed: 3 }); assert.equal(blowRoom(s, roomsOf(s, "fuel")[0], mulberry(4), null, 4).R, BLOW.fuel + 4);
});

test("time aboard: a room shot out blows and takes its guns; a dead reactor breaches a moment later and she is destroyed", () => {
  const s = buildShip({ type: "destroyer", seed: 3 }), rnd = mulberry(9), guns = roomsOf(s, "weapons")[0];
  kill(s, guns, rnd); let ev = stepDamage(s, 0.1, rnd);
  assert.ok(ev.some((e) => e.what === "dead" && e.room === guns)); const blown = ev.find((e) => e.what === "blown" && e.room === guns); assert.ok(blown && blown.R === BLOW.weapons);
  for (const t of s.turrets) if (t.room === guns.id) assert.equal(t.hp, 0, "her guns go with their room");
  assert.ok(ev.filter((e) => e.what === "gun").length >= 1); assert.ok(!destroyed(s) || hullLeft(s) < DESTROYED_AT);
  const d = buildShip({ type: "destroyer", seed: 3 }), R = mulberry(9), reactor = roomsOf(d, "reactor")[0];
  kill(d, reactor, R); ev = stepDamage(d, 0.1, R);
  assert.ok(ev.some((e) => e.what === "dead" && e.room === reactor)); assert.ok(ev.some((e) => e.what === "dark")); assert.ok(!ev.some((e) => e.what === "blown" && e.room === reactor), "the reactor only goes out");
  assert.ok(d.melt > BREACH_AFTER - 0.11 && d.melt <= BREACH_AFTER, "the clock is running"); assert.ok(!d.breached);
  const all = []; for (let t = 0; t < BREACH_AFTER + 1.5; t += 0.1) all.push(...stepDamage(d, 0.1, R));
  assert.equal(all.filter((e) => e.what === "breach").length, 1); assert.equal(all.filter((e) => e.what === "boom").length, 4); assert.equal(all.find((e) => e.what === "boom").R, BOOM.R);
  assert.ok(d.breached && destroyed(d)); assert.ok(d.turrets.every((t) => t.hp === 0)); assert.ok(all.some((e) => e.what === "piece"), "her back is cut: pieces come away");
  let n = 0; for (let p = 0; p < d.plate.length; p++) if (d.plate[p] || d.inner[p] || d.frame[p]) n++; assert.equal(d.solid, n, "solid still counts her pixels");
});

test("breach by itself: the crater, four blasts to come, every gun dead", () => {
  const s = buildShip({ type: "frigate", seed: 3 }), was = s.solid, b = breach(s, mulberry(3));
  assert.equal(b.booms.length, 4); assert.deepEqual(b.booms.map((q) => +q.t.toFixed(2)), [0.28, 0.56, 0.84, 1.12]);
  for (const q of b.booms) assert.ok(q.x > 0 && q.x < s.w && q.y > 0 && q.y < s.h);
  assert.ok(was - s.solid > 500); assert.ok(s.turrets.every((t) => t.hp === 0));
});

test("seeded: the same rounds on the same ship leave the same ship", () => {
  const run = () => { const s = buildShip({ type: "corvette", seed: 5 }), rnd = mulberry(11); for (let n = 0; n < 40; n++) { land(s, n % 7 ? ROUNDS.gun[1] : ROUNDS.missile[0], s.w * (0.2 + 0.6 * rnd()), s.h * (0.3 + 0.4 * rnd()), rnd); if (n % 4 === 0) stepDamage(s, 0.1, rnd); } return s; };
  const a = run(), b = run(); assert.equal(a.solid, b.solid); assert.deepEqual(a.plate, b.plate); assert.deepEqual(a.inner, b.inner);
});
