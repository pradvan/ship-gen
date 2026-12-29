// The moving pictures: short scenes drawn by the kit itself, a frame at a time on its own clock, so nothing is a
// screen recording. The same seeds give the same film.
//   node scripts/film.mjs [outdir]             the README GIFs (640x360, 20 a second; default docs/)
//   node scripts/film.mjs video <dir>          the videos (1920x1080, 60 a second, silent; needs ffmpeg)
//   ONLY=shot,turn node scripts/film.mjs ...   some of them; CRF=24 for smaller video files
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { createCanvas, ImageData } from "canvas";
import { buildShip, buildCapital, buildVehicle, glowImage, small, GROUND, TYPES, FACTIONS, HULLS, punch, blast, shed, cool, tickRooms, paint, project, peel, mulberry, land, ROUNDS } from "../src/index.js";
import { gif } from "./gif.mjs";

const W = 640, H = 360, BG = "#070a12";
const STARS = (() => { const r = mulberry(4), a = []; for (let i = 0; i < 150; i++) a.push([(r() * W) | 0, (r() * H) | 0, r() < 0.12 ? "#c8d2e6" : r() < 0.5 ? "#4a566e" : "#2a3346"]); return a; })();
/** A stage: dark space and a few stars, drifting slowly so a still ship reads as flying. */
function stage(i) { const cv = createCanvas(W, H), g = cv.getContext("2d"); g.imageSmoothingEnabled = false; g.fillStyle = BG; g.fillRect(0, 0, W, H);
  for (const [x, y, c] of STARS) { g.fillStyle = c; g.fillRect(((x - i * (c === "#c8d2e6" ? 0.5 : 0.2)) % W + W) % W | 0, y, 1, 1); } return [cv, g]; }
/** A picture ({ w, h, img } or a project() view) as a canvas. */
const pic = (v) => { const w = v.w ?? v.W, t = createCanvas(w, v.h); t.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(v.img ?? v.data), w, v.h), 0, 0); return t; };
/** Draw a picture centred on (cx, cy) at a whole-number zoom. */
const put = (g, v, z, cx = W / 2, cy = H / 2) => { const w = v.w ?? v.W; g.drawImage(pic(v), Math.round(cx - w * z / 2), Math.round(cy - v.h * z / 2), w * z, v.h * z); };
const fit = (s, maxW = 560, maxH = 300) => Math.max(1, Math.floor(Math.min(maxW / s.w, maxH / s.h)));

/** A ship under fire: rounds fly in on tracers, pieces cut loose drift away, fires burn. `plan(i)` lists the frame's hits. */
function battle(s, z, plan) {
  const rnd = mulberry(9), ox = Math.round(W / 2 - s.w * z / 2), oy = Math.round(H / 2 - s.h * z / 2), loose = [], shots = [], sparks = [];
  return (i) => {
    for (const h of plan(i) || []) shots.push({ ...h, t: 0, from: h.from ?? -60 });
    for (const sh of shots) { sh.t++; if (sh.t === 6) { if (sh.blast) blast(s, sh.x, sh.y, sh.blast * s.scale, 6, rnd); else punch(s, sh.x, sh.y, (sh.r || 2.5) * s.scale, 3, rnd, null, 0.7);
        for (const p of shed(s)) loose.push({ ...p, vx: (p.x + p.w / 2 - sh.x) * 0.02 + (rnd() - 0.5) * 0.6, vy: (p.y + p.h / 2 - sh.y) * 0.02 + (rnd() - 0.5) * 0.6 });
        for (let k = 0; k < (sh.blast ? 26 : 9); k++) sparks.push({ x: sh.x, y: sh.y, vx: (rnd() - 0.5) * (sh.blast ? 5 : 3), vy: (rnd() - 0.5) * (sh.blast ? 5 : 3), life: 10 + rnd() * 14 }); } }
    if (i % 6 === 0) { cool(s); tickRooms(s, 0.1, rnd); }
    paint(s, 0, 0, s.w, s.h);
    const [cv, g] = stage(i); g.drawImage(pic(s), ox, oy, s.w * z, s.h * z);
    for (const p of loose) { p.x += p.vx; p.y += p.vy; if (p.img) g.drawImage(pic({ w: p.w, h: p.h, img: p.img }), Math.round(ox + p.x * z), Math.round(oy + p.y * z), p.w * z, p.h * z); else { g.fillStyle = `rgb(${p.col})`; g.fillRect(Math.round(ox + p.x * z), Math.round(oy + p.y * z), z, z); } }
    for (const sh of shots) if (sh.t < 6) { const k = sh.t / 6, x0 = sh.from < 0 ? -20 : W + 20, tx = ox + sh.x * z, ty = oy + sh.y * z, y0 = ty + (sh.dy ?? -40); g.fillStyle = sh.blast ? "#ffd27a" : "#ffe9a8";
        for (let q = 0; q < 5; q++) { const kk = Math.max(0, k - q * 0.03); g.fillRect(Math.round(x0 + (tx - x0) * kk), Math.round(y0 + (ty - y0) * kk), z, z); } }
    for (const sp of sparks) { if (sp.life-- <= 0) continue; sp.x += sp.vx; sp.y += sp.vy; g.fillStyle = sp.life > 12 ? "#fff3c4" : sp.life > 6 ? "#ffb23c" : "#c2501e"; g.fillRect(Math.round(ox + sp.x * z), Math.round(oy + sp.y * z), z, z); }
    return cv;
  };
}

// ---------- the scenes: (seconds, arg) => { frames, frame(i) } ----------
const SCENES = {
  /** The yard: all fifteen types, one after another, each as big as the stage lets her be. */
  yard(seconds = 5) { const ids = Object.keys(TYPES), ships = ids.map((t) => buildShip({ type: t, seed: 3 })), each = seconds * 60 / ids.length;
    return { frames: seconds * 60, frame(i) { const [cv, g] = stage(i); const s = ships[Math.min(ids.length - 1, Math.floor(i / each))]; put(g, s, Math.min(4, fit(s, 560, 260))); return cv; } }; },
  /** One type in every faction's lines and paint, then the police livery. */
  factions(seconds = 4, type = "corvette") { const list = [...Object.keys(FACTIONS).map((f) => ({ type, faction: f, seed: 3 })), { type, faction: "corp", livery: "police", seed: 3 }], ships = list.map(buildShip), each = seconds * 60 / ships.length;
    return { frames: seconds * 60, frame(i) { const [cv, g] = stage(i), s = ships[Math.min(ships.length - 1, Math.floor(i / each))]; put(g, s, fit(s)); return cv; } }; },
  /** The four cockpit ships and the space car, each in her own colours. */
  hulls(seconds = 5) { const ships = Object.keys(HULLS).map((h) => buildShip(HULLS[h].car ? { cockpit: "car", seed: 3, scale: 2 } : { hull: h, seed: 3 })), each = seconds * 60 / ships.length;
    return { frames: seconds * 60, frame(i) { const [cv, g] = stage(i), s = ships[Math.min(ships.length - 1, Math.floor(i / each))]; put(g, s, fit(s)); return cv; } }; },
  /** A corvette shot up: plating worn off, rooms broken, the frame chewed, pieces drifting away. */
  shot(seconds = 5) { const s = buildShip({ type: "corvette", faction: "pirates", seed: 7, scale: 2 }), r = mulberry(21), z = 1;
    const play = battle(s, z, (i) => { const out = []; if (i > 10 && i % 5 === 0) out.push({ x: s.w * (0.2 + r() * 0.6), y: s.h * (0.3 + r() * 0.4), dy: (r() - 0.5) * 120 });
      if (i > 60 && i % 55 === 0) out.push({ x: s.w * (0.3 + r() * 0.4), y: s.h * (0.4 + r() * 0.25), blast: 7, dy: -80 }); return out; });
    return { frames: seconds * 60, frame: play }; },
  /** A frigate taken apart by heavy fire from both sides. */
  apart(seconds = 5) { const s = buildShip({ type: "frigate", faction: "corp", seed: 5, scale: 1 }), r = mulberry(33), z = 2;
    const play = battle(s, z, (i) => { const out = []; if (i > 8 && i % 3 === 0) out.push({ x: s.w * (0.08 + r() * 0.84), y: s.h * (0.25 + r() * 0.5), from: r() < 0.5 ? -1 : 1, dy: (r() - 0.5) * 160 });
      if (i > 30 && i % 14 === 0) out.push({ x: s.w * (0.12 + r() * 0.76), y: s.h * (0.3 + r() * 0.4), blast: 11, from: r() < 0.5 ? -1 : 1, dy: -60 }); return out; });
    return { frames: seconds * 60, frame: play }; },
  /** Turning: the side picture, then every angle drawn slice by slice from it; the holes turn with her. */
  turn(seconds = 5) { const s = buildShip({ hull: "takoma", seed: 3 }), rnd = mulberry(5); for (let k = 0; k < 5; k++) punch(s, s.w * (0.3 + k * 0.1), s.h * (0.4 + (k % 2) * 0.15), 4, 6, rnd, null, 0.9); blast(s, s.w * 0.62, s.h * 0.5, 9, 6, rnd); shed(s); for (let k = 0; k < 40; k++) cool(s); paint(s, 0, 0, s.w, s.h);
    const n = seconds * 60, z = 2;
    return { frames: n, frame(i) { const [cv, g] = stage(i), A = 90 - (i / n) * 360, a = ((A + 180) % 360 + 360) % 360 - 180; put(g, Math.abs(a - 90) < 0.5 ? s : project(s, a), z); return cv; } }; },
  /** The frame: the plating comes off from the nose back, then the rooms, and the ribs, beams and keel are left. */
  frame(seconds = 4) { const s = buildShip({ type: "corvette", seed: 3, scale: 2 }), n = seconds * 60, z = 1;
    return { frames: n, frame(i) { const a = Math.min(1, i / (n * 0.42)), b = Math.max(0, Math.min(1, (i - n * 0.45) / (n * 0.42)));
      const xa = Math.floor(s.w * (1 - a)), xb = Math.floor(s.w * (1 - b));
      for (let y = 0; y < s.h; y++) for (let x = xa; x < s.w; x++) { const p = y * s.w + x; s.plate[p] = 0; if (x >= xb && b > 0) s.inner[p] = 0; }
      paint(s, 0, 0, s.w, s.h); const [cv, g] = stage(i); put(g, s, z); return cv; } }; },
  /** Her plating slides off from the nose back and the rooms inside are lit; held, so they can be read. */
  inside(seconds = 6, type = "destroyer") { const s = buildShip({ type, seed: 3, scale: 2 }), n = seconds * 60, z = 1;
    return { frames: n, frame(i) { const a = Math.min(1, Math.max(0, (i - n * 0.15) / (n * 0.4))), xa = Math.floor(s.w * (1 - a));
      for (let y = 0; y < s.h; y++) for (let x = xa; x < s.w; x++) s.plate[y * s.w + x] = 0;
      paint(s, 0, 0, s.w, s.h); const [cv, g] = stage(i); put(g, s, z); return cv; } }; },
  /** Close on her rooms, plating off: a slow pass along her at four times the size. */
  rooms(seconds = 8, type = "cruiser") { const s = peel(buildShip({ type, seed: 5, scale: 2 }), 1), n = seconds * 60, z = 3, p = pic(s);
    return { frames: n, frame(i) { const [cv, g] = stage(i), k = i / (n - 1), e = k * k * (3 - 2 * k), x = Math.round(40 - e * (s.w * z - W + 80)); g.drawImage(p, x, Math.round(H / 2 - s.h * z / 2), s.w * z, s.h * z); return cv; } }; },
  /** Seed after seed with her plating off: the same ship, furnished another way each time. */
  seeds(seconds = 6, type = "corvette") { const ships = [3, 8, 11, 14, 21, 27].map((seed) => peel(buildShip({ type, seed, scale: 2 }), 1)), each = seconds * 60 / ships.length;
    return { frames: seconds * 60, frame(i) { const [cv, g] = stage(i), s = ships[Math.min(ships.length - 1, Math.floor(i / each))]; put(g, s, fit(s, 620, 340)); return cv; } }; },
  /** One type, six plans: her modules change places, her guns, deckhouse and mast go with them; then the plating slides off and shows why. */
  plans(seconds = 8, type = "frigate") { const ships = [0, 1, 2, 3, 5, 7].map((layout) => buildShip({ type, seed: 3, layout })), n = seconds * 60;
    return { frames: n, frame(i) { const [cv, g] = stage(i);
      ships.forEach((s, k) => { const a = Math.min(1, Math.max(0, (i - n * 0.3 - k * 8) / (n * 0.2))), xa = Math.floor(s.w * (1 - a));
        if (a > 0) for (let y = 0; y < s.h; y++) for (let x = xa; x < s.w; x++) s.plate[y * s.w + x] = 0;
        if (a > 0 || i === 0) paint(s, 0, 0, s.w, s.h); put(g, s, 1, 165 + (k % 2) * 310, 65 + ((k / 2) | 0) * 116); }); return cv; } }; },
  /** Her cockpit glass from outside in each grade, the same slugs into all four: plain goes in a few, bulletproof is only scarred. */
  grades(seconds = 7, type = "gunship") { const ids = ["plain", "laminated", "armoured", "bulletproof"], Z = 3, CW = 318, CH = 178, n = seconds * 60, rs = ids.map(() => mulberry(7)), ships = ids.map((grade) => buildShip({ type, seed: 3, scale: 2, grade }));
    return { frames: n, frame(i) { const [cv, g] = stage(i);
      ships.forEach((s, k) => { const X = (k % 2) * 322, Y = (k >> 1) * 182, gl = s.glass, ys = Math.round(gl.y0 ?? s.h * 0.3), ox = Math.round(gl.x1 + 14 - CW / Z), oy = Math.max(0, Math.min(s.h - Math.ceil(CH / Z), Math.round(s.h / 2 - CH / Z / 2)));
        if (i > 40 && i < n - 60 && i % 14 === 0) { const l = []; for (let p = 0; p < gl.mask.length; p++) if (gl.mask[p] === 2) l.push(p); const p = l[(rs[k]() * l.length) | 0]; land(s, ROUNDS.gun[0], p % s.w, (p / s.w) | 0, rs[k]); shed(s); }
        if (i % 6 === 0) cool(s); paint(s, 0, 0, s.w, s.h);
        g.save(); g.beginPath(); g.rect(X, Y, CW, CH); g.clip(); g.drawImage(pic(s), X - ox * Z, Y - oy * Z, s.w * Z, s.h * Z); g.restore();
        g.font = "bold 12px Consolas, monospace"; const t = ids[k].toUpperCase(); g.fillStyle = "#080a10"; g.fillRect(X + 6, Y + CH - 24, g.measureText(t).width + 14, 18); g.fillStyle = "#ffb030"; g.fillRect(X + 6, Y + CH - 24, 2, 18); g.fillStyle = "#ffffff"; g.fillText(t, X + 13, Y + CH - 11); });
      g.fillStyle = "#1c2433"; g.fillRect(318, 0, 4, H); g.fillRect(0, 178, W, 4); return cv; } }; },
  /** The carrier: all of her at a quarter of her size, whole and then with her plating off, then a pass along her decks at true size, stern to bow. */
  carrier(seconds = 14) { const s = buildCapital("kestrel", { seed: 3 }), whole = pic(small(s, 4)); peel(s, 1); const off = pic(small(s, 4)), big = pic(s), n = seconds * 60, a = Math.round(n * 0.18), b = Math.round(n * 0.32);
    const y = -(s.h - H + 8), x0 = 60, x1 = s.w - W - 380; // her keel just over the foot of the stage: the supply, hangar and crew decks
    return { frames: n, frame(i) { const [cv, g] = stage(i);
      if (i < b) { const p = i < a ? whole : off; g.drawImage(p, Math.round(W / 2 - p.width / 2), Math.round(H / 2 - p.height / 2)); }
      else { const k = (i - b) / (n - 1 - b), e = k * k * (3 - 2 * k); g.drawImage(big, -Math.round(x0 + e * (x1 - x0)), y); } return cv; } }; },
  /** The street: the buggy, the ground car and the van on one kerb, on wheels and on pads, clean, worn, wrecked, then by night with only their glow lit. */
  traffic(seconds = 7) { const z = 5, ids = Object.keys(GROUND), dark = (v) => { const gl = glowImage(v).img, img = new Uint8ClampedArray(v.img.length); for (let q = 0; q < img.length; q += 4) { if (!v.img[q + 3]) continue; const lit = gl[q + 3] > 0; for (let c = 0; c < 3; c++) img[q + c] = lit ? gl[q + c] : v.img[q + c] * 0.22; img[q + 3] = 255; } return { w: v.w, h: v.h, foot: v.foot, img }; };
    const rows = [[1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 0, true], [1, 0, true]].map(([tech, wear, night]) => ids.map((id, k) => { const v = buildVehicle(id, { seed: [4, 7, 12][k], tech, wear }); return night ? dark(v) : v; })), each = seconds * 60 / rows.length;
    const wide = rows[0].reduce((t, v) => t + v.w * z, 0) + 60 * (ids.length - 1), kerb = 236;
    return { frames: seconds * 60, frame(i) { const [cv, g] = stage(i), k = Math.min(rows.length - 1, Math.floor(i / each)), night = k >= 5; g.fillStyle = night ? "#0c1018" : "#1a2130"; g.fillRect(0, kerb, W, H - kerb); g.fillStyle = night ? "#161c28" : "#2a3346"; g.fillRect(0, kerb, W, 2);
      let x = Math.round(W / 2 - wide / 2); for (const v of rows[k]) { g.drawImage(pic(v), x, kerb - (v.foot ?? v.h) * z, v.w * z, v.h * z); x += v.w * z + 60; } return cv; } }; },
};
const scene = (name, seconds) => { const [base, arg] = name.split(":"); return SCENES[base](seconds, arg); };

// ---------- out ----------
const only = process.env.ONLY ? new Set(process.env.ONLY.split(",")) : null, want = (n) => !only || only.has(n);

function gifs(out) {
  fs.mkdirSync(out, { recursive: true });
  for (const [file, name, seconds] of [["yard.gif", "yard", 5], ["factions.gif", "factions", 4], ["hulls.gif", "hulls", 5], ["shot.gif", "shot", 5], ["apart.gif", "apart", 5], ["turn.gif", "turn", 5], ["frame.gif", "frame", 4], ["inside.gif", "inside", 6]]) {
    if (!want(file.replace(".gif", ""))) continue;
    const s = scene(name, seconds), frames = [];
    for (let i = 0; i < s.frames; i++) { const f = s.frame(i); if (i % 3 === 0) frames.push(f.getContext("2d").getImageData(0, 0, W, H).data); }
    const p = path.join(out, file); fs.writeFileSync(p, gif(frames, W, H, 5)); console.log(p, (fs.statSync(p).size / 1024 | 0) + " KB");
  }
}

/** A video: scenes end to end, the 640x360 stage three times up. */
async function video(file, parts) {
  const K = 3, big = createCanvas(W * K, H * K), x = big.getContext("2d"); x.imageSmoothingEnabled = false;
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", `${W * K}x${H * K}`, "-r", "60", "-i", "-", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
    "-c:v", "libx264", "-preset", "slow", "-crf", process.env.CRF || "15", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-shortest", "-movflags", "+faststart", file], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((ok, no) => ff.on("close", (code) => (code ? no(new Error("ffmpeg " + code)) : ok())));
  for (const [name, seconds] of parts) { const s = scene(name, seconds);
    for (let i = 0; i < s.frames; i++) { x.drawImage(s.frame(i), 0, 0, W * K, H * K); if (!ff.stdin.write(big.toBuffer("raw"))) await new Promise((r) => ff.stdin.once("drain", r)); } }
  ff.stdin.end(); await done; console.log(file, (fs.statSync(file).size / 1024 | 0) + " KB");
}
const CUTS = {
  "ship-gen-main": [["inside", 5], ["shot", 5], ["carrier", 11], ["traffic", 5], ["yard", 5], ["turn", 4], ["apart", 5]],
  "ship-gen-shot": [["shot", 5]], "ship-gen-apart": [["apart", 5]], "ship-gen-turn": [["turn", 5]],
  "ship-gen-inside": [["inside", 6], ["rooms", 8], ["frame", 4]], "ship-gen-rooms": [["rooms", 8]], "ship-gen-peel": [["inside", 6]], "ship-gen-seeds": [["seeds", 6]], "ship-gen-carrier": [["carrier", 14]], "ship-gen-traffic": [["traffic", 7]],
  "ship-gen-plans": [["plans", 8]], "ship-gen-grades": [["grades", 7]], "ship-gen-yard": [["yard", 5]], "ship-gen-factions": [["factions", 4]], "ship-gen-hulls": [["hulls", 5]], "ship-gen-frame": [["frame", 4]],
};

if (process.argv[2] === "video") { const dir = process.argv[3]; if (!dir) throw new Error("usage: node scripts/film.mjs video <dir>"); fs.mkdirSync(dir, { recursive: true });
  for (const [name, parts] of Object.entries(CUTS)) if (want(name)) await video(path.join(dir, name + ".mp4"), parts);
} else gifs(process.argv[2] || "docs");
