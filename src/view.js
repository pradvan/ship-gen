// Which way she faces, and what of her we see. Pure arrays and numbers, no canvas.
//
// A ship is a solid made from her side picture (ship.js): every side pixel is a slice of her, as thick across the beam as
// her outline is tall there (hz). Seen from anywhere in the flat plane she is those slices laid out along the line of
// sight, the nearer over the farther: broadside that is the side picture, end on it is her section with the rest of her
// stacked behind. The side picture stays the one truth of her damage: a round takes the slice it meets, from any side.

const D2R = Math.PI / 180;

/**
 * How she lies in the fight plane at aspect A. ex, ey: where her side picture's top-left would be broadside;
 * she turns about its middle. She is a solid: every side pixel (x, y) is a slice of her as thick across the beam as
 * s.hz says there, so side column x at depth z (from her centre line) lands at cx + (x - w/2) sin A + z cos A. Broadside that
 * is the side picture itself (mirrored when she goes to our left); end on, the slices stack up behind the nearest one.
 * project() paints exactly this, and toLocal() picks through it, so what is drawn is what is hit.
 */
export function makeView(s, A, ex, ey) {
  const w = s.w, h = s.h, B = s.beam || 0, a = A * D2R, sn = Math.sin(a), cs = Math.cos(a), asn = Math.abs(sn), acs = Math.abs(cs), cx = ex + w / 2, hz = s.hz;
  const total = w * asn + B * acs, x0 = cx - total / 2, flip = sn < 0, sideW = asn > 0.2 ? Math.round(w * asn) : 0, t = Math.max(0.5, asn / 2);
  const X = (x, zc) => cx + (x - w / 2) * sn + zc * cs;
  /** The half width across the beam of her at side pixel (x, y), 0 off her. */
  const half = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y); return hz && xi >= 0 && yi >= 0 && xi < w && yi < h ? hz[yi * w + xi] : 0; };
  const v = { s, A, flip, sideW, endW: 0, end: null, x0, y0: ey, ex, ey, sideX: x0, cx, sn, cs, w, h, B, total,
    /** A point of her side picture (ship pixels) to the plane; z: how far across her beam (0 to B, default her centre line), kept inside her there. */
    at(x, y, z) { const hw = z == null ? 0 : half(x, y); return [X(x, z == null ? 0 : Math.max(-hw, Math.min(hw, z - B / 2))), ey + y]; },
    /** The plane x of side column x, on her centre line. */
    sx(x) { return X(x, 0); },
    /** A plane point to her own pixels: { face: "side", x, y }, the nearest slice of her drawn there. Off her, the point carried on along her length. */
    toLocal(px, py) { const y = py - ey, yi = Math.floor(y), geo = asn > 0.15 ? (px - cx) / sn + w / 2 : (px - cx) * cs < 0 ? -2 : w + 1;
      if (acs < 0.02 || !hz || yi < 0 || yi >= h) return { face: "side", x: geo, y };
      const W = 2 * Math.ceil(total / 2 + 2) + (w & 1), q = Math.floor(px - (cx - W / 2)), img = s.img; /* in the picture's own pixels, the very sums project() does */ for (let k = 0; k < w; k++) { const x = cs > 0 ? k : w - 1 - k, p = yi * w + x; if (!img[p * 4 + 3]) continue; // from the slice nearest us
        const xc = W / 2 + (x + 0.5 - w / 2) * sn, hf = hz[p] * acs + t, x1 = Math.round(xc - hf); if (q >= x1 && q < Math.max(x1 + 1, Math.round(xc + hf))) return { face: "side", x: x + 0.5, y }; }
      return { face: "side", x: geo, y }; },
    /** The reverse of toLocal. */
    toPlane(face, x, y) { return [X(x, 0), ey + y]; },
  };
  return v;
}
/**
 * Her picture at aspect A, painted from the side picture slice by slice, the nearer over the farther: { W, h, data (RGBA), A, c }.
 * It is W wide and her middle is at c = W / 2, so it is drawn at cx - W / 2 (whole pixels when ex is whole). Lit from our
 * left as she rounds: each slice a little brighter on its left edge, darker on its right.
 */
export function project(s, A, into) {
  const { w, h, img, hz } = s, B = s.beam || 0, a = A * D2R, sn = Math.sin(a), cs = Math.cos(a), asn = Math.abs(sn), acs = Math.abs(cs), t = Math.max(0.5, asn / 2);
  const W = 2 * Math.ceil((w * asn + B * acs) / 2 + 2) + (w & 1), n = W * h, o = into && into.W === W && into.h === h ? into : { W, h, data: new Uint8ClampedArray(n * 4), c: W / 2 };
  const d = o.data, u32 = o.u32 || (o.u32 = new Uint32Array(d.buffer, d.byteOffset, n)), src = new Uint32Array(img.buffer, img.byteOffset, w * h); u32.fill(0); o.A = A; o.work = 0;
  if (acs < 0.02) { const off = (W - w) / 2; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) u32[y * W + off + (sn < 0 ? w - 1 - x : x)] = src[y * w + x]; return o; }
  // The nearest slice first, and a pixel is painted once: what a nearer slice covers is never worked out for the far ones.
  // Every paint is opaque over whatever was there, so this is the same picture as far to near, without the work thrown away
  // (end on, most of her is behind something). Each paint has alpha, so "not painted yet" is a zero.
  // A hole is not painted, but it is remembered: what shows through it is the inside of her, so a slice seen through a hole
  // a few slices nearer is painted dark, not as the bright cut edge of her plating. Her scorch stays where it was, on her skin.
  const gap = o.gap || (o.gap = new Uint16Array(n)), deep = Math.round(8 * (s.scale || 1)); gap.fill(0);
  const dark = (c, u) => { const m = 0.2 - 0.07 * Math.abs(u); return 0xff000000 | (((((c >> 16) & 255) * m + 9) | 0) << 16) | (((((c >> 8) & 255) * m + 5) | 0) << 8) | (((c & 255) * m + 4) | 0); };
  let work = 0; for (let k = w - 1; k >= 0; k--) { const x = cs > 0 ? w - 1 - k : k, xc = W / 2 + (x + 0.5 - w / 2) * sn, kk = w - k;
    for (let y = 0; y < h; y++) { const p = y * w + x, c = src[p], row = y * W;
      if (!(c >>> 24)) { if (hz[p] > 0) { const hf = hz[p] * acs + t, x1 = Math.round(xc - hf), x2 = Math.max(x1 + 1, Math.round(xc + hf)); for (let q = x1; q < x2; q++) if (!u32[row + q]) gap[row + q] = kk; } continue; }
      const hf = hz[p] * acs + t, x1 = Math.round(xc - hf), x2 = Math.max(x1 + 1, Math.round(xc + hf)), thru = (q) => { const f = gap[row + q]; return f && kk - f <= deep; };
      if (x2 - x1 < 3) { for (let q = x1; q < x2; q++) if (!u32[row + q]) u32[row + q] = thru(q) ? dark(c, 0) : c; continue; }
      if (!u32[row + x1]) u32[row + x1] = thru(x1) ? dark(c, 1) : c; if (!u32[row + x2 - 1]) u32[row + x2 - 1] = thru(x2 - 1) ? dark(c, 1) : c;
      let q = x1 + 1; const qe = x2 - 1; while (q < qe && u32[row + q]) q++; if (q >= qe) continue; // all of it is behind something
      let ci = c; for (let j = Math.round(3 * acs); j > 0; j--) { const xi = x + (cs > 0 ? j : -j); if (xi >= 0 && xi < w && src[p + xi - x] >>> 24) { ci = src[p + xi - x]; break; } } // facing us she shows what is just inside her outline there,
      const r = ci & 255, g = (ci >> 8) & 255, b = (ci >> 16) & 255;
      for (; q < qe; q++) { if (u32[row + q]) continue; work++; const u = (q + 0.5 - xc) / hf; if (thru(q)) { u32[row + q] = dark(ci, u); continue; } const m = 1 - acs * (0.3 * u + 0.14 * u * u), R = Math.min(255, r * m), G = Math.min(255, g * m), Bl = Math.min(255, b * m); u32[row + q] = 0xff000000 | (Bl << 16) | (G << 8) | R; } } }
  o.work = work; // pixels shaded: never more than she has (test/perf.test.mjs)
  return o;
}

/** Get her ready to be seen from anywhere, once, after buildShip: her beam B, how thick she is at every side pixel (hz), and
 *  where her turrets sit across the beam. part: the build's part map. */
export function prepEnds(s, part) {
  s.beam = Math.max(12, Math.round(s.h * 0.6)); hzOf(s, part); s.hull = new Uint8Array(s.w * s.h); for (let p = 0; p < s.hull.length; p++) s.hull[p] = !part || part[p] === 1 ? 1 : 0; // hull: where she is hull and not what is built on it
  const by = {}; for (const q of s.turrets) { const n = (by[q.side] = (by[q.side] | 0) + 1) - 1; q.z = s.beam / 2 + ((n % 3) - 1) * s.beam * 0.28; } // counted per side as buildShip names them ("top", "bot")
}
/** How thick she is across the beam at every side pixel (s.hz, half widths): her hull is round in section and tapers with her
 *  outline, so a nose that comes to a point from the side comes to a point from ahead too; superstructure and pods are
 *  narrower than the hull under them, fins and masts are blades. part: the build's part map (1 hull, 2 block, 3 fin, 4 bell, 5 cargo). */
function hzOf(s, part) { const { w, h } = s, B = s.beam, hz = (s.hz = new Float32Array(w * h)), A = new Int16Array(w).fill(-1), Z = new Int16Array(w).fill(-1), orig = (p) => s.plate0[p] || s.inner[p] || s.frame[p];
  let maxHr = 1; for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) { const p = y * w + x; if (orig(p) && (!part || part[p] === 1)) { if (A[x] < 0) A[x] = y; Z[x] = y; } } if (A[x] >= 0) maxHr = Math.max(maxHr, (Z[x] - A[x] + 1) / 2); }
  const K = B / 2 / maxHr, round = (y, a, b) => { const hr = (b - a + 1) / 2, t = (y + 0.5 - (a + b + 1) / 2) / hr; return Math.max(1.5, K * hr * Math.sqrt(Math.max(0, 1 - t * t))); };
  for (let x = 0; x < w; x++) { const hull = A[x] >= 0, hrc = hull ? (Z[x] - A[x] + 1) / 2 : maxHr * 0.5;
    for (let y = 0; y < h; y++) { const p = y * w + x; if (!orig(p)) continue; const pt = part ? part[p] : 1;
      if (hull && y >= A[x] && y <= Z[x] && (pt === 1 || !part)) { hz[p] = round(y, A[x], Z[x]); continue; }
      if (pt === 3) { hz[p] = 1.2; continue; }
      if (pt === 2 || pt === 5) { hz[p] = Math.max(2, 0.5 * K * hrc); continue; }
      let a = y, b = y; while (a > 0 && orig(p - (y - a + 1) * w) && !(hull && a - 1 >= A[x] && a - 1 <= Z[x])) a--; while (b < h - 1 && orig(p + (b - y + 1) * w) && !(hull && b + 1 >= A[x] && b + 1 <= Z[x])) b++; hz[p] = round(y, a, b); } } // a bell, or anything else: round over its own run
}
