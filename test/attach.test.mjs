// What is built on a hull: engine bells, pods, masts, cargo boxes. Each seeded, each with its own detail.
import test from "node:test";
import assert from "node:assert/strict";
import { buildShip, TYPES, HULLS, paint } from "../src/index.js";

const px = (s, x, y) => { const q = (y * s.w + x) * 4; return s.img[q] + "," + s.img[q + 1] + "," + s.img[q + 2]; };
const sig = (s, x0, y0, x1, y1) => { let h = 0; for (let y = Math.max(0, y0); y <= Math.min(s.h - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(s.w - 1, x1); x++) { const q = (y * s.w + x) * 4; h = (Math.imul(h, 31) + s.img[q] * 3 + s.img[q + 1] * 5 + s.img[q + 2] * 7 + s.img[q + 3]) | 0; } return h; };

test("engine bells: every bell has a hot throat at its mouth, lit only under power; three kinds by seed", () => {
  for (const o of [...Object.keys(TYPES).map((type) => ({ type })), ...Object.keys(HULLS).map((hull) => ({ hull }))]) for (const scale of [1, 2]) { const s = buildShip({ ...o, seed: 3, scale }), tag = (o.type || o.hull) + " x" + scale; assert.ok(s.bells.length > 0, tag);
    for (const b of s.bells) { let lit = 0, core = 0; for (let y = b.y - b.r; y <= b.y + b.r; y++) for (let x = b.x; x < b.x + 2 * scale; x++) if (y >= 0 && y < s.h && (s.flag[y * s.w + x] & 7) === 2) { lit++; if (px(s, x, y) === "255,246,214") core++; }
      assert.ok(lit >= 3 * scale && core >= 1, tag + " bell at " + b.x + "," + b.y + " lit " + lit + " core " + core); }
    s.power = false; paint(s, 0, 0, s.w, s.h); for (const b of s.bells) assert.equal(px(s, b.x, b.y), "22,25,34", tag + " a bell is dark with her power off"); }
  const kinds = new Set(); for (let seed = 1; seed <= 16; seed++) { const s = buildShip({ type: "shuttle", seed }), b = s.bells[0]; kinds.add(sig(s, b.x, b.y - b.r, b.x + s.bell - 1, b.y + b.r)); }
  assert.ok(kinds.size >= 3, "bell kinds by seed: " + kinds.size);
});

test("masts: four kinds by seed, each with a lamp at its tip, none wider than its foot allows", () => {
  const shapes = new Set(), lampCounts = new Set();
  for (let seed = 1; seed <= 24; seed++) { const s = buildShip({ type: "tanker", seed }), x = Math.round(s.bell + TYPES.tanker.mast * (s.w - s.bell - 1)); let top = 0; while (!s.plate0[top * s.w + x - 12]) top++; // her roof, clear of the mast
    let shape = "", lamps = 0; for (let y = 0; y < top; y++) for (let xx = x - 3; xx <= x + 3; xx++) { const p = y * s.w + xx, on = s.plate0[p] > 0; if (on && (xx < x - 2 || xx > x + 1)) assert.fail("seed " + seed + ": a mast pixel " + (xx - x) + " off its foot"); if (on) shape += xx - x + "," + (top - y) + ";"; if ((s.flag[p] & 7) === 3) lamps++; }
    assert.ok(lamps >= 1, "seed " + seed + " has a lamp"); shapes.add(shape); lampCounts.add(lamps); }
  assert.equal(shapes.size, 4, "four masts"); assert.ok(lampCounts.has(2), "the whips carry two lamps");
  const two = buildShip({ type: "tanker", seed: 5, scale: 2 }); let lit = 0; for (let p = 0; p < two.flag.length; p++) if ((two.flag[p] & 7) === 3) lit++; assert.ok(lit >= 2, "at scale 2 a lamp is two pixels");
});

test("cargo boxes: strapped and numbered, each its own number, the same for the same seed", () => {
  const strap = new Set(["26,24,24", "214,180,60"]), count = (s) => { let n = 0; for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) if (s.plate0[y * s.w + x] === 1 && strap.has(px(s, x, y))) n++; return n; };
  for (const type of ["hauler", "freighter", "bulker"]) for (const scale of [1, 2]) { const a = buildShip({ type, seed: 3, scale }), b = buildShip({ type, seed: 3, scale }), c = buildShip({ type, seed: 4, scale });
    assert.ok(count(a) >= 20 * scale, type + " x" + scale + " straps " + count(a)); assert.deepEqual(a.img, b.img); assert.notDeepEqual(a.img, c.img); }
  assert.equal(count(buildShip({ type: "corvette", seed: 3 })), 0, "no boxes, no straps");
});

test("pods: an intake, louvres and a band or pinstripes by seed; the hull under them is untouched", () => {
  const kinds = new Set(); for (let seed = 1; seed <= 16; seed++) { const s = buildShip({ type: "fighter", faction: "corp", seed }); let top = 0; while (!s.plate0[top * s.w + 60]) top++; kinds.add(sig(s, s.bell * 2, 0, s.bell * 2 + 22, top - 1) & 0xffff); }
  assert.ok(kinds.size >= 3, "pod looks by seed: " + kinds.size);
  // what is built on her does not move her rooms or her guns
  for (const type of ["fighter", "frigate", "freighter"]) { const a = buildShip({ type, seed: 3 }), b = buildShip({ type, seed: 11 }); assert.deepEqual(a.rooms.map((r) => r && [r.x0, r.x1, r.y0, r.y1]), b.rooms.map((r) => r && [r.x0, r.x1, r.y0, r.y1])); assert.deepEqual(a.turrets.map((t) => [t.x, t.y]), b.turrets.map((t) => [t.x, t.y])); }
});
