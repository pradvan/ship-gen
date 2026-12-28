// How a ship is laid out inside, and what that puts on her outside. A ship is a stack of decks, a deck a row of modules
// (engine, reactor, weapons, fuel, cargo, crew, bridge), stern to nose. What is bolted to her belongs to a module and
// stands where it stands: a gun over (or under) the weapons module that feeds it, a deckhouse, a belly block, a mast or a
// stack of boxes over the module it was built for. So another layout is another ship to look at, inside and out alike.
// Pure: numbers and names, no pixels.

const mix = (a, b, c) => { let h = (Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 1274126177)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
const fix = (v) => Math.round(v * 10000) / 10000;
const word = (s) => { let h = 7; for (const c of String(s)) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0; return h; };
/** A gun keeps this far from the bulkheads of its module, and from the next gun on it (metres). */
const EDGE = 0.7, APART = 2.4;

/** The layout a seed gives a ship, the same in every game: never 0, the type's own plan. */
export const layoutFrom = (seed) => 1 + ((seed >>> 0) % 9973);

/** The modules of a list of decks: [{ id, type, deck, t0, t1 }], t0 and t1 shares of her length. id: "deck.place" in the type's own plan. */
export function modulesOf(rows) {
  const out = [];
  rows.forEach((row, deck) => { const sum = row.reduce((a, r) => a + r[1], 0); let t = 0;
    row.forEach(([type, share, id], n) => { const t1 = t + share / sum; out.push({ id: id || deck + "." + n, type, deck, t0: fix(t), t1: fix(t1) }); t = t1; }); });
  return out;
}
const free = (type) => type !== "engine" && type !== "bridge";

/** The decks of a type rearranged by the layout's number: engines stay at the stern and the bridge in the nose; the rest change places along a deck, now and then between decks, and grow or shrink a little. */
function shuffled(type, n) {
  const seed = word(type.id || type.name), need = (rows) => { // a gun on her back wants weapons on the top deck, one on her belly on the lowest, when the plan has them there
    const last = rows.length - 1, has = (r, d) => r[d].some((m) => m[0] === "weapons"); return (!has(type.rows, 0) || has(rows, 0)) && (!has(type.rows, last) || has(rows, last)); };
  const own = type.rows.map((row, d) => row.map(([t, share], i) => [t, share, d + "." + i])), twins = (row) => row.reduce((a, m, i) => a + (i && m[0] === row[i - 1][0] ? 1 : 0), 0), same = (row, d) => row.every((m, i) => m[2] === d + "." + i);
  let best = null, score = 1e9;
  for (let go = 0; go < 10; go++) { let at = go * 97; const r = () => mix(seed, n, at++), rows = own.map((row) => row.map((m) => m.slice()));
    for (const row of rows) { const where = row.map((m, i) => i).filter((i) => free(row[i][0])), pool = where.map((i) => row[i]); // along the deck
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; } where.forEach((i, k) => (row[i] = pool[k])); }
    for (let d = 1; d < rows.length; d++) { // between decks: two of about a size
      const a = rows[d - 1], b = rows[d], i = Math.floor(r() * a.length), j = Math.floor(r() * b.length); if (free(a[i][0]) && free(b[j][0]) && a[i][0] !== b[j][0] && Math.abs(a[i][1] - b[j][1]) < 0.07) { const q = a[i]; a[i] = b[j]; b[j] = q; if (!need(rows)) { b[j] = a[i]; a[i] = q; } } }
    for (const row of rows) { const kept = row.filter((m) => !free(m[0])).reduce((a, m) => a + m[1], 0), all = row.reduce((a, m) => a + m[1], 0); let sum = 0; // a little longer, a little shorter: the free ones share what they shared
      for (const m of row) if (free(m[0])) { m[1] *= 0.86 + r() * 0.28; sum += m[1]; } for (const m of row) if (free(m[0])) m[1] = fix((m[1] * (all - kept)) / sum); }
    const bad = rows.reduce((a, row, d) => a + twins(row) * 2 + (row.filter((m) => free(m[0])).length > 1 && same(row, d) ? 1 : 0), 0); if (bad < score) { score = bad; best = rows; } if (!bad) break; }
  return best;
}

/**
 * A ship type laid out: the type with its decks (rows), its guns and what is built on it where that layout puts them, and
 * modules, the list of them. n: the layout's number; 0 is the type's own plan, any other whole number another ship of the
 * type. Her length, her hull's line, her engines and her bridge are the type's in every layout.
 */
export function layoutOf(type, n = 0) {
  n = Math.floor(Math.abs(+n || 0)); const was = modulesOf(type.rows); if (type.car || type.wheels) return { ...type, layout: 0, modules: was };
  const rows = n ? shuffled(type, n) : type.rows, now = modulesOf(rows), last = rows.length - 1;
  // where a thing built over t0 to t1 on a side goes: with the module it stood on, or with whatever took its place if that one left the deck
  const slide = (t0, t1, side) => { if (!n) return 0; const deck = side === "bot" ? last : 0, mid = (t0 + t1) / 2, on = was.find((m) => m.deck === deck && mid >= m.t0 && mid <= m.t1); if (!on || !free(on.type)) return 0;
    const to = now.find((m) => m.id === on.id && m.deck === deck) || now.filter((m) => m.deck === deck)[was.filter((m) => m.deck === deck).indexOf(on)]; if (!to || !free(to.type)) return 0;
    const nose = now.find((m) => m.type === "bridge"), stern = now.find((m) => m.deck === deck && m.type === "engine"), half = (t1 - t0) / 2, pods = Math.max(0, ...(type.pods || []).filter((p) => p[4] === side).map((p) => p[1] + 0.03)), lo = Math.min(Math.max(stern ? stern.t1 : 0, pods) + half, mid), hi = Math.max((nose && nose.deck === deck ? nose.t0 : 0.88) - half, mid);
    return Math.max(lo, Math.min(hi, (to.t0 + to.t1) / 2 + (mid - (on.t0 + on.t1) / 2) * 0.5)) - mid; };
  const move = (list, side) => list && list.map((b) => { const d = slide(b[0], b[1], side); return d ? [fix(b[0] + d), fix(b[1] + d), ...b.slice(2)] : b; });
  // her guns: each on a weapons module of its own side's deck, the nearest to where it was; two on one module stand apart
  const taken = [], guns = (type.guns || []).map(([t, side, kind]) => { const deck = side === "bot" ? last : 0, all = now.filter((m) => m.type === "weapons"); if (!all.length) return [t, side, kind];
    const mine = all.filter((m) => m.deck === deck), pool = mine.length ? mine : all, at = t + slide(t, t, side), room = (m) => (m.t1 - m.t0) * type.len - 2 * EDGE, load = (m) => taken.filter((q) => q[0] === m.id && q[2] === side).length;
    const cost = (m) => Math.max(0, m.t0 - at, at - m.t1) + (load(m) * APART > room(m) ? 1 : 0) + load(m) * 0.12, m = pool.reduce((a, b) => (cost(b) < cost(a) - 1e-9 ? b : a)), e = Math.min(EDGE / type.len, (m.t1 - m.t0) / 2), lo = m.t0 + e, hi = m.t1 - e;
    let x = Math.max(lo, Math.min(hi, at)), gap = -1, spot = x; for (let i = 0; i <= 24; i++) { const q = i ? lo + ((hi - lo) * (i - 1)) / 23 : x, near = Math.min(99, ...taken.filter((o) => o[2] === side).map((o) => Math.abs(o[1] - q) * type.len)); if (near >= APART && (gap < APART || Math.abs(q - x) < Math.abs(spot - x))) { spot = q; gap = near; } else if (gap < APART && near > gap) { spot = q; gap = near; } }
    taken.push([m.id, spot, side]); return [fix(spot), side, kind, m.id]; });
  const mast = type.mast && fix(type.mast + slide(type.mast, type.mast, "top"));
  return { ...type, rows, guns, mast, blocks: move(type.blocks, "top"), under: move(type.under, "bot"), cont: type.cont && type.cont.map((b) => move([b], b[3])[0]), layout: n, modules: now };
}
