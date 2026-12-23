// The capital ship: the Kestrel hull (HSC-07), built true size from the shared list's CAPITALS.
import test from "node:test";
import assert from "node:assert/strict";
import { buildCapital, buildShip, CAPITAL_HULLS, CAPITALS, BIG_ROOMS, PX_PER_M, modelOf, checkModel, peel, punch, land, stepDamage, shed, tickRooms, project, small, roomAt, canMove, canFire, hullLeft, mulberry, ROUNDS, seedOf } from "../src/index.js";

const K = CAPITALS.kestrel, s = buildCapital("kestrel", { seed: 3 }), byKey = (k) => s.rooms.find((r) => r && r.key === k);

test("she builds true size: 275 m at the kit's scale, a solid hull, every layer there", () => {
  assert.equal(s.capital, "kestrel"); assert.equal(s.name, "HSC-07"); assert.equal(s.len, 275); assert.equal(s.scale, 1);
  assert.ok(Math.abs(s.w - 275 * PX_PER_M) <= 1, "2,145 px long"); assert.ok(Math.abs(s.w / s.len - PX_PER_M) < 0.01);
  let x0 = s.w, x1 = -1; for (let p = 0; p < s.plate0.length; p++) if (s.plate0[p]) { const x = p % s.w; if (x < x0) x0 = x; if (x > x1) x1 = x; }
  assert.ok(x0 <= 2 && x1 >= s.w - 4, "she fills her length, drive to bow");
  assert.ok(s.solid0 > 600000); assert.equal(s.solid, s.solid0); assert.ok(s.power && canMove(s));
  let framed = 0, inner = 0; for (let p = 0; p < s.frame.length; p++) { if (s.frame[p]) framed++; if (s.inner[p]) inner++; } assert.ok(framed > 100000 && inner > 600000);
  assert.equal(s.img.length, s.w * s.h * 4); assert.ok(s.beam > 0 && s.hz.length === s.w * s.h);
  assert.throws(() => buildCapital("nope"), /no capital/);
});

test("the same seed is the same ship, another seed another, and an address gives its seed", () => {
  const a = buildCapital("kestrel", { seed: 3 }), b = buildCapital("kestrel", { seed: 4 });
  assert.deepEqual(a.img, s.img); assert.deepEqual(a.ic, s.ic); assert.deepEqual(a.fc, s.fc); assert.deepEqual(a.room, s.room);
  assert.notDeepEqual(b.img, s.img); assert.notDeepEqual(b.ic, s.ic); assert.deepEqual(b.room, s.room, "her rooms stand where they stand");
  const at = "lantern/freeport/kestrel", c = buildCapital("kestrel", { address: at }); assert.equal(c.seed, seedOf(at) & 0x7fffffff);
});

test("her rooms are the list's, each on its level, each with pixels of its own and dressed", () => {
  for (const [key, kind, level] of K.rooms) { const r = byKey(key); assert.ok(r, key); assert.equal(r.kind, kind, key); assert.equal(r.level, level, key); assert.equal(r.type, BIG_ROOMS[kind].as, key); assert.ok(r.total > 1500, key + " has room"); assert.equal(r.left, r.total);
    assert.equal(roomAt(s, (r.boxes[0][0] + r.boxes[0][1]) >> 1, (r.boxes[0][2] + r.boxes[0][3]) >> 1), r, key + " is where it says"); }
  assert.equal(s.rooms.filter((r) => r && r.kind && !r.lift).length, K.rooms.length);
  // a level's rooms lie between that deck's floor and deckhead (engineering alone runs through the decks, as it does aboard)
  const H = CAPITAL_HULLS.kestrel, Q = (s.w - 1) / (H.box.x[1] - H.box.x[0]), row = (y) => Math.round((H.box.y[1] - y) * Q);
  for (const [key, , level] of K.rooms) { if (key === "engineering" || key === "hangar" || key.startsWith("airlock")) continue; const r = byKey(key), [lo, hi] = H.decks[level]; assert.ok(r.y0 >= row(hi) - 1 && r.y1 <= row(lo) + 1, key + " on deck " + level); }
  // the decks stack: bridge over crew over hangar over supply
  assert.ok(byKey("bridge").y1 < byKey("mess").y0 && byKey("mess").y1 < byKey("ready").y1 && byKey("passage").y1 < byKey("market").y0);
  // the bow is to the right: the war room forward, engineering and the drives aft
  assert.ok(byKey("war").x0 > byKey("quarters").x1 && byKey("engineering").x1 < byKey("mess").x0 && byKey("drives").x1 < byKey("engineering").x0);
  assert.equal(byKey("engineering").type, "reactor"); assert.equal(byKey("drives").type, "engine");
  // dressed: a room's inside is not one flat wall
  for (const key of ["hangar", "mess", "medbay", "berths", "market", "magazine", "sim", "lounge", "war", "bridge", "cargo", "engineering"]) { const r = byKey(key), seen = new Set(); for (let y = r.y0; y <= r.y1; y += 2) for (let x = r.x0; x <= r.x1; x += 2) { const p = y * s.w + x; if (s.room[p] === r.id) seen.add((s.ic[p * 3] << 16) | (s.ic[p * 3 + 1] << 8) | s.ic[p * 3 + 2]); } assert.ok(seen.size > 24, key + " is furnished (" + seen.size + ")"); }
});

test("her lifts are shafts that join the decks they stop at", () => {
  assert.deepEqual(s.lifts.map((l) => l.id).sort(), Object.keys(K.lifts).sort());
  const H = CAPITAL_HULLS.kestrel, Q = (s.w - 1) / (H.box.x[1] - H.box.x[0]), row = (y) => Math.round((H.box.y[1] - y) * Q);
  for (const l of s.lifts) { assert.deepEqual(l.levels, K.lifts[l.id]); const r = s.rooms[l.room]; assert.ok(r.lift && r.kind === "lift" && r.total > 500, l.id);
    for (const d of l.levels) { const floor = row(H.decks[d][0]) - 2; assert.ok(l.y0 <= floor && l.y1 >= floor - 8, l.id + " reaches deck " + d); assert.equal(roomAt(s, (l.x0 + l.x1) >> 1, floor - 4), r, l.id + " at deck " + d); } }
});

test("her model is sound: the list's levels, rooms and lifts by their own ids", () => {
  const m = modelOf(s); assert.deepEqual(checkModel(m), []);
  assert.equal(m.kind, "ship"); assert.equal(m.id, "kestrel"); assert.equal(m.size.w, 275);
  assert.deepEqual(m.levels, Object.keys(K.decks).map((d) => ({ id: +d, name: K.decks[d] })));
  assert.deepEqual(m.rooms.map((r) => [r.id, r.kind, r.level]), K.rooms);
  assert.deepEqual(Object.fromEntries(m.lifts.map((l) => [l.id, l.levels])), K.lifts);
  assert.deepEqual(m.mounts.map((q) => [q.id, q.cls, q.kind]), K.mounts);
  for (const [room, list] of Object.entries(K.fixtures)) for (const kind of list) assert.ok(m.fixtures.some((f) => f.room === room && f.kind === kind), kind + " in " + room);
  for (const r of m.rooms) assert.ok(r.x + r.w <= 275.5 && r.w > 5, r.id);
  const at = "lantern/freeport/kestrel"; if (seedOf(at) <= 0x7fffffff) assert.deepEqual(checkModel(modelOf(buildCapital("kestrel", { address: at }), at)), []);
});

test("her mounts: the main battery and the cells are drawn on her, the tubs on the side we see carry their guns", () => {
  assert.deepEqual(s.turrets.map((t) => t.mount), K.mounts.map((q) => q[0]));
  assert.deepEqual(s.turrets.filter((t) => !t.hide).map((t) => t.mount), ["mount-aa1", "mount-aa3"]);
  for (const t of s.turrets) { assert.ok(canFire(s, t), t.mount); assert.ok(s.plate0[(t.y + 2) * s.w + t.x] || s.plate0[(t.y + 4) * s.w + t.x], t.mount + " stands on her"); }
  assert.equal(s.bells.length, K.drives);
});

test("she takes damage like any ship, and the looks inside her follow", () => {
  const d = buildCapital("kestrel", { seed: 3 }), rnd = mulberry(9), hg = d.rooms.find((r) => r && r.key === "hangar"), cx = (hg.boxes[0][0] + hg.boxes[0][1]) >> 1, cy = (hg.boxes[0][2] + hg.boxes[0][3]) >> 1;
  const before = d.img.slice(); peel(d, 1); assert.notDeepEqual(d.img, before); peel(d, 2); peel(d, 0); assert.deepEqual(d.img, before);
  for (let i = 0; i < 40; i++) punch(d, cx + (i % 8) * 5, cy + (i >> 3) * 5, 5, 8, rnd, null, 0.9);
  assert.ok(hg.left < hg.total); assert.ok(d.solid <= d.solid0);
  const q = land(d, ROUNDS.missile[2], cx + 80, cy, rnd, []); assert.ok(q && q.hit);
  assert.ok(Array.isArray(stepDamage(d, 0.1, rnd, []))); tickRooms(d, 0.1, rnd); assert.ok(Array.isArray(shed(d)));
  assert.ok(hullLeft(d) > 0.9, "one salvo does not sink her");
  assert.equal(d.w, s.w); assert.deepEqual(buildCapital("kestrel", { seed: 3 }).img, s.img, "a hit ship leaves the next one whole");
});

test("turned and small: project and small take her whole", () => {
  const v = project(s, 60); assert.ok(v.W > s.w * 0.8 && v.h === s.h); let n = 0; for (let i = 3; i < v.data.length; i += 4) if (v.data[i]) n++; assert.ok(n > 400000);
  const t = small(s, 4); assert.equal(t.w, Math.ceil(s.w / 4)); let m = 0; for (let i = 3; i < t.img.length; i += 4) if (t.img[i]) m++; assert.ok(m > 20000);
});

test("the small ships are as they were: a capital changes none of them", () => {
  for (const o of [{ type: "corvette", seed: 3 }, { type: "cruiser", seed: 3 }, { hull: "takoma", seed: 3 }, { cockpit: "car", seed: 3 }]) { const a = buildShip(o); assert.equal(a.capital, undefined); assert.ok(a.rooms.every((r) => !r || !r.cells)); }
});
