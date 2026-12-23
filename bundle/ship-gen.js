// ship-gen (github.com/pradvan/ship-gen): copy this file into a game, do not edit it there
var ShipGen = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    BIG_ROOMS: () => BIG_ROOMS,
    BLAST_RADII: () => BLAST_RADII,
    BLOW: () => BLOW,
    BOOM: () => BOOM,
    BREACH_AFTER: () => BREACH_AFTER,
    BUILDINGS: () => BUILDINGS,
    CAPITALS: () => CAPITALS,
    COCKPIT: () => COCKPIT,
    COCKPITS: () => COCKPITS2,
    COCKPIT_PAINT: () => COCKPIT_PAINT,
    CUTS: () => CUTS,
    DESTROYED_AT: () => DESTROYED_AT,
    FACTIONS: () => FACTIONS2,
    FACTION_ALIAS: () => FACTION_ALIAS2,
    FIRE_CHANCE: () => FIRE_CHANCE,
    FIXTURES: () => FIXTURES,
    GLASS: () => GLASS2,
    GROUND: () => GROUND,
    GUN_HIT: () => GUN_HIT,
    HITS: () => HITS,
    HULLS: () => HULLS,
    HULL_OF: () => HULL_OF,
    LIVERIES: () => LIVERIES2,
    MAPS: () => MAPS,
    MAX_BLASTS: () => MAX_BLASTS,
    PLACES: () => PLACES,
    POP_EVERY: () => POP_EVERY,
    POP_GAP: () => POP_GAP,
    PX_PER_M: () => PX_PER_M,
    ROLES: () => ROLES,
    ROOMS: () => ROOMS2,
    ROOM_BLAST: () => ROOM_BLAST,
    ROUNDS: () => ROUNDS,
    SHIP_COCKPITS: () => SHIP_COCKPITS,
    SHIP_IDS: () => SHIP_IDS,
    SHIP_PAINT: () => SHIP_PAINT,
    SHIP_TYPES: () => SHIP_TYPES,
    TYPES: () => TYPES,
    TYPE_COCKPITS: () => TYPE_COCKPITS,
    UNIVERSE: () => UNIVERSE,
    UNIVERSE_VERSION: () => VERSION,
    VEHICLES: () => VEHICLES,
    addressOf: () => addressOf,
    anyWorks: () => anyWorks,
    blast: () => blast,
    blowRoom: () => blowRoom,
    breach: () => breach,
    buildShip: () => buildShip,
    buildVehicle: () => buildVehicle,
    cabinPaint: () => cabinPaint,
    canFire: () => canFire,
    canMove: () => canMove,
    checkModel: () => checkModel,
    cookOff: () => cookOff,
    cool: () => cool,
    createFx: () => createFx,
    decksIn: () => decksIn,
    destroyed: () => destroyed,
    endOf: () => endOf,
    entryOf: () => entryOf,
    factionId: () => factionId,
    factionOf: () => factionOf,
    hitTurrets: () => hitTurrets,
    hullLeft: () => hullLeft,
    ignite: () => ignite,
    land: () => land,
    makeView: () => makeView,
    modelOf: () => modelOf,
    mulberry: () => mulberry2,
    paint: () => paint,
    paintId: () => paintId,
    parseAddress: () => parseAddress,
    peel: () => peel,
    placesOf: () => placesOf,
    prepEnds: () => prepEnds,
    project: () => project,
    punch: () => punch,
    regionOf: () => regionOf,
    roomAs: () => roomAs,
    roomAt: () => roomAt,
    roomBlast: () => roomBlast,
    roomsOf: () => roomsOf,
    seedOf: () => seedOf,
    shed: () => shed,
    shipOf: () => shipOf,
    small: () => small,
    smoothSec: () => smoothSec,
    solidAt: () => solidAt,
    stepDamage: () => stepDamage,
    strike: () => strike,
    strip: () => strip,
    suited: () => suited,
    tickRooms: () => tickRooms,
    upper: () => upper,
    whereIs: () => whereIs,
    works: () => works
  });

  // src/view.js
  var D2R = Math.PI / 180;
  function makeView(s, A, ex, ey) {
    const w = s.w, h = s.h, B = s.beam || 0, a = A * D2R, sn = Math.sin(a), cs = Math.cos(a), asn = Math.abs(sn), acs = Math.abs(cs), cx = ex + w / 2, hz = s.hz;
    const total = w * asn + B * acs, x0 = cx - total / 2, flip = sn < 0, sideW = asn > 0.2 ? Math.round(w * asn) : 0, t = Math.max(0.5, asn / 2);
    const X = (x, zc) => cx + (x - w / 2) * sn + zc * cs;
    const half = (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y);
      return hz && xi >= 0 && yi >= 0 && xi < w && yi < h ? hz[yi * w + xi] : 0;
    };
    const v = {
      s,
      A,
      flip,
      sideW,
      endW: 0,
      end: null,
      x0,
      y0: ey,
      ex,
      ey,
      sideX: x0,
      cx,
      sn,
      cs,
      w,
      h,
      B,
      total,
      /** A point of her side picture (ship pixels) to the plane; z: how far across her beam (0 to B, default her centre line), kept inside her there. */
      at(x, y, z) {
        const hw = z == null ? 0 : half(x, y);
        return [X(x, z == null ? 0 : Math.max(-hw, Math.min(hw, z - B / 2))), ey + y];
      },
      /** The plane x of side column x, on her centre line. */
      sx(x) {
        return X(x, 0);
      },
      /** A plane point to her own pixels: { face: "side", x, y }, the nearest slice of her drawn there. Off her, the point carried on along her length. */
      toLocal(px, py) {
        const y = py - ey, yi = Math.floor(y), geo = asn > 0.15 ? (px - cx) / sn + w / 2 : (px - cx) * cs < 0 ? -2 : w + 1;
        if (acs < 0.02 || !hz || yi < 0 || yi >= h) return { face: "side", x: geo, y };
        const W = 2 * Math.ceil(total / 2 + 2) + (w & 1), q = Math.floor(px - (cx - W / 2)), img = s.img;
        for (let k = 0; k < w; k++) {
          const x = cs > 0 ? k : w - 1 - k, p = yi * w + x;
          if (!img[p * 4 + 3]) continue;
          const xc = W / 2 + (x + 0.5 - w / 2) * sn, hf = hz[p] * acs + t, x1 = Math.round(xc - hf);
          if (q >= x1 && q < Math.max(x1 + 1, Math.round(xc + hf))) return { face: "side", x: x + 0.5, y };
        }
        return { face: "side", x: geo, y };
      },
      /** The reverse of toLocal. */
      toPlane(face, x, y) {
        return [X(x, 0), ey + y];
      }
    };
    return v;
  }
  function project(s, A, into) {
    const { w, h, img, hz } = s, B = s.beam || 0, a = A * D2R, sn = Math.sin(a), cs = Math.cos(a), asn = Math.abs(sn), acs = Math.abs(cs), t = Math.max(0.5, asn / 2);
    const W = 2 * Math.ceil((w * asn + B * acs) / 2 + 2) + (w & 1), n = W * h, o = into && into.W === W && into.h === h ? into : { W, h, data: new Uint8ClampedArray(n * 4), c: W / 2 };
    const d = o.data, u32 = o.u32 || (o.u32 = new Uint32Array(d.buffer, d.byteOffset, n)), src = new Uint32Array(img.buffer, img.byteOffset, w * h);
    u32.fill(0);
    o.A = A;
    o.work = 0;
    if (acs < 0.02) {
      const off = (W - w) / 2;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) u32[y * W + off + (sn < 0 ? w - 1 - x : x)] = src[y * w + x];
      return o;
    }
    const gap = o.gap || (o.gap = new Uint16Array(n)), deep = Math.round(8 * (s.scale || 1));
    gap.fill(0);
    const dark = (c, u) => {
      const m = 0.2 - 0.07 * Math.abs(u);
      return 4278190080 | ((c >> 16 & 255) * m + 9 | 0) << 16 | ((c >> 8 & 255) * m + 5 | 0) << 8 | ((c & 255) * m + 4 | 0);
    };
    let work = 0;
    for (let k = w - 1; k >= 0; k--) {
      const x = cs > 0 ? w - 1 - k : k, xc = W / 2 + (x + 0.5 - w / 2) * sn, kk = w - k;
      for (let y = 0; y < h; y++) {
        const p = y * w + x, c = src[p], row = y * W;
        if (!(c >>> 24)) {
          if (hz[p] > 0) {
            const hf2 = hz[p] * acs + t, x12 = Math.round(xc - hf2), x22 = Math.max(x12 + 1, Math.round(xc + hf2));
            for (let q2 = x12; q2 < x22; q2++) if (!u32[row + q2]) gap[row + q2] = kk;
          }
          continue;
        }
        const hf = hz[p] * acs + t, x1 = Math.round(xc - hf), x2 = Math.max(x1 + 1, Math.round(xc + hf)), thru = (q2) => {
          const f = gap[row + q2];
          return f && kk - f <= deep;
        };
        if (x2 - x1 < 3) {
          for (let q2 = x1; q2 < x2; q2++) if (!u32[row + q2]) u32[row + q2] = thru(q2) ? dark(c, 0) : c;
          continue;
        }
        if (!u32[row + x1]) u32[row + x1] = thru(x1) ? dark(c, 1) : c;
        if (!u32[row + x2 - 1]) u32[row + x2 - 1] = thru(x2 - 1) ? dark(c, 1) : c;
        let q = x1 + 1;
        const qe = x2 - 1;
        while (q < qe && u32[row + q]) q++;
        if (q >= qe) continue;
        let ci = c;
        for (let j = Math.round(3 * acs); j > 0; j--) {
          const xi = x + (cs > 0 ? j : -j);
          if (xi >= 0 && xi < w && src[p + xi - x] >>> 24) {
            ci = src[p + xi - x];
            break;
          }
        }
        const r = ci & 255, g = ci >> 8 & 255, b = ci >> 16 & 255;
        for (; q < qe; q++) {
          if (u32[row + q]) continue;
          work++;
          const u = (q + 0.5 - xc) / hf;
          if (thru(q)) {
            u32[row + q] = dark(ci, u);
            continue;
          }
          const m = 1 - acs * (0.3 * u + 0.14 * u * u), R = Math.min(255, r * m), G = Math.min(255, g * m), Bl = Math.min(255, b * m);
          u32[row + q] = 4278190080 | Bl << 16 | G << 8 | R;
        }
      }
    }
    o.work = work;
    return o;
  }
  function prepEnds(s, part) {
    s.beam = Math.max(12, Math.round(s.h * 0.6));
    hzOf(s, part);
    const by = {};
    for (const q of s.turrets) {
      const n = (by[q.side] = (by[q.side] | 0) + 1) - 1;
      q.z = s.beam / 2 + (n % 3 - 1) * s.beam * 0.28;
    }
  }
  function hzOf(s, part) {
    const { w, h } = s, B = s.beam, hz = s.hz = new Float32Array(w * h), A = new Int16Array(w).fill(-1), Z = new Int16Array(w).fill(-1), orig = (p) => s.plate0[p] || s.inner[p] || s.frame[p];
    let maxHr = 1;
    for (let x = 0; x < w; x++) {
      for (let y = 0; y < h; y++) {
        const p = y * w + x;
        if (orig(p) && (!part || part[p] === 1)) {
          if (A[x] < 0) A[x] = y;
          Z[x] = y;
        }
      }
      if (A[x] >= 0) maxHr = Math.max(maxHr, (Z[x] - A[x] + 1) / 2);
    }
    const K = B / 2 / maxHr, round = (y, a, b) => {
      const hr = (b - a + 1) / 2, t = (y + 0.5 - (a + b + 1) / 2) / hr;
      return Math.max(1.5, K * hr * Math.sqrt(Math.max(0, 1 - t * t)));
    };
    for (let x = 0; x < w; x++) {
      const hull = A[x] >= 0, hrc = hull ? (Z[x] - A[x] + 1) / 2 : maxHr * 0.5;
      for (let y = 0; y < h; y++) {
        const p = y * w + x;
        if (!orig(p)) continue;
        const pt = part ? part[p] : 1;
        if (hull && y >= A[x] && y <= Z[x] && (pt === 1 || !part)) {
          hz[p] = round(y, A[x], Z[x]);
          continue;
        }
        if (pt === 3) {
          hz[p] = 1.2;
          continue;
        }
        if (pt === 2 || pt === 5) {
          hz[p] = Math.max(2, 0.5 * K * hrc);
          continue;
        }
        let a = y, b = y;
        while (a > 0 && orig(p - (y - a + 1) * w) && !(hull && a - 1 >= A[x] && a - 1 <= Z[x])) a--;
        while (b < h - 1 && orig(p + (b - y + 1) * w) && !(hull && b + 1 >= A[x] && b + 1 <= Z[x])) b++;
        hz[p] = round(y, a, b);
      }
    }
  }

  // src/universe.mjs
  var VERSION = 15;
  var FACTIONS = {
    settlers: { name: "Settlers", short: "SET", colour: "#6ecf7a", emblem: "shield and sprout", mark: "leaf", motto: "WE CAME TO BUILD. WE STAY TO KEEP IT.", home: "Settlers Home", family: "round", glass: "bubble", door: "plug" },
    corp: { name: "Corp", short: "CORP", colour: "#3d8fd4", emblem: "hexagon and chevrons", mark: "rank", motto: "EVERY SECTOR IS AN ASSET.", home: "Corp Home", family: "straight", glass: "raked", door: "blast" },
    pirates: { name: "Pirates", short: "PIR", colour: "#c83a48", emblem: "triangle and skull", mark: "sash", motto: "TAKE WHAT FLIES. BURN WHAT DOES NOT.", home: "Pirates Home", family: "round", glass: "bands", door: "iris" },
    cult: { name: "Cult", short: "CULT", colour: "#8a4ec8", emblem: "triangle and eye", mark: "medallion", motto: "THE GATE WATCHES. WE ANSWER.", home: "Cult Home", family: "round", glass: "slit", door: "iris" },
    nomads: { name: "Nomads", short: "NOM", colour: "#d4893a", emblem: "diamond and compass star", mark: "wrap", motto: "NO HOME BUT THE WAY.", home: "Nomads Home", family: "straight", glass: "bomber", door: "blast" },
    independent: { name: "Mercenaries", short: "MERC", colour: "#7a8490", emblem: "square and crossed blades", mark: "patch", motto: "FREEPORT IS OURS. THE REST IS PAY.", home: "Freeport", family: "straight", glass: "plain", door: "double" }
  };
  var FACTION_ALIAS = { merc: "independent", mercenaries: "independent" };
  var LIVERIES = {
    police: { name: "Police", short: "POL", colour: "#1e5aff", base: "corp" }
  };
  var ROLES = { trade: "Merchant", war: "Warship", law: "Patrol" };
  var GLASS = ["bubble", "raked", "plain", "bands", "slit", "bomber", "wrap"];
  var DOORS = ["plug", "blast", "iris", "double", "hinged"];
  var FAMILIES = ["round", "straight"];
  var TRIMS = ["civilian", "utility", "military", "luxury"];
  var ROOMS = {
    bridge: { name: "Bridge", label: "BRIDGE", crewed: true },
    reactor: { name: "Reactor", label: "REACTOR", crewed: false },
    engine: { name: "Engine", label: "ENGINE", crewed: false },
    weapons: { name: "Weapons", label: "GUNS", crewed: true },
    fuel: { name: "Fuel", label: "FUEL", crewed: false },
    cargo: { name: "Cargo", label: "CARGO", crewed: false },
    crew: { name: "Crew", label: "CREW", crewed: true }
  };
  var COCKPITS = {
    cockpit1: { craft: "ship", name: "PC-17", type: "Patrol Craft", trim: "civilian", hull: "civix", len: 17.7, family: "round", glass: "bubble", door: "plug", ink: "#ffb030", role: "war", maker: "settlers", field: ["settlers", "independent"] },
    cockpit6: { craft: "ship", name: "DE-32", type: "Destroyer Escort", trim: "utility", hull: "takoma", len: 32.3, family: "straight", glass: "bomber", door: "blast", ink: "#3cdc64", role: "war", maker: "nomads", field: ["nomads", "settlers"] },
    cockpit4: { craft: "ship", name: "FF-37", type: "Frigate", trim: "military", hull: "silvrado", len: 37.4, family: "round", glass: "bands", door: "iris", ink: "#ff5040", role: "war", maker: "pirates", field: ["pirates", "cult"] },
    cockpit5: { craft: "ship", name: "PG-27", type: "Patrol Gunboat", trim: "luxury", hull: "aurum", len: 27.4, family: "straight", glass: "raked", door: "double", ink: "#ffd890", role: "war", maker: "corp", field: ["corp", "independent"] },
    car: { craft: "car", name: "HC-5", type: "Hardtop Cruiser", trim: "civilian", hull: "hardtop", len: 5.4, family: "round", glass: "wrap", door: "hinged", ink: "#22b0a4", role: "trade", maker: "settlers", field: ["settlers", "independent"] }
  };
  var SHIP_TYPES = {
    shuttle: { name: "Shuttle", len: 8, role: "trade", maker: "settlers", field: ["settlers", "independent"] },
    courier: { name: "Courier", len: 10, role: "trade", maker: "nomads", field: ["nomads", "independent"] },
    tug: { name: "Tug", len: 13, role: "trade", maker: "pirates", field: ["pirates", "nomads"] },
    fighter: { name: "Fighter", len: 15, role: "war", maker: "pirates", field: ["pirates", "cult", "corp"] },
    cutter: { name: "Cutter", len: 15, role: "law", maker: "corp", field: ["corp"], livery: "police" },
    interceptor: { name: "Interceptor", len: 19, role: "law", maker: "corp", field: ["corp"], livery: "police" },
    hauler: { name: "Hauler", len: 20, role: "trade", maker: "pirates", field: ["pirates", "nomads", "settlers"] },
    gunship: { name: "Gunship", len: 21, role: "war", maker: "pirates", field: ["pirates", "corp", "cult"] },
    freighter: { name: "Freighter", len: 26, role: "trade", maker: "nomads", field: ["nomads", "settlers"] },
    corvette: { name: "Corvette", len: 27, role: "war", maker: "corp", field: ["corp", "cult"] },
    destroyer: { name: "Destroyer", len: 30, role: "war", maker: "corp", field: ["corp", "cult"] },
    tanker: { name: "Tanker", len: 30, role: "trade", maker: "nomads", field: ["nomads", "corp"] },
    bulker: { name: "Bulker", len: 33, role: "trade", maker: "settlers", field: ["settlers", "nomads"] },
    frigate: { name: "Frigate", len: 35, role: "war", maker: "corp", field: ["corp", "cult"] },
    cruiser: { name: "Cruiser", len: 42, role: "war", maker: "cult", field: ["cult", "corp"] }
  };
  var COCKPIT_PAINT = {
    cockpit1: {
      hull: ["#0a0706", "#140e0c", "#1e1512", "#2a1d19", "#382722", "#48332c", "#5e443a"],
      frame: ["#13080d", "#2e1510", "#47221a", "#79463b", "#9f5f4d", "#c49186", "#ecc8b8"],
      steel: ["#120f10", "#221d1f", "#3a3336", "#5b5256", "#7a7173", "#9c9596", "#d4cfd0"],
      accent: ["#1a0e08", "#c8782c", "#f0b070"],
      face: "#0c0a0b"
    },
    cockpit6: {
      hull: ["#06070b", "#0d0f15", "#14171f", "#1c202b", "#262b38", "#323848", "#434a5e"],
      frame: ["#0b0d14", "#1e2638", "#34405a", "#4a5a7c", "#5c6d91", "#8494b6", "#c4cfe6"],
      steel: ["#0c0c0c", "#1c1c1c", "#2e2e2e", "#434343", "#5b5b5b", "#737373", "#9c9596"],
      accent: ["#1a1206", "#d89a1c", "#f2c040"],
      face: "#0a0c0a"
    },
    cockpit4: {
      hull: ["#050506", "#0b090a", "#111112", "#191a1b", "#212121", "#2c2a29", "#3a3634"],
      frame: ["#0b090a", "#2a201c", "#56443b", "#6f5951", "#816962", "#98857b", "#c9b9ad"],
      steel: ["#0d0d0d", "#1e1e1e", "#2f2f2f", "#444444", "#585858", "#716865", "#9a9290"],
      accent: ["#140606", "#b8281c", "#e85040"],
      face: "#080606"
    },
    cockpit5: {
      hull: ["#05060a", "#0a0c13", "#10131c", "#171b26", "#1f2532", "#2a3140", "#384154"],
      frame: ["#0a0c10", "#1c2228", "#2e3842", "#46525e", "#5e6c78", "#8a98a4", "#cfd8de"],
      steel: ["#140f06", "#2c210c", "#4e3a14", "#7a5a1e", "#a8822c", "#d4ac48", "#f4dc90"],
      accent: ["#140f06", "#a8822c", "#f4dc90"],
      face: "#d8ccaa"
    },
    car: {
      hull: ["#071615", "#0d2624", "#163a37", "#20524c", "#2e6c63", "#44897d", "#68aa9b"],
      frame: ["#121418", "#2a2e36", "#4c535e", "#7a828e", "#a6aeb8", "#d2d8de", "#f4f6f8"],
      steel: ["#24272c", "#3a3e44", "#52575e", "#6c7178", "#868b92", "#a2a6ac", "#c0c3c7"],
      accent: ["#2a0808", "#c02428", "#ff9480"],
      face: "#050c06"
    }
  };
  var SHIP_PAINT = {
    settlers: { plating: ["#0d130f", "#1b281e", "#2f4233", "#4a634d", "#6d8a6c", "#9cb894", "#d8e8cc"], trim: ["#3d2a0c", "#d08a2a", "#ffd07a"], lamp: "#fff2b0" },
    corp: { plating: ["#0a0e1a", "#161f33", "#24324e", "#394e70", "#587398", "#86a2c0", "#c8dcea"], trim: ["#6a2a14", "#c8541e", "#ffa050"], lamp: "#ffe9a8" },
    pirates: { plating: ["#140b0e", "#2b1517", "#4a211c", "#6e3324", "#965032", "#c07a4c", "#eab884"], trim: ["#3a3a30", "#8a8a70", "#e8e4c0"], lamp: "#7dffd8" },
    cult: { plating: ["#08070d", "#13111b", "#201d2c", "#322e42", "#4b465e", "#6f6a84", "#a29eb4"], trim: ["#5a0f1c", "#b01e2c", "#ff5a48"], lamp: "#ff8a6a" },
    nomads: { plating: ["#12100a", "#272213", "#433a1f", "#655a2e", "#8c7f44", "#b6a868", "#e6da9c"], trim: ["#17404a", "#2e7a84", "#7fd4d0"], lamp: "#ffd98a" },
    independent: { plating: ["#0b0c0e", "#17191d", "#272b31", "#3b4048", "#555c66", "#7b838e", "#b3bac2"], trim: ["#3a2e08", "#c8a020", "#f4dc6a"], lamp: "#fff2b0" },
    police: { plating: ["#0a0e16", "#1a2230", "#39465a", "#7e8ea2", "#c2ccd6", "#e6ecf2", "#ffffff"], trim: ["#0c2a8a", "#1e5aff", "#8ab4ff"], lamp: "#fff2b0" }
  };
  var TYPE_COCKPITS = {
    shuttle: { after: "Minibus", trim: "civilian", ink: "#ffb84a", tint: null },
    courier: { after: "Bush plane", trim: "utility", ink: "#7fe0a0", tint: null },
    tug: { after: "Harbour tug", trim: "utility", ink: "#ff9a3c", tint: null },
    fighter: { after: "Birdcage fighter", trim: "military", ink: "#ff5040", tint: ["#5a1418", 0.3] },
    cutter: { after: "Police helicopter", trim: "utility", ink: "#6ab8ff", tint: null },
    interceptor: { after: "Jet fighter", trim: "military", ink: "#8ad0ff", tint: ["#9ab0d0", 0.25] },
    hauler: { after: "Cab-over truck", trim: "utility", ink: "#ffc040", tint: ["#a8641c", 0.3] },
    gunship: { after: "Attack helicopter", trim: "military", ink: "#9ad84a", tint: ["#2a2c22", 0.5] },
    freighter: { after: "Cargo plane", trim: "utility", ink: "#e8c860", tint: ["#b0541c", 0.3] },
    corvette: { after: "Patrol boat", trim: "military", ink: "#5ad0e0", tint: null },
    destroyer: { after: "High speed train", trim: "military", ink: "#ff7a40", tint: ["#8a94a0", 0.4] },
    tanker: { after: "Supertanker", trim: "utility", ink: "#b8e060", tint: ["#4a6a3a", 0.3] },
    bulker: { after: "Combine harvester", trim: "civilian", ink: "#f0d040", tint: ["#c8a020", 0.3] },
    frigate: { after: "Airliner", trim: "luxury", ink: "#70d8c8", tint: ["#141c40", 0.35] },
    cruiser: { after: "Battleship", trim: "military", ink: "#c890ff", tint: null }
  };
  var CABIN_STEEL = ["#0d0d0d", "#1e1e1e", "#2f2f2f", "#444444", "#5b5b5b", "#737373", "#9c9596"];
  var CABIN_FACE = "#0a0c0a";
  function paintId(type, side) {
    const t = SHIP_TYPES[type];
    if (!t) return null;
    const f = factionId(side) || (side === "police" ? "police" : t.maker);
    if (f === "police") return "police";
    return t.livery && f === t.maker ? t.livery : f;
  }
  function cabinPaint(type, side) {
    const id = paintId(type, side);
    if (!id) return null;
    const rgb2 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const mix = (a, b, t) => "#" + rgb2(a).map((v, i) => Math.round(v + (rgb2(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
    const p = SHIP_PAINT[id], tint = TYPE_COCKPITS[type].tint, walls = SHIP_PAINT[LIVERIES[id] ? LIVERIES[id].base : id].plating;
    const d = walls.map((c) => tint ? mix(c, mix(tint[0], "#000000", 0.6), tint[1] * 0.4) : c);
    return {
      hull: [mix(d[0], "#000000", 0.45), d[0], mix(d[0], d[1], 0.5), d[1], mix(d[1], d[2], 0.5), d[2], mix(d[2], d[3], 0.6)],
      frame: tint ? p.plating.map((c) => mix(c, tint[0], tint[1])) : [...p.plating],
      steel: [...CABIN_STEEL],
      accent: [...p.trim],
      face: CABIN_FACE
    };
  }
  var SHIP_COCKPITS = Object.keys(COCKPITS).filter((id) => COCKPITS[id].craft === "ship");
  var SHIP_IDS = [...Object.keys(SHIP_TYPES), ...SHIP_COCKPITS];
  var UNIVERSES = {
    home: { name: "Home", about: "Six sides, one lane, and a war whose sectors change hands every week." },
    tidewar: { name: "Tidewar", about: "A world of coasts and fleets." },
    crush: { name: "Crush Depth", about: "A sea war, on the water and under it." }
  };
  var GALAXIES = {
    front: { name: "The Front", universe: "home", zone: "contested", at: [0.63, 0.43] },
    crossing: { name: "The Crossing", universe: "home", zone: "contested", at: [0.385, 0.25] },
    homestead: { name: "The Homestead", universe: "home", zone: "safe", at: [0.87, 0.24] },
    drift: { name: "The Drift", universe: "home", zone: "safe", at: [0.85, 0.7] },
    shoals: { name: "The Red Shoals", universe: "home", zone: "lawless", at: [0.14, 0.24] },
    coasts: { name: "The Coasts", universe: "tidewar", zone: "contested", at: [0.5, 0.5] },
    deepwater: { name: "Deep Water", universe: "crush", zone: "contested", at: [0.5, 0.5] }
  };
  var SYSTEMS = {
    sixnames: { name: "Six Names", galaxy: "front", at: [0.27, 0.1] },
    lantern: { name: "Lantern", galaxy: "crossing", at: [0.22, 0.2] },
    milenine: { name: "Mile Nine", galaxy: "homestead", at: [0.04, 0.12] },
    ochre: { name: "Ochre", galaxy: "drift", at: [0.38, 0.42] },
    hesper: { name: "Hesper", galaxy: "drift", at: [-0.32, -0.34] },
    stormlight: { name: "Stormlight", galaxy: "shoals", at: [0.3, -0.24] },
    lastberth: { name: "Last Berth", galaxy: "front", at: [-0.44, 0.02] },
    pilotlight: { name: "Pilot Light", galaxy: "crossing", at: [-0.44, 0.34] },
    gravel: { name: "Gravel", galaxy: "drift", at: [0.28, -0.42] },
    fleetwater: { name: "Fleetwater", galaxy: "coasts", at: [0, 0] },
    homewaters: { name: "Home Waters", galaxy: "deepwater", at: [0, 0] }
  };
  var LINKS = [
    ["lantern", "sixnames"],
    ["lantern", "stormlight"],
    ["sixnames", "milenine"],
    ["sixnames", "stormlight"],
    ["sixnames", "ochre"],
    ["milenine", "hesper"],
    ["ochre", "hesper"],
    ["sixnames", "lastberth"],
    ["lantern", "pilotlight"],
    ["ochre", "gravel"],
    ["hesper", "gravel"]
  ];
  var WORMHOLES = {
    tidewar: { from: "stormlight", to: "fleetwater" },
    crush: { from: "sixnames", to: "homewaters" }
  };
  var PLACE_KINDS = ["region", "station", "planet", "deck"];
  var PLACES = {
    // the regions of space
    deep: { name: "Open Space", kind: "region", in: null, owner: null, about: "Empty space between the lanes." },
    lane: { name: "Shipping Lane", kind: "region", in: null, system: "milenine", owner: null, about: "Traffic, advertising boards and the law." },
    belt: { name: "Asteroid Belt", kind: "region", in: null, system: "gravel", owner: null, about: "Rock and ore, and the mines cut into it." },
    yard: { name: "Scrapyard", kind: "region", in: null, system: "lastberth", owner: null, about: "Dead ships waiting for the breakers." },
    depot: { name: "Fuel Depot", kind: "region", in: null, system: "pilotlight", owner: null, about: "Tank farms adrift: one spark sets off the lot." },
    field: { name: "Minefield", kind: "region", in: null, system: "milenine", owner: null, about: "Mines left over from an old war." },
    // the station and the planets
    freeport: { name: "Freeport", kind: "station", in: "lane", system: "lantern", owner: "independent", about: "The mercenaries' port on the lane, open to anyone who pays the berth." },
    dust: { name: "Dust", kind: "planet", in: null, system: "ochre", owner: null, about: "A desert world of ore camps under a hard sun." },
    frost: { name: "Frost", kind: "planet", in: null, system: "milenine", owner: null, about: "An ice world: stations in the polar dusk." },
    tide: { name: "Tide", kind: "planet", in: null, system: "stormlight", owner: null, about: "A storm-wrapped sea world of islands: six fleets in orbit, the war fought below (Landfall)." },
    cinder: { name: "Cinder", kind: "planet", in: null, system: "hesper", owner: null, about: "A lava world close to its star: foundries on black rock, beside rivers of fire." },
    verdance: { name: "Verdance", kind: "planet", in: null, system: "hesper", owner: null, about: "A garden world of farms and fens, and the water the Reach drinks." },
    // the decks: aboard Freeport
    hangar: { name: "Hangar Bay", kind: "deck", in: "freeport", owner: null, about: "Freeport's dock, where every ship is boarded." },
    arrivals: { name: "Arrivals Hall", kind: "deck", in: "freeport", owner: null, about: "Freeport's passenger hall." },
    admin: { name: "Admin Deck", kind: "deck", in: "freeport", owner: null, about: "Freeport's offices, over the long drop." },
    brig: { name: "The Brig", kind: "deck", in: "freeport", owner: null, about: "Freeport's cells." },
    cantina: { name: "The Cantina", kind: "deck", in: "freeport", owner: null, about: "Freeport's bar, where all six sides drink." },
    // the decks: out in the regions
    boarding: { name: "Boarding Action", kind: "deck", in: "lane", owner: null, ships: ["cockpit4", "cockpit6"], about: "Two ships alongside in the lane, joined by airlock tubes." },
    shipbreakers: { name: "Shipbreakers", kind: "deck", in: "yard", owner: null, about: "A hulk in the scrapyard, half stripped." },
    tankfarm: { name: "Tank Farm", kind: "deck", in: "depot", owner: null, about: "The tank deck of a fuel depot." },
    rockmine: { name: "Rock Mine", kind: "deck", in: "belt", owner: null, about: "A mine cut into a rock of the belt." },
    // the decks: on the planets
    dustworks: { name: "Dustworks", kind: "deck", in: "dust", owner: null, about: "A mining camp on Dust." },
    icestation: { name: "Ice Station", kind: "deck", in: "frost", owner: null, about: "A station on Frost." },
    breakwater: { name: "Breakwater", kind: "deck", in: "tide", owner: null, about: "A landing camp on an island of Tide, behind its sea wall." },
    foundry: { name: "Foundry", kind: "deck", in: "cinder", owner: null, about: "A foundry on Cinder, cast beside a river of fire." },
    greenwater: { name: "Greenwater", kind: "deck", in: "verdance", owner: null, about: "A water works in the fens of Verdance." }
  };
  var WORLD_TYPES = ["temperate", "gas_giant", "rocky", "water", "desert", "ice", "jungle", "toxic", "volcanic", "swamp", "tundra", "savanna", "ash"];
  var AIRS = ["none", "rain", "snow", "sand", "toxic_rain", "dust", "embers", "spores"];
  var TECHS = {
    1: { id: "frontier", name: "Frontier", about: "Built of what was to hand: brick, timber and sheet, lanterns, wheels on dirt." },
    2: { id: "settled", name: "Settled", about: "A working town: concrete and steel, street lamps, satellites overhead, ground cars that hover." },
    3: { id: "high", name: "High", about: "Glass and light: lit towers, flying traffic, signs that never go dark." }
  };
  var TRADES = ["market", "repair", "cantina", "clonelab", "spaceport", "arena", "bountyboard", "hairsalon", "accessories", "casino", "droneparlour", "recruiting", "school"];
  var SETTLEMENTS = {
    settlement: { size: 1, name: "Settlement", about: "A few huts and a landing mark. Open sky all round.", trades: /* @__PURE__ */ TRADES.slice(0, 3) },
    village: { size: 2, name: "Village", about: "One street of low houses and a mast or two.", trades: /* @__PURE__ */ TRADES.slice(0, 5) },
    town: { size: 3, name: "Town", about: "A few streets, some of it three floors high.", trades: /* @__PURE__ */ TRADES.slice(0, 7) },
    city: { size: 4, name: "City", about: "Blocks behind the shops and a cluster of towers.", trades: /* @__PURE__ */ TRADES.slice(0, 13) },
    metropolis: { size: 5, name: "Metropolis", about: "Towers in every direction, taller than the view from the street.", trades: /* @__PURE__ */ TRADES.slice(0, 13) },
    megacity: { size: 6, name: "Megacity", about: "Towers on towers, joined by bridges; the sky is a strip between them.", trades: /* @__PURE__ */ TRADES.slice(0, 13) },
    hive: { size: 7, name: "Hive", about: "One building from horizon to horizon. Nobody alive has seen its ground.", trades: /* @__PURE__ */ TRADES.slice(0, 13) }
  };
  var WILDLIFE = {
    barren: { level: 0, name: "Barren", about: "Nothing grows and nothing flies. Rock, ice or ash." },
    sparse: { level: 1, name: "Sparse", about: "A plant here and there, and a bird now and then." },
    patchy: { level: 2, name: "Patchy", about: "Stands of growth with open ground between, and birds over them." },
    lush: { level: 3, name: "Lush", about: "Green most of the way across; flocks, and things in the air at dusk." },
    teeming: { level: 4, name: "Teeming", about: "Overgrown. Something moves wherever you look." }
  };
  var WORLDS = {
    dust: { type: "desert", air: "dust", hour: 15, set: "dust", tech: 1, settlement: "settlement", wildlife: "sparse" },
    frost: { type: "ice", air: "snow", hour: 18.6, set: "frost", tech: 2, settlement: "village", wildlife: "barren" },
    tide: { type: "water", air: "rain", hour: 11, set: "tide", tech: 2, settlement: "town", wildlife: "patchy" },
    cinder: { type: "volcanic", air: "embers", hour: 19.5, set: "cinder", tech: 2, settlement: "town", wildlife: "barren" },
    verdance: { type: "jungle", air: "spores", hour: 9, set: "verdance", tech: 2, settlement: "village", wildlife: "teeming" }
  };
  var upper = (name) => String(name).toUpperCase();
  function factionId(key) {
    const k = String(key || "").toLowerCase();
    return Object.prototype.hasOwnProperty.call(FACTIONS, k) ? k : Object.prototype.hasOwnProperty.call(FACTION_ALIAS, k) ? FACTION_ALIAS[k] : null;
  }
  function factionOf(key) {
    const id = factionId(key);
    return id ? { id, ...FACTIONS[id] } : null;
  }
  function shipOf(key) {
    const k = String(key || "");
    const low = k.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(SHIP_TYPES, low)) return { id: low, kind: "type", ...SHIP_TYPES[low] };
    for (const id of Object.keys(COCKPITS)) {
      const c = COCKPITS[id];
      if (id === low || c.hull && c.hull === low || c.name.toLowerCase() === low) return { id, kind: "cockpit", ...c };
    }
    return null;
  }
  var placesOf = (kind) => Object.keys(PLACES).filter((id) => PLACES[id].kind === kind);
  var decksIn = (place) => Object.keys(PLACES).filter((id) => PLACES[id].kind === "deck" && PLACES[id].in === place);
  function whereIs(place) {
    const out = [];
    const has = (id) => typeof id === "string" && Object.prototype.hasOwnProperty.call(PLACES, id);
    for (let id = place; has(id) && !out.includes(id); id = PLACES[id].in) out.push(id);
    return out;
  }
  function regionOf(place) {
    const id = whereIs(place).find((p) => PLACES[p].kind === "region");
    return id || null;
  }
  var own = (o, id) => typeof id === "string" && Object.prototype.hasOwnProperty.call(o, id);
  function systemOf(place) {
    const id = whereIs(place).find((p) => PLACES[p].system);
    return id ? PLACES[id].system : null;
  }
  var VEHICLES = {
    buggy: { name: "Buggy", len: 2.9, ground: true, drive: { 1: "wheels", 2: "hover", 3: "hover" }, ship: null, paint: "civil" },
    groundcar: { name: "Ground Car", len: 3.6, ground: true, drive: { 1: "wheels", 2: "hover", 3: "hover" }, ship: null, paint: "civil" },
    van: { name: "Van", len: 4.4, ground: true, drive: { 1: "wheels", 2: "hover", 3: "hover" }, ship: null, paint: "civil" },
    hardtop: { name: "Hardtop Cruiser", len: 5.4, ground: false, drive: { 1: "jets", 2: "jets", 3: "jets" }, ship: "car", paint: "civil" },
    shuttle: { name: "Shuttle", len: 8, ground: false, drive: { 1: "jets", 2: "jets", 3: "jets" }, ship: "shuttle", paint: "side" },
    courier: { name: "Courier", len: 10, ground: false, drive: { 1: "jets", 2: "jets", 3: "jets" }, ship: "courier", paint: "side" },
    hauler: { name: "Hauler", len: 20, ground: false, drive: { 1: "jets", 2: "jets", 3: "jets" }, ship: "hauler", paint: "side" }
  };
  var BIG_ROOMS = {
    bridge: { name: "Bridge", as: "bridge", crewed: true },
    warroom: { name: "War Room", as: "bridge", crewed: true },
    engineering: { name: "Engineering", as: "reactor", crewed: true },
    hangar: { name: "Hangar Deck", as: "cargo", crewed: true },
    airlock: { name: "Airlock", as: "cargo", crewed: false },
    ready: { name: "Ready Room", as: "crew", crewed: true },
    quarters: { name: "Quarters", as: "crew", crewed: true },
    berths: { name: "Crew Quarters", as: "crew", crewed: true },
    heads: { name: "Heads and Showers", as: "crew", crewed: true },
    mess: { name: "Mess Hall", as: "crew", crewed: true },
    medbay: { name: "Medbay", as: "crew", crewed: true },
    lounge: { name: "Observation Lounge", as: "crew", crewed: true },
    sim: { name: "Sim Room", as: "crew", crewed: true },
    market: { name: "Market", as: "cargo", crewed: true },
    cargo: { name: "Cargo Hold", as: "cargo", crewed: false },
    workshop: { name: "Workshop", as: "cargo", crewed: true },
    range: { name: "Firing Range", as: "weapons", crewed: true },
    magazine: { name: "Magazine", as: "weapons", crewed: false },
    corridor: { name: "Corridor", as: "crew", crewed: true },
    lift: { name: "Lift", as: "crew", crewed: true },
    empty: { name: "Empty Room", as: "cargo", crewed: false }
  };
  var CAPITALS = {
    kestrel: {
      name: "HSC-07",
      type: "Drop Carrier",
      hull: "kestrel",
      len: 275,
      maker: null,
      role: "war",
      game: "hardstep",
      drives: 4,
      airlocks: 3,
      decks: { 0: "Bridge", 1: "Crew Deck", 2: "Hangar Deck", 3: "Supply Deck" },
      rooms: [
        ["bridge", "bridge", 0],
        ["war", "warroom", 1],
        ["corridor", "corridor", 1],
        ["quarters", "quarters", 1],
        ["berths", "berths", 1],
        ["heads", "heads", 1],
        ["mess", "mess", 1],
        ["sim", "sim", 1],
        ["medbay", "medbay", 1],
        ["lounge", "lounge", 1],
        ["empty-1a", "empty", 1],
        ["hangar", "hangar", 2],
        ["ready", "ready", 2],
        ["passage", "corridor", 2],
        ["engineering", "engineering", 2],
        ["airlock-1", "airlock", 2],
        ["airlock-2", "airlock", 2],
        ["airlock-3", "airlock", 2],
        ["market", "market", 3],
        ["cargo", "cargo", 3],
        ["range", "range", 3],
        ["spine3", "corridor", 3],
        ["workshop", "workshop", 3],
        ["magazine", "magazine", 3],
        ["empty-3a", "empty", 3]
      ],
      lifts: { fore1: [1, 2, 3], fore2: [1, 3], freight: [3, 2], island: [1, 0], aft: [1, 2, 3] },
      mounts: [["mount-a", "main", "cannon"], ["mount-b", "main", "cannon"], ["mount-x", "main", "cannon"], ["mount-aa1", "aa", "cannon"], ["mount-aa2", "aa", "cannon"], ["mount-aa3", "aa", "cannon"], ["mount-aa4", "aa", "cannon"], ["cells", "cells", "missile"]],
      fixtures: { sim: ["pod"], lounge: ["tv"], mess: ["tv"], quarters: ["mirror"] },
      about: "A drop carrier: walkers in her hangar, three airlocks in her bow face, an island to starboard."
    }
  };
  var FIXTURES = {
    tv: { name: "TV", opens: "snn", common: true },
    counter: { name: "Counter", opens: null, common: true },
    mirror: { name: "Mirror", opens: "looks", common: false },
    clonetank: { name: "Clone Tank", opens: "body", common: false },
    barberchair: { name: "Barber's Chair", opens: "hair", common: false },
    rack: { name: "Clothes Rack", opens: "clothes", common: false },
    desk: { name: "Recruiting Desk", opens: "sides", common: false },
    trainer: { name: "Training Rig", opens: "skills", common: false },
    trophies: { name: "Trophy Wall", opens: "trophies", common: false },
    pod: { name: "Drone Pod", opens: "scrapship", common: false },
    dronebay: { name: "Drone Bay", opens: "hangar", common: false },
    board: { name: "Bounty Board", opens: null, common: false },
    stall: { name: "Stall", opens: null, common: false }
  };
  var BUILDINGS = {
    market: { name: "Market", fixtures: ["stall"], deck: null, open: false },
    repair: { name: "Repair Shop", fixtures: [], deck: null, open: false },
    cantina: { name: "Cantina", fixtures: ["trophies"], deck: "cantina", open: true },
    clonelab: { name: "Clone Lab", fixtures: ["clonetank", "mirror"], deck: null, open: false },
    spaceport: { name: "Spaceport", fixtures: [], deck: "hangar", open: true },
    arena: { name: "Arena", fixtures: [], deck: null, open: false },
    bountyboard: { name: "Bounty Office", fixtures: ["board"], deck: null, open: false },
    hairsalon: { name: "Hair Salon", fixtures: ["barberchair", "mirror"], deck: null, open: false },
    accessories: { name: "Clothes Shop", fixtures: ["rack", "mirror"], deck: null, open: false },
    casino: { name: "Casino", fixtures: [], deck: null, open: false },
    droneparlour: { name: "Drone Parlour", fixtures: ["pod", "dronebay"], deck: null, open: false },
    recruiting: { name: "Recruiting Office", fixtures: ["desk"], deck: null, open: false },
    school: { name: "Training School", fixtures: ["trainer"], deck: null, open: false }
  };
  var fixturesIn = (trade) => own(BUILDINGS, trade) ? [...BUILDINGS[trade].fixtures, ...Object.keys(FIXTURES).filter((f) => FIXTURES[f].common)] : [];
  var PARKED = { hangar: SHIP_IDS, shipbreakers: ["courier"] };
  var MAPS = {
    "hardstep/dust": { game: "hardstep", place: "dust", sure: true },
    "hardstep/frost": { game: "hardstep", place: "frost", sure: true },
    "hardstep/night": { game: "hardstep", place: "dust", hour: 23, sure: false }
  };
  var SEED = 19792;
  function addressOf(place, thing, n) {
    const way = whereIs(place);
    if (!way.length) return null;
    const parts = [systemOf(place) || "deep", ...way.reverse()];
    if (thing != null && thing !== "") parts.push(String(thing) + (n > 1 ? "." + Math.floor(n) : ""));
    return parts.join("/");
  }
  function parseAddress(address) {
    const parts = String(address || "").split("/").filter(Boolean);
    if (parts.length < 2) return null;
    const system = parts[0], places = [];
    let i = 1;
    while (i < parts.length && own(PLACES, parts[i]) && (places.length ? PLACES[parts[i]].in === places[places.length - 1] : true)) places.push(parts[i++]);
    if (!places.length || i < parts.length - 1) return null;
    const place = places[places.length - 1];
    if ((systemOf(place) || "deep") !== system || whereIs(place).reverse().join("/") !== places.join("/")) return null;
    let thing = null, n = 1;
    if (i < parts.length) {
      const m = /^(.*?)(?:\.(\d+))?$/.exec(parts[i]);
      thing = m[1];
      n = m[2] ? +m[2] : 1;
    }
    return { address: parts.join("/"), system, places, place, thing, n };
  }
  function seedOf(address, salt = 0) {
    let h = (2166136261 ^ SEED ^ Math.imul(salt | 0, 2654435761)) >>> 0;
    const s = String(address);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    h ^= h >>> 15;
    h = Math.imul(h, 739982445) >>> 0;
    h ^= h >>> 12;
    h = Math.imul(h, 695872825) >>> 0;
    h ^= h >>> 15;
    return h >>> 0;
  }
  function entryOf(address) {
    const a = parseAddress(address);
    if (!a) return null;
    const planet = a.places.find((p) => PLACES[p].kind === "planet");
    const out = { address: a.address, seed: seedOf(a.address), system: a.system, place: a.place, placeRec: PLACES[a.place], world: planet && own(WORLDS, planet) ? { id: planet, ...WORLDS[planet] } : null, kind: "place", thing: a.thing, n: a.n, rec: null };
    if (a.thing == null) return out;
    const t = a.thing;
    if (own(BUILDINGS, t)) {
      out.kind = "building";
      out.rec = BUILDINGS[t];
    } else if (own(VEHICLES, t)) {
      out.kind = "vehicle";
      out.rec = VEHICLES[t];
    } else if (own(CAPITALS, t)) {
      out.kind = "capital";
      out.rec = CAPITALS[t];
    } else if (own(FIXTURES, t)) {
      out.kind = "fixture";
      out.rec = FIXTURES[t];
    } else if (shipOf(t)) {
      out.kind = "ship";
      out.rec = shipOf(t);
    } else out.kind = "thing";
    return out;
  }
  var MODEL_KINDS = ["ship", "building", "place"];
  function checkModel(m) {
    const bad = [];
    if (!m || typeof m !== "object") return ["not a model"];
    if (!MODEL_KINDS.includes(m.kind)) bad.push("kind is not one of " + MODEL_KINDS.join(", "));
    if (typeof m.id !== "string" || !m.id) bad.push("no id");
    if (!Number.isInteger(m.seed) || m.seed < 0 || m.seed > 4294967295) bad.push("seed is not a whole number from 0 to 2^32 - 1");
    if (m.address != null && m.seed !== seedOf(m.address)) bad.push("seed is not the seed of its address");
    if (!m.size || !(m.size.w > 0) || !(m.size.h > 0)) bad.push("no size in metres");
    const levels = Array.isArray(m.levels) ? m.levels : [], rooms = Array.isArray(m.rooms) ? m.rooms : [];
    if (!levels.length) bad.push("no levels");
    const lv = new Set(levels.map((l) => l && l.id)), ids = /* @__PURE__ */ new Set();
    if (lv.size !== levels.length) bad.push("two levels share an id");
    const kinds = m.kind === "ship" ? { ...ROOMS, ...BIG_ROOMS } : null;
    for (const r of rooms) {
      if (!r || typeof r.id !== "string") {
        bad.push("a room has no id");
        continue;
      }
      if (ids.has(r.id)) bad.push("two rooms are called " + r.id);
      ids.add(r.id);
      if (!lv.has(r.level)) bad.push(r.id + " is on no level");
      if (kinds && !own(kinds, r.kind)) bad.push(r.id + " is of no known kind (" + r.kind + ")");
      if (!(r.w > 0) || !(r.h > 0) || !(r.x >= 0) || !(r.y >= 0)) bad.push(r.id + " has no place on its level");
    }
    for (const l of m.links || []) if (!Array.isArray(l) || !ids.has(l[0]) || !ids.has(l[1])) bad.push("a link joins a room that is not there");
    for (const l of m.lifts || []) {
      if (!l || !Array.isArray(l.levels) || l.levels.length < 2) bad.push("a lift stops at fewer than two levels");
      else for (const s of l.levels) if (!lv.has(s)) bad.push("lift " + l.id + " stops at no level");
    }
    if (levels.length > 1 && !(m.lifts || []).length && !(m.links || []).some((l) => {
      const a = rooms.find((r) => r.id === l[0]), b = rooms.find((r) => r.id === l[1]);
      return a && b && a.level !== b.level;
    })) bad.push("more than one level and no way between them");
    for (const f of m.fixtures || []) {
      if (!f || !own(FIXTURES, f.kind)) bad.push("a fixture of no known kind");
      else if (!ids.has(f.room)) bad.push(f.kind + " stands in no room");
    }
    if (m.kind !== "ship") {
      if (![1, 2, 3].includes(m.tech)) bad.push("tech is not 1, 2 or 3");
      for (const k of ["damage", "growth"]) if (!(Number.isInteger(m[k]) && m[k] >= 0 && m[k] <= 4)) bad.push(k + " is not 0 to 4");
      if (m.kind === "building") {
        if (typeof m.open !== "boolean") bad.push("open is not said");
        if (!own(BUILDINGS, m.trade)) bad.push("of no trade");
        else for (const f of m.fixtures || []) if (own(FIXTURES, f.kind) && !fixturesIn(m.trade).includes(f.kind)) bad.push("a " + f.kind + " does not belong in a " + m.trade);
      }
    }
    return bad;
  }
  var UNIVERSE = { VERSION, UNIVERSES, GALAXIES, SYSTEMS, LINKS, WORMHOLES, FACTIONS, FACTION_ALIAS, LIVERIES, ROLES, GLASS, DOORS, FAMILIES, TRIMS, ROOMS, COCKPITS, COCKPIT_PAINT, SHIP_COCKPITS, SHIP_TYPES, SHIP_IDS, SHIP_PAINT, TYPE_COCKPITS, CABIN_STEEL, CABIN_FACE, PLACE_KINDS, PLACES, WORLD_TYPES, AIRS, TECHS, TRADES, SETTLEMENTS, WILDLIFE, WORLDS, VEHICLES, BIG_ROOMS, CAPITALS, FIXTURES, BUILDINGS, PARKED, MAPS, SEED, MODEL_KINDS };

  // src/cuts.js
  var SILL = 0.8;
  var CUTS = {
    shuttle: { w: 72, h: 40, sill: SILL, rows: "56.14e2./26.12b3.31e/10.29b2.31e/8.31b.32e/7.32b.32e/7.31b4.14e16./7.25b10.29d./9.6b24.33d/27.8c3.34d/11.14a.10c2.34d/7.18a11c2.34d/6.20a10c2.34d/6.20a10c.35d/6.20a10c.35d/6.20a10c.35d/6.20a9c2.35d/6.20a9c2.35d/6.20a9c2.35d/5.21a9c.36d/5.21a9c.36d/5.21a9c.36d/5.21a9c.36d/5.21a8c2.36d/5.21a8c2.36d/5.21a8c.37d/5.21a8c2.36d/5.20a.8c3.33d2./5.20a2.5c7.15d18./7.11a54./72./72./72./72./72./72./72./72./72./72./72." },
    courier: { w: 72, h: 40, sill: SILL, rows: "53.18d./52.20d/51.21d/51.21d/51.21d/43.5b2.22c/26.24b21ce/15.9a.24b21c2e/4.21a23b21c3e/2.23a22b21c4e/2.23a21b21c5e/2.23a21b20c6e/2.23a20b21c6e/2.23a19b21c7e/2.23a18b21c8e/2.23a17b21c9e/2.23a16b21c10e/2.23a15b21c11e/2.23a15b20c12e/2.23a14b20c13e/2.23a13b21c13e/3.22a12b21c14e/4.21a11b21c15e/5.20a10b21c16e/6.19a9b21c17e/7.18a9b20c18e/9.14a5.b5.19c19e/72./72./72./72./72./72./72./72./72./72./72./72./72." },
    tug: { w: 72, h: 40, sill: SILL, rows: "72./72./72./68.4e/62.10e/46.6d7.13e/43.12d2.15e/32.5c5.14d.15e/29.11c.16d15e/17.7b4.13c16d15e/6.2a7.11b.14c16d15e/2.9a3.13b15c15d15e/.12a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/.12a.12b2.13c.14d2.14e/72./72./72./72./72./72./72./72./72./72./72./72./72." },
    fighter: { w: 72, h: 40, sill: SILL, rows: "22.b2.46e./16.9b46e./10.15b44e2g./4.21b34e13g/2.23b29e18g/2.24b2c22e22g/2.23b5c17e25g/2.23b7c13e27g/2.23b9c8e30g/2.23b11c5e30gh/2.23b13c.25g8h/2.23b12c4d19g3f9h/2.23b11c7d15g6f8h/2.22b.10c10d11g7f9h/4.5b16a9c13d7g9f9h/2.23a7c17d4g10f9h/2.23a6c20d.11f9h/2.23a6c20d12f9h/2.23a5c20d13f9h/2.24a3c20d14f9h/2.24a3.20d14f9h/2.24a2.20d14f10h/2.24a2.20d14f10h/2.24a2.19d15f10h/2.24a2.19d15f10h/2.24a.20d15f10h/3.22a3.18d2.13f.10h/72./72./72./72./72./72./72./72./72./72./72./72./72." },
    cutter: { w: 72, h: 40, sill: SILL, rows: "39.32f./38.34f/38.34f/37.35f/38.33f./37.34e./17.6a11.38e/6.19a.6c.39e/3.22a8c39e/2.23a8c39e/2.23a8c39e/2.23a8c39e/2.23a8c39e/2.23a8c39e/2.23a8c39e/2.23a8c39e/2.23a7c40e/2.23a7c40e/2.23a7c40e/.24a7c40e/2.23a7c40e/2.23a7c2.38e/3.22a7c4.36e/3.22a6c7.34e/4.21a5c10.32e/5.20a18.29e/5.19a21.27e/7.15a25.24e./37.7d28./11.13b4.18d26./7.18b.20d26./6.20b21d25./6.20b21d25./7.19b21d25./7.19b21d25./7.19b21d25./8.18b21d25./8.18b22d24./9.16b.21d25./10.14b3.19d26." },
    interceptor: { w: 72, h: 40, sill: SILL, rows: "25.42b5./16.8a.42b5./11.14a40b7c/6.19a32b15c/2.23a28b19c/25a25b22c/25a22b25c/25a19b28c/25a17b30c/25a15b32c/25a13b26c8d/25a12b23c12d/25a11b21c15d/25a9b21c17d/25a8b20c19d/25a7b19c21d/25a6b19c22d/25a6b18c23d/25a5b18c24d/26a3b18c25d/26a3.18c25d/26a2.18c26d/26a2.18c26d/26a2.17c27d/26a2.17c27d/25a2.18c27d/2.22a4.16c.27d/72./72./72./72./72./72./72./72./72./72./72./72./72." },
    hauler: { w: 72, h: 40, sill: SILL, rows: "72./39.15e2.15g./30.5d3.17e17g/26.10d.18e17g/12.13b12d18e17g/7.18b11d.18e17g/6.19b11d2.16e2.15g./6.19b11d36./6.19b10d4.30f3./6.19b2.5d5.35f/7.13b6.8c2.36f/7.18a10c.36f/5.20a10c.36f/5.20a10c.36f/5.20a10c.36f/5.20a10c.36f/5.20a10c37f/5.20a10c37f/5.20a10c37f/5.20a10c37f/5.20a10c37f/5.20a10c37f/5.20a10c37f/5.20a10c37f/5.20a10c37f/5.20a.8c2.35f./6.17a49./72./72./72./72./72./72./72./72./72./72./72./72./72." },
    gunship: { w: 72, h: 40, sill: SILL, rows: "72./56.2e.13g/49.10e13g/42.17e13g/40.19e13g/39.20e13g/39.20e13g/39.20e.12g/19.6b14.14e6d13f/13.13b13.7e13d13f/8.18b13.20d13f/6.20b9.2c.21d13f/6.20b5.7c21d13f/6.19b3.10c21d13f/6.15b3a.12c22d13f/7.18a12c22d13f/5.20a11c23d13f/5.20a11c23d13f/5.20a11c22d14f/5.20a10c23d14f/5.20a10c23d14f/5.20a9c24d14f/5.20a9c24d14f/5.20a9c24d14f/5.20a8c25d14f/5.20a8c25d14f/5.20a8c.17d21./6.18a48./72./72./72./72./72./72./72./72./72./72./72./72." },
    freighter: { w: 72, h: 40, sill: SILL, rows: "72./59.12g./48.24g/47.25g/47.25g/47.25g/48.18g6./50.2g20./61.2f2.7h/52.13f7h/42.8d14f8h/35.15d14f8h/23.11b16d14f8h/19.15b16d14f8h/18.16b15d15f8h/17.16b16d15f8h/16.16b17d15f8h/15.17b16d16f8h/14.17b17d16f8h/13.18b17d16f8h/13.17b17d16f9h/12.18b17d16f.8h/12.17b.16d4.11e11./12.14a.20c15e10./11.16a21c15e9./11.16a21c15e9./11.16a22c14e9./11.16a21c2.12e10./12.13a47./72./72./72./72./72./72./72./72./72./72./72." },
    corvette: { w: 72, h: 40, sill: SILL, rows: "72./72./72./72./72./3.a68./.13a.4b53./.13a13b.4c40./.13a13b13c6d26./.14a12b13c13d.4e14./.14a13b12c13d13e6f/2.13a13b12c13d13e6f/2.13a13b13c12d13e6f/2.14a12b13c12d13e6f/2.14a12b13c12d13e6f/3.13a12b13c12d13e6f/3.13a12b13c12d13e6f/3.13a13b12c12d13e6f/3.13a13b12c13d12e6f/3.14a12b12c13d12e6f/4.13a12b12c13d12e6f/4.13a12b13c12d12e6f/4.13a12b13c12d12e6f/4.13a13b12c12d12e6f/4.14a12b12c12d12e.5f/5.13a12b12c9d21./5.13a12b.2c39./6.10a56./72./72./72./72./72./72./72./72./72./72./72./72." },
    destroyer: { w: 72, h: 40, sill: SILL, rows: "72./72./72./72./35.11c2.24e/32.15c25e/31.15c.25e/31.15c26e/30.15c.26e/29.15c3.24e./30.7c8.27d/32.7b5.28d/21.a4.14b2.30d/7.18a14b2.31d/2.23a13b2.32d/.24a12b.34d/.24a11b.35d/.24a9b2.36d/.24a9b.37d/.24a7b.39d/.24a6b.40d/.24a5b.41d/.23a7.41d/4.9a19.40d/33.39d/34.38d/36.36d/72./72./72./72./72./72./72./72./72./72./72./72./72." },
    tanker: { w: 72, h: 40, sill: SILL, rows: "72./72./72./72./72./43.12e11g6j/42.13e11g6j/42.13e11g6j/40.2d13e11g6j/35.8d12e11g6j/29.5c9d12f11h6i/26.9c8d12f11h6i/19.7b9c8d12f11h6i/14.3a9b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b9c8d12f11h6i/9.9a8b8c2.d35./9.9a7b47./11.a60./72./72./72./72./72./72./72./72./72./72./72." },
    bulker: { w: 72, h: 40, sill: SILL, rows: "72./72./72./30.3b7.32c/11.12a3.9b3.34c/6.19a10b2.35c/5.20a10b2.35c/5.20a10b.36c/5.20a10b.36c/5.20a10b.36c/5.20a10b.36c/5.20a10b.36c/5.20a10b.36c/5.20a10b.36c/6.19a10b.36c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/6.19a9b.37c/7.18a9b.37c/7.18a9b2.36c/7.18a.7b5.34c/8.16a4.2b42./10.6a56./72./72./72./72./72./72./72./72./72." },
    frigate: { w: 72, h: 40, sill: SILL, rows: "72./72./72./72./55.6d11./45.18d9./39.24d9./32.6c25d9./27.12c24d9./26.13c21d12./26.13c.10d16.4e2./26.13c10.23e/26.10c2b3.31e/27.4c9b32e/22.2a3.13b32e/11.15a14b32e/8.18a13b33e/7.19a13b33e/7.19a13b33e/7.19a12b34e/7.19a12b34e/8.18a12b34e/8.18a11b35e/8.18a11b35e/8.18a11b35e/8.18a10b2.33e./9.13a50./72./72./72./72./72./72./72./72./72./72./72./72./72." },
    cruiser: { w: 72, h: 40, sill: SILL, rows: "72./72./72./60.12i/42.16f14i/30.28f14i/21.3c.33f14i/14.11c33f14i/7.18c33f14i/2.23c33f14i/.24c25f22g/.24c12f5d2.28g/.23c2.17d29g/.18c24d29g/2.9c2.30d29g/4.9a30d29g/2.11a30d29g/.12a30d29g/.12a30d29g/.11a31d13g3.13h/.11a28d17e15h/.11a17d28e15h/.11a9d3.33e15h/2.9a2.10b34e15h/3.4a16b34e15h/2.21b34e15h/.22b25e24./.22b12e37./.21b50./.17b54./2.8b62./72./72./72./72./72./72./72./72./72." }
  };

  // src/inside.js
  var mulberry = (a) => () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  var BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  var dith = (x, y) => (BAYER[y & 3][x & 3] + 0.5) / 16;
  var HEX = /* @__PURE__ */ new Map();
  var C = (h) => {
    let c = HEX.get(h);
    if (!c) HEX.set(h, c = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
    return c;
  };
  var ramp = (...h) => h.map(C);
  var THEME = {
    bridge: { wall: ramp("#0f1626", "#18233a", "#22324f"), floor: C("#3a4a66"), lamp: C("#bfe8ff") },
    reactor: { wall: ramp("#1c1210", "#2a1a16", "#3a241c"), floor: C("#5a4636"), lamp: C("#ffb060") },
    engine: { wall: ramp("#10161e", "#18222e", "#22303f"), floor: C("#3c4a5c"), lamp: C("#9fe6ff") },
    weapons: { wall: ramp("#16170f", "#222418", "#303322"), floor: C("#4c4e38"), lamp: C("#ffe0a0") },
    fuel: { wall: ramp("#14160c", "#1e2212", "#2b301a"), floor: C("#4a4e2c"), lamp: C("#fff0b0") },
    cargo: { wall: ramp("#17130f", "#231d17", "#322920"), floor: C("#52463a"), lamp: C("#ffd9a0") },
    crew: { wall: ramp("#1a1320", "#281d2e", "#382a3e"), floor: C("#55425a"), lamp: C("#ffdf9a") }
  };
  var STEEL = ramp("#0c0e14", "#262b38", "#414a5e", "#66728c", "#98a6c0");
  var LIGHTS = ramp("#5fe08a", "#ffb030", "#ff5a48", "#7fe0ff", "#fff2a8");
  var CRATES = [ramp("#1c1309", "#6e5026", "#a47a40", "#d6ad6a"), ramp("#0a201f", "#2a726c", "#3c9488", "#86dcc8"), ramp("#1f0d0a", "#8a3c28", "#b05438", "#e89468"), ramp("#10131c", "#3c465c", "#56627e", "#8e9cba"), ramp("#1a1a0a", "#77782a", "#a0a23c", "#d8da74")];
  var TANKS = [ramp("#1a1c08", "#565e22", "#869238", "#b4c050", "#dfe88a"), ramp("#221004", "#8a4416", "#c0682a", "#e89848", "#ffd08a"), ramp("#14171c", "#5a6474", "#8894a6", "#b8c4d4", "#eef4fa"), ramp("#081820", "#1e5a78", "#3a8aa8", "#7fc8e0", "#d0f4ff")];
  var BLANKETS = ramp("#8a3c4c", "#3c6a8a", "#4a8a5a", "#a07a30", "#6a4a8a", "#8a8a96");
  function dress(s, o) {
    for (const r of s.rooms) if (r) room(s, r, o);
  }
  function room(s, r, { part, k: U, seed, skin, bell, guns = [] }) {
    const w = s.w, T = THEME[r.type] || THEME.cargo, rnd = mulberry(Math.imul(seed | 0, 7919) + Math.imul(r.id, 104729) + 17 | 0), pick = (n) => rnd() * n | 0, any = (a) => a[pick(a.length)];
    const D = { seam: 6 + pick(4), off: pick(6), lampAt: rnd(), kind: pick(3), kind2: pick(3), tint: pick(4), order: rnd(), a: rnd(), b: rnd(), c: rnd(), lights: Array.from({ length: 24 }, () => pick(5)), blankets: Array.from({ length: 12 }, () => pick(BLANKETS.length)), crates: [pick(5), pick(5), pick(5)], piles: Array.from({ length: 40 }, () => rnd()), dots: Array.from({ length: 40 }, () => rnd()) };
    const X0 = Math.max(r.x0, bell + 1), X1 = r.x1, own2 = (x, y) => x >= X0 && x <= X1 && y >= r.y0 && y <= r.y1 && s.room[y * w + x] === r.id && !skin[y * w + x] && part[y * w + x] !== 3;
    const fl = new Int16Array(X1 - X0 + 1).fill(-1), ce = new Int16Array(X1 - X0 + 1).fill(-1);
    for (let x = X0; x <= X1; x++) for (let y = r.y0; y <= r.y1; y++) if (own2(x, y)) {
      if (ce[x - X0] < 0) ce[x - X0] = y;
      fl[x - X0] = y;
    }
    let top = 1e9, bot = -1, xa = -1, xb = -1;
    for (let x = X0; x <= X1; x++) if (fl[x - X0] >= 0) {
      if (xa < 0) xa = x;
      xb = x;
      top = Math.min(top, ce[x - X0]);
      bot = Math.max(bot, fl[x - X0]);
    }
    if (bot < 0) return;
    const rw = xb - xa + 1, rh = bot - top + 1, ic = s.ic;
    const put = (x, y, c, hp = 3) => {
      x |= 0;
      y |= 0;
      if (!own2(x, y)) return;
      const p = (y * w + x) * 3;
      ic[p] = c[0];
      ic[p + 1] = c[1];
      ic[p + 2] = c[2];
      s.inner[y * w + x] = hp;
    };
    const tone = (x, y, f, c, a) => {
      if (!own2(x, y)) return;
      const p = (y * w + x) * 3;
      for (let i = 0; i < 3; i++) ic[p + i] = Math.max(0, Math.min(255, ic[p + i] * f + (c ? c[i] * a : 0)));
    };
    const span = (x0, x1) => {
      let f = 1e9, c = -1;
      for (let x = x0; x <= x1; x++) {
        if (x < xa || x > xb || fl[x - X0] < 0) return null;
        f = Math.min(f, fl[x - X0]);
        c = Math.max(c, ce[x - X0]);
      }
      return { f, c, h: f - c };
    };
    const SEAM = D.seam * U, dadoY = top + Math.round(rh * 0.62), tall = rh >= 10 * U, door = 6 * U;
    const beyond = (x) => {
      const y = bot - 2 * U;
      return x >= 0 && x < w && y >= 0 && s.room[y * w + x] && s.room[y * w + x] !== r.id;
    };
    const doorL = tall && xa === r.x0 && beyond(xa - 1), doorR = tall && xb === r.x1 && beyond(xb + 1);
    for (let x = xa; x <= xb; x++) {
      const f = fl[x - X0], c0 = ce[x - X0];
      if (f < 0) continue;
      for (let y = c0; y <= f; y++) {
        if (!own2(x, y)) continue;
        const q = (x - xa + D.off * U) % SEAM;
        let c = y > dadoY ? T.wall[0] : T.wall[1];
        if (q === 0) c = STEEL[0];
        else if (q === 1 && y <= dadoY) c = T.wall[2];
        if (y === dadoY) c = T.wall[2];
        else if (y === dadoY + 1) c = STEEL[0];
        if (y - c0 < U) c = STEEL[1];
        else if (y - c0 === U) c = STEEL[0];
        if (y === f) c = (x - xa) % (4 * U) === 0 ? STEEL[1] : T.floor;
        else if (y === f - 1 && rh > 6 * U) c = STEEL[0];
        const edge = x === xa && xa === r.x0 || x === xb && xb === r.x1;
        if (edge) {
          const open = (x === xa ? doorL : doorR) && y < f && y >= f - door;
          c = open ? y === f - door ? STEEL[4] : T.wall[0] : x === xa ? STEEL[2] : STEEL[3];
        }
        put(x, y, c, 2);
      }
    }
    const nl = Math.max(1, Math.round(rw / (18 * U))), lamps = [];
    for (let i = 0; i < nl; i++) lamps.push(Math.round(xa + (i + 0.3 + 0.4 * D.lampAt) * rw / nl));
    if (rh >= 6 * U) for (let x = xa; x <= xb; x++) {
      const f = fl[x - X0], c0 = ce[x - X0];
      if (f < 0) continue;
      for (let y = c0 + U + 1; y <= f; y++) {
        let best = 0;
        for (const lx of lamps) {
          const dy = y - c0 - U, half = 2 * U + dy * 0.62, dx = Math.abs(x - lx);
          if (dx > half) continue;
          const a = 0.55 * (1 - dy / (rh + 2 * U)) * (dx > half - 2 * U && dith(x, y) < 0.5 ? 0.35 : 1);
          if (a > best) best = a;
        }
        const corner = Math.min(x - xa, xb - x) < 2 * U ? 0.8 : 1;
        tone(x, y, corner * (0.82 + best), T.lamp, best * 0.16);
      }
    }
    for (const lx of lamps) {
      const sp = span(lx - U, lx + U);
      if (!sp) continue;
      for (let i = -U; i <= U; i++) put(lx + i, sp.c + U, i === 0 || U > 1 ? [255, 255, 255] : T.lamp, 2);
      for (let i = -U - 1; i <= U + 1; i++) put(lx + i, sp.c + U - 1, STEEL[2], 2);
    }
    const box = (x, y, bw, bh, R, hp = 3) => {
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) put(x + i, y + j, i === 0 || j === 0 || i === bw - 1 || j === bh - 1 ? R[0] : j === 1 ? R[3] : j === bh - 2 || i === bw - 2 ? R[1] : R[2], hp);
    };
    const tube = (x, y, bw, bh, R, across, hp = 3) => {
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) {
        const t = across ? (j + 0.5) / bh : (i + 0.5) / bw, e = i === 0 || j === 0 || i === bw - 1 || j === bh - 1, cut = (i === 0 || i === bw - 1) && (j === 0 || j === bh - 1) && bw > 3 && bh > 3;
        if (cut) continue;
        put(x + i, y + j, e ? R[0] : t < 0.3 ? R[3] : t < 0.42 ? R[4] || R[3] : t < 0.7 ? R[2] : R[1], hp);
      }
    };
    const disc = (cx2, cy2, rad, f, hp = 3) => {
      for (let y = Math.floor(cy2 - rad); y <= cy2 + rad; y++) for (let x = Math.floor(cx2 - rad); x <= cx2 + rad; x++) {
        const d = Math.hypot(x + 0.5 - cx2, y + 0.5 - cy2) / rad;
        if (d <= 1) {
          const c = f(d, x, y);
          if (c) put(x, y, c, hp);
        }
      }
    };
    const glow = (cx2, cy2, rad, c, str) => {
      for (let y = Math.floor(cy2 - rad); y <= cy2 + rad; y++) for (let x = Math.floor(cx2 - rad); x <= cx2 + rad; x++) {
        const d = Math.hypot(x + 0.5 - cx2, y + 0.5 - cy2) / rad;
        if (d >= 1) continue;
        const a = Math.floor((1 - d) * 4 + dith(x, y) * 0.9) / 4 * str;
        tone(x, y, 1 + a * 0.5, c, a * 0.35);
      }
    };
    const lit = (x, y, i) => put(x, y, LIGHTS[D.lights[i % D.lights.length]], 3);
    const stripes = (x, y, bw, bh, hp = 3) => {
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) put(x + i, y + j, ((i + j) / U | 0) % 2 ? C("#f0cc30") : C("#18180c"), hp);
    };
    const line2 = (xA, yA, xB, yB, c, hp = 3) => {
      const n = Math.max(Math.abs(xB - xA), Math.abs(yB - yA), 1);
      for (let i = 0; i <= n; i++) put(Math.round(xA + (xB - xA) * i / n), Math.round(yA + (yB - yA) * i / n), c, hp);
    };
    const screen = (x, y, bw, bh, col, what) => {
      box(x, y, bw, bh, [STEEL[0], C("#0a1220"), C("#0c1a2c"), C("#12263c")]);
      const n = Math.max(3, bw * bh / (10 * U * U) | 0);
      if (what === 0) {
        let px = x + 2, py = y + bh - 3;
        for (let i = 0; i < n; i++) {
          const nx = x + 2 + Math.round(D.dots[i] * (bw - 5)), ny = y + 2 + Math.round(D.dots[i + 9] * (bh - 5));
          if (i < 4) line2(px, py, nx, ny, C("#1e5a78"));
          put(nx, ny, i % 3 ? col : [255, 255, 255]);
          px = nx;
          py = ny;
        }
      } else if (what === 1) for (let i = 2; i < bw - 2; i += 2) {
        const bhh = 1 + Math.round(D.dots[i % 40] * (bh - 5));
        for (let j = 0; j < bhh; j++) put(x + i, y + bh - 3 - j, j === bhh - 1 ? [255, 255, 255] : LIGHTS[D.lights[i % 24] % 3]);
      }
      else {
        for (let i = 2; i < bw - 2; i++) put(x + i, y + (bh >> 1) + Math.round(Math.sin(i * 0.9 + D.a * 6) * (bh - 5) * 0.4), col);
        for (let j = 2; j < bh - 2; j += 2) put(x + 2, y + j, C("#1e5a78"));
      }
      glow(x + bw / 2, y + bh / 2, Math.max(bw, bh) * 0.9, col, 0.5);
    };
    const make = {
      // ----- crew: bunks with their blankets, lockers, a mess table, something green -----
      bunk: (x, sp, n) => {
        const bw = 9 * U;
        if (sp.h < 5 * U) return 0;
        const tiers = Math.max(1, Math.min(3, (sp.h - 2 * U) / (4 * U) | 0)), hgt = tiers * 4 * U;
        for (let j = 0; j <= hgt; j++) {
          put(x, sp.f - 1 - j, STEEL[1]);
          put(x + bw - 1, sp.f - 1 - j, STEEL[1]);
        }
        for (let t = 0; t < tiers; t++) {
          const y = sp.f - 1 - t * 4 * U - U;
          for (let i = 0; i < bw; i++) {
            put(x + i, y, STEEL[0]);
            for (let j = 1; j <= U; j++) put(x + i, y - j, i < 3 * U ? C("#f4f0e6") : j === U ? C("#d8d2c8") : C("#b4aea8"), 2);
          }
          const bl = BLANKETS[D.blankets[(n * 3 + t) % 12]];
          for (let i = 4 * U; i < bw - 1; i++) for (let j = 1; j <= U + 1; j++) put(x + i, y - j, j === U + 1 ? [Math.min(255, bl[0] * 1.35), Math.min(255, bl[1] * 1.35), Math.min(255, bl[2] * 1.35)] : bl, 2);
        }
        return bw + U;
      },
      locker: (x, sp, n) => {
        const bw = 3 * U, bh = Math.min(sp.h - 2 * U, 8 * U);
        if (bh < 4 * U) return 0;
        const R = [STEEL[0], ...[["#2a5a56", "#3c7e78", "#62aea4"], ["#3a4458", "#56627e", "#8090b0"], ["#5a3424", "#804a30", "#b06c48"]][D.blankets[n % 12] % 3].map(C)];
        box(x, sp.f - bh, bw, bh, R);
        for (let i = 1; i < bw - 1; i++) {
          put(x + i, sp.f - bh + 2 * U, STEEL[0]);
          put(x + i, sp.f - bh + 2 * U + 2, STEEL[0]);
        }
        put(x + bw - 2, sp.f - (bh >> 1), STEEL[4]);
        return bw;
      },
      table: (x, sp) => {
        const bw = 7 * U;
        if (sp.h < 6 * U) return 0;
        const y = sp.f - 3 * U;
        for (let i = 0; i < bw; i++) {
          put(x + i, y, C("#c8a070"));
          put(x + i, y + 1, C("#5a4028"));
        }
        for (let j = 2; j < 3 * U; j++) put(x + (bw >> 1), y + j, STEEL[1]);
        for (const sx of [x - U, x + bw - U]) for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 2 * U; i++) put(sx + i, sp.f - 1 - j, j === 2 * U - 1 ? C("#8a96aa") : STEEL[1]);
        put(x + 2 * U, y - 1, [255, 255, 255]);
        for (let j = 1; j <= 2 * U; j++) put(x + bw - 2 * U, y - j, j > U ? C("#3c8a50") : C("#58c070"));
        return bw + 2 * U;
      },
      plant: (x, sp) => {
        if (sp.h < 6 * U) return 0;
        for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 2 * U; i++) put(x + U + i, sp.f - 1 - j, j === 2 * U - 1 ? C("#d08050") : C("#9a5030"));
        disc(x + 2 * U, sp.f - 4 * U, 2.2 * U, (d, px, py) => dith(px, py) < 0.25 && d > 0.5 ? null : d > 0.75 ? C("#1e5a30") : dith(px, py) < 0.5 ? C("#3c9a50") : C("#62c870"), 2);
        return 4 * U;
      },
      // ----- bridge: stations facing forward, each with its screens and a seat -----
      station: (x, sp, n) => {
        const bw = 8 * U;
        if (sp.h < 6 * U) return 0;
        for (let j = 0; j < 3 * U; j++) {
          put(x + U, sp.f - 1 - j, STEEL[1]);
        }
        for (let i = 0; i < 2 * U + 1; i++) put(x + i, sp.f - 1 - 2 * U, STEEL[3]);
        box(x + 4 * U, sp.f - 3 * U, 4 * U, 3 * U, STEEL);
        for (let i = 1; i < 4 * U - 1; i++) lit(x + 4 * U + i, sp.f - 3 * U + 1, n * 5 + i);
        const sc = LIGHTS[D.lights[n % 24] % 2 ? 3 : 0];
        for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 3 * U; i++) put(x + 5 * U + i, sp.f - 4 * U - 1 - j, i === 0 || j === 2 * U - 1 ? STEEL[0] : (i + j) % 3 ? sc : [255, 255, 255]);
        return bw + U;
      },
      rack: (x, sp, n) => {
        const bw = 4 * U, bh = Math.min(sp.h - 2 * U, 9 * U);
        if (bh < 4 * U) return 0;
        box(x, sp.f - bh, bw, bh, STEEL);
        for (let j = 2; j < bh - 2; j += 2) for (let i = 1; i < bw - 1; i += 2) {
          if (D.dots[(i + j + n * 7) % 40] < 0.7) lit(x + i, sp.f - bh + j, i + j * 3 + n);
        }
        return bw + U;
      },
      chair: (x, sp) => {
        const bw = 5 * U;
        if (sp.h < 7 * U) return 0;
        for (let i = 0; i < bw; i++) for (let j = 0; j < U; j++) put(x + i, sp.f - 1 - j, STEEL[2]);
        for (let j = 0; j < 4 * U; j++) put(x + U, sp.f - 1 - U - j, j > 3 * U - 1 ? C("#c05038") : C("#7a2c20"));
        for (let i = 0; i < 3 * U; i++) put(x + U + i, sp.f - 1 - 2 * U, C("#c05038"));
        put(x + 4 * U - 1, sp.f - 2 - 2 * U, LIGHTS[3]);
        return bw + U;
      },
      // ----- cargo: crates, drums -----
      crates: (x, sp, n) => {
        const R = CRATES[D.crates[n % 3]], bw = (4 + Math.round(D.piles[n % 40] * 4)) * U;
        let y = sp.f, lim = sp.c + 3 * U, i = 0, cw = bw;
        while (y - 3 * U > lim && D.piles[(n * 5 + i + 3) % 40] > (i ? 0.3 : 0.04)) {
          const bh = (3 + Math.round(D.piles[(n * 3 + i + 9) % 40] * 3)) * U;
          if (y - bh < lim) break;
          const Rc = i ? CRATES[D.crates[(n + i) % 3]] : R;
          box(x + (bw - cw >> 1), y - bh, cw, bh, Rc);
          for (let j = 0; j < bh; j++) for (let q = 0; q < cw; q++) {
            const px = x + (bw - cw >> 1) + q, py = y - bh + j;
            if (own2(px, py)) s.flag[py * w + px] |= 8;
          }
          if (cw > 4 * U) for (let j = 1; j < bh - 1; j++) put(x + (bw - cw >> 1) + (cw >> 1), y - bh + j, Rc[1]);
          else put(x + (bw >> 1), y - (bh >> 1) - 1, Rc[3]);
          y -= bh;
          cw = Math.max(3 * U, cw - 2 * U * Math.round(D.piles[(n + i + 20) % 40]));
          i++;
        }
        return i ? bw + 1 : 0;
      },
      drums: (x, sp, n) => {
        if (sp.h < 5 * U) return 0;
        const cnt = 1 + Math.round(D.piles[(n + 30) % 40] * 2), R = TANKS[(D.tint + n) % 4];
        for (let i = 0; i < cnt; i++) {
          tube(x + i * 3 * U, sp.f - 4 * U, 3 * U, 4 * U, R, false, 2);
          for (let q = 0; q < 3 * U; q++) put(x + i * 3 * U + q, sp.f - 3 * U, R[0], 2);
        }
        return cnt * 3 * U + U;
      },
      // ----- guns: what she fires, racked -----
      shells: (x, sp) => {
        const bw = Math.min(14 * U, sp.wide);
        if (sp.h < 6 * U || bw < 6 * U) return 0;
        const tip = D.kind2 ? C("#e04a30") : C("#f0cc30");
        for (let y = sp.f - 1; y - 4 * U > sp.c + U; y -= 4 * U) {
          for (let i = 0; i < bw; i++) put(x + i, y, STEEL[1]);
          for (let i = U; i < bw - U; i += 2 * U) for (let q = 0; q < U; q++) {
            for (let j = 1; j <= 2 * U; j++) put(x + i + q, y - j, j === 1 ? C("#7a5a1c") : q === 0 ? C("#f0cc50") : C("#b08a30"));
            for (let j = 0; j < U; j++) put(x + i + q, y - 2 * U - 1 - j, tip);
          }
        }
        for (let y = sp.c + 2 * U; y < sp.f; y++) {
          put(x, y, STEEL[3]);
          put(x + bw - 1, y, STEEL[1]);
        }
        return bw + U;
      },
      missiles: (x, sp) => {
        const bw = Math.min(12 * U, sp.wide);
        if (sp.h < 5 * U || bw < 8 * U) return 0;
        for (let y = sp.f - 1; y - 3 * U > sp.c + U; y -= 3 * U) {
          for (let j = 0; j < 2 * U; j++) for (let i = U; i < bw - U; i++) {
            const nose = i >= bw - 3 * U, tail = i < 2 * U;
            put(x + i, y - 1 - j, nose ? j === 2 * U - 1 ? C("#ff7a5a") : C("#c8382a") : tail ? STEEL[1] : j === 2 * U - 1 ? C("#f2f4f8") : j === 0 ? C("#7c8698") : C("#c2c8d4"));
          }
          for (let i = 0; i < bw; i += 4 * U) put(x + i, y, STEEL[3]);
        }
        for (let y = sp.c + 2 * U; y < sp.f; y++) put(x, y, STEEL[2]);
        return bw + U;
      },
      cells: (x, sp, n) => {
        const bw = 4 * U, bh = Math.min(sp.h - 2 * U, 8 * U);
        if (bh < 5 * U) return 0;
        box(x, sp.f - bh, bw, bh, STEEL);
        for (let j = 2; j < bh - 2; j++) for (let q = 0; q < Math.max(1, 2 * U - 2); q++) put(x + U + q + (U > 1 ? 0 : 0), sp.f - bh + j, j % (2 * U) === 0 ? C("#1e5a78") : q ? C("#7fe0ff") : C("#d0f8ff"));
        put(x + (bw >> 1), sp.f - bh - 1, C("#c88a48"));
        if (n % 2 === 0) glow(x + bw / 2, sp.f - bh / 2, bh * 0.9, C("#7fe0ff"), 0.45);
        return bw + U;
      },
      hoist: (x, sp) => {
        if (sp.h < 7 * U) return 0;
        for (let y = sp.c + U + 1; y < sp.f; y++) {
          put(x + U, y, STEEL[3]);
          put(x + U + 1, y, STEEL[1]);
        }
        box(x, sp.f - 5 * U, 3 * U + 1, 3 * U, [STEEL[0], C("#6a5a1c"), C("#b0942c"), C("#f0cc50")]);
        return 4 * U + 1;
      },
      ammo: (x, sp) => {
        if (sp.h < 4 * U) return 0;
        box(x, sp.f - 3 * U, 5 * U, 3 * U, [STEEL[0], C("#3a3c1c"), C("#5a5e2c"), C("#8a8e48")]);
        stripes(x + 1, sp.f - 2 * U, 5 * U - 2, U);
        return 6 * U;
      },
      console: (x, sp, n) => {
        if (sp.h < 5 * U) return 0;
        box(x, sp.f - 4 * U, 4 * U, 4 * U, STEEL);
        for (let i = 1; i < 4 * U - 1; i += U > 1 ? 2 : 1) {
          lit(x + i, sp.f - 4 * U + 1, n + i);
          lit(x + i, sp.f - 4 * U + 1 + U, n + i + 7);
        }
        return 5 * U;
      }
    };
    const furnish = (list, from = xa + 2 * U, to = xb - 2 * U) => {
      let x = from, n = 0, miss = 0;
      while (x < to && miss < list.length) {
        const name = list[n % list.length], sp = span(x, Math.min(to, x + 3 * U));
        if (!sp) {
          x += U;
          continue;
        }
        sp.wide = to - x;
        const used = make[name](x, sp, n);
        n++;
        if (!used || x + used > to + U) {
          miss++;
          if (!used) continue;
        } else miss = 0;
        x += used + (D.piles[n % 40] < 0.3 ? 2 * U : 0);
      }
    };
    const mid = span(Math.round((xa + xb) / 2) - U, Math.round((xa + xb) / 2) + U) || { f: bot, c: top, h: rh }, cx = (xa + xb) / 2, cy = (mid.f + mid.c) / 2, small2 = rw < 8 * U || rh < 6 * U;
    if (r.type === "crew") {
      if (!small2 && rh > 9 * U && rw > 16 * U) screen(Math.round(xa + rw * (0.25 + 0.5 * D.a)) - 3 * U, top + 2 * U + 1, 6 * U, 3 * U + 1, LIGHTS[3], 2);
      furnish([["bunk", "bunk", "locker", "locker", "plant"], ["table", "locker", "bunk", "plant", "bunk"], ["locker", "bunk", "table", "bunk", "locker"]][D.kind]);
    } else if (r.type === "bridge") {
      if (!small2 && rh > 9 * U) {
        const bw = Math.min(Math.round(rw * 0.5), 22 * U), bh = Math.min(7 * U, Math.round(rh * 0.38));
        screen(Math.round(cx - bw / 2 + (D.a - 0.5) * rw * 0.2), top + 2 * U + 1, bw, bh, LIGHTS[3], D.kind);
      }
      furnish([["rack", "station", "station", "chair", "station"], ["station", "chair", "station", "station", "rack"], ["rack", "rack", "station", "station", "station"]][D.kind2]);
    } else if (r.type === "cargo") {
      furnish(D.order < 0.5 ? ["crates", "crates", "drums", "crates"] : ["drums", "crates", "crates", "crates"], xa + U, xb - U);
    } else if (r.type === "weapons") {
      const has = (kind) => guns.includes(kind), main = has("missile") && has("cannon") ? D.order < 0.5 ? "missiles" : "shells" : has("missile") ? "missiles" : has("beam") && !has("cannon") ? "cells" : "shells", side = has("beam") && main !== "cells" ? "cells" : main === "shells" ? "ammo" : "hoist";
      furnish(D.kind === 0 ? [main, "hoist", side, "console", side] : D.kind === 1 ? ["console", side, "hoist", main, main] : [side, main, "console", "hoist", main]);
    } else if (r.type === "fuel") {
      const R = TANKS[D.tint], kind = small2 ? 0 : D.kind;
      if (kind === 1 && rh >= 12 * U) {
        const rows = Math.max(1, Math.min(3, rh / (8 * U) | 0)), th = Math.min(7 * U, ((rh - 2 * U) / rows | 0) - U);
        for (let i = 0; i < rows; i++) {
          const y = mid.f - (i + 1) * (th + U);
          tube(xa + 3 * U, y, rw - 6 * U, th, R, true, 2);
          stripes(xa + 3 * U + Math.round((rw - 6 * U) * (0.2 + 0.5 * D.a)), y + 1, 2 * U, th - 2, 2);
          for (const sx of [xa + 5 * U, xb - 6 * U]) for (let j = 0; j < U; j++) for (let q = 0; q < 2 * U; q++) put(sx + q, y + th + j, STEEL[2], 2);
        }
      } else if (kind === 2 && rh >= 10 * U) {
        const rad = Math.min(rh * 0.4, 9 * U), cnt = Math.max(1, (rw - 2 * U) / (rad * 2 + 2 * U) | 0), gap = (rw - cnt * rad * 2) / (cnt + 1);
        for (let i = 0; i < cnt; i++) {
          const sx = xa + gap * (i + 1) + rad * (2 * i + 1), sp = span(Math.round(sx - 2 * U), Math.round(sx + 2 * U)) || mid, sy = sp.f - 2 * U - rad;
          disc(sx, sy, rad, (d, px, py) => {
            const lx = (px - sx) / rad, ly = (py - sy) / rad, t = lx * 0.5 + ly * 0.7;
            return d > 0.9 ? R[0] : Math.abs(py + 0.5 - sy) < U * 0.6 ? R[1] : t < -0.45 ? R[4] : t < -0.1 ? R[3] : t < 0.4 ? R[2] : R[1];
          }, 2);
          for (let j = 0; j < 2 * U; j++) for (let q = -2 * U; q <= 2 * U; q++) if (Math.abs(q) > 2 * U - 2 - j || j === 2 * U - 1) put(sx + q, sp.f - 1 - j, STEEL[2], 2);
        }
      } else {
        const cnt = Math.max(1, Math.round(rw / (12 * U))), tw = Math.max(4, Math.min(10 * U, ((rw - 2 * U) / cnt | 0) - 2 * U)), gap = (rw - cnt * tw) / (cnt + 1);
        for (let i = 0; i < cnt; i++) {
          const x = Math.round(xa + gap * (i + 1) + tw * i), sp = span(x, x + tw - 1);
          if (!sp || sp.h < 5 * U) continue;
          const y = sp.c + 3 * U, bh = sp.f - y;
          tube(x, y, tw, bh, R, false, 2);
          if (bh > 8 * U) stripes(x + 1, y + Math.round(bh * 0.3), tw - 2, 2 * U, 2);
          for (let j = 0; j < Math.min(bh - 4, 6 * U); j++) put(x + tw - 2, sp.f - 2 - j, j < Math.round(D.dots[i] * 6 * U) ? LIGHTS[0] : STEEL[0], 2);
          for (let j = sp.c + U + 1; j < y; j++) {
            put(x + (tw >> 1), j, STEEL[3], 2);
            put(x + (tw >> 1) + 1, j, STEEL[1], 2);
          }
          put(x + 1, sp.f - 2, C("#e04a30"), 2);
        }
      }
    } else if (r.type === "reactor") {
      const kind = small2 ? 0 : D.kind, hot = kind === 1 ? ramp("#1e5a78", "#3aa0d0", "#9fe6ff", "#f0fcff") : ramp("#8a2a14", "#f0701e", "#ffd24a", "#fffbe0");
      const core = (sx, sy, R) => {
        glow(sx, sy, R * 2.6, hot[1], 1);
        for (const [dx, dy] of [[1, 0], [-1, 0]]) for (let i = R * 1.1; i < rw; i++) {
          const x = Math.round(sx + dx * i);
          put(x, sy - 1, C("#2a5a6a"));
          put(x, sy, (x & 3) === 0 ? C("#d0f8ff") : C("#7fe0ff"));
          put(x, sy + 1, C("#1c3c4a"));
          if ((x - xa) % (6 * U) === 0) for (let j = -2; j <= 2; j++) put(x, sy + j, STEEL[3]);
        }
        for (let y = Math.round(sy + R); y < mid.f; y++) for (let q = -U; q <= U; q++) put(sx + q, y, q < 0 ? STEEL[3] : STEEL[1]);
        for (let y = mid.c + U + 1; y < sy - R; y++) {
          put(sx - 1, y, STEEL[3]);
          put(sx, y, STEEL[1]);
        }
        disc(sx, sy, R * 1.2, (d, px, py) => {
          const up = px + py < sx + sy;
          return d > 0.9 ? STEEL[0] : d > 0.74 ? up ? STEEL[4] : STEEL[2] : d > 0.68 ? STEEL[0] : d > 0.5 ? dith(px, py) < 0.5 ? hot[0] : hot[1] : d > 0.3 ? dith(px, py) < 0.4 ? hot[1] : hot[2] : hot[3];
        }, 5);
        for (let a = 0; a < 8; a++) put(sx + Math.cos(a * 0.785 + 0.39) * R * 0.98, sy + Math.sin(a * 0.785 + 0.39) * R * 0.98, STEEL[0], 5);
      };
      if (kind === 1 && rh >= 12 * U) {
        const x = Math.round(cx), y0 = mid.c + 3 * U, y1 = mid.f - 2 * U;
        glow(cx, cy, rh * 0.9, hot[1], 1);
        for (let y = y0; y <= y1; y++) for (let q = -2 * U; q <= 2 * U; q++) {
          const a = Math.abs(q) / (2 * U), band = (y - y0) % (4 * U) === 0;
          put(x + q, y, band ? q < 0 ? STEEL[4] : STEEL[2] : a > 0.8 ? STEEL[0] : a > 0.5 ? hot[1] : a > 0.2 ? hot[2] : hot[3], 5);
        }
        for (const y of [y0 - 2 * U, y1 + 1]) box(x - 4 * U, y, 8 * U + 1, 2 * U, STEEL, 4);
        for (const sx of [x - 7 * U, x + 5 * U]) for (let y = y0 + U; y < y1 - 2 * U; y += 3 * U) box(sx, y, 3 * U, 2 * U, [STEEL[0], C("#6a3a1c"), C("#b06a30"), C("#e8a860")], 4);
      } else if (kind === 2 && rw > rh * 1.9 && rh >= 9 * U) {
        const R = Math.min(rh * 0.3, rw * 0.16);
        core(Math.round(cx - rw * 0.22), Math.round(cy), R);
        core(Math.round(cx + rw * 0.22), Math.round(cy), R);
      } else core(Math.round(cx), Math.round(cy), Math.max(2, Math.min(rw, rh) * 0.34));
      if (!small2) {
        for (let x = xa + 1; x < xb; x++) if (own2(x, fl[x - X0])) put(x, fl[x - X0], ((x - xa) / (2 * U) | 0) % 2 ? C("#f0cc30") : C("#18180c"), 2);
        const at = D.order < 0.5 ? xa + 2 * U : xb - 6 * U, sp = span(at, at + 3 * U);
        if (sp && rw > 22 * U) make.console(at, sp, 3);
      }
    } else if (r.type === "engine") {
      const rows = Math.max(1, rh / (9 * U) | 0), th = Math.max(3, Math.min(6 * U, ((rh - U) / rows | 0) - 2 * U)), R = [STEEL[0], C("#2a3244"), C("#434e66"), C("#6c7a96"), C("#a0aec8")], x1 = small2 ? xb - U : xb - 6 * U, block = !small2 && D.kind === 2 && rows > 1;
      if (block) {
        const y0 = top + 3 * U, bh = mid.f - y0 - U;
        box(xa + 2 * U, y0, x1 - xa - 2 * U, bh, R, 3);
        for (let x = xa + 3 * U; x < x1 - U; x += 2) for (let y = y0 + 2; y < y0 + bh * 0.45; y++) put(x, y, R[x % 4 ? 3 : 1]);
        const sy = Math.round(y0 + bh * 0.7);
        glow((xa + x1) / 2, sy, bh * 0.6, C("#4fd8ff"), 0.8);
        for (let x = xa + 4 * U; x < x1 - 2 * U; x++) for (let j = -U; j <= U; j++) put(x, sy + j, j === 0 ? C("#e0fbff") : Math.abs(j) === U ? STEEL[0] : x & 3 ? C("#4fd8ff") : C("#b8f4ff"), 4);
      } else for (let i = 0; i < rows; i++) {
        const y = Math.round(top + U + 1 + (i + 0.5) * (rh - U) / rows - th / 2);
        tube(xa + U, y, x1 - xa - U, th, R, true, 3);
        for (let x = xa + U + 3 * U; x < x1 - 1; x += 6 * U) for (let j = 0; j < th; j++) {
          put(x, y + j, R[0]);
          put(x + 1, y + j, j < th * 0.4 ? R[4] : R[2]);
        }
        for (let x = xa + U; x < x1; x++) {
          put(x, y + th + (U > 1 ? 1 : 0), (x - xa) % (3 * U) ? C("#4fd8ff") : C("#e0fbff"), 3);
          tone(x, y + th + 1 + (U > 1 ? 1 : 0), 1.3, C("#4fd8ff"), 0.2);
        }
      }
      if (!small2) {
        box(x1 + U, top + 3 * U, 3 * U, Math.max(4 * U, mid.f - top - 5 * U), STEEL, 3);
        for (let j = 0; j < 6; j++) lit(x1 + U + 1 + j % Math.max(1, 3 * U - 2), top + 3 * U + 2 + j * 2, j);
      }
    }
  }

  // src/ship.js
  function mulberry2(a) {
    return () => {
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var hash = (x, y, s = 0) => {
    let h = Math.imul(x * 374761393 + y * 668265263 + s * 2147483647, 1274126177);
    h ^= h >>> 13;
    h = Math.imul(h, 1103515245);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  };
  var BAYER2 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  var dith2 = (x, y) => (BAYER2[y & 3][x & 3] + 0.5) / 16;
  var rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  var clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  var FACTIONS2 = {
    settlers: { name: "settlers", hull: ["#0d130f", "#1b281e", "#2f4233", "#4a634d", "#6d8a6c", "#9cb894", "#d8e8cc"], accent: ["#3d2a0c", "#d08a2a", "#ffd07a"], win: "#fff2b0", family: "round", glass: "bubble", door: "plug" },
    corp: { name: "corp", hull: ["#0a0e1a", "#161f33", "#24324e", "#394e70", "#587398", "#86a2c0", "#c8dcea"], accent: ["#6a2a14", "#c8541e", "#ffa050"], win: "#ffe9a8", family: "straight", glass: "raked", door: "blast" },
    pirates: { name: "pirates", hull: ["#140b0e", "#2b1517", "#4a211c", "#6e3324", "#965032", "#c07a4c", "#eab884"], accent: ["#3a3a30", "#8a8a70", "#e8e4c0"], win: "#7dffd8", family: "round", glass: "bands", door: "iris" },
    cult: { name: "cult", hull: ["#08070d", "#13111b", "#201d2c", "#322e42", "#4b465e", "#6f6a84", "#a29eb4"], accent: ["#5a0f1c", "#b01e2c", "#ff5a48"], win: "#ff8a6a", family: "round", glass: "slit", door: "iris" },
    nomads: { name: "nomads", hull: ["#12100a", "#272213", "#433a1f", "#655a2e", "#8c7f44", "#b6a868", "#e6da9c"], accent: ["#17404a", "#2e7a84", "#7fd4d0"], win: "#ffd98a", family: "straight", glass: "bomber", door: "blast" },
    independent: { name: "independent", hull: ["#0b0c0e", "#17191d", "#272b31", "#3b4048", "#555c66", "#7b838e", "#b3bac2"], accent: ["#3a2e08", "#c8a020", "#f4dc6a"], win: "#fff2b0", family: "straight", glass: "plain", door: "double" }
  };
  for (const id in FACTIONS2) Object.assign(FACTIONS2[id], { label: FACTIONS[id].name, short: FACTIONS[id].short, colour: FACTIONS[id].colour });
  var FACTION_ALIAS2 = { ...FACTION_ALIAS };
  var LIVERIES2 = {
    police: {
      name: "police",
      label: LIVERIES.police.name,
      short: LIVERIES.police.short,
      colour: LIVERIES.police.colour,
      base: LIVERIES.police.base,
      hull: ["#0a0e16", "#1a2230", "#39465a", "#7e8ea2", "#c2ccd6", "#e6ecf2", "#ffffff"],
      accent: ["#0c2a8a", "#1e5aff", "#8ab4ff"],
      win: "#fff2b0"
    }
  };
  var PX_PER_M = 7.8;
  var COCKPIT = { len: Math.round(4.5 * PX_PER_M), tall: Math.round(2.5 * PX_PER_M) };
  var GLASS2 = {
    bubble: { cols: [0, 0.2, 0.4, 0.62, 1.01], rows: [0, 0.28, 1.01], noseRows: [0, 0.24, 1.01], r: 2.2, sill: 0.62 },
    // roof lights over tall side windows, a bubble front
    raked: { cols: [0, 0.22, 0.44, 0.66, 1.01], rows: [0, 0.5, 1.01], r: 0, rake: 0.14, sill: 0.56 },
    // panes two high, raked aft
    plain: { cols: [0, 0.25, 0.5, 0.75, 1.01], rows: [0, 0.5, 1.01], r: 0, sill: 0.56 },
    // two by two, upright
    bands: { cols: [0, 0.18, 0.36, 0.56, 1.01], rows: [0, 0.22, 0.62, 1.01], noseRows: [0, 0.22, 1.01], r: 1.6, sill: 0.56 },
    // rounded bands: a roof row and two rows down her side
    slit: { cols: [0, 0.3, 0.6, 1.01], rows: [0, 0.35, 1.01], noseRows: [0, 0.35, 1.01], r: 1.2, sill: 0.34 },
    // narrow dark bands, little glass
    wrap: { cols: [0, 0.22, 0.78, 1.01], rows: [0, 1.01], noseRows: [0, 1.01], r: 1, belt: 0.52, end: 0.74, min: 2 },
    // a hardtop's greenhouse: a back light, one long side window with no pillar, a raked windshield; it ends where the hood begins (end: a share of her length) and sits on her belt line (belt: a share of her height); min: the fewest rows of glass, so it runs down the raked ends too
    bomber: { polar: true, fx: -7, rings: [0, 22, 36, 49, 65], sect: [0.5, 0.74, 0.84, 0.91, 0.96, 1.01], sill: 0.62 }
    // a bomber's nose: frames fanning back from the tip, crossed by hoops (px at scale 1)
  };
  var smoothSec = (sec, n = 6) => sec.flatMap(([t0, t1, a0, a1, b0, b1, cap]) => a0 === a1 && b0 === b1 ? [[t0, t1, a0, a1, b0, b1]] : Array.from({ length: n }, (_, q) => {
    const f = (u) => cap ? 1 - Math.sqrt(1 - u * u) : u * u * (3 - 2 * u), u0 = f(q / n), u1 = f((q + 1) / n);
    return [t0 + (t1 - t0) * q / n, t0 + (t1 - t0) * (q + 1) / n, a0 + (a1 - a0) * u0, a0 + (a1 - a0) * u1, b0 + (b1 - b0) * u0, b0 + (b1 - b0) * u1];
  }));
  function scaled(sp, k) {
    if (k === 1) return sp;
    const d = (a, idx) => a && a.map((q) => q.map((v, i) => idx.includes(i) && typeof v === "number" ? v * k : v));
    return { ...sp, w: sp.w * k, h: sp.h * k, blocks: d(sp.blocks, [2, 3, 4]), under: d(sp.under, [2, 3, 4]), pods: d(sp.pods, [2, 3]), cont: d(sp.cont, [2]), skids: d(sp.skids, [2]), fin: sp.fin && sp.fin * k, sag: sp.sag != null ? sp.sag * k : sp.sag, skeg: sp.skeg != null ? sp.skeg * k : sp.skeg };
  }
  var ROOMS2 = {
    bridge: { label: "BRIDGE", crewed: true },
    reactor: { label: "REACTOR", crewed: false },
    engine: { label: "ENGINE", crewed: false },
    weapons: { label: "GUNS", crewed: true },
    fuel: { label: "FUEL", crewed: false },
    cargo: { label: "CARGO", crewed: false },
    crew: { label: "CREW", crewed: true }
  };
  var TYPES = {
    // 8 m: a cab-forward pod, the cockpit half the ship, a hold and the reactor behind it
    shuttle: {
      name: "SHUTTLE",
      fac: "settlers",
      len: 8,
      w: 62,
      h: 40,
      armor: 1,
      sag: 1,
      deck: [0.2, 0.82],
      sec: [[0, 0.1, 0.44, 0.31, 0.66, 0.76], [0.1, 0.32, 0.31, 0.2, 0.76, 0.82], [0.32, 0.7, 0.2, 0.2, 0.82, 0.82], [0.7, 1, 0.2, 0.52, 0.82, 0.6, 1]],
      bells: [0.5],
      rows: [[["engine", 0.14], ["reactor", 0.09], ["cargo", 0.1], ["bridge", 0.67]]],
      skids: [[0.3, 0.76, 3]],
      fin: 6,
      skeg: 0,
      guns: []
    },
    // 10 m: a fast packet boat, a long cabin over a slim hold, one gun
    courier: {
      name: "COURIER",
      fac: "nomads",
      len: 10,
      w: 78,
      h: 44,
      armor: 1,
      sag: 1,
      deck: [0.24, 0.8],
      sec: [[0, 0.08, 0.44, 0.3, 0.66, 0.76], [0.08, 0.5, 0.3, 0.25, 0.76, 0.8], [0.5, 0.86, 0.25, 0.25, 0.8, 0.78], [0.86, 1, 0.25, 0.48, 0.78, 0.6, 1]],
      bells: [0.5],
      rows: [[["engine", 0.2], ["reactor", 0.16], ["weapons", 0.07], ["cargo", 0.07], ["bridge", 0.5]]],
      blocks: [[0.16, 0.36, 3, 1, 2]],
      fin: 7,
      guns: [[0.38, "top", "cannon"]]
    },
    // 13 m: a stout pusher, a big engine block aft, landing skids
    tug: {
      name: "TUG",
      fac: "pirates",
      len: 13,
      w: 101,
      h: 50,
      armor: 1,
      sag: 1,
      deck: [0.22, 0.8],
      sec: [[0, 0.1, 0.42, 0.24, 0.68, 0.8], [0.1, 0.66, 0.24, 0.22, 0.8, 0.82], [0.66, 1, 0.22, 0.5, 0.82, 0.62, 1]],
      bells: [0.3, 0.7],
      rows: [[["engine", 0.28], ["reactor", 0.12], ["cargo", 0.18], ["bridge", 0.42]]],
      blocks: [[0.08, 0.26, 6, 2, 2]],
      under: [[0.3, 0.56, 3, 2, 2]],
      skids: [[0.48, 0.74, 3]],
      guns: []
    },
    // 15 m: a dogfighter, a gun on her back and one under, a pod over her engines, a small hold for what she takes
    fighter: {
      name: "FIGHTER",
      fac: "pirates",
      len: 15,
      w: 117,
      h: 50,
      armor: 1,
      sag: 1,
      deck: [0.26, 0.76],
      sec: [[0, 0.08, 0.42, 0.3, 0.64, 0.74], [0.08, 0.55, 0.3, 0.26, 0.74, 0.76], [0.55, 0.76, 0.26, 0.26, 0.76, 0.74], [0.76, 1, 0.26, 0.5, 0.74, 0.58, 1]],
      bells: [0.5],
      rows: [[["engine", 0.2], ["reactor", 0.14], ["weapons", 0.1], ["cargo", 0.2], ["bridge", 0.36]]],
      blocks: [[0.3, 0.5, 4, 2, 3]],
      under: [[0.26, 0.46, 3, 1, 2]],
      pods: [[0, 0.22, 2, 6, "top"]],
      fin: 9,
      guns: [[0.4, "top", "cannon"], [0.5, "bot", "cannon"]]
    },
    // 15 m: the police cutter: the fighter's hull with a crew room where her hold was, one gun on her back
    cutter: {
      name: "CUTTER",
      fac: "corp",
      len: 15,
      w: 117,
      h: 50,
      armor: 1,
      sag: 1,
      deck: [0.26, 0.76],
      sec: [[0, 0.08, 0.42, 0.3, 0.64, 0.74], [0.08, 0.55, 0.3, 0.26, 0.74, 0.76], [0.55, 0.76, 0.26, 0.26, 0.76, 0.74], [0.76, 1, 0.26, 0.5, 0.74, 0.58, 1]],
      bells: [0.5],
      rows: [[["engine", 0.2], ["reactor", 0.14], ["weapons", 0.14], ["crew", 0.14], ["bridge", 0.38]]],
      blocks: [[0.3, 0.5, 4, 2, 3]],
      under: [[0.26, 0.46, 3, 1, 2]],
      pods: [[0, 0.22, 2, 6, "top"]],
      fin: 9,
      guns: [[0.4, "top", "cannon"]]
    },
    // 19 m: fast and well armed for her size, pods above and below
    interceptor: {
      name: "INTERCEPTOR",
      fac: "corp",
      len: 19,
      w: 148,
      h: 56,
      armor: 2,
      sag: 1,
      deck: [0.28, 0.74],
      sec: [[0, 0.05, 0.38, 0.28, 0.66, 0.74], [0.05, 0.6, 0.28, 0.26, 0.74, 0.76], [0.6, 0.88, 0.26, 0.26, 0.76, 0.72], [0.88, 1, 0.26, 0.46, 0.72, 0.58]],
      bells: [0.35, 0.7],
      rows: [[["engine", 0.2], ["reactor", 0.15], ["weapons", 0.17], ["crew", 0.16], ["bridge", 0.32]]],
      blocks: [[0.4, 0.6, 5, 3, 4]],
      pods: [[0, 0.18, 3, 6, "top"], [0, 0.18, 3, 6, "bot"]],
      fin: 10,
      guns: [[0.34, "top", "cannon"], [0.6, "bot", "cannon"], [0.72, "top", "missile"]]
    },
    // 20 m: a working boat with boxes lashed on her back, unarmed
    hauler: {
      name: "HAULER",
      fac: "pirates",
      len: 20,
      w: 156,
      h: 70,
      armor: 1,
      sag: 2,
      deck: [0.3, 0.78],
      sec: [[0, 0.07, 0.42, 0.3, 0.7, 0.78], [0.07, 0.8, 0.3, 0.3, 0.78, 0.78], [0.8, 1, 0.3, 0.52, 0.78, 0.6, 1]],
      bells: [0.3, 0.7],
      rows: [[["engine", 0.18], ["reactor", 0.12], ["cargo", 0.22], ["cargo", 0.2], ["bridge", 0.28]]],
      cont: [[0.1, 0.42, 8, "top"], [0.46, 0.68, 8, "top"]],
      mast: 0.7,
      guns: []
    },
    // 21 m: a raider, a deckhouse and a gun tower, a pod over her stern
    gunship: {
      name: "GUNSHIP",
      fac: "pirates",
      len: 21,
      w: 164,
      h: 66,
      armor: 1,
      sag: 2,
      deck: [0.28, 0.76],
      sec: [[0, 0.08, 0.4, 0.28, 0.68, 0.76], [0.08, 0.5, 0.28, 0.27, 0.76, 0.78], [0.5, 0.8, 0.27, 0.27, 0.78, 0.74], [0.8, 1, 0.27, 0.5, 0.74, 0.58, 1]],
      bells: [0.35, 0.7],
      rows: [[["engine", 0.18], ["fuel", 0.1], ["reactor", 0.14], ["weapons", 0.16], ["cargo", 0.14], ["bridge", 0.28]]],
      blocks: [[0.4, 0.6, 6, 2, 4], [0.45, 0.55, 10, 1, 3]],
      under: [[0.3, 0.6, 4, 2, 3]],
      pods: [[0, 0.2, 3, 7, "top"]],
      mast: 0.5,
      guns: [[0.32, "top", "cannon"], [0.5, "bot", "cannon"]]
    },
    // 26 m: two decks of hold, boxes on her back and under her belly, a missile rack
    freighter: {
      name: "FREIGHTER",
      fac: "nomads",
      len: 26,
      w: 203,
      h: 100,
      armor: 1,
      sag: 0,
      deck: [0.29, 0.74],
      sec: [[0, 0.05, 0.38, 0.29, 0.66, 0.74], [0.05, 0.88, 0.29, 0.29, 0.74, 0.74], [0.88, 0.96, 0.29, 0.36, 0.74, 0.65], [0.96, 1, 0.36, 0.46, 0.65, 0.56]],
      bells: [0.3, 0.7],
      rows: [[["engine", 0.17], ["reactor", 0.14], ["crew", 0.2], ["weapons", 0.15], ["cargo", 0.12], ["bridge", 0.22]], [["engine", 0.17], ["fuel", 0.12], ["cargo", 0.26], ["cargo", 0.25], ["cargo", 0.2]]],
      cont: [[0.12, 0.42, 10, "top"], [0.5, 0.72, 10, "top"], [0.14, 0.7, 9, "bot"]],
      mast: 0.76,
      guns: [[0.47, "top", "cannon"], [0.8, "bot", "missile"]]
    },
    // 27 m: two decks, a faceted hull with chamfered ends, a deckhouse and sensor tower amidships
    corvette: {
      name: "CORVETTE",
      fac: "corp",
      len: 27,
      w: 211,
      h: 96,
      armor: 2,
      sag: 2,
      deck: [0.29, 0.75],
      sec: [[0, 0.04, 0.37, 0.29, 0.67, 0.75], [0.04, 0.5, 0.29, 0.29, 0.75, 0.75], [0.5, 0.53, 0.29, 0.31, 0.75, 0.74], [0.53, 0.92, 0.31, 0.31, 0.74, 0.72], [0.92, 0.975, 0.31, 0.38, 0.72, 0.64], [0.975, 1, 0.38, 0.47, 0.64, 0.56]],
      bells: [0.3, 0.7],
      rows: [[["engine", 0.17], ["reactor", 0.15], ["weapons", 0.15], ["crew", 0.18], ["cargo", 0.15], ["bridge", 0.2]], [["engine", 0.17], ["fuel", 0.13], ["cargo", 0.18], ["crew", 0.2], ["weapons", 0.32]]],
      blocks: [[0.4, 0.6, 7, 3, 4], [0.45, 0.55, 13, 1, 3], [0.7, 0.76, 3, 1, 2]],
      under: [[0.36, 0.58, 4, 2, 2], [0.2, 0.3, 3, 1, 1]],
      pods: [[0, 0.2, 3, 7, "top"], [0, 0.2, 3, 7, "bot"]],
      mast: 0.5,
      guns: [[0.26, "top", "cannon"], [0.66, "top", "beam"], [0.62, "bot", "cannon"]]
    },
    // 30 m: a gun platform, four guns, a tower aft of her middle, a pod under her stern
    destroyer: {
      name: "DESTROYER",
      fac: "corp",
      len: 30,
      w: 234,
      h: 104,
      armor: 2,
      sag: 2,
      deck: [0.27, 0.76],
      sec: [[0, 0.04, 0.36, 0.28, 0.68, 0.76], [0.04, 0.45, 0.28, 0.26, 0.76, 0.78], [0.45, 0.5, 0.26, 0.29, 0.78, 0.76], [0.5, 0.92, 0.29, 0.29, 0.76, 0.73], [0.92, 0.975, 0.29, 0.37, 0.73, 0.64], [0.975, 1, 0.37, 0.46, 0.64, 0.56]],
      bells: [0.3, 0.7],
      rows: [[["engine", 0.17], ["weapons", 0.16], ["crew", 0.15], ["weapons", 0.16], ["cargo", 0.14], ["bridge", 0.22]], [["engine", 0.17], ["fuel", 0.13], ["reactor", 0.2], ["weapons", 0.2], ["cargo", 0.3]]],
      blocks: [[0.56, 0.76, 8, 2, 5], [0.6, 0.7, 14, 1, 3], [0.2, 0.42, 4, 2, 2]],
      under: [[0.3, 0.56, 5, 2, 3]],
      pods: [[0, 0.17, 3, 8, "bot"]],
      fin: 12,
      mast: 0.65,
      guns: [[0.25, "top", "cannon"], [0.48, "top", "cannon"], [0.44, "bot", "missile"], [0.66, "bot", "cannon"]]
    },
    // 30 m: tanks below and behind, unarmed, a long blister under her belly
    tanker: {
      name: "TANKER",
      fac: "nomads",
      len: 30,
      w: 234,
      h: 92,
      armor: 1,
      sag: 2,
      deck: [0.3, 0.76],
      sec: [[0, 0.05, 0.4, 0.3, 0.68, 0.76], [0.05, 0.88, 0.3, 0.3, 0.76, 0.76], [0.88, 0.96, 0.3, 0.37, 0.76, 0.66], [0.96, 1, 0.37, 0.46, 0.66, 0.56]],
      bells: [0.3, 0.7],
      rows: [[["engine", 0.17], ["reactor", 0.13], ["crew", 0.14], ["fuel", 0.2], ["fuel", 0.16], ["bridge", 0.2]], [["engine", 0.17], ["fuel", 0.21], ["fuel", 0.21], ["fuel", 0.21], ["cargo", 0.2]]],
      blocks: [[0.2, 0.3, 4, 1, 1], [0.44, 0.54, 4, 1, 1]],
      under: [[0.12, 0.72, 6, 3, 4]],
      mast: 0.76,
      guns: []
    },
    // 33 m: ore and bulk in two decks, boxes on her back and belly, one gun
    bulker: {
      name: "BULKER",
      fac: "settlers",
      len: 33,
      w: 257,
      h: 112,
      armor: 1,
      sag: 0,
      deck: [0.3, 0.76],
      sec: [[0, 0.06, 0.4, 0.3, 0.68, 0.76], [0.06, 0.9, 0.3, 0.3, 0.76, 0.76], [0.9, 1, 0.3, 0.5, 0.76, 0.6, 1]],
      bells: [0.25, 0.5, 0.75],
      rows: [[["engine", 0.16], ["reactor", 0.12], ["crew", 0.14], ["weapons", 0.12], ["cargo", 0.26], ["bridge", 0.2]], [["engine", 0.16], ["fuel", 0.1], ["cargo", 0.26], ["cargo", 0.26], ["cargo", 0.22]]],
      cont: [[0.08, 0.4, 12, "top"], [0.5, 0.74, 12, "top"], [0.1, 0.74, 11, "bot"]],
      mast: 0.78,
      guns: [[0.48, "top", "cannon"]]
    },
    // 35 m: a line warship, an armour belt, five guns, pods above and below
    frigate: {
      name: "FRIGATE",
      fac: "corp",
      len: 35,
      w: 273,
      h: 112,
      armor: 3,
      sag: 2,
      deck: [0.27, 0.77],
      sec: [[0, 0.04, 0.38, 0.3, 0.66, 0.76], [0.04, 0.24, 0.3, 0.3, 0.76, 0.76], [0.24, 0.28, 0.3, 0.27, 0.76, 0.78], [0.28, 0.6, 0.27, 0.27, 0.78, 0.78], [0.6, 0.66, 0.27, 0.31, 0.78, 0.74], [0.66, 0.93, 0.31, 0.31, 0.74, 0.72], [0.93, 0.98, 0.31, 0.39, 0.72, 0.63], [0.98, 1, 0.39, 0.47, 0.63, 0.56]],
      bells: [0.3, 0.5, 0.7],
      rows: [[["engine", 0.16], ["weapons", 0.14], ["crew", 0.14], ["weapons", 0.14], ["crew", 0.12], ["weapons", 0.12], ["bridge", 0.18]], [["engine", 0.16], ["fuel", 0.11], ["reactor", 0.17], ["cargo", 0.16], ["weapons", 0.14], ["fuel", 0.1], ["cargo", 0.16]]],
      blocks: [[0.42, 0.6, 10, 3, 6], [0.46, 0.56, 18, 1, 4], [0.3, 0.38, 4, 1, 1], [0.68, 0.76, 4, 1, 2]],
      under: [[0.32, 0.52, 6, 2, 2], [0.56, 0.66, 4, 2, 3]],
      pods: [[0, 0.16, 4, 8, "top"], [0, 0.16, 4, 8, "bot"]],
      mast: 0.51,
      guns: [[0.2, "top", "cannon"], [0.34, "top", "missile"], [0.74, "top", "beam"], [0.36, "bot", "cannon"], [0.72, "bot", "cannon"]]
    },
    // 42 m: the biggest: seven guns, a tall citadel, a notch cut in her nose
    cruiser: {
      name: "CRUISER",
      fac: "cult",
      len: 42,
      w: 328,
      h: 132,
      armor: 3,
      sag: 2,
      deck: [0.27, 0.79],
      sec: [[0, 0.05, 0.4, 0.31, 0.66, 0.76], [0.05, 0.2, 0.31, 0.31, 0.76, 0.76], [0.2, 0.24, 0.31, 0.27, 0.76, 0.79], [0.24, 0.6, 0.27, 0.27, 0.79, 0.79], [0.6, 0.66, 0.27, 0.31, 0.79, 0.74], [0.66, 0.93, 0.31, 0.31, 0.74, 0.72], [0.93, 1, 0.31, 0.48, 0.72, 0.58, 1]],
      bells: [0.2, 0.4, 0.6, 0.8],
      rows: [[["engine", 0.14], ["weapons", 0.12], ["crew", 0.12], ["weapons", 0.12], ["crew", 0.1], ["weapons", 0.12], ["cargo", 0.1], ["bridge", 0.18]], [["engine", 0.14], ["fuel", 0.1], ["reactor", 0.16], ["weapons", 0.12], ["cargo", 0.14], ["fuel", 0.08], ["weapons", 0.12], ["cargo", 0.14]]],
      blocks: [[0.4, 0.6, 12, 3, 7], [0.44, 0.56, 22, 2, 5], [0.26, 0.36, 5, 1, 1], [0.68, 0.8, 5, 1, 3]],
      under: [[0.28, 0.5, 8, 2, 2], [0.54, 0.64, 5, 2, 3]],
      pods: [[0, 0.14, 4, 9, "top"], [0, 0.14, 4, 9, "bot"]],
      mast: 0.5,
      guns: [[0.18, "top", "cannon"], [0.33, "top", "missile"], [0.72, "top", "beam"], [0.3, "bot", "cannon"], [0.58, "bot", "beam"], [0.75, "bot", "missile"]]
    }
  };
  var PAINT_OF = (id) => ({ hull: COCKPIT_PAINT[id].frame.slice(), accent: COCKPIT_PAINT[id].accent.slice() });
  var HULLS = {
    // PC-17 (cockpit1, was Civix): a cab-forward runabout: a slim tail boom, a tall cabin, a slung engine pod, a tail fin
    civix: {
      name: "PC-17",
      cockpit: "cockpit1",
      len: 17.7,
      w: 138,
      h: 68,
      armor: 1,
      deck: [0.3, 0.75],
      sec: [[0, 0.24, 0.46, 0.44, 0.6, 0.62], [0.24, 0.48, 0.44, 0.19, 0.62, 0.8], [0.48, 0.76, 0.19, 0.18, 0.8, 0.8], [0.76, 1, 0.18, 0.43, 0.8, 0.63, 1]],
      bells: [0.5],
      rows: [[["engine", 0.22], ["reactor", 0.12], ["crew", 0.26], ["bridge", 0.4]]],
      blocks: [[0.3, 0.44, 4, 2, 3]],
      under: [[0.5, 0.74, 3, 2, 2]],
      pods: [[0, 0.24, 3, 7, "bot"]],
      fin: 13,
      mast: 0.36,
      guns: [[0.56, "top", "cannon"]],
      style: { hull: PAINT_OF("cockpit1").hull, accent: PAINT_OF("cockpit1").accent, win: "#ffb060", family: "round", glass: "bubble", door: "plug" }
    },
    // DE-32 (cockpit6, was Takoma): a tug: a tall engine block with stacks, a low deck with lashed boxes, a tall square cab with the bomber nose
    takoma: {
      name: "DE-32",
      cockpit: "cockpit6",
      len: 32.3,
      w: 252,
      h: 78,
      armor: 1,
      sag: 0,
      deck: [0.3, 0.8],
      sec: [[0, 0.05, 0.4, 0.27, 0.68, 0.8], [0.05, 0.27, 0.27, 0.27, 0.8, 0.8], [0.27, 0.34, 0.27, 0.36, 0.8, 0.86], [0.34, 0.58, 0.36, 0.36, 0.86, 0.86], [0.58, 0.67, 0.36, 0.19, 0.86, 0.8], [0.67, 0.87, 0.19, 0.19, 0.8, 0.8], [0.87, 0.95, 0.19, 0.3, 0.8, 0.72], [0.95, 1, 0.3, 0.42, 0.72, 0.6]],
      bells: [0.3, 0.7],
      rows: [[["engine", 0.2], ["fuel", 0.12], ["cargo", 0.3], ["crew", 0.14], ["bridge", 0.24]], [["engine", 0.2], ["reactor", 0.14], ["cargo", 0.2], ["crew", 0.22], ["weapons", 0.24]]],
      blocks: [[0.07, 0.12, 9, 1, 1], [0.16, 0.21, 7, 1, 1], [0.7, 0.8, 3, 2, 2]],
      under: [[0.36, 0.56, 5, 3, 3]],
      pods: [[0, 0.2, 3, 8, "bot"]],
      cont: [[0.35, 0.57, 8, "top"]],
      fin: 9,
      mast: 0.24,
      guns: [[0.25, "top", "cannon"]],
      style: { hull: PAINT_OF("cockpit6").hull, accent: PAINT_OF("cockpit6").accent, win: "#cfe6ff", family: "straight", glass: "bomber", door: "blast" }
    },
    // FF-37 (cockpit4, was Silvrado): a hammerhead warship: a deep body under a gun tower, a narrow neck, a heavy rounded head
    silvrado: {
      name: "FF-37",
      cockpit: "cockpit4",
      len: 37.4,
      w: 292,
      h: 76,
      armor: 2,
      deck: [0.32, 0.72],
      sec: [[0, 0.07, 0.38, 0.3, 0.68, 0.75], [0.07, 0.4, 0.3, 0.28, 0.75, 0.77], [0.4, 0.55, 0.28, 0.42, 0.77, 0.63], [0.55, 0.68, 0.42, 0.42, 0.63, 0.63], [0.68, 0.8, 0.42, 0.25, 0.63, 0.77], [0.8, 0.9, 0.25, 0.25, 0.77, 0.76], [0.9, 1, 0.25, 0.43, 0.76, 0.6, 1]],
      bells: [0.5],
      rows: [[["engine", 0.16], ["fuel", 0.12], ["weapons", 0.2], ["crew", 0.24], ["bridge", 0.28]], [["engine", 0.16], ["reactor", 0.14], ["crew", 0.2], ["cargo", 0.22], ["weapons", 0.28]]],
      blocks: [[0.18, 0.4, 9, 3, 5], [0.24, 0.34, 12, 1, 3]],
      under: [[0.12, 0.44, 6, 2, 3]],
      pods: [[0, 0.18, 3, 7, "top"], [0, 0.18, 3, 7, "bot"]],
      fin: 12,
      mast: 0.3,
      guns: [[0.29, "top", "cannon"], [0.62, "top", "beam"], [0.36, "bot", "missile"]],
      style: { hull: PAINT_OF("cockpit4").hull, accent: PAINT_OF("cockpit4").accent, win: "#ff5a40", family: "round", glass: "bands", door: "iris" }
    },
    // PG-27 (cockpit5, was Aurum): a yacht: a long low bow, a deckhouse amidships, a tall fin, a keel
    aurum: {
      name: "PG-27",
      cockpit: "cockpit5",
      len: 27.4,
      w: 214,
      h: 68,
      armor: 1,
      deck: [0.36, 0.72],
      sec: [[0, 0.08, 0.45, 0.36, 0.62, 0.72], [0.08, 0.56, 0.36, 0.3, 0.72, 0.76], [0.56, 0.84, 0.3, 0.28, 0.76, 0.74], [0.84, 1, 0.28, 0.5, 0.74, 0.62]],
      bells: [0.5],
      rows: [[["engine", 0.18], ["reactor", 0.12], ["cargo", 0.14], ["crew", 0.22], ["bridge", 0.34]]],
      blocks: [[0.14, 0.46, 6, 4, 9], [0.22, 0.36, 10, 2, 4]],
      under: [[0.24, 0.4, 5, 3, 5]],
      fin: 15,
      mast: 0.3,
      guns: [[0.5, "bot", "beam"]],
      style: { hull: PAINT_OF("cockpit5").hull, accent: PAINT_OF("cockpit5").accent, win: "#ffd890", family: "straight", glass: "raked", door: "double" }
    }
  };
  var CAR_PAINT = COCKPIT_PAINT.car;
  HULLS.hardtop = {
    name: "HC-5",
    cockpit: "car",
    car: true,
    len: 5.4,
    w: 42,
    h: 24,
    armor: 1,
    sag: 0,
    deck: [0.24, 0.8],
    sec: [[0, 0.06, 0.4, 0.33, 0.72, 0.82], [0.06, 0.26, 0.33, 0.5, 0.82, 0.84], [0.26, 0.42, 0.5, 0.12, 0.84, 0.84], [0.42, 0.56, 0.12, 0.12, 0.84, 0.84], [0.56, 0.74, 0.12, 0.5, 0.84, 0.84], [0.74, 0.95, 0.5, 0.53, 0.84, 0.82], [0.95, 1, 0.53, 0.62, 0.82, 0.72, 1]],
    bells: [0.62],
    rows: [[["engine", 0.24], ["bridge", 0.5], ["reactor", 0.26]]],
    fin: 0,
    skeg: 0,
    guns: [],
    style: { hull: CAR_PAINT.hull.slice(), accent: [CAR_PAINT.frame[2], CAR_PAINT.frame[4], CAR_PAINT.frame[6]], win: "#bfe8e0", family: "round", glass: "wrap", door: "hinged" }
  };
  var GROUND = {
    buggy: { w: 23, h: 17, deck: [0.24, 0.62], sec: [[0, 0.3, 0.34, 0.3, 0.56, 0.62], [0.3, 0.42, 0.3, 0.1, 0.62, 0.62], [0.42, 0.58, 0.1, 0.1, 0.62, 0.62], [0.58, 0.72, 0.1, 0.4, 0.62, 0.62], [0.72, 1, 0.4, 0.46, 0.62, 0.56]], rows: [[["engine", 0.34], ["bridge", 0.36], ["reactor", 0.3]]], wheels: [[0.2, 4], [0.8, 4]], plainRoof: true },
    groundcar: { w: 28, h: 15, deck: [0.26, 0.74], sec: [[0, 0.06, 0.48, 0.4, 0.66, 0.74], [0.06, 0.22, 0.4, 0.38, 0.74, 0.74], [0.22, 0.34, 0.38, 0.1, 0.74, 0.74], [0.34, 0.6, 0.1, 0.1, 0.74, 0.74], [0.6, 0.76, 0.1, 0.4, 0.74, 0.74], [0.76, 0.96, 0.4, 0.44, 0.74, 0.74], [0.96, 1, 0.44, 0.52, 0.74, 0.66]], rows: [[["engine", 0.24], ["bridge", 0.46], ["reactor", 0.3]]], wheels: [[0.19, 3], [0.8, 3]] },
    van: { w: 34, h: 19, deck: [0.2, 0.78], sec: [[0, 0.04, 0.2, 0.12, 0.74, 0.78], [0.04, 0.68, 0.12, 0.12, 0.78, 0.78], [0.68, 0.82, 0.12, 0.42, 0.78, 0.78], [0.82, 0.97, 0.42, 0.48, 0.78, 0.78], [0.97, 1, 0.48, 0.56, 0.78, 0.72]], rows: [[["engine", 0.14], ["cargo", 0.42], ["bridge", 0.26], ["reactor", 0.18]]], wheels: [[0.18, 3], [0.8, 3]], plainRoof: true }
  };
  var CIVIL = ["#c8483a", "#d99a2b", "#3f7fbf", "#4f9a6a", "#8a8f98", "#d8d2c0", "#7a4fa0", "#2f8f96"].map(rgb);
  var CHROME = ["#5a6068", "#aab2bc", "#eef2f6"];
  var hex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  var ramp7 = (c) => [0.16, 0.34, 0.52, 0.72, 0.9, 1.08, 1.3].map((m, i) => hex(c.map((v) => i < 5 ? v * m : v + (255 - v) * (m - 1) * 1.6)));
  function buildVehicle(id, opt = {}) {
    const v = VEHICLES[id];
    if (!v) throw new Error("ship-gen: no vehicle " + id);
    if (!v.ground) return buildShip(v.ship === "car" ? { ...opt, cockpit: "car" } : { ...opt, type: v.ship });
    const seed = opt.seed ?? (opt.address ? seedOf(opt.address) & 2147483647 : 1), tech = opt.tech || 1, paint2 = opt.paint ? rgb(opt.paint) : CIVIL[mulberry2(seed ^ 20973)() * CIVIL.length | 0];
    const s = buildShip({ seed, scale: opt.scale, type: {
      ...GROUND[id],
      id,
      name: v.name,
      len: v.len,
      car: true,
      ground: true,
      drive: v.drive[tech],
      armor: 1,
      sag: 0,
      bells: [],
      fin: 0,
      skeg: 0,
      guns: [],
      style: { hull: ramp7(paint2), accent: CHROME, win: "#bfe8e0", family: "round", glass: "wrap", door: "hinged" }
    } });
    s.vehicle = id;
    s.drive = v.drive[tech];
    return s;
  }
  for (const id in TYPES) {
    const c = SHIP_TYPES[id];
    TYPES[id].id = id;
    if (c) Object.assign(TYPES[id], { role: c.role, maker: c.maker, field: c.field.slice() }, c.livery ? { livery: c.livery } : null);
  }
  var CUT = Object.fromEntries(Object.entries(CUTS).map(([id, c]) => [id, { grid: c.rows.split("/").map((r) => r.replace(/(\d+)(.)/g, (_, n, ch) => ch.repeat(+n))), gw: c.w, gh: c.h, sill: c.sill }]));
  for (const id in CUT) if (TYPES[id]) TYPES[id].glass = id;
  for (const id in HULLS) {
    const c = COCKPITS[HULLS[id].cockpit];
    if (c) Object.assign(HULLS[id], { role: c.role, maker: c.maker, field: c.field.slice() });
  }
  var HULL_OF = Object.fromEntries(Object.keys(COCKPITS).filter((id) => COCKPITS[id].hull).map((id) => [id, COCKPITS[id].hull]));
  var CONT = [["#3a2a16", "#8a6434", "#b08848", "#dab46c"], ["#123c3a", "#2a726c", "#3c9488", "#7fd4c0"], ["#3a1a14", "#8a3c28", "#b05438", "#e08a5c"], ["#1c2030", "#3c4660", "#566486", "#8ea0c0"], ["#2c2c2c", "#666a6a", "#8a9090", "#c4caca"]].map((r) => r.map((hx) => [parseInt(hx.slice(1, 3), 16), parseInt(hx.slice(3, 5), 16), parseInt(hx.slice(5, 7), 16)]));
  var BELL_PX = 7;
  function withGear(t) {
    const H = t.h + 8, f = t.h / H;
    return {
      ...t,
      h: H,
      gearF: f,
      // gearF: the share of her new height her hull keeps (a belt line or a spear given as a share of her height scales by it)
      deck: t.deck.map((v) => v * f),
      sec: t.sec.map(([t0, t1, a0, a1, b0, b1, cap]) => [t0, t1, a0 * f, a1 * f, b0 * f, b1 * f, cap].slice(0, cap == null ? 6 : 7)),
      cut: t.cut && t.cut.map(([t0, t1, a, b]) => [t0, t1, a * f, b * f]),
      skids: t.skids || [[0.3, 0.68, 4]]
    };
  }
  function buildShip(opt = {}) {
    if (typeof opt === "string") opt = { type: opt };
    const hullId = opt.cockpit ? HULL_OF[opt.cockpit] : opt.hull;
    if (opt.cockpit && !hullId) throw new Error("ship-gen: no cockpit " + opt.cockpit);
    const base = hullId ? HULLS[hullId] : typeof opt.type === "object" ? opt.type : TYPES[opt.type || "corvette"];
    if (!base) throw new Error("ship-gen: no type " + (hullId || opt.type));
    const own2 = opt.faction && typeof opt.faction === "object", asked = typeof opt.faction === "string" ? opt.faction : null;
    const livId = base.style || own2 ? null : opt.livery !== void 0 ? opt.livery || null : asked && LIVERIES2[asked] ? asked : !asked && base.livery ? base.livery : null, liv = livId ? LIVERIES2[livId] : null;
    if (livId && !liv) throw new Error("ship-gen: no livery " + livId);
    const fname = asked && !LIVERIES2[asked] ? asked : null, fid = base.style ? null : own2 ? opt.faction.name || "own" : FACTION_ALIAS2[fname] || fname || (liv ? liv.base : base.fac);
    if (!base.style && !own2 && !FACTIONS2[fid]) throw new Error("ship-gen: no faction " + opt.faction);
    const fac = base.style ? { name: base.name.toLowerCase(), ...base.style } : own2 ? { ...FACTIONS2[opt.faction.base || "independent"], ...opt.faction } : liv ? { ...FACTIONS2[fid], ...liv } : FACTIONS2[fid];
    const seed = opt.seed ?? (opt.address ? seedOf(opt.address) & 2147483647 : 1), k = opt.scale || 1, tier = opt.tough || 0, round = fac.family === "round";
    const geared = opt.gear ? withGear(base) : base, sp = scaled(round ? { ...geared, sec: smoothSec(geared.sec) } : geared, k), BELL = sp.ground ? 0 : BELL_PX * k, rnd = mulberry2(seed), w = sp.w, h = sp.h, n = w * h;
    const s = {
      type: base,
      typeId: hullId || (typeof opt.type === "string" ? opt.type : base.id || null),
      cockpit: base.cockpit || null,
      name: sp.name,
      faction: fid,
      livery: livId,
      w,
      h,
      fac,
      scale: k,
      bell: BELL,
      len: sp.len,
      tough: tier,
      seed,
      plate: new Uint8Array(n),
      plate0: new Uint8Array(n),
      inner: new Uint8Array(n),
      frame: new Uint8Array(n),
      fc: new Uint8Array(n * 3),
      pc: new Uint8Array(n * 3),
      ic: new Uint8Array(n * 3),
      room: new Uint8Array(n),
      sc: new Uint8Array(n),
      hot: new Uint8Array(n),
      hotList: [],
      flag: new Uint8Array(n),
      img: new Uint8ClampedArray(n * 4),
      rooms: [null],
      turrets: [],
      bells: [],
      solid: 0,
      solid0: 0,
      power: true,
      changed: false,
      dirty: [0, 0, w, h],
      glass: null,
      hatch: null
    };
    const P = (x, y) => y * w + x, L = w - BELL, tx = (t) => BELL + Math.round(t * (L - 1));
    const yT = Math.round(h * sp.deck[0]), yB = Math.round(h * sp.deck[1]), topY = new Int16Array(w), botY = new Int16Array(w);
    for (let x = BELL; x < w; x++) {
      const t = (x - BELL) / (L - 1), sc = sp.sec.find((q) => t <= q[1]) || sp.sec[sp.sec.length - 1], u = (t - sc[0]) / (sc[1] - sc[0]);
      topY[x] = Math.round(h * (sc[2] + (sc[3] - sc[2]) * u));
      botY[x] = Math.max(topY[x] + 1, Math.round(h * (sc[4] + (sc[5] - sc[4]) * u)));
    }
    const sag = sp.sag ?? ((sp.cont || []).some((c) => c[3] === "bot") ? 0 : Math.max(2, Math.round(h * 0.065)));
    const bot0 = botY.slice();
    for (let x = BELL; x < w; x++) {
      const t = (x - BELL) / (L - 1);
      if (sag && t > 0.05 && t < 0.88) botY[x] += Math.round(sag * Math.sin(Math.PI * (t - 0.05) / 0.83) ** 0.6);
    }
    const part = new Uint8Array(n), shade = new Float32Array(n), tint = new Uint8Array(n);
    for (let x = BELL; x < w; x++) for (let y = topY[x]; y <= botY[x]; y++) {
      part[P(x, y)] = 1;
      shade[P(x, y)] = (y - topY[x]) / Math.max(1, botY[x] - topY[x]);
    }
    for (const [t0, t1, a, b] of sp.cut || []) {
      const xa = tx(t0), ym = h * (a + b) / 2;
      for (let x = xa; x <= tx(t1); x++) for (let y = Math.round(h * a); y <= Math.round(h * b); y++) if (x - xa >= Math.abs(y - ym) * 2.5) part[P(x, y)] = 0;
    }
    const block = (t0, t1, bh, leanA, leanB, up) => {
      const x0 = tx(t0), x1 = tx(t1);
      for (let k2 = 1; k2 <= bh; k2++) {
        const a = x0 + Math.round((k2 - 1) / bh * leanA * 2), b = x1 - Math.round((k2 - 1) / bh * leanB * 2);
        for (let x = a; x <= b; x++) {
          const y = up ? topY[x] - k2 : botY[x] + k2;
          if (y < 0 || y >= h || part[P(x, y)]) continue;
          part[P(x, y)] = 2;
          shade[P(x, y)] = up ? 0.1 + 0.5 * (1 - k2 / bh) : 0.55 + 0.4 * (k2 / bh);
        }
      }
    };
    const bell = (cy, hh, x1) => {
      s.bells.push({ x: x1 - BELL, y: cy, r: hh + 2 });
      for (let x = x1 - BELL; x < x1 + 2; x++) {
        const r = hh + Math.round((x1 - x) / BELL * 2);
        for (let y = cy - r; y <= cy + r; y++) if (x >= 0 && y >= 0 && y < h && !part[P(x, y)]) {
          part[P(x, y)] = 4;
          shade[P(x, y)] = 0.5 + (y - cy) / (r + 1) * 0.45;
        }
      }
    };
    for (const [t0, t1, bh, la, lb] of sp.blocks || []) block(t0, t1, bh, la, lb, true);
    for (const [t0, t1, bh, la, lb] of sp.under || []) block(t0, t1, bh, la, lb, false);
    for (const [t0, t1, gap, ph, side] of sp.pods || []) {
      const up = side === "top", x0 = tx(t0) + BELL, x1 = tx(t1), xm = x0 + x1 >> 1;
      for (let k2 = 1; k2 <= ph; k2++) for (let x = x0 + (k2 === 1 || k2 === ph ? 1 : 0); x <= x1 - Math.round((up ? k2 - 1 : ph - k2) * 0.8); x++) {
        const y = up ? topY[xm] - gap - k2 : botY[xm] + gap + k2;
        if (y >= 0 && y < h && !part[P(x, y)]) {
          part[P(x, y)] = 2;
          shade[P(x, y)] = up ? 0.1 + 0.7 * (1 - k2 / ph) : 0.3 + 0.6 * (k2 / ph);
        }
      }
      for (const sx of [x0 + 3, x1 - 8]) for (let x = sx; x < sx + 3; x++) for (let k2 = 0; k2 <= gap + 2; k2++) {
        const y = up ? topY[x] - k2 : botY[x] + k2;
        if (y >= 0 && y < h && !part[P(x, y)]) {
          part[P(x, y)] = 3;
          shade[P(x, y)] = 0.6;
        }
      }
      bell(up ? topY[xm] - gap - (ph >> 1) - 1 : botY[xm] + gap + (ph >> 1) + 1, Math.max(2, (ph >> 1) - 2), x0);
    }
    for (const [t0, t1, ch, side] of sp.cont || []) {
      const up = side === "top";
      let x = tx(t0);
      while (x < tx(t1) - 6) {
        const cw = (9 + (rnd() * 5 | 0)) * k, col = 1 + (rnd() * 5 | 0), tall = rnd() < 0.8 ? ch : ch - 3 * k;
        for (let i = 0; i < cw; i++) for (let k2 = 1; k2 <= tall; k2++) {
          const y = up ? topY[x + i] - k2 : botY[x + i] + k2;
          if (y < 0 || y >= h || part[P(x + i, y)]) continue;
          part[P(x + i, y)] = 5;
          tint[P(x + i, y)] = col;
          shade[P(x + i, y)] = i === 0 || i === cw - 1 || k2 === 1 ? 0.9 : i & 1 ? 0.3 : 0.55;
          if (k2 === tall) shade[P(x + i, y)] = up ? 0.05 : 0.9;
        }
        x += cw + k;
      }
    }
    if (sp.fin) for (let k2 = 0; k2 < sp.fin; k2++) for (let x = BELL + 2 + k2; x < BELL + 5 + sp.fin - (k2 >> 2); x++) {
      const y = topY[BELL + 8] - k2;
      if (y >= 0 && !part[P(x, y)]) {
        part[P(x, y)] = 3;
        shade[P(x, y)] = 0.3;
      }
    }
    const skeg = sp.skeg ?? ((sp.pods || []).some((q) => q[4] === "bot") ? 0 : Math.round((sp.fin || 6) * 0.8));
    for (let k2 = 0; k2 < skeg; k2++) for (let x = BELL + 2 + Math.round(k2 * 0.6); x < BELL + 4 + skeg + 3 - k2; x++) {
      const y = botY[BELL + 8] + 1 + k2;
      if (y < h && !part[P(x, y)]) {
        part[P(x, y)] = 3;
        shade[P(x, y)] = 0.8;
      }
    }
    for (const [t0, t1, drop] of sp.skids || []) {
      const x0 = tx(t0), x1 = tx(t1);
      let low = 0;
      for (let x = 0; x < w; x++) for (let y2 = h - 1; y2 >= 0; y2--) if (part[P(x, y2)]) {
        low = Math.max(low, y2);
        break;
      }
      const y = low + drop;
      if (y + 2 * k > h) continue;
      s.foot = Math.max(s.foot || 0, y + 2 * k - 1);
      for (const l0 of [x0 + 2 * k, x1 - 4 * k]) for (let lx = l0; lx < l0 + 2 * k; lx++) {
        let yy = h - 1;
        while (yy > 0 && !part[P(lx, yy - 1)]) yy--;
        for (yy = Math.max(yy, 0); yy < y; yy++) if (!part[P(lx, yy)]) {
          part[P(lx, yy)] = 3;
          shade[P(lx, yy)] = 0.6;
        }
      }
      for (let x = x0 - k; x <= x1 + k; x++) for (let yy = y; yy < y + 2 * k; yy++) if (!part[P(x, yy)]) {
        part[P(x, yy)] = 3;
        shade[P(x, yy)] = 0.7;
      }
    }
    for (const [u, r0] of sp.wheels || []) {
      const r = r0 * k, cx = tx(u), by = botY[cx];
      if (sp.drive === "hover") {
        for (let x = cx - r - k; x <= cx + r + k; x++) for (let j = 0; j < 3 * k; j++) {
          const y = by + j;
          if (x < 0 || x >= w || y >= h) continue;
          part[P(x, y)] = 6;
          shade[P(x, y)] = j >= 2 * k ? 2 : 1.5;
        }
        continue;
      }
      const cy = by + Math.round(r * 0.35);
      for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
        const d = Math.hypot(x - cx, y - cy) / (r + 0.3);
        if (d > 1 || x < 0 || x >= w || y < 0 || y >= h) continue;
        part[P(x, y)] = 6;
        shade[P(x, y)] = d;
      }
    }
    let mastTop = null;
    if (sp.mast) {
      const x = tx(sp.mast);
      let y = 0;
      while (y < h && !part[P(x, y)]) y++;
      for (let j = 1; j <= 9 * k && y - j >= 0; j++) for (let i = 0; i < k; i++) {
        part[P(x + i, y - j)] = 3;
        shade[P(x + i, y - j)] = 0.5;
      }
      if (y - 6 * k >= 0) for (const dx of [-2, -1, 1]) for (let i = 0; i < k; i++) {
        part[P(x + dx * k + i, y - 6 * k)] = 3;
        shade[P(x + dx * k + i, y - 6 * k)] = 0.5;
      }
      mastTop = [x, Math.max(0, y - 9 * k)];
    }
    for (const f of sp.bells) {
      const a = topY[BELL + 1], b = botY[BELL + 1];
      bell(Math.round(a + (b - a) * f), Math.max(2, Math.round((b - a) / sp.bells.length * 0.3)), BELL);
    }
    const decks = sp.rows.length, deckY = [];
    for (let d = 0; d <= decks; d++) deckY.push(Math.round(yT + (yB - yT) * d / decks));
    sp.rows.forEach((row, d) => {
      let t = 0;
      const sum = row.reduce((a, r) => a + r[1], 0);
      for (const [type, share] of row) {
        const x0 = d === 0 || t > 0 ? tx(t) : BELL, x1 = tx(t + share / sum);
        t += share / sum;
        const r = { id: s.rooms.length, type, label: ROOMS2[type].label, crewed: ROOMS2[type].crewed, x0: t - share / sum < 1e-6 ? 0 : x0, x1: t > 0.999 ? w - 1 : x1 - 1, y0: d === 0 ? 0 : deckY[d], y1: d === decks - 1 ? h - 1 : deckY[d + 1] - 1, total: 0, left: 0, air: 1, fire: 0, open: 0, dead: false, hurt: false, airless: false };
        s.rooms.push(r);
        for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) if (part[P(x, y)]) s.room[P(x, y)] = r.id;
      }
    });
    const H = fac.hull.map(rgb), A = fac.accent.map(rgb), WIN = rgb(fac.win), put = (arr, p, c) => {
      arr[p * 3] = c[0];
      arr[p * 3 + 1] = c[1];
      arr[p * 3 + 2] = c[2];
    };
    const gl = glassAt(s, part, P, CUT[sp.glass] || GLASS2[fac.glass], sp.gearF || 1), hatch = hatchAt(s, part, P, gl, fac.door);
    if (hatch && !hatch.side) for (let x = hatch.x; x < hatch.x + hatch.w; x++) for (let y = hatch.y + (x === hatch.x || x === hatch.x + hatch.w - 1 ? 1 : 0); y < hatch.top[x]; y++) {
      const p = P(x, y);
      if (part[p]) continue;
      part[p] = 2;
      shade[p] = 0.3;
      s.room[p] = s.room[P(x, hatch.top[x])];
    }
    const seamX = new Uint8Array(w);
    if (!sp.car) for (let x = BELL + 5 + (rnd() * 6 | 0); x < w - 4; x += 7 + (rnd() * 9 | 0)) seamX[x] = 1;
    const stripe = [tx(0.8 + rnd() * 0.06), tx(0.13 + rnd() * 0.05)];
    if (sp.car) stripe[0] = stripe[1] = -99;
    if (gl) stripe[0] = Math.min(stripe[0], gl.x0 - 4 * k);
    if (gl && stripe[0] - stripe[1] < 16 * k) stripe[0] = -99;
    if (hatch && Math.abs(stripe[1] - hatch.x - hatch.w / 2) < hatch.w) stripe[1] = hatch.x - 4 * k;
    const edge = (x, y) => x < 0 || y < 0 || x >= w || y >= h || !part[P(x, y)];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = P(x, y), pt = part[p];
      if (!pt) continue;
      const v = shade[p], hull = pt === 1, v0 = hull ? (y - topY[x]) / Math.max(1, bot0[x] - topY[x]) : v;
      let panel = 0, pid = 0;
      if (hull || pt === 2) {
        let sx = x;
        while (sx > BELL && !seamX[sx]) sx--;
        const dk = deckY.findIndex((d) => y < d);
        pid = sx * 7 + dk;
        const q = hash(sx, dk, seed);
        panel = q < 0.16 ? -1 : q > 0.86 ? 1 : 0;
      }
      let lv = v < 0.07 ? 6 : 5.4 - v * 4.3 + (opt.dither ? (dith2(x, y) - 0.5) * 0.9 : 0) + panel * 0.8;
      if (v > 0.93) lv += 0.9;
      lv = clamp(Math.round(lv), 1, 6);
      let c = H[lv], hp = sp.armor + Math.min(2, tier);
      if (pt === 6) {
        c = v >= 2 ? [150, 235, 255] : v >= 1.5 ? [30, 34, 42] : v > 0.55 ? y > 0 && part[P(x, y - 1)] === 6 && v < 0.85 ? [34, 34, 40] : [18, 18, 22] : v > 0.25 ? A[1] : A[2];
        if (v >= 2) s.flag[p] = 2;
        put(s.pc, p, c);
        s.plate[p] = s.plate0[p] = 1;
        continue;
      }
      if (pt === 4) {
        c = H[clamp(Math.round(4.2 - v * 3 + (x & 1 ? 0.5 : 0)), 1, 5)];
        if (x < 2 && Math.abs(v - 0.5) < 0.3) {
          c = [190, 245, 255];
          s.flag[p] = 2;
        }
        hp = 2;
      } else if (pt === 3) {
        c = A[1];
        hp = 1;
      } else if (pt === 5) {
        const C2 = CONT[tint[p] - 1];
        c = C2[v > 0.8 ? 0 : v < 0.1 ? 3 : v < 0.4 ? 2 : 1];
        hp = 1;
      } else {
        const band = hull && (Math.abs(x - stripe[0]) < 3 || Math.abs(x - stripe[1]) < 2), line2 = hull && (sp.car ? Math.abs(y - h * 0.665 * (sp.gearF || 1)) < k / 2 + 0.01 && x > tx(0.08) && x < tx(0.96) : Math.abs(v0 - 0.56) < 0.03 && x > tx(0.24) && x < tx(0.76) && hash(x >> 4, 3, seed) > 0.3);
        if (band || line2) c = A[clamp(lv - 3, 0, 2)];
        else if (pt === 2 && hash(pid, 9, seed) > 0.8) c = A[clamp(lv - 3, 0, 2)];
        if (hull && sp.armor > 2 && v0 > 0.3 && v0 < 0.72) {
          hp++;
          const tall = Math.max(1, bot0[x] - topY[x]), bt = Math.round(topY[x] + 0.3 * tall) + 1, bb = Math.round(topY[x] + 0.72 * tall) - 1;
          if (y === bt || y === bb) c = H[Math.max(1, lv - 2)];
          else if ((y === bt + 1 || y === bb - 1) && x % (4 * k) === 2 && lv < 6) c = H[lv + 1];
        }
        if (seamX[x] && hull) c = H[Math.max(1, lv - 2)];
        else if (hull && seamX[x - 1] && lv < 6 && (y & 3) === 1) c = H[lv + 1];
        if (hull && deckY.includes(y) && y !== yT) c = H[Math.max(1, lv - 2)];
        if (!sp.car && hash(x >> 1, y >> 1, seed + 5) > 0.985 && lv > 2) c = H[lv - 1];
      }
      if (edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1)) c = H[0];
      else if (edge(x, y - 2) && pt !== 4 && !s.flag[p]) c = H[6];
      put(s.pc, p, c);
      s.plate[p] = s.plate0[p] = hp;
    }
    const clear = (x0, y0, x1, y1) => (!gl || x1 < gl.x0 - 3 * k) && (!hatch || x1 < hatch.x - 2 * k || x0 > hatch.x + hatch.w + 2 * k || y1 < hatch.y - 2 * k || y0 > hatch.y + hatch.h + 2 * k);
    const port = (round ? 3 : 2) * k, inPort = (i, j) => !round || Math.hypot(i - (port - 1) / 2, j - (port - 1) / 2) <= port / 2 - 0.05;
    for (let d = 0; d < decks; d++) {
      const y = Math.round((deckY[d] + deckY[d + 1]) / 2) - (decks > 1 ? 1 : 2) * k;
      for (let x = tx(0.2); x < tx(0.9); x += port + 2 * k) {
        const p = P(x, y), r = s.rooms[s.room[p]];
        if (!r || part[p] !== 1 || !part[P(x + 1, y)] || seamX[x] || seamX[x + 1]) continue;
        const on = r.type === "crew" || r.type === "bridge" ? hash(x, y, seed) < 0.85 : r.type === "cargo" || r.type === "fuel" ? false : hash(x, y, seed) < 0.3;
        if (!on) continue;
        if (!clear(x - 1, y - 1, x + port, y + port)) continue;
        let ok = true;
        for (let j = -1; j <= port && ok; j++) for (let i = -1; i <= port; i++) if (part[P(x + i, y + j)] !== 1 || seamX[x + i]) {
          ok = false;
          break;
        }
        if (!ok) continue;
        for (let j = 0; j < port; j++) for (let i = 0; i < port; i++) if (inPort(i, j)) {
          const q = P(x + i, y + j);
          put(s.pc, q, j < port / 3 ? WIN : [WIN[0] * 0.75, WIN[1] * 0.75, WIN[2] * 0.75]);
          s.flag[q] = 1;
        }
        for (let i = 0; i < port; i++) if (inPort(i, 0)) put(s.pc, P(x + i, y - 1), H[1]);
      }
    }
    paintGlass(s, gl, H, WIN, seed);
    if (hatch) paintHatch(s, hatch, H, A);
    if (sp.car) carTrim(s, part, P, gl, topY, bot0, A, BELL, !!sp.wheels);
    if (mastTop) {
      const p = P(mastTop[0], mastTop[1]);
      put(s.pc, p, [255, 70, 50]);
      s.flag[p] = 3;
    }
    const FR = ["#1c2029", "#3a4252", "#56617a", "#7482a0", "#a4b0c8"].map(rgb).map((c, i) => {
      const hc = H[Math.min(6, i + 1)];
      return [Math.round(c[0] * 0.72 + hc[0] * 0.28), Math.round(c[1] * 0.72 + hc[1] * 0.28), Math.round(c[2] * 0.72 + hc[2] * 0.28)];
    }), ST = ["#12141c", "#1e222e", "#2b3040", "#3d4458", "#5a6480"].map(rgb), WALL = { bridge: [0.8, 1.05, 1.3], reactor: [1.5, 1, 0.7], engine: [0.85, 1.1, 1.25], weapons: [1.25, 1.1, 0.8], fuel: [1.1, 1.2, 0.75], cargo: [1.3, 1.1, 0.85], crew: [1.35, 1.05, 1.05] };
    const RIB = 10 * k, rw = k, KNEE = 3 * k, PIPE = [A[0], A[1], A[2]], ribX = new Int16Array(w).fill(-1), ribOf = new Int16Array(w);
    for (let x = BELL + 4 * k, i = 0; x < w - 2 * k; x += RIB, i++) for (let j = 0; j < rw; j++) if (x + j < w) {
      ribX[x + j] = j;
      ribOf[x + j] = i;
    }
    const NR = new Int16Array(w).fill(999);
    for (let x = 0; x < w; x++) for (let j = -KNEE; j <= KNEE; j++) if (x + j >= 0 && x + j < w && ribX[x + j] >= 0) NR[x] = Math.min(NR[x], Math.abs(j));
    const LN = [];
    for (let x = 0; x < w; x++) {
      const L2 = [topY[x]];
      for (const d of deckY) if (d > topY[x] + 2 * k && d < botY[x] - 2 * k) L2.push(d);
      L2.push(botY[x]);
      LN.push(L2);
    }
    const RX = new Int16Array(w);
    for (let x = 0, rx = BELL; x < w; x++) {
      if (ribX[x] >= 0) rx = x;
      RX[x] = rx;
    }
    const nearRib = (x) => NR[x], lines = (x) => LN[x];
    const frameAt = (x, y, r) => {
      const ring = edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1) || k > 1 && (edge(x - k, y) || edge(x + k, y) || edge(x, y - k) || edge(x, y + k));
      if (ring) return [3, y > botY[x] - 2 * k ? FR[1] : FR[2]];
      if (part[P(x, y)] === 2) return ribX[x] >= 0 ? [3, FR[2]] : null;
      const L2 = lines(x);
      let band = 0;
      while (band < L2.length - 2 && y >= L2[band + 1]) band++;
      const ya = L2[band], yb = L2[band + 1], dTop = y - ya, dBot = yb - y, beamH = Math.max(1, k + (k > 1 ? 1 : 0));
      if (y > botY[x] - 3 * k) return [4, y === botY[x] - 3 * k + 1 ? FR[3] : FR[1]];
      if (band > 0 && dTop < beamH) {
        if (beamH >= 3 && dTop === 1 && (x - BELL) % (6 * k) >= 2 && (x - BELL) % (6 * k) < 2 + 2 * k - 1) return null;
        return [4, dTop === 0 ? FR[4] : FR[3]];
      }
      const BW = 2 * k + 1, inL = r && r.x0 > BELL + 2 && x - r.x0 < BW, inR = r && x > r.x1 - BW && r.x1 < w - 3;
      if (inL || inR) {
        const hx = inL ? r.x0 - 0.5 : r.x1 + 0.5, hy = Math.round(Math.max(ya + 3 * k, yb - 5 * k)), d = Math.hypot(x + 0.5 - hx, y + 0.5 - hy), R = 1.6 * k + 1;
        if (d < R) return null;
        if (d < R + 1) return [4, y + 0.5 < hy ? FR[1] : FR[4]];
        return [4, (inL ? x === r.x0 + BW - 1 : x === r.x1 - BW + 1) ? FR[1] : x === r.x0 ? FR[3] : FR[2]];
      }
      if (ribX[x] >= 0) return [3, (y - ya) % (4 * k) === 2 * k ? FR[4] : rw > 1 && ribX[x] === 0 ? FR[3] : FR[2]];
      const midY = Math.round((ya + yb) / 2);
      if (yb - ya > 14 * k && (y === midY || k > 1 && y === midY + 1)) return [2, y === midY ? FR[3] : FR[1]];
      const nr = nearRib(x), ne = Math.min(dTop, dBot);
      if (nr + ne < KNEE) return [3, FR[2]];
      if (dTop >= beamH + k && dTop < beamH + 2 * k && (band > 0 || dTop > 2 * k)) {
        const q = (x * 3 + band * 7) % (13 * k);
        return [2, q < k ? FR[4] : dTop === beamH + k ? PIPE[2] : PIPE[1]];
      }
      const rx = Math.max(BELL, RX[x]), bay = ribOf[rx], u = (x - rx) / RIB, v = (y - ya) / Math.max(1, yb - ya);
      if (hash(bay, band, seed + 11) < 0.25) return null;
      const span = Math.min(RIB, yb - ya), d1 = Math.abs(u - v) * span, d2 = Math.abs(u - (1 - v)) * span, cross = hash(bay, band, seed + 23) < 0.3, dd = cross ? Math.min(d1, d2) : bay + band & 1 ? d1 : d2;
      if (cross && Math.hypot((u - 0.5) * RIB, (v - 0.5) * (yb - ya)) < 1.2 * k) return [3, FR[4]];
      return dd < 0.5 * k + 0.2 ? [2, dd < 0.25 ? FR[2] : FR[1]] : null;
    };
    const skin = new Uint8Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = P(x, y);
      if (!part[p]) continue;
      const wall = edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1) || edge(x - 2, y) || edge(x + 2, y) || edge(x, y - 2) || edge(x, y + 2), r = s.rooms[s.room[p]];
      let c = ST[1];
      if (x % 6 === 0) c = ST[2];
      if ((y + (x >> 1)) % 8 === 0 && x % 6 > 2) c = ST[0];
      if (r && (x === r.x0 || x === r.x1)) c = ST[3];
      if (deckY.includes(y)) c = ST[4];
      else if (deckY.includes(y - 1)) c = ST[2];
      if (r && c !== ST[4] && c !== ST[3]) {
        const t = WALL[r.type], up = 1 + 0.35 * (1 - (y - r.y0) / Math.max(1, r.y1 - r.y0));
        c = [Math.min(255, c[0] * t[0] * up), Math.min(255, c[1] * t[1] * up), Math.min(255, c[2] * t[2] * up)];
      }
      if (wall) c = ST[3];
      if (part[p] === 4) c = ST[(x & 1) + 1];
      if (wall || part[p] > 2 || deckY.includes(y)) skin[p] = 1;
      put(s.ic, p, c);
      s.inner[p] = part[p] === 3 || part[p] === 5 ? 1 : 2;
      if (part[p] === 1 || part[p] === 2) {
        const f = frameAt(x, y, r);
        if (f) {
          s.frame[p] = f[0];
          put(s.fc, p, f[1]);
        }
      }
    }
    dress(s, { part, k, seed, skin, bell: BELL, guns: sp.guns.map((g) => g[2]) });
    for (let p = 0; p < n; p++) if (part[p]) {
      s.solid++;
      const r = s.room[p];
      if (r) {
        s.rooms[r].total++;
        s.rooms[r].left++;
      }
    }
    s.solid0 = s.solid;
    for (const [t, side, kind] of sp.guns) {
      const x = tx(t);
      let y;
      if (side === "top") {
        y = 0;
        while (y < h - 1 && !part[P(x, y)]) y++;
        y -= 1;
      } else {
        y = h - 1;
        while (y > 0 && !part[P(x, y)]) y--;
        y += 1;
      }
      let room2 = 0, best = 1e9;
      for (const r of s.rooms) if (r && r.type === "weapons") {
        const d = Math.abs((r.x0 + r.x1) / 2 - x) + (side === "top" ? r.y0 : h - r.y1);
        if (d < best) {
          best = d;
          room2 = r.id;
        }
      }
      if (!room2) for (const ty of ["bridge", "crew", "reactor"]) {
        for (const r of s.rooms) if (r && r.type === ty) {
          const d = Math.abs((r.x0 + r.x1) / 2 - x);
          if (d < best) {
            best = d;
            room2 = r.id;
          }
        }
        if (room2) break;
      }
      s.turrets.push({ kind, x, y, side, room: room2, hp: 16 + tier * 10 + (kind === "cannon" ? 0 : 4), hp0: 16 + tier * 10 + (kind === "cannon" ? 0 : 4), charge: rnd() * 0.5, stun: 0, flash: 0 });
    }
    paint(s, 0, 0, w, h);
    s.glass = { x0: gl.x0, x1: gl.x1, sill: gl.sill, panes: gl.panes, lights: gl.lights, mask: gl.kind };
    prepEnds(s, part);
    return s;
  }
  function hullRows(s, part, P) {
    const { w, h } = s, top = new Int16Array(w).fill(-1), bot = new Int16Array(w).fill(-1);
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (part[P(x, y)] === 1) {
      if (top[x] < 0) top[x] = y;
      bot[x] = y;
    }
    return { top, bot };
  }
  var seg = (v, a) => {
    for (let q = 0; q < a.length - 1; q++) if (v >= a[q] && v < a[q + 1]) return q;
    return -1;
  };
  function glassAt(s, part, P, C2, f = 1) {
    const { w, h, scale: k } = s, br = s.rooms.find((r) => r && r.type === "bridge"), { top, bot } = hullRows(s, part, P);
    const hull = (x, y) => x >= 0 && y >= 0 && x < w && y < h && part[P(x, y)] === 1;
    let nx = C2.end ? Math.round(s.bell + C2.end * (w - s.bell - 1)) : w - 1;
    while (nx > 0 && top[nx] < 0) nx--;
    const Lc = Math.min(COCKPIT.len * k, nx - br.x0 - 2 * k), gx0 = nx - Lc, rim = k + 1, H0 = bot[gx0] - top[gx0];
    const sill = C2.belt ? Math.round(h * C2.belt * f) - k : Math.min(top[gx0] + rim + Math.min(Math.round(H0 * C2.sill), COCKPIT.tall * k), br.y1 - 2 * k);
    const zone = new Int16Array(w * h).fill(-2), kind = new Uint8Array(w * h);
    let Lg = Lc, xe = nx;
    if (C2.grid) {
      const rows = (x) => {
        const yt = top[x] + rim;
        let c = 0;
        for (let y = Math.max(yt, br.y0); y <= Math.min(sill, bot[x] - 2 * k); y++) if (hull(x + 2 * k, y) && hull(x + k, y - k) && hull(x + k, y + k)) c++;
        return c;
      };
      const full = rows(gx0);
      xe = gx0;
      for (let x = gx0; x <= nx; x++) if (rows(x) * 2 >= full) xe = x;
      Lg = xe - gx0 + 1;
    }
    for (let x = gx0; x <= nx; x++) {
      const yt = top[x] + rim, ht = sill - yt;
      for (let y = Math.max(yt, br.y0); y <= Math.min(sill, bot[x] - 2 * k); y++) {
        if (!hull(x + 2 * k, y) || !hull(x + k, y - k) || !hull(x + k, y + k)) continue;
        let id = -1;
        if (C2.polar) {
          const fx = nx - C2.fx * k, r = Math.hypot(x + 0.5 - fx, y + 0.5 - sill) / k, th = Math.atan2(sill - y - 0.5, x + 0.5 - fx) / Math.PI, a = seg(r, C2.rings), b = seg(th, C2.sect);
          id = a < 0 || b < 0 ? -1 : a * 8 + b;
        } else if (C2.grid) {
          if (x > xe) continue;
          const ch = C2.grid[Math.min(C2.gh - 1, Math.floor((y + 0.5 - yt) / ht * C2.gh))].charCodeAt(Math.min(C2.gw - 1, Math.floor((x + 0.5 - gx0) / Lg * C2.gw)));
          if (ch === 46) continue;
          id = ch - 97;
        } else if (ht >= (C2.min || 5) * k) {
          const v = (y + 0.5 - yt) / ht, u = (x + 0.5 - gx0) / Lc + (0.5 - v) * (C2.rake || 0), a = seg(u, C2.cols), rows = a === C2.cols.length - 2 ? C2.noseRows || [0, 1.01] : C2.rows, b = seg(v, rows);
          if (a >= 0 && b >= 0) {
            const ex = Math.min(u - C2.cols[a], C2.cols[a + 1] - u) * Lc, ey = Math.min(v - rows[b], rows[b + 1] - v) * ht, R = C2.r * k;
            id = ex < R && ey < R && Math.hypot(R - ex, R - ey) > R ? -1 : a * 8 + b;
          }
        }
        zone[P(x, y)] = id;
      }
    }
    if (C2.grid) {
      const ring = [];
      for (let y = 1; y < h - 1; y++) for (let x = Math.max(1, gx0 - k); x <= Math.min(w - 2, nx + k); x++) {
        if (zone[P(x, y)] !== -2 || !hull(x, y) || !hull(x - 1, y) || !hull(x + 1, y) || !hull(x, y - 1) || !hull(x, y + 1)) continue;
        let near = false;
        for (let j = -k; j <= k && !near; j++) for (let i = -k; i <= k && !near; i++) near = x + i >= 0 && x + i < w && y + j >= 0 && y + j < h && zone[P(x + i, y + j)] >= 0;
        if (near) ring.push(P(x, y));
      }
      for (const p of ring) zone[p] = -1;
    }
    const inZ = (x, y) => x >= 0 && y >= 0 && x < w && y < h && zone[P(x, y)] > -2;
    let n = 0;
    const lit = /* @__PURE__ */ new Set();
    for (let y = 0; y < h; y++) for (let x = Math.max(0, gx0 - k); x <= Math.min(w - 1, nx + k); x++) {
      const p = P(x, y), id = zone[p];
      if (id < -1) continue;
      let frame = id < 0;
      if (C2.grid) for (let j = 1; j <= k && !frame; j++) frame = x - j >= 0 && zone[P(x - j, y)] >= 0 && zone[P(x - j, y)] !== id || y - j >= 0 && zone[P(x, y - j)] >= 0 && zone[P(x, y - j)] !== id;
      else for (let j = 1; j <= k && !frame; j++) frame = !inZ(x - j, y) || !inZ(x + j, y) || !inZ(x, y - j) || !inZ(x, y + j) || zone[P(x - j, y)] !== id || zone[P(x, y - j)] !== id;
      kind[p] = frame ? 1 : 2;
      if (!frame) {
        n++;
        lit.add(id);
      }
    }
    return { x0: gx0, x1: nx, Lc, sill, top, zone, kind, panes: n, lights: lit.size, seat: gx0 + Math.round(Lc * 0.42) };
  }
  var GLS = [[7, 10, 20], [11, 18, 34], [17, 29, 52], [26, 44, 74]];
  var COWL = [3, 4, 8];
  function paintGlass(s, gl, H, WIN, seed) {
    const { w, scale: k } = s, q = 2 / k, at = (x, y) => x < gl.x0 || x > gl.x1 || y < 0 || y >= s.h ? 0 : gl.kind[y * w + x], put = (p, c) => {
      s.pc[p * 3] = c[0];
      s.pc[p * 3 + 1] = c[1];
      s.pc[p * 3 + 2] = c[2];
    };
    const dim = WIN.map((v) => v * 0.45);
    for (let y = 0; y < s.h; y++) for (let x = gl.x0; x <= gl.x1; x++) {
      const p = y * w + x, kd = gl.kind[p];
      if (!kd) continue;
      s.flag[p] = 0;
      if (kd === 1) {
        let c2;
        if (!at(x, y - 1) || !at(x + 1, y)) c2 = H[1];
        else if (!at(x, y + 1) || !at(x - 1, y)) c2 = H[3];
        else {
          const up = gl.zone[p - w], dn = gl.zone[p + w];
          c2 = up >= 0 && dn >= 0 && up % 8 !== dn % 8 ? H[5] : H[4];
        }
        if (k > 1 && c2 === H[4] && (x * 3 + y * 5) % 13 === 0) c2 = H[6];
        put(p, c2);
        continue;
      }
      const sx = (x - gl.seat) * q, sy = (gl.sill - y) * q, f = (gl.sill - y) / Math.max(1, gl.sill - gl.top[x]);
      let c = GLS[clamp(Math.floor(f * 4), 0, 3)], lit = false;
      if (sx >= -6 && sx <= 3 && sy < 21 - (sx < -3 || sx > 1 ? 2 : 0)) c = COWL;
      else if (sx >= 12 && sx <= 30 && sy < 9 - Math.max(0, sx - 22) * 0.6) {
        if (sy > 5 && sx % 4 === 0) {
          c = WIN;
          lit = true;
        } else c = sy > 6 ? dim : COWL;
      } else if (sx >= 8 && sx <= 10 && sy < 13) c = COWL;
      else if (k > 1 && hash(gl.zone[p], 7, seed) < 0.5 && ((x + y) % (16 * k) === 0 || (x + y) % (16 * k) === 3)) c = [96, 132, 176];
      put(p, c);
      s.plate[p] = s.plate0[p] = 1;
      s.flag[p] = lit ? 1 : 4;
    }
    for (let x = gl.x0; x <= gl.x1; x++) if (at(x, gl.sill)) for (const [dy, c] of [[1, H[0]], [2, H[5]]]) {
      const p = (gl.sill + dy) * w + x;
      if (s.plate0[p] && !gl.kind[p]) put(p, c);
    }
  }
  function hatchAt(s, part, P, gl, kind) {
    const { w, scale: k } = s, { top, bot } = hullRows(s, part, P), dw = 13 * k, dh = 19 * k, half = dw >> 1, end = gl ? gl.x0 - 3 * k : w;
    if (kind === "hinged" && gl) {
      const x0 = gl.x0 + Math.round(gl.Lc * 0.3), x1 = gl.x0 + Math.round(gl.Lc * 0.74), y0 = gl.sill + 1;
      let y1 = 1e9;
      for (let x = x0; x <= x1; x++) y1 = Math.min(y1, bot[x] - 2 * k);
      if (y1 - y0 >= 2 * k) return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, kind, side: true, top };
    }
    let best = null;
    for (const r of s.rooms) if (r && (r.type === "crew" || r.type === "cargo")) for (let cx = r.x0 + half + k; cx <= Math.min(r.x1 - half - k, end - half - 1); cx++) {
      let sl = 1e9, rf = -1;
      for (let x = cx - half - k; x <= cx + half + k; x++) {
        if (top[x] < 0) {
          rf = 1e9;
          break;
        }
        sl = Math.min(sl, bot[x] - 2 * k);
        rf = Math.max(rf, top[x] + 2 * k);
      }
      if (sl - rf + 1 < dh) continue;
      const score = -Math.abs(cx - w * 0.4);
      if (!best || score > best.score) best = { score, x: cx - half, y: sl - dh + 1 };
    }
    if (best) return { x: best.x, y: best.y, w: dw, h: dh, kind, side: true, top };
    for (let d = 0; d < w; d++) for (const cx of [Math.round(w * 0.4) - d, Math.round(w * 0.4) + d]) {
      const x0 = cx - half, x1 = x0 + dw - 1;
      if (x0 < s.bell || x1 >= (gl ? gl.x1 - 6 * k : w)) continue;
      let ok = true;
      for (let x = x0; x <= x1 && ok; x++) {
        const r = s.rooms[s.room[P(x, top[x] + k)]];
        ok = top[x] >= 0 && Math.abs(top[x] - top[cx]) <= k && !!r && r.type !== "engine";
      }
      if (ok) return { x: x0, y: top[cx] - 2 * k, w: dw, h: 2 * k, kind, side: false, top };
    }
    return null;
  }
  var IVORY = ["#3a362e", "#6a6456", "#9a927e", "#c4bca4", "#e2dac4", "#f8f2e2", "#ffffff"].map(rgb);
  function carTrim(s, part, P, gl, topY, bot, A, BELL, wheeled) {
    const { w, h, scale: k } = s, put = (x, y, c) => {
      if (x < 0 || y < 0 || x >= w || y >= h) return;
      const p = P(x, y);
      if (part[p] !== 1 || !s.plate0[p]) return;
      s.pc[p * 3] = c[0];
      s.pc[p * 3 + 1] = c[1];
      s.pc[p * 3 + 2] = c[2];
    };
    const outline = (x, y) => {
      const q = (i, j) => i < 0 || j < 0 || i >= w || j >= h || !part[P(i, j)];
      return q(x - 1, y) || q(x + 1, y) || q(x, y - 1) || q(x, y + 1);
    };
    if (gl && !s.type.plainRoof) for (let x = gl.x0 - k; x <= gl.x1; x++) {
      if (topY[x] < 0) continue;
      let y = topY[x];
      for (; y < gl.sill && part[P(x, y)] === 1 && !(gl.kind[P(x, y)] > 0); y++) if (!outline(x, y)) put(x, y, IVORY[y - topY[x] <= k ? 6 : y - topY[x] <= 2 * k ? 5 : 4]);
    }
    const L = w - BELL, at = (u) => Math.round(BELL + u * L), R = 3 * k;
    if (!wheeled) for (const u of [0.22, 0.82]) {
      const cx = at(u), by = bot[cx];
      for (let y = by - R; y < by; y++) for (let x = cx - R - k; x <= cx + R + k; x++) {
        const d = Math.hypot((x - cx) / (R + k), (y - by) / R);
        if (d > 1.05 || outline(x, y)) continue;
        const p = P(x, y);
        put(x, y, d > 0.8 ? [s.pc[p * 3] * 0.55, s.pc[p * 3 + 1] * 0.55, s.pc[p * 3 + 2] * 0.55] : [s.pc[p * 3] * 0.85, s.pc[p * 3 + 1] * 0.85, s.pc[p * 3 + 2] * 0.85]);
      }
    }
    for (const [u0, u1] of [[0.96, 1.01], [0, 0.07]]) for (let x = at(u0); x < Math.min(w, at(u1)); x++) {
      const by = bot[x];
      if (by < 0) continue;
      for (let y = by - 2 * k + 1; y <= by; y++) if (!outline(x, y) || y === by) put(x, y, y === by - 2 * k + 1 ? A[2] : A[1]);
    }
  }
  var doorShape = (type, d, k) => {
    const cx = d.x + d.w / 2, cy = d.y + d.h / 2;
    return (x, y, g = 0) => {
      x += 0.5;
      y += 0.5;
      if (type === "iris") return Math.hypot((x - cx) / (d.w / 2 + g), (y - cy) / (d.h / 2 + g)) <= 1;
      if (type === "double") {
        const ry = d.y + d.w / 2;
        return x >= d.x - g && x < d.x + d.w + g && y < d.y + d.h + g && (y >= ry || Math.hypot(x - cx, y - ry) <= d.w / 2 + g);
      }
      const r = type === "plug" ? 3 * k + g : k, qx = Math.max(0, Math.abs(x - cx) - (d.w / 2 + g - r)), qy = Math.max(0, Math.abs(y - cy) - (d.h / 2 + g - r));
      return Math.hypot(qx, qy) <= r;
    };
  };
  function paintHatch(s, d, H, A) {
    const { w, scale: k } = s, put = (x, y, c) => {
      const p = y * w + x;
      if (!s.plate0[p]) return;
      s.pc[p * 3] = c[0];
      s.pc[p * 3 + 1] = c[1];
      s.pc[p * 3 + 2] = c[2];
      s.flag[p] = 0;
    }, haz = (x, y) => (x + y) % (4 * k) < 2 * k ? A[1] : H[0];
    s.hatch = { x: d.x, y: d.y, w: d.w, h: d.h, kind: d.kind, side: d.side };
    if (d.kind === "hinged") {
      for (let y = d.y + k; y < d.y + d.h; y++) {
        put(d.x, y, H[2]);
        put(d.x + d.w - 1, y, H[2]);
      }
      const hx = d.x + 2 * k, hy = d.y + Math.min(2 * k, d.h - 2);
      for (let i = 0; i < 2 * k; i++) {
        put(hx + i, hy, A[2]);
        put(hx + i, hy + 1, A[0]);
      }
      return;
    }
    if (!d.side) {
      for (let x = d.x; x < d.x + d.w; x++) for (let y = d.y; y < d.top[x]; y++) {
        const j = y - d.y;
        put(x, y, j === 0 || x === d.x || x === d.x + d.w - 1 ? H[0] : j === 1 && k > 1 ? H[6] : haz(x, 0));
      }
      return;
    }
    const L = { x: d.x + 2 * k, y: d.y + 2 * k, w: d.w - 4 * k, h: d.h - 4 * k }, inD = doorShape(d.kind, L, k), cx = L.x + (L.w >> 1), cy = L.y + (L.h >> 1);
    for (let y = d.y; y < d.y + d.h; y++) for (let x = d.x; x < d.x + d.w; x++) {
      let c = null;
      if (inD(x, y, 0)) {
        const v = (y - L.y) / L.h, u = (x - L.x) / L.w;
        c = H[clamp(Math.round(5.2 - v * 2 - u * 0.8), 2, 6)];
        if (!inD(x - 1, y, 0) || !inD(x, y - 1, 0)) c = H[1];
        else if (!inD(x + 1, y, 0) || !inD(x, y + 1, 0)) c = H[5];
      } else if (inD(x, y, k)) c = H[0];
      else if (inD(x, y, 2 * k)) c = haz(x, y);
      if (c) put(x, y, c);
    }
    if (d.kind === "blast") {
      for (let y = L.y + 1; y < L.y + L.h - 1; y++) put(cx, y, H[0]);
      for (const yy of [L.y + Math.round(L.h * 0.28), L.y + Math.round(L.h * 0.7)]) for (let x = L.x + k; x < L.x + L.w - k; x++) if (x !== cx) {
        put(x, yy, H[6]);
        if (k > 1) put(x, yy + 1, H[1]);
      }
    }
    if (d.kind === "plug") {
      const py = L.y + 3 * k, R = 1.5 * k + 0.2;
      for (let j = -2 * k; j <= 2 * k; j++) for (let i = -2 * k; i <= 2 * k; i++) {
        const r = Math.hypot(i, j);
        if (r <= R + 0.6) put(cx + i, py + j, r > R - 0.4 ? H[0] : j < 0 && i <= 0 ? [200, 230, 250] : [30, 50, 80]);
      }
      for (let x = cx - 2 * k; x <= cx + 2 * k; x++) put(x, cy + 2 * k, H[6]);
    }
    if (d.kind === "iris") for (let a = 0; a < 8; a++) for (let r = 1; r < L.w / 2 - 1; r++) {
      const an = a * 0.785 + r * 0.14 / k, x = Math.round(cx + Math.cos(an) * r), y = Math.round(cy + Math.sin(an) * r * L.h / L.w);
      if (inD(x, y, -1)) put(x, y, H[1]);
    }
    if (d.kind === "double") {
      for (let y = L.y + 2 * k; y < L.y + L.h; y++) put(cx, y, H[0]);
      for (const side of [-1, 1]) for (let y = L.y + 4 * k; y < L.y + 6 * k; y++) for (let i = 0; i < 2 * k; i++) put(cx + (side < 0 ? -1 - 2 * k : 1 + k) + i, y, [40, 60, 90]);
    }
  }
  var HOTC = [[138, 42, 20], [240, 112, 30], [255, 192, 64], [255, 246, 200]];
  function paint(s, x0, y0, x1, y1) {
    const { w, h, img } = s, peeled = s.peel | 0;
    x0 = Math.max(0, x0);
    y0 = Math.max(0, y0);
    x1 = Math.min(w, x1);
    y1 = Math.min(h, y1);
    if (x0 >= x1 || y0 >= y1) return;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const p = y * w + x, o = p * 4, pl = peeled ? 0 : s.plate[p], inn = peeled > 1 ? 0 : s.inner[p];
      if (!pl && !inn && !s.frame[p]) {
        img[o + 3] = 0;
        continue;
      }
      const bare = !pl && !inn, src = pl ? s.pc : bare ? s.fc : s.ic, room2 = s.rooms[s.room[p]];
      let r = src[p * 3], g = src[p * 3 + 1], b = src[p * 3 + 2], k = 1;
      if (pl) {
        const f = s.flag[p] & 7;
        if (f && f !== 4 && (!s.power || s.dim || room2 && room2.dead || f === 2 && room2 && room2.type === "engine" && room2.dead)) {
          r = 22;
          g = 25;
          b = 34;
        }
        k = 1 - 0.2 * (s.plate0[p] - pl);
      } else if (bare) k = s.frame[p] > 2 ? 1.1 : s.frame[p] > 1 ? 0.9 : 0.7;
      else {
        if (!s.power || room2 && room2.dead) k = 0.42;
        else if (s.dim) k = 0.6;
        else if (room2 && room2.hurt) k = 0.8;
        if (inn === 1) k *= 0.6;
      }
      k *= 1 - (pl ? 0.2 : 0.1) * s.sc[p];
      if (k < 0.12) k = 0.12;
      r *= k;
      g *= k;
      b *= k;
      const ht = s.hot[p];
      if (ht > 24) {
        const c = HOTC[ht >> 6], a = ht > 190 ? 1 : ht < 64 ? ht / 64 * 0.3 : 0.3 + (ht - 64) / 126 * 0.6;
        r += (c[0] - r) * Math.min(1, a);
        g += (c[1] - g) * Math.min(1, a);
        b += (c[2] - b) * Math.min(1, a);
      }
      img[o] = r;
      img[o + 1] = g;
      img[o + 2] = b;
      img[o + 3] = 255;
    }
    const d = s.dirty;
    if (d[2] <= d[0]) {
      d[0] = x0;
      d[1] = y0;
      d[2] = x1;
      d[3] = y1;
    } else {
      d[0] = Math.min(d[0], x0);
      d[1] = Math.min(d[1], y0);
      d[2] = Math.max(d[2], x1);
      d[3] = Math.max(d[3], y1);
    }
  }
  function peel(s, level = 0) {
    s.peel = Math.max(0, Math.min(2, level | 0));
    paint(s, 0, 0, s.w, s.h);
    return s;
  }
  var heat = (s, p, v) => {
    if (!s.hot[p]) s.hotList.push(p);
    if (v > s.hot[p]) s.hot[p] = v;
  };
  function cool(s, by = 14) {
    const l = s.hotList;
    for (let k = l.length - 1; k >= 0; k--) {
      const p = l[k], v = s.hot[p] - by;
      if (v <= 0) {
        s.hot[p] = 0;
        l[k] = l[l.length - 1];
        l.pop();
      } else s.hot[p] = v;
      const x = p % s.w, y = p / s.w | 0;
      paint(s, x, y, x + 1, y + 1);
    }
  }
  var solidAt = (s, x, y) => x >= 0 && y >= 0 && x < s.w && y < s.h && (s.plate[(y | 0) * s.w + (x | 0)] > 0 || s.inner[(y | 0) * s.w + (x | 0)] > 0 || s.frame[(y | 0) * s.w + (x | 0)] > 0);
  var roomAt = (s, x, y) => x >= 0 && y >= 0 && x < s.w && y < s.h ? s.rooms[s.room[(y | 0) * s.w + (x | 0)]] || null : null;
  function punch(s, cx, cy, r, pow, rnd, out, core = 0.55) {
    const { w, h } = s, R = r + 2.2, x0 = Math.max(0, Math.floor(cx - R)), x1 = Math.min(w - 1, Math.ceil(cx + R)), y0 = Math.max(0, Math.floor(cy - R)), y1 = Math.min(h - 1, Math.ceil(cy + R));
    let any = false, plates = 0, inners = 0;
    for (let y = y0; y <= y1 && !any; y++) for (let x = x0; x <= x1; x++) {
      const p = y * w + x;
      if ((s.plate[p] || s.inner[p] || s.frame[p]) && Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= r + 0.5) {
        any = true;
        break;
      }
    }
    if (!any) return null;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const p = y * w + x;
      if (!s.plate[p] && !s.inner[p] && !s.frame[p]) continue;
      const was = !s.plate[p] && !s.inner[p], d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), rr = r + (rnd() - 0.5) * Math.min(1.8, r * 0.7);
      if (d <= rr) {
        let left = pow;
        if (s.plate[p]) {
          const take = Math.min(s.plate[p], Math.ceil(d < rr * 0.7 ? pow : pow * 0.5));
          s.plate[p] -= take;
          left -= take * 0.5;
          if (!s.plate[p]) {
            plates++;
            if (out && out.length < 80 && rnd() < 0.45) out.push(x, y, s.pc[p * 3], s.pc[p * 3 + 1], s.pc[p * 3 + 2]);
          }
        }
        if (left > 0 && d <= rr * core && !s.plate[p] && s.inner[p]) {
          const take = Math.min(s.inner[p], Math.ceil(left));
          s.inner[p] -= take;
          if (!s.inner[p]) {
            inners++;
            const rm = s.room[p];
            if (rm) s.rooms[rm].left--;
            if (out && out.length < 80 && rnd() < 0.3) out.push(x, y, s.ic[p * 3], s.ic[p * 3 + 1], s.ic[p * 3 + 2]);
          }
        }
        if (s.frame[p] && d <= rr * core && (was || pow >= 8)) s.frame[p] -= Math.min(s.frame[p], pow >= 8 ? 4 : pow >= 5 ? 2 : 1);
        if (!s.plate[p] && !s.inner[p] && !s.frame[p]) {
          s.solid--;
          s.hot[p] = 0;
        } else {
          if (s.sc[p] < 1 && d > rr * core) s.sc[p]++;
          heat(s, p, d > rr * 0.8 ? 255 : 150);
        }
      } else if (d <= R) {
        if (s.sc[p] < 3 && rnd() < 0.75) s.sc[p]++;
        heat(s, p, Math.round(230 * (1 - (d - r) / (R - r + 0.01))));
      }
    }
    s.changed = true;
    if (plates) s.stripped = (s.stripped || 0) + plates;
    paint(s, x0, y0, x1 + 1, y1 + 1);
    return { plates, inners };
  }
  function strip(s, cx, cy, r, n, rnd, out) {
    const { w, h } = s;
    let took = 0, x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let k = 0; k < n * 14 && took < n; k++) {
      const a = rnd() * 6.2832, d = Math.sqrt(rnd()) * r, x = Math.floor(cx + Math.cos(a) * d), y = Math.floor(cy + Math.sin(a) * d);
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const p = y * w + x;
      if (!s.plate[p] && !s.inner[p] && !s.frame[p]) continue;
      const c = s.plate[p] ? s.pc : s.inner[p] ? s.ic : s.fc;
      if (out) out.push(x, y, c[p * 3], c[p * 3 + 1], c[p * 3 + 2]);
      if (s.inner[p]) {
        const rm = s.room[p];
        if (rm) s.rooms[rm].left--;
      }
      s.plate[p] = 0;
      s.inner[p] = 0;
      s.frame[p] = 0;
      s.hot[p] = 0;
      s.solid--;
      took++;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    if (took) {
      s.changed = true;
      paint(s, Math.max(0, x0 - 1), Math.max(0, y0 - 1), Math.min(w, x1 + 2), Math.min(h, y1 + 2));
    }
    return took;
  }
  function blast(s, cx, cy, R, pow, rnd, out) {
    const first = punch(s, cx, cy, R, pow, rnd, out, 0.45) || { plates: 0, inners: 0 };
    for (let k = 0; k < R * 1.2; k++) {
      const a = rnd() * 6.2832, d = R * (0.55 + rnd() * 0.75), q = punch(s, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, 0.8 + rnd() * 1.4, 2, rnd, out);
      if (q) {
        first.plates += q.plates;
        first.inners += q.inners;
      }
    }
    const r = roomAt(s, cx, cy);
    if (r) r.fire = Math.min(1, r.fire + 0.55);
    return first;
  }
  var SEEN = new Int32Array(0);
  var QUEUE = new Int32Array(0);
  function shed(s) {
    const { w, h } = s, n = w * h;
    if (SEEN.length < n) {
      SEEN = new Int32Array(n);
      QUEUE = new Int32Array(n);
    }
    SEEN.fill(0, 0, n);
    const sizes = [0];
    let label = 0, bestL = 0;
    for (let p0 = 0; p0 < n; p0++) {
      if (SEEN[p0] || !(s.plate[p0] || s.inner[p0] || s.frame[p0])) continue;
      label++;
      let qa = 0, qb = 0;
      QUEUE[qb++] = p0;
      SEEN[p0] = label;
      while (qa < qb) {
        const p = QUEUE[qa++], x = p % w;
        if (x > 0 && !SEEN[p - 1] && (s.plate[p - 1] || s.inner[p - 1] || s.frame[p - 1])) {
          SEEN[p - 1] = label;
          QUEUE[qb++] = p - 1;
        }
        if (x < w - 1 && !SEEN[p + 1] && (s.plate[p + 1] || s.inner[p + 1] || s.frame[p + 1])) {
          SEEN[p + 1] = label;
          QUEUE[qb++] = p + 1;
        }
        if (p >= w && !SEEN[p - w] && (s.plate[p - w] || s.inner[p - w] || s.frame[p - w])) {
          SEEN[p - w] = label;
          QUEUE[qb++] = p - w;
        }
        if (p < n - w && !SEEN[p + w] && (s.plate[p + w] || s.inner[p + w] || s.frame[p + w])) {
          SEEN[p + w] = label;
          QUEUE[qb++] = p + w;
        }
      }
      sizes.push(qb);
      if (qb > sizes[bestL]) bestL = label;
    }
    s.changed = false;
    if (label <= 1) return [];
    const box = Array.from({ length: label + 1 }, () => [w, h, -1, -1]);
    for (let p = 0; p < n; p++) {
      const l = SEEN[p];
      if (!l || l === bestL) continue;
      const x = p % w, y = p / w | 0, b = box[l];
      if (x < b[0]) b[0] = x;
      if (y < b[1]) b[1] = y;
      if (x > b[2]) b[2] = x;
      if (y > b[3]) b[3] = y;
    }
    const pieces = [];
    for (let l = 1; l <= label; l++) {
      if (l === bestL) continue;
      const [bx0, by0, bx1, by1] = box[l], bw = bx1 - bx0 + 1, bh = by1 - by0 + 1, big = sizes[l] >= 14;
      const img = big ? new Uint8ClampedArray(bw * bh * 4) : null;
      let col = null;
      for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
        const p = y * w + x;
        if (SEEN[p] !== l) continue;
        if (img) img.set(s.img.subarray(p * 4, p * 4 + 4), ((y - by0) * bw + x - bx0) * 4);
        else col = [s.img[p * 4], s.img[p * 4 + 1], s.img[p * 4 + 2]];
        if (s.inner[p]) {
          const rm = s.room[p];
          if (rm) s.rooms[rm].left--;
        }
        s.plate[p] = 0;
        s.inner[p] = 0;
        s.frame[p] = 0;
        s.hot[p] = 0;
        s.solid--;
      }
      paint(s, bx0, by0, bx1 + 1, by1 + 1);
      pieces.push({ x: bx0, y: by0, w: bw, h: bh, img, col, n: sizes[l] });
    }
    for (const t of s.turrets) {
      if (t.hp <= 0) continue;
      let hold = 0;
      const y0 = t.side === "top" ? t.y + 1 : t.y - 6;
      for (let y = y0; y < y0 + 6; y++) for (let x = t.x - 4; x <= t.x + 4; x++) if (solidAt(s, x, y)) hold++;
      if (hold < 6) {
        t.hp = 0;
        t.gone = true;
      }
    }
    return pieces;
  }
  function tickRooms(s, dt, rnd, crewWorks = true) {
    const ev = [], { w } = s;
    const key = s.solid * 4096 + (s.stripped || 0) % 4096;
    if (s.changedRooms !== key) {
      s.changedRooms = key;
      for (const r of s.rooms) if (r) r.open = 0;
      for (let p = 0; p < s.room.length; p++) {
        const rm = s.room[p];
        if (rm && !s.plate[p] && s.plate0[p]) s.rooms[rm].open++;
      }
    }
    for (const r of s.rooms) {
      if (!r) continue;
      if (r.open > r.total * 0.03 && r.air > 0) {
        r.air = Math.max(0, r.air - Math.min(0.3, (r.open / r.total - 0.03) * 1.6 + 0.02) * dt);
        if (r.air < 0.15 && !r.airless) {
          r.airless = true;
          ev.push({ room: r, what: "airless" });
        }
      }
      const burns = r.type === "fuel" ? r.left > r.total * 0.15 : r.air > 0.15 && r.left > r.total * 0.1;
      if (r.fire > 0) {
        const was = r.fire;
        r.fire = burns ? Math.min(1, r.fire + (r.type === "fuel" ? 0.16 : 0.07) * dt - (crewWorks ? 0.04 * dt : 0)) : Math.max(0, r.fire - 0.5 * dt);
        if (r.fire <= 0 && was > 0) ev.push({ room: r, what: "out" });
        for (let k = Math.ceil(r.fire * (r.total / 100) * dt * 10); k > 0; k--) {
          const x = r.x0 + (rnd() * (r.x1 - r.x0 + 1) | 0), y = r.y0 + (rnd() * (r.y1 - r.y0 + 1) | 0), p = y * w + x;
          if (s.room[p] !== r.id || !s.inner[p]) continue;
          if (s.sc[p] < 2) s.sc[p]++;
          else {
            s.inner[p]--;
            if (!s.inner[p]) {
              r.left--;
              if (!s.plate[p] && !s.frame[p]) {
                s.solid--;
                s.changed = true;
              }
            }
          }
          heat(s, p, 200);
          paint(s, x, y, x + 1, y + 1);
        }
        if (r.fire > 0.5 && rnd() < 0.05 * dt * 10) {
          const o = s.rooms.filter((q) => q && q !== r && q.fire <= 0 && q.air > 0.15 && q.x0 <= r.x1 + 2 && q.x1 >= r.x0 - 2 && q.y0 <= r.y1 + 2 && q.y1 >= r.y0 - 2);
          if (o.length) {
            const q = o[rnd() * o.length | 0];
            q.fire = 0.15;
            ev.push({ room: q, what: "fire" });
          }
        }
      }
      const health = r.left / r.total, hurt = health < 0.78, dead = health < 0.45;
      if (hurt !== r.hurt || dead !== r.dead) {
        r.hurt = hurt;
        const died = dead && !r.dead;
        r.dead = dead;
        paint(s, r.x0, r.y0, r.x1 + 1, r.y1 + 1);
        if (died) {
          ev.push({ room: r, what: "dead" });
          if (r.type === "fuel") {
            r.fire = 1;
            ev.push({ room: r, what: "fire" });
          }
        }
      }
    }
    const power = s.rooms.some((r) => r && r.type === "reactor" && !r.dead);
    if (power !== s.power) {
      s.power = power;
      paint(s, 0, 0, s.w, s.h);
      if (!power) ev.push({ room: s.rooms.find((r) => r && r.type === "reactor"), what: "dark" });
    }
    return ev;
  }
  var works = (r) => !!r && !r.dead;
  var suited = (r) => !!r && r.crewed && r.airless;
  var roomsOf = (s, type) => s.rooms.filter((r) => r && r.type === type);
  var anyWorks = (s, type) => roomsOf(s, type).some(works);
  var canMove = (s) => s.power && roomsOf(s, "engine").every((r) => r.left > r.total * 0.6);
  var canFire = (s, t) => t.hp > 0 && works(s.rooms[t.room]) && (t.kind !== "beam" || s.power);

  // src/damage.js
  var ROUNDS = {
    gun: [{ kind: "slug", hole: 2.6, punch: 4 }, { kind: "slug", hole: 3.3, punch: 5 }, { kind: "slug", hole: 4, punch: 6 }],
    beam: [{ kind: "beam", cut: 2.4, cutPow: 3 }, { kind: "beam", cut: 3.2, cutPow: 3 }, { kind: "beam", cut: 4, cutPow: 3 }],
    missile: [{ kind: "missile", warhead: 12, blastPow: 5 }, { kind: "missile", warhead: 16, blastPow: 5 }, { kind: "missile", warhead: 20, blastPow: 5 }]
  };
  var HITS = {
    bullet: { kind: "slug", hole: 4.6, punch: 8 },
    laser: { kind: "beam", cut: 6.3, cutPow: 8 },
    missile: { kind: "missile", warhead: 23, blastPow: 10 },
    collision: { kind: "slug", hole: 8.4, punch: 9 },
    thunk: { kind: "slug", hole: 3.3, punch: 8 },
    chip: { kind: "slug", hole: 2.3, punch: 8 },
    scrape: { kind: "slug", hole: 1.9, punch: 8 }
  };
  var BLOW = { weapons: 10, fuel: 13, engine: 9, cargo: 6, crew: 5, bridge: 6, reactor: 0 };
  var GUN_HIT = { slug: [2, 0.5], beam: [1, 0.25], missile: [0.7, 7] };
  var FIRE_CHANCE = { slug: 0.05, beam: 0.012 };
  var BREACH_AFTER = 1.5;
  var DESTROYED_AT = 0.4;
  function strike(s, kind, x, y, w, rnd, out) {
    if (kind === "missile") return blast(s, x, y, w.warhead, w.blastPow || 5, rnd, out);
    if (kind === "beam") return punch(s, x, y, w.cut, w.cutPow || 3, rnd, out, 0.6);
    return (s.plate[Math.floor(y) * s.w + Math.floor(x)] | 0) >= w.punch ? punch(s, x, y, w.hole, 2, rnd, out, 0) : punch(s, x, y, w.hole, w.punch, rnd, out, 1);
  }
  function hitTurrets(s, x, y, r, dmg) {
    let n = 0;
    const killed = [];
    for (const t of s.turrets) {
      if (t.hp <= 0) continue;
      const ty = t.side === "top" ? t.y - 2 : t.y + 2;
      if (Math.abs(x - t.x) > r + 2 || Math.abs(y - ty) > r + 2) continue;
      t.hp -= dmg;
      t.stun = Math.max(t.stun, 0.2);
      t.charge = Math.max(0, t.charge - 0.12 * dmg);
      n++;
      if (t.hp <= 0) {
        t.hp = 0;
        killed.push(t);
      }
    }
    return { n, killed };
  }
  function ignite(s, kind, x, y, rnd) {
    const r = roomAt(s, x, y);
    if (r && rnd() < (FIRE_CHANCE[kind] || 0) && r.fire <= 0 && r.air > 0.15) {
      r.fire = 0.2;
      return r;
    }
    return null;
  }
  function land(s, w, x, y, rnd, out) {
    const k = s.scale || 1, kind = w.kind, W = k === 1 ? w : { ...w, hole: w.hole * k, cut: w.cut * k, warhead: w.warhead * k };
    const hit = strike(s, kind, x, y, W, rnd, out), [reach, dmg] = GUN_HIT[kind];
    const guns = hitTurrets(s, x, y, kind === "missile" ? W.warhead * reach : reach * k, dmg);
    if (kind === "missile") return { kind, hit, glanced: false, guns: guns.killed, fire: null, R: W.warhead };
    if (!hit && !guns.n) return null;
    if (kind === "slug" && hit && !hit.plates && !hit.inners && !guns.n) return { kind, hit, glanced: true, guns: [], fire: null };
    return { kind, hit, glanced: false, guns: guns.killed, fire: hit ? ignite(s, kind, x, y, rnd) : null };
  }
  function blowRoom(s, r, rnd, out, extra = 0) {
    const R = (BLOW[r.type] + (BLOW[r.type] && extra ? extra : 0)) * (s.scale || 1);
    if (!R) return null;
    const x = (r.x0 + r.x1) / 2 + (rnd() - 0.5) * (r.x1 - r.x0) * 0.4, y = s.h * (r.y0 > 0 ? 0.64 : r.y1 < s.h - 1 ? 0.42 : 0.52);
    blast(s, x, y, R, 5, rnd, out);
    return { x, y, R };
  }
  var BOOM = { R: 13, pow: 6 };
  function breach(s, rnd, out) {
    const k = s.scale || 1, r = roomsOf(s, "reactor")[0], cx = r ? (r.x0 + r.x1) / 2 : s.w / 2, cy = r ? (r.y0 + r.y1) / 2 : s.h / 2, booms = [];
    blast(s, cx, cy, 24 * k, 9, rnd, out);
    for (let x = Math.max(0, cx - 3 * k); x < cx + 3 * k; x++) for (let y = 0; y < s.h; y += 2) punch(s, x, y, 2.5 * k, 9, rnd, null, 1);
    for (const rm of s.rooms) if (rm && rm.air > 0.15 && rnd() < 0.5) rm.fire = Math.max(rm.fire, 0.4);
    for (let n = 1; n <= 4; n++) booms.push({ t: n * 0.28, x: s.w * (0.15 + rnd() * 0.7), y: s.h * (0.35 + rnd() * 0.3) });
    for (const t of s.turrets) t.hp = 0;
    return { x: cx, y: cy, booms };
  }
  var hullLeft = (s) => s.solid / s.solid0;
  var destroyed = (s) => !!s.breached || s.solid < s.solid0 * DESTROYED_AT;
  function stepDamage(s, dt, rnd, out) {
    const ev = [], k = s.scale || 1;
    for (const e of tickRooms(s, dt, rnd, anyWorks(s, "bridge"))) {
      ev.push(e);
      const r = e.room;
      if (e.what !== "dead" || !r) continue;
      const b = blowRoom(s, r, rnd, out);
      if (b) ev.push({ what: "blown", room: r, ...b });
      for (const t of s.turrets) if (t.room === r.id && t.hp > 0) {
        t.hp = 0;
        ev.push({ what: "gun", gun: t });
      }
      if (r.type === "reactor" && !s.melt && !s.breached) s.melt = BREACH_AFTER;
    }
    if (s.melt > 0 && (s.melt -= dt) <= 0) {
      s.melt = 0;
      s.breached = true;
      const b = breach(s, rnd, out);
      s.booms = b.booms;
      ev.push({ what: "breach", x: b.x, y: b.y });
    }
    if (s.booms) {
      for (const b of s.booms) if ((b.t -= dt) <= 0 && !b.done) {
        b.done = true;
        blast(s, b.x, b.y, BOOM.R * k, BOOM.pow, rnd, out);
        ev.push({ what: "boom", x: b.x, y: b.y, R: BOOM.R * k });
      }
    }
    if (s.changed) for (const piece of shed(s)) ev.push({ what: "piece", piece });
    for (const t of s.turrets) if (t.stun > 0) t.stun = Math.max(0, t.stun - dt);
    if (!s.lost && destroyed(s)) {
      s.lost = true;
      ev.push({ what: "destroyed", by: s.breached ? "reactor" : "hull" });
    }
    return ev;
  }

  // src/blast.js
  var BAYER3 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  var hyp = (x, y) => {
    if (x < 0) x = -x;
    if (y < 0) y = -y;
    const max = x > y ? x : y;
    if (max === 0) return 0;
    let n = x / max, sum = n * n, comp = sum - 0 - sum;
    n = y / max;
    const add = n * n - comp, pre = sum + add;
    return Math.sqrt(pre) * max;
  };
  var FLAVOURS = {
    fuel: { pal: [[255, 255, 238], [255, 238, 160], [255, 196, 74], [244, 134, 38], [204, 74, 28], [138, 40, 24]], smoke: [[46, 42, 44], [26, 24, 26], [12, 11, 12]] },
    oil: { pal: [[255, 232, 170], [252, 184, 70], [232, 112, 26], [196, 62, 14], [140, 32, 10], [84, 18, 8]], smoke: [[34, 28, 26], [18, 14, 13], [7, 5, 5]] },
    reactor: { pal: [[255, 255, 255], [224, 250, 255], [150, 222, 255], [86, 156, 255], [240, 150, 70], [170, 72, 36]], smoke: [[238, 242, 248], [198, 206, 216], [150, 158, 172]] },
    electric: { pal: [[255, 255, 255], [226, 238, 255], [164, 198, 255], [108, 138, 250], [68, 86, 208], [38, 46, 140]], smoke: [[152, 154, 162], [112, 114, 124], [76, 78, 88]] },
    chemical: { pal: [[255, 255, 228], [238, 250, 146], [186, 218, 66], [126, 176, 38], [78, 126, 30], [42, 78, 22]], smoke: [[112, 126, 102], [80, 92, 74], [50, 60, 46]] }
  };
  var RADII = [8, 12, 16, 24, 32, 48, 64];
  var snapR = (r) => RADII.reduce((b, v) => Math.abs(v - r) < Math.abs(b - r) ? v : b, RADII[0]);
  var variants = (R) => R >= 48 ? 2 : 3;
  var shapeOf = (R, v) => (R >= 48 ? ["billow", "lopsided"] : R >= 24 ? ["round", "lopsided", "billow"] : ["burst", "round", "lopsided"])[v];
  var framesOf = (R) => R >= 48 ? 16 : R >= 24 ? 14 : 10;
  var dz = (x, y) => (BAYER3[y & 3][x & 3] + 0.5) / 16;
  var css = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
  function painter(K, flav, R, v, f) {
    const F = FLAVOURS[flav], shape = shapeOf(R, v), N = framesOf(R), seed = R * 7919 + v * 104729 + flav.length * 31 + flav.charCodeAt(0) * 977 | 0;
    const r = mulberry2(seed), n = shape === "billow" ? 48 : shape === "burst" ? 14 : 24;
    const rag = Array.from({ length: n }, (_, k) => shape === "burst" ? k % 2 ? 0.42 + r() * 0.2 : 0.86 + r() * 0.14 : 0.72 + r() * 0.28);
    const lumps = shape === "billow" ? Array.from({ length: 9 }, () => [r() * 6.28, 0.3 + r() * 0.45, 0.18 + r() * 0.16]) : [];
    const th = r() * 6.28, ct = Math.cos(th), st = Math.sin(th), lop = shape === "lopsided";
    const t = f / (N - 1), rad = R * (0.35 + 0.65 * Math.sqrt(t)) * (lop ? 0.74 : 1), heat2 = 1 - t;
    const reach = (rad * (lop ? 1.4 : 1.25)) ** 2, S = 2 * R + 1, nl = lumps.length, lx = new Float64Array(nl), ly = new Float64Array(nl), lw = new Float64Array(nl);
    lumps.forEach(([la, lr, ls], k) => {
      lx[k] = Math.cos(la) * lr * rad;
      ly[k] = Math.sin(la) * lr * rad;
      lw[k] = ls * rad * 1.6;
    });
    const ramp2 = [...F.pal, ...F.smoke], last = ramp2.length - 1, burnt = (t - 0.55) * 1.8;
    const canvas = K.canvasOf(S, S), cx = canvas.getContext("2d"), im = cx.createImageData(S, S), px = im.data;
    let y = 0;
    return { canvas, rows(count) {
      for (const y1 = Math.min(S, y + count); y < y1; y++) for (let x = 0; x < S; x++) {
        let dx = x - R, dy = y - R;
        if (dx * dx + dy * dy > reach) continue;
        if (lop) {
          const u = dx * ct + dy * st, w = -dx * st + dy * ct;
          dx = u / 1.35 + rad * 0.12;
          dy = w / 0.78;
        }
        const a = Math.atan2(dy, dx), k = (a + Math.PI) / 6.2832 * n, k0 = Math.floor(k), uu = k - k0, e0 = rag[k0 % n], e1 = rag[(k0 + 1) % n];
        let d = hyp(dx, dy) / (rad * (e0 + (e1 - e0) * uu));
        for (let q = 0; q < nl; q++) {
          const ld = hyp(dx - lx[q], dy - ly[q]) / lw[q];
          d = Math.min(d, 0.55 + ld * 0.5);
        }
        if (d > 1) continue;
        const z = dz(x, y);
        if (t > 0.55 && d < burnt && z < 0.9) continue;
        if (t > 0.6 && z > 1.4 - t) continue;
        const val = d * 0.7 + (1 - heat2) * 0.9 + (z - 0.5) * 0.3, c = ramp2[Math.max(0, Math.min(last, Math.floor(val * ramp2.length * 0.6)))], o = (y * S + x) * 4;
        px[o] = c[0];
        px[o + 1] = c[1];
        px[o + 2] = c[2];
        px[o + 3] = 255;
      }
      if (y >= S && count > 0) cx.putImageData(im, 0, 0);
      return y >= S;
    } };
  }
  function puffSprite(K, flav, r, lv) {
    const S = 2 * r + 1, c = K.canvasOf(S, S), x = c.getContext("2d"), im = x.createImageData(S, S), d = im.data, sm = FLAVOURS[flav].smoke;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const dx = i - r, dy = j - r, e = hyp(dx, dy) / (r + 0.5);
      if (e > 1) continue;
      if (BAYER3[j & 3][i & 3] >= lv * 4 - (e > 0.7 ? 3 : 0)) continue;
      const col = dx + dy < -r * 0.5 ? sm[0] : dx + dy > r * 0.6 ? sm[2] : sm[1], o = (j * S + i) * 4;
      d[o] = col[0];
      d[o + 1] = col[1];
      d[o + 2] = col[2];
      d[o + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    return c;
  }
  function flashSprite(K, R, lv) {
    const S = 2 * R + 1, c = K.canvasOf(S, S), x = c.getContext("2d"), im = x.createImageData(S, S), d = im.data;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const e = hyp(i - R, j - R) / (R + 0.5);
      if (e > 1 || BAYER3[j & 3][i & 3] >= [16, 9, 4][lv] - (e > 0.6 ? 2 : 0)) continue;
      const o = (j * S + i) * 4;
      d[o] = 255;
      d[o + 1] = 252;
      d[o + 2] = 236;
      d[o + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    return c;
  }
  var PUFF_R = [2, 3, 4, 6, 8, 11];
  var CACHE = /* @__PURE__ */ new WeakMap();
  function createBlasts(K, onBlast) {
    const C2 = K.envKey && CACHE.get(K.envKey) || { sets: /* @__PURE__ */ new Map(), puffs: /* @__PURE__ */ new Map(), flashes: /* @__PURE__ */ new Map(), queue: [], job: null };
    if (K.envKey) CACHE.set(K.envKey, C2);
    let list = [], puffs = [], frame = 0, lastPop = -99, lastRing = -99;
    const setOf = (flav, R, v) => {
      const k = flav + ":" + R + ":" + v;
      let s = C2.sets.get(k);
      if (!s) C2.sets.set(k, s = { flav, R, v, N: framesOf(R), frames: [] });
      return s;
    };
    const frameOf = (s, f) => {
      if (!s.frames[f]) {
        const p = painter(K, s.flav, s.R, s.v, f);
        p.rows(2 * s.R + 1);
        s.frames[f] = p.canvas;
      }
      return s.frames[f];
    };
    const puffOf = (flav, si, lv) => {
      const k = flav + si + ":" + lv;
      let c = C2.puffs.get(k);
      if (!c) C2.puffs.set(k, c = puffSprite(K, flav, PUFF_R[si], lv));
      return c;
    };
    const flashOf = (R, lv) => {
      const k = R + ":" + lv;
      let c = C2.flashes.get(k);
      if (!c) C2.flashes.set(k, c = flashSprite(K, R, lv));
      return c;
    };
    function want(flav, R) {
      for (let v = 0; v < variants(R); v++) {
        const s = setOf(flav, R, v);
        if (!s.queued) {
          s.queued = true;
          C2.queue.push(s);
        }
      }
    }
    function warm(budget) {
      while (budget > 0) {
        if (!C2.job) {
          let q = null, f = -1;
          while (C2.queue.length) {
            q = C2.queue[0];
            f = -1;
            for (let i = 0; i < q.N; i++) if (!q.frames[i]) {
              f = i;
              break;
            }
            if (f >= 0) break;
            C2.queue.shift();
            q = null;
          }
          if (!q) return;
          C2.job = { q, f, p: painter(K, q.flav, q.R, q.v, f) };
        }
        const j = C2.job, S = 2 * j.q.R + 1, n = Math.max(1, Math.min(S, Math.ceil(budget / S)));
        budget -= n * S;
        if (j.p.rows(n)) {
          if (!j.q.frames[j.f]) j.q.frames[j.f] = j.p.canvas;
          C2.job = null;
        }
      }
    }
    function ball(B, R, dx, dy, delay, rate, flav) {
      const v = B.r() * variants(R) | 0;
      B.balls.push({ s: setOf(flav || B.flav, R, v), dx: Math.round(dx), dy: Math.round(dy), delay: delay | 0, rate: rate || (R >= 48 ? 3 : 2), fl: B.r() < 0.5, tn: B.r() * 4 | 0, main: !B.balls.length });
    }
    function ring(B, kind, delay, sp, life) {
      const r = B.r();
      B.rings.push({ kind, delay: delay | 0, sp, life, ratio: kind === "ellipse" ? 0.35 + r * 0.25 : 1, rot: B.r() * 3.14, size: kind === "dust" ? 3 : B.R >= 32 ? 2 : 1 });
    }
    function tongues(B, n, delay, len) {
      for (let k = 0; k < n; k++) {
        const a = B.dir != null ? B.dir + (B.r() - 0.5) * 1.6 : B.r() * 6.28, v = len * (0.12 + B.r() * 0.1);
        B.tongues.push({ delay: delay + B.r() * 4 | 0, a, v, x: 0, y: 0, life: 0, max: 14 + (B.r() * 12 | 0), trail: [] });
      }
    }
    function sparks(B, n, sp) {
      for (let k = 0; k < n; k++) {
        const a = B.r() * 6.28, v = sp * (0.4 + B.r());
        B.sparks.push({ x: 0, y: 0, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 12 + B.r() * 24 });
      }
    }
    const R_ = (B, f, lo = 8) => snapR(Math.max(lo, B.R * f));
    const RECIPES = {
      pop(B) {
        ball(B, B.R, 0, 0, 0);
        if (B.r() < 0.5) ball(B, R_(B, 0.6), (B.r() - 0.5) * B.R, (B.r() - 0.5) * B.R, 3 + B.r() * 6);
        if (B.r() < 0.2) ring(B, "thin", 1, 3 + B.R * 0.1, 10);
        sparks(B, 6, 2);
        B.smoke = 1 + (B.r() * 2 | 0);
        B.flash = B.R >= 16 ? 1 : 0;
      },
      burst(B) {
        ball(B, B.R, 0, 0, 0);
        const n = 2 + (B.r() * 2 | 0);
        for (let k = 0; k < n; k++) {
          const a = B.r() * 6.28, d = B.R * (0.5 + B.r() * 0.7);
          ball(B, R_(B, 0.4 + B.r() * 0.3), Math.cos(a) * d, Math.sin(a) * d, 3 + B.r() * 18);
        }
        tongues(B, B.r() * 4 | 0, 0, B.R * 2);
        if (B.r() < 0.7) ring(B, "thin", 1, 3 + B.R * 0.12, 14);
        sparks(B, 12, 2.6);
        B.smoke = 3 + (B.r() * 3 | 0);
        B.flash = 2;
      },
      fuel(B) {
        ball(B, B.R, 0, 0, 0, 0, B.r() < 0.5 ? "oil" : "fuel");
        const n = 3 + (B.r() * 3 | 0);
        for (let k = 0; k < n; k++) {
          const a = B.r() * 6.28, d = B.R * (0.4 + B.r() * 0.9);
          ball(B, R_(B, 0.35 + B.r() * 0.35), Math.cos(a) * d, Math.sin(a) * d, 4 + B.r() * 26, 0, B.r() < 0.4 ? "oil" : "fuel");
        }
        tongues(B, 3 + (B.r() * 4 | 0), 0, B.R * 2.2);
        if (B.r() < 0.5) ring(B, B.r() < 0.5 ? "dust" : "thin", 2, 2 + B.R * 0.08, 24);
        sparks(B, 16, 3);
        B.smoke = 6 + (B.r() * 5 | 0);
        B.flash = 2;
        B.patch = 30 + (B.r() * 30 | 0);
      },
      string(B) {
        const n = 4 + (B.r() * 5 | 0), a = B.dir != null ? B.dir : B.r() * 6.28, step2 = B.R * 0.8;
        for (let k = 0; k < n; k++) ball(B, R_(B, k === 0 ? 1 : 0.5 + B.r() * 0.4), Math.cos(a) * step2 * k + (B.r() - 0.5) * 6, Math.sin(a) * step2 * k + (B.r() - 0.5) * 6, k * (3 + B.r() * 3));
        sparks(B, 10, 2.4);
        B.smoke = n;
        B.flash = 1;
      },
      reactor(B) {
        ball(B, B.R, 0, 0, 0, 0, "reactor");
        for (let k = 0; k < 2; k++) {
          const a = B.r() * 6.28, d = B.R * 0.7;
          ball(B, R_(B, 0.35), Math.cos(a) * d, Math.sin(a) * d, 6 + B.r() * 14, 0, "electric");
        }
        ring(B, "double", 0, 5 + B.R * 0.14, 18);
        tongues(B, 6 + (B.r() * 5 | 0), 0, B.R * 2.4);
        sparks(B, 20, 3.4);
        B.smoke = 6 + (B.r() * 3 | 0);
        B.smokeFlav = "reactor";
        B.flash = 3;
      },
      crackle(B) {
        const n = 2 + (B.r() * 3 | 0);
        for (let k = 0; k < n; k++) ball(B, B.r() < 0.6 ? 8 : 12, (B.r() - 0.5) * B.R * 1.6, (B.r() - 0.5) * B.R * 1.6, k * (2 + B.r() * 8), 2, "electric");
        sparks(B, 18, 2.2);
        B.smoke = 2;
        B.smokeFlav = "electric";
      },
      rupture(B) {
        tongues(B, 5 + (B.r() * 5 | 0), 0, B.R * 2.6);
        ball(B, B.R, 0, 0, 4);
        for (let k = 0; k < 2; k++) {
          const a = (B.dir ?? B.r() * 6.28) + (B.r() - 0.5) * 1.2, d = B.R * (0.6 + B.r() * 0.6);
          ball(B, R_(B, 0.45), Math.cos(a) * d, Math.sin(a) * d, 8 + B.r() * 12);
        }
        ring(B, "ellipse", 4, 4 + B.R * 0.12, 18);
        sparks(B, 14, 3);
        B.smoke = 4 + (B.r() * 3 | 0);
        B.flash = 2;
      }
    };
    const STRENGTH = { pop: 0.5, burst: 1, fuel: 1.6, string: 1.1, reactor: 2, crackle: 0.35, rupture: 1.4 };
    function add(recipe, x, y, o = {}) {
      const R = snapR(o.R || 24), r = mulberry2(o.seed ?? x * 73856093 ^ y * 19349663 ^ frame * 83492791 ^ list.length), flav = FLAVOURS[o.flav] ? o.flav : "fuel";
      const B = { recipe, x: Math.round(x), y: Math.round(y), R, flav, smokeFlav: null, r, t: -(o.delay | 0), layer: o.layer || "in", dir: o.dir, balls: [], rings: [], tongues: [], sparks: [], smoke: 0, flash: 0, patch: 0, fired: false, quiet: !!o.quiet };
      (RECIPES[recipe] || RECIPES.burst)(B);
      B.smokeFlav = B.smokeFlav || flav;
      B.strength = (STRENGTH[recipe] || 1) * (R / 24);
      B.end = Math.max(...B.balls.map((b) => b.delay + b.rate * b.s.N), ...B.rings.map((g) => g.delay + g.life), ...B.tongues.map((g) => g.delay + g.max), 40, B.patch);
      list.push(B);
      return B;
    }
    function puff(x, y, flav, vx = 0, vy = 0, si = 1, max = 50, layer = "in") {
      if (puffs.length > 160) return;
      puffs.push({ x, y, vx, vy, flav: FLAVOURS[flav] ? flav : "fuel", si, s0: si, life: 0, max, layer });
    }
    function step() {
      frame++;
      for (const B of list) {
        B.t++;
        if (B.t < 1) continue;
        if (!B.fired) {
          B.fired = true;
          if (onBlast) onBlast(B.x, B.y, B.strength, B.R * 3.2, B.flav, B.layer, B);
        }
        for (const b of B.balls) if (!b.main && B.t === Math.max(1, b.delay) && !B.quiet && frame - lastPop >= 5) {
          lastPop = frame;
          K.emit("pop", { x: B.x + b.dx, y: B.y + b.dy, size: +(b.s.R / 24).toFixed(2), flavour: b.s.flav, outside: B.layer === "out" });
        }
        for (const g of B.rings) if (B.t === Math.max(1, g.delay) && !B.quiet && frame - lastRing >= 6) {
          lastRing = frame;
          K.emit("ring", { x: B.x, y: B.y, outside: B.layer === "out" });
        }
        for (const tg of B.tongues) {
          if (B.t < tg.delay) continue;
          tg.life++;
          tg.x += Math.cos(tg.a) * tg.v;
          tg.y += Math.sin(tg.a) * tg.v;
          tg.v *= 0.9;
          tg.trail.unshift([tg.x, tg.y]);
          if (tg.trail.length > 8) tg.trail.pop();
          if (tg.life === tg.max) puff(B.x + tg.x, B.y + tg.y, B.smokeFlav, Math.cos(tg.a) * 0.3, Math.sin(tg.a) * 0.3 - 0.1, 1, 36 + B.r() * 24, B.layer);
        }
        for (const s of B.sparks) {
          s.life++;
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.95;
          s.vy *= 0.95;
        }
        for (const b of B.balls) {
          const age = B.t - b.delay, at = Math.round(b.rate * b.s.N * 0.55);
          if (age !== at) continue;
          const n = Math.max(2, Math.round(B.smoke * 1.6 * b.s.R / (B.R * (B.balls.length > 1 ? 1.4 : 1))));
          for (let k = 0; k < n; k++) {
            const a = B.r() * 6.28, d = b.s.R * (0.2 + B.r() * 0.5), si = Math.min(5, Math.max(1, Math.round(Math.log2(b.s.R / 4)) + (B.r() * 2 | 0)));
            puff(B.x + b.dx + Math.cos(a) * d, B.y + b.dy + Math.sin(a) * d, B.smokeFlav, Math.cos(a) * (0.2 + B.r() * 0.5), Math.sin(a) * (0.2 + B.r() * 0.5) - 0.12, si, 36 + B.r() * 36, B.layer);
          }
        }
      }
      list = list.filter((B) => B.t < B.end);
      let ahead = 2;
      for (const B of list) {
        if (B.t < -8) continue;
        for (const b of B.balls) {
          const age = B.t + 2 - b.delay;
          if (age < 0) continue;
          const f = age / b.rate | 0;
          if (f >= b.s.N || b.s.frames[f]) continue;
          frameOf(b.s, f);
          if (--ahead <= 0) break;
        }
        if (ahead <= 0) break;
      }
      for (const p of puffs) {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.si = Math.min(5, p.s0 + (p.life / p.max * 2.2 | 0));
      }
      puffs = puffs.filter((p) => p.life < p.max);
    }
    function blit(vx, c, x, y, fl, tn) {
      const h = c.width >> 1;
      if (!fl && !tn) {
        vx.drawImage(c, x - h, y - h);
        return;
      }
      vx.save();
      vx.translate(x, y);
      if (tn) vx.rotate(tn * 1.5707963267948966);
      if (fl) vx.scale(-1, 1);
      vx.drawImage(c, -h, -h);
      vx.restore();
    }
    function drawRing(vx, B, g) {
      const t = B.t - g.delay;
      if (t < 0 || t >= g.life) return;
      const pal = FLAVOURS[B.flav].pal, sm = FLAVOURS[B.smokeFlav].smoke, u = t / g.life;
      const parts = g.kind === "double" ? [[g.sp * 1.6, pal[0], 1, 0], [g.sp, pal[2], 2, 3]] : [[g.sp, null, g.size, 0]];
      for (const [sp, col0, size, lag] of parts) {
        const tt = t - lag;
        if (tt < 0) continue;
        const R = 4 + tt * sp;
        if (R > 260) continue;
        const c = col0 || (g.kind === "dust" ? sm[(tt >> 2) % 2] : u < 0.25 ? pal[0] : u < 0.55 ? pal[2] : pal[4]), keep = (g.kind === "dust" ? 0.55 : 1) - u;
        vx.fillStyle = css(c);
        const ca = Math.cos(g.rot), sa = Math.sin(g.rot), stp = Math.max(0.012, 1.6 / R);
        for (let a = 0; a < 6.283; a += stp) {
          const ex = Math.cos(a) * R, ey = Math.sin(a) * R * g.ratio, x = Math.round(B.x + ex * ca - ey * sa), y = Math.round(B.y + ex * sa + ey * ca);
          if (dz(x, y) < keep) vx.fillRect(x, y, size, size);
        }
      }
    }
    function draw(vx, layer, which = "all") {
      const calm = K.calm && K.calm();
      if (which !== "young") for (const p of puffs) {
        if (p.layer !== layer) continue;
        const lv = 4 - Math.floor(p.life / p.max * 4);
        if (lv < 1) continue;
        blit(vx, puffOf(p.flav, p.si, lv), Math.round(p.x), Math.round(p.y), false, 0);
      }
      for (const B of list) {
        if (B.layer !== layer || B.t < 1) continue;
        if (which === "young" && B.t >= 30) continue;
        if (which === "old" && B.t < 30) continue;
        const pal = FLAVOURS[B.flav].pal;
        if (!calm) for (const g of B.rings) drawRing(vx, B, g);
        for (const b of B.balls) {
          const age = B.t - b.delay;
          if (age < 0) continue;
          const f = age / b.rate | 0;
          if (f >= b.s.N) continue;
          blit(vx, frameOf(b.s, f), B.x + b.dx, B.y + b.dy, b.fl, b.tn);
        }
        if (B.patch && B.t > 10 && B.t < B.patch) for (let k = 0; k < 3; k++) {
          const s = setOf("fuel", 8, k % 3), f = 2 + (B.t + k * 3 >> 2) % 5, a = k * 2.1 + B.t * 0.05;
          blit(vx, frameOf(s, f), Math.round(B.x + Math.cos(a) * B.R * 0.4), Math.round(B.y + Math.sin(a) * B.R * 0.3 - (B.t & 3)), k & 1, 0);
        }
        for (const tg of B.tongues) {
          if (B.t < tg.delay || tg.life >= tg.max) continue;
          const u = tg.life / tg.max;
          for (let k = 0; k < tg.trail.length - 1; k++) {
            const [x0, y0] = tg.trail[k], [x1, y1] = tg.trail[k + 1], n = Math.max(1, Math.ceil(hyp(x1 - x0, y1 - y0))), ci = Math.min(pal.length - 1, k + (u * 3 | 0)), w = k < 2 && u < 0.6 ? 2 : 1;
            vx.fillStyle = css(pal[ci]);
            for (let q = 0; q < n; q++) {
              const px = Math.round(B.x + x0 + (x1 - x0) * q / n), py = Math.round(B.y + y0 + (y1 - y0) * q / n);
              if (u > 0.5 && dz(px, py) > 1.5 - u) continue;
              vx.fillRect(px, py, w, w);
            }
          }
        }
        for (const s of B.sparks) {
          if (s.life >= s.max) continue;
          const u = s.life / s.max;
          vx.fillStyle = css(u < 0.3 ? pal[0] : u < 0.6 ? pal[2] : pal[4]);
          const x = Math.round(B.x + s.x), y = Math.round(B.y + s.y);
          vx.fillRect(x, y, 1, 1);
          if (u < 0.5) {
            const sp = hyp(s.vx, s.vy) || 1;
            vx.fillRect(Math.round(x - s.vx / sp * 2), Math.round(y - s.vy / sp * 2), 1, 1);
          }
        }
        if (B.flash && B.t <= B.flash + 2) blit(vx, flashOf(snapR(B.R * (0.45 + 0.1 * B.flash)), Math.max(0, Math.min(2, B.t - B.flash))), B.x, B.y, false, 0);
      }
    }
    return {
      add,
      puff,
      want,
      warm,
      step,
      draw,
      get count() {
        return list.length;
      },
      get smoke() {
        return puffs.length;
      },
      /** Live blasts (tests and the host's own checks). */
      get list() {
        return list;
      },
      clear() {
        list = [];
        puffs = [];
      }
    };
  }

  // src/fx.js
  var DT = 1 / 60;
  var TAU = Math.PI * 2;
  var BAYER4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  var dith3 = (x, y) => (BAYER4[y & 3][x & 3] + 0.5) / 16;
  var FIRE = ["#fffbe0", "#ffe27a", "#ffb030", "#f0701e", "#b8361a", "#5a1c14", "#2a1410"];
  var LEAK = { fuel: ["#d4e060", "#869238"], engine: ["#b8f4ff", "#3a9ad0"], reactor: ["#fff0a0", "#f0701e"] };
  var ACT_LIFE = { vent: 1.5, fire: 0.6, dark: 1, gun: 1.7 };
  function line(ctx, x0, y0, x1, y1, color, w0 = 1, w1 = w0) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    ctx.fillStyle = color;
    for (let i = 0; i <= n; i++) {
      const u = i / n, w = Math.max(1, Math.round(w0 + (w1 - w0) * u));
      ctx.fillRect(Math.round(x0 + (x1 - x0) * u - (w - 1) / 2), Math.round(y0 + (y1 - y0) * u - (w - 1) / 2), w, w);
    }
  }
  var ROT = /* @__PURE__ */ new Map();
  var rotIdx = (a, N) => Math.round(a / (TAU / N)) & N - 1;
  var rotD = (w, h) => Math.ceil(Math.hypot(w, h)) + 4;
  function rotMap(w, h, N, i) {
    const key = w + "x" + h + ":" + N + ":" + i;
    let m = ROT.get(key);
    if (m) return m;
    const D = rotD(w, h), map = new Int32Array(D * D).fill(-1), q = Math.round(i * 4 / N) & 3, r = i * TAU / N - Math.round(i * 4 / N) * Math.PI / 2;
    const a = -Math.tan(r / 2), b = Math.sin(r), hx = w >> 1, hy = h >> 1, c = D >> 1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let u = x - hx, v = y - hy;
      for (let k = 0; k < q; k++) {
        const t = u;
        u = -v;
        v = t;
      }
      if (r) {
        u += Math.round(a * v);
        v += Math.round(b * u);
        u += Math.round(a * v);
      }
      const dx = u + c, dy = v + c;
      if (dx >= 0 && dy >= 0 && dx < D && dy < D) map[dy * D + dx] = y * w + x;
    }
    m = { D, map };
    ROT.set(key, m);
    while (ROT.size > 600) ROT.delete(ROT.keys().next().value);
    return m;
  }
  var BLAST_RADII = [8, 12, 16, 24, 32, 48, 64];
  var snapR2 = snapR;
  var POP_EVERY = 4;
  var POP_GAP = 12;
  var MAX_BLASTS = 12;
  var ROOM_BLAST = { reactor: ["reactor", "reactor"], fuel: ["fuel", "fuel"], engine: ["fuel", "oil"], weapons: ["string", "oil"], bridge: ["crackle", "electric"] };
  function roomBlast(type, R) {
    const [recipe, flav] = ROOM_BLAST[type] || ["burst", "fuel"];
    return { recipe, flav, R: type === "reactor" ? 12 : snapR2(Math.max(8, R || 0)) };
  }
  function endOf(rooms) {
    const live = (t) => rooms.find((r) => r && r.type === t && !r.dead);
    const fuel = live("fuel");
    if (fuel) return { recipe: "fuel", flav: "fuel", R: 24, room: fuel };
    const guns = live("weapons");
    if (guns) return { recipe: "string", flav: "oil", R: 12, room: guns };
    return { recipe: "rupture", flav: "fuel", R: 24, room: null };
  }
  function cookOff(type) {
    return { recipe: "pop", flav: type === "reactor" ? "electric" : (ROOM_BLAST[type] || ["burst", "fuel"])[1], R: 8 };
  }
  function createFx(o = {}) {
    const canvasOf = o.canvasOf || ((w, h) => new OffscreenCanvas(w, h)), rnd = mulberry2(o.seed ?? 77);
    let W = 400, H = 250, ox = 0, oy = 0, frame = 0, flash = 0, slugN = 0, popAt = -99, K = 1, beam = null, gunSide = 0, FB = new Int8Array(0);
    let parts = [], booms = [], rings = [], rays = [], stars = [], pending = [], acts = [], chunks = [], calls = [], shots = [];
    const kit = createBlasts({ envKey: canvasOf, canvasOf, emit() {
    }, calm: () => false });
    for (const [flav, R] of [["fuel", 8], ["fuel", 12], ["oil", 12], ["fuel", 16], ["electric", 8], ["oil", 8], ["electric", 12]]) kit.want(flav, R);
    const gunSt = /* @__PURE__ */ new WeakMap(), pics = /* @__PURE__ */ new WeakMap();
    const P = (x, y) => [ox + x, oy + y];
    const add = (k, x, y, vx, vy, life, col, size = 1) => {
      const n = parts.length;
      if (n >= 700 || n > 450 && k === "smoke" && n & 1) return;
      const q = { k, x, y, vx: vx * K, vy: vy * K, t: 0, life, col, size };
      parts.push(q);
      return q;
    };
    const call = (text, x, y, col = "#ffd24a") => {
      calls.push({ text, x, y, col, t: 0, life: 1.8 });
      if (calls.length > 12) calls.shift();
    };
    function blastAdd(recipe, x, y, f) {
      const L = kit.list;
      if (L.length >= MAX_BLASTS) {
        let k = 0;
        for (let i = 1; i < L.length; i++) if (L[i].R < L[k].R) k = i;
        if (L[k].R > snapR2(f.R || 24)) return;
        L.splice(k, 1);
      }
      kit.add(recipe, x, y, { R: f.R, flav: f.flav, dir: f.dir, delay: f.delay, quiet: true });
    }
    function emit(f) {
      if (f.k === "act") {
        acts.push({ ...f, t: 0, life: ACT_LIFE[f.what] || 1 });
        return;
      }
      if (f.k === "crew") {
        for (let k = 0; k < f.n; k++) {
          const a = f.a + (rnd() - 0.5) * 1.6, v = 8 + rnd() * 16;
          add("crew", f.x + (rnd() - 0.5) * 6, f.y + (rnd() - 0.5) * 4, Math.cos(a) * v - 3, Math.sin(a) * v, 7 + rnd() * 6, ["#e8e4d0", "#ffb030", "#9ad8ff"][rnd() * 3 | 0], rnd() * 8 | 0);
        }
        return;
      }
      if (f.k === "boom") {
        if (f.rays) for (let k = 0; k < f.rays; k++) rays.push({ x: f.x, y: f.y, a: k / f.rays * TAU + rnd() * 0.5, len: 12 + rnd() * f.r * 2.6, t: 0, life: 0.3 + rnd() * 0.25 });
        if (f.again) for (let k = 0; k < f.again; k++) pending.push({ t: 0.06 + rnd() * (f.slow || 0.5), f: { k: "boom", x: f.x + (rnd() - 0.5) * (f.spread || f.r * 2), y: f.y + (rnd() - 0.5) * (f.spread ? f.spread * 0.3 : f.r * 2), r: Math.max(3, f.r * (0.35 + rnd() * 0.5)), rays: f.spread && rnd() < 0.3 ? 5 : 0 } });
        if (f.r >= 6) {
          rings.push({ x: f.x, y: f.y, r: f.r * (f.big ? 3.2 : 1.9), t: 0, life: 0.3 + f.r * 0.014 });
          if (f.r >= 12) rings.push({ x: f.x, y: f.y, r: f.r * 2.8, t: -0.12, life: 0.5 + f.r * 0.014 });
          for (let k = 0; k < f.r / 2; k++) {
            const a = rnd() * TAU, v = 6 + rnd() * 22;
            add("ember", f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, 1.2 + rnd() * 2.2, null);
          }
        }
        if (f.big) {
          flash = 5;
          for (let k = 0; k < 12; k++) rays.push({ x: f.x, y: f.y, a: k / 12 * TAU + rnd() * 0.4, len: 40 + rnd() * 70, t: 0, life: 0.5 + rnd() * 0.3 });
        }
        booms.push({ x: f.x, y: f.y, r: f.r, t: 0, life: 0.3 + f.r * 0.022 });
        for (let k = 0; k < f.r * 1.6; k++) {
          const a = rnd() * TAU, v = (20 + rnd() * 70) * (0.5 + f.r / 30);
          add("spark", f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, 0.3 + rnd() * 0.6, null);
        }
        for (let k = 0; k < f.r / 3; k++) add("smoke", f.x + (rnd() - 0.5) * f.r, f.y + (rnd() - 0.5) * f.r, (rnd() - 0.5) * 8, (rnd() - 0.5) * 8, 1.2 + rnd() * 1.4, null);
      } else if (f.k === "blast") {
        blastAdd(f.recipe, f.x, f.y, f);
        if (f.big) {
          flash = 5;
          for (let k = 0; k < 12; k++) rays.push({ x: f.x, y: f.y, a: k / 12 * TAU + rnd() * 0.4, len: 40 + rnd() * 70, t: 0, life: 0.5 + rnd() * 0.3 });
        }
        const cx = f.ax ?? f.x, cy = f.ay ?? f.y, sp = f.spread || f.R * 2;
        for (let k = 0; k < (f.again | 0); k++) pending.push({ t: 0.06 + rnd() * (f.slow || 0.5), f: { k: "blast", recipe: "pop", x: cx + (rnd() - 0.5) * sp, y: cy + (rnd() - 0.5) * (f.spread ? sp * 0.3 : sp), R: Math.min(f.R, rnd() < 0.3 ? 12 : 8), flav: f.popFlav || (f.end === "reactor" ? rnd() < 0.3 ? "electric" : "fuel" : rnd() < 0.5 ? "oil" : "fuel"), rays: f.rays && rnd() < 0.3 ? 5 : 0 } });
        for (let k = 0; k < (f.rays | 0); k++) rays.push({ x: f.x, y: f.y, a: k / f.rays * TAU + rnd() * 0.5, len: 12 + rnd() * f.R * 2.6, t: 0, life: 0.3 + rnd() * 0.25 });
      } else if (f.k === "puff") {
        const a = f.a || 0;
        for (let k = 0; k < 4 + (rnd() * 3 | 0); k++) {
          const b = a + (rnd() - 0.5) * 0.7, v = 10 + rnd() * 26;
          add("smoke", f.x, f.y, Math.cos(b) * v, Math.sin(b) * v, 0.5 + rnd() * 0.6, null);
        }
        for (let k = 0; k < 2; k++) {
          const b = a + (rnd() - 0.5) * 0.5, v = 50 + rnd() * 50;
          add("spark", f.x, f.y, Math.cos(b) * v, Math.sin(b) * v, 0.12 + rnd() * 0.12, null);
        }
      } else if (f.k === "tink") {
        stars.push({ x: f.x, y: f.y, t: 0, z: 1 });
        for (let k = 0; k < 3; k++) {
          const a = rnd() * TAU, v = 30 + rnd() * 40;
          add("spark", f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, 0.08 + rnd() * 0.1, null);
        }
      } else if (f.k === "ric") {
        stars.push({ x: f.x, y: f.y, t: 0, z: 2 });
        const a = rnd() * TAU;
        for (let k = 0; k < 7; k++) {
          const v = 70 + rnd() * 90, b = a + (rnd() - 0.5) * 0.5;
          add("spark", f.x, f.y, Math.cos(b) * v, Math.sin(b) * v, 0.12 + rnd() * 0.2, null);
        }
      } else if (f.k === "sparks") {
        if (f.n >= 7) stars.push({ x: f.x, y: f.y, t: 0, z: 3 });
        for (let k = 0; k < f.n; k++) {
          const a = rnd() * TAU, v = 15 + rnd() * 60;
          add("spark", f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, 0.15 + rnd() * 0.35, null);
        }
      } else if (f.k === "debris") for (let i = 0; i + 4 < f.list.length; i += 5) {
        const a = rnd() * TAU, v = (4 + rnd() * 26) * f.v;
        add("debris", f.list[i], f.list[i + 1], Math.cos(a) * v - 4, Math.sin(a) * v, 2 + rnd() * 4, `rgb(${f.list[i + 2] | 0},${f.list[i + 3] | 0},${f.list[i + 4] | 0})`, rnd() < 0.2 ? 2 : 1);
      }
      else if (f.k === "flare") stars.push({ x: f.x, y: f.y, t: 0, z: Math.max(2, Math.min(10, Math.round(f.r * 0.55))) });
    }
    function debris(out, v) {
      if (!out || !out.length) return;
      const l = [];
      for (let i = 0; i + 4 < out.length; i += 5) l.push(ox + out[i], oy + out[i + 1], out[i + 2], out[i + 3], out[i + 4]);
      emit({ k: "debris", list: l, v });
    }
    function landed(s, q, x, y, out) {
      if (!q) return;
      K = s.scale || 1;
      const [sx, sy] = P(x, y);
      for (const t of q.guns || []) {
        const ty = t.side === "top" ? t.y - 2 * K : t.y + 2 * K, [px, py] = P(t.x, ty);
        call("GUN DESTROYED", px, py - 6);
        emit({ k: "act", what: "gun", rx: t.x, ry: ty, up: t.side === "top" });
        emit({ k: "blast", recipe: "burst", x: px, y: py, R: 8 * K, flav: "fuel" });
      }
      if (q.kind === "missile") {
        emit({ k: "blast", recipe: "burst", x: sx, y: sy, R: q.R || 12 * K, flav: "fuel" });
        debris(out, 1.6);
        return;
      }
      if (q.glanced) {
        emit({ k: "ric", x: sx, y: sy });
        return;
      }
      const isBeam = q.kind === "beam";
      if (q.fire) call("FIRE", sx, sy - 8, "#ff8a3a");
      emit({ k: "sparks", x: sx, y: sy, n: isBeam ? 2 : 10 });
      if (!isBeam) {
        if ((q.hit && q.hit.inners || ++slugN % POP_EVERY === 0) && frame - popAt >= POP_GAP) {
          popAt = frame;
          emit({ k: "blast", recipe: "pop", x: sx, y: sy, R: 8, flav: "fuel" });
        } else emit({ k: "boom", x: sx, y: sy, r: 3 });
      }
      debris(out, isBeam ? 0.5 : 1);
    }
    const holeOf = (s, r, x, y) => {
      let best = null, bd = 1e9, alt = null, ad = 1e9;
      for (let yy = r.y0; yy <= r.y1; yy++) for (let xx = r.x0; xx <= r.x1; xx++) {
        const p = yy * s.w + xx;
        if (s.room[p] !== r.id || !s.plate0[p]) continue;
        const d = (xx - x) ** 2 + (yy - y) ** 2;
        if (!s.plate[p]) {
          if (d < bd) {
            bd = d;
            best = [xx, yy];
          }
        } else if (d < ad) {
          ad = d;
          alt = [xx, yy];
        }
      }
      return best || alt || [x, y];
    };
    function ventOut(s, r) {
      const [hx, hy] = holeOf(s, r, (r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2);
      let a = -1, b = -1;
      for (let y = 0; y < s.h; y++) if (s.plate0[y * s.w + hx]) {
        if (a < 0) a = y;
        b = y;
      }
      let dx = 0, dy = hy < (a + b) / 2 ? -1 : 1;
      const end = hx < s.w * 0.12 ? -1 : hx > s.w * 0.9 ? 1 : 0;
      if (end) {
        dx = end;
        dy *= 0.5;
      }
      const l = Math.hypot(dx, dy);
      return { rx: hx + 0.5, ry: hy + 0.5, dx: dx / l, dy: dy / l, up: dy < 0 };
    }
    function happened(s, ev, out) {
      K = s.scale || 1;
      for (const e of ev) {
        const r = e.room, [x, y] = r ? P((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2) : P(e.x ?? s.w / 2, e.y ?? s.h / 2);
        if (e.what === "blown") {
          call(r.label + (e.R > 8 * K ? " BLOWN" : " OUT"), x, y - 8);
          const [qx, qy] = P(e.x, e.y);
          emit({ k: "blast", ...roomBlast(r.type, e.R), x: qx, y: qy, dir: qx < ox + s.w / 2 ? 0 : Math.PI });
        } else if (e.what === "dead" && !ev.some((q) => q.what === "blown" && q.room === r)) {
          call(r.label + " OUT", x, y - 8);
          emit({ k: "blast", ...roomBlast(r.type, 0), x, y });
          if (r.type === "reactor") call("REACTOR BREACH", x, y - 18, "#ff5a48");
          kit.want("reactor", 48);
        } else if (e.what === "gun") {
          const [px, py] = P(e.gun.x, e.gun.y);
          emit({ k: "blast", recipe: "pop", x: px, y: py, R: 8, flav: "fuel" });
        } else if (e.what === "airless") {
          call(r.label + " VENTED", x, y - 8, "#9ad8ff");
          emit({ k: "act", what: "vent", ...ventOut(s, r) });
          if (r.crewed) emit({ k: "crew", x, y: oy + s.h / 2, n: 2 + (rnd() * 3 | 0), a: rnd() < 0.5 ? -1.57 : 1.57 });
        } else if (e.what === "fire") {
          call("FIRE", x, y - 8, "#ff8a3a");
          emit({ k: "act", what: "fire", rx: (r.x0 + r.x1) / 2, ry: (r.y0 + r.y1) / 2 });
        } else if (e.what === "dark") {
          emit({ k: "act", what: "dark", rx: s.w / 2, ry: s.h / 2 });
          call("POWER OUT", ox + s.w / 2, oy - 6);
        } else if (e.what === "breach") emit({ k: "blast", recipe: "reactor", flav: "reactor", x, y, R: 48, big: true });
        else if (e.what === "boom") emit({ k: "blast", recipe: "burst", x, y, R: 16, flav: e.y > s.h * 0.5 ? "oil" : "fuel" });
        else if (e.what === "destroyed" && e.by !== "reactor") {
          const e0 = endOf(s.rooms), [px, py] = P(s.w / 2, s.h / 2), at = e0.room ? P((e0.room.x0 + e0.room.x1) / 2, (e0.room.y0 + e0.room.y1) / 2) : [px, py];
          emit({ k: "blast", recipe: e0.recipe, flav: e0.flav, R: e0.R, x: at[0], y: at[1], dir: e0.recipe === "string" ? at[0] < px ? 0 : Math.PI : e0.recipe === "rupture" ? -Math.PI / 2 : void 0, end: e0.recipe, again: 16, ax: px, ay: py, spread: Math.max(30, s.w * 0.85), slow: 2.2 });
        } else if (e.what === "piece") {
          const pc = e.piece, [mx, my] = P(pc.x + pc.w / 2, pc.y + pc.h / 2), cx = mx - (ox + s.w / 2), cy = my - (oy + s.h / 2), l = Math.hypot(cx, cy) || 1;
          if (pc.img) {
            chunks.push({ x: mx - pc.w / 2, y: my - pc.h / 2, w: pc.w, h: pc.h, img: pc.img, vx: (cx / l * (3 + rnd() * 6) - 5) * K, vy: (cy / l * (3 + rnd() * 6) + (rnd() - 0.5) * 3) * K, rot: 0, vr: (rnd() - 0.5) * 0.5, t: 0 });
            if (pc.n > 150 * K * K) call("CUT LOOSE", mx, my - pc.h / 2);
            if (chunks.length > 14) chunks.shift();
          } else debris([pc.x, pc.y, ...pc.col], 0.6);
        }
      }
      debris(out, 2);
    }
    function shoot(kind, x, y, arrive) {
      gunSide ^= 1;
      shots.push({ k: kind === "missile" ? "missile" : "slug", side: gunSide, x: ox + x, y: oy + y, t: 0, dur: kind === "missile" ? 1.05 : 0.2, arrive });
    }
    function beamOn(x, y) {
      beam = x == null ? null : [ox + x, oy + y];
    }
    function act1(s, a) {
      const x = ox + a.rx, y = oy + a.ry, d = a.up ? -1 : 1, u = a.t / a.life;
      if (a.what === "vent") {
        let jx = a.dx ?? 0, jy = a.dy ?? d;
        const jl = Math.hypot(jx, jy) || 1;
        jx /= jl;
        jy /= jl;
        const n = u < 0.5 ? 4 : 2;
        for (let k = 0; k < n; k++) {
          const sp = (60 + rnd() * 110) * (1 - u * 0.5), side = (rnd() - 0.5) * 46 * (1 + u);
          add("air", x + jx * 3 - jy * (rnd() - 0.5) * 7, y + jy * 3 + jx * (rnd() - 0.5) * 7, jx * sp - jy * side, jy * sp + jx * side, 0.35 + rnd() * 0.6, null, 1);
        }
        if (rnd() < 0.25) {
          const sp = 30 + rnd() * 50, side = (rnd() - 0.5) * 30;
          add("debris", x, y, jx * sp - jy * side, jy * sp + jx * side, 1 + rnd(), ["#e8e4d0", "#c8ccd8", "#8a96a8"][rnd() * 3 | 0], 1);
        }
      } else if (a.what === "fire") {
        for (let k = 0; k < 3; k++) add("flame", x + (rnd() - 0.5) * 10, y + (rnd() - 0.5) * 4, (rnd() - 0.5) * 26, -18 - rnd() * 44, 0.3 + rnd() * 0.45, null, 2);
        if (rnd() < 0.6) add("ember", x, y, (rnd() - 0.5) * 50, -30 - rnd() * 40, 0.5 + rnd() * 0.5, null);
      } else if (a.what === "gun") {
        if (!a.on) {
          a.on = true;
          for (let k = 0; k < 6; k++) add("debris", x, y, (rnd() - 0.5) * 70, d * (25 + rnd() * 60), 1 + rnd() * 0.8, k & 1 ? "#8a96a8" : "#39424e", k < 2 ? 3 : 2);
          for (let k = 0; k < 12; k++) add("spark", x, y, (rnd() - 0.5) * 120, d * rnd() * 90, 0.2 + rnd() * 0.4, null);
        }
        if (rnd() < 0.5) add("smoke", x + (rnd() - 0.5) * 4, y, (rnd() - 0.5) * 8 - 6, d * (6 + rnd() * 10), 0.8 + rnd() * 0.9, null);
        if (rnd() < 0.2) add("spark", x, y, (rnd() - 0.5) * 60, d * rnd() * 50, 0.2, null);
      }
    }
    function leaks(s) {
      const aft = -1;
      for (const r of s.rooms) {
        if (!r) continue;
        const fire = r.fire > 0, vent = r.open > r.total * 0.03 && r.air > 0.15;
        if (!fire && !vent && !(r.hurt && !r.dead) && !(LEAK[r.type] && r.open > 0 && !r.dead)) continue;
        for (let k = fire ? 2 + Math.round(r.fire * 5) : 2; k > 0; k--) {
          const x = r.x0 + (rnd() * (r.x1 - r.x0 + 1) | 0), y = r.y0 + (rnd() * (r.y1 - r.y0 + 1) | 0), p = y * s.w + x;
          if (s.room[p] !== r.id || s.plate[p]) continue;
          const qx = ox + x, qy = oy + y;
          if (fire && s.inner[p]) add("flame", qx, qy, (rnd() - 0.5) * 7 + aft * 3, -3 - rnd() * 9, 0.3 + rnd() * 0.5 * (0.5 + r.fire), null, rnd() < r.fire ? 2 : 1);
          if (fire && rnd() < 0.1 + r.fire * 0.2) add("smoke", qx, qy, aft * (20 + rnd() * 14), -3 - rnd() * 6, 1.8 + rnd() * 2, null);
          if (LEAK[r.type] && !r.dead && s.inner[p] && rnd() < 0.25) add("drop", qx, qy, aft * (10 + rnd() * 12), (y > s.h / 2 ? 1 : -1) * (2 + rnd() * 9), 1.2 + rnd() * 1.4, LEAK[r.type][0], LEAK[r.type][1]);
          if (r.hurt && !r.dead && s.power && s.inner[p] && rnd() < 0.05) for (let q = 0; q < 3; q++) add("spark", qx, qy, (rnd() - 0.5) * 50, (rnd() - 0.5) * 50, 0.15 + rnd() * 0.25, null);
          if (vent && s.plate0[p]) {
            const a = Math.atan2(y - s.h / 2, x - s.w / 2) + (rnd() - 0.5), sp = 24 + rnd() * 40 * r.air;
            add("vent", qx, qy, Math.cos(a) * sp, Math.sin(a) * sp, 0.25 + rnd() * 0.35, null);
          }
        }
      }
    }
    function stepParts() {
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.t += DT;
        if (p.t >= p.life || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) {
          parts[i] = parts[parts.length - 1];
          parts.pop();
          continue;
        }
        p.x += p.vx * DT;
        p.y += p.vy * DT;
        if (p.k === "spark") {
          p.vx *= 0.94;
          p.vy *= 0.94;
        } else if (p.k === "air") {
          p.vx *= 0.95;
          p.vy *= 0.95;
        } else if (p.k === "ember") {
          p.vx *= 0.975;
          p.vy *= 0.975;
        } else if (p.k === "smoke") {
          p.vx *= 0.985;
          p.vy *= 0.985;
        }
      }
    }
    function step(s) {
      frame++;
      K = s && s.scale || 1;
      for (let i = pending.length - 1; i >= 0; i--) if ((pending[i].t -= DT) <= 0) {
        const f = pending[i].f;
        pending.splice(i, 1);
        emit(f);
      }
      for (let i = shots.length - 1; i >= 0; i--) {
        const q = shots[i];
        q.t += DT;
        if (q.k === "missile" && frame & 1) {
          const [x, y, z] = missileAt(q);
          add("smoke", x, y + z, (rnd() - 0.5) * 4, 6, 0.5, null);
        }
        if (q.t >= q.dur) {
          shots.splice(i, 1);
          if (q.arrive) q.arrive();
        }
      }
      if (s) {
        const at = (r) => [ox + r.x0 + rnd() * (r.x1 - r.x0), oy + r.y0 + rnd() * (r.y1 - r.y0)];
        for (const r of s.rooms) if (r && r.fire > 0 && !r.dead && rnd() < 0.025) {
          const [x, y] = at(r);
          emit({ k: "blast", x, y, ...cookOff(r.type) });
        }
        if (s.lost && (s.lostT = (s.lostT || 0) + DT) < 7 && rnd() < 0.07) {
          const r = s.rooms[rnd() * s.rooms.length | 0];
          if (r) {
            const [x, y] = at(r);
            emit({ k: "blast", recipe: "pop", x, y, R: rnd() < 0.3 ? 12 : 8, flav: rnd() < 0.5 ? "oil" : "fuel" });
          }
        }
        for (let i = acts.length - 1; i >= 0; i--) {
          const a = acts[i];
          a.t += DT;
          if (a.t >= a.life) {
            acts.splice(i, 1);
            continue;
          }
          act1(s, a);
        }
        leaks(s);
        for (const t of s.turrets) {
          if (t.gone) continue;
          const x = ox + t.x, y = oy + t.y, dy = t.side === "top" ? -1 : 1;
          if (t.stun > 0) {
            if (rnd() < 0.5) add("spark", x + (rnd() - 0.5) * 6, y + dy, (rnd() - 0.5) * 50, -rnd() * 40, 0.2 + rnd() * 0.2, null);
          }
          if (t.hp <= 0) {
            if (rnd() < 0.05) add("smoke", x + (rnd() - 0.5) * 4, y + dy, (rnd() - 0.5) * 4, -4 - rnd() * 5, 1 + rnd(), null);
          } else if (t.hp < t.hp0 * 0.5 && rnd() < 0.08) add("smoke", x + (rnd() - 0.5) * 4, y + dy, (rnd() - 0.5) * 4, -3 - rnd() * 5, 0.8 + rnd(), null);
        }
      }
      for (const c of chunks) {
        c.t += DT;
        c.x += c.vx * DT;
        c.y += c.vy * DT;
        c.rot += c.vr * DT;
        if (c.t < 5 && rnd() < 0.2) add(rnd() < 0.5 ? "ember" : "smoke", c.x + rnd() * c.w, c.y + rnd() * c.h, -c.vx * 0.5 + (rnd() - 0.5) * 6, -c.vy * 0.5 + (rnd() - 0.5) * 6, 0.8 + rnd(), null);
      }
      if (chunks.length && (chunks[0].t > 40 || Math.abs(chunks[0].x - W / 2) > W)) chunks.shift();
      stepParts();
      for (let i = booms.length - 1; i >= 0; i--) if ((booms[i].t += DT) >= booms[i].life) booms.splice(i, 1);
      for (let i = rings.length - 1; i >= 0; i--) if ((rings[i].t += DT) >= rings[i].life) rings.splice(i, 1);
      for (let i = rays.length - 1; i >= 0; i--) if ((rays[i].t += DT) >= rays[i].life) rays.splice(i, 1);
      for (let i = stars.length - 1; i >= 0; i--) if (++stars[i].t > 4) stars.splice(i, 1);
      for (let i = calls.length - 1; i >= 0; i--) if ((calls[i].t += DT) >= calls[i].life) calls.splice(i, 1);
      if (flash > 0) flash--;
      kit.step();
      kit.warm(1500);
    }
    const missileAt = (p) => {
      const u = p.t / p.dur, gx = W / 2 + (p.side ? 30 : -30), gy = H + 12, e = 1 - (1 - u) ** 2;
      return [Math.round(gx + (p.x - gx) * e), Math.round(gy + (p.y - gy) * e - Math.sin(u * 3.14) * 16), Math.max(1, Math.round(6 * (1 - e)))];
    };
    function shipPic(s) {
      let k = pics.get(s);
      if (!k) {
        const cv = canvasOf(s.w, s.h), cx = cv.getContext("2d");
        k = { cv, cx, im: cx.createImageData(s.w, s.h) };
        pics.set(s, k);
        s.dirty[0] = 0;
        s.dirty[1] = 0;
        s.dirty[2] = s.w;
        s.dirty[3] = s.h;
      }
      const d = s.dirty;
      if (d[2] > d[0]) {
        for (let y = d[1]; y < d[3]; y++) {
          const a = (y * s.w + d[0]) * 4;
          k.im.data.set(s.img.subarray(a, (y * s.w + d[2]) * 4), a);
        }
        k.cx.putImageData(k.im, 0, 0, d[0], d[1], d[2] - d[0], d[3] - d[1]);
        d[0] = d[2] = 0;
      }
      return k.cv;
    }
    function plumes(ctx, s) {
      if (!canMove(s)) return;
      const rough = roomsOf(s, "engine").some((r) => r.hurt);
      if (rough && ((frame >> 2) % 5 === 0 || rnd() < 0.2)) return;
      const run = rough ? 0.7 : 1;
      for (const b of s.bells) {
        if (!s.inner[b.y * s.w + b.x + 2]) continue;
        const len = Math.round((b.r * 3 + (frame >> 1) % 3 * 2 * K + rnd() * 3 * K) * run), x1 = ox + b.x - 1, cy = oy + b.y;
        for (let i = 0; i < len; i++) {
          const u = i / len, hw = Math.round((b.r - 1) * (1 - u * u)), x = x1 - i;
          for (let j = -hw; j <= hw; j++) {
            const q = Math.abs(j) / (hw + 1) + u * 0.9 + (dith3(x, cy + j + frame) - 0.5) * 0.5;
            if (q > 1.25) continue;
            ctx.fillStyle = q < 0.3 ? "#f4feff" : q < 0.6 ? "#9eeaff" : q < 0.9 ? "#3ab4f0" : "#1c5cb0";
            ctx.fillRect(x, cy + j, 1, 1);
          }
        }
      }
    }
    function turrets(ctx, s) {
      const H6 = s.fac.hull, blink = frame >> 2 & 1;
      for (const t of s.turrets) {
        if (t.gone || t.hide) continue;
        const up = t.side === "top", dy = up ? -1 : 1, live = t.hp > 0, kind = t.kind, len = kind === "cannon" ? 8 : kind === "beam" ? 6 : 5, ready = live && canFire(s, t), py = dy * 2;
        let st = gunSt.get(t);
        if (!st) gunSt.set(t, st = { ang: up ? -0.6 : 0.6, ph: t.x * 0.37 % 6.28 });
        const want = (up ? -0.6 : 0.6) + Math.sin(frame / 60 * 0.3 + st.ph) * 0.3;
        if (live) {
          const d = want - st.ang;
          st.ang += d > 0.035 ? 0.035 : d < -0.035 ? -0.035 : d;
        }
        const ca = Math.cos(st.ang), sa = Math.sin(st.ang);
        ctx.save();
        ctx.translate(ox + t.x, oy + t.y);
        if (K !== 1) ctx.scale(K, K);
        const A3 = s.fac.accent, dot = (i, j, col) => {
          ctx.fillStyle = col;
          ctx.fillRect(Math.round(ca * i - sa * j), Math.round(py + sa * i + ca * j), 1, 1);
        };
        const bar = (i0, i1, j0, j1, lit, mid, dark) => {
          for (let i = i0; i <= i1; i += 0.5) for (let j = j0 - 1; j <= j1 + 1; j += 0.5) dot(i, j, H6[0]);
          for (let i = i0; i <= i1; i += 0.5) for (let j = j0; j <= j1; j += 0.5) dot(i, j, (up ? j <= j0 : j >= j1) ? lit : j0 === j1 ? lit : (up ? j >= j1 : j <= j0) ? dark : mid);
        };
        if (live && kind === "cannon") {
          bar(2, 10, -1, -1, H6[5], H6[4], H6[2]);
          bar(2, 10, 1, 1, H6[4], H6[3], H6[2]);
          bar(9, 10, -2, 2, H6[5], H6[3], H6[1]);
          dot(11, -1, "#06070c");
          dot(11, 1, "#06070c");
          bar(3, 4, -2, 2, H6[4], H6[3], H6[1]);
        } else if (live && kind === "beam") {
          bar(2, 7, -1, 1, A3[2], A3[1], A3[0]);
          for (const i of [3, 5]) for (let j = -2; j <= 2; j++) dot(i, j, j === (up ? -2 : 2) ? H6[5] : H6[2]);
          const on = ready && s.power;
          dot(8, -1, on ? "#bff4ff" : H6[2]);
          dot(8, 0, on ? "#ffffff" : H6[3]);
          dot(8, 1, on ? "#7fe0ff" : H6[1]);
          if (on && blink) dot(9, 0, "#7fe0ff");
          dot(8, -2, H6[0]);
          dot(8, 2, H6[0]);
        } else if (live) {
          bar(1, 7, -2, 2, H6[5], H6[3], H6[1]);
          for (const j of [-1.5, 0, 1.5]) {
            dot(8, j, "#06070c");
            dot(7.5, j, ready ? "#e04a30" : H6[1]);
          }
          for (let i = 2; i <= 6; i += 2) dot(i, up ? -2 : 2, A3[1]);
        }
        const R = (x, a, w2, h2, col) => {
          ctx.fillStyle = col;
          ctx.fillRect(x, up ? -a - h2 + 1 : a, w2, h2);
        }, body = live ? H6[3] : H6[1];
        R(-6, 0, 13, 2, H6[0]);
        R(-5, 0, 11, 1, live ? H6[2] : H6[1]);
        R(-5, 1, 11, 1, live ? H6[4] : H6[2]);
        R(-4, 1, 9, 5, H6[0]);
        R(-3, 2, 7, 3, body);
        R(-3, up ? 4 : 2, 7, 1, live ? H6[5] : H6[2]);
        R(-3, up ? 2 : 4, 7, 1, live ? H6[2] : H6[1]);
        R(2, 2, 1, 3, live ? H6[2] : H6[1]);
        R(-2, 3, 2, 1, live ? A3[1] : H6[1]);
        if (!live) {
          R(-1, 2, 3, 2, "#0a0a0e");
          ctx.fillStyle = H6[1];
          ctx.fillRect(1, py, 4, 1);
          ctx.fillRect(5, py + 1, 2, 1);
          ctx.fillRect(7, py + 2, 1, 1);
        } else {
          R(0, 3, 1, 1, ready ? s.power ? "#5fe08a" : blink ? "#ff5a48" : H6[0] : H6[0]);
        }
        ctx.restore();
      }
    }
    function drawParts(ctx) {
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i], u = p.t / p.life, x = Math.round(p.x), y = Math.round(p.y);
        if (p.k === "spark") {
          ctx.fillStyle = u < 0.25 ? "#ffffff" : u < 0.55 ? "#ffe27a" : u < 0.8 ? "#ffb030" : "#b8361a";
          ctx.fillRect(x, y, 1, 1);
        } else if (p.k === "debris") {
          if (u > 0.8 && x + y + frame & 1) continue;
          ctx.fillStyle = p.col;
          ctx.fillRect(x, y, p.size, p.size);
        } else if (p.k === "flame") {
          ctx.fillStyle = FIRE[Math.min(5, u * 6 | 0)];
          const z = u < 0.5 ? p.size : 1;
          ctx.fillRect(x, y, z, z);
        } else if (p.k === "drop") {
          ctx.fillStyle = u < 0.5 ? p.col : p.size;
          if (u < 0.8 || x + frame & 1) ctx.fillRect(x, y, 1, 1);
        } else if (p.k === "air") {
          ctx.fillStyle = u < 0.3 ? "#ffffff" : u < 0.65 ? "#bfe8ff" : "#5f8fb8";
          if (u < 0.7 || x + y + frame & 1) ctx.fillRect(x, y, u < 0.2 ? 2 : 1, 1);
        } else if (p.k === "ember") {
          if ((frame + i & 3) === 0) continue;
          ctx.fillStyle = u < 0.3 ? "#ffe27a" : u < 0.7 ? "#ffb030" : "#b8361a";
          ctx.fillRect(x, y, 1, 1);
        } else if (p.k === "crew") {
          const turn = (p.t * 1.5 + p.size | 0) & 3;
          if (u > 0.85 && frame & 2) continue;
          ctx.fillStyle = p.col;
          if (turn & 1) ctx.fillRect(x, y, 2, 1);
          else ctx.fillRect(x, y, 1, 2);
          ctx.fillStyle = "#7fe0ff";
          ctx.fillRect(x + (turn === 3 ? 1 : 0), y + (turn === 2 ? 1 : 0), 1, 1);
        } else if (p.k === "vent") {
          ctx.fillStyle = u < 0.4 ? "#eaf6ff" : u < 0.7 ? "#9ab8d4" : "#4a6484";
          ctx.fillRect(x, y, 1, 1);
        } else {
          const z = 1 + (u * 4 | 0);
          ctx.fillStyle = u < 0.3 ? "#3a3438" : u < 0.65 ? "#26242a" : "#17161c";
          for (let a = 0; a < z; a++) for (let b = 0; b < z; b++) if (dith3(x + a, y + b) > u * 0.9) ctx.fillRect(x + a, y + b, 1, 1);
        }
      }
    }
    function chunkPic(c) {
      if (!c.rf) {
        c.rf = {};
        c.N = Math.max(c.w, c.h) > 24 ? 32 : 16;
      }
      const i = rotIdx(c.rot || 0, c.N);
      let f = c.rf[i];
      if (f) return f;
      const { D, map } = rotMap(c.w, c.h, c.N, i);
      f = canvasOf(D, D);
      const cx = f.getContext("2d"), im = cx.createImageData(D, D), d = im.data, src = c.img;
      for (let q = 0; q < map.length; q++) {
        const m = map[q] * 4;
        if (m < 0 || !src[m + 3]) continue;
        const o4 = q * 4;
        d[o4] = src[m];
        d[o4 + 1] = src[m + 1];
        d[o4 + 2] = src[m + 2];
        d[o4 + 3] = 255;
      }
      cx.putImageData(im, 0, 0);
      c.rf[i] = f;
      return f;
    }
    function explosions(ctx) {
      for (const b of booms) {
        const u = b.t / b.life, R = Math.max(1, b.r * (1 - (1 - u) ** 3)), cx = Math.round(b.x), cy = Math.round(b.y), Ri = Math.ceil(R), S = Ri * 2 + 1, lv = FB.length >= S * S ? FB : FB = new Int8Array(S * S * 2);
        for (let y = -Ri; y <= Ri; y++) for (let x = -Ri; x <= Ri; x++) {
          const d = Math.hypot(x, y) / R, k = d > 1 ? 9 : u * 7.5 - 1.2 + (1 - d) * (u > 0.45 ? 2.6 : -1.5) + d * 1.6 + (dith3(cx + x, cy + y) - 0.5) * 1.6;
          lv[(y + Ri) * S + x + Ri] = k >= 6.5 ? -1 : k < 0 ? 0 : k | 0;
        }
        for (let c = 0; c < 7; c++) {
          ctx.fillStyle = FIRE[c];
          for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
            if (lv[y * S + x] !== c) continue;
            let e = x;
            while (e + 1 < S && lv[y * S + e + 1] === c) e++;
            ctx.fillRect(cx - Ri + x, cy - Ri + y, e - x + 1, 1);
            x = e;
          }
        }
      }
    }
    function shocks(ctx) {
      for (const q of rings) {
        if (q.t < 0) continue;
        const u = q.t / q.life, R = q.r * (1 - (1 - u) ** 2), n = Math.max(12, Math.ceil(R * 6.3)), cx = Math.round(q.x), cy = Math.round(q.y);
        ctx.fillStyle = u < 0.25 ? "#ffffff" : u < 0.5 ? "#ffe27a" : u < 0.75 ? "#f0701e" : "#7a2a1a";
        for (let k = 0; k < n; k++) {
          const a = k / n * TAU, x = Math.round(cx + Math.cos(a) * R), y = Math.round(cy + Math.sin(a) * R * 0.8);
          if (dith3(x, y) > u * 1.1 - 0.1) ctx.fillRect(x, y, 1, 1);
        }
      }
      for (const q of rays) {
        const u = q.t / q.life, a0 = q.len * u * 0.7, a1 = q.len * Math.min(1, u * 2.4);
        line(ctx, q.x + Math.cos(q.a) * a0, q.y + Math.sin(q.a) * a0, q.x + Math.cos(q.a) * a1, q.y + Math.sin(q.a) * a1, u < 0.4 ? "#fffbe0" : u < 0.7 ? "#ffb030" : "#b8361a", u < 0.4 ? 2 : 1, 1);
      }
      for (const q of stars) {
        const x = Math.round(q.x), y = Math.round(q.y), z = q.t < 2 ? q.z : 1;
        ctx.fillStyle = q.t < 3 ? "#ffffff" : "#ffe27a";
        ctx.fillRect(x - z, y, z * 2 + 1, 1);
        ctx.fillRect(x, y - z, 1, z * 2 + 1);
      }
      if (flash > 0) {
        ctx.fillStyle = "#fffbe0";
        if (flash > 2) ctx.fillRect(0, 0, W, H);
        else for (let y = 0; y < H; y += 2) ctx.fillRect(0, y + (flash & 1), W, 1);
      }
    }
    function arcs(ctx, s) {
      for (const a of acts) if (a.what === "dark" && (frame >> 1 & 1 || a.t < 0.3)) for (let n = 0; n < 2; n++) {
        let x = ox + rnd() * s.w, y = oy + s.h * (0.3 + rnd() * 0.4);
        for (let k = 0; k < 5; k++) {
          const nx = x + (rnd() - 0.5) * 26, ny = y + (rnd() - 0.5) * 16;
          line(ctx, x, y, nx, ny, k & 1 ? "#ffffff" : "#9ad8ff");
          x = nx;
          y = ny;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3);
      }
    }
    function ours(ctx) {
      for (const p of shots) {
        const u = p.t / p.dur;
        if (p.k === "slug") {
          const gx = W / 2 + (p.side ? 30 : -30), gy = H + 12, a = Math.max(0, u - 0.3), w = Math.max(1, Math.round(3 * (1 - u)));
          line(ctx, gx + (p.x - gx) * a, gy + (p.y - gy) * a, gx + (p.x - gx) * u, gy + (p.y - gy) * u, "#ffb030", w + 1, w);
          line(ctx, gx + (p.x - gx) * (u - 0.08), gy + (p.y - gy) * (u - 0.08), gx + (p.x - gx) * u, gy + (p.y - gy) * u, "#fffbe0", w, w);
        } else {
          const [x, y, z] = missileAt(p);
          ctx.fillStyle = "#d8dce8";
          ctx.fillRect(x - (z >> 1), y - (z >> 1), z, z);
          ctx.fillStyle = frame & 2 ? "#ffe27a" : "#ff8a3a";
          ctx.fillRect(x - (z >> 1), y + (z >> 1) + 1, z, Math.max(1, z >> 1));
        }
      }
      if (beam) {
        const [x, y] = beam, f = frame & 1, nx = W / 2, ny = H + 12;
        line(ctx, nx, ny, x, y, "#1c8adc", 7, 3);
        line(ctx, nx, ny, x, y, f ? "#7fe0ff" : "#3ad0ff", 4, 1);
        line(ctx, nx, ny, x, y, "#f4feff", 2, 1);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(Math.round(x) - 1 - f, Math.round(y) - 1 - f, 3 + f * 2, 3 + f * 2);
      }
    }
    function draw(ctx, s) {
      for (const c of chunks) {
        const f = chunkPic(c), D = f.width;
        ctx.drawImage(f, Math.round(c.x + c.w / 2 - D / 2), Math.round(c.y + c.h / 2 - D / 2));
      }
      if (s) {
        K = s.scale || 1;
        plumes(ctx, s);
        ctx.drawImage(shipPic(s), ox, oy);
        turrets(ctx, s);
      }
      drawParts(ctx);
      if (s) arcs(ctx, s);
      explosions(ctx);
      kit.draw(ctx, "in");
      shocks(ctx);
      ours(ctx);
    }
    return {
      /** The scene is W x H pixels and the ship's top left is at (x, y) in it. */
      view(w, h, x, y) {
        W = w;
        H = h;
        ox = Math.round(x);
        oy = Math.round(y);
      },
      step,
      draw,
      landed,
      happened,
      shoot,
      beam: beamOn,
      emit,
      debris,
      call,
      /** Start over (a new ship): nothing left in the air. */
      clear() {
        parts = [];
        booms = [];
        rings = [];
        rays = [];
        stars = [];
        pending = [];
        acts = [];
        chunks = [];
        calls = [];
        shots = [];
        flash = 0;
        slugN = 0;
        popAt = -99;
        beam = null;
        kit.clear();
      },
      /** The call-outs alive now, for the host to letter: [{ text, x, y, col, t, life }] in scene pixels. */
      get calls() {
        return calls;
      },
      get count() {
        return parts.length + booms.length + rings.length + rays.length + chunks.length + shots.length + kit.count + kit.smoke;
      }
    };
  }

  // src/model.js
  function modelOf(s, address) {
    const m = (s.w - s.bell) / s.len, rooms = s.rooms.filter(Boolean), tops = [...new Set(rooms.map((r) => r.y0))].sort((a, b) => a - b);
    const level = (r) => tops.indexOf(r.y0), fix = (v) => Math.round(v * 100) / 100;
    const out = rooms.map((r) => ({ id: "room-" + r.id, kind: r.type, level: level(r), x: fix(Math.max(0, r.x0 - s.bell) / m), y: 0, w: fix((r.x1 - Math.max(r.x0, s.bell) + 1) / m), h: fix((r.y1 - r.y0 + 1) / m) }));
    const links = [], lifts = [];
    for (const a of rooms) for (const b of rooms) if (a.id < b.id && a.y0 === b.y0 && (a.x1 + 1 === b.x0 || b.x1 + 1 === a.x0)) links.push(["room-" + a.id, "room-" + b.id]);
    if (tops.length > 1) {
      const up = rooms.filter((r) => r.y0 === tops[0]).sort((a, b) => a.x0 - b.x0), mid = up[up.length >> 1];
      lifts.push({ id: "lift-1", levels: tops.map((_, i) => i), x: fix(Math.max(0, mid.x0 - s.bell) / m) });
    }
    return { kind: "ship", id: s.typeId || s.name, name: s.name, seed: s.seed >>> 0, ...address ? { address } : null, size: { w: fix(s.len), h: fix(s.h / m) }, levels: tops.map((_, i) => ({ id: i, name: "Deck " + (i + 1) })), rooms: out, links, lifts, fixtures: [] };
  }
  var roomAs = (kind) => BIG_ROOMS[kind] ? BIG_ROOMS[kind].as : kind;
  function small(s, n = 3) {
    const W = Math.ceil(s.w / n), H = Math.ceil(s.h / n), img = new Uint8ClampedArray(W * H * 4);
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      const seen = /* @__PURE__ */ new Map();
      let full = 0, lit = -1, tot = 0;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const x = X * n + i, y = Y * n + j;
        if (x >= s.w || y >= s.h) continue;
        tot++;
        const p = y * s.w + x, q2 = p * 4;
        if (!s.img[q2 + 3]) continue;
        full++;
        if (s.flag[p] && !s.hot[p] && lit < 0) lit = q2;
        const key = s.img[q2] >> 3 << 10 | s.img[q2 + 1] >> 3 << 5 | s.img[q2 + 2] >> 3;
        const e = seen.get(key);
        if (e) e[0]++;
        else seen.set(key, [1, q2]);
      }
      if (full * 2 < tot) continue;
      let best = null;
      for (const e of seen.values()) if (!best || e[0] > best[0]) best = e;
      const q = lit >= 0 ? lit : best[1], o = (Y * W + X) * 4;
      img[o] = s.img[q];
      img[o + 1] = s.img[q + 1];
      img[o + 2] = s.img[q + 2];
      img[o + 3] = 255;
    }
    return { w: W, h: H, img, n };
  }

  // src/cockpits.js
  var COCKPITS2 = Object.fromEntries(SHIP_COCKPITS.map((id) => [id, COCKPITS[id]]).map(([id, c]) => [id, { name: c.name, type: upper(c.type), trim: c.trim, hull: c.hull, len: c.len, family: c.family, glass: c.glass, door: c.door, ink: c.ink, role: c.role, maker: c.maker, field: c.field.slice() }]));
  return __toCommonJS(index_exports);
})();
