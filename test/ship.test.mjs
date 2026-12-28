// The ship builder and its damage model: arrays only, no canvas.
import test from "node:test";
import assert from "node:assert/strict";
import { buildShip, TYPES, HULLS, FACTIONS, FACTION_ALIAS, GLASS, PX_PER_M, COCKPIT, COCKPITS, CUTS, COCKPIT_CUTS, buildCapital, smoothSec, punch, blast, shed, tickRooms, cool, paint, solidAt, roomsOf, works, suited, canFire, canMove, mulberry, project, makeView , UNIVERSE } from "../src/index.js";

const count = (s) => { let n = 0; for (let p = 0; p < s.plate.length; p++) if (s.plate[p] || s.inner[p] || s.frame[p]) n++; return n; };
const glassOf = (s) => { const g = { n: 0, x0: 1e9, x1: -1, rooms: new Set(), plates: new Set() }; for (let p = 0; p < s.flag.length; p++) if ((s.flag[p] & 7) === 4) { const x = p % s.w; g.n++; g.x0 = Math.min(g.x0, x); g.x1 = Math.max(g.x1, x); g.rooms.add(s.rooms[s.room[p]].type); g.plates.add(s.plate0[p]); } return g; };
const ALL = Object.keys(TYPES).flatMap((t) => Object.keys(FACTIONS).map((f) => [t, f]));

test("every type builds in every faction: a solid hull, rooms with something in them, guns on the hull", () => {
  for (const [type, faction] of ALL) {
    const s = buildShip({ type, faction, seed: 3 }), tag = type + "/" + faction;
    assert.equal(s.solid, count(s), tag); assert.ok(s.solid > s.w * s.h * 0.2, tag + " has a hull");
    for (const r of ["bridge", "reactor", "engine"].concat(TYPES[type].guns.length ? ["weapons"] : [])) assert.ok(roomsOf(s, r).length > 0, tag + " has a " + r);
    for (const r of s.rooms) if (r) { assert.ok(r.total > 40, tag + " " + r.type + " is not empty"); assert.equal(r.left, r.total); }
    assert.equal(s.turrets.length, TYPES[type].guns.length);
    for (const t of s.turrets) { assert.ok(canFire(s, t)); assert.ok(solidAt(s, t.x, t.side === "top" ? t.y + 2 : t.y - 2), tag + " gun stands on hull"); }
    assert.ok(canMove(s));
  }
});

test("seeded: the same options build the same ship; tough adds hit points", () => {
  const a = buildShip({ type: "corvette", seed: 9 }), b = buildShip({ type: "corvette", seed: 9 }), c = buildShip({ type: "corvette", seed: 9, tough: 2 });
  assert.deepEqual(Array.from(a.img), Array.from(b.img)); assert.ok(c.turrets[0].hp > a.turrets[0].hp);
  const r = roomsOf(a, "reactor")[0]; let p = ((r.y0 + r.y1) >> 1) * a.w + ((r.x0 + r.x1) >> 1); while (!a.plate[p]) p += a.w; assert.ok(c.plate[p] > a.plate[p]);
});

test("a type is built to its length: w is len at 7.8 px a metre, within a pixel; scale 2 is twice it", () => {
  for (const t of Object.keys(TYPES)) { const s = buildShip(t); assert.ok(Math.abs(s.w - TYPES[t].len * PX_PER_M) <= 1, t); const b = buildShip({ type: t, scale: 2 }); assert.equal(b.w, s.w * 2); assert.equal(b.h, s.h * 2); }
});

test("the cockpit glass is the same real size on every ship: 33 to 37 px long at scale 1, twice that at scale 2; thin, in the bridge", () => {
  assert.equal(COCKPIT.len, 35);
  for (const [type, faction] of ALL) for (const k of [1, 2]) {
    const s = buildShip({ type, faction, seed: 3, scale: k }), g = glassOf(s), len = s.glass.x1 - s.glass.x0, tag = `${type}/${faction} x${k}`;
    assert.ok(len >= 33 * k && len <= 37 * k, `${tag} glass ${len} px`);
    assert.deepEqual([...g.rooms], ["bridge"], tag); assert.deepEqual([...g.plates], [UNIVERSE.GLASS_GRADES[UNIVERSE.SHIP_TYPES[type].grade].plate], tag + " panes are as thick as their grade");
    if (CUTS[type]) { assert.ok(g.x0 >= s.glass.x0 && g.x1 <= s.glass.x1, tag + " her panes lie in that frame"); continue; } // her own cut: as much glass as her cockpit has
    assert.ok(g.x1 - g.x0 + 1 >= 24 * k, `${tag} panes run ${g.x1 - g.x0 + 1} px of it (her nose may cut the rest)`);
    assert.ok(g.n > (GLASS[FACTIONS[faction].glass].sill < 0.4 ? 25 : 60) * k * k, tag + " has panes: " + g.n);
  }
});

test("a type wears her own cockpit's glass, whoever flies her: one frame for the whole fleet, and every pane of her cut shows", () => {
  const panes = (c) => new Set(c.rows.replace(/[0-9./]/g, "")).size, frames = new Set();
  for (const type of Object.keys(TYPES)) { const c = CUTS[type]; assert.ok(c, type + " has a cut"); frames.add([c.w, c.h, c.sill].join());
    assert.equal(c.rows.split("/").length, c.h, type); for (const r of c.rows.split("/")) assert.equal(r.replace(/(\d+)(.)/g, (_, n, ch) => ch.repeat(+n)).length, c.w, type);
    const masks = Object.keys(FACTIONS).map((f) => { const s = buildShip({ type, faction: f, seed: 3, scale: 2 }); assert.equal(s.glass.lights, panes(c), `${type}/${f}: ${s.glass.lights} of ${panes(c)} panes show`); return s.glass.lights; });
    assert.equal(new Set(masks).size, 1, type); assert.ok(buildShip({ type, seed: 3 }).glass.lights >= panes(c) - 1, type + " at scale 1"); }
  assert.equal(frames.size, 1, "one frame, one sill");
});

test("the cockpit ships and the carrier wear their own windows too, not their faction's glass", () => {
  assert.deepEqual(Object.keys(COCKPIT_CUTS).sort(), ["cockpit1", "cockpit4", "cockpit5", "cockpit6", "kestrel"]);
  const panes = (c) => new Set(c.rows.replace(/[0-9./]/g, "")).size;
  for (const id of ["cockpit1", "cockpit4", "cockpit5", "cockpit6"]) for (const scale of [1, 2]) assert.ok(buildShip({ cockpit: id, seed: 3, scale }).glass.lights >= panes(COCKPIT_CUTS[id]) - (scale === 1 ? 1 : 0), id + " x" + scale);
  assert.equal(buildCapital("kestrel", { seed: 3 }).glass.lights, panes(COCKPIT_CUTS.kestrel));
});

test("glass is the easiest way in, and stays glass when the power goes", () => {
  const s = buildShip("shuttle"), rnd = mulberry(4); let p = 0; while ((s.flag[p] & 7) !== 4) p++;
  const x = p % s.w, y = (p / s.w) | 0, before = Array.from(s.img.subarray(p * 4, p * 4 + 3));
  s.power = false; paint(s, 0, 0, s.w, s.h); assert.deepEqual(Array.from(s.img.subarray(p * 4, p * 4 + 3)), before);
  assert.ok(punch(s, x + 0.5, y + 0.5, 0.6, 1, rnd, null, 0).plates >= 1); assert.equal(s.plate[p], 0);
});

test("every ship has one hatch, on her hull and clear of her glass; a hull too low for a door gets one in her roof", () => {
  for (const [type, faction] of ALL) for (const k of [1, 2]) {
    const s = buildShip({ type, faction, seed: 3, scale: k }), d = s.hatch, tag = `${type}/${faction} x${k}`; assert.ok(d, tag); assert.equal(d.kind, FACTIONS[faction].door);
    if (d.side) { assert.deepEqual([d.w, d.h], [13 * k, 19 * k]); for (let y = d.y; y < d.y + d.h; y++) for (let x = d.x; x < d.x + d.w; x++) assert.ok(s.plate0[y * s.w + x] > 0 && (s.flag[y * s.w + x] & 7) !== 4, tag); assert.ok(d.x + d.w < s.glass.x0, tag); }
    else for (let y = d.y; y < d.y + d.h; y++) for (let x = d.x; x < d.x + d.w; x++) assert.notEqual(s.flag[y * s.w + x] & 7, 4, tag);
  }
  assert.equal(buildShip("corvette").hatch.side, true); assert.equal(buildShip("shuttle").hatch.side, false);
});

test("scale 2 builds the same ship: the same rooms in order, the same guns, the same hatch", () => {
  for (const t of Object.keys(TYPES)) { const a = buildShip(t), b = buildShip({ type: t, scale: 2 });
    assert.deepEqual(b.rooms.filter(Boolean).map((r) => r.type), a.rooms.filter(Boolean).map((r) => r.type));
    assert.deepEqual(b.turrets.map((q) => q.kind + q.side), a.turrets.map((q) => q.kind + q.side)); assert.equal(b.hatch.side, a.hatch.side); }
});

test("hull families: a rounded faction curves its noses, a straight one keeps its chamfers", () => {
  const sec = TYPES.corvette.sec, sloped = sec.filter((q) => q[2] !== q[3] || q[4] !== q[5]).length; assert.equal(smoothSec(sec).length, sec.length + sloped * 5);
  const off = (type, faction, i, f) => { const s = buildShip({ type, faction, seed: 3, scale: 2 }), q = TYPES[type].sec[i], B = 14, tx = (t) => B + Math.round(t * (s.w - B - 1)), top = (x) => { let y = 0; while (y < s.h && !s.plate0[y * s.w + x]) y++; return y; };
    const xa = tx(q[0]), xb = tx(q[0] + (q[1] - q[0]) * f), ya = top(xa), yb = top(xb); let most = 0; for (let x = xa; x <= xb; x++) most = Math.max(most, Math.abs(top(x) - (ya + ((yb - ya) * (x - xa)) / (xb - xa)))); return most; };
  assert.ok(off("corvette", "corp", 4, 1) <= 1.5); assert.ok(off("shuttle", "settlers", 3, 0.9) > 4); assert.ok(off("shuttle", "corp", 3, 0.9) <= 1.5);
});

test("flat steps by default; dither on asks for the stipple and changes colours only", () => {
  const a = buildShip("corvette"), d = buildShip({ type: "corvette", dither: true }); assert.notDeepEqual(Array.from(a.img), Array.from(d.img)); assert.equal(a.solid, d.solid);
});

test("factions: the shared six, merc is independent, each with its lines, glass and door", () => {
  assert.deepEqual(Object.keys(FACTIONS).sort(), ["corp", "cult", "independent", "nomads", "pirates", "settlers"]);
  assert.equal(buildShip({ type: "shuttle", faction: "merc" }).faction, "independent"); assert.throws(() => buildShip({ faction: "navy" }));
  for (const f of Object.values(FACTIONS)) { assert.ok(GLASS[f.glass], f.name); assert.ok(["plug", "blast", "iris", "double"].includes(f.door)); assert.ok(["round", "straight"].includes(f.family)); assert.equal(f.hull.length, 7); }
  for (const c of Object.values(COCKPITS)) { assert.ok(GLASS[c.glass]); assert.equal(HULLS[c.hull].len, c.len); assert.equal(HULLS[c.hull].style.glass, c.glass); assert.equal(HULLS[c.hull].style.door, c.door); }
});

test("a type of your own builds, and keeps the fields a game adds", () => {
  const mine = { ...TYPES.corvette, price: 900 }, s = buildShip({ type: mine, faction: "pirates" }); assert.equal(s.type.price, 900); assert.equal(s.faction, "pirates");
});

test("damage: plating first, then what is behind, then a hole shots pass through; cut pieces break away; rooms lose air", () => {
  const s = buildShip("corvette"), rnd = mulberry(1), r = roomsOf(s, "cargo")[1], x = (r.x0 + r.x1) >> 1, y = r.y0 + 9, p = y * s.w + x;
  assert.ok(s.plate[p] > 0 && s.inner[p] > 0); punch(s, x, y, 3, 2, rnd, null, 0.3); assert.equal(s.plate[p], 0); assert.ok(s.inner[p] > 0);
  for (let k = 0; k < 8; k++) punch(s, x, y, 3, 3, rnd, null, 0.9);
  assert.equal(solidAt(s, x, y), false); assert.equal(s.img[p * 4 + 3], 0); assert.equal(s.solid, count(s));
  const ev = []; for (let k = 0; k < 400; k++) ev.push(...tickRooms(s, 0.1, rnd)); assert.ok(r.airless); assert.ok(works(r) || r.dead); assert.equal(suited(r), r.airless && r.crewed);
  const c = buildShip("corvette"), cx = Math.round(c.w * 0.72); for (let yy = 0; yy < c.h; yy++) punch(c, cx, yy, 2.2, 9, rnd, null, 1);
  const pieces = shed(c); assert.ok(pieces.length >= 1 && pieces.some((q) => q.x > cx)); assert.equal(c.solid, count(c));
  blast(c, c.w * 0.3, c.h * 0.5, 10, 5, rnd); for (let k = 0; k < 40; k++) cool(c); assert.equal(c.hotList.length, 0);
});

test("seen from any aspect: what is drawn is what is hit, and she never paints a pixel twice", () => {
  for (const t of Object.keys(TYPES)) { const s = buildShip(t);
    for (const A of [0, 30, 90, 135, 180, -60, -90]) { const P = project(s, A), v = makeView(s, A, 0, 0); assert.ok(P.work <= s.w * s.h, t + " " + A); assert.ok(P.W > 0 && v.total > 0); } }
});

test("the inside frame: ribs that run deck to deck, braces across the bays, bulkheads with a hole, not a grid", () => {
  for (const k of [1, 2]) { const s = buildShip({ type: "corvette", seed: 3, scale: k }), r = roomsOf(s, "crew")[0];
    let fr = 0, all = 0; for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) { const p = y * s.w + x; if (!s.inner[p]) continue; all++; if (s.frame[p]) fr++; }
    assert.ok(fr / all > 0.15 && fr / all < 0.55, `x${k} frame covers ${((fr / all) * 100) | 0}% of the room`);
    let tall = 0; for (let x = r.x0 + 4 * k; x < r.x1 - 4 * k; x++) { let run = 0, best = 0; for (let y = r.y0; y <= r.y1; y++) { run = s.frame[y * s.w + x] ? run + 1 : 0; best = Math.max(best, run); } if (best >= 12 * k) tall++; }
    assert.ok(tall >= 2, `x${k} has ribs`);
    let diag = 0; for (let y = r.y0; y <= r.y1; y++) { let run = 0; for (let x = r.x0; x <= r.x1 + 1; x++) { const two = x <= r.x1 && s.frame[y * s.w + x] === 2; if (two) run++; else { if (run > 0 && run <= 3 * k) diag++; run = 0; } } } // short runs of light members: braces (pipes run long)
    assert.ok(diag > 4, `x${k} has braces: ${diag}`); }
  const s = buildShip({ type: "corvette", seed: 3, scale: 2 }), r = roomsOf(s, "crew")[0]; let hole = false;
  for (let y = r.y0 + 2; y < r.y1 - 2 && !hole; y++) { const p = y * s.w + r.x0 + 1; if (!s.frame[p] && s.frame[p - 6 * s.w] && s.frame[p + 6 * s.w]) hole = true; } assert.ok(hole, "a bulkhead has an access hole");
});

test("the four cockpits each build their own hull, with that cockpit's glass and door", () => {
  for (const [id, c] of Object.entries(COCKPITS)) for (const k of [1, 2]) {
    const s = buildShip({ cockpit: id, seed: 3, scale: k }); assert.equal(s.cockpit, id); assert.ok(Math.abs(s.w / k - c.len * PX_PER_M) <= 2, id + " length " + s.w);
    assert.equal(s.hatch.kind, c.door); assert.ok(s.glass.x1 - s.glass.x0 >= 33 * k, id); assert.ok(glassOf(s).n > 20 * k * k, id + " has panes");
    assert.ok(roomsOf(s, "bridge").length && roomsOf(s, "engine").length && roomsOf(s, "reactor").length, id); }
  assert.throws(() => buildShip({ cockpit: "cockpit9" }));
});

test("gear: landing legs under any ship, her feet below everything else", () => {
  for (const t of Object.keys(TYPES)) { const s = buildShip({ type: t, gear: true, seed: 3 }); assert.ok(s.foot > 0 && s.foot < s.h, t);
    for (let x = 0; x < s.w; x++) for (let y = s.foot + 1; y < s.h; y++) assert.equal(s.plate[y * s.w + x], 0, t + " nothing below her feet"); }
});

test("a faction of your own: a stock one repainted keeps its lines, glass and door", () => {
  const police = { name: "police", base: "corp", hull: ["#0a0e16", "#1a2230", "#39465a", "#7e8ea2", "#c2ccd6", "#e6ecf2", "#ffffff"], accent: ["#0c2a8a", "#1e5aff", "#8ab4ff"] };
  const s = buildShip({ type: "fighter", faction: police, seed: 3 }), c = buildShip({ type: "fighter", faction: "corp", seed: 3 });
  assert.equal(s.faction, "police"); assert.equal(s.fac.glass, "raked"); assert.equal(s.hatch.kind, "blast"); assert.equal(s.solid, c.solid); assert.notDeepEqual(Array.from(s.img), Array.from(c.img));
});

test("the cockpit ships carry navy-style designations (type letters and length in metres) and a glass mask that covers only her canopy", () => {
  for (const [id, c] of Object.entries(COCKPITS)) {
    assert.match(c.name, /^[A-Z]{2}-\d+$/, id); assert.equal(+c.name.slice(3), Math.floor(c.len), id + " whole metres in the name"); assert.ok(c.type, id);
    const s = buildShip({ cockpit: id, seed: 2 }), m = s.glass.mask; assert.equal(m.length, s.w * s.h); let panes = 0;
    for (let p = 0; p < m.length; p++) if (m[p]) { const x = p % s.w; assert.ok(x >= s.glass.x0 - 1 && x <= s.glass.x1 + 1, id + " glass outside her canopy"); if (m[p] === 2) panes++; }
    assert.ok(panes > 20, id + " has panes"); assert.equal(HULLS[c.hull].name, c.name, id + " hull and cockpit agree"); }
});

test("every armed hull can fire from the start: a hull with no weapons room works her guns from the bridge (PC-17, PG-27)", async () => {
  const { buildShip, canFire } = await import("../src/index.js");
  for (const o of [{ cockpit: "cockpit1" }, { cockpit: "cockpit5" }, { cockpit: "cockpit4" }, { cockpit: "cockpit6" }, { type: "fighter" }, { type: "frigate" }]) for (let seed = 1; seed < 6; seed++) { const cls = o.cockpit || o.type;
    const s = buildShip({ ...o, seed }); if (!s.turrets.length) continue;
    assert.ok(s.turrets.every((t) => t.room > 0 && canFire(s, t)), cls + " seed " + seed + ": " + s.turrets.map((t) => t.kind + ":" + t.room).join(" "));
  }
});
