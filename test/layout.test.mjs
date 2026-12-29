// Decks and modules: how many decks she has is the list's, a layout moves her modules, and her outside follows them.
import test from "node:test";
import assert from "node:assert/strict";
import { buildShip, modelOf, layoutOf, layoutFrom, modulesOf, seedOf, UNIVERSE, checkModel, canFire, TYPES, HULLS, HULL_OF, SHIP_TYPES, SHIP_IDS, COCKPITS, OUTLINE_STEP } from "../src/index.js";

const optOf = (id) => (COCKPITS[id] ? { cockpit: id } : { type: id }), typeOf = (id) => (COCKPITS[id] ? HULLS[HULL_OF[id]] : TYPES[id]);
const decksOf = (id) => (UNIVERSE.COCKPITS[id] || SHIP_TYPES[id]).decks, count = (rows) => rows.flat().map((m) => m[0]).sort().join();

test("every ship has the decks the list says, tall enough to stand on, in her rooms, her pixels and her model", () => {
  for (const id of SHIP_IDS) { const n = decksOf(id), s = buildShip({ ...optOf(id), seed: 3 }), m = modelOf(s);
    assert.ok(n >= 1, id + " has decks in the list"); assert.equal(typeOf(id).rows.length, n, id); assert.equal(s.decks.length, n, id); assert.equal(m.levels.length, n, id);
    assert.deepEqual([...new Set(s.rooms.filter(Boolean).map((r) => r.deck))], [...Array(n).keys()], id);
    for (const l of m.levels) assert.ok(l.tall >= 1.9, `${id} ${l.name} is ${l.tall} m`);
    assert.equal(m.lifts.length, n > 1 ? 1 : 0, id); assert.deepEqual(checkModel(m), [], id); }
  assert.deepEqual(["shuttle", "freighter", "frigate", "cruiser"].map(decksOf), [1, 2, 3, 3]);
});

test("layout 0 is the type's own plan; any other keeps her modules, her engines aft and her bridge in the nose", () => {
  for (const id of SHIP_IDS) { const t = typeOf(id); assert.deepEqual(layoutOf(t, 0).rows, t.rows, id); assert.deepEqual(layoutOf(t, 5), layoutOf(t, 5), id + ": the same number, the same ship");
    for (let n = 1; n <= 12; n++) { const l = layoutOf(t, n); assert.equal(l.rows.length, t.rows.length); assert.equal(count(l.rows), count(t.rows), `${id} ${n}`);
      l.rows.forEach((row, d) => { assert.equal(row[0][0], t.rows[d][0][0], id); assert.equal(row.at(-1)[0] === "bridge", t.rows[d].at(-1)[0] === "bridge", id); });
      for (const m of l.modules) assert.ok(m.t1 > m.t0 && m.t0 >= 0 && m.t1 <= 1.0001, `${id} ${n} ${m.id}`); } }
});

test("her guns stand over the module that feeds them, in every layout, and go silent with it", () => {
  for (const id of SHIP_IDS) for (const n of [0, 1, 2, 7]) { const s = buildShip({ ...optOf(id), seed: 3, layout: n });
    for (const g of s.turrets) { const r = s.rooms[g.room]; assert.equal(r.type, "weapons", `${id} ${n}`); assert.ok(g.x >= r.x0 && g.x <= r.x1, `${id} ${n}: a ${g.kind} at ${g.x}, her module ${r.x0} to ${r.x1}`); assert.ok(canFire(s, g), id); r.dead = true; assert.ok(!canFire(s, g), id); r.dead = false; } }
});

test("another layout is another ship to look at, and the same length", () => {
  const seen = (id, n) => { const s = buildShip({ ...optOf(id), seed: 3, layout: n }); return { px: Buffer.from(s.img).toString("base64"), len: modelOf(s).size.w, layout: modelOf(s).layout }; };
  for (const id of ["gunship", "corvette", "freighter", "frigate", "cruiser", "cockpit4"]) { const a = [0, 1, 2, 3].map((n) => seen(id, n)); assert.equal(new Set(a.map((q) => q.px)).size, 4, id); assert.equal(new Set(a.map((q) => q.len)).size, 1, id); assert.deepEqual(a.map((q) => q.layout), [0, 1, 2, 3]); }
});

test("her plan from above is the solid she is drawn from: as long as she is, no wider than her beam, a point at the nose", () => {
  for (const id of SHIP_IDS) { const m = modelOf(buildShip({ ...optOf(id), seed: 3 }));
    let widest = 0; for (const l of m.levels) { assert.equal(l.outline.length, Math.round(m.size.w / OUTLINE_STEP) + 1, id); for (const v of l.outline) { assert.ok(v >= 0 && v * 2 <= m.size.beam + 0.3, `${id} ${v}`); widest = Math.max(widest, v * 2); } }
    assert.ok(widest > m.size.beam * 0.9, id); assert.ok(m.levels[0].outline.at(-1) < widest / 2, id + " narrows to her nose");
    assert.ok(m.bridge && m.bridge.panes > 0 && m.bridge.x + m.bridge.w <= m.size.w + 0.2, id); assert.equal(m.rooms.find((r) => r.id === m.bridge.room).kind, "bridge"); }
});

test("layout \"seed\": an address is one ship, the same one every time, and two addresses are two", () => {
  const at = (address) => buildShip({ type: "frigate", address, layout: "seed" }), a = at("ochre/dust/ship"), b = at("ochre/frost/ship");
  assert.equal(a.layout, layoutFrom(seedOf("ochre/dust/ship") & 0x7fffffff)); assert.notEqual(a.layout, 0); assert.deepEqual(at("ochre/dust/ship").rows, a.rows); assert.notDeepEqual(a.rows, b.rows);
});

test("her hatch and her guns are in her model: the hatch on a real deck, a gun over the room that feeds it", () => {
  for (const id of SHIP_IDS) { const m = modelOf(buildShip({ ...optOf(id), seed: 3 })); assert.ok(m.hatch && m.hatch.level >= 0 && m.hatch.level < m.levels.length && m.hatch.x > 0 && m.hatch.x < m.size.w, id);
    for (const g of m.guns) { const r = m.rooms.find((q) => q.id === g.room); assert.equal(r.kind, "weapons", id); assert.ok(g.x >= r.x - 0.2 && g.x <= r.x + r.w + 0.2, `${id} ${g.kind}`); } }
});

test("modulesOf: shares of her length, stern to nose, no gap", () => {
  for (const id of SHIP_IDS) for (let d = 0; d < decksOf(id); d++) { const row = modulesOf(typeOf(id).rows).filter((m) => m.deck === d); assert.equal(row[0].t0, 0); assert.ok(Math.abs(row.at(-1).t1 - 1) < 1e-3); for (let i = 1; i < row.length; i++) assert.equal(row[i].t0, row[i - 1].t1); }
});

test("her glass is cockpit-gen's own windows: the fingerprint of the cuts is the one that kit's tests hold too", async () => {
  const { createHash } = await import("node:crypto"), K = await import("../src/cuts.js");
  assert.equal(createHash("sha1").update(JSON.stringify([K.CUTS, K.COCKPIT_CUTS])).digest("hex").slice(0, 16), "36bccf6a12d069c4", "copy src/cuts.js from cockpit-gen, and change this in both");
});

test("the lab has the deck plan and the grade of glass as controls, and both go into the call it writes out", async () => {
  const fs = await import("node:fs"), html = fs.readFileSync(new URL("../playground.html", import.meta.url), "utf8");
  for (const id of ["layout", "replan", "ownplan", "grades", "gradeis"]) assert.ok(html.includes('id="' + id + '"'), "the lab has #" + id);
  assert.match(html, /o\.layout = st\.layout/); assert.match(html, /o\.grade = st\.grade/);
});
