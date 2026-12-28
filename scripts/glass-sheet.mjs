// Cockpit glass from outside: each grade after the same slugs, then after a beam.   node scripts/glass-sheet.mjs <out folder> [type]
import fs from "node:fs";
import path from "node:path";
import { createCanvas, ImageData } from "canvas";
import { buildShip, land, glassState, mulberry, cool, ROUNDS, UNIVERSE } from "../src/index.js";
const out = process.argv[2] || "out", type = process.argv[3] || "gunship", Z = 4, G = UNIVERSE.GLASS_GRADES, COLS = [["whole", 0, null], ["4 slugs", 4, ROUNDS.gun[0]], ["14 slugs", 14, ROUNDS.gun[0]], ["6 beam cuts", 6, ROUNDS.beam[0]]];
const probe = buildShip({ type, seed: 3, scale: 2 }), g = probe.glass, X0 = g.x0 - 12, W = g.x1 - g.x0 + 24, ys = []; for (let p = 0; p < g.mask.length; p++) if (g.mask[p]) ys.push((p / probe.w) | 0); const Y0 = Math.max(0, Math.min(...ys) - 8), H = Math.max(...ys) - Y0 + 14;
const c = createCanvas(COLS.length * (W * Z + 8), Object.keys(G).length * (H * Z + 22)), x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.fillStyle = "#0a0c14"; x.fillRect(0, 0, c.width, c.height); x.font = "13px monospace";
for (const [r, grade] of Object.keys(G).entries()) for (const [i, [name, n, w]] of COLS.entries()) {
  const s = buildShip({ type, seed: 3, scale: 2, grade }), rnd = mulberry(7), l = []; for (let p = 0; p < s.glass.mask.length; p++) if (s.glass.mask[p] === 2) l.push(p);
  for (let k = 0; k < n; k++) { const p = l[(rnd() * l.length) | 0]; land(s, w, p % s.w, (p / s.w) | 0, rnd); } for (let k = 0; k < 30; k++) cool(s);
  const t = createCanvas(s.w, s.h); t.getContext("2d").putImageData(new ImageData(s.img, s.w, s.h), 0, 0); const X = i * (W * Z + 8), Y = r * (H * Z + 22);
  x.drawImage(t, X0, Y0, W, H, X, Y + 18, W * Z, H * Z); x.fillStyle = "#e8e4d8"; x.fillText(`${G[grade].name}: ${name} (stage ${glassState(s).stage})`, X + 4, Y + 13); }
fs.mkdirSync(out, { recursive: true }); const f = path.join(out, `glass-${type}.png`); fs.writeFileSync(f, c.toBuffer("image/png")); console.log(f, c.width, c.height);
