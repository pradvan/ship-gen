// The ground vehicles: their art, their views, their wear and their glow.
import test from "node:test";
import assert from "node:assert/strict";
import { buildVehicle, GROUND, VEHICLES, punch, mulberry, canMove } from "../src/index.js";

const IDS = Object.keys(GROUND), PAINTS = [undefined, "#d8d2c0", "#2b2d33"];
const rgbAt = (s, p) => [s.img[p * 4], s.img[p * 4 + 1], s.img[p * 4 + 2]].join(",");
const each = (fn) => { for (const id of IDS) for (const tech of [1, 2, 3]) for (const scale of [1, 2]) for (const paint of PAINTS) fn(buildVehicle(id, { seed: 4, tech, scale, paint }), id + " tech " + tech + " x" + scale + " " + (paint || "seeded")); };

test("every ground vehicle, in every tech, scale and paint: glass, a seat through it, a lamp at each end, two wheels or pads", () => {
  each((s, tag) => { const k = s.scale; let glass = 0, seat = 0, head = 0, tail = 0, headX = 0, tailX = 0;
    for (let p = 0; p < s.w * s.h; p++) { if ((s.flag[p] & 7) === 4) { glass++; const c = rgbAt(s, p).split(",").map(Number); if (c[0] > c[2] && c[0] > 80) seat++; }
      if (s.glow[p] === 1) { head++; headX += p % s.w; assert.equal(rgbAt(s, p), "255,246,204", tag); } if (s.glow[p] === 2) { tail++; tailX += p % s.w; assert.equal(rgbAt(s, p), "255,64,48", tag); } }
    assert.ok(glass >= (GROUND[s.vehicle].ownTrim ? 4 * k * k : 3), tag + " glass " + glass); assert.ok(head >= k * k && tail >= k * k, tag + " lamps " + head + " " + tail);
    assert.ok(headX / head > s.w * 0.85 && tailX / tail < s.w * 0.15, tag + " white at her nose, red at her tail");
    if (GROUND[s.vehicle].ownTrim) assert.ok(seat >= k * k, tag + " a seat back shows through her glass");
    assert.equal(s.wheels.length, 2, tag); assert.equal(s.wheels.every((q) => q.pad), s.drive === "hover", tag); assert.ok(s.foot > s.h * 0.8 && s.foot < s.h, tag + " foot");
    assert.ok(canMove(s) && s.power, tag); });
});

test("the buggy and the ground car are their own shapes: a tall cab on big tyres, a long low saloon", () => {
  const b = buildVehicle("buggy", { seed: 4 }), c = buildVehicle("groundcar", { seed: 4 }), v = buildVehicle("van", { seed: 4 });
  assert.ok(b.w < c.w && c.w < v.w); assert.ok(c.h < b.h && b.h < v.h, "the saloon is the lowest, the van the tallest");
  assert.ok(b.wheels[0].r > c.wheels[0].r, "the buggy rides on bigger tyres");
  for (const [s, len] of [[b, VEHICLES.buggy.len], [c, VEHICLES.groundcar.len], [v, VEHICLES.van.len]]) assert.ok(Math.abs(s.w - len * 7.8) <= 1, "true to her length");
  const roof = (s) => { let n = 0; for (let x = 0; x < s.w; x++) if (s.img[(1 * s.w + x) * 4 + 3]) n++; return n / s.w; };
  assert.ok(roof(b) > 0.3 && roof(c) > 0.15 && roof(c) < roof(b), "the buggy's cab is the longer share of her");
  for (const s of [b, c]) for (const q of s.wheels) { let arch = 0; for (let x = q.x - q.r - 1; x <= q.x + q.r + 1; x++) for (let y = q.y - q.r - 1; y < q.y; y++) { const d = Math.hypot(x - q.x, y - q.y) - q.r - 0.3; if (d > 0 && d <= 1 && s.plate0[y * s.w + x]) arch++; } assert.ok(arch >= 3, "an arch over each wheel"); }
});

test("a vehicle is still a ship: seeded, hit like one, and the van keeps her picture but for her lamps", () => {
  for (const id of IDS) { const a = buildVehicle(id, { seed: 9 }), b = buildVehicle(id, { seed: 9 }); assert.deepEqual(a.img, b.img); assert.deepEqual(a.glow, b.glow);
    const before = a.solid; punch(a, a.w * 0.5, a.h * 0.5, 3, 6, mulberry(1)); assert.ok(a.changed); assert.ok(a.solid <= before); }
  const v = buildVehicle("van", { seed: 4 }); let lamps = 0; for (let p = 0; p < v.glow.length; p++) if (v.glow[p]) lamps++; assert.equal(lamps, 4);
});

test("views: a ground vehicle from above and from her ends, the same vehicle in the same metres", async () => {
  const { VEHICLE_VIEWS, small, paint, shed, tickRooms } = await import("../src/index.js");
  assert.deepEqual(VEHICLE_VIEWS, ["side", "top", "front", "back"]);
  for (const id of IDS) for (const tech of [1, 2]) for (const scale of [1, 2]) { const o = { seed: 4, tech, scale }, side = buildVehicle(id, o), tag = id + " tech " + tech + " x" + scale, wide = Math.round(GROUND[id].wide * 7.8) * scale;
    assert.deepEqual(buildVehicle(id, { ...o, view: "side" }).img, side.img, tag + ": side is the default"); assert.equal(side.view, "side");
    const top = buildVehicle(id, { ...o, view: "top" }), front = buildVehicle(id, { ...o, view: "front" }), back = buildVehicle(id, { ...o, view: "back" });
    assert.deepEqual([top.w, top.h], [side.w, wide], tag + " from above: her length by her width"); assert.deepEqual([front.w, front.h], [wide, side.h], tag + " from ahead: her width by her height"); assert.deepEqual([back.w, back.h], [wide, side.h], tag);
    assert.ok(Math.abs(front.foot - side.foot) < scale, tag + " stands on the same row"); assert.equal(back.foot, front.foot, tag);
    const ramp = new Set(side.fac.hull.slice(3, 6).map((hx) => [1, 3, 5].map((i) => parseInt(hx.slice(i, i + 2), 16)).join(","))), has = (s) => { let n = 0; for (let p = 0; p < s.w * s.h; p++) if (s.img[p * 4 + 3] && ramp.has(rgbAt(s, p))) n++; return n; };
    const glow = (s) => { const g = [0, 0, 0, 0], gx = [0, 0, 0, 0]; for (let p = 0; p < s.glow.length; p++) { g[s.glow[p]]++; gx[s.glow[p]] += p % s.w; } return { g, gx }; };
    for (const v of [top, front, back]) { assert.ok(has(v) > 0, tag + " " + v.view + " wears her paint"); assert.equal(v.view, v === top ? "top" : v === front ? "front" : "back"); assert.equal(v.vehicle, id); assert.equal(v.drive, side.drive); assert.equal(v.seed, side.seed);
      assert.deepEqual(v.img, buildVehicle(id, { ...o, view: v.view }).img, tag + " seeded"); let n = 0, glass = 0; for (let p = 0; p < v.w * v.h; p++) { if (v.img[p * 4 + 3]) n++; if (v.flag[p] === 4) glass++; } assert.equal(n, v.solid); assert.ok(n > v.w * v.h * 0.5, tag + " " + v.view + " fills her box"); if (!(id === "van" && v.view === "top")) assert.ok(glass > 0, tag + " " + v.view + " has glass"); }
    const gt = glow(top), gf = glow(front), gb = glow(back);
    assert.ok(gt.g[1] && gt.g[2] && gt.gx[1] / gt.g[1] > top.w * 0.8 && gt.gx[2] / gt.g[2] < top.w * 0.2, tag + " from above: white ahead, red astern");
    assert.ok(gf.g[1] >= 2 && !gf.g[2], tag + " from ahead: her headlamps only"); assert.ok(gb.g[2] >= 2 && !gb.g[1], tag + " from behind: her tail lamps only");
    assert.equal(gf.g[3] > 0, side.drive === "hover", tag + " pads light under her from ahead");
    for (const v of [front, back]) for (let y = 0; y < v.h; y++) for (let x = 0; x < v.w >> 1; x++) assert.equal(v.img[(y * v.w + x) * 4 + 3], v.img[(y * v.w + v.w - 1 - x) * 4 + 3], tag + " " + v.view + " is the same left and right"); }
  // a view is hit, shed and made small like a ship
  const t = buildVehicle("van", { seed: 4, view: "top" }), n0 = t.solid; punch(t, t.w / 2, t.h / 2, 4, 9, mulberry(2)); punch(t, t.w / 2, t.h / 2, 4, 9, mulberry(3)); assert.ok(t.solid < n0); shed(t); paint(t, 0, 0, t.w, t.h);
  assert.ok(small(t, 2).w === Math.ceil(t.w / 2)); tickRooms(t, 0.1, mulberry(1)); assert.ok(t.power, "a view keeps her power until her works are broken");
  assert.throws(() => buildVehicle("van", { view: "under" }), /no view/);
  assert.ok(buildVehicle("shuttle", { seed: 2, view: "top" }).rooms.length > 2, "a flying one is the ship she is, side on, whatever view is asked");
});

test("wear: clean, worn, wrecked, in every view; and the glow layer a night scene lights", async () => {
  const { VEHICLE_VIEWS, WEAR, GLOW, glowImage, buildShip, tickRooms } = await import("../src/index.js");
  assert.deepEqual(WEAR, ["clean", "worn", "wrecked"]); assert.deepEqual(GLOW, { head: 1, tail: 2, pad: 3 });
  const alpha = (s) => { let n = 0; for (let i = 3; i < s.img.length; i += 4) if (s.img[i]) n++; return n; }, lit = (s) => { let n = 0; for (let p = 0; p < s.glow.length; p++) if (s.glow[p]) n++; return n; }, gone = (s) => { let n = 0; for (let p = 0; p < s.plate.length; p++) if (s.plate0[p] && !s.plate[p]) n++; return n; };
  for (const id of IDS) for (const tech of [1, 2]) for (const scale of [1, 2]) for (const view of VEHICLE_VIEWS) { const o = { seed: 6, tech, scale, view }, tag = id + " tech " + tech + " x" + scale + " " + view;
    const clean = buildVehicle(id, o), worn = buildVehicle(id, { ...o, wear: 1 }), wreck = buildVehicle(id, { ...o, wear: 2 });
    assert.deepEqual(buildVehicle(id, { ...o, wear: 0 }).img, clean.img, tag + ": clean is the default"); assert.deepEqual([clean.wear, worn.wear, wreck.wear], [0, 1, 2]);
    assert.deepEqual(buildVehicle(id, { ...o, wear: 1 }).img, worn.img, tag + " worn is seeded"); assert.deepEqual(buildVehicle(id, { ...o, wear: 2 }).img, wreck.img, tag + " wrecked is seeded");
    assert.notDeepEqual(worn.img, clean.img, tag); assert.notDeepEqual(wreck.img, worn.img, tag);
    // worn: the same shape and every lamp, still running, nothing missing
    assert.equal(alpha(worn), alpha(clean), tag + " worn keeps her shape"); assert.equal(lit(worn), lit(clean), tag + " worn keeps her lamps"); assert.equal(gone(worn), 0, tag); assert.ok(worn.power && canMove(worn), tag + " worn still runs");
    let soot = 0; for (let p = 0; p < worn.sc.length; p++) if (worn.sc[p]) soot++; if (view !== "top") assert.ok(soot > 0, tag + " worn carries road dirt");
    // wrecked: panels gone, no light anywhere, no power, and she does not move
    assert.ok(gone(wreck) >= 4 * scale * scale, tag + " wrecked has lost panels: " + gone(wreck)); assert.equal(lit(wreck), 0, tag + " a wreck has no glow");
    for (let p = 0; p < wreck.flag.length; p++) { const f = wreck.flag[p] & 7; assert.ok(f === 0 || f === 4 || !wreck.plate[p] || !wreck.power, tag + " nothing lit on a wreck"); }
    assert.ok(!wreck.power && !canMove(wreck), tag + " a wreck has no power"); tickRooms(wreck, 0.1, mulberry(1)); assert.ok(!wreck.power, tag + " and stays dead");
    assert.equal(alpha(glowImage(wreck)), 0, tag); assert.equal(alpha(glowImage(clean)), lit(clean), tag + " the glow picture is her lit lamps and pads");
    if (view === "side" && tech === 1) assert.equal(wreck.foot, clean.foot - scale, tag + " sits lower, on flat tyres");
    if (view === "side" && tech === 2) { let pad = 0; for (let p = 0; p < clean.glow.length; p++) if (clean.glow[p] === GLOW.pad) pad++; assert.ok(pad > 0, tag + " clean pads glow"); } }
  // the glow picture of a lamp is its own colour, and any ship has one: her windows, her engines, her mast lamp
  const v = buildVehicle("groundcar", { seed: 6, view: "back" }), g = glowImage(v); for (let p = 0; p < v.glow.length; p++) if (v.glow[p] === GLOW.tail) assert.deepEqual([g.img[p * 4], g.img[p * 4 + 1], g.img[p * 4 + 2], g.img[p * 4 + 3]], [255, 64, 48, 255]);
  const c = buildShip({ type: "corvette", seed: 3 }); assert.ok(alpha(glowImage(c)) > 20); c.power = false; assert.equal(alpha(glowImage(c)), 0, "no power, no glow");
  assert.equal(buildVehicle("van", { seed: 6, wear: 9 }).wear, 2, "wear is held to 0..2");
});

test("the lab: a Traffic strip with the views and the wear as controls, and its brand block", async () => {
  const fs = await import("node:fs"), html = fs.readFileSync(new URL("../playground.html", import.meta.url), "utf8");
  assert.ok(html.includes('<div class="brand">'), "the brand block stays");
  for (const id of ["trafficbox", "traffic", "view", "wear", "night"]) assert.ok(html.includes('id="' + id + '"'), "the lab has #" + id);
  for (const v of ["side", "top", "front", "back"]) assert.ok(html.includes('data-v="' + v + '"'), "a control for the " + v + " view");
  assert.ok(/G\.buildVehicle\(id, \{[^}]*view, wear \}\)/.test(html), "the strip builds every view at every wear"); assert.ok(html.includes("G.glowImage("), "and lights it at night from the glow layer");
});
