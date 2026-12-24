// Draws a sheet of ships to a PNG, to look at: node scripts/sheet.mjs <out.png> [types|factions|hulls|car|vehicles|traffic|carrier|damage|frame|inside|rooms|cutaway|aspects|big] [zoom] [names...]
import fs from "node:fs";
import { createCanvas } from "canvas";
import { buildShip, buildCapital, buildVehicle, glowImage, VEHICLES, GROUND, VEHICLE_VIEWS, WEAR, small, TYPES, FACTIONS, HULLS, punch, blast, shed, cool, mulberry, paint, peel, project, makeView } from "../src/index.js";

const [out = "out/sheet.png", what = "types", zoomArg] = process.argv.slice(2), Z = +zoomArg || 2, GAP = 12, BG = "#0b0e14";
const cells = []; // { s, label }
const holed = (s, seed = 5) => { const rnd = mulberry(seed); for (let i = 0; i < 6; i++) punch(s, s.w * (0.25 + i * 0.1), s.h * (0.35 + (i % 3) * 0.12), 3 * s.scale, 6, rnd, null, 0.9); blast(s, s.w * 0.4, s.h * 0.55, 7 * s.scale, 6, rnd); shed(s); return cooled(s); };

if (what === "types") for (const t of Object.keys(TYPES)) cells.push({ s: buildShip({ type: t, seed: 3 }), label: t + " / " + (TYPES[t].livery || TYPES[t].fac) + " " + TYPES[t].len + " m" });
if (what === "factions") for (const t of ["fighter", "corvette", "freighter"]) for (const f of Object.keys(FACTIONS)) cells.push({ s: buildShip({ type: t, faction: f, seed: 3 }), label: t + " / " + f });
if (what === "car") for (const scale of [1, 2]) for (const seed of [3, 8]) cells.push({ s: buildShip({ cockpit: "car", seed, scale }), label: "HC-5 " + HULLS.hardtop.len + " m, scale " + scale });
if (what === "vehicles") for (const paint of ["#c8483a", "#3f7fbf", "#d8d2c0"]) for (const id of Object.keys(VEHICLES)) cells.push({ s: buildVehicle(id, { seed: 4, paint }), label: VEHICLES[id].name + " " + VEHICLES[id].len + " m" }); // the list's seven: the ground three take the paint, the flying four are the ships they are
if (what === "traffic") { // the ground three in every view: on wheels and on pads, clean, worn and wrecked, then by night (the glow layer over a dark street)
  const night = (s) => { const g = glowImage(s).img, img = new Uint8ClampedArray(s.img.length); for (let p = 0; p < s.w * s.h; p++) { const q = p * 4; if (!s.img[q + 3]) continue; const lit = g[q + 3] > 0; for (let c = 0; c < 3; c++) img[q + c] = lit ? g[q + c] : s.img[q + c] * 0.22; img[q + 3] = 255; } return { w: s.w, h: s.h, img }; };
  for (const tech of [1, 2]) for (const wear of [0, 1, 2, 3]) { if (cells.length) cells.push({ br: true }); Object.keys(GROUND).forEach((id, n) => VEHICLE_VIEWS.forEach((view, m) => { const s = buildVehicle(id, { seed: [4, 7, 12][n], tech, view, wear: wear % 3 }); cells.push({ s: wear === 3 ? night(s) : s, label: n + m ? (m ? view : VEHICLES[id].name) : (tech === 1 ? "wheels, " : "pads, ") + (wear === 3 ? "by night" : WEAR[wear]) }); })); } }
if (what === "carrier") { // the capital ship: all of her at half size, whole and with her plating off, then a stretch of her at true size
  const s = buildCapital("kestrel", { seed: +process.env.SEED || 3 }), crop = (x0, y0, cw, ch) => { const img = new Uint8ClampedArray(cw * ch * 4); for (let y = 0; y < ch; y++) img.set(s.img.subarray(((y0 + y) * s.w + x0) * 4, ((y0 + y) * s.w + x0 + cw) * 4), y * cw * 4); return { w: cw, h: ch, img }; };
  cells.push({ s: small(s, 2), label: s.name + ", " + s.len + " m, " + s.w + " px long: all of her at half size" }); peel(s, 1);
  cells.push({ s: small(s, 2), label: "her plating off: four levels, her rooms, her lifts" }); const hull = s.rooms.find((r) => r && r.key === "mess").y0 - 4;
  cells.push({ s: crop(180, hull, Math.min(1776, s.w - 180), s.h - hull), label: "true size: engineering, the crew deck over the hangar deck over the supply deck" }); }
if (what === "hulls") for (const h of Object.keys(HULLS).filter((id) => !HULLS[id].car)) { cells.push({ s: buildShip({ hull: h, seed: 3 }), label: h + " " + HULLS[h].cockpit + " " + HULLS[h].len + " m" }); }
if (what === "big") for (const h of process.argv.slice(5).length ? process.argv.slice(5) : ["shuttle", "corvette"]) cells.push({ s: buildShip(HULLS[h] ? { hull: h, seed: 3, scale: 2 } : { type: h, seed: 3, scale: 2 }), label: h + " x2" });
const cutaway = (s) => { for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { const u = (x / s.w - 0.55) / 0.33, v = (y / s.h - 0.55) / 0.36; if (u * u + v * v < 1) { const p = y * s.w + x; s.plate[p] = 0; s.inner[p] = 0; } } paint(s, 0, 0, s.w, s.h); return s; };
const cooled = (s) => { for (let i = 0; i < 40; i++) cool(s); paint(s, 0, 0, s.w, s.h); return s; };
if (what === "cutaway") for (const t of process.argv.slice(5).length ? process.argv.slice(5) : ["shuttle", "corvette", "freighter", "cruiser"]) cells.push({ s: cutaway(buildShip(HULLS[t] ? { hull: t, seed: 3, scale: 2 } : { type: t, seed: 3, scale: 2 })), label: t + " x2, plating and rooms cut away" });
if (what === "inside") for (const t of process.argv.slice(5).length ? process.argv.slice(5) : ["corvette", "freighter"]) for (const lv of [0, 1, 2]) { const o = HULLS[t] ? { hull: t } : { type: t }, sc = +process.env.SCALE || 2, sd = +process.env.SEED || 3; cells.push({ s: peel(buildShip({ ...o, seed: sd, scale: sc }), lv), label: t + " seed " + sd + " x" + sc + ["", ", plates off", ", frame"][lv] }); }
if (what === "rooms") for (const t of process.argv.slice(5).length ? process.argv.slice(5) : ["corvette"]) [[3, 0], [3, 1], [8, 1], [14, 1]].forEach(([seed, lv]) => cells.push({ s: peel(buildShip({ ...(HULLS[t] ? { hull: t } : { type: t }), seed, scale: 2 }), lv), label: t + " seed " + seed + " x2" + (lv ? ", plates off" : "") })); // one ship whole, then her rooms by three seeds
if (what === "damage" || what === "frame") for (const t of what === "frame" ? ["shuttle", "corvette", "cruiser"] : Object.keys(TYPES)) cells.push({ s: holed(buildShip({ type: t, seed: 3, scale: what === "frame" ? 2 : 1 })), label: t + " holed" });

if (what === "aspects") for (const t of ["corvette", "takoma"]) for (const A of [90, 60, 30, 0, -30, -60, -90, 180]) { const s = buildShip(HULLS[t] ? { hull: t, seed: 3 } : { type: t, seed: 3 }), v = project(s, A); cells.push({ s: { w: v.W, h: v.h, img: v.data }, label: t + " " + A + " deg" }); }

// lay out in rows no wider than 1800 px
const W = 1800; let x = GAP, y = GAP + 14, rowH = 0; const pos = [];
for (const c of cells) { if (c.br) { x = GAP; y += rowH + GAP + 14; rowH = 0; pos.push(null); continue; } const w = c.s.w * Z, h = c.s.h * Z; if (x + w > W - GAP) { x = GAP; y += rowH + GAP + 14; rowH = 0; } pos.push([x, y]); x += w + GAP; rowH = Math.max(rowH, h); }
const cv = createCanvas(W, y + rowH + GAP), g = cv.getContext("2d"); g.fillStyle = BG; g.fillRect(0, 0, cv.width, cv.height); g.imageSmoothingEnabled = false;
g.font = "11px sans-serif";
cells.forEach((c, i) => { if (c.br) return; const [px, py] = pos[i], t = createCanvas(c.s.w, c.s.h); t.getContext("2d").putImageData(new (globalThis.ImageData || t.getContext("2d").createImageData(1, 1).constructor)(c.s.img, c.s.w, c.s.h), 0, 0);
  g.drawImage(t, px, py, c.s.w * Z, c.s.h * Z); g.fillStyle = "#8a96aa"; g.fillText(c.label, px, py - 3); });
fs.mkdirSync(out.replace(/[^/\\]+$/, "") || ".", { recursive: true }); fs.writeFileSync(out, cv.toBuffer("image/png")); console.log(out, cv.width + "x" + cv.height);
