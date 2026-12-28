// The kit against the shared list (src/universe.mjs, a copy of universe-gen's bundle): the same factions, ship types,
// cockpit ships and rooms, by id, name, length, maker, lines, glass and door. Change one here and this fails.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as U from "../src/universe.mjs";
import * as K from "../src/index.js";

test("the copy is the one its stamp names", () => {
  const stamp = fs.readFileSync(new URL("../src/UNIVERSE-VERSION", import.meta.url), "utf8").trim().split(/\s+/);
  assert.equal(Number(stamp[0]), U.VERSION, "UNIVERSE-VERSION's first word is the copy's VERSION");
  assert.match(stamp[1], /^[0-9a-f]{7,40}$/, "then the commit it was copied at");
  assert.equal(K.UNIVERSE_VERSION, U.VERSION);
  assert.equal(K.UNIVERSE, U.UNIVERSE);
});

test("factions: the list's six and no other, each with its colour, name, lines, glass and door", () => {
  assert.deepEqual(Object.keys(K.FACTIONS), Object.keys(U.FACTIONS));
  for (const [id, c] of Object.entries(U.FACTIONS)) {
    const f = K.FACTIONS[id];
    assert.equal(f.name, id); assert.equal(f.label, c.name); assert.equal(f.short, c.short); assert.equal(f.colour, c.colour);
    assert.equal(f.family, c.family, id + " lines"); assert.equal(f.glass, c.glass, id + " glass"); assert.equal(f.door, c.door, id + " door");
  }
  assert.deepEqual(K.FACTION_ALIAS, U.FACTION_ALIAS);
  // every cut of glass a faction or a cockpit ship wears is drawn here, and nothing the list does not know
  const worn = new Set([...Object.values(U.FACTIONS).map((f) => f.glass), ...U.SHIP_COCKPITS.map((id) => U.COCKPITS[id].glass)]);
  for (const g of worn) assert.ok(K.GLASS[g], "ship-gen draws " + g + " glass");
  for (const g of Object.keys(K.GLASS)) assert.ok(U.GLASS.includes(g), g + " is in the list");
});

test("ship types: the list's fifteen in its order, the same names and lengths, maker, role and who flies each", () => {
  assert.deepEqual(Object.keys(K.TYPES), Object.keys(U.SHIP_TYPES));
  for (const [id, c] of Object.entries(U.SHIP_TYPES)) {
    const t = K.TYPES[id];
    assert.equal(t.id, id); assert.equal(t.name, U.upper(c.name), id + " name"); assert.equal(t.len, c.len, id + " length");
    assert.equal(t.fac, c.maker, id + " maker"); assert.equal(t.maker, c.maker); assert.equal(t.role, c.role); assert.deepEqual(t.field, c.field); assert.equal(t.livery, c.livery);
    assert.ok(Math.abs(t.w - c.len * K.PX_PER_M) <= 1, id + " is drawn to her length");
  }
});

test("cockpit ships: the list's four, each with her hull drawn to the list's length, lines, glass and door", () => {
  assert.deepEqual(Object.keys(K.COCKPITS), U.SHIP_COCKPITS);
  assert.deepEqual(Object.keys(K.HULLS).sort(), Object.values(U.COCKPITS).map((c) => c.hull).sort(), "a hull for every cockpit, the space car's too");
  assert.deepEqual(K.SHIP_COCKPITS, U.SHIP_COCKPITS);
  for (const id of U.SHIP_COCKPITS) {
    const c = U.COCKPITS[id];
    const k = K.COCKPITS[id], h = K.HULLS[c.hull];
    assert.deepEqual(k, { name: c.name, type: U.upper(c.type), trim: c.trim, hull: c.hull, len: c.len, decks: c.decks, family: c.family, glass: c.glass, door: c.door, ink: c.ink, role: c.role, maker: c.maker, field: c.field });
    assert.equal(K.HULL_OF[id], c.hull); assert.equal(h.cockpit, id); assert.equal(h.name, c.name); assert.equal(h.len, c.len);
    assert.equal(h.style.family, c.family); assert.equal(h.style.glass, c.glass); assert.equal(h.style.door, c.door);
    assert.deepEqual(h.style.hull, U.COCKPIT_PAINT[id].frame, id + ": her plating is her cockpit's frame ramp"); assert.deepEqual(h.style.accent, U.COCKPIT_PAINT[id].accent, id + ": her trim the cockpit's hazard stripes");
    assert.equal(h.role, c.role); assert.equal(h.maker, c.maker); assert.deepEqual(h.field, c.field);
    const s = K.buildShip({ cockpit: id }); assert.equal(s.name, c.name); assert.equal(s.hatch.kind, c.door);
  }
});

test("the space car: the list's HC-5 drawn from outside, a hardtop in her cabin's paint, no guns, a car door under her side window", () => {
  const c = U.COCKPITS.car, h = K.HULLS[c.hull];
  assert.equal(c.hull, "hardtop"); assert.equal(K.HULL_OF.car, "hardtop"); assert.ok(!K.COCKPITS.car, "she is not one of the cockpit ships");
  assert.equal(h.name, c.name); assert.equal(h.len, c.len); assert.equal(h.cockpit, "car"); assert.equal(h.maker, c.maker);
  assert.ok(Math.abs(h.w - c.len * K.PX_PER_M) <= 1, "drawn to her length");
  assert.deepEqual(h.style.hull, U.COCKPIT_PAINT.car.hull, "her body is her cabin's seafoam");
  for (const gear of [false, true]) for (const scale of [1, 2, 3]) for (let seed = 1; seed < 5; seed++) { // with gear too, as a dock draws her
    const s = K.buildShip({ cockpit: "car", seed, scale, gear });
    assert.equal(s.name, "HC-5"); assert.equal(s.turrets.length, 0, "a car has no guns"); assert.equal(s.hatch.kind, "hinged"); assert.ok(s.hatch.side, "a door, not a roof hatch");
    assert.ok(s.hatch.x >= s.glass.x0 && s.hatch.x + s.hatch.w - 1 <= s.glass.x1, "her door is under her glass");
    let panes = 0; for (const v of s.glass.mask) if (v === 2) panes++; assert.ok(panes > 10 * scale * scale, "she has glass: " + panes);
  }
  assert.deepEqual(K.buildShip({ cockpit: "car", seed: 3 }).img, K.buildShip({ hull: "hardtop", seed: 3 }).img, "by cockpit or by hull, the same car");
});

test("rooms: the list's seven, with the same panel labels", () => {
  assert.deepEqual(Object.keys(K.ROOMS), Object.keys(U.ROOMS));
  for (const [id, r] of Object.entries(U.ROOMS)) { assert.equal(K.ROOMS[id].label, r.label); assert.equal(K.ROOMS[id].crewed, r.crewed); }
});

test("the police: a livery on Corp hulls; the cutter and the interceptor wear it unasked, anything can be asked to", () => {
  assert.deepEqual(Object.keys(K.LIVERIES), Object.keys(U.LIVERIES));
  const L = K.LIVERIES.police; assert.equal(L.label, U.LIVERIES.police.name); assert.equal(L.colour, U.LIVERIES.police.colour); assert.equal(L.base, "corp"); assert.equal(L.hull.length, 7);
  const cutter = K.buildShip("cutter"), corp = K.buildShip({ type: "cutter", livery: null }), asked = K.buildShip({ type: "cutter", faction: "police" });
  assert.equal(cutter.livery, "police"); assert.equal(cutter.faction, "corp"); assert.equal(cutter.fac.label, "Police"); assert.equal(cutter.fac.glass, "raked"); assert.equal(cutter.hatch.kind, "blast");
  assert.equal(corp.livery, null); assert.equal(corp.fac, K.FACTIONS.corp); assert.equal(corp.solid, cutter.solid, "paint only: the same hull");
  assert.notDeepEqual(Array.from(cutter.img), Array.from(corp.img)); assert.deepEqual(Array.from(asked.img), Array.from(cutter.img));
  assert.equal(K.buildShip("interceptor").livery, "police");
  const onPirates = K.buildShip({ type: "tug", faction: "pirates", livery: "police" }); assert.equal(onPirates.faction, "pirates", "unless a faction is named: then the paint goes over its lines"); assert.equal(onPirates.fac.family, "round");
  const taken = K.buildShip({ type: "cutter", faction: "pirates" }); assert.equal(taken.livery, null, "a cutter in someone else's hands wears their paint"); assert.equal(taken.faction, "pirates");
  const tug = K.buildShip({ type: "tug", livery: "police" }); assert.equal(tug.livery, "police"); assert.equal(tug.faction, "corp", "the police fly Corp lines, whatever the type"); assert.equal(tug.fac.family, "straight");
  assert.throws(() => K.buildShip({ type: "tug", livery: "navy" }));
  assert.equal(K.buildShip("corvette").livery, null);
  // the cutter is the fighter's hull: the same outline, other rooms, one gun
  const f = K.buildShip({ type: "fighter", faction: "corp" }); assert.equal(corp.w, f.w); assert.equal(corp.h, f.h); assert.equal(corp.turrets.length, 1); assert.ok(K.roomsOf(corp, "crew").length && !K.roomsOf(corp, "cargo").length);
});

test("the list rides along: places and helpers are exported as every kit of the family exports them", () => {
  assert.equal(K.PLACES, U.PLACES); assert.equal(K.SHIP_TYPES, U.SHIP_TYPES); assert.deepEqual(K.SHIP_IDS, U.SHIP_IDS);
  assert.equal(K.factionId("merc"), "independent"); assert.equal(K.shipOf("silvrado").name, "FF-37"); assert.deepEqual(K.whereIs("hangar"), ["hangar", "freeport", "lane"]);
  for (const id of U.SHIP_IDS) { const s = U.shipOf(id); assert.ok(s.kind === "type" ? K.buildShip({ type: id }) : K.buildShip({ cockpit: id }), id + " builds"); }
});

test("paint: every side's plating, trim and lamp are the list's, so a ship is the same colours outside and in her cockpit", () => {
  assert.deepEqual(Object.keys(U.SHIP_PAINT), [...Object.keys(K.FACTIONS), "police"]);
  for (const [id, p] of Object.entries(U.SHIP_PAINT)) { const f = K.FACTIONS[id] || K.LIVERIES[id];
    assert.deepEqual([f.hull, f.accent, f.win], [p.plating, p.trim, p.lamp], id); }
});

test("cockpit glass: every type has a cut, the list's fifteen and no other, and wears it", () => {
  assert.deepEqual(Object.keys(K.CUTS), Object.keys(U.SHIP_TYPES)); assert.deepEqual(Object.keys(U.TYPE_COCKPITS), Object.keys(U.SHIP_TYPES));
  for (const id of Object.keys(K.CUTS)) assert.equal(K.TYPES[id].glass, id, id);
});
