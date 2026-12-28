// A ship as a model: a plain description with no pixels (the shared list's checkModel says what one must hold), so a
// game that draws decks from above or in voxels can lay out the same ship the side picture shows. And the small
// picture: a ship drawn a few times smaller for a street or a sky far away.
import { BIG_ROOMS } from "./universe.mjs";

/**
 * The model of a built ship: { kind: "ship", id, seed, address, size (metres: w her length, h her height), levels (her
 * decks, top first), rooms [{ id, kind, level, x, y, w, h }] (metres; x from her stern, y 0: a deck is one row),
 * size.beam and levels[].outline are her plan from above: how wide she is, and for every OUTLINE_STEP metres from her stern half
 * her width at that deck (0 where the deck has run out of hull). layout: which plan of her type. bridge: the room her
 * pilot sits in, and from where to where along her its glass runs, with how many panes.
 * hatch: where her door is along her and on which deck (roof: it is in her back). guns: each with the room that feeds it.
 * links (rooms side by side on a deck), lifts (one where two decks meet, if she has more than one deck: a ship with
 * decks and no lift gets one), fixtures [] }.
 */
export const OUTLINE_STEP = 0.5;
export function modelOf(s, address) {
  if (s.capital) return capitalModel(s, address);
  const outline = (D) => Array.from({ length: Math.round(s.len / OUTLINE_STEP) + 1 }, (_, i) => { const at = s.bell + i * OUTLINE_STEP * m; let half = 0; // the widest of her between that deck's floor and the one over it, by the solid she is drawn from (view.js)
    for (let x = Math.max(s.bell, Math.floor(at - 1)); x <= Math.min(s.w - 1, Math.floor(at + 1)); x++) for (let y = D.y0; y <= D.y1; y++) if (s.hull[y * s.w + x]) half = Math.max(half, s.hz[y * s.w + x]); return fix(half / m); });
  const m = (s.w - s.bell) / s.len, rooms = s.rooms.filter(Boolean), tops = [...new Set(rooms.map((r) => r.y0))].sort((a, b) => a - b);
  const level = (r) => tops.indexOf(r.y0), fix = (v) => Math.round(v * 100) / 100;
  const out = rooms.map((r) => ({ id: "room-" + r.id, kind: r.type, level: level(r), x: fix(Math.max(0, r.x0 - s.bell) / m), y: 0, w: fix((r.x1 - Math.max(r.x0, s.bell) + 1) / m), h: fix((r.y1 - r.y0 + 1) / m) }));
  const links = [], lifts = [];
  for (const a of rooms) for (const b of rooms) if (a.id < b.id && a.y0 === b.y0 && (a.x1 + 1 === b.x0 || b.x1 + 1 === a.x0)) links.push(["room-" + a.id, "room-" + b.id]);
  if (s.decks && tops.length > 1) { // a lift through all her decks, clear of every bulkhead it passes and of her engines and her bridge
    let best = null; for (let q = 0.2; q <= 0.8; q += 0.01) { const x = s.bell + q * (s.w - s.bell); let room = 1e9; for (const r of rooms) if (x >= r.x0 && x <= r.x1 + 1) room = Math.min(room, x - r.x0, r.x1 + 1 - x, r.type === "engine" || r.type === "bridge" ? 0 : 1e9); const v = Math.min(room, 1.6 * m) - Math.abs(q - 0.5) * m * 0.5; if (!best || v > best[0]) best = [v, x]; }
    lifts.push({ id: "lift-1", levels: tops.map((_, i) => i), x: fix((best[1] - s.bell) / m) });
  } else if (tops.length > 1) { // a lift where a bulkhead of the upper deck stands over a room below: every deck in one car
    const up = rooms.filter((r) => r.y0 === tops[0]).sort((a, b) => a.x0 - b.x0), mid = up[up.length >> 1];
    lifts.push({ id: "lift-1", levels: tops.map((_, i) => i), x: fix(Math.max(0, mid.x0 - s.bell) / m) });
  }
  const at = (x) => fix((x - s.bell) / m);
  const seat = rooms.filter((r) => r.type === "bridge").pop(), bridge = seat && s.glass && s.glass.lights ? { room: "room-" + seat.id, x: fix(Math.max(0, s.glass.x0 - s.bell) / m), w: fix((s.glass.x1 - s.glass.x0 + 1) / m), panes: s.glass.lights } : null;
  return { kind: "ship", id: s.typeId || s.name, name: s.name, seed: s.seed >>> 0, ...(address ? { address } : null), layout: s.layout || 0, size: { w: fix(s.len), h: fix(s.h / m), beam: fix((s.beam || 0) / m) }, levels: tops.map((_, i) => ({ id: i, name: "Deck " + (i + 1), ...(s.decks && s.hz && s.hull ? { tall: fix((s.decks[i].y1 - s.decks[i].y0 + 1) / m), outline: outline(s.decks[i]) } : null) })), rooms: out, links, lifts, fixtures: [], ...(bridge ? { bridge } : null),
    ...(s.hatch && s.decks ? { hatch: { x: at(s.hatch.x + s.hatch.w / 2), level: s.hatch.side ? s.decks.findIndex((d) => s.hatch.y + s.hatch.h / 2 <= d.y1) : 0, roof: !s.hatch.side } } : null),
    guns: s.turrets.map((g) => ({ kind: g.kind, side: g.side, x: at(g.x), room: "room-" + g.room })) };
}
/**
 * A capital ship's model (buildCapital): her levels, rooms, lifts, fixtures and mounts are the shared list's own, by
 * their ids there; each room's x is metres from her stern, its y metres down from the highest room of its level, and
 * links are her doors. A lift is not a room: it is in lifts, with the levels it stops at and where its shaft stands.
 */
function capitalModel(s, address) {
  const m = s.w / s.len, fix = (v) => Math.round(v * 100) / 100, rooms = s.rooms.filter((r) => r && r.kind && !r.lift), top = {};
  for (const r of rooms) top[r.level] = Math.min(top[r.level] ?? 1e9, r.y0);
  return { kind: "ship", id: s.capital, name: s.name, seed: s.seed >>> 0, ...(address ? { address } : null), size: { w: fix(s.len), h: fix(s.h / m) }, levels: s.levels.map((l) => ({ ...l })),
    rooms: rooms.map((r) => ({ id: r.key, kind: r.kind, level: r.level, x: fix(r.x0 / m), y: fix((r.y0 - top[r.level]) / m), w: fix((r.x1 - r.x0 + 1) / m), h: fix((r.y1 - r.y0 + 1) / m) })),
    links: s.links.map((l) => l.slice()), lifts: s.lifts.map((l) => ({ id: l.id, levels: l.levels.slice(), x: fix(l.x0 / m), w: fix((l.x1 - l.x0 + 1) / m) })),
    fixtures: s.fixtures.map((f) => ({ ...f })), mounts: s.mounts.map((q) => ({ ...q })) };
}
/** The small-ship room a big ship's room counts as (the list's BIG_ROOMS), for a kit that dresses only the seven. */
export const roomAs = (kind) => (BIG_ROOMS[kind] ? BIG_ROOMS[kind].as : kind);

/**
 * Her picture n times smaller: { w, h, img } (RGBA). Each n by n block becomes the colour most of it wears, a block
 * mostly empty stays empty, and a lit pixel (a window, a lamp, an engine) wins its block so she still shines at a
 * distance. For traffic far off; up close draw her whole.
 */
export function small(s, n = 3) {
  const W = Math.ceil(s.w / n), H = Math.ceil(s.h / n), img = new Uint8ClampedArray(W * H * 4);
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) { const seen = new Map(); let full = 0, lit = -1, tot = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = X * n + i, y = Y * n + j; if (x >= s.w || y >= s.h) continue; tot++; const p = y * s.w + x, q = p * 4; if (!s.img[q + 3]) continue; full++;
      if (s.flag[p] && !s.hot[p] && lit < 0) lit = q; const key = (s.img[q] >> 3 << 10) | (s.img[q + 1] >> 3 << 5) | (s.img[q + 2] >> 3); const e = seen.get(key); if (e) e[0]++; else seen.set(key, [1, q]); }
    if (full * 2 < tot) continue; let best = null; for (const e of seen.values()) if (!best || e[0] > best[0]) best = e;
    const q = lit >= 0 ? lit : best[1], o = (Y * W + X) * 4; img[o] = s.img[q]; img[o + 1] = s.img[q + 1]; img[o + 2] = s.img[q + 2]; img[o + 3] = 255; }
  return { w: W, h: H, img, n };
}
