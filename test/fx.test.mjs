// What damage looks like (src/fx.js): the MultiPirates game's effects, on a real canvas (node-canvas).
import test from "node:test";
import assert from "node:assert/strict";
import { createCanvas } from "canvas";
import { buildShip, mulberry, roomsOf, punch, land, stepDamage, createFx, roomBlast, endOf, cookOff, ROUNDS, BLOW, BLAST_RADII, destroyed } from "../src/index.js";

const scene = (s) => { const W = s.w + 140, H = s.h + 110, cv = createCanvas(W, H), fx = createFx({ canvasOf: createCanvas }); fx.view(W, H, 70, 60); return { W, H, cv, ctx: cv.getContext("2d"), fx }; };
const lit = (ctx, x0, y0, x1, y1) => { const d = ctx.getImageData(x0, y0, x1 - x0, y1 - y0).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; };
const kill = (s, r, rnd) => { for (let n = 0; n < 4000 && r.left >= r.total * 0.45; n++) punch(s, r.x0 + rnd() * (r.x1 - r.x0), r.y0 + rnd() * (r.y1 - r.y0), 3, 9, rnd, null, 1); };

test("the tables are the game's: a room goes up by what was in it, her end by what is left in her", () => {
  assert.deepEqual(roomBlast("fuel", BLOW.fuel), { recipe: "fuel", flav: "fuel", R: 12 }); assert.deepEqual(roomBlast("weapons", BLOW.weapons), { recipe: "string", flav: "oil", R: 8 });
  assert.deepEqual(roomBlast("reactor", 0), { recipe: "reactor", flav: "reactor", R: 12 }); assert.deepEqual(roomBlast("cargo", 6), { recipe: "burst", flav: "fuel", R: 8 });
  for (const t of Object.keys(BLOW)) assert.ok(BLAST_RADII.includes(roomBlast(t, BLOW[t]).R), t);
  const s = buildShip({ type: "cruiser", seed: 3 }); assert.equal(endOf(s.rooms).recipe, "fuel");
  for (const r of roomsOf(s, "fuel")) r.dead = true; assert.equal(endOf(s.rooms).recipe, "string"); for (const r of roomsOf(s, "weapons")) r.dead = true; assert.equal(endOf(s.rooms).recipe, "rupture");
  assert.deepEqual(cookOff("reactor"), { recipe: "pop", flav: "electric", R: 8 }); assert.equal(cookOff("fuel").flav, "fuel");
});

test("a whole ship is drawn with her engine flames and her guns, and nothing else is in the air", () => {
  const s = buildShip({ type: "destroyer", seed: 3 }), { W, H, ctx, fx } = scene(s);
  for (let n = 0; n < 30; n++) fx.step(s); fx.draw(ctx, s);
  assert.ok(lit(ctx, 70, 60, 70 + s.w, 60 + s.h) > s.solid * 0.9, "she is there"); assert.ok(lit(ctx, 40, 60, 70, 60 + s.h) > 20, "flame aft of her bells");
  const t = s.turrets.find((q) => q.side === "top"); assert.ok(lit(ctx, 70 + t.x - 5, 60 + t.y - 10, 70 + t.x + 9, 60 + t.y) > 10, "a gun on its mount");
  assert.equal(fx.calls.length, 0); assert.equal(lit(ctx, 0, 0, W, 20), 0);
});

test("our rounds fly before they land: a slug's tracer, a missile on its smoke, the beam a line to where it points", () => {
  const s = buildShip({ type: "freighter", seed: 3 }), { ctx, fx, W, H } = scene(s), rnd = mulberry(4), [x, y] = [s.w / 2, s.h / 2]; let hit = 0;
  fx.shoot("slug", x, y, () => { hit++; const out = [], q = land(s, ROUNDS.gun[0], x, y, rnd, out); fx.landed(s, q, x, y, out); });
  for (let n = 0; n < 6; n++) fx.step(s); assert.equal(hit, 0, "in flight"); ctx.clearRect(0, 0, W, H); fx.draw(ctx, s); assert.ok(lit(ctx, 0, 60 + s.h + 4, W, H) > 3, "a tracer below her");
  for (let n = 0; n < 8; n++) fx.step(s); assert.equal(hit, 1, "landed after a fifth of a second"); assert.ok(fx.count > 5, "sparks and debris");
  fx.shoot("missile", x, y, () => hit++); for (let n = 0; n < 60; n++) fx.step(s); assert.equal(hit, 1); for (let n = 0; n < 5; n++) fx.step(s); assert.equal(hit, 2, "a missile takes just over a second");
  fx.clear(); fx.beam(x, y); ctx.clearRect(0, 0, W, H); fx.draw(ctx, s); const on = lit(ctx, 0, 60 + s.h + 2, W, H); fx.beam(); ctx.clearRect(0, 0, W, H); fx.draw(ctx, s); assert.ok(on > lit(ctx, 0, 60 + s.h + 2, W, H) + 40, "the beam is drawn up to her");
});

test("every kind of round and everything that happens aboard is drawn without a fault, and it all dies away", () => {
  for (const scale of [1, 2]) {
    const s = buildShip({ type: "destroyer", seed: 3, scale }), { ctx, fx, W, H } = scene(s), rnd = mulberry(9), seen = new Set();
    for (let n = 1; n <= 900; n++) {
      if (n % 9 === 0 && n < 500) { const w = [ROUNDS.gun[2], ROUNDS.beam[2], ROUNDS.missile[2]][(n / 9) % 3 | 0], x = s.w * (0.15 + 0.7 * rnd()), y = s.h * (0.3 + 0.4 * rnd()), out = [], q = land(s, w, x, y, rnd, out); fx.landed(s, q, x, y, out); }
      if (n === 200) kill(s, roomsOf(s, "reactor")[0], rnd);
      if (n % 6 === 0) { const out = [], ev = stepDamage(s, 0.1, rnd, out); for (const e of ev) seen.add(e.what); fx.happened(s, ev, out); }
      fx.step(s); if (n % 10 === 0) { ctx.clearRect(0, 0, W, H); fx.draw(ctx, s); }
    }
    for (const what of ["dead", "fire", "airless", "dark", "breach", "boom", "piece", "destroyed"]) assert.ok(seen.has(what), `scale ${scale}: ${what} happened`);
    assert.ok(destroyed(s)); assert.ok(fx.count > 0, "she is still burning");
    const dead = buildShip({ type: "shuttle", seed: 1 }); fx.clear(); assert.equal(fx.count, 0); for (let n = 0; n < 60; n++) fx.step(dead); fx.draw(ctx, dead); assert.equal(fx.calls.length, 0);
  }
});

test("stepDamage says once when she is past saving, and by what", () => {
  const s = buildShip({ type: "fighter", seed: 3 }), rnd = mulberry(2), all = [];
  for (let n = 0; n < 400 && !s.lost; n++) { land(s, ROUNDS.missile[2], s.w * rnd(), s.h * (0.2 + 0.6 * rnd()), rnd); all.push(...stepDamage(s, 0.1, rnd)); }
  for (let n = 0; n < 30; n++) all.push(...stepDamage(s, 0.1, rnd));
  const end = all.filter((e) => e.what === "destroyed"); assert.equal(end.length, 1); assert.ok(["hull", "reactor"].includes(end[0].by)); assert.ok(s.lost);
});

test("turned, what shows through a hole is the dark inside of her, not the bright cut edge of her plating", async () => {
  const { project, blast } = await import("../src/index.js"), lum = (d, i) => 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];
  const whole = buildShip({ type: "corvette", seed: 3 }), v0 = project(whole, 105); assert.ok(!v0.gap.some((f) => f), "a whole ship has no holes to see through");
  const s = buildShip({ type: "corvette", seed: 3 }), rnd = mulberry(5); for (let n = 0; n < 12; n++) blast(s, s.w * (0.15 + 0.06 * n), s.h * 0.5, 5, 9, rnd);
  for (const A of [105, 60, -120]) { const v = project(s, A), deep = 8; let seen = 0, dark = 0;
    for (let p = 0; p < v.W * v.h; p++) if (v.gap[p] && v.data[p * 4 + 3]) { seen++; if (lum(v.data, p * 4) < 70) dark++; }
    assert.ok(seen > 40, `at ${A} we look into her (${seen})`); assert.ok(dark > seen * 0.6, `and it is dark in there at ${A} (${dark} of ${seen})`); }
  const side = project(s, 90); assert.deepEqual([...side.data.slice(0, s.w * 4 * 3)].length, s.w * 12, "side on she is her own picture");
});

test("peel(): her plating, then her rooms, left out of the picture, and she is not hurt by the look", async () => {
  const { peel } = await import("../src/index.js"), s = buildShip({ type: "corvette", seed: 3 }), whole = Buffer.from(s.img).toString("hex"), solid = s.solid;
  const on = () => { let n = 0; for (let p = 3; p < s.img.length; p += 4) if (s.img[p]) n++; return n; }, all = on();
  peel(s, 1); const inside = Buffer.from(s.img).toString("hex"), n1 = on(); assert.notEqual(inside, whole); assert.ok(n1 <= all && n1 > all * 0.5, "rooms and frame fill most of her");
  peel(s, 2); const n2 = on(); assert.ok(n2 < n1 && n2 > 100, "the frame alone is less, and it is there");
  assert.equal(s.solid, solid); assert.ok(s.rooms.every((r) => !r || r.left === r.total));
  const rnd = mulberry(3); land(s, ROUNDS.missile[2], s.w / 2, s.h / 2, rnd); assert.ok(s.solid < solid, "she is still hit while peeled");
  peel(s, 0); assert.notEqual(Buffer.from(s.img).toString("hex"), whole, "and the hole is there when her plating is back");
  const t = buildShip({ type: "corvette", seed: 3 }); peel(t, 2); peel(t, 0); assert.equal(Buffer.from(t.img).toString("hex"), whole, "a look leaves no mark");
});

test("her inside is seeded: the same seed furnishes the same rooms, another seed other rooms, and every room has something in it", () => {
  const sig = (s, r) => { let h = 0; for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) { const p = (y * s.w + x) * 3; h = (Math.imul(h, 31) + s.ic[p] * 7 + s.ic[p + 1] * 3 + s.ic[p + 2]) | 0; } return h; };
  const a = buildShip({ type: "cruiser", seed: 3 }), b = buildShip({ type: "cruiser", seed: 3 }); assert.deepEqual(a.ic, b.ic);
  const seen = {}; for (let seed = 1; seed <= 8; seed++) { const s = buildShip({ type: "cruiser", seed }); for (const r of s.rooms) if (r) (seen[r.type] ||= new Set()).add(sig(s, r)); }
  for (const type of ["crew", "cargo", "fuel", "reactor", "bridge", "weapons"]) assert.ok(seen[type].size >= 4, `${type}: ${seen[type].size} different rooms in 8 seeds`);
  for (const type of ["shuttle", "corvette", "freighter", "cruiser"]) for (const scale of [1, 2]) { const s = buildShip({ type, seed: 3, scale });
    for (const r of s.rooms) { if (!r) continue; let strong = 0, n = 0; for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) { const p = y * s.w + x; if (s.room[p] !== r.id) continue; n++; if (s.inner[p] >= 3) strong++; assert.ok(s.inner[p] > 0, "no hole in a whole ship"); }
      if (n > 300 * scale * scale && r.type !== "fuel") assert.ok(strong > n * 0.03, `${type} x${scale} ${r.type}: furnished (${strong} of ${n})`); } }
});

test("vehicles: every one of the list's builds, a ground one rides on wheels or pads, and is the same for the same seed", async () => {
  const { buildVehicle, VEHICLES, GROUND, seedOf, modelOf, checkModel, small, canMove } = await import("../src/index.js");
  for (const id of Object.keys(VEHICLES)) { const s = buildVehicle(id, { seed: 4 }); assert.ok(s.solid0 > 40, id); assert.equal(VEHICLES[id].ground, !!GROUND[id], id); assert.ok(s.power && canMove(s), id + " runs"); }
  for (const id of Object.keys(GROUND)) { const a = buildVehicle(id, { seed: 4 }), b = buildVehicle(id, { seed: 4 }), hov = buildVehicle(id, { seed: 4, tech: 2 }); assert.deepEqual(a.img, b.img); assert.equal(a.drive, "wheels"); assert.equal(hov.drive, "hover"); assert.notDeepEqual(a.img, hov.img);
    assert.ok(Math.abs(a.w / a.len - 7.8) < 0.5, id + " is drawn at the kit's scale"); let glow = 0; for (let p = 0; p < hov.w * hov.h; p++) if (hov.flag[p] === 2) glow++; assert.ok(glow > 4, id + ": pads glow");
    const two = buildVehicle(id, { seed: 4, scale: 2 }); assert.equal(two.w, a.w * 2); }
  const paints = new Set(); for (let seed = 1; seed <= 24; seed++) { const s = buildVehicle("van", { seed }), p = ((s.h >> 1) * s.w + (s.w >> 2)) * 3; paints.add(s.pc[p] + "," + s.pc[p + 1] + "," + s.pc[p + 2]); } assert.ok(paints.size >= 5, "civil paints by seed: " + paints.size);
  const at = "ochre/dust/van", v = buildVehicle("van", { address: at }); assert.equal(v.seed, seedOf(at) & 0x7fffffff); assert.deepEqual(v.img, buildVehicle("van", { address: at }).img);
  assert.equal(buildShip({ type: "corvette", address: "lantern/lane/freeport/hangar/corvette" }).seed, seedOf("lantern/lane/freeport/hangar/corvette") & 0x7fffffff);
  for (const type of ["shuttle", "corvette", "freighter", "cruiser"]) { const s = buildShip({ type, seed: 3 }), m = modelOf(s); assert.deepEqual(checkModel(m), [], type); assert.equal(m.rooms.length, s.rooms.filter(Boolean).length); assert.equal(m.size.w, s.len); if (m.levels.length > 1) assert.equal(m.lifts.length, 1, type + " has decks, so a lift"); }
  const s = buildShip({ type: "corvette", seed: 3 }), t = small(s, 3); assert.equal(t.w, Math.ceil(s.w / 3)); let on = 0; for (let i = 3; i < t.img.length; i += 4) if (t.img[i]) on++; assert.ok(on > t.w * t.h * 0.2);
});
