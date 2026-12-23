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
