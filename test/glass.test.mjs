// The grades of cockpit glass (the shared list's GLASS_GRADES): which one a ship wears, what gets through it, and how it looks on the way.
import test from "node:test";
import assert from "node:assert/strict";
import { buildShip, buildCapital, glassState, paneStage, land, mulberry, HITS, ROUNDS, SHIP_IDS, COCKPITS, UNIVERSE } from "../src/index.js";

const G = UNIVERSE.GLASS_GRADES, IDS = Object.keys(G), opt = (id) => (COCKPITS[id] ? { cockpit: id } : { type: id });
const listed = (id) => (UNIVERSE.COCKPITS[id] || UNIVERSE.SHIP_TYPES[id]).grade;
const panes = (s) => { const l = []; for (let p = 0; p < s.glass.mask.length; p++) if (s.glass.mask[p] === 2) l.push(p); return l; };
/** Rounds of one kind until a tenth of her glass is out, or max. */
const until = (grade, w, max = 400) => { const s = buildShip({ type: "corvette", seed: 3, grade }), l = panes(s), rnd = mulberry(9); let n = 0;
  while (n < max && glassState(s).open < 0.1) { const p = l[(rnd() * l.length) | 0]; land(s, w, p % s.w, (p / s.w) | 0, rnd); n++; } return { n, s }; };

test("every ship wears the grade the list gives her, at both scales, and the carrier hers; you may ask for another", () => {
  for (const id of SHIP_IDS) for (const scale of [1, 2]) { const s = buildShip({ ...opt(id), seed: 3, scale }), l = panes(s);
    assert.equal(s.glass.grade, listed(id), id); assert.ok(l.length); for (const p of l) assert.equal(s.plate0[p], G[listed(id)].plate, id);
    assert.deepEqual(glassState(s), { grade: listed(id), stage: 0, left: 1, open: 0 }, id); }
  const c = buildCapital("kestrel", { seed: 3 }); assert.equal(c.glass.grade, UNIVERSE.CAPITALS.kestrel.grade); assert.equal(c.plate0[panes(c)[0]], G.bulletproof.plate);
  assert.equal(buildShip({ type: "shuttle", grade: "bulletproof" }).glass.grade, "bulletproof");
  assert.throws(() => buildShip({ type: "shuttle", grade: "diamond" }), /no grade/); assert.throws(() => buildShip({ type: "shuttle", grade: "constructor" }), /no grade/);
});

test("a grade changes her glass and nothing else: the same picture, hull, rooms and guns", () => {
  const flat = (s) => [Array.from(s.img), Array.from(s.room), Array.from(s.inner), s.solid, s.turrets.length], a = flat(buildShip({ type: "gunship", seed: 5, grade: "plain" }));
  for (const g of IDS.slice(1)) assert.deepEqual(flat(buildShip({ type: "gunship", seed: 5, grade: g })), a, g);
});

test("each grade takes more to open than the one before, and no round opens bulletproof glass", () => {
  const n = IDS.slice(0, 3).map((g) => until(g, ROUNDS.gun[0]).n);
  assert.ok(n[2] > n[1] && n[1] >= n[0], "a Mk I gun: " + n);
  for (const w of [...ROUNDS.gun, HITS.bullet, HITS.thunk]) { const { s } = until("bulletproof", w, 300); assert.deepEqual(glassState(s), { grade: "bulletproof", stage: 0, left: 1, open: 0 }); }
  const { s } = until("bulletproof", HITS.bullet, 50); assert.ok(panes(s).some((p) => s.sc[p] > 0), "but it is scarred");
  for (const w of [HITS.missile, HITS.collision, HITS.laser]) assert.ok(until("bulletproof", w).n < 400, w.kind + " opens it in time");
});

test("glass goes whole, cracked, crazed, gone; and each stage is another picture", () => {
  assert.deepEqual([1, 0.9, 0.5, 0.2, 0, -1].map(paneStage), [0, 1, 2, 2, 3, 3]);
  const s = buildShip({ type: "cruiser", seed: 3 }), rnd = mulberry(2), l = panes(s), seen = new Set([glassState(s).stage]);
  for (let n = 0; n < 200 && glassState(s).stage < 3; n++) { const p = l[(rnd() * l.length) | 0]; land(s, ROUNDS.beam[0], p % s.w, (p / s.w) | 0, rnd); seen.add(glassState(s).stage); }
  assert.deepEqual([...seen], [0, 1, 2, 3]);
});
