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
    CAPITAL_HULLS: () => CAPITAL_HULLS,
    COCKPIT: () => COCKPIT,
    COCKPITS: () => COCKPITS2,
    COCKPIT_CUTS: () => COCKPIT_CUTS,
    COCKPIT_PAINT: () => COCKPIT_PAINT,
    CUTS: () => CUTS,
    DESTROYED_AT: () => DESTROYED_AT,
    FACTIONS: () => FACTIONS2,
    FACTION_ALIAS: () => FACTION_ALIAS2,
    FIRE_CHANCE: () => FIRE_CHANCE,
    FIXTURES: () => FIXTURES,
    GLASS: () => GLASS2,
    GLOW: () => GLOW,
    GROUND: () => GROUND,
    GUN_HIT: () => GUN_HIT,
    HITS: () => HITS,
    HULLS: () => HULLS,
    HULL_OF: () => HULL_OF,
    LIVERIES: () => LIVERIES2,
    MAPS: () => MAPS,
    MAX_BLASTS: () => MAX_BLASTS,
    OUTLINE_STEP: () => OUTLINE_STEP,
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
    VEHICLE_VIEWS: () => VEHICLE_VIEWS,
    WEAR: () => WEAR,
    addressOf: () => addressOf,
    anyWorks: () => anyWorks,
    blast: () => blast,
    blowRoom: () => blowRoom,
    breach: () => breach,
    buildCapital: () => buildCapital,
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
    glassState: () => glassState,
    glowImage: () => glowImage,
    hitTurrets: () => hitTurrets,
    hullLeft: () => hullLeft,
    ignite: () => ignite,
    land: () => land,
    layoutFrom: () => layoutFrom,
    layoutOf: () => layoutOf,
    makeView: () => makeView,
    modelOf: () => modelOf,
    modulesOf: () => modulesOf,
    mulberry: () => mulberry2,
    paint: () => paint,
    paintId: () => paintId,
    paneStage: () => paneStage,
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
    s.hull = new Uint8Array(s.w * s.h);
    for (let p = 0; p < s.hull.length; p++) s.hull[p] = !part || part[p] === 1 ? 1 : 0;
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
  var VERSION = 23;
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
  var GLASS_GRADES = {
    plain: { name: "Plain", hold: 0.6, plate: 1, takes: { shot: 1, beam: 1, blast: 1, ram: 1, knock: 1 }, about: "One clear sheet, as in a car. Cheap to replace, and it will need replacing." },
    laminated: { name: "Laminated", hold: 1, plate: 2, takes: { shot: 1, beam: 1, blast: 1, ram: 1, knock: 1 }, about: "Two sheets with a film between. It crazes before it goes, so there is a warning." },
    armoured: { name: "Armoured", hold: 2.2, plate: 4, takes: { shot: 0.8, beam: 0.8, blast: 1, ram: 0.8, knock: 0 }, about: "Thick layered glass in a steel lip. Knocks do nothing; it takes a real fight to open." },
    bulletproof: { name: "Bulletproof", hold: 3.5, plate: 8, takes: { shot: 0, beam: 0.25, blast: 1, ram: 0.5, knock: 0 }, about: "No round gets through, however many land. Warheads can still bring it down, one after another." }
  };
  var GLASS_STAGES = ["whole", "cracked", "crazed", "gone"];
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
    cockpit1: { craft: "ship", name: "PC-17", type: "Patrol Craft", trim: "civilian", hull: "civix", len: 17.7, decks: 1, family: "round", glass: "bubble", door: "plug", ink: "#ffb030", role: "war", maker: "settlers", grade: "laminated", field: ["settlers", "independent"] },
    cockpit6: { craft: "ship", name: "DE-32", type: "Destroyer Escort", trim: "utility", hull: "takoma", len: 32.3, decks: 2, family: "straight", glass: "bomber", door: "blast", ink: "#3cdc64", role: "war", maker: "nomads", grade: "armoured", field: ["nomads", "settlers"] },
    cockpit4: { craft: "ship", name: "FF-37", type: "Frigate", trim: "military", hull: "silvrado", len: 37.4, decks: 2, family: "round", glass: "bands", door: "iris", ink: "#ff5040", role: "war", maker: "pirates", grade: "bulletproof", field: ["pirates", "cult"] },
    cockpit5: { craft: "ship", name: "PG-27", type: "Patrol Gunboat", trim: "luxury", hull: "aurum", len: 27.4, decks: 1, family: "straight", glass: "raked", door: "double", ink: "#ffd890", role: "war", maker: "corp", grade: "armoured", field: ["corp", "independent"] },
    car: { craft: "car", name: "HC-5", type: "Hardtop Cruiser", trim: "civilian", hull: "hardtop", len: 5.4, decks: 1, family: "round", glass: "wrap", door: "hinged", ink: "#22b0a4", role: "trade", maker: "settlers", grade: "plain", field: ["settlers", "independent"] }
  };
  var SHIP_TYPES = {
    shuttle: { name: "Shuttle", len: 8, decks: 1, role: "trade", maker: "settlers", grade: "plain", field: ["settlers", "independent"] },
    courier: { name: "Courier", len: 10, decks: 1, role: "trade", maker: "nomads", grade: "plain", field: ["nomads", "independent"] },
    tug: { name: "Tug", len: 13, decks: 1, role: "trade", maker: "pirates", grade: "laminated", field: ["pirates", "nomads"] },
    fighter: { name: "Fighter", len: 15, decks: 1, role: "war", maker: "pirates", grade: "laminated", field: ["pirates", "cult", "corp"] },
    cutter: { name: "Cutter", len: 15, decks: 1, role: "law", maker: "corp", grade: "armoured", field: ["corp"], livery: "police" },
    interceptor: { name: "Interceptor", len: 19, decks: 1, role: "law", maker: "corp", grade: "laminated", field: ["corp"], livery: "police" },
    hauler: { name: "Hauler", len: 20, decks: 1, role: "trade", maker: "pirates", grade: "laminated", field: ["pirates", "nomads", "settlers"] },
    gunship: { name: "Gunship", len: 21, decks: 1, role: "war", maker: "pirates", grade: "bulletproof", field: ["pirates", "corp", "cult"] },
    freighter: { name: "Freighter", len: 26, decks: 2, role: "trade", maker: "nomads", grade: "laminated", field: ["nomads", "settlers"] },
    corvette: { name: "Corvette", len: 27, decks: 2, role: "war", maker: "corp", grade: "armoured", field: ["corp", "cult"] },
    destroyer: { name: "Destroyer", len: 30, decks: 2, role: "war", maker: "corp", grade: "armoured", field: ["corp", "cult"] },
    tanker: { name: "Tanker", len: 30, decks: 2, role: "trade", maker: "nomads", grade: "laminated", field: ["nomads", "corp"] },
    bulker: { name: "Bulker", len: 33, decks: 2, role: "trade", maker: "settlers", grade: "laminated", field: ["settlers", "nomads"] },
    frigate: { name: "Frigate", len: 35, decks: 3, role: "war", maker: "corp", grade: "armoured", field: ["corp", "cult"] },
    cruiser: { name: "Cruiser", len: 42, decks: 3, role: "war", maker: "cult", grade: "bulletproof", field: ["cult", "corp"] }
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
    const rgb5 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const mix3 = (a, b, t) => "#" + rgb5(a).map((v, i) => Math.round(v + (rgb5(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
    const p = SHIP_PAINT[id], tint = TYPE_COCKPITS[type].tint, walls = SHIP_PAINT[LIVERIES[id] ? LIVERIES[id].base : id].plating;
    const d = walls.map((c) => tint ? mix3(c, mix3(tint[0], "#000000", 0.6), tint[1] * 0.4) : c);
    return {
      hull: [mix3(d[0], "#000000", 0.45), d[0], mix3(d[0], d[1], 0.5), d[1], mix3(d[1], d[2], 0.5), d[2], mix3(d[2], d[3], 0.6)],
      frame: tint ? p.plating.map((c) => mix3(c, tint[0], tint[1])) : [...p.plating],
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
  var PLACE_KINDS = ["region", "station", "planet", "deck", "ship"];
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
    // the worlds the sides call home (HOMEWORLDS): each is its side's, and has a town like any other world
    hearth: { name: "Hearth", kind: "planet", in: null, system: "milenine", owner: "settlers", about: "The Settlers' home world: fields to the horizon, and the First Arks standing in them." },
    principal: { name: "Principal", kind: "planet", in: null, system: "milenine", owner: "corp", about: "The Corp's home world: one city on a bare rock, every light on and every light metered." },
    windfall: { name: "Windfall", kind: "planet", in: null, system: "stormlight", owner: "pirates", about: "The Pirates' home world: a city built of prize hulks on a plain of ash." },
    vigil: { name: "Vigil", kind: "planet", in: null, system: "stormlight", owner: "cult", about: "The Cult's home world: a dark fen moon, where pilgrims wait to be called." },
    cairn: { name: "Cairn", kind: "planet", in: null, system: "gravel", owner: "nomads", about: "The Nomads' one address: a well and a landing mark on a dry plain. The caravan waters here and does not stay." },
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
    greenwater: { name: "Greenwater", kind: "deck", in: "verdance", owner: null, about: "A water works in the fens of Verdance." },
    // the big ships that are places of their own
    kestrel: { name: "HSC-07 Kestrel", kind: "ship", in: null, system: "ochre", over: "dust", owner: null, about: "A drop carrier, at home over Dust, her walkers in the hangar. She sails to wherever the drop is." }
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
  function wildlifeOf(key) {
    const id = typeof key === "number" ? Object.keys(WILDLIFE).find((k) => WILDLIFE[k].level === key) : String(key || "").toLowerCase();
    return id && Object.prototype.hasOwnProperty.call(WILDLIFE, id) ? { id, ...WILDLIFE[id] } : null;
  }
  var WORLDS = {
    dust: { type: "desert", air: "dust", hour: 15, set: "dust", tech: 1, settlement: "settlement", wildlife: "sparse" },
    frost: { type: "ice", air: "snow", hour: 18.6, set: "frost", tech: 2, settlement: "village", wildlife: "barren" },
    tide: { type: "water", air: "rain", hour: 11, set: "tide", tech: 2, settlement: "city", wildlife: "patchy" },
    cinder: { type: "volcanic", air: "embers", hour: 19.5, set: "cinder", tech: 2, settlement: "town", wildlife: "barren" },
    verdance: { type: "jungle", air: "spores", hour: 9, set: "verdance", tech: 2, settlement: "village", wildlife: "teeming" },
    hearth: { type: "temperate", air: "rain", hour: 9.5, set: "verdance", tech: 2, settlement: "town", wildlife: "lush" },
    principal: { type: "rocky", air: "none", hour: 21, set: "frost", tech: 3, settlement: "megacity", wildlife: "barren" },
    windfall: { type: "ash", air: "embers", hour: 17.5, set: "cinder", tech: 1, settlement: "city", wildlife: "sparse" },
    vigil: { type: "swamp", air: "spores", hour: 4.5, set: "verdance", tech: 1, settlement: "village", wildlife: "teeming" },
    cairn: { type: "savanna", air: "dust", hour: 6.5, set: "dust", tech: 1, settlement: "settlement", wildlife: "patchy" }
  };
  var HOMEWORLDS = { settlers: "hearth", corp: "principal", pirates: "windfall", cult: "vigil", nomads: "cairn", independent: "freeport" };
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
  function gradeOf(key) {
    const at = (t) => own(t, key) ? t[key] : null, c = at(COCKPITS) || at(SHIP_TYPES) || at(CAPITALS) || at(VEHICLES);
    return c ? c.grade || (c.ship ? gradeOf(c.ship) : "laminated") : "laminated";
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
  function universeOf(key) {
    const sys = own(SYSTEMS, key) ? key : own(GALAXIES, key) ? null : systemOf(key);
    const gal = sys ? SYSTEMS[sys].galaxy : own(GALAXIES, key) ? key : null;
    return gal ? GALAXIES[gal].universe : null;
  }
  var VEHICLES = {
    buggy: { name: "Buggy", len: 2.9, ground: true, drive: { 1: "wheels", 2: "hover", 3: "hover" }, ship: null, grade: "plain", paint: "civil" },
    groundcar: { name: "Ground Car", len: 3.6, ground: true, drive: { 1: "wheels", 2: "hover", 3: "hover" }, ship: null, grade: "plain", paint: "civil" },
    van: { name: "Van", len: 4.4, ground: true, drive: { 1: "wheels", 2: "hover", 3: "hover" }, ship: null, grade: "plain", paint: "civil" },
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
      grade: "bulletproof",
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
    market: { name: "Market", fixtures: ["stall"], deck: null, open: true },
    repair: { name: "Repair Shop", fixtures: [], deck: null, open: true },
    cantina: { name: "Cantina", fixtures: ["trophies"], deck: "cantina", open: true },
    clonelab: { name: "Clone Lab", fixtures: ["clonetank", "mirror"], deck: null, open: true },
    spaceport: { name: "Spaceport", fixtures: [], deck: "hangar", open: true },
    arena: { name: "Arena", fixtures: [], deck: null, open: true },
    bountyboard: { name: "Bounty Office", fixtures: ["board"], deck: null, open: true },
    hairsalon: { name: "Hair Salon", fixtures: ["barberchair", "mirror"], deck: null, open: true },
    accessories: { name: "Clothes Shop", fixtures: ["rack", "mirror"], deck: null, open: true },
    casino: { name: "Casino", fixtures: [], deck: null, open: true },
    droneparlour: { name: "Drone Parlour", fixtures: ["pod", "dronebay"], deck: null, open: true },
    recruiting: { name: "Recruiting Office", fixtures: ["desk"], deck: null, open: true },
    school: { name: "Training School", fixtures: ["trainer"], deck: null, open: true }
  };
  var fixturesIn = (trade) => own(BUILDINGS, trade) ? [...BUILDINGS[trade].fixtures, ...Object.keys(FIXTURES).filter((f) => FIXTURES[f].common)] : [];
  var PARKED = { hangar: SHIP_IDS, shipbreakers: ["courier"] };
  var MAPS = {
    "hardstep/dust": { game: "hardstep", place: "dust", at: "hardstep-dust", sure: true },
    "hardstep/frost": { game: "hardstep", place: "frost", at: "hardstep-frost", sure: true },
    "hardstep/night": { game: "hardstep", place: "dust", at: "hardstep-night", hour: 23, sure: true }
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
    const cap = own(CAPITALS, a.place) ? CAPITALS[a.place] : null;
    if (a.thing == null) {
      if (cap) out.rec = cap;
      return out;
    }
    const t = a.thing, room2 = cap && cap.rooms.find((r) => r[0] === t);
    if (room2) {
      out.kind = "room";
      out.rec = { id: room2[0], kind: room2[1], deck: room2[2], ...BIG_ROOMS[room2[1]] };
    } else if (Object.keys(MAPS).some((id) => MAPS[id].place === a.place && MAPS[id].at === t)) {
      const id = Object.keys(MAPS).find((k) => MAPS[k].place === a.place && MAPS[k].at === t);
      out.kind = "map";
      out.rec = { id, ...MAPS[id] };
    } else if (own(BUILDINGS, t)) {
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
  var VIEWS = { street: "canopy-down", space: "canopy-down", deck: "deckfire", aboard: "hardstep", ground: "hardstep" };
  var DOOR_KINDS = {
    enter: { name: "Enter", views: ["street", "deck"], about: "A building's door on the street, into the deck that is its inside." },
    board: { name: "Board", views: ["deck", "space"], about: "A ship parked in a spaceport, out into the space over the place." },
    dock: { name: "Dock", views: ["space", "aboard"], about: "Alongside a big ship, where she stands today, in through her airlock." },
    drop: { name: "Drop", views: ["aboard", "ground"], about: "From a carrier's hangar, down onto a map of the world she stands over." }
  };
  var BERTH_KINDS = ["planet", "station"];
  function stationsOf(capital) {
    if (!own(CAPITALS, capital) || !own(PLACES, capital)) return [];
    const home = PLACES[capital].over || null, uni = universeOf(capital);
    return [...home ? [home] : [], ...Object.keys(PLACES).filter((id) => id !== home && BERTH_KINDS.includes(PLACES[id].kind) && universeOf(id) === uni)];
  }
  function missionAt(capital, address) {
    const e = entryOf(address);
    if (!e) return null;
    if (e.kind === "map") return { map: e.rec.id };
    if (e.place === capital) return e.thing == null ? {} : null;
    const all = stationsOf(capital), world = parseAddress(address).places.find((p) => all.includes(p));
    return world ? { world } : null;
  }
  function stationOf(capital, mission) {
    const all = stationsOf(capital);
    if (!all.length) return null;
    if (mission && typeof mission === "object" && mission.world === null && mission.to != null) return null;
    let m = mission && typeof mission === "object" ? mission : own(MAPS, mission) ? { map: mission } : mission == null || mission === "" ? {} : typeof mission === "string" && mission.includes("/") ? { address: mission } : { world: mission };
    if (m.address != null) {
      const at = missionAt(capital, m.address);
      if (!at || m.map != null && m.map !== at.map || m.world != null && at.world != null && m.world !== at.world) return null;
      m = { ...m, ...at };
    }
    let world = all[0], map = null;
    if (m.map != null) {
      if (!own(MAPS, m.map) || MAPS[m.map].game !== CAPITALS[capital].game || !MAPS[m.map].sure) return null;
      map = m.map;
      world = MAPS[map].place;
      if (m.world != null && m.world !== world) return null;
    } else if (m.world != null) world = m.world;
    if (!all.includes(world)) return null;
    const home = world === all[0];
    return { capital, world, system: systemOf(world), home, berth: home ? addressOf(capital) : addressOf(world, capital), map };
  }
  var EPOCH_MS = 17672256e5;
  var DAY_MS = 864e5;
  var doorSeed = (kind, from, far) => seedOf(kind + ":" + from + ">" + far);
  function buildDoors() {
    const out = [];
    const pair = (kind, from, to, more, why) => {
      const [near, far] = DOOR_KINDS[kind].views, seed = doorSeed(kind, from, more.map || to), shut = why ? { open: false, why } : { open: true };
      out.push({ kind, back: false, from, to, views: [near, far], game: VIEWS[far], seed, ...more, ...shut });
      out.push({ kind, back: true, from: to, to: from, views: [far, near], game: VIEWS[near], seed, ...more, ...shut });
    };
    const flown = (place) => whereIs(place).find((p) => PLACES[p].kind !== "deck");
    const open = Object.keys(BUILDINGS).filter((t) => BUILDINGS[t].open);
    for (const w of Object.keys(WORLDS)) for (const t of SETTLEMENTS[WORLDS[w].settlement].trades) if (open.includes(t)) pair("enter", addressOf(w, t), addressOf(w, t), { deck: BUILDINGS[t].deck });
    for (const t of open) {
      const deck = BUILDINGS[t].deck;
      if (!own(PARKED, deck) || !PARKED[deck].length) continue;
      for (const w of Object.keys(WORLDS)) if (SETTLEMENTS[WORLDS[w].settlement].trades.includes(t)) pair("board", addressOf(w, t), addressOf(w), { deck });
      pair("board", addressOf(deck), addressOf(flown(deck)), { deck });
    }
    for (const c of Object.keys(CAPITALS)) {
      if (!own(PLACES, c)) continue;
      const her = addressOf(c);
      for (const w of stationsOf(c)) pair("dock", stationOf(c, { world: w }).berth, her, { capital: c, over: w });
      for (const id of Object.keys(MAPS)) {
        const m = MAPS[id];
        if (m.game !== CAPITALS[c].game) continue;
        const world = m.sure ? PLACES[m.place].name : null;
        pair("drop", her, world ? addressOf(m.place, m.at) : null, { capital: c, map: id, ...world ? { over: m.place } : {} }, world && m.at ? null : world ? "The list puts this map on " + world + " and does not say where on " + world + " the drop lands." : "Which world this map is on is not settled.");
      }
    }
    return out;
  }
  var DOORWAYS = /* @__PURE__ */ buildDoors();
  var PILOT_FIELDS = ["name", "face", "side", "record", "scrap"];
  var ITEM_SLOTS = {
    main: { name: "Main gun", holds: ["scattergun", "repeater", "rail", "launcher"] },
    side: { name: "Sidearm", holds: ["blaster"] },
    head: { name: "Head", holds: ["helmet"] },
    body: { name: "Body", holds: ["armor"] },
    feet: { name: "Feet", holds: ["boots"] },
    shield: { name: "Shield", holds: ["shield"] },
    pocket: { name: "Pocket", holds: ["medkit", "stim", "cell", "grenade"] }
  };
  var ITEM_KINDS = {
    blaster: { name: "Blaster", does: "The sidearm. Light, quick, and it never needs ammunition." },
    scattergun: { name: "Scattergun", does: "A spread of pellets. Close is where it counts." },
    repeater: { name: "Repeater", does: "A steady stream of fire from a deep magazine." },
    rail: { name: "Rail", does: "One slug at a time, very far and very hard." },
    launcher: { name: "Launcher", does: "A charge that bursts where it lands." },
    helmet: { name: "Helmet", does: "Armor for the head, and head shots hurt less." },
    armor: { name: "Armor", does: "Plates for the body. It takes the edge off every hit and slows you a little." },
    boots: { name: "Boots", does: "A little armor and a faster step." },
    shield: { name: "Shield", does: "A field that takes the first hits and comes back when you are left alone." },
    medkit: { name: "Med pack", does: "Mends a wounded pilot." },
    stim: { name: "Stim", does: "Faster for a few seconds." },
    cell: { name: "Shield cell", does: "Fills a shield at once." },
    grenade: { name: "Grenade", does: "Thrown, and it bursts." }
  };
  var RARITIES = {
    common: { name: "Common", colour: "#9aa5b3" },
    uncommon: { name: "Uncommon", colour: "#6ecf7a" },
    rare: { name: "Rare", colour: "#4aa3ff" },
    epic: { name: "Epic", colour: "#b46bff" },
    legendary: { name: "Legendary", colour: "#ffb23c" }
  };
  var ITEM_LEVELS = 30;
  var MAKERS = {
    homestead: { name: "Homestead", mark: "HS", side: "settlers", about: "Tools first, guns second. The receivers are cut on the same bench as the plough parts, and so are the repairs." },
    greenfield: { name: "Greenfield", mark: "GF", side: "settlers", about: "A farm co-op with a lathe. Everything it sells has been carried across a field in the rain by somebody on the board." },
    plough: { name: "Plough & Sons", mark: "PS", side: "settlers", about: "Family firm. There are four sons, two of them daughters, and all of them will tell you how to clean it." },
    halden: { name: "Halden", mark: "HR", side: "corp", about: "Hulls, rails, boots and forms. Every Halden comes with a number, and the number has a department." },
    axiom: { name: "Axiom", mark: "AX", side: "corp", about: "Quality assurance for quality assurance. An Axiom works as described, and the description is long." },
    meridian: { name: "Meridian", mark: "MD", side: "corp", about: "The premium line. Pale metal, blue light, and a service plan that will outlive you." },
    redhand: { name: "Redhand", mark: "RH", side: "pirates", about: "Made from what was taken, for taking more. No two match, and that is the serial number." },
    gallows: { name: "Gallows", mark: "GW", side: "pirates", about: "Dark metal and a short warranty: until it goes off." },
    bilge: { name: "Bilge Works", mark: "BW", side: "pirates", about: "Built below decks out of whatever was down there. The smell goes away, or you stop noticing." },
    vesper: { name: "Vesper", mark: "VS", side: "cult", about: "Violet lamps in old brass. The makers sing while they work and will not say to whom." },
    ninthbell: { name: "Ninth Bell", mark: "NB", side: "cult", about: "There are eight bells in the workshop. Asking about the ninth is how people come to join." },
    censer: { name: "Censer", mark: "CN", side: "cult", about: "Smokes a little when it is happy. The Cult says it is always happy." },
    longroad: { name: "Longroad", mark: "LR", side: "nomads", about: "Made to be mended at the roadside with one tool, which comes in the grip." },
    dunewright: { name: "Dunewright", mark: "DW", side: "nomads", about: "Sand gets into everything except a Dunewright. They will show you the bucket." },
    caravel: { name: "Caravel", mark: "CV", side: "nomads", about: "Traded so often that most of them have crossed more systems than their owners." },
    freeportarms: { name: "Freeport Arms", mark: "FA", side: "independent", about: "The shop on the lane that sells to all six sides, on the condition that they queue." },
    karsk: { name: "Karsk", mark: "KK", side: "independent", about: "Heavy, plain and hard to argue with, like the family." },
    dockside: { name: "Dockside", mark: "DK", side: "independent", about: "Bought by the crate, sold by the each, returned by nobody." }
  };
  var TEMPERS = {
    gruff: { first: ["New face. Don't make me remember it for the wrong reasons.", "You lost? Everyone here is either working or leaving.", "Hm. Off-worlder. Wipe your boots.", "State your business or buy something."], again: ["You again. Fine.", "Back, huh. Boots.", "Still flying that thing? Respect.", "What now."] },
    chatty: { first: ["Well hello! Haven't seen YOU before. Come in, come in.", "A new face! You would not believe the week this place has had.", "Ooh, off-world boots. Sit down, tell me everything.", "Welcome welcome welcome. First visit? It shows. In a nice way."], again: ["You came BACK! I knew it. Sit, sit. So much has happened.", "There they are! I was just talking about you. Good things. Mostly.", "Back again! You want the news or the gossip first?", "My favorite off-worlder returns!"] },
    shady: { first: ["Don't know you. That's not a problem. Yet.", "You buying, selling, or looking? Pick one before someone picks for you.", "New in town. Word travels. Make sure it's the right word.", "Easy. We get all kinds here. Most of them leave fine."], again: ["Back for more. Smart.", "You're becoming a regular. Regulars get... considerations.", "I remember you. I remember everyone. Relax, it was fine.", "Look who found their way back."] },
    sunny: { first: ["Welcome, traveler! Beautiful day for it, whatever it is.", "First time here? You picked a good day. They're all good days.", "Come in out of the weather! Or into it. It does both.", "A new friend! That's what I call inventory."], again: ["Welcome back! The place missed you. I can tell.", "There you are! Safe skies treat you well?", "Back again. You must like us! We like you too.", "Good to see that hull in one piece again!"] },
    weary: { first: ["Another ship, another stranger. What'll it be.", "You're new. Congratulations. It wears off.", "Welcome, I suppose. Mind the queue. There is no queue.", "If you're selling something, the answer is probably no."], again: ["Oh. You. Hello.", "Back again. The galaxy's small and getting smaller.", "You're back. Nothing's changed. It never does.", "The usual nothing, or something new?"] },
    zealous: { first: ["The stars have sent us a traveler! They do that.", "Welcome, welcome. Every arrival is written somewhere. Yours too.", "A pilgrim! No? You will be. Everyone is, eventually.", "You arrive at a meaningful hour. All hours are meaningful."], again: ["The wanderer returns, as foretold! By me. Just now.", "Back to us! The stars keep their favorites circling.", "You return. The pattern holds. It always holds.", "Twice-come traveler! That means something. I will find out what."] }
  };
  var GOSSIP = ["They say the arena champion sleeps in their flight suit. Standing up.", "Someone taught the dock loader birds to whistle the news jingle. Nobody confesses.", "Third shift swears the vending machine gives free bars during eclipses.", "A hauler crew claims they saw a casino barge lose a bet with itself.", "The noodle cook and the clone tech are feuding about broth. Deeply.", "Somebody's grandmother out-drank a mining crew last cycle. Same grandmother as always.", "A kid on the docks trades rocks that hum. The rocks do not hum. Probably."];
  var KEEPERS = {
    market: { title: "Shopkeeper", job: "trader", guests: [2, 4], rough: 10 },
    repair: { title: "Mechanic", job: "miner", guests: [0, 2], rough: 10 },
    cantina: { title: "Bartender", job: "trader", guests: [3, 7], rough: 40 },
    clonelab: { title: "Technician", job: "pilot", guests: [0, 2], rough: 0 },
    spaceport: { title: "Dockmaster", job: "pilot", guests: [2, 5], rough: 0 },
    arena: { title: "Promoter", job: "bounty_hunter", guests: [3, 6], rough: 50 },
    bountyboard: { title: "Clerk", job: "bounty_hunter", guests: [1, 3], rough: 30 },
    hairsalon: { title: "Stylist", job: "trader", guests: [1, 2], rough: 0 },
    accessories: { title: "Outfitter", job: "trader", guests: [1, 2], rough: 0 },
    casino: { title: "Pit Boss", job: "trader", guests: [3, 7], rough: 40 },
    droneparlour: { title: "Attendant", job: "trader", guests: [1, 4], rough: 10 },
    recruiting: { title: "Recruiter", job: "pilot", guests: [1, 3], rough: 0 },
    school: { title: "Instructor", job: "pilot", guests: [1, 4], rough: 0 }
  };
  var FIRST = "Vera Moss Adelia Bix Corin Dree Elba Fenn Gusta Harlan Ilsa Juno Kess Lomo Mirren Nook Ottla Pell Quill Rasa Soren Tibb Ursa Vint Wren Yara Zeph".split(" ");
  var LAST = "Ashdown Bellows Cardamon Dyer Ecker Farrow Grieves Hollis Ipsum Jasker Krill Loam Marrow Nettle Oduya Pemberton Quist Rooke Sallow Tarn Umber Vetch Wickers Yale Zonn".split(" ");
  var PLACE_LEVELS = { dust: 3, hearth: 4, freeport: 5, principal: 6, lane: 7, verdance: 8, kestrel: 9, depot: 10, belt: 11, cairn: 12, frost: 13, yard: 15, tide: 17, vigil: 19, cinder: 20, windfall: 22, field: 23, deep: 26 };
  var SURVEY_STATES = {
    sighted: { step: 0, name: "Sighted", about: "Seen from a passing ship and given a number. Nobody has been closer." },
    surveyed: { step: 1, name: "Surveyed", about: "Mapped from orbit: the kind of world, its air, how much lives on it. Nobody has landed." },
    landed: { step: 2, name: "Landed", about: "Somebody has stood on it, given it a name and written down what was found." },
    claimed: { step: 3, name: "Claimed", about: "A side has filed for it. When two sides have, it is contested." },
    settled: { step: 4, name: "Settled", about: "People live there: a first Settlement, a few huts and a landing mark." }
  };
  var SURVEY_TYPES = {
    temperate: { airs: ["none", "rain"], life: [2, 4] },
    gas_giant: { airs: ["none"], life: [0, 0] },
    rocky: { airs: ["none", "dust"], life: [0, 1] },
    water: { airs: ["rain", "none"], life: [1, 3] },
    desert: { airs: ["sand", "dust", "none"], life: [0, 2] },
    ice: { airs: ["snow", "none"], life: [0, 1] },
    jungle: { airs: ["rain", "spores"], life: [3, 4] },
    toxic: { airs: ["toxic_rain", "spores"], life: [0, 2] },
    volcanic: { airs: ["embers", "dust"], life: [0, 0] },
    swamp: { airs: ["rain", "spores"], life: [2, 4] },
    tundra: { airs: ["snow", "none"], life: [1, 2] },
    savanna: { airs: ["dust", "none"], life: [1, 3] },
    ash: { airs: ["embers", "dust"], life: [0, 1] }
  };
  var SCOUTS = ["nomads", "nomads", "nomads", "settlers", "settlers", "corp", "corp", "pirates", "cult", "independent"];
  var FILERS = ["corp", "corp", "corp", "settlers", "settlers", "settlers", "pirates", "pirates", "cult", "cult", "independent"];
  var UNCHARTED = {
    // The Drift
    "dr-20d": { galaxy: "drift", system: "ochre", state: "surveyed" },
    "dr-467c": { galaxy: "drift", system: "gravel", state: "sighted" },
    "dr-91e": { galaxy: "drift", system: null, state: "settled", name: "Lot 91" },
    "dr-667b": { galaxy: "drift", system: null, state: "landed", name: "Far Well" },
    "dr-750e": { galaxy: "drift", system: null, state: "sighted" },
    // The Homestead
    "hs-34a": { galaxy: "homestead", system: null, state: "settled", name: "Newfield" },
    "hs-339e": { galaxy: "homestead", system: null, state: "surveyed" },
    "hs-451a": { galaxy: "homestead", system: null, state: "sighted" },
    // The Crossing
    "cr-31a": { galaxy: "crossing", system: "pilotlight", state: "surveyed" },
    "cr-201d": { galaxy: "crossing", system: null, state: "claimed", name: "Half Now" },
    "cr-300b": { galaxy: "crossing", system: null, state: "sighted" },
    "cr-802a": { galaxy: "crossing", system: null, state: "sighted" },
    // The Front
    "fr-15b": { galaxy: "front", system: "lastberth", state: "surveyed" },
    "fr-42c": { galaxy: "front", system: "sixnames", state: "surveyed" },
    "fr-100a": { galaxy: "front", system: null, state: "claimed", name: "Seventh Name" },
    "fr-513d": { galaxy: "front", system: null, state: "landed", name: "Hum" },
    "fr-900c": { galaxy: "front", system: null, state: "sighted" },
    // The Red Shoals
    "rs-37a": { galaxy: "shoals", system: null, state: "claimed", name: "Stillwater" },
    "rs-74e": { galaxy: "shoals", system: null, state: "claimed", name: "The Overlap" },
    "rs-139b": { galaxy: "shoals", system: null, state: "landed", name: "Free Lunch" },
    "rs-250c": { galaxy: "shoals", system: null, state: "surveyed" },
    "rs-402b": { galaxy: "shoals", system: null, state: "sighted" },
    "rs-600e": { galaxy: "shoals", system: null, state: "sighted" }
  };
  var CATALOGUE = { front: "FR", crossing: "CR", homestead: "HS", drift: "DR", shoals: "RS" };
  var surveyAddress = (id) => own(UNCHARTED, id) ? (UNCHARTED[id].system || UNCHARTED[id].galaxy) + "/" + id : null;
  function surveyOf(key) {
    const id = String(key || "").toLowerCase();
    if (!own(UNCHARTED, id)) return null;
    const u = UNCHARTED[id], address = surveyAddress(id), roll = (n, of) => seedOf(address, n) % of, step = SURVEY_STATES[u.state].step, at = (from, v) => step >= from ? v : null;
    const type = WORLD_TYPES[roll(1, WORLD_TYPES.length)], t = SURVEY_TYPES[type], first = FILERS[roll(6, FILERS.length)], rest = FILERS.filter((f, i) => f !== first && FILERS.indexOf(f) === i);
    const claims = step < 3 ? [] : roll(7, 3) ? [first] : [first, rest[roll(8, rest.length)]];
    return {
      id,
      code: CATALOGUE[u.galaxy] + id.slice(id.indexOf("-")),
      name: u.name || null,
      galaxy: u.galaxy,
      system: u.system || null,
      address,
      seed: seedOf(address),
      state: u.state,
      step,
      sighted: SCOUTS[roll(0, SCOUTS.length)],
      type: at(1, type),
      air: at(1, t.airs[roll(2, t.airs.length)]),
      wildlife: at(1, wildlifeOf(t.life[0] + roll(3, t.life[1] - t.life[0] + 1)).id),
      landed: at(2, SCOUTS[roll(9, SCOUTS.length)]),
      ruins: at(2, roll(4, 4) === 0),
      relics: at(2, roll(5, 6) === 0),
      claims,
      contested: claims.length > 1,
      settlement: at(4, "settlement")
    };
  }
  var SURVEYS = /* @__PURE__ */ Object.keys(UNCHARTED).map(surveyOf);
  var UNIVERSE = { VERSION, UNIVERSES, GALAXIES, SYSTEMS, LINKS, WORMHOLES, FACTIONS, FACTION_ALIAS, LIVERIES, ROLES, GLASS, GLASS_GRADES, GLASS_STAGES, DOORS, FAMILIES, TRIMS, ROOMS, COCKPITS, COCKPIT_PAINT, SHIP_COCKPITS, SHIP_TYPES, SHIP_IDS, SHIP_PAINT, TYPE_COCKPITS, CABIN_STEEL, CABIN_FACE, PLACE_KINDS, PLACES, WORLD_TYPES, AIRS, TECHS, TRADES, KEEPERS, TEMPERS, GOSSIP, SETTLEMENTS, WILDLIFE, WORLDS, VEHICLES, BIG_ROOMS, CAPITALS, FIXTURES, BUILDINGS, PARKED, MAPS, SEED, MODEL_KINDS, VIEWS, DOOR_KINDS, BERTH_KINDS, EPOCH_MS, DAY_MS, DOORWAYS, PILOT_FIELDS, ITEM_SLOTS, ITEM_KINDS, RARITIES, ITEM_LEVELS, MAKERS, PLACE_LEVELS, HOMEWORLDS, SURVEY_STATES, SURVEY_TYPES, CATALOGUE, UNCHARTED, SURVEYS };

  // src/cuts.js
  var SILL = 0.8;
  var CUTS = {
    shuttle: { w: 72, h: 40, sill: SILL, rows: "72./8.b55.6h2./.22b4.12d4.6f2.21h/.23b.16d.8f22h/.23b.16d9f22h/.23b17d9f22h/.23b17d8f23h/.23b17d8f23h/.23b17d8f23h/.22b2.15d.8f23g/.21a3.14c.9e23g/.22a.16c9e23g/.22a17c9e23g/.22a17c9e23g/.22a17c9e23g/.22a17c9e23g/.22a17c9e23g/.22a16c9e24g/.22a16c9e24g/.22a16c9e24g/.22a16c9e24g/.21a17c9e24g/.21a17c9e24g/.21a17c9e24g/.21a17c9e24g/.21a17c9e24g/.21a17c9e24g/.21a16c10e24g/.21a16c10e24g/.21a16c10e24g/.21a16c10e24g/.21a16c9e25g/.21a16c9e25g/.21a16c9e25g/.21a16c9e25g/.20a.16c9e25g/.20a.16c9e25g/.20a.15c.9e25g/.19a3.13c4.5e4.23g/65.5g2." },
    courier: { w: 72, h: 40, sill: SILL, rows: "72./72./55.c.14d./50.7c15d/45.12c15d/.22a3.15b.15c14de/.23a.17b14c15de/.24a17b14c14d2e/.24a16b15c14d2e/.24a16b14c14d3e/.23a17b14c14d3e/.23a17b14c14d3e/.23a16b14c14d4e/.23a16b14c14d4e/.23a16b13c15d4e/.23a16b13c14d5e/.23a16b13c14d5e/.23a15b13c15d5e/.22a16b13c14d6e/.22a16b13c14d6e/.22a16b12c15d6e/.22a15b13c14d7e/.22a15b13c14d7e/.22a15b12c15d7e/.22a14b13c14d8e/.21a15b12c15d8e/.21a15b12c14d9e/.21a15b12c14d9e/.21a14b13c14d9e/.21a14b12c14d10e/.21a14b12c14d10e/.21a14b11c15d10e/.21a13b12c14d11e/.20a.13b12c14d11e/.20a14b11c15d11e/.20a13b12c14d12e/.20a13b12c14d12e/.20a13b12c14d12e/.19a2.10b4.3c2.c5.12d.12e/65.7e" },
    tug: { w: 72, h: 40, sill: SILL, rows: "72./72./67.5e/57.2d6.7e/.a52.7d3.8e/.17a27.3c4.10d.9e/.20a5.9b6.9c2.11d9e/.21a2.13b3.11c12d9e/.21a2.14b.12c12d9e/.21a.15b13c12d9e/.21a.15b13c12d9e/.21a.15b13c12d9e/.21a.15b13c12d9e/.21a.15b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.21a16b13c12d9e/.20a.16b13c12d9e/.20a2.14b2.11c.12d.8e/.19a4.12b4.10c2.10d2.8e/.18a7.8b8.6c7.5d6.6e/72." },
    fighter: { w: 72, h: 40, sill: SILL, rows: "72./72./72./.34a5.19d4.9g/.35a4.20d3e9g/.35a4b19d5e8g/.35a4b18d6e8g/.34a7b15d7e8g/.34a8b12d10e7g/.34a10b8d12e7g/.34a11b6d13e7g/.34a12b3d15e7g/.34a13bd17e6g/.33a14bc17e6g/.33a14b2c16e6g/.33a13b4c15e6g/.33a12b6c15e5h/.33a12b7c12ef6h/.33a11b9c9e3f6h/.32a12b10c7e5f5h/.32a11b12c5e6f5h/.32a11b13c2e8f5h/.32a10b15c9f5h/.32a9b16c9f5h/.31a10b16c8f6h/.31a9b16c9f6h/.31a9b16c9f6h/.31a9b16c9f6h/.31a9b16c9f6h/.31a9b16c9f6h/.30a10b15c10f6h/.30a9b16c10f6h/.30a9b16c10f6h/.30a9b16c10f6h/.30a9b16c10f6h/.30a9b15c11f6h/.30a9b15c11f6h/.29a.9b15c11f6h/.29a2.7b2.14c11f6h/59.7f6h" },
    cutter: { w: 72, h: 40, sill: SILL, rows: "72./64.7d./.26a4.11b.b.b4.22d/.28a.18b24d/.28a19b24d/.28a19b24d/.28a19b24d/.28a19b24d/.28a19b24d/.28a19b24d/.28a19b24d/.28a19b24d/.28a18b25d/.28a18b25d/.28a18b25d/.27a19b25d/.27a19b25d/.27a19b25d/.27a19b25d/.27a19b25d/.27a19b25d/.27a19b25d/.27a18b26d/.27a18b26d/.27a18b26d/.27a18b26d/.27a18b26d/.27a18b26d/.26a19b26d/.26a18bc26d/.26a17b4c24d/.26a16b6c23d/.26a16b7c22d/.26a15b9c21d/.26a14b11c20d/.26a13b13c19d/.26a12b14c19d/.26a12b.14c18d/.25a2.10b2.13c2.17d/12.2a2.6a8.3b9.c.7c6.14d." },
    interceptor: { w: 72, h: 40, sill: SILL, rows: "72./72./11.30a23.8b/.44a4.23b/.45a2.24b/.45a.25b/.45a26b/.45a26b/.43a28b/.42a29b/.41a30b/.41a30b/.40a31b/.39a32b/.39a27b5c/.38a26b7c/.37a25b9c/.37a23b11c/.36a23b12c/.36a22b13c/.35a22b14c/.35a21b15c/.35a20b16c/.34a20b17c/.34a20b17c/.34a19b18c/.33a19b19c/.33a19b19c/.33a18b20c/.33a18b20c/.33a18b20c/.33a18b20c/.33a18b20c/.32a18b21c/.32a18b21c/.32a18b21c/.32a18b21c/.32a.17b21c/.31a3.15b2.20c/5.a2.23a29.12c" },
    hauler: { w: 72, h: 40, sill: SILL, rows: "72./8.5b41.4g3.10i./.20b4.11d4.6f2.12g12i/.21b.15d.8f.12g12i/.21b.15d9f13g12i/.21b16d10f12g12i/.21b16d9f13g12i/.21b16d9f13g12i/.20b.16d9f13g12i/.20b2.14d.8f.25h/.6b12a5.11cd2.9e25h/.20a.15c10e25h/.20a.15c10e25h/.20a.15c10e25h/.20a.15c10e25h/.20a.15c10e25h/.20a16c10e25h/.20a16c10e25h/.20a16c10e25h/.20a16c10e25h/.20a16c10e25h/.20a16c10e25h/.20a16c9e26h/.20a15c10e26h/.20a15c10e26h/.19a.15c10e26h/.19a.15c10e26h/.19a.15c10e26h/.19a.15c10e26h/.19a.15c10e26h/.19a.15c10e26h/.19a.15c10e26h/.19a.15c10e26h/.19a.15c10e26h/.19a16c10e26h/.19a16c10e26h/.19a.15c10e26h/.18a3.13c3.6e4.24h/.6a.3a.2a51.5h2./72." },
    gunship: { w: 72, h: 40, sill: SILL, rows: "72./63.9h/58.4f10h/53.9f10h/49.13f10h/48.14f10h/2.b40.4d.14f10h/.14b24.9d14f10h/.23b12.11d15f10h/.29b3.14d15f10h/.30b.15d12f2e11g/.30b.15d7f7e11g/.30b16d14e11g/.30b14d.15e11g/.30b10d5c15e11g/.6a24b6d9c15e11g/.21a8b2.d13c15e11g/.28a.16c15e11g/.29a15c16e11g/.29a15c16e11g/.29a15c16e11g/.28a.15c16e11g/.28a16c16e11g/.28a16c16e11g/.28a16c16e11g/.28a15c17e11g/.28a15c16e12g/.27a.15c16e12g/.27a16c16e12g/.27a16c16e12g/.27a16c16e12g/.27a16c16e12g/.27a15c17e12g/.26a.15c17e12g/.26a16c17e12g/.26a16c17e12g/.26a16c17e12g/.26a16c17e12g/.25a2.11c8.e.10e.12g/16.a55." },
    freighter: { w: 72, h: 40, sill: SILL, rows: "72./72./72./72./.b70./.21b32.10h2.6j/.22b2.14d.12f.12h7j/.23b16d13f12h7j/.23b16d12f13h7j/.22b.16d12f13h7j/.22b17d12f13h7j/.22b16d13f13h7j/.22b16d13f13h7j/.22b16d13f13h7j/.22b16d13f13h7j/.21b.16d13f13h7j/.21b16d13f13h8j/.21b16d13f13h8j/.21b16d13f13h8j/.21b16d13f13h8j/.21b15d14f13h8j/.21b15d14f13h8j/.20b.15d14f13h8j/.20b16d13f14h8j/.20b16d13f14h8j/.20b16d13f14h8j/.20b15d.13f2g4h8g8i/.19b2.13d.14e14g8i/.18b2.15c14e14g8i/.18a2.15c14e14g8i/.19a16c14e14g8i/.19a16c14e14g8i/.19a15c15e14g8i/.18a.15c15e14g8i/.18a.15c14e15g8i/.18a16c14e15g8i/.18a.15c14e15g8i/.18a.15c14e15g8i/.16a4.12c4.11e3.12g.8i/72." },
    corvette: { w: 72, h: 40, sill: SILL, rows: "72./72./.5a66./.11a3.5b52./.12a15b44./.12a17b13c2.2d.d23./.12a17b14c11d.9e3.4f/.12a17b14c12d11e5f/.12a.16b14c12d11e5f/.12a.16b14c12d11e5f/.13a16b14c12d11e5f/.13a16b14c12d11e5f/.13a17b13c12d11e5f/.13a17b13c12d11e5f/.13a.16b13c12d11e5f/.14a16b13c12d11e5f/.14a16b13c12d11e5f/.14a16b14c11d11e5f/.14a16b14c11d11e5f/.14a.15b14c11d11e5f/.14a.15b14c12d10e5f/.15a16b13c12d10e5f/.15a16b13c12d10e5f/.15a16b13c12d10e5f/.15a16b13c12d10e5f/.15a.15b13c12d10e5f/.16a15b13c12d10e5f/.16a15b14c11d10e5f/.16a16b13c11d10e5f/.16a16b13c11d10e5f/.16a16b13c11d10e5f/.16a.15b13c11d10e5f/.17a15b13c11d10e5f/.17a15b13c11d10e5f/.17a15b13c11d10e5f/.17a16b12c12d9e5f/.17a.15b12c12d9e5f/.17a.15b13c11d9e5f/.16a3.13b2.10c3.8d3.8e.4f/72." },
    destroyer: { w: 72, h: 40, sill: SILL, rows: "72./72./72./72./72./72./72./.16a55./.25a46./.26a3.20b4.18c/.27a2.21b2.19c/.27a.23b20c/.27a.23b20c/.27a.22b.20c/.27a.22b21c/.27a.21b.21c/.27a.21b22c/.27a.21b22c/.27a.21b22c/.27a.21b22c/.27a.21b.21c/.27a.22b21c/.27a.22b21c/.27a.22b.20c/.27a.22b.20c/.27a.22b2.19c/.27a2.19b23./.26a4.6b35./.23a48./.12a59./72./72./72./72./72./72./72./72./72./72." },
    tanker: { w: 72, h: 40, sill: SILL, rows: "72./10.10b52./.8a17b46./.8a18b13c10.d2.3d.3d3.9e/.9a17b16c19d10e/.9a17b16c19d10e/.9a17b16c19d10e/.9a17b16c19d10e/.9a17b16c19d10e/.9a17b16c19d10e/.9a18b15c19d10e/.10a17b15c19d10e/.10a17b15c19d10e/.10a17b15c19d10e/.10a17b16c18d10e/.10a17b16c18d10e/.10a17b16c18d10e/.10a18b15c18d10e/.10a18b15c18d10e/.11a17b15c18d10e/.11a17b15c18d10e/.11a17b15c18d10e/.11a17b15c18d10e/.11a17b15c18d10e/.11a17b16c17d10e/.11a18b15c17d10e/.12a17b15c17d10e/.12a17b15c17d10e/.12a17b15c17d10e/.12a17b15c17d.9e/.12a17b13c4.d24./.12a16b3.2c38./.12a.10b48./.10a61./72./72./72./72./72./72." },
    bulker: { w: 72, h: 40, sill: SILL, rows: "72./72./10.10a52./8.15a5.3b41./7.16a3.12b8.c2.c2.2c9.9d/7.17a.15b3.14c4.11d/6.18a16b2.16c2.12d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a17b18c13d/6.18a16b.18c13d/6.18a16b2.16c2.12d/7.17a.15b3.14c4.11d/7.16a3.12b8.c25./8.15a5.6b38./9.12a51./72./72./72./72./72./72./72./72." },
    frigate: { w: 72, h: 40, sill: SILL, rows: "18.6d48./8.7b.16d40./.15b18d.15f4.17h./.14b20d17f20h/.14b19d18f20h/.14b19d18f20h/.14b19d18f20h/.14b19d18f20h/.13b.19d18f20h/.12a3.18d18f20h/.13a.11c7d.17f.20h/.13a18c.16ef2.2g5h12g./.13a19c18e21g/.13a19c18e21g/.13a19c18e21g/.12a19c19e21g/.12a19c18e22g/.12a19c18e22g/.12a19c18e22g/.12a19c18e22g/.12a19c18e22g/.12a18c19e22g/.12a18c19e22g/.11a19c18e23g/.11a19c18e23g/.11a19c18e23g/.11a19c18e23g/.11a18c19e23g/.11a18c19e23g/.11a18c18e2.21g./.10a.18c.15e5.3g2.5g2.4g5./.10a.16c44./.9a4.5c53./72./72./72./72./72./72./72." },
    cruiser: { w: 72, h: 40, sill: SILL, rows: "15.8f49./10.17f.7i37./.8c.17f16i2.14l2.11o/.8c18f16i17l12o/.8c18f16i17l12o/.8c18f16i17l12o/.8c18f16i17l12o/.7c.18f16i17l12o/.6a3.16f17i17l12o/.7a.11d6f17i17l12o/.8a17d.16i17l12o/.8a17d17g3j2l7j5l12m/.8a17d17g17j12m/.8a17d17g17j12m/.8a17d17g17j12m/.8a17d17g17j12m/.8a17d17g17j12m/.8a17d17g17j12m/.8a17d17g17j12m/.7a.17d17g17j12m/.3b4a2.16e.16h17k12n/.7b.17e17h17k12n/.8b17e17h17k12n/.8b18e16h17k12n/.8b18e16h17k12n/.8b18e16h17k12n/.8b18e16h17k12n/.8b18e16h17k12n/.8b18e16h17k12n/.8b.17e16h2.14k3.10n/.9b17e.9h35./.8b.16e46./.8b3.4e56./72./72./72./72./72./72./72." }
  };
  var COCKPIT_CUTS = {
    cockpit1: { w: 72, h: 40, sill: SILL, rows: "72./72./48.4d9.11e/.32a11.11d4.13e/.34a8.12d3.14e/.34a7.14d.15e/.35a6.14d16e/.34a2.5b13d17e/.34a.7b12d17e/.34a9b10d18e/.34a10b8d19e/.34a12b5d20e/.34a13b2d22e/.34a14b23e/.34a14b23e/.34a14b23e/.34a14b23e/.34a14b23e/.34a14b23e/.34a14b23e/.34a14b23e/.33a15b23e/.33a15b23e/.33a15b23e/.33a15b23e/.33a15b23e/.33a15b23e/.33a15b23e/.33a15b.22e/.33a13b4c21e/.33a12b6c20e/.33a11b8c19e/.33a9b11c18e/.33a8b13c17e/.33a.6b14c17e/.33a3.2b2.15c16e/.32a8.15c.15e/.32a8.15c2.14e/.32a9.13c4.13e/8.23a13.9c12.7e" },
    cockpit6: { w: 72, h: 40, sill: SILL, rows: "72./72./58.14f/47.c3.21f/44.6c.21f/.3a37.10c21f/.11a26.13c21f/.17a17.17c20f/.23a9.19c20f/.26a5.21c19f/.27a3.23c18f/.27a2.b.22c18e/.27a4b21c19e/.26a.6b18c20e/.26a8b17c20e/.26a10b14c21e/.25a.11b12c22e/.25a13b10c23e/.25a15b8c23e/.24a.16b6c24e/.24a.17b4c25e/.24a19b2c26e/.24a20b27e/.23a.20b.26e/.23a21bd26e/.23a20b3d25e/.22a.19b5d24e/.22a19b6d24e/.22a19b7d23e/.21a.18b8d23e/.21a.18b8d23e/.21a18b10d22e/.20a.18b10d22e/.20a.17b12d21e/.20a.17b12d21e/.19a.17b14d20e/.19a.17b14d20e/.19a.16b.14d20e/.18a3.14b2.13d2.19e/65.7e" },
    cockpit4: { w: 72, h: 40, sill: SILL, rows: "72./72./72./72./72./72./.6a4.7b44.10d/.7a2.17b3.17c2.23d/.7a.19b.19c.23d/.8a.19b20c23d/.8a.19b20c23d/.8a.19b20c23d/.8a.19b.19c23d/.8a.19b.19c23d/.8a.20b19c23d/.8a.20b19c23d/.8a.20b19c23d/.9a.19b20c22d/.9a.19b20c22d/.9a.19b.19c22d/.9a.19b.19c22d/.9a.20b19c22d/.9a.20b19c22d/.9a.20b19c22d/.9a2.19b20c21d/.10a.19b20c21d/.10a.19b20c21d/.10a.19b.18c.21d/.10a.18b3.16c4.19d/.10a.14b46./.9a3.6b53./.5a66./72./72./72./72./72./72./72./72." },
    cockpit5: { w: 72, h: 40, sill: SILL, rows: "72./72./64.8e/.30b4.20d.16e/.32b.22d16e/.32b22d17e/.32b22d17e/.32b22d17e/.32b22d17e/.32b22d17e/.32b22d17e/.32b22d17e/.31b23d17e/.31b23d17e/.31b23d17e/.31b22d18e/.31b22d18e/.31b22d18e/.31b22d18e/.30b.22d18e/.30b.22c18e/.30a23c18e/.30a23c18e/.30a23c18e/.30a23c18e/.30a23c18e/.30a22c19e/.30a22c19e/.30a22c19e/.30a22c19e/.29a23c19e/.29a23c19e/.29a23c19e/.29a23c19e/.29a23c19e/.29a23c19e/.29a23c19e/.29a23c19e/.28a2.20c3.18e/72." },
    kestrel: { w: 72, h: 40, sill: SILL, rows: "72./72./.12b59./.13b2.9d47./.14b16d41./.14b18d.21f.16h/.14b18d23f16h/.14b18d23f16h/.14b18d23f16h/.13b.18d23f16h/.6a7b.18d23f16h/.13a2.3c14d23f16h/.14a13c4d.23f16h/.14a18c22e.3h13g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a18c23e16g/.14a17c2.20e3.15g/.14a15c42./.13a3.4c51./.10a61./72./72./72./72./72./72./72." }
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
    crew: { wall: ramp("#1a1320", "#281d2e", "#382a3e"), floor: C("#55425a"), lamp: C("#ffdf9a") },
    // a big ship's rooms (the shared list's BIG_ROOMS)
    hangar: { wall: ramp("#10141c", "#1a212c", "#26303e"), floor: C("#4a5466"), lamp: C("#e8f4ff") },
    well: { wall: ramp("#10141c", "#1a212c", "#26303e"), floor: C("#4a5466"), lamp: C("#ffb030") },
    mess: { wall: ramp("#1c1610", "#2a2118", "#3a2e22"), floor: C("#5c4c3a"), lamp: C("#ffe2a8") },
    medbay: { wall: ramp("#12201f", "#1c302e", "#2a4442"), floor: C("#5a7a78"), lamp: C("#e0fff8") },
    berths: { wall: ramp("#1a1320", "#281d2e", "#382a3e"), floor: C("#55425a"), lamp: C("#ffdf9a") },
    quarters: { wall: ramp("#1c1418", "#2c1f24", "#3e2c32"), floor: C("#5c4650"), lamp: C("#ffd9a0") },
    heads: { wall: ramp("#16202a", "#22303c", "#324452"), floor: C("#6a8494"), lamp: C("#f0fbff") },
    market: { wall: ramp("#1a1410", "#281e16", "#382a1e"), floor: C("#5a4a36"), lamp: C("#ffd080") },
    magazine: { wall: ramp("#16170f", "#222418", "#303322"), floor: C("#4c4e38"), lamp: C("#ffe0a0") },
    sim: { wall: ramp("#120f20", "#1b1730", "#272144"), floor: C("#3e3a66"), lamp: C("#b0a0ff") },
    lounge: { wall: ramp("#1e1216", "#2e1a20", "#40262c"), floor: C("#5e3c40"), lamp: C("#ffd0a0") },
    warroom: { wall: ramp("#0c1220", "#131c30", "#1c2842"), floor: C("#34425e"), lamp: C("#9fd8ff") },
    corridor: { wall: ramp("#141820", "#1e2430", "#2a3242"), floor: C("#4a5468"), lamp: C("#dfeaff") },
    airlock: { wall: ramp("#16130c", "#221c12", "#30281a"), floor: C("#4e4430"), lamp: C("#ffb030") },
    lift: { wall: ramp("#0b0d14", "#12151e", "#1a1e2a"), floor: C("#3a4252"), lamp: C("#ffdf9a") },
    workshop: { wall: ramp("#17140f", "#231f17", "#322c20"), floor: C("#52493a"), lamp: C("#fff0c0") },
    range: { wall: ramp("#12160f", "#1b2117", "#262e20"), floor: C("#444e38"), lamp: C("#e8ffd0") },
    engineering: { wall: ramp("#1a1310", "#281c16", "#38261c"), floor: C("#584434"), lamp: C("#ffc080") },
    ready: { wall: ramp("#141a20", "#1e2832", "#2a3846"), floor: C("#4a5c6c"), lamp: C("#e8f4ff") },
    hold: { wall: ramp("#17130f", "#231d17", "#322920"), floor: C("#52463a"), lamp: C("#ffd9a0") },
    empty: { wall: ramp("#13151a", "#1b1e26", "#252933"), floor: C("#3c4250"), lamp: C("#8a96aa") }
  };
  var STEEL = ramp("#0c0e14", "#262b38", "#414a5e", "#66728c", "#98a6c0");
  var LIGHTS = ramp("#5fe08a", "#ffb030", "#ff5a48", "#7fe0ff", "#fff2a8");
  var CRATES = [ramp("#1c1309", "#6e5026", "#a47a40", "#d6ad6a"), ramp("#0a201f", "#2a726c", "#3c9488", "#86dcc8"), ramp("#1f0d0a", "#8a3c28", "#b05438", "#e89468"), ramp("#10131c", "#3c465c", "#56627e", "#8e9cba"), ramp("#1a1a0a", "#77782a", "#a0a23c", "#d8da74")];
  var TANKS = [ramp("#1a1c08", "#565e22", "#869238", "#b4c050", "#dfe88a"), ramp("#221004", "#8a4416", "#c0682a", "#e89848", "#ffd08a"), ramp("#14171c", "#5a6474", "#8894a6", "#b8c4d4", "#eef4fa"), ramp("#081820", "#1e5a78", "#3a8aa8", "#7fc8e0", "#d0f4ff")];
  var WALKERS = [ramp("#0c0f0a", "#2c3a24", "#4a6038", "#8aa468"), ramp("#0a0c12", "#2a3446", "#46587a", "#8ea2c8"), ramp("#120e08", "#4a3c22", "#7a6438", "#c4a868"), ramp("#120a08", "#4a2418", "#7c3c26", "#c47a50")];
  var AWNINGS = [ramp("#c8382a", "#f0e6d0"), ramp("#2a8a84", "#f0e6d0"), ramp("#e0b030", "#3a2a16"), ramp("#7a4aa8", "#e8dcf0"), ramp("#3a6ac0", "#f0f0f0")];
  var BLANKETS = ramp("#8a3c4c", "#3c6a8a", "#4a8a5a", "#a07a30", "#6a4a8a", "#8a8a96");
  function dress(s, o) {
    for (const r of s.rooms) if (r) {
      if (r.cells) r.cells.forEach((c, i) => room(s, { ...r, ...c, salt: i + 1 }, o));
      else room(s, r, o);
    }
  }
  var LOOKS = /* @__PURE__ */ new Set(["bridge", "reactor", "engine", "weapons", "fuel", "cargo", "crew", "hangar", "well", "mess", "medbay", "berths", "quarters", "heads", "market", "magazine", "sim", "lounge", "warroom", "corridor", "airlock", "lift", "workshop", "range", "engineering", "ready", "empty", "hold"]);
  function room(s, r, { part, k: U, seed, skin, bell, guns = [] }) {
    const look = LOOKS.has(r.look) ? r.look : r.type;
    const w = s.w, T2 = THEME[look] || THEME[r.type] || THEME.cargo, rnd = mulberry(Math.imul(seed | 0, 7919) + Math.imul(r.id, 104729) + Math.imul(r.salt | 0, 15485863) + 17 | 0), pick = (n) => rnd() * n | 0, any = (a) => a[pick(a.length)];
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
    const put2 = (x, y, c, hp = 3) => {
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
        let c = y > dadoY ? T2.wall[0] : T2.wall[1];
        if (q === 0) c = STEEL[0];
        else if (q === 1 && y <= dadoY) c = T2.wall[2];
        if (y === dadoY) c = T2.wall[2];
        else if (y === dadoY + 1) c = STEEL[0];
        if (y - c0 < U) c = STEEL[1];
        else if (y - c0 === U) c = STEEL[0];
        if (y === f) c = (x - xa) % (4 * U) === 0 ? STEEL[1] : T2.floor;
        else if (y === f - 1 && rh > 6 * U) c = STEEL[0];
        const edge = x === xa && xa === r.x0 || x === xb && xb === r.x1;
        if (edge) {
          const open = (x === xa ? doorL : doorR) && y < f && y >= f - door;
          c = open ? y === f - door ? STEEL[4] : T2.wall[0] : x === xa ? STEEL[2] : STEEL[3];
        }
        put2(x, y, c, 2);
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
        tone(x, y, corner * (0.82 + best), T2.lamp, best * 0.16);
      }
    }
    for (const lx of lamps) {
      const sp = span(lx - U, lx + U);
      if (!sp) continue;
      for (let i = -U; i <= U; i++) put2(lx + i, sp.c + U, i === 0 || U > 1 ? [255, 255, 255] : T2.lamp, 2);
      for (let i = -U - 1; i <= U + 1; i++) put2(lx + i, sp.c + U - 1, STEEL[2], 2);
    }
    const box = (x, y, bw, bh, R, hp = 3) => {
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) put2(x + i, y + j, i === 0 || j === 0 || i === bw - 1 || j === bh - 1 ? R[0] : j === 1 ? R[3] : j === bh - 2 || i === bw - 2 ? R[1] : R[2], hp);
    };
    const tube = (x, y, bw, bh, R, across, hp = 3) => {
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) {
        const t = across ? (j + 0.5) / bh : (i + 0.5) / bw, e = i === 0 || j === 0 || i === bw - 1 || j === bh - 1, cut = (i === 0 || i === bw - 1) && (j === 0 || j === bh - 1) && bw > 3 && bh > 3;
        if (cut) continue;
        put2(x + i, y + j, e ? R[0] : t < 0.3 ? R[3] : t < 0.42 ? R[4] || R[3] : t < 0.7 ? R[2] : R[1], hp);
      }
    };
    const disc = (cx2, cy2, rad, f, hp = 3) => {
      for (let y = Math.floor(cy2 - rad); y <= cy2 + rad; y++) for (let x = Math.floor(cx2 - rad); x <= cx2 + rad; x++) {
        const d = Math.hypot(x + 0.5 - cx2, y + 0.5 - cy2) / rad;
        if (d <= 1) {
          const c = f(d, x, y);
          if (c) put2(x, y, c, hp);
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
    const lit = (x, y, i) => put2(x, y, LIGHTS[D.lights[i % D.lights.length]], 3);
    const stripes = (x, y, bw, bh, hp = 3) => {
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) put2(x + i, y + j, ((i + j) / U | 0) % 2 ? C("#f0cc30") : C("#18180c"), hp);
    };
    const line2 = (xA, yA, xB, yB, c, hp = 3) => {
      const n = Math.max(Math.abs(xB - xA), Math.abs(yB - yA), 1);
      for (let i = 0; i <= n; i++) put2(Math.round(xA + (xB - xA) * i / n), Math.round(yA + (yB - yA) * i / n), c, hp);
    };
    const screen = (x, y, bw, bh, col, what) => {
      box(x, y, bw, bh, [STEEL[0], C("#0a1220"), C("#0c1a2c"), C("#12263c")]);
      const n = Math.max(3, bw * bh / (10 * U * U) | 0);
      if (what === 0) {
        let px = x + 2, py = y + bh - 3;
        for (let i = 0; i < n; i++) {
          const nx = x + 2 + Math.round(D.dots[i] * (bw - 5)), ny = y + 2 + Math.round(D.dots[i + 9] * (bh - 5));
          if (i < 4) line2(px, py, nx, ny, C("#1e5a78"));
          put2(nx, ny, i % 3 ? col : [255, 255, 255]);
          px = nx;
          py = ny;
        }
      } else if (what === 1) for (let i = 2; i < bw - 2; i += 2) {
        const bhh = 1 + Math.round(D.dots[i % 40] * (bh - 5));
        for (let j = 0; j < bhh; j++) put2(x + i, y + bh - 3 - j, j === bhh - 1 ? [255, 255, 255] : LIGHTS[D.lights[i % 24] % 3]);
      }
      else {
        for (let i = 2; i < bw - 2; i++) put2(x + i, y + (bh >> 1) + Math.round(Math.sin(i * 0.9 + D.a * 6) * (bh - 5) * 0.4), col);
        for (let j = 2; j < bh - 2; j += 2) put2(x + 2, y + j, C("#1e5a78"));
      }
      glow(x + bw / 2, y + bh / 2, Math.max(bw, bh) * 0.9, col, 0.5);
    };
    const walker = (cx2, fy, WH, R, n) => {
      const q = WH / 80, g = (v) => Math.round(v * q), GL = D.lights[(n + 3) % 24] % 2 ? C("#7fe0ff") : C("#ffb030");
      const limb = (xA, yA, xB, yB, t, Rl) => {
        const nn = Math.max(Math.abs(xB - xA), Math.abs(yB - yA), 1);
        for (let i = 0; i <= nn; i++) {
          const px = Math.round(xA + (xB - xA) * i / nn), py = Math.round(yA + (yB - yA) * i / nn);
          for (let a = -t; a <= t; a++) put2(px + a, py, Math.abs(a) === t ? Rl[0] : a < 0 ? Rl[3] : Rl[1]);
        }
      };
      for (const [o, far] of [[-g(8), 1], [g(7), 0]]) {
        const fx = cx2 + o, Rl = far ? [R[0], R[0], R[1], R[2]] : R;
        box(fx - g(6), fy - g(5), g(14), g(5) + 1, Rl);
        limb(fx, fy - g(5), fx - g(6), fy - g(24), Math.max(1, g(2.6)), Rl);
        limb(fx - g(6), fy - g(24), fx + g(1), fy - g(42), Math.max(2, g(3.4)), Rl);
        disc(fx - g(6) + 0.5, fy - g(24), Math.max(2, g(4)), (d) => d > 0.72 ? Rl[0] : Rl[3]);
      }
      box(cx2 - g(12), fy - g(48), g(24), g(9), R);
      box(cx2 - g(16), fy - g(72), g(32), g(25), R);
      for (let j = 0; j < g(9); j++) for (let i = 0; i < g(11); i++) put2(cx2 + g(4) + i, fy - g(68) + j, i === 0 || j === 0 || j === g(9) - 1 ? R[0] : j < g(3) ? [255, 255, 255] : GL);
      for (let i = 0; i < g(26); i++) put2(cx2 - g(13) + i, fy - g(54), C("#f0cc30"));
      box(cx2 - g(19), fy - g(82), g(17), g(11), R);
      for (let j = 2; j < g(11) - 2; j += 3) put2(cx2 - g(3), fy - g(82) + j, C("#e04a30"));
      box(cx2 + g(6), fy - g(58), g(22), g(6), [R[0], STEEL[1], STEEL[2], STEEL[4]]);
      put2(cx2 + g(28), fy - g(55), C("#06070c"));
      glow(cx2 + g(9), fy - g(64), g(12), GL, 0.5);
    };
    const make = {
      // ----- a big ship's rooms -----
      gantry: (x, sp, n) => {
        const bw = 44 * U, Hh = Math.min(sp.h - 10 * U, 96 * U);
        if (Hh < 44 * U || sp.wide < bw) return 0;
        const y0 = sp.f - 1, cat = y0 - Math.round(Hh * 0.62);
        for (const px of [x, x + bw - 2]) for (let j = 0; j < Hh; j++) {
          put2(px, y0 - j, STEEL[3], 2);
          put2(px + 1, y0 - j, STEEL[1], 2);
          if (j % (6 * U) === 0) put2(px + (px === x ? 2 : -1), y0 - j, STEEL[2], 2);
        }
        for (let i = 0; i < bw; i++) {
          put2(x + i, y0 - Hh, STEEL[3], 2);
          put2(x + i, y0 - Hh + 1, STEEL[0], 2);
        }
        for (const [a, b] of [[x + 2, x + 8 * U], [x + bw - 8 * U, x + bw - 2]]) for (let i = a; i < b; i++) {
          put2(i, cat, STEEL[4], 2);
          put2(i, cat + 1, STEEL[0], 2);
          put2(i, cat - 3 * U, STEEL[2], 2);
          if ((i - a) % (3 * U) === 0) for (let j = 1; j < 3 * U; j++) put2(i, cat - j, STEEL[2], 2);
        }
        stripes(x + 2, y0 - Hh + 2, bw - 4, U, 2);
        lit(x + 3, y0 - Hh + 2 + U, n);
        lit(x + bw - 4, y0 - Hh + 2 + U, n + 1);
        if (D.dots[(n * 7 + 3) % 40] < 0.2) return bw + 5 * U;
        walker(x + (bw >> 1) - 2 * U, y0, Math.min(Hh * 0.86, 84 * U), WALKERS[D.lights[(n * 5 + 1) % 24] % WALKERS.length], n);
        return bw + 5 * U;
      },
      container: (x, sp, n) => {
        const bw = 30 * U, bh = 11 * U;
        if (sp.h < 14 * U || sp.wide < bw) return 0;
        const rows = Math.max(1, Math.min((sp.h - 8 * U) / bh | 0, 1 + Math.round(D.piles[(n * 3 + 1) % 40] * 5)));
        for (let i = 0; i < rows; i++) {
          const R = CRATES[(D.crates[n % 3] + i * 2 + n) % 5], y = sp.f - (i + 1) * bh, sh = i && D.piles[(n + i * 7) % 40] < 0.25 ? 4 * U : 0;
          box(x + sh, y, bw - sh, bh, R);
          for (let q = 3 * U; q < bw - sh - 2; q += 3 * U) for (let j = 2; j < bh - 2; j++) put2(x + sh + q, y + j, R[1]);
          for (let j = 0; j < bh; j++) for (let q = 0; q < bw - sh; q++) if (own2(x + sh + q, y + j)) s.flag[(y + j) * w + x + sh + q] |= 8;
          lit(x + sh + 2, y + 2, n + i);
        }
        return bw + 2 * U;
      },
      counter: (x, sp, n) => {
        const bw = 12 * U;
        if (sp.h < 7 * U || sp.wide < bw) return 0;
        box(x, sp.f - 4 * U, bw, 4 * U, [STEEL[0], C("#5a6270"), C("#8a94a4"), C("#dfe6ee")]);
        for (let i = 2 * U; i < bw - U; i += 3 * U) {
          put2(x + i, sp.f - 4 * U - 1, C("#c8ccd4"));
          put2(x + i + 1, sp.f - 4 * U - 1, C("#8a8e98"));
          put2(x + i, sp.f - 4 * U - 2, D.dots[(n + i) % 40] < 0.5 ? C("#e04a30") : C("#58c070"));
        }
        for (let i = U; i < bw - U; i++) put2(x + i, sp.c + 3 * U, i % 2 ? STEEL[2] : STEEL[3]);
        put2(x + (bw >> 1), sp.c + 3 * U + 1, LIGHTS[4]);
        return bw + U;
      },
      bed: (x, sp, n) => {
        const bw = 12 * U;
        if (sp.h < 9 * U || sp.wide < bw) return 0;
        const y = sp.f - 3 * U, used = D.dots[(n * 3 + 1) % 40] < 0.6;
        for (let i = 0; i < bw; i++) {
          put2(x + i, y, C("#aab4bc"));
          put2(x + i, y - 1, i < 3 * U ? [255, 255, 255] : used ? C("#7fc8c0") : C("#e6eef0"));
          if (i >= 3 * U && used) put2(x + i, y - 2, C("#a8e0d8"));
        }
        for (let j = 1; j < 3 * U; j++) {
          put2(x + 1, y + j, STEEL[1]);
          put2(x + bw - 2, y + j, STEEL[1]);
        }
        box(x + 3 * U, y - 9 * U, 6 * U, 4 * U, [STEEL[0], C("#0a1a12"), C("#0c2218"), C("#143424")]);
        for (let i = 1; i < 6 * U - 1; i++) put2(x + 3 * U + i, y - 7 * U - (i % 5 === 2 ? 1 : i % 5 === 3 ? -1 : 0), used ? LIGHTS[0] : C("#1e5a30"));
        for (let j = 0; j < 7 * U; j++) put2(x + bw, y + 2 * U - j, STEEL[3]);
        put2(x + bw - 1, y - 5 * U + 1, C("#bfe8ff"));
        put2(x + bw - 1, y - 5 * U + 2, C("#7fc8e0"));
        return bw + 3 * U;
      },
      cabinet: (x, sp) => {
        const bw = 6 * U, bh = Math.min(sp.h - 2 * U, 9 * U);
        if (bh < 5 * U) return 0;
        box(x, sp.f - bh, bw, bh, [STEEL[0], C("#8a96a0"), C("#c4ced6"), C("#f4f8fa")]);
        const mx = x + (bw >> 1), my = sp.f - bh + 3 * U;
        for (let i = -U; i <= U; i++) {
          put2(mx + i, my, C("#e03a30"));
          put2(mx, my + i, C("#e03a30"));
        }
        return bw + U;
      },
      stall: (x, sp) => {
        const bw = 6 * U, bh = Math.min(sp.h - 3 * U, 9 * U);
        if (bh < 5 * U) return 0;
        box(x, sp.f - bh, bw, bh - U, [STEEL[0], C("#7c8c94"), C("#b4c4cc"), C("#e8f0f4")]);
        for (let j = 2; j < bh - U - 1; j++) put2(x + bw - 2, sp.f - bh + j, C("#5c6c74"));
        put2(x + 2, sp.f - (bh >> 1), STEEL[4]);
        return bw;
      },
      sink: (x, sp) => {
        if (sp.h < 8 * U) return 0;
        const bw = 5 * U;
        for (let i = 0; i < bw; i++) {
          put2(x + i, sp.f - 3 * U, C("#f4f8fa"));
          put2(x + i, sp.f - 3 * U + 1, C("#8a96a0"));
        }
        for (let j = 2; j < 3 * U; j++) put2(x + (bw >> 1), sp.f - 3 * U + j, STEEL[2]);
        box(x, sp.f - 8 * U, bw, 4 * U, [STEEL[0], C("#3a6a88"), C("#7fc8e0"), C("#e0f8ff")]);
        return bw + U;
      },
      shower: (x, sp, n) => {
        if (sp.h < 8 * U) return 0;
        const bw = 5 * U, hy = sp.c + 3 * U;
        for (let j = sp.c + U + 1; j <= hy; j++) put2(x + 1, j, STEEL[3]);
        for (let i = 1; i < 4 * U; i++) put2(x + i, hy, STEEL[4]);
        for (let j = hy + 2; j < sp.f - 1; j += 2) for (let i = 2; i < 4 * U; i += 2) if (D.dots[(i + j + n) % 40] < 0.6) put2(x + i, j, C("#7fc8e0"));
        for (let i = 0; i < bw; i++) put2(x + i, sp.f - 1, C("#5c8ca0"));
        return bw + U;
      },
      booth: (x, sp, n) => {
        const bw = 13 * U;
        if (sp.h < 10 * U || sp.wide < bw) return 0;
        const aw = AWNINGS[D.blankets[(n * 5 + 2) % 12] % AWNINGS.length], ay = sp.f - 9 * U;
        for (const px of [x, x + bw - 1]) for (let j = 0; j < 9 * U; j++) put2(px, sp.f - 1 - j, STEEL[2]);
        for (let i = -U; i < bw + U; i++) for (let j = 0; j < 2 * U; j++) put2(x + i, ay + j, ((i + U) / (2 * U) | 0) % 2 ? aw[0] : aw[1]);
        for (let i = -U; i < bw + U; i += 2 * U) put2(x + i, ay + 2 * U, aw[0]);
        box(x + 1, sp.f - 4 * U, bw - 2, 4 * U, CRATES[D.crates[n % 3]]);
        for (let i = 2; i < bw - 2; i += 2) put2(x + i, sp.f - 4 * U - 1, LIGHTS[D.lights[(n * 3 + i) % 24]]);
        put2(x + (bw >> 1), ay + 2 * U + 1, LIGHTS[4]);
        glow(x + bw / 2, ay + 3 * U, 5 * U, LIGHTS[4], 0.5);
        return bw + 3 * U;
      },
      pod: (x, sp, n) => {
        const bw = 14 * U;
        if (sp.h < 9 * U || sp.wide < bw) return 0;
        const col = D.lights[n * 3 % 24] % 2 ? C("#7fe0ff") : C("#c080ff"), y = sp.f - 1;
        box(x, y - 2 * U, bw, 2 * U + 1, STEEL);
        for (let i = 1; i < bw - 1; i++) {
          const t = i / bw, hgt = Math.round((1.5 + 3.5 * Math.sin(Math.min(1, t * 1.25) * 3.14) ** 0.6) * U);
          for (let j = 0; j < hgt; j++) put2(x + i, y - 2 * U - 1 - j, j === hgt - 1 ? STEEL[0] : i < 3 * U ? STEEL[2] : j > hgt * 0.45 ? dith(x + i, j) < 0.7 ? col : [255, 255, 255] : C("#101826"));
        }
        for (let i = 5 * U; i < 10 * U; i++) put2(x + i, y - 3 * U - 1, C("#d8b090"));
        for (let j = sp.c + U + 1; j < y - 6 * U; j++) put2(x + 2 * U, j, j & 3 ? STEEL[1] : STEEL[3]);
        glow(x + bw / 2, y - 4 * U, 7 * U, col, 0.6);
        lit(x + bw - 2, y - U, n);
        return bw + 2 * U;
      },
      sofa: (x, sp, n) => {
        const bw = 10 * U;
        if (sp.h < 6 * U) return 0;
        const col = BLANKETS[D.blankets[(n * 7 + 1) % 12]], hi = [Math.min(255, col[0] * 1.35), Math.min(255, col[1] * 1.35), Math.min(255, col[2] * 1.35)];
        for (let i = 0; i < bw; i++) for (let j = 0; j < 2 * U; j++) put2(x + i, sp.f - 1 - U - j, j === 2 * U - 1 ? hi : col);
        for (let j = 0; j < 4 * U; j++) {
          put2(x, sp.f - 1 - U - j, j === 4 * U - 1 ? hi : col);
          put2(x + 1, sp.f - 1 - U - j, col);
        }
        for (const i of [1, bw - 2]) put2(x + i, sp.f - 1, STEEL[1]);
        return bw + 2 * U;
      },
      suit: (x, sp, n) => {
        if (sp.h < 10 * U) return 0;
        const col = D.lights[n * 5 % 24] % 2 ? C("#e8e4d8") : C("#e08a3c"), y = sp.f - 2 * U;
        disc(x + 2.5 * U, y - 6.4 * U, 1.7 * U, (d) => d > 0.7 ? STEEL[0] : C("#7fc8e0"), 2);
        for (let j = 0; j < 5 * U; j++) for (let i = 0; i < 5 * U; i++) if (!(j > 3 * U && i === 2 * U)) put2(x + i, y - 5 * U + j, i === 0 || i === 5 * U - 1 ? STEEL[0] : j === 0 ? [255, 255, 255] : col, 2);
        return 7 * U;
      },
      bench: (x, sp, n) => {
        const bw = 12 * U;
        if (sp.h < 8 * U || sp.wide < bw) return 0;
        const y = sp.f - 4 * U;
        for (let i = 0; i < bw; i++) {
          put2(x + i, y, C("#c8a070"));
          put2(x + i, y + 1, C("#5a4028"));
        }
        for (const i of [1, bw - 2]) for (let j = 2; j < 4 * U; j++) put2(x + i, y + j, STEEL[2]);
        box(x + U, y - 2 * U, 2 * U + 1, 2 * U, STEEL);
        box(x + 5 * U, y - 3 * U, 5 * U, 3 * U, [STEEL[0], C("#3a4458"), C("#66728c"), C("#a4b0c8")]);
        if (D.dots[(n * 3 + 5) % 40] < 0.6) {
          put2(x + 5 * U, y - 3 * U - 1, [255, 255, 255]);
          glow(x + 5 * U, y - 3 * U - 1, 4 * U, C("#9fe6ff"), 0.9);
        }
        for (let i = U; i < bw; i += 2 * U) {
          put2(x + i, sp.c + 3 * U + i % 3, STEEL[3]);
          put2(x + i, sp.c + 3 * U + 1 + i % 3, LIGHTS[D.lights[(n + i) % 24] % 3 + 1]);
        }
        return bw + 2 * U;
      },
      mirror: (x, sp) => {
        if (sp.h < 9 * U) return 0;
        box(x, sp.f - 9 * U, 4 * U, 6 * U, [C("#c8a050"), C("#5a90a8"), C("#9fd4e8"), C("#f0fcff")]);
        for (let i = 0; i < 4 * U; i++) put2(x + i, sp.f - 2 * U, C("#8a6a48"));
        return 5 * U;
      },
      // ----- crew: bunks with their blankets, lockers, a mess table, something green -----
      bunk: (x, sp, n) => {
        const bw = 9 * U;
        if (sp.h < 5 * U) return 0;
        const tiers = Math.max(1, Math.min(3, (sp.h - 2 * U) / (4 * U) | 0)), hgt = tiers * 4 * U;
        for (let j = 0; j <= hgt; j++) {
          put2(x, sp.f - 1 - j, STEEL[1]);
          put2(x + bw - 1, sp.f - 1 - j, STEEL[1]);
        }
        for (let t = 0; t < tiers; t++) {
          const y = sp.f - 1 - t * 4 * U - U;
          for (let i = 0; i < bw; i++) {
            put2(x + i, y, STEEL[0]);
            for (let j = 1; j <= U; j++) put2(x + i, y - j, i < 3 * U ? C("#f4f0e6") : j === U ? C("#d8d2c8") : C("#b4aea8"), 2);
          }
          const bl = BLANKETS[D.blankets[(n * 3 + t) % 12]];
          for (let i = 4 * U; i < bw - 1; i++) for (let j = 1; j <= U + 1; j++) put2(x + i, y - j, j === U + 1 ? [Math.min(255, bl[0] * 1.35), Math.min(255, bl[1] * 1.35), Math.min(255, bl[2] * 1.35)] : bl, 2);
        }
        return bw + U;
      },
      locker: (x, sp, n) => {
        const bw = 3 * U, bh = Math.min(sp.h - 2 * U, 8 * U);
        if (bh < 4 * U) return 0;
        const R = [STEEL[0], ...[["#2a5a56", "#3c7e78", "#62aea4"], ["#3a4458", "#56627e", "#8090b0"], ["#5a3424", "#804a30", "#b06c48"]][D.blankets[n % 12] % 3].map(C)];
        box(x, sp.f - bh, bw, bh, R);
        for (let i = 1; i < bw - 1; i++) {
          put2(x + i, sp.f - bh + 2 * U, STEEL[0]);
          put2(x + i, sp.f - bh + 2 * U + 2, STEEL[0]);
        }
        put2(x + bw - 2, sp.f - (bh >> 1), STEEL[4]);
        return bw;
      },
      table: (x, sp) => {
        const bw = 7 * U;
        if (sp.h < 6 * U) return 0;
        const y = sp.f - 3 * U;
        for (let i = 0; i < bw; i++) {
          put2(x + i, y, C("#c8a070"));
          put2(x + i, y + 1, C("#5a4028"));
        }
        for (let j = 2; j < 3 * U; j++) put2(x + (bw >> 1), y + j, STEEL[1]);
        for (const sx of [x - U, x + bw - U]) for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 2 * U; i++) put2(sx + i, sp.f - 1 - j, j === 2 * U - 1 ? C("#8a96aa") : STEEL[1]);
        put2(x + 2 * U, y - 1, [255, 255, 255]);
        for (let j = 1; j <= 2 * U; j++) put2(x + bw - 2 * U, y - j, j > U ? C("#3c8a50") : C("#58c070"));
        return bw + 2 * U;
      },
      plant: (x, sp) => {
        if (sp.h < 6 * U) return 0;
        for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 2 * U; i++) put2(x + U + i, sp.f - 1 - j, j === 2 * U - 1 ? C("#d08050") : C("#9a5030"));
        disc(x + 2 * U, sp.f - 4 * U, 2.2 * U, (d, px, py) => dith(px, py) < 0.25 && d > 0.5 ? null : d > 0.75 ? C("#1e5a30") : dith(px, py) < 0.5 ? C("#3c9a50") : C("#62c870"), 2);
        return 4 * U;
      },
      // ----- bridge: stations facing forward, each with its screens and a seat -----
      station: (x, sp, n) => {
        const bw = 8 * U;
        if (sp.h < 6 * U) return 0;
        for (let j = 0; j < 3 * U; j++) {
          put2(x + U, sp.f - 1 - j, STEEL[1]);
        }
        for (let i = 0; i < 2 * U + 1; i++) put2(x + i, sp.f - 1 - 2 * U, STEEL[3]);
        box(x + 4 * U, sp.f - 3 * U, 4 * U, 3 * U, STEEL);
        for (let i = 1; i < 4 * U - 1; i++) lit(x + 4 * U + i, sp.f - 3 * U + 1, n * 5 + i);
        const sc = LIGHTS[D.lights[n % 24] % 2 ? 3 : 0];
        for (let j = 0; j < 2 * U; j++) for (let i = 0; i < 3 * U; i++) put2(x + 5 * U + i, sp.f - 4 * U - 1 - j, i === 0 || j === 2 * U - 1 ? STEEL[0] : (i + j) % 3 ? sc : [255, 255, 255]);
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
        for (let i = 0; i < bw; i++) for (let j = 0; j < U; j++) put2(x + i, sp.f - 1 - j, STEEL[2]);
        for (let j = 0; j < 4 * U; j++) put2(x + U, sp.f - 1 - U - j, j > 3 * U - 1 ? C("#c05038") : C("#7a2c20"));
        for (let i = 0; i < 3 * U; i++) put2(x + U + i, sp.f - 1 - 2 * U, C("#c05038"));
        put2(x + 4 * U - 1, sp.f - 2 - 2 * U, LIGHTS[3]);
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
          if (cw > 4 * U) for (let j = 1; j < bh - 1; j++) put2(x + (bw - cw >> 1) + (cw >> 1), y - bh + j, Rc[1]);
          else put2(x + (bw >> 1), y - (bh >> 1) - 1, Rc[3]);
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
          for (let q = 0; q < 3 * U; q++) put2(x + i * 3 * U + q, sp.f - 3 * U, R[0], 2);
        }
        return cnt * 3 * U + U;
      },
      // ----- guns: what she fires, racked -----
      shells: (x, sp) => {
        const bw = Math.min(14 * U, sp.wide);
        if (sp.h < 6 * U || bw < 6 * U) return 0;
        const tip = D.kind2 ? C("#e04a30") : C("#f0cc30");
        for (let y = sp.f - 1; y - 4 * U > sp.c + U; y -= 4 * U) {
          for (let i = 0; i < bw; i++) put2(x + i, y, STEEL[1]);
          for (let i = U; i < bw - U; i += 2 * U) for (let q = 0; q < U; q++) {
            for (let j = 1; j <= 2 * U; j++) put2(x + i + q, y - j, j === 1 ? C("#7a5a1c") : q === 0 ? C("#f0cc50") : C("#b08a30"));
            for (let j = 0; j < U; j++) put2(x + i + q, y - 2 * U - 1 - j, tip);
          }
        }
        for (let y = sp.c + 2 * U; y < sp.f; y++) {
          put2(x, y, STEEL[3]);
          put2(x + bw - 1, y, STEEL[1]);
        }
        return bw + U;
      },
      missiles: (x, sp) => {
        const bw = Math.min(12 * U, sp.wide);
        if (sp.h < 5 * U || bw < 8 * U) return 0;
        for (let y = sp.f - 1; y - 3 * U > sp.c + U; y -= 3 * U) {
          for (let j = 0; j < 2 * U; j++) for (let i = U; i < bw - U; i++) {
            const nose = i >= bw - 3 * U, tail = i < 2 * U;
            put2(x + i, y - 1 - j, nose ? j === 2 * U - 1 ? C("#ff7a5a") : C("#c8382a") : tail ? STEEL[1] : j === 2 * U - 1 ? C("#f2f4f8") : j === 0 ? C("#7c8698") : C("#c2c8d4"));
          }
          for (let i = 0; i < bw; i += 4 * U) put2(x + i, y, STEEL[3]);
        }
        for (let y = sp.c + 2 * U; y < sp.f; y++) put2(x, y, STEEL[2]);
        return bw + U;
      },
      cells: (x, sp, n) => {
        const bw = 4 * U, bh = Math.min(sp.h - 2 * U, 8 * U);
        if (bh < 5 * U) return 0;
        box(x, sp.f - bh, bw, bh, STEEL);
        for (let j = 2; j < bh - 2; j++) for (let q = 0; q < Math.max(1, 2 * U - 2); q++) put2(x + U + q + (U > 1 ? 0 : 0), sp.f - bh + j, j % (2 * U) === 0 ? C("#1e5a78") : q ? C("#7fe0ff") : C("#d0f8ff"));
        put2(x + (bw >> 1), sp.f - bh - 1, C("#c88a48"));
        if (n % 2 === 0) glow(x + bw / 2, sp.f - bh / 2, bh * 0.9, C("#7fe0ff"), 0.45);
        return bw + U;
      },
      hoist: (x, sp) => {
        if (sp.h < 7 * U) return 0;
        for (let y = sp.c + U + 1; y < sp.f; y++) {
          put2(x + U, y, STEEL[3]);
          put2(x + U + 1, y, STEEL[1]);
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
    if (look === "crew") {
      if (!small2 && rh > 9 * U && rw > 16 * U) screen(Math.round(xa + rw * (0.25 + 0.5 * D.a)) - 3 * U, top + 2 * U + 1, 6 * U, 3 * U + 1, LIGHTS[3], 2);
      furnish([["bunk", "bunk", "locker", "locker", "plant"], ["table", "locker", "bunk", "plant", "bunk"], ["locker", "bunk", "table", "bunk", "locker"]][D.kind]);
    } else if (look === "bridge") {
      if (!small2 && rh > 9 * U) {
        const bw = Math.min(Math.round(rw * 0.5), 22 * U), bh = Math.min(7 * U, Math.round(rh * 0.38));
        screen(Math.round(cx - bw / 2 + (D.a - 0.5) * rw * 0.2), top + 2 * U + 1, bw, bh, LIGHTS[3], D.kind);
      }
      furnish([["rack", "station", "station", "chair", "station"], ["station", "chair", "station", "station", "rack"], ["rack", "rack", "station", "station", "station"]][D.kind2]);
    } else if (look === "cargo") {
      furnish(D.order < 0.5 ? ["crates", "crates", "drums", "crates"] : ["drums", "crates", "crates", "crates"], xa + U, xb - U);
    } else if (look === "weapons" || look === "magazine") {
      const has = (kind) => guns.includes(kind), main = has("missile") && has("cannon") ? D.order < 0.5 ? "missiles" : "shells" : has("missile") ? "missiles" : has("beam") && !has("cannon") ? "cells" : "shells", side = has("beam") && main !== "cells" ? "cells" : main === "shells" ? "ammo" : "hoist";
      furnish(D.kind === 0 ? [main, "hoist", side, "console", side] : D.kind === 1 ? ["console", side, "hoist", main, main] : [side, main, "console", "hoist", main]);
    } else if (look === "fuel") {
      const R = TANKS[D.tint], kind = small2 ? 0 : D.kind;
      if (kind === 1 && rh >= 12 * U) {
        const rows = Math.max(1, Math.min(3, rh / (8 * U) | 0)), th = Math.min(7 * U, ((rh - 2 * U) / rows | 0) - U);
        for (let i = 0; i < rows; i++) {
          const y = mid.f - (i + 1) * (th + U);
          tube(xa + 3 * U, y, rw - 6 * U, th, R, true, 2);
          stripes(xa + 3 * U + Math.round((rw - 6 * U) * (0.2 + 0.5 * D.a)), y + 1, 2 * U, th - 2, 2);
          for (const sx of [xa + 5 * U, xb - 6 * U]) for (let j = 0; j < U; j++) for (let q = 0; q < 2 * U; q++) put2(sx + q, y + th + j, STEEL[2], 2);
        }
      } else if (kind === 2 && rh >= 10 * U) {
        const rad = Math.min(rh * 0.4, 9 * U), cnt = Math.max(1, (rw - 2 * U) / (rad * 2 + 2 * U) | 0), gap = (rw - cnt * rad * 2) / (cnt + 1);
        for (let i = 0; i < cnt; i++) {
          const sx = xa + gap * (i + 1) + rad * (2 * i + 1), sp = span(Math.round(sx - 2 * U), Math.round(sx + 2 * U)) || mid, sy = sp.f - 2 * U - rad;
          disc(sx, sy, rad, (d, px, py) => {
            const lx = (px - sx) / rad, ly = (py - sy) / rad, t = lx * 0.5 + ly * 0.7;
            return d > 0.9 ? R[0] : Math.abs(py + 0.5 - sy) < U * 0.6 ? R[1] : t < -0.45 ? R[4] : t < -0.1 ? R[3] : t < 0.4 ? R[2] : R[1];
          }, 2);
          for (let j = 0; j < 2 * U; j++) for (let q = -2 * U; q <= 2 * U; q++) if (Math.abs(q) > 2 * U - 2 - j || j === 2 * U - 1) put2(sx + q, sp.f - 1 - j, STEEL[2], 2);
        }
      } else {
        const cnt = Math.max(1, Math.round(rw / (12 * U))), tw = Math.max(4, Math.min(10 * U, ((rw - 2 * U) / cnt | 0) - 2 * U)), gap = (rw - cnt * tw) / (cnt + 1);
        for (let i = 0; i < cnt; i++) {
          const x = Math.round(xa + gap * (i + 1) + tw * i), sp = span(x, x + tw - 1);
          if (!sp || sp.h < 5 * U) continue;
          const y = sp.c + 3 * U, bh = sp.f - y;
          tube(x, y, tw, bh, R, false, 2);
          if (bh > 8 * U) stripes(x + 1, y + Math.round(bh * 0.3), tw - 2, 2 * U, 2);
          for (let j = 0; j < Math.min(bh - 4, 6 * U); j++) put2(x + tw - 2, sp.f - 2 - j, j < Math.round(D.dots[i] * 6 * U) ? LIGHTS[0] : STEEL[0], 2);
          for (let j = sp.c + U + 1; j < y; j++) {
            put2(x + (tw >> 1), j, STEEL[3], 2);
            put2(x + (tw >> 1) + 1, j, STEEL[1], 2);
          }
          put2(x + 1, sp.f - 2, C("#e04a30"), 2);
        }
      }
    } else if (look === "reactor") {
      const kind = small2 ? 0 : D.kind, hot = kind === 1 ? ramp("#1e5a78", "#3aa0d0", "#9fe6ff", "#f0fcff") : ramp("#8a2a14", "#f0701e", "#ffd24a", "#fffbe0");
      const core = (sx, sy, R) => {
        glow(sx, sy, R * 2.6, hot[1], 1);
        for (const [dx, dy] of [[1, 0], [-1, 0]]) for (let i = R * 1.1; i < rw; i++) {
          const x = Math.round(sx + dx * i);
          put2(x, sy - 1, C("#2a5a6a"));
          put2(x, sy, (x & 3) === 0 ? C("#d0f8ff") : C("#7fe0ff"));
          put2(x, sy + 1, C("#1c3c4a"));
          if ((x - xa) % (6 * U) === 0) for (let j = -2; j <= 2; j++) put2(x, sy + j, STEEL[3]);
        }
        for (let y = Math.round(sy + R); y < mid.f; y++) for (let q = -U; q <= U; q++) put2(sx + q, y, q < 0 ? STEEL[3] : STEEL[1]);
        for (let y = mid.c + U + 1; y < sy - R; y++) {
          put2(sx - 1, y, STEEL[3]);
          put2(sx, y, STEEL[1]);
        }
        disc(sx, sy, R * 1.2, (d, px, py) => {
          const up = px + py < sx + sy;
          return d > 0.9 ? STEEL[0] : d > 0.74 ? up ? STEEL[4] : STEEL[2] : d > 0.68 ? STEEL[0] : d > 0.5 ? dith(px, py) < 0.5 ? hot[0] : hot[1] : d > 0.3 ? dith(px, py) < 0.4 ? hot[1] : hot[2] : hot[3];
        }, 5);
        for (let a = 0; a < 8; a++) put2(sx + Math.cos(a * 0.785 + 0.39) * R * 0.98, sy + Math.sin(a * 0.785 + 0.39) * R * 0.98, STEEL[0], 5);
      };
      if (kind === 1 && rh >= 12 * U) {
        const x = Math.round(cx), y0 = mid.c + 3 * U, y1 = mid.f - 2 * U;
        glow(cx, cy, rh * 0.9, hot[1], 1);
        for (let y = y0; y <= y1; y++) for (let q = -2 * U; q <= 2 * U; q++) {
          const a = Math.abs(q) / (2 * U), band = (y - y0) % (4 * U) === 0;
          put2(x + q, y, band ? q < 0 ? STEEL[4] : STEEL[2] : a > 0.8 ? STEEL[0] : a > 0.5 ? hot[1] : a > 0.2 ? hot[2] : hot[3], 5);
        }
        for (const y of [y0 - 2 * U, y1 + 1]) box(x - 4 * U, y, 8 * U + 1, 2 * U, STEEL, 4);
        for (const sx of [x - 7 * U, x + 5 * U]) for (let y = y0 + U; y < y1 - 2 * U; y += 3 * U) box(sx, y, 3 * U, 2 * U, [STEEL[0], C("#6a3a1c"), C("#b06a30"), C("#e8a860")], 4);
      } else if (kind === 2 && rw > rh * 1.9 && rh >= 9 * U) {
        const R = Math.min(rh * 0.3, rw * 0.16);
        core(Math.round(cx - rw * 0.22), Math.round(cy), R);
        core(Math.round(cx + rw * 0.22), Math.round(cy), R);
      } else core(Math.round(cx), Math.round(cy), Math.max(2, Math.min(rw, rh) * 0.34));
      if (!small2) {
        for (let x = xa + 1; x < xb; x++) if (own2(x, fl[x - X0])) put2(x, fl[x - X0], ((x - xa) / (2 * U) | 0) % 2 ? C("#f0cc30") : C("#18180c"), 2);
        const at = D.order < 0.5 ? xa + 2 * U : xb - 6 * U, sp = span(at, at + 3 * U);
        if (sp && rw > 22 * U) make.console(at, sp, 3);
      }
    } else if (look === "engine") {
      const rows = Math.max(1, rh / (9 * U) | 0), th = Math.max(3, Math.min(6 * U, ((rh - U) / rows | 0) - 2 * U)), R = [STEEL[0], C("#2a3244"), C("#434e66"), C("#6c7a96"), C("#a0aec8")], x1 = small2 ? xb - U : xb - 6 * U, block = !small2 && D.kind === 2 && rows > 1;
      if (block) {
        const y0 = top + 3 * U, bh = mid.f - y0 - U;
        box(xa + 2 * U, y0, x1 - xa - 2 * U, bh, R, 3);
        for (let x = xa + 3 * U; x < x1 - U; x += 2) for (let y = y0 + 2; y < y0 + bh * 0.45; y++) put2(x, y, R[x % 4 ? 3 : 1]);
        const sy = Math.round(y0 + bh * 0.7);
        glow((xa + x1) / 2, sy, bh * 0.6, C("#4fd8ff"), 0.8);
        for (let x = xa + 4 * U; x < x1 - 2 * U; x++) for (let j = -U; j <= U; j++) put2(x, sy + j, j === 0 ? C("#e0fbff") : Math.abs(j) === U ? STEEL[0] : x & 3 ? C("#4fd8ff") : C("#b8f4ff"), 4);
      } else for (let i = 0; i < rows; i++) {
        const y = Math.round(top + U + 1 + (i + 0.5) * (rh - U) / rows - th / 2);
        tube(xa + U, y, x1 - xa - U, th, R, true, 3);
        for (let x = xa + U + 3 * U; x < x1 - 1; x += 6 * U) for (let j = 0; j < th; j++) {
          put2(x, y + j, R[0]);
          put2(x + 1, y + j, j < th * 0.4 ? R[4] : R[2]);
        }
        for (let x = xa + U; x < x1; x++) {
          put2(x, y + th + (U > 1 ? 1 : 0), (x - xa) % (3 * U) ? C("#4fd8ff") : C("#e0fbff"), 3);
          tone(x, y + th + 1 + (U > 1 ? 1 : 0), 1.3, C("#4fd8ff"), 0.2);
        }
      }
      if (!small2) {
        box(x1 + U, top + 3 * U, 3 * U, Math.max(4 * U, mid.f - top - 5 * U), STEEL, 3);
        for (let j = 0; j < 6; j++) lit(x1 + U + 1 + j % Math.max(1, 3 * U - 2), top + 3 * U + 2 + j * 2, j);
      }
    } else if (look === "hangar") {
      for (let x = xa + 1; x < xb; x++) {
        put2(x, top + 5 * U, STEEL[3], 2);
        put2(x, top + 5 * U + 1, STEEL[0], 2);
        if ((x - xa) % (4 * U) === 0) put2(x, top + 5 * U - 1, STEEL[1], 2);
      }
      for (let i = 0, x = xa + 30 * U; x < xb - 20 * U; x += (70 + Math.round(D.piles[i % 40] * 60)) * U, i++) {
        const drop = (6 + Math.round(D.dots[i % 40] * 14)) * U, y = top + 5 * U + 2;
        box(x - 3 * U, y, 7 * U, 3 * U, [STEEL[0], C("#6a5a1c"), C("#b0942c"), C("#f0cc50")], 2);
        for (let j = 0; j < drop; j++) put2(x, y + 3 * U + j, STEEL[3], 2);
        put2(x - 1, y + 3 * U + drop, STEEL[4], 2);
        put2(x + 1, y + 3 * U + drop, STEEL[4], 2);
        put2(x, y + 3 * U + drop + 1, STEEL[4], 2);
      }
      furnish(D.order < 0.5 ? ["gantry", "gantry", "crates", "gantry", "gantry", "drums", "gantry"] : ["gantry", "crates", "gantry", "gantry", "gantry", "ammo", "gantry"], xa + 6 * U, xb - 6 * U);
      for (let x = xa + 1; x < xb; x++) if (own2(x, fl[x - X0])) put2(x, fl[x - X0], ((x - xa) / (3 * U) | 0) % 2 ? C("#f0cc30") : C("#18180c"), 2);
    } else if (look === "well") {
      for (let y = top; y <= bot; y++) for (let x = xa; x <= xb; x++) {
        const e = Math.min(x - xa, xb - x);
        put2(x, y, e < 2 * U ? ((y - top) / (2 * U) | 0) % 2 ? C("#d6a828") : C("#221e18") : (x - xa) % (8 * U) === 0 ? STEEL[0] : (y - top) % (10 * U) === 0 ? STEEL[2] : C("#161a24"), 2);
      }
      stripes(xa + 3 * U, bot - 2 * U, rw - 6 * U, 2 * U, 2);
      for (const lx of [xa + 4 * U, xb - 4 * U]) for (let y = top + 3 * U; y < bot - U; y += 8 * U) {
        put2(lx, y, LIGHTS[1]);
        glow(lx, y, 5 * U, LIGHTS[1], 0.5);
      }
      if (rw > 60 * U && rh > 50 * U) walker(Math.round(cx), bot - 2 * U, Math.min(rh - 12 * U, 80 * U), WALKERS[D.tint], 2);
    } else if (look === "hold") {
      for (let x = xa + 1; x < xb; x++) {
        put2(x, top + 4 * U, STEEL[3], 2);
        put2(x, top + 4 * U + 1, STEEL[0], 2);
      }
      furnish(D.order < 0.5 ? ["container", "container", "crates", "container", "drums", "container"] : ["container", "drums", "container", "container", "crates", "container"], xa + 3 * U, xb - 3 * U);
    } else if (look === "mess") {
      if (!small2 && rh > 9 * U && rw > 24 * U) screen(Math.round(xa + rw * (0.2 + 0.6 * D.a)) - 4 * U, top + 2 * U + 1, 8 * U, 4 * U, LIGHTS[3], 1);
      furnish([["table", "table", "counter", "table", "plant"], ["counter", "table", "table", "plant", "table"], ["table", "plant", "table", "table", "counter"]][D.kind]);
    } else if (look === "medbay") {
      furnish(D.order < 0.5 ? ["bed", "bed", "cabinet", "bed", "console"] : ["cabinet", "bed", "bed", "console", "bed"]);
    } else if (look === "berths") {
      furnish(D.order < 0.5 ? ["bunk", "bunk", "locker", "bunk", "bunk", "locker", "locker"] : ["locker", "bunk", "bunk", "bunk", "locker", "bunk"]);
    } else if (look === "quarters") {
      if (!small2 && rh > 9 * U && rw > 30 * U) screen(Math.round(xa + rw * (0.5 + 0.3 * D.a)) - 3 * U, top + 2 * U + 1, 6 * U, 3 * U + 1, LIGHTS[3], 2);
      furnish([["bunk", "locker", "mirror", "table", "plant", "sofa"], ["sofa", "table", "mirror", "locker", "bunk", "plant"], ["mirror", "bunk", "locker", "plant", "sofa", "table"]][D.kind]);
    } else if (look === "heads") {
      furnish(D.order < 0.5 ? ["stall", "stall", "sink", "shower", "shower"] : ["shower", "shower", "sink", "stall", "stall"]);
    } else if (look === "market") {
      furnish(D.order < 0.5 ? ["booth", "booth", "crates", "booth"] : ["booth", "crates", "booth", "booth", "drums"]);
    } else if (look === "sim") {
      furnish(D.order < 0.5 ? ["pod", "pod", "console", "pod", "rack"] : ["rack", "pod", "pod", "console", "pod"]);
    } else if (look === "lounge") {
      if (rh > 14 * U && rw > 30 * U) {
        const wx = xa + 5 * U, ww = rw - 10 * U, wy = top + 3 * U, wh = Math.min(rh - 12 * U, 30 * U);
        for (let j = 0; j < wh; j++) for (let i = 0; i < ww; i++) {
          const fr = i === 0 || j === 0 || i === ww - 1 || j === wh - 1 || i % (14 * U) === 0, d = Math.hypot(i - ww * (0.3 + 0.4 * D.a), j - wh * 2.3) / (wh * 1.9);
          put2(wx + i, wy + j, fr ? STEEL[3] : d < 1 ? d > 0.965 ? C("#bfe8ff") : dith(i + (j * 3 >> 2), j) < 0.3 + D.b * 0.3 ? C("#2e7a84") : C("#1e4a78") : (i * 7 + j * 13 + (D.c * 50 | 0)) % 61 === 0 ? [255, 255, 255] : C("#04060c"), 2);
        }
      }
      furnish([["sofa", "plant", "table", "sofa", "plant"], ["table", "sofa", "sofa", "plant", "table"], ["plant", "sofa", "table", "plant", "sofa"]][D.kind]);
    } else if (look === "warroom") {
      const R = Math.round(Math.min(rh * 0.3, 26 * U)), hx = Math.round(cx), ty = mid.f - 4 * U, wy = ty - Math.round(R * 1.3);
      if (rw > 60 * U && rh > 20 * U) {
        const sw = Math.min(30 * U, Math.round(rw * 0.2)), sh = Math.min(12 * U, Math.round(rh * 0.3));
        screen(xa + 6 * U, top + 3 * U, sw, sh, LIGHTS[3], 0);
        screen(xb - 6 * U - sw, top + 3 * U, sw, sh, LIGHTS[0], 1);
      }
      furnish(["station", "rack", "station", "station"], xa + 3 * U, hx - Math.round(R * 1.5));
      furnish(["station", "station", "rack", "chair"], hx + Math.round(R * 1.5), xb - 3 * U);
      box(hx - Math.round(R * 1.2), ty, Math.round(R * 2.4), 4 * U, STEEL, 4);
      for (let i = -R; i <= R; i += 2) put2(hx + i, ty, LIGHTS[3]);
      for (let j = 1; j < R * 2.3; j++) for (let i = -R; i <= R; i++) if (dith(hx + i, ty - j) < 0.2 * (1 - j / (R * 2.3))) tone(hx + i, ty - j, 1.3, LIGHTS[3], 0.3);
      disc(hx, wy, R * 0.85, (d, px, py) => d > 0.9 ? LIGHTS[3] : (px + py) % 5 === 0 || Math.abs(py + 0.5 - wy) < 0.6 || Math.abs(px + 0.5 - hx) < 0.6 ? C("#3aa0d0") : dith(px, py) < 0.3 ? C("#1e5a78") : null, 2);
      glow(hx, wy, R * 1.9, LIGHTS[3], 0.7);
    } else if (look === "corridor") {
      const P1 = C("#96642c"), P2 = C("#4a3010");
      for (let x = xa + 1; x < xb; x++) {
        const f = fl[x - X0];
        if (f < 0) continue;
        put2(x, top + 2 * U + 1, (x - xa) % (13 * U) === 0 ? STEEL[4] : P1, 2);
        put2(x, top + 2 * U + 2, P2, 2);
        if ((x - xa) % (8 * U) === 4 * U && rh > 6 * U) put2(x, f - 1, T2.lamp, 2);
      }
      if (rh >= 12 * U) for (let i = 0, x = xa + (8 + Math.round(D.a * 14)) * U; x < xb - 10 * U; x += (26 + Math.round(D.piles[i % 40] * 22)) * U, i++) {
        const sp = span(x, x + 7 * U);
        if (!sp) continue;
        const dh = Math.min(sp.h - 5 * U, 9 * U);
        box(x, sp.f - dh, 7 * U, dh, [STEEL[0], T2.wall[0], T2.wall[1], STEEL[3]], 2);
        for (let j = 2; j < dh - 1; j++) put2(x + 3 * U, sp.f - dh + j, STEEL[0], 2);
        put2(x + 8 * U, sp.f - (dh >> 1) - 1, LIGHTS[D.lights[i % 24] % 3]);
      }
    } else if (look === "airlock") {
      const dh = Math.max(6 * U, Math.min(rh - 6 * U, 30 * U)), dw = 9 * U;
      box(xa + 3 * U, mid.f - dh, dw, dh, [C("#ffb030"), C("#0c0e14"), C("#141822"), C("#1c2230")], 4);
      for (let j = 2; j < dh - 1; j++) put2(xa + 3 * U + (dw >> 1), mid.f - dh + j, STEEL[0], 4);
      furnish(["suit", "suit", "locker", "console"], xa + 15 * U, xb - 12 * U);
      for (let x = xa + 1; x <= xb; x++) if (x > xb - 16 * U && own2(x, fl[x - X0])) put2(x, fl[x - X0], ((x - xa) / (2 * U) | 0) % 2 ? C("#f0cc30") : C("#18180c"), 2);
      glow(xb - 6 * U, cy, rh * 0.7, LIGHTS[1], 0.6);
    } else if (look === "lift") {
      for (let y = top; y <= bot; y++) for (let x = xa; x <= xb; x++) put2(x, y, x === xa || x === xb ? STEEL[2] : (y - top) % (10 * U) === 0 ? STEEL[1] : C("#0b0d14"), 2);
      const r1 = xa + Math.round(rw * 0.2), r2 = xb - Math.round(rw * 0.2), mx = Math.round(cx);
      for (let y = top + 1; y < bot; y++) {
        put2(r1, y, STEEL[3]);
        put2(r2, y, STEEL[3]);
        if ((y - top) % (5 * U) === 0) {
          put2(r1 + 1, y, STEEL[4]);
          put2(r2 - 1, y, STEEL[4]);
        }
      }
      for (const sy of r.stopsY || []) {
        for (let j = 0; j < 9 * U; j++) {
          put2(xa, sy - j, C("#ffb030"));
          put2(xb, sy - j, C("#ffb030"));
        }
        for (let x = xa; x <= xb; x++) put2(x, sy + 1, STEEL[4]);
        put2(xa + 1, sy - 10 * U, LIGHTS[0]);
        put2(xb - 1, sy - 10 * U, LIGHTS[0]);
      }
      const ch = Math.min(22 * U, rh >> 1), cw = r2 - r1 - 3, stops = r.stopsY || [], at = stops.length ? stops[D.a * stops.length | 0] - ch : top + 4 * U + Math.round(D.a * (rh - ch - 8 * U)), cyT = Math.max(top + 2 * U, at);
      for (let y = top + 1; y < cyT; y++) put2(mx, y, y & 1 ? STEEL[1] : STEEL[3]);
      box(r1 + 2, cyT, cw, ch, [STEEL[0], C("#56627e"), C("#7482a0"), C("#c4d0e8")], 4);
      box(r1 + 4, cyT + 3 * U, cw - 4, Math.max(3, Math.min(9 * U, ch - 8 * U)), [STEEL[0], C("#806a30"), C("#ffdf9a"), C("#fff6d0")], 3);
      stripes(r1 + 3, cyT + ch - 2 * U - 1, cw - 2, U);
      lit(mx, cyT + 1, 1);
      glow(mx, cyT + ch / 2, ch, T2.lamp, 0.5);
    } else if (look === "workshop") {
      furnish(D.order < 0.5 ? ["bench", "rack", "bench", "drums", "crates"] : ["drums", "bench", "bench", "rack", "crates"]);
    } else if (look === "range") {
      if (rw > 30 * U && rh > 8 * U) {
        box(xa + 3 * U, mid.f - 4 * U, 8 * U, 4 * U, STEEL);
        make.ammo(xa + 12 * U, mid);
        for (let i = 0; i < 3; i++) {
          const tx = xb - (6 + i * 9) * U, tyc = mid.f - 6 * U;
          if (tx < xa + 30 * U) break;
          for (let j = 0; j < 4 * U; j++) put2(tx, mid.f - 1 - j, STEEL[2]);
          disc(tx + 0.5, tyc, 2.6 * U, (d) => d > 0.8 ? STEEL[0] : d > 0.55 ? [240, 240, 232] : d > 0.3 ? C("#e04a30") : [255, 255, 255], 2);
        }
        for (let x = xa + 19 * U; x < xb - 10 * U; x += 3) put2(x, mid.f - 6 * U, x % 9 ? C("#5a4a1c") : C("#ffd24a"));
      }
    } else if (look === "engineering") {
      for (let x = xa + 1; x < xb; x++) {
        put2(x, top + 2 * U + 1, (x & 3) === 0 ? C("#d0f8ff") : C("#7fe0ff"), 2);
        put2(x, top + 2 * U + 2, C("#1c3c4a"), 2);
      }
      furnish(D.order < 0.5 ? ["console", "rack", "console", "cells", "rack"] : ["rack", "cells", "console", "console", "rack"]);
    } else if (look === "ready") {
      if (!small2 && rh > 9 * U && rw > 30 * U) screen(Math.round(xa + rw * 0.5) - 6 * U, top + 2 * U + 1, 12 * U, 5 * U, LIGHTS[3], 0);
      furnish(D.order < 0.5 ? ["locker", "locker", "suit", "table", "locker", "suit"] : ["suit", "locker", "table", "suit", "locker", "locker"]);
    }
    if (r.ladder && rh >= 8 * U && rw > 16 * U) {
      const lx = D.b < 0.5 ? xa + 3 * U : xb - 5 * U;
      for (let y = top; y < bot; y++) {
        put2(lx, y, STEEL[3], 2);
        put2(lx + 2 * U, y, STEEL[1], 2);
        if ((y - top) % (3 * U) === U) for (let i = 1; i < 2 * U; i++) put2(lx + i, y, STEEL[4], 2);
      }
    }
  }

  // src/layout.js
  var mix = (a, b, c) => {
    let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 1274126177) | 0;
    h = Math.imul(h ^ h >>> 13, 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
  var fix = (v) => Math.round(v * 1e4) / 1e4;
  var word = (s) => {
    let h = 7;
    for (const c of String(s)) h = Math.imul(h, 31) + c.charCodeAt(0) | 0;
    return h;
  };
  var EDGE = 0.7;
  var APART = 2.4;
  var layoutFrom = (seed) => 1 + (seed >>> 0) % 9973;
  function modulesOf(rows) {
    const out = [];
    rows.forEach((row, deck) => {
      const sum = row.reduce((a, r) => a + r[1], 0);
      let t = 0;
      row.forEach(([type, share, id], n) => {
        const t1 = t + share / sum;
        out.push({ id: id || deck + "." + n, type, deck, t0: fix(t), t1: fix(t1) });
        t = t1;
      });
    });
    return out;
  }
  var free = (type) => type !== "engine" && type !== "bridge";
  function shuffled(type, n) {
    const seed = word(type.id || type.name), need = (rows) => {
      const last = rows.length - 1, has = (r, d) => r[d].some((m) => m[0] === "weapons");
      return (!has(type.rows, 0) || has(rows, 0)) && (!has(type.rows, last) || has(rows, last));
    };
    const own2 = type.rows.map((row, d) => row.map(([t, share], i) => [t, share, d + "." + i])), twins = (row) => row.reduce((a, m, i) => a + (i && m[0] === row[i - 1][0] ? 1 : 0), 0), same = (row, d) => row.every((m, i) => m[2] === d + "." + i);
    let best = null, score = 1e9;
    for (let go = 0; go < 10; go++) {
      let at = go * 97;
      const r = () => mix(seed, n, at++), rows = own2.map((row) => row.map((m) => m.slice()));
      for (const row of rows) {
        const where = row.map((m, i) => i).filter((i) => free(row[i][0])), pool = where.map((i) => row[i]);
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(r() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        where.forEach((i, k) => row[i] = pool[k]);
      }
      for (let d = 1; d < rows.length; d++) {
        const a = rows[d - 1], b = rows[d], i = Math.floor(r() * a.length), j = Math.floor(r() * b.length);
        if (free(a[i][0]) && free(b[j][0]) && a[i][0] !== b[j][0] && Math.abs(a[i][1] - b[j][1]) < 0.07) {
          const q = a[i];
          a[i] = b[j];
          b[j] = q;
          if (!need(rows)) {
            b[j] = a[i];
            a[i] = q;
          }
        }
      }
      for (const row of rows) {
        const kept = row.filter((m) => !free(m[0])).reduce((a, m) => a + m[1], 0), all = row.reduce((a, m) => a + m[1], 0);
        let sum = 0;
        for (const m of row) if (free(m[0])) {
          m[1] *= 0.86 + r() * 0.28;
          sum += m[1];
        }
        for (const m of row) if (free(m[0])) m[1] = fix(m[1] * (all - kept) / sum);
      }
      const bad = rows.reduce((a, row, d) => a + twins(row) * 2 + (row.filter((m) => free(m[0])).length > 1 && same(row, d) ? 1 : 0), 0);
      if (bad < score) {
        score = bad;
        best = rows;
      }
      if (!bad) break;
    }
    return best;
  }
  function layoutOf(type, n = 0) {
    n = Math.floor(Math.abs(+n || 0));
    const was = modulesOf(type.rows);
    if (type.car || type.wheels) return { ...type, layout: 0, modules: was };
    const rows = n ? shuffled(type, n) : type.rows, now = modulesOf(rows), last = rows.length - 1;
    const slide = (t0, t1, side) => {
      if (!n) return 0;
      const deck = side === "bot" ? last : 0, mid = (t0 + t1) / 2, on = was.find((m) => m.deck === deck && mid >= m.t0 && mid <= m.t1);
      if (!on || !free(on.type)) return 0;
      const to = now.find((m) => m.id === on.id && m.deck === deck) || now.filter((m) => m.deck === deck)[was.filter((m) => m.deck === deck).indexOf(on)];
      if (!to || !free(to.type)) return 0;
      const nose = now.find((m) => m.type === "bridge"), stern = now.find((m) => m.deck === deck && m.type === "engine"), half = (t1 - t0) / 2, pods = Math.max(0, ...(type.pods || []).filter((p) => p[4] === side).map((p) => p[1] + 0.03)), lo = Math.min(Math.max(stern ? stern.t1 : 0, pods) + half, mid), hi = Math.max((nose && nose.deck === deck ? nose.t0 : 0.88) - half, mid);
      return Math.max(lo, Math.min(hi, (to.t0 + to.t1) / 2 + (mid - (on.t0 + on.t1) / 2) * 0.5)) - mid;
    };
    const move = (list, side) => list && list.map((b) => {
      const d = slide(b[0], b[1], side);
      return d ? [fix(b[0] + d), fix(b[1] + d), ...b.slice(2)] : b;
    });
    const taken = [], guns = (type.guns || []).map(([t, side, kind]) => {
      const deck = side === "bot" ? last : 0, all = now.filter((m2) => m2.type === "weapons");
      if (!all.length) return [t, side, kind];
      const mine = all.filter((m2) => m2.deck === deck), pool = mine.length ? mine : all, at = t + slide(t, t, side), room2 = (m2) => (m2.t1 - m2.t0) * type.len - 2 * EDGE, load = (m2) => taken.filter((q) => q[0] === m2.id && q[2] === side).length;
      const cost = (m2) => Math.max(0, m2.t0 - at, at - m2.t1) + (load(m2) * APART > room2(m2) ? 1 : 0) + load(m2) * 0.12, m = pool.reduce((a, b) => cost(b) < cost(a) - 1e-9 ? b : a), e = Math.min(EDGE / type.len, (m.t1 - m.t0) / 2), lo = m.t0 + e, hi = m.t1 - e;
      let x = Math.max(lo, Math.min(hi, at)), gap = -1, spot = x;
      for (let i = 0; i <= 24; i++) {
        const q = i ? lo + (hi - lo) * (i - 1) / 23 : x, near = Math.min(99, ...taken.filter((o) => o[2] === side).map((o) => Math.abs(o[1] - q) * type.len));
        if (near >= APART && (gap < APART || Math.abs(q - x) < Math.abs(spot - x))) {
          spot = q;
          gap = near;
        } else if (gap < APART && near > gap) {
          spot = q;
          gap = near;
        }
      }
      taken.push([m.id, spot, side]);
      return [fix(spot), side, kind, m.id];
    });
    const mast = type.mast && fix(type.mast + slide(type.mast, type.mast, "top"));
    return { ...type, rows, guns, mast, blocks: move(type.blocks, "top"), under: move(type.under, "bot"), cont: type.cont && type.cont.map((b) => move([b], b[3])[0]), layout: n, modules: now };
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
      rows: [[["engine", 0.16], ["weapons", 0.14], ["crew", 0.14], ["weapons", 0.14], ["crew", 0.12], ["weapons", 0.12], ["bridge", 0.18]], [["engine", 0.16], ["reactor", 0.2], ["crew", 0.24], ["cargo", 0.2], ["crew", 0.2]], [["engine", 0.16], ["fuel", 0.14], ["weapons", 0.18], ["cargo", 0.18], ["weapons", 0.16], ["fuel", 0.18]]],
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
      rows: [[["engine", 0.14], ["weapons", 0.12], ["crew", 0.12], ["weapons", 0.12], ["crew", 0.1], ["weapons", 0.12], ["cargo", 0.1], ["bridge", 0.18]], [["engine", 0.14], ["reactor", 0.2], ["crew", 0.18], ["cargo", 0.16], ["crew", 0.16], ["cargo", 0.16]], [["engine", 0.14], ["fuel", 0.1], ["weapons", 0.18], ["cargo", 0.14], ["weapons", 0.12], ["fuel", 0.1], ["weapons", 0.22]]],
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
      rows: [[["engine", 0.22], ["reactor", 0.12], ["crew", 0.14], ["weapons", 0.12], ["bridge", 0.4]]],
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
      rows: [[["engine", 0.18], ["reactor", 0.12], ["cargo", 0.12], ["weapons", 0.12], ["crew", 0.12], ["bridge", 0.34]]],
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
  for (const id in TYPES) {
    const c = SHIP_TYPES[id];
    TYPES[id].id = id;
    if (c) Object.assign(TYPES[id], { role: c.role, maker: c.maker, field: c.field.slice() }, c.livery ? { livery: c.livery } : null);
  }
  var CUT = Object.fromEntries(Object.entries({ ...CUTS, ...COCKPIT_CUTS }).map(([id, c]) => [id, { grid: c.rows.split("/").map((r) => r.replace(/(\d+)(.)/g, (_, n, ch) => ch.repeat(+n))), gw: c.w, gh: c.h, sill: c.sill }]));
  for (const id in CUT) if (TYPES[id]) TYPES[id].glass = id;
  for (const id in HULLS) if (CUT[HULLS[id].cockpit]) HULLS[id].glass = HULLS[id].cockpit;
  for (const id in HULLS) {
    const c = COCKPITS[HULLS[id].cockpit];
    if (c) Object.assign(HULLS[id], { role: c.role, maker: c.maker, field: c.field.slice() });
  }
  var MARKS = {
    reactor: ["11111111111", "15*5*5*5*51", "14141414141", "15*5*5*5*51", "11111111111"],
    fuel: ["..111.....111..", ".15541...15541.", "15bb31.1.15bb31", "14bb31.1.14bb31", ".13321...13321.", "..111.....111.."],
    cargo: ["1111111111111", "1444144414441", "1333133313331", "1333133313331", "1333133313331", "1bb1bb1bb1bb1", "1111111111111"],
    weapons: ["1111111", "1bccbb1", "1333331", "1311131", "1222221", "1111111"]
  };
  var HULL_OF = Object.fromEntries(Object.keys(COCKPITS).filter((id) => COCKPITS[id].hull).map((id) => [id, COCKPITS[id].hull]));
  var CONT = [["#3a2a16", "#8a6434", "#b08848", "#dab46c"], ["#123c3a", "#2a726c", "#3c9488", "#7fd4c0"], ["#3a1a14", "#8a3c28", "#b05438", "#e08a5c"], ["#1c2030", "#3c4660", "#566486", "#8ea0c0"], ["#2c2c2c", "#666a6a", "#8a9090", "#c4caca"]].map((r) => r.map((hx) => [parseInt(hx.slice(1, 3), 16), parseInt(hx.slice(3, 5), 16), parseInt(hx.slice(5, 7), 16)]));
  var STRAP = [[26, 24, 24], [214, 180, 60], [240, 236, 220]];
  var DIGITS = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001", "111100111001111", "111100111101111", "111001001010010", "111101111101111", "111101111001111"];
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
    const laid = layoutOf(base, opt.layout === "seed" ? layoutFrom(seed) : opt.layout), geared = opt.gear ? withGear(laid) : laid, sp = scaled(round ? { ...geared, sec: smoothSec(geared.sec) } : geared, k), BELL = sp.ground ? 0 : BELL_PX * k, rnd = mulberry2(seed), w = sp.w, h = sp.h, n = w * h;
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
      layout: laid.layout,
      rows: laid.rows,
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
      wheels: [],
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
    const att = new Uint8Array(n), ax = new Int16Array(n), ay = new Int16Array(n), ai = new Uint8Array(n), keep = new Uint8Array(n), atts = [null], tag = (p, kind, i, j, id) => {
      att[p] = kind;
      ax[p] = i;
      ay[p] = j;
      ai[p] = id;
    };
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
      atts.push({ q: hash(cy, x1, seed + 41) * 3 | 0, hh });
      const id = atts.length - 1;
      for (let x = x1 - BELL; x < x1 + 2; x++) {
        const r = hh + Math.round((x1 - x) / BELL * 2);
        for (let y = cy - r; y <= cy + r; y++) if (x >= 0 && y >= 0 && y < h && !part[P(x, y)]) {
          part[P(x, y)] = 4;
          shade[P(x, y)] = 0.5 + (y - cy) / (r + 1) * 0.45;
          tag(P(x, y), 1, x - (x1 - BELL), y - cy, id);
        }
      }
    };
    for (const [t0, t1, bh, la, lb] of sp.blocks || []) block(t0, t1, bh, la, lb, true);
    for (const [t0, t1, bh, la, lb] of sp.under || []) block(t0, t1, bh, la, lb, false);
    for (const [t0, t1, gap, ph, side] of sp.pods || []) {
      const up = side === "top", x0 = tx(t0) + BELL, x1 = tx(t1), xm = x0 + x1 >> 1;
      atts.push({ len: x1 - x0, ph, up, q: hash(x0, ph + (up ? 7 : 0), seed + 43) * 3 | 0 });
      const id = atts.length - 1;
      for (let k2 = 1; k2 <= ph; k2++) for (let x = x0 + (k2 === 1 || k2 === ph ? 1 : 0); x <= x1 - Math.round((up ? k2 - 1 : ph - k2) * 0.8); x++) {
        const y = up ? topY[xm] - gap - k2 : botY[xm] + gap + k2;
        if (y >= 0 && y < h && !part[P(x, y)]) {
          part[P(x, y)] = 2;
          shade[P(x, y)] = up ? 0.1 + 0.7 * (1 - k2 / ph) : 0.3 + 0.6 * (k2 / ph);
          tag(P(x, y), 2, x - x0, k2, id);
        }
      }
      for (const sx of [x0 + 3, x1 - 8]) for (let x = sx; x < sx + 3; x++) for (let k2 = 0; k2 <= gap + 2; k2++) {
        const y = up ? topY[x] - k2 : botY[x] + k2;
        if (y >= 0 && y < h && !part[P(x, y)]) {
          part[P(x, y)] = 3;
          shade[P(x, y)] = 0.6;
          tag(P(x, y), 3, x - sx, k2, id);
        }
      }
      bell(up ? topY[xm] - gap - (ph >> 1) - 1 : botY[xm] + gap + (ph >> 1) + 1, Math.max(2, (ph >> 1) - 2), x0);
    }
    for (const [t0, t1, ch, side] of sp.cont || []) {
      const up = side === "top";
      let x = tx(t0);
      while (x < tx(t1) - 6) {
        const cw = (9 + (rnd() * 5 | 0)) * k, col = 1 + (rnd() * 5 | 0), tall = rnd() < 0.8 ? ch : ch - 3 * k;
        atts.push({ cw, tall, up, num: 1 + (hash(x, tall + (up ? 3 : 0), seed + 47) * 98 | 0), strap: hash(x, col, seed + 48) < 0.5 ? 0 : 1 });
        const id = atts.length - 1;
        for (let i = 0; i < cw; i++) for (let k2 = 1; k2 <= tall; k2++) {
          const y = up ? topY[x + i] - k2 : botY[x + i] + k2;
          if (y < 0 || y >= h || part[P(x + i, y)]) continue;
          part[P(x + i, y)] = 5;
          tag(P(x + i, y), 5, i, k2, id);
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
          shade[P(x, y)] = j >= 2 * k && !sp.dead ? 2 : 1.5;
        }
        s.wheels.push({ x: cx, y: by + (3 * k >> 1), r: r + k, pad: true });
        s.foot = Math.max(s.foot || 0, Math.min(h, by + 3 * k) - 1);
        continue;
      }
      const cy = sp.axle ? Math.round(h * sp.axle) : by + Math.round(r * 0.35), low = Math.min(h - 1, cy + r) - (sp.dead ? k : 0);
      s.wheels.push({ x: cx, y: cy, r, pad: false });
      s.foot = Math.max(s.foot || 0, Math.min(h - 1, low));
      for (let y = cy - r; y <= low; y++) for (let x = cx - r; x <= cx + r; x++) {
        let d = Math.hypot(x - cx, y - cy) / (r + 0.3);
        if (sp.dead && y > low - 2 * k && Math.abs(x - cx) <= r) d = Math.min(d, 0.95);
        if (d > 1 || x < 0 || x >= w || y < 0 || y >= h) continue;
        part[P(x, y)] = 6;
        shade[P(x, y)] = r0 < 3 && d <= 0.55 ? Math.hypot(x - cx, y - cy) <= 0.75 * k ? 0.3 : 0.56 : d;
      }
    }
    const lamps = [];
    if (sp.mast) {
      const x = tx(sp.mast);
      let y = 0;
      while (y < h && !part[P(x, y)]) y++;
      const kind = hash(x, 31, seed) * 4 | 0;
      const cell = (dx, j, fit) => {
        for (let b = 0; b < k; b++) for (let a = 0; a < k; a++) {
          const xx = x + dx * k + a, yy = y - (j - 1) * k - 1 - b;
          if (xx < 0 || xx >= w || yy < 0 || part[P(xx, yy)]) continue;
          const p = P(xx, yy);
          part[p] = 3;
          shade[p] = 0.5;
          tag(p, 4, dx, j, 0);
          if (fit) keep[p] = 1;
        }
      };
      const pole = (dx, j0, j1) => {
        for (let j = j0; j <= j1; j++) cell(dx, j, false);
      }, lamp = (dx, j, c) => {
        const yy = y - j * k;
        if (yy >= 0) for (let a = 0; a < k; a++) lamps.push([x + dx * k + a, yy, c]);
      };
      if (kind === 0) {
        pole(0, 1, 9);
        for (const dx of [-2, -1, 1]) cell(dx, 6, dx !== -1);
        for (const dx of [-1, 1]) cell(dx, 3, true);
        lamp(0, 9, [255, 70, 50]);
      } else if (kind === 1) {
        pole(0, 1, 9);
        for (const dx of [-2, -1, 1]) cell(dx, 7, false);
        cell(-2, 8, true);
        cell(1, 8, true);
        lamp(0, 9, [255, 70, 50]);
      } else if (kind === 2) {
        for (const dx of [-2, -1, 0, 1]) cell(dx, 1, dx === 0);
        pole(-1, 2, 9);
        pole(1, 2, 6);
        lamp(-1, 9, [255, 70, 50]);
        lamp(1, 6, [255, 214, 120]);
      } else {
        for (let j = 1; j <= 6; j++) {
          cell(-1, j, false);
          cell(1, j, false);
          if (j & 1) cell(0, j, true);
        }
        pole(0, 7, 9);
        lamp(0, 9, [255, 70, 50]);
      }
    }
    for (const f of sp.bells) {
      const a = topY[BELL + 1], b = botY[BELL + 1];
      bell(Math.round(a + (b - a) * f), Math.max(2, Math.round((b - a) / sp.bells.length * 0.3)), BELL);
    }
    const decks = sp.rows.length, deckY = [];
    for (let d = 0; d <= decks; d++) deckY.push(Math.round(yT + (yB - yT) * d / decks));
    s.decks = sp.rows.map((_, d) => ({ y0: deckY[d], y1: deckY[d + 1] - 1 }));
    sp.rows.forEach((row, d) => {
      let t = 0;
      const sum = row.reduce((a, r) => a + r[1], 0);
      for (const [type, share] of row) {
        const x0 = d === 0 || t > 0 ? tx(t) : BELL, x1 = tx(t + share / sum);
        t += share / sum;
        const r = { id: s.rooms.length, deck: d, type, label: ROOMS2[type].label, crewed: ROOMS2[type].crewed, x0: t - share / sum < 1e-6 ? 0 : x0, x1: t > 0.999 ? w - 1 : x1 - 1, y0: d === 0 ? 0 : deckY[d], y1: d === decks - 1 ? h - 1 : deckY[d + 1] - 1, total: 0, left: 0, air: 1, fire: 0, open: 0, dead: false, hurt: false, airless: false };
        s.rooms.push(r);
        for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) if (part[P(x, y)]) s.room[P(x, y)] = r.id;
      }
    });
    const H = fac.hull.map(rgb), A = fac.accent.map(rgb), WIN = rgb(fac.win), put2 = (arr, p, c) => {
      arr[p * 3] = c[0];
      arr[p * 3 + 1] = c[1];
      arr[p * 3 + 2] = c[2];
    };
    const gl = glassAt(s, part, P, CUT[sp.glass] || sp.glassCut || GLASS2[fac.glass], sp.gearF || 1), hatch = hatchAt(s, part, P, gl, fac.door);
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
        put2(s.pc, p, c);
        s.plate[p] = s.plate0[p] = 1;
        continue;
      }
      if (pt === 4) {
        const B = atts[ai[p]], dx = ax[p], dy = ay[p], half = B.hh + Math.round((BELL - dx) / BELL * 2), mouth = half - 1 - Math.floor(dx / k), h1 = Math.round(BELL * 0.42), h2 = Math.round(BELL * 0.74);
        let lb = 4.2 - v * 3;
        if (B.q === 1) lb += x & 1 ? 0.5 : 0;
        else if (B.q === 0) lb += dx === h1 || dx === h2 ? -1.4 : dx === h1 + 1 || dx === h2 + 1 ? 0.7 : 0;
        else if (Math.abs(dy) === Math.max(1, half >> 1)) lb -= 1.2;
        c = H[clamp(Math.round(lb), 1, 5)];
        if (dx >= BELL - k && dx < BELL) c = (dy & 1) === 0 ? H[5] : H[2];
        else if (dx >= k && dx < 3 * k) c = [c[0] * 0.8 + 14, c[1] * 0.7 + 8, c[2] * 0.66 + 6];
        if (dx < 2 * k && Math.abs(dy) <= mouth) {
          const f = Math.abs(dy) / Math.max(1, mouth), deep = dx >= k ? 0.82 : 1;
          c = (f < 0.34 ? [255, 246, 214] : f < 0.75 ? [190, 245, 255] : [96, 176, 255]).map((q) => q * deep);
          s.flag[p] = 2;
          keep[p] = 1;
        }
        hp = 2;
      } else if (pt === 3) {
        c = A[1];
        hp = 1;
        if (att[p] === 4 && keep[p]) c = A[2];
        else if (att[p] === 3 && ax[p] === 1 && ay[p] & 1) {
          c = A[2];
          keep[p] = 1;
        }
      } else if (pt === 5) {
        const C2 = CONT[tint[p] - 1], B = atts[ai[p]];
        c = C2[v > 0.8 ? 0 : v < 0.1 ? 3 : v < 0.4 ? 2 : 1];
        hp = 1;
        if (B) {
          const i = ax[p], cw = B.cw, tc = B.tall, ry = B.up ? B.tall - ay[p] : ay[p] - 1;
          if (i === k || i === cw - 1 - k) c = ry >= k && ry < 2 * k ? STRAP[2] : STRAP[B.strap];
          else if ((i === k + 1 || i === cw - 2 - k) && (ry === 1 || ry === tc - 2)) c = C2[3];
          else if (tc >= 7) {
            const nd = cw >= 11 ? 2 : 1, nw = nd * 4 - 1, gx = i - Math.floor((cw - nw) / 2), gy = ry - Math.floor((tc - 5) / 2);
            if (gx >= -1 && gx <= nw && gy >= -1 && gy <= 5) {
              c = C2[1];
              if (gx >= 0 && gx < nw && gy >= 0 && gy < 5 && gx % 4 < 3 && DIGITS[nd === 2 && gx < 3 ? B.num / 10 | 0 : B.num % 10][gy * 3 + gx % 4] === "1") c = C2[3];
            }
          }
        }
      } else {
        const band = hull && (Math.abs(x - stripe[0]) < 3 || Math.abs(x - stripe[1]) < 2), line2 = hull && (sp.car ? Math.abs(y - h * (sp.spear ?? 0.665) * (sp.gearF || 1)) < k / 2 + 0.01 && x > tx(0.08) && x < tx(0.96) : Math.abs(v0 - 0.56) < 0.03 && x > tx(0.24) && x < tx(0.76) && hash(x >> 4, 3, seed) > 0.3);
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
        if (att[p] === 2) {
          const B = atts[ai[p]], dx = ax[p], j = ay[p], end = B.len - Math.round((B.up ? j - 1 : B.ph - j) * 0.8), mid = j > B.ph * 0.34 && j <= B.ph * 0.67 + 0.5, band2 = Math.round(B.len * 0.56);
          if (mid && dx > end - 3 * k && dx <= end - k) c = H[1];
          else if (dx > end - 4 * k && dx <= end - 3 * k) c = A[clamp(lv - 3, 0, 2)];
          else if (mid && dx >= 3 * k && dx < 9 * k && Math.floor(dx / k) % 2 === 1) c = H[Math.max(1, lv - 2)];
          else if (B.q === 0 && dx >= band2 && dx < band2 + 2 * k) c = A[clamp(lv - 3, 0, 2)];
          else if (B.q === 1 && (dx === band2 || dx === band2 + 2 * k)) c = A[clamp(lv - 3, 0, 2)];
          else if (j === (B.up ? 2 : B.ph - 1) && dx % (3 * k) === k && lv < 6) c = H[lv + 1];
        }
      }
      if (keep[p]) {
      } else if (edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1)) c = H[0];
      else if (edge(x, y - 2) && pt !== 4 && !s.flag[p]) c = H[6];
      put2(s.pc, p, c);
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
          put2(s.pc, q, j < port / 3 ? WIN : [WIN[0] * 0.75, WIN[1] * 0.75, WIN[2] * 0.75]);
          s.flag[q] = 1;
        }
        for (let i = 0; i < port; i++) if (inPort(i, 0)) put2(s.pc, P(x + i, y - 1), H[1]);
      }
    }
    if (!sp.car && !sp.wheels) {
      for (const r of s.rooms) if (r && MARKS[r.type]) {
        const rows = MARKS[r.type], mw = rows[0].length * k, mh = rows.length * k, D = s.decks[r.deck], mx = Math.round((Math.max(r.x0, BELL) + r.x1 - mw) / 2), my = Math.round((D.y0 + D.y1 - mh) / 2) + 1;
        const fits = (x02) => {
          if (x02 < r.x0 + 2 * k || x02 + mw > r.x1 - k || !clear(x02 - k, my - k, x02 + mw + k, my + mh + k)) return false;
          for (let y = my - k; y < my + mh + k; y++) for (let x = x02 - k; x < x02 + mw + k; x++) {
            const p = P(x, y);
            if (part[p] !== 1 || edge(x, y - 1) || edge(x, y + 1)) return false;
          }
          return true;
        };
        let x0 = null;
        for (let i = 0; i <= r.x1 - r.x0 && x0 == null; i++) for (const q of [mx - i, mx + i]) if (fits(q)) {
          x0 = q;
          break;
        }
        if (x0 == null) continue;
        for (let y = my - k; y < my + mh + k; y++) for (let x = x0 - k; x < x0 + mw + k; x++) {
          const q = P(x, y);
          if (s.flag[q]) {
            s.flag[q] = 0;
            put2(s.pc, q, H[3]);
          }
        }
        for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) {
          const c = rows[Math.floor(y / k)][Math.floor(x / k)], q = P(x0 + x, my + y);
          if (c === ".") continue;
          if (c === "*") {
            put2(s.pc, q, [255, 150, 60]);
            s.flag[q] = 1;
          } else put2(s.pc, q, c >= "a" ? A[c.charCodeAt(0) - 97] : H[+c]);
        }
      }
    }
    const grade = gradeFor(opt.grade, base.cockpit || base.grade || hullId || base.id);
    paintGlass(s, gl, H, WIN, seed, GLASS_GRADES[grade].plate);
    if (hatch) paintHatch(s, hatch, H, A);
    if (sp.car && !sp.ownTrim) carTrim(s, part, P, gl, topY, bot0, A, BELL, !!sp.wheels);
    if (sp.art) sp.art(s, { part, P, gl, hatch, topY, botY, H, A, k, seed });
    for (const [lx, ly, lc] of lamps) {
      const p = P(lx, ly);
      if (part[p] !== 3) continue;
      put2(s.pc, p, lc);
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
      const ring2 = edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1) || k > 1 && (edge(x - k, y) || edge(x + k, y) || edge(x, y - k) || edge(x, y + k));
      if (ring2) return [3, y > botY[x] - 2 * k ? FR[1] : FR[2]];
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
      put2(s.ic, p, c);
      s.inner[p] = part[p] === 3 || part[p] === 5 ? 1 : 2;
      if (part[p] === 1 || part[p] === 2) {
        const f = frameAt(x, y, r);
        if (f) {
          s.frame[p] = f[0];
          put2(s.fc, p, f[1]);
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
    for (const [t, side, kind, mod] of sp.guns) {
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
      if (mod) {
        const m = sp.modules.find((q) => q.id === mod);
        if (m) {
          const i = sp.modules.indexOf(m) + 1;
          if (s.rooms[i] && s.rooms[i].type === "weapons") room2 = i;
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
    s.glass = { x0: gl.x0, x1: gl.x1, sill: gl.sill, panes: gl.panes, lights: gl.lights, mask: gl.kind, grade };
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
      const ring2 = [];
      for (let y = 1; y < h - 1; y++) for (let x = Math.max(1, gx0 - k); x <= Math.min(w - 2, nx + k); x++) {
        if (zone[P(x, y)] !== -2 || !hull(x, y) || !hull(x - 1, y) || !hull(x + 1, y) || !hull(x, y - 1) || !hull(x, y + 1)) continue;
        let near = false;
        for (let j = -k; j <= k && !near; j++) for (let i = -k; i <= k && !near; i++) near = x + i >= 0 && x + i < w && y + j >= 0 && y + j < h && zone[P(x + i, y + j)] >= 0;
        if (near) ring2.push(P(x, y));
      }
      for (const p of ring2) zone[p] = -1;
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
  function gradeFor(asked, key) {
    if (asked != null && !Object.prototype.hasOwnProperty.call(GLASS_GRADES, asked)) throw new Error("ship-gen: no grade of glass " + asked);
    return asked || (typeof key === "string" && Object.prototype.hasOwnProperty.call(GLASS_GRADES, key) ? key : gradeOf(key));
  }
  var paneAt = (s, p) => !!s.glass && s.glass.mask[p] === 2;
  var paneStage = (left) => left <= 0 ? 3 : left <= 0.5 ? 2 : left < 1 ? 1 : 0;
  function glassState(s) {
    if (!s.glass || !s.glass.mask) return null;
    const m = s.glass.mask;
    let n = 0, left = 0, open = 0;
    for (let p = 0; p < m.length; p++) if (m[p] === 2) {
      n++;
      left += s.plate[p] / (s.plate0[p] || 1);
      if (!s.plate[p]) open++;
    }
    if (!n) return null;
    left /= n;
    open /= n;
    return { grade: s.glass.grade, stage: open > 0.5 ? 3 : left < 0.6 ? 2 : left < 1 ? 1 : 0, left, open };
  }
  function paintGlass(s, gl, H, WIN, seed, thick = 1) {
    const { w, scale: k } = s, q = 2 / k, at = (x, y) => x < gl.x0 || x > gl.x1 || y < 0 || y >= s.h ? 0 : gl.kind[y * w + x], put2 = (p, c) => {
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
        put2(p, c2);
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
      put2(p, c);
      s.plate[p] = s.plate0[p] = thick;
      s.flag[p] = lit ? 1 : 4;
    }
    for (let x = gl.x0; x <= gl.x1; x++) if (at(x, gl.sill)) for (const [dy, c] of [[1, H[0]], [2, H[5]]]) {
      const p = (gl.sill + dy) * w + x;
      if (s.plate0[p] && !gl.kind[p]) put2(p, c);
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
    const { w, h, scale: k } = s, put2 = (x, y, c) => {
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
      for (; y < gl.sill && part[P(x, y)] === 1 && !(gl.kind[P(x, y)] > 0); y++) if (!outline(x, y)) put2(x, y, IVORY[y - topY[x] <= k ? 6 : y - topY[x] <= 2 * k ? 5 : 4]);
    }
    const L = w - BELL, at = (u) => Math.round(BELL + u * L), R = 3 * k;
    if (!wheeled) for (const u of [0.22, 0.82]) {
      const cx = at(u), by = bot[cx];
      for (let y = by - R; y < by; y++) for (let x = cx - R - k; x <= cx + R + k; x++) {
        const d = Math.hypot((x - cx) / (R + k), (y - by) / R);
        if (d > 1.05 || outline(x, y)) continue;
        const p = P(x, y);
        put2(x, y, d > 0.8 ? [s.pc[p * 3] * 0.55, s.pc[p * 3 + 1] * 0.55, s.pc[p * 3 + 2] * 0.55] : [s.pc[p * 3] * 0.85, s.pc[p * 3 + 1] * 0.85, s.pc[p * 3 + 2] * 0.85]);
      }
    }
    for (const [u0, u1] of [[0.96, 1.01], [0, 0.07]]) for (let x = at(u0); x < Math.min(w, at(u1)); x++) {
      const by = bot[x];
      if (by < 0) continue;
      for (let y = by - 2 * k + 1; y <= by; y++) if (!outline(x, y) || y === by) put2(x, y, y === by - 2 * k + 1 ? A[2] : A[1]);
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
    const { w, scale: k } = s, put2 = (x, y, c) => {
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
        put2(d.x, y, H[2]);
        put2(d.x + d.w - 1, y, H[2]);
      }
      const hx = d.x + 2 * k, hy = d.y + Math.min(2 * k, d.h - 2);
      for (let i = 0; i < 2 * k; i++) {
        put2(hx + i, hy, A[2]);
        put2(hx + i, hy + 1, A[0]);
      }
      return;
    }
    if (!d.side) {
      for (let x = d.x; x < d.x + d.w; x++) for (let y = d.y; y < d.top[x]; y++) {
        const j = y - d.y;
        put2(x, y, j === 0 || x === d.x || x === d.x + d.w - 1 ? H[0] : j === 1 && k > 1 ? H[6] : haz(x, 0));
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
      if (c) put2(x, y, c);
    }
    if (d.kind === "blast") {
      for (let y = L.y + 1; y < L.y + L.h - 1; y++) put2(cx, y, H[0]);
      for (const yy of [L.y + Math.round(L.h * 0.28), L.y + Math.round(L.h * 0.7)]) for (let x = L.x + k; x < L.x + L.w - k; x++) if (x !== cx) {
        put2(x, yy, H[6]);
        if (k > 1) put2(x, yy + 1, H[1]);
      }
    }
    if (d.kind === "plug") {
      const py = L.y + 3 * k, R = 1.5 * k + 0.2;
      for (let j = -2 * k; j <= 2 * k; j++) for (let i = -2 * k; i <= 2 * k; i++) {
        const r = Math.hypot(i, j);
        if (r <= R + 0.6) put2(cx + i, py + j, r > R - 0.4 ? H[0] : j < 0 && i <= 0 ? [200, 230, 250] : [30, 50, 80]);
      }
      for (let x = cx - 2 * k; x <= cx + 2 * k; x++) put2(x, cy + 2 * k, H[6]);
    }
    if (d.kind === "iris") for (let a = 0; a < 8; a++) for (let r = 1; r < L.w / 2 - 1; r++) {
      const an = a * 0.785 + r * 0.14 / k, x = Math.round(cx + Math.cos(an) * r), y = Math.round(cy + Math.sin(an) * r * L.h / L.w);
      if (inD(x, y, -1)) put2(x, y, H[1]);
    }
    if (d.kind === "double") {
      for (let y = L.y + 2 * k; y < L.y + L.h; y++) put2(cx, y, H[0]);
      for (const side of [-1, 1]) for (let y = L.y + 4 * k; y < L.y + 6 * k; y++) for (let i = 0; i < 2 * k; i++) put2(cx + (side < 0 ? -1 - 2 * k : 1 + k) + i, y, [40, 60, 90]);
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
        if (pl < s.plate0[p] && paneAt(s, p)) {
          const st = paneStage(pl / s.plate0[p]), q = hash(x, y, 91), a = st > 1 ? q < 0.5 ? 0.62 : 0.3 : q < 0.3 ? 0.5 : 0.08;
          r += (206 - r) * a;
          g += (220 - g) * a;
          b += (236 - b) * a;
        } else k = 1 - 0.2 * (s.plate0[p] - pl);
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
  function punch(s, cx, cy, r, pow, rnd, out, core = 0.55, round = false) {
    const { w, h } = s, R = r + 2.2, x0 = Math.max(0, Math.floor(cx - R)), x1 = Math.min(w - 1, Math.ceil(cx + R)), y0 = Math.max(0, Math.floor(cy - R)), y1 = Math.min(h - 1, Math.ceil(cy + R));
    let any = false, plates = 0, inners = 0;
    const proof = round && !!s.glass && !!s.glass.grade && GLASS_GRADES[s.glass.grade].takes.shot === 0;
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
      if (proof && s.plate[p] && paneAt(s, p)) {
        if (d <= rr && s.sc[p] < 1) s.sc[p]++;
        continue;
      }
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
    collision: { kind: "slug", hole: 8.4, punch: 9, ram: true },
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
    const round = !w.ram;
    return (s.plate[Math.floor(y) * s.w + Math.floor(x)] | 0) >= w.punch ? punch(s, x, y, w.hole, 2, rnd, out, 0, round) : punch(s, x, y, w.hole, w.punch, rnd, out, 1, round);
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
    if (s.changed && (!s.capital || (s.shedIn = (s.shedIn | 0) - 1) < 0)) {
      s.shedIn = 4;
      for (const piece of shed(s)) ev.push({ what: "piece", piece });
    }
    for (const t of s.turrets) if (t.stun > 0) t.stun = Math.max(0, t.stun - dt);
    if (!s.lost && destroyed(s)) {
      s.lost = true;
      ev.push({ what: "destroyed", by: s.breached ? "reactor" : "hull" });
    }
    return ev;
  }

  // src/blast.js
  var BAYER3 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];
  var FLAVOURS = {
    fuel: {
      pal: [16777198, 16772768, 16761930, 16025126, 13388316, 9054232],
      smoke: [3025452, 1710106, 789260]
    },
    oil: {
      pal: [16771242, 16562246, 15233050, 12860942, 9183242, 5509640],
      smoke: [2235418, 1183245, 460037]
    },
    reactor: {
      pal: [16777215, 14744319, 9887487, 5676287, 15767110, 11159588],
      smoke: [15659768, 13029080, 9871020]
    },
    electric: {
      pal: [16777215, 14872319, 10798847, 7113466, 4478672, 2502284],
      smoke: [10001058, 7369340, 5000792]
    },
    chemical: {
      pal: [16777188, 15661714, 12245570, 8302630, 5144094, 2772502],
      smoke: [7372390, 5266506, 3292206]
    }
  };
  var FLAVOUR_NAMES = Object.keys(FLAVOURS);
  var FLASH = 16776428;
  function bayerAt(x, y) {
    return (BAYER3[y & 3][x & 3] + 0.5) / 16;
  }
  var nextSprite = 1;
  function newSprite(w, h) {
    return { w, h, data: new Uint8ClampedArray(w * h * 4), id: nextSprite++ };
  }
  function put(s, x, y, c) {
    let o = (y * s.w + x) * 4;
    s.data[o] = c >> 16 & 255, s.data[o + 1] = c >> 8 & 255, s.data[o + 2] = c & 255, s.data[o + 3] = 255;
  }
  function mulberry3(a) {
    return () => {
      a |= 0, a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var hyp = (x, y) => Math.sqrt(x * x + y * y);
  var PLAIN = /* @__PURE__ */ new Map();
  function plainPuff(flav, r, density) {
    let k = flav + ":" + r + ":" + density, s = PLAIN.get(k);
    if (s) return s;
    s = newSprite(2 * r + 1, 2 * r + 1);
    let [lit, body, shadow] = FLAVOURS[flav].smoke;
    for (let j = 0; j < s.h; j++)
      for (let i = 0; i < s.w; i++) {
        let dx = i - r, dy = j - r, e = hyp(dx, dy) / (r + 0.5);
        e > 1 || BAYER3[j & 3][i & 3] >= density * 4 - (e > 0.7 ? 3 : 0) || put(s, i, j, dx + dy < -r * 0.5 ? lit : dx + dy > r * 0.6 ? shadow : body);
      }
    return PLAIN.set(k, s), s;
  }
  var RADII = [8, 12, 16, 24, 32, 48, 64];
  function snapR(r) {
    return RADII.reduce((b, v) => Math.abs(v - r) < Math.abs(b - r) ? v : b, RADII[0]);
  }
  var variants = (R) => R >= 48 ? 2 : 3;
  var framesOf = (R) => R >= 48 ? 16 : R >= 24 ? 14 : 10;
  var shapeOf = (R, v) => (R >= 48 ? ["billow", "lopsided"] : R >= 24 ? ["round", "lopsided", "billow"] : ["burst", "round", "lopsided"])[v];
  function fireballPainter(flav, R, v, f) {
    let F = FLAVOURS[flav], shape = shapeOf(R, v), N = framesOf(R), seed = R * 7919 + v * 104729 + flav.length * 31 + flav.charCodeAt(0) * 977 | 0, r = mulberry3(seed), n = shape === "billow" ? 48 : shape === "burst" ? 14 : 24, rag = Array.from({ length: n }, (_, k) => shape === "burst" ? k % 2 ? 0.42 + r() * 0.2 : 0.86 + r() * 0.14 : 0.72 + r() * 0.28), lumps = shape === "billow" ? Array.from({ length: 9 }, () => [r() * 6.28, 0.3 + r() * 0.45, 0.18 + r() * 0.16]) : [], th = r() * 6.28, ct = Math.cos(th), st = Math.sin(th), lop = shape === "lopsided", t = f / (N - 1), rad = R * (0.35 + 0.65 * Math.sqrt(t)) * (lop ? 0.74 : 1), heat2 = 1 - t, reach = (rad * (lop ? 1.4 : 1.25)) ** 2, S = 2 * R + 1, nl = lumps.length, lx = new Float64Array(nl), ly = new Float64Array(nl), lw = new Float64Array(nl);
    lumps.forEach(([la, lr, ls], k) => {
      lx[k] = Math.cos(la) * lr * rad, ly[k] = Math.sin(la) * lr * rad, lw[k] = ls * rad * 1.6;
    });
    let ramp2 = [...F.pal, ...F.smoke], last = ramp2.length - 1, burnt = (t - 0.55) * 1.8, sprite = newSprite(S, S), y = 0;
    return {
      sprite,
      rows(count) {
        for (let y1 = Math.min(S, y + count); y < y1; y++)
          for (let x = 0; x < S; x++) {
            let dx = x - R, dy = y - R;
            if (dx * dx + dy * dy > reach) continue;
            if (lop) {
              let u = dx * ct + dy * st, w = -dx * st + dy * ct;
              dx = u / 1.35 + rad * 0.12, dy = w / 0.78;
            }
            let k = (Math.atan2(dy, dx) + Math.PI) / 6.2832 * n, k0 = Math.floor(k), uu = k - k0, e0 = rag[k0 % n], e1 = rag[(k0 + 1) % n], d = hyp(dx, dy) / (rad * (e0 + (e1 - e0) * uu));
            for (let q = 0; q < nl; q++) {
              let ld = hyp(dx - lx[q], dy - ly[q]) / lw[q];
              d = Math.min(d, 0.55 + ld * 0.5);
            }
            if (d > 1) continue;
            let z = bayerAt(x, y);
            if (t > 0.55 && d < burnt && z < 0.9 || t > 0.6 && z > 1.4 - t) continue;
            let val = d * 0.7 + (1 - heat2) * 0.9 + (z - 0.5) * 0.3;
            put(sprite, x, y, ramp2[Math.max(0, Math.min(last, Math.floor(val * ramp2.length * 0.6)))]);
          }
        return y >= S;
      }
    };
  }
  var FLASHES = /* @__PURE__ */ new Map();
  function flashSprite(R, lv, c) {
    let k = R + ":" + lv + ":" + c, s = FLASHES.get(k);
    if (s) return s;
    let S = 2 * R + 1;
    s = newSprite(S, S);
    for (let j = 0; j < S; j++)
      for (let i = 0; i < S; i++) {
        let e = hyp(i - R, j - R) / (R + 0.5);
        e > 1 || BAYER3[j & 3][i & 3] >= [16, 9, 4][lv] - (e > 0.6 ? 2 : 0) || put(s, i, j, c);
      }
    return FLASHES.set(k, s), s;
  }
  var STRENGTH = {
    pop: 0.5,
    burst: 1,
    fuel: 1.6,
    string: 1.1,
    reactor: 2,
    crackle: 0.35,
    rupture: 1.4
  };
  var PUFF_R = [2, 3, 4, 6, 8, 11];
  var SETS = /* @__PURE__ */ new Map();
  function setOf(flav, R, v) {
    let k = flav + ":" + R + ":" + v, s = SETS.get(k);
    return s || SETS.set(k, s = { flav, R, v, N: framesOf(R), frames: [] }), s;
  }
  function frameOf(s, f) {
    let fr = s.frames[f];
    if (!fr) {
      let p = fireballPainter(s.flav, s.R, s.v, f);
      p.rows(2 * s.R + 1), fr = s.frames[f] = p.sprite;
    }
    return fr;
  }
  var PaintAhead = class {
    constructor(keep) {
      this.keep = keep;
      this.queue = [];
      this.queued = /* @__PURE__ */ new Set();
      this.job = null;
    }
    /** Queue every variant of these fireballs. */
    want(flav, R) {
      for (let v = 0; v < variants(R); v++) {
        let s = setOf(flav, R, v);
        this.queued.has(s) || (this.queued.add(s), this.queue.push(s));
      }
    }
    /** Paint what is queued, `budget` pixels of it. */
    warm(budget) {
      for (; budget > 0; ) {
        if (!this.job) {
          let q = this.queue[0];
          if (!q) return;
          let f = 0;
          for (; f < q.N && q.frames[f] && (!this.keep || this.keep.has(q.frames[f])); ) f++;
          if (f >= q.N) {
            this.queue.shift();
            continue;
          }
          let S2 = 2 * q.R + 1;
          if (q.frames[f]) {
            this.keep.of(q.frames[f]), budget -= S2 * S2;
            continue;
          }
          this.job = { q, f, p: fireballPainter(q.flav, q.R, q.v, f) };
        }
        let j = this.job, S = 2 * j.q.R + 1, n = Math.max(1, Math.min(S, Math.ceil(budget / S)));
        if (budget -= n * S, !j.p.rows(n)) continue;
        let s = j.q.frames[j.f] || (j.q.frames[j.f] = j.p.sprite);
        this.keep && !this.keep.has(s) && this.keep.of(s), this.job = null;
      }
    }
  };
  var AHEAD = new PaintAhead();
  function ball(B, R, dx, dy, delay, rate = 0, flav) {
    let v = B.r() * variants(R) | 0;
    B.balls.push({
      s: setOf(flav || B.flav, R, v),
      dx: Math.round(dx),
      dy: Math.round(dy),
      delay: delay | 0,
      rate: rate || (R >= 48 ? 3 : 2),
      fl: B.r() < 0.5,
      tn: B.r() * 4 | 0,
      main: !B.balls.length
    });
  }
  function ring(B, kind, delay, sp, life) {
    let r = B.r();
    B.rings.push({
      kind,
      delay: delay | 0,
      sp,
      life,
      ratio: kind === "ellipse" ? 0.35 + r * 0.25 : 1,
      rot: B.r() * 3.14,
      size: kind === "dust" ? 3 : B.R >= 32 ? 2 : 1
    });
  }
  function tongues(B, n, delay, len) {
    for (let k = 0; k < n; k++) {
      let a = B.dir != null ? B.dir + (B.r() - 0.5) * 1.6 : B.r() * 6.28, v = len * (0.12 + B.r() * 0.1);
      B.tongues.push({
        delay: delay + B.r() * 4 | 0,
        a,
        v,
        x: 0,
        y: 0,
        life: 0,
        max: 14 + (B.r() * 12 | 0),
        trail: []
      });
    }
  }
  function sparks(B, n, sp) {
    for (let k = 0; k < n; k++) {
      let a = B.r() * 6.28, v = sp * (0.4 + B.r());
      B.sparks.push({
        x: 0,
        y: 0,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        life: 0,
        max: 12 + B.r() * 24
      });
    }
  }
  var R_ = (B, f, lo = 8) => snapR(Math.max(lo, B.R * f));
  var RECIPES = {
    pop(B) {
      ball(B, B.R, 0, 0, 0), B.r() < 0.5 && ball(B, R_(B, 0.6), (B.r() - 0.5) * B.R, (B.r() - 0.5) * B.R, 3 + B.r() * 6), B.r() < 0.2 && ring(B, "thin", 1, 3 + B.R * 0.1, 10), sparks(B, 6, 2), B.smoke = 1 + (B.r() * 2 | 0), B.flash = B.R >= 16 ? 1 : 0;
    },
    burst(B) {
      ball(B, B.R, 0, 0, 0);
      let n = 2 + (B.r() * 2 | 0);
      for (let k = 0; k < n; k++) {
        let a = B.r() * 6.28, d = B.R * (0.5 + B.r() * 0.7);
        ball(B, R_(B, 0.4 + B.r() * 0.3), Math.cos(a) * d, Math.sin(a) * d, 3 + B.r() * 18);
      }
      tongues(B, B.r() * 4 | 0, 0, B.R * 2), B.r() < 0.7 && ring(B, "thin", 1, 3 + B.R * 0.12, 14), sparks(B, 12, 2.6), B.smoke = 3 + (B.r() * 3 | 0), B.flash = 2;
    },
    fuel(B) {
      ball(B, B.R, 0, 0, 0, 0, B.r() < 0.5 ? "oil" : "fuel");
      let n = 3 + (B.r() * 3 | 0);
      for (let k = 0; k < n; k++) {
        let a = B.r() * 6.28, d = B.R * (0.4 + B.r() * 0.9);
        ball(B, R_(B, 0.35 + B.r() * 0.35), Math.cos(a) * d, Math.sin(a) * d, 4 + B.r() * 26, 0, B.r() < 0.4 ? "oil" : "fuel");
      }
      tongues(B, 3 + (B.r() * 4 | 0), 0, B.R * 2.2), B.r() < 0.5 && ring(B, B.r() < 0.5 ? "dust" : "thin", 2, 2 + B.R * 0.08, 24), sparks(B, 16, 3), B.smoke = 6 + (B.r() * 5 | 0), B.flash = 2, B.patch = 30 + (B.r() * 30 | 0);
    },
    string(B) {
      let n = 4 + (B.r() * 5 | 0), a = B.dir != null ? B.dir : B.r() * 6.28, step = B.R * 0.8;
      for (let k = 0; k < n; k++)
        ball(
          B,
          R_(B, k === 0 ? 1 : 0.5 + B.r() * 0.4),
          Math.cos(a) * step * k + (B.r() - 0.5) * 6,
          Math.sin(a) * step * k + (B.r() - 0.5) * 6,
          k * (3 + B.r() * 3)
        );
      sparks(B, 10, 2.4), B.smoke = n, B.flash = 1;
    },
    reactor(B) {
      ball(B, B.R, 0, 0, 0, 0, "reactor");
      for (let k = 0; k < 2; k++) {
        let a = B.r() * 6.28, d = B.R * 0.7;
        ball(B, R_(B, 0.35), Math.cos(a) * d, Math.sin(a) * d, 6 + B.r() * 14, 0, "electric");
      }
      ring(B, "double", 0, 5 + B.R * 0.14, 18), tongues(B, 6 + (B.r() * 5 | 0), 0, B.R * 2.4), sparks(B, 20, 3.4), B.smoke = 6 + (B.r() * 3 | 0), B.smokeFlav = "reactor", B.flash = 3;
    },
    crackle(B) {
      let n = 2 + (B.r() * 3 | 0);
      for (let k = 0; k < n; k++)
        ball(B, B.r() < 0.6 ? 8 : 12, (B.r() - 0.5) * B.R * 1.6, (B.r() - 0.5) * B.R * 1.6, k * (2 + B.r() * 8), 2, "electric");
      sparks(B, 18, 2.2), B.smoke = 2, B.smokeFlav = "electric";
    },
    rupture(B) {
      tongues(B, 5 + (B.r() * 5 | 0), 0, B.R * 2.6), ball(B, B.R, 0, 0, 4);
      for (let k = 0; k < 2; k++) {
        let a = (B.dir ?? B.r() * 6.28) + (B.r() - 0.5) * 1.2, d = B.R * (0.6 + B.r() * 0.6);
        ball(B, R_(B, 0.45), Math.cos(a) * d, Math.sin(a) * d, 8 + B.r() * 12);
      }
      ring(B, "ellipse", 4, 4 + B.R * 0.12, 18), sparks(B, 14, 3), B.smoke = 4 + (B.r() * 3 | 0), B.flash = 2;
    }
  };
  function makeBlast(recipe, wx, wy, u, frame, o = {}) {
    let R = snapR(o.R || 24), r = mulberry3(o.seed ?? Math.round(wx * 16) * 73856093 ^ Math.round(wy * 16) * 19349663 ^ frame * 83492791), flav = o.flav && FLAVOURS[o.flav] ? o.flav : "fuel", B = {
      recipe,
      wx,
      wy,
      u: Math.max(0.25, u),
      R,
      flav,
      smokeFlav: null,
      r,
      t: -((o.delay ?? 0) | 0),
      dir: o.dir,
      balls: [],
      rings: [],
      tongues: [],
      sparks: [],
      smoke: 0,
      flash: 0,
      patch: 0,
      fired: false,
      strength: 1,
      end: 40
    };
    return (RECIPES[recipe] || RECIPES.burst)(B), B.smokeFlav = B.smokeFlav || flav, B.strength = (STRENGTH[recipe] || 1) * (R / 24), B.end = Math.max(
      ...B.balls.map((b) => b.delay + b.rate * b.s.N),
      ...B.rings.map((g) => g.delay + g.life),
      ...B.tongues.map((g) => g.delay + g.max),
      40,
      B.patch
    ), B;
  }
  function stepParts(B, puff) {
    B.fired = true;
    for (let tg of B.tongues)
      B.t < tg.delay || (tg.life++, tg.x += Math.cos(tg.a) * tg.v, tg.y += Math.sin(tg.a) * tg.v, tg.v *= 0.9, tg.trail.unshift([tg.x, tg.y]), tg.trail.length > 8 && tg.trail.pop(), tg.life === tg.max && puff(tg.x, tg.y, Math.cos(tg.a) * 0.3, Math.sin(tg.a) * 0.3 - 0.1, 1, 36 + B.r() * 24));
    for (let s of B.sparks)
      s.life++, s.x += s.vx, s.y += s.vy, s.vx *= 0.95, s.vy *= 0.95;
    for (let b of B.balls) {
      let age = B.t - b.delay, at = Math.round(b.rate * b.s.N * 0.55);
      if (age !== at) continue;
      let n = Math.max(2, Math.round(B.smoke * 1.6 * b.s.R / (B.R * (B.balls.length > 1 ? 1.4 : 1))));
      for (let k = 0; k < n; k++) {
        let a = B.r() * 6.28, d = b.s.R * (0.2 + B.r() * 0.5), si = Math.min(5, Math.max(1, Math.round(Math.log2(b.s.R / 4)) + (B.r() * 2 | 0)));
        puff(
          b.dx + Math.cos(a) * d,
          b.dy + Math.sin(a) * d,
          Math.cos(a) * (0.2 + B.r() * 0.5),
          Math.sin(a) * (0.2 + B.r() * 0.5) - 0.12,
          si,
          36 + B.r() * 36
        );
      }
    }
  }
  function paintAhead(list, budget = 2, ready) {
    for (let B of list)
      if (!(B.t < -8))
        for (let b of B.balls) {
          let age = B.t + 2 - b.delay;
          if (age < 0) continue;
          let f = age / b.rate | 0;
          if (f >= b.s.N) continue;
          let had = b.s.frames[f];
          if (had) {
            if (!ready || !ready(had)) continue;
          } else {
            let s = frameOf(b.s, f);
            ready && ready(s);
          }
          if (--budget <= 0) return;
        }
  }
  function drawRing(vx, B, g, cx, cy, ps, gx, gy) {
    let t = B.t - g.delay;
    if (t < 0 || t >= g.life) return;
    let pal = FLAVOURS[B.flav].pal, sm = FLAVOURS[B.smokeFlav || B.flav].smoke, u = t / g.life, parts = g.kind === "double" ? [
      [g.sp * 1.6, pal[0], 1, 0],
      [g.sp, pal[2], 2, 3]
    ] : [[g.sp, null, g.size, 0]];
    for (let [sp, col0, size, lag] of parts) {
      let tt = t - lag;
      if (tt < 0) continue;
      let R = 4 + tt * sp;
      if (R > 260) continue;
      let c = col0 ?? (g.kind === "dust" ? sm[(tt >> 2) % 2] : u < 0.25 ? pal[0] : u < 0.55 ? pal[2] : pal[4]), keep = (g.kind === "dust" ? 0.55 : 1) - u, ca = Math.cos(g.rot), sa = Math.sin(g.rot), stp = Math.max(0.012, 1.6 / R), lx = 1e9, ly = 1e9;
      for (let a = 0; a < 6.283; a += stp) {
        let ex = Math.cos(a) * R, ey = Math.sin(a) * R * g.ratio, x = Math.round(ex * ca - ey * sa), y = Math.round(ex * sa + ey * ca);
        x === lx && y === ly || (lx = x, ly = y, bayerAt(x + gx, y + gy) < keep && vx.rect(cx + x * ps, cy + y * ps, size * ps, size * ps, c));
      }
    }
  }
  function drawBlast(vx, B, cx, cy, ps, calm, gx = 0, gy = 0, flash = !calm) {
    if (B.t < 1) return;
    let pal = FLAVOURS[B.flav].pal, blit = (s, ax, ay, fl, tn) => vx.sprite(s, cx + (ax - (s.w >> 1)) * ps, cy + (ay - (s.h >> 1)) * ps, ps, fl, tn);
    if (!calm) for (let g of B.rings) drawRing(vx, B, g, cx, cy, ps, gx, gy);
    for (let b of B.balls) {
      let age = B.t - b.delay;
      if (age < 0) continue;
      let f = age / b.rate | 0;
      f >= b.s.N || blit(frameOf(b.s, f), b.dx, b.dy, b.fl, b.tn);
    }
    if (B.patch && B.t > 10 && B.t < B.patch)
      for (let k = 0; k < 3; k++) {
        let s = setOf("fuel", 8, k % 3), f = 2 + (B.t + k * 3 >> 2) % 5, a = k * 2.1 + B.t * 0.05;
        blit(frameOf(s, f), Math.round(Math.cos(a) * B.R * 0.4), Math.round(Math.sin(a) * B.R * 0.3 - (B.t & 3)), (k & 1) === 1, 0);
      }
    for (let tg of B.tongues) {
      if (B.t < tg.delay || tg.life >= tg.max) continue;
      let u = tg.life / tg.max;
      for (let k = 0; k < tg.trail.length - 1; k++) {
        let [x0, y0] = tg.trail[k], [x1, y1] = tg.trail[k + 1], n = Math.max(1, Math.ceil(hyp(x1 - x0, y1 - y0))), ci = Math.min(pal.length - 1, k + (u * 3 | 0)), w = k < 2 && u < 0.6 ? 2 : 1;
        for (let q = 0; q < n; q++) {
          let px = Math.round(x0 + (x1 - x0) * q / n), py = Math.round(y0 + (y1 - y0) * q / n);
          u > 0.5 && bayerAt(px + gx, py + gy) > 1.5 - u || vx.rect(cx + px * ps, cy + py * ps, w * ps, w * ps, pal[ci]);
        }
      }
    }
    for (let s of B.sparks) {
      if (s.life >= s.max) continue;
      let u = s.life / s.max, c = u < 0.3 ? pal[0] : u < 0.6 ? pal[2] : pal[4], x = Math.round(s.x), y = Math.round(s.y);
      if (vx.rect(cx + x * ps, cy + y * ps, ps, ps, c), u < 0.5) {
        let sp = hyp(s.vx, s.vy) || 1;
        vx.rect(cx + Math.round(x - s.vx / sp * 2) * ps, cy + Math.round(y - s.vy / sp * 2) * ps, ps, ps, c);
      }
    }
    if (flash && B.flash && B.t <= B.flash + 2) {
      let s = flashSprite(snapR(B.R * (0.45 + 0.1 * B.flash)), Math.max(0, Math.min(2, B.t - B.flash)), FLASH);
      blit(s, 0, 0, false, 0);
    }
  }
  var makeCanvas = (w, h) => {
    if (typeof document > "u") return new OffscreenCanvas(w, h);
    let c = document.createElement("canvas");
    return c.width = w, c.height = h, c;
  };
  var SpriteCanvases = class {
    constructor(make = makeCanvas) {
      this.make = make;
      this.kept = /* @__PURE__ */ new Map();
    }
    has(s) {
      return this.kept.has(s.id);
    }
    of(s) {
      let c = this.kept.get(s.id);
      if (!c) {
        c = this.make(s.w, s.h);
        let x = c.getContext("2d"), im = x.createImageData(s.w, s.h);
        im.data.set(s.data), x.putImageData(im, 0, 0), this.kept.set(s.id, c);
      }
      return c;
    }
  };
  var MAX_PUFFS = 160;
  var KEPT = /* @__PURE__ */ new WeakMap();
  var css = (c) => "#" + c.toString(16).padStart(6, "0");
  function createBlasts(K, onBlast) {
    let shared = K.envKey && KEPT.get(K.envKey);
    if (!shared) {
      let kept = new SpriteCanvases((w, h) => K.canvasOf(w, h));
      shared = { pics: kept, ahead: new PaintAhead(kept) }, K.envKey && KEPT.set(K.envKey, shared);
    }
    let { pics, ahead } = shared, ready = (s) => !pics.has(s) && !!pics.of(s), list = [], puffs = [], frame = 0, lastPop = -99, lastRing = -99, emit = (what, e) => K.emit && K.emit(what, e);
    function add(recipe, x, y, o = {}) {
      let seed = o.seed ?? x * 73856093 ^ y * 19349663 ^ frame * 83492791 ^ list.length, B = makeBlast(recipe, x, y, 1, frame, { ...o, seed });
      return B.x = Math.round(x), B.y = Math.round(y), B.layer = o.layer || "in", B.quiet = !!o.quiet, list.push(B), B;
    }
    function puff(x, y, flav, vx = 0, vy = 0, si = 1, max = 50, layer = "in") {
      puffs.length > MAX_PUFFS || puffs.push({ x, y, vx, vy, flav: FLAVOURS[flav] ? flav : "fuel", si, s0: si, life: 0, max, layer });
    }
    function step() {
      frame++;
      for (let B of list) {
        if (B.t++, B.t < 1) continue;
        let outside = B.layer === "out";
        if (B.fired || (B.fired = true, onBlast && onBlast(B.x, B.y, B.strength, B.R * 3.2, B.flav, B.layer, B)), !B.quiet) {
          for (let b of B.balls)
            !b.main && B.t === Math.max(1, b.delay) && frame - lastPop >= 5 && (lastPop = frame, emit("pop", { x: B.x + b.dx, y: B.y + b.dy, size: +(b.s.R / 24).toFixed(2), flavour: b.s.flav, outside }));
          for (let g of B.rings)
            B.t === Math.max(1, g.delay) && frame - lastRing >= 6 && (lastRing = frame, emit("ring", { x: B.x, y: B.y, outside }));
        }
        stepParts(B, (ax, ay, vx, vy, si, max) => puff(B.x + ax, B.y + ay, B.smokeFlav || B.flav, vx, vy, si, max, B.layer));
      }
      list = list.filter((B) => B.t < B.end), paintAhead(list, 2, ready);
      for (let p of puffs)
        p.life++, p.x += p.vx, p.y += p.vy, p.vx *= 0.985, p.vy *= 0.985, p.si = Math.min(5, p.s0 + (p.life / p.max * 2.2 | 0));
      puffs = puffs.filter((p) => p.life < p.max);
    }
    function draw(ctx, layer, which = "all") {
      let calm = !!(K.calm && K.calm()), surface = {
        rect(x, y, w, h, c) {
          ctx.fillStyle = css(c), ctx.fillRect(x, y, w, h);
        },
        sprite(s, x, y, ps, flip = false, turn = 0) {
          let c = pics.of(s);
          if (!flip && !turn) {
            ctx.drawImage(c, x, y);
            return;
          }
          let h = s.w >> 1;
          ctx.save(), ctx.translate(x + h, y + h), turn && ctx.rotate(turn * 1.5707963267948966), flip && ctx.scale(-1, 1), ctx.drawImage(c, -h, -h), ctx.restore();
        }
      };
      if (which !== "young")
        for (let p of puffs) {
          if (p.layer !== layer) continue;
          let density = 4 - Math.floor(p.life / p.max * 4);
          if (density < 1) continue;
          let r = PUFF_R[p.si];
          surface.sprite(plainPuff(p.flav, r, density), Math.round(p.x) - r, Math.round(p.y) - r, 1);
        }
      for (let B of list)
        B.layer !== layer || B.t < 1 || (which === "young" ? B.t >= 30 : which === "old" && B.t < 30) || drawBlast(surface, B, B.x, B.y, 1, calm, B.x, B.y, true);
    }
    return {
      add,
      puff,
      step,
      draw,
      /** Queue these fireballs to be painted ahead; warm(budget) then paints that many pixels of them. */
      want: (flav, R) => ahead.want(flav, R),
      warm: (budget) => ahead.warm(budget),
      get count() {
        return list.length;
      },
      get smoke() {
        return puffs.length;
      },
      /** The blasts going off now. */
      get list() {
        return list;
      },
      clear() {
        list = [], puffs = [];
      },
      /** As when it was made: nothing burning, and its own count of frames from the start. */
      fresh() {
        list = [], puffs = [], frame = 0, lastPop = lastRing = -99;
      }
    };
  }
  var rgb2 = (c) => [c >> 16, c >> 8 & 255, c & 255];
  var FLAVOURS2 = Object.fromEntries(Object.entries(FLAVOURS).map(([k, v]) => [k, { pal: v.pal.map(rgb2), smoke: v.smoke.map(rgb2) }]));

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
    function stepParts2() {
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
      stepParts2();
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

  // src/vehicle.js
  var rgb3 = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  var hex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  var hash2 = (x, y, s = 0) => {
    let h = Math.imul(x * 374761393 + y * 668265263 + s * 2147483647, 1274126177);
    h ^= h >>> 13;
    h = Math.imul(h, 1103515245);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  };
  var mix2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  var GROUND = {
    // 2.9 m: an open runabout: a tub on big tyres, a roll cage over two seats, a short flat hood, a bar across her nose
    buggy: {
      w: 23,
      h: 16,
      deck: [0.2, 0.7],
      sec: [[0, 0.12, 0.5, 0.44, 0.62, 0.7], [0.12, 0.2, 0.44, 0.06, 0.7, 0.7], [0.2, 0.56, 0.06, 0.06, 0.7, 0.7], [0.56, 0.72, 0.06, 0.44, 0.7, 0.7], [0.72, 0.95, 0.44, 0.47, 0.7, 0.7], [0.95, 1, 0.47, 0.54, 0.7, 0.62]],
      rows: [[["engine", 0.14], ["bridge", 0.58], ["reactor", 0.28]]],
      wheels: [[0.19, 3], [0.81, 3]],
      axle: 0.75,
      plainRoof: true,
      ownTrim: true,
      spear: -1,
      glass: { cols: [0, 1.01], rows: [0, 1.01], noseRows: [0, 1.01], r: 0, belt: 0.44, end: 0.72, min: 2 },
      open: true,
      seat: 0.45,
      head: [0.5, 2],
      tail: [0.5, 1],
      wide: 1.7
    },
    // 3.6 m: a three-box saloon: a boot, a cabin with a raked screen front and back, a hood, chrome at both ends
    groundcar: {
      w: 28,
      h: 15,
      deck: [0.24, 0.8],
      sec: [[0, 0.05, 0.54, 0.48, 0.7, 0.8], [0.05, 0.2, 0.48, 0.47, 0.8, 0.8], [0.2, 0.33, 0.47, 0.07, 0.8, 0.8], [0.33, 0.55, 0.07, 0.07, 0.8, 0.8], [0.55, 0.72, 0.07, 0.47, 0.8, 0.8], [0.72, 0.95, 0.47, 0.5, 0.8, 0.8], [0.95, 1, 0.5, 0.57, 0.8, 0.72]],
      rows: [[["engine", 0.16], ["bridge", 0.56], ["reactor", 0.28]]],
      wheels: [[0.19, 2], [0.8, 2]],
      axle: 0.8,
      plainRoof: true,
      ownTrim: true,
      chrome: true,
      spear: -1,
      crease: 0.64,
      glass: { cols: [0, 0.3, 0.62, 1.01], rows: [0, 1.01], noseRows: [0, 1.01], r: 0, belt: 0.47, end: 0.72, min: 2 },
      seat: 0.52,
      head: [0.55, 2],
      tail: [0.55, 2],
      wide: 1.8
    },
    // 4.4 m: a panel van, one box from her tail to her screen
    van: { w: 34, h: 19, deck: [0.2, 0.78], sec: [[0, 0.04, 0.2, 0.12, 0.74, 0.78], [0.04, 0.68, 0.12, 0.12, 0.78, 0.78], [0.68, 0.82, 0.12, 0.42, 0.78, 0.78], [0.82, 0.97, 0.42, 0.48, 0.78, 0.78], [0.97, 1, 0.48, 0.56, 0.78, 0.72]], rows: [[["engine", 0.14], ["cargo", 0.42], ["bridge", 0.26], ["reactor", 0.18]]], wheels: [[0.18, 3], [0.8, 3]], plainRoof: true, head: [0.52, 2], tail: [0.3, 2], wide: 2.05 }
  };
  var CIVIL = ["#c8483a", "#d99a2b", "#3f7fbf", "#4f9a6a", "#8a8f98", "#d8d2c0", "#7a4fa0", "#2f8f96"].map(rgb3);
  var CHROME = ["#5a6068", "#aab2bc", "#eef2f6"];
  var ramp7 = (c) => [0.16, 0.34, 0.52, 0.72, 0.9, 1.08, 1.3].map((m, i) => hex(c.map((v) => i < 5 ? v * m : v + (255 - v) * (m - 1) * 1.6)));
  var GLS2 = [[9, 14, 26], [14, 24, 44], [22, 38, 66], [34, 58, 94]];
  var OPEN = [[30, 28, 30], [18, 18, 22]];
  var SEAT = [[58, 48, 44], [104, 88, 76], [146, 126, 108]];
  var LAMP = { head: [255, 246, 204], tail: [255, 64, 48] };
  var TRIM = [[16, 17, 21], [34, 36, 43], [62, 66, 76]];
  function art(s, c) {
    const { part, P, gl, H, A, k } = c, { w, h } = s, T2 = s.type, wheeled = s.wheels.some((q) => !q.pad);
    const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && part[P(x, y)] > 0, body = (x, y) => x >= 0 && y >= 0 && x < w && y < h && part[P(x, y)] === 1;
    const rim = (x, y) => !on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1);
    const put2 = (x, y, col, fl) => {
      if (!body(x, y)) return false;
      const p = P(x, y);
      s.pc[p * 3] = col[0];
      s.pc[p * 3 + 1] = col[1];
      s.pc[p * 3 + 2] = col[2];
      if (fl != null) s.flag[p] = fl;
      return true;
    };
    const at = (u) => Math.round(u * (w - 1)), row = (v) => Math.round(v * h);
    const first = (y) => {
      for (let x = 0; x < w; x++) if (body(x, y)) return x;
      return -1;
    }, last = (y) => {
      for (let x = w - 1; x >= 0; x--) if (body(x, y)) return x;
      return -1;
    };
    s.glow = new Uint8Array(w * h);
    if (T2.ownTrim) {
      if (gl) {
        const sx = gl.x0 + Math.round((gl.x1 - gl.x0) * (T2.seat ?? 0.45));
        for (let y = 0; y < h; y++) for (let x = gl.x0; x <= gl.x1; x++) {
          const p = P(x, y);
          if (gl.kind[p] !== 2) continue;
          const up = gl.sill - y, tall = Math.max(1, gl.sill - gl.top[x] - k);
          let col = T2.open ? OPEN[up > tall * 0.5 ? 1 : 0] : GLS2[Math.max(0, Math.min(3, Math.floor(up / tall * 3.2)))];
          if (x >= sx && x < sx + k && up < Math.round(tall * 0.78)) col = up >= Math.round(tall * 0.78) - k ? SEAT[2] : SEAT[1];
          else if (x >= sx - k && x < sx && up < k) col = SEAT[0];
          s.pc[p * 3] = col[0];
          s.pc[p * 3 + 1] = col[1];
          s.pc[p * 3 + 2] = col[2];
          s.flag[p] = 4;
        }
      }
      if (wheeled) for (const q of s.wheels) for (let y = q.y - q.r - 2 * k; y <= q.y + q.r; y++) for (let x = q.x - q.r - 2 * k; x <= q.x + q.r + 2 * k; x++) {
        const d = Math.hypot(x - q.x, y - q.y) - q.r - 0.3;
        if (d > 0 && d <= k && y < q.y && body(x, y) && !rim(x, y)) put2(x, y, H[1]);
      }
      if (T2.crease) {
        const y = row(T2.crease);
        for (let x = at(0.04); x <= at(0.95); x++) if (body(x, y) && !rim(x, y) && !s.wheels.some((q) => !q.pad && Math.hypot(x - q.x, y - q.y) <= q.r + 0.3 + k)) put2(x, y, H[2]);
      }
      const bar = T2.chrome ? [A[1], A[2]] : [TRIM[1], TRIM[2]];
      for (const [u0, u1] of [[0.94, 1.01], [0, 0.07]]) for (let x = at(u0); x <= Math.min(w - 1, at(u1)); x++) {
        const by = c.botY[x];
        for (let y = by - 2 * k + 1; y <= by; y++) if (body(x, y) && (!rim(x, y) || y === by)) put2(x, y, y === by - 2 * k + 1 ? bar[1] : bar[0]);
      }
    }
    for (const [key, g] of [["head", 1], ["tail", 2]]) {
      const L = T2[key];
      if (!L) continue;
      const y0 = row(L[0]);
      for (let y = y0; y < y0 + L[1] * k; y++) {
        const e = g === 1 ? last(y) : first(y);
        if (e < 0) continue;
        for (let i = 0; i < k; i++) {
          const x = g === 1 ? e - 1 - i : e + 1 + i;
          if (put2(x, y, LAMP[key], 1)) s.glow[P(x, y)] = g;
        }
      }
    }
    for (let p = 0; p < w * h; p++) if (part[p] === 6 && s.flag[p] === 2) s.glow[p] = 3;
    const mat = new Uint8Array(w * h);
    for (let p = 0; p < w * h; p++) mat[p] = !part[p] ? 0 : s.glow[p] === 1 ? 3 : s.glow[p] === 2 ? 4 : s.glow[p] === 3 ? 7 : part[p] === 6 ? s.wheels[0].pad ? 6 : 5 : gl && gl.kind[p] === 2 ? 2 : part[p] === 1 ? 1 : 8;
    MAT.set(s, mat);
    const top = Array.from(c.topY), floor = Math.max(...c.botY);
    SHAPE.set(s, {
      w,
      h,
      top,
      roof: Math.min(...top),
      belt: gl ? gl.sill + 1 : row(0.45),
      floor,
      hood: top[at(0.88)],
      trunk: top[at(0.06)],
      gx0: gl ? gl.x0 : at(0.3),
      gx1: gl ? gl.x1 : at(0.7),
      wheels: s.wheels.map((q) => ({ ...q })),
      foot: s.foot,
      head: T2.head ? [row(T2.head[0]), T2.head[1] * k] : null,
      tail: T2.tail ? [row(T2.tail[0]), T2.tail[1] * k] : null
    });
  }
  var SHAPE = /* @__PURE__ */ new WeakMap();
  var MAT = /* @__PURE__ */ new WeakMap();
  var VEHICLE_VIEWS = ["side", "top", "front", "back"];
  var inRR = (u, v, x0, y0, x1, y1, r) => {
    if (u < x0 || u >= x1 || v < y0 || v >= y1) return false;
    const qx = Math.max(0, r - (u - x0), r - (x1 - u)), qy = Math.max(0, r - (v - y0), r - (y1 - v));
    return qx * qx + qy * qy <= r * r;
  };
  var TYRE = [[18, 18, 22], [34, 34, 40]];
  var PAD = [30, 34, 42];
  var PADLIT = [150, 235, 255];
  var PLATE = [214, 210, 186];
  function drawView(id, view, G, m, pal, k, hover, dead) {
    const { H, A } = pal, Wd = Math.round(G.wide * 7.8), top = view === "top", front = view === "front", W1 = top ? m.w : Wd, H1 = top ? Wd : m.h, w = W1 * k, h = H1 * k, n = w * h;
    const col = new Uint8Array(n * 3), mat = new Uint8Array(n), buggy = id === "buggy", van = id === "van", inset = buggy ? 2 : 1, bar = G.chrome ? [A[1], A[2]] : [TRIM[1], TRIM[2]], cx = Wd / 2, fl = Math.floor;
    const topAt = (u) => m.top[Math.max(0, Math.min(m.w - 1, fl(u)))], q0 = m.wheels[0], lamp = (u0, u1, v0, v1) => (u, v) => u >= u0 && u < u1 && v >= v0 && v < v1;
    const fromAbove = (u, v) => {
      const y0 = inset, y1 = Wd - inset, L = m.w;
      if (inRR(u, v, 0, y0, L, y1, van ? 1.6 : 2.6)) {
        const e = Math.min(v - y0, y1 - v), th = topAt(u);
        if (u >= L - 1.5 && e >= 1 && e < 3.2) return [LAMP.head, 3];
        if (u < 1.5 && e >= 1 && e < (van ? 2.2 : 3.2)) return [LAMP.tail, 4];
        if (u >= L - 1 || u < 1) return [bar[v < cx ? 1 : 0], 8];
        if (th <= m.roof) return [e < 1 ? H[3] : van && fl(u) % 5 === 2 ? H[4] : v < cx - 1 ? H[5] : H[4], 1];
        if (th < m.belt && u >= m.gx0 - 3 && u <= m.gx1 + 1.5) return e < 2 ? [H[e < 1 ? 3 : 4], 1] : [GLS2[u > (m.gx0 + m.gx1) / 2 ? topAt(u - 1) <= m.roof ? 3 : 2 : 1], 2];
        if (buggy && u > m.gx1 && fl(v) !== fl(cx) && Math.abs(v - cx) < 2.5 && fl(u) % 2 === 0 && u < L - 3) return [H[2], 1];
        return [e < 1 ? H[3] : !buggy && u > m.gx1 && fl(v) === fl(cx) ? H[5] : v < cx ? H[4] : H[3], 1];
      }
      if (!buggy && u >= m.gx1 - 1 && u < m.gx1 + 0.5 && (v < y0 || v >= y1)) return [TRIM[1], 8];
      if (buggy) {
        for (const q of m.wheels) if (Math.abs(u - q.x - 0.5) <= q.r + 0.5 && (v < 3 || v >= Wd - 3)) return hover ? (v < 1 || v >= Wd - 1) && !dead ? [PADLIT, 7] : [PAD, 6] : [TYRE[fl(u) % 2], 5];
      }
      return null;
    };
    const fromEnd = (u, v) => {
      const x0 = inset, x1 = Wd - inset, e = Math.min(u - x0, x1 - u), deck = front ? m.hood : m.trunk, L = front ? m.head : m.tail, tw = buggy ? 3 : 2;
      if (v < m.belt && inRR(u, v, x0 + 1, m.roof, x1 - 1, m.belt + 3, 2.2)) {
        if (L && v >= L[0] && v < L[0] + L[1] && e >= 1 && e < 3 && u >= x0 + 2 && u < x1 - 2) return [front ? LAMP.head : LAMP.tail, front ? 3 : 4];
        const glassy = e >= 2.5 && v >= m.roof + 2;
        if (glassy && van && !front) {
          const d = Math.abs(u - cx);
          return d >= 1 && d < cx - x0 - 3 && v >= m.roof + 3 && v < m.roof + 6 ? [GLS2[1], 2] : [fl(u) === fl(cx) ? H[2] : H[4], 1];
        }
        if (glassy) {
          const d = Math.abs(u - cx) - (cx - x0) * 0.42, up = m.belt - v;
          if (Math.abs(d) < 1 && up < (m.belt - m.roof) * 0.55) return [SEAT[up >= (m.belt - m.roof) * 0.55 - 1 ? 2 : 1], 2];
          return [G.open ? OPEN[v < m.roof + 3 ? 1 : 0] : GLS2[front ? v < m.roof + 3 ? 3 : 2 : 1], 2];
        }
        return [v < m.roof + 1 ? H[5] : u < cx ? H[4] : H[3], 1];
      }
      if (inRR(u, v, x0, m.belt, x1, m.floor + 1, 1.6)) {
        if (L && v >= L[0] && v < L[0] + L[1] && e >= 1 && e < 3) return [front ? LAMP.head : LAMP.tail, front ? 3 : 4];
        if (v >= m.floor - 1) return !front && Math.abs(u - cx) < 2 && v < m.floor ? [PLATE, 8] : [bar[v < m.floor ? 1 : 0], 8];
        if (front) {
          if (v < deck + 1) return [H[5], 1];
          if (L && v >= L[0] && v < L[0] + Math.max(2, L[1]) && e >= 3.5) return [TRIM[fl(u) % 2 ? 2 : 1], 8];
          return [H[v < L?.[0] ? 4 : 3], 1];
        }
        if (buggy) {
          const d = Math.hypot(u - cx, v - (m.belt + m.floor) / 2 + 0.5);
          if (d < 2.4) return d < 0.8 ? [A[1], 8] : [TYRE[d < 1.6 ? 1 : 0], 5];
        }
        if (van && fl(u) === fl(cx)) return [H[2], 1];
        if (van && Math.abs(u - cx) >= 1 && Math.abs(u - cx) < 2 && fl(v) === m.belt + 2) return [A[2], 8];
        if (!van && !buggy && fl(v) === deck + 1) return [H[2], 1];
        return [H[v < deck + 1 ? 5 : u < cx ? 4 : 3], 1];
      }
      if (!buggy && v >= m.belt - 1.5 && v < m.belt && (u < x0 + 1 && u >= x0 - 1 || u >= x1 - 1 && u < x1 + 1)) return [TRIM[1], 8];
      const side = u < cx ? u - (buggy ? 0 : x0) : (buggy ? Wd : x1) - u;
      if (hover) {
        if (side >= 0 && side < 4 && v > m.floor && v <= m.floor + 3) return v > m.floor + 2 && !dead ? [PADLIT, 7] : [PAD, 6];
        return null;
      }
      if (side >= 0 && side < tw && v >= q0.y - q0.r && v < m.foot + 1) return [TYRE[fl(v) % 2 && side >= 1 ? 1 : 0], 5];
      return null;
    };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const r = (top ? fromAbove : fromEnd)((x + 0.5) / k, (y + 0.5) / k);
      if (!r) continue;
      const p = y * w + x;
      col.set(r[0], p * 3);
      mat[p] = r[1];
    }
    const solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && mat[y * w + x] > 0, edge = new Uint8Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (solid(x, y) && (!solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1) || !solid(x, y + 1))) edge[y * w + x] = 1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x, t = mat[p];
      if (!t || t === 3 || t === 4 || t === 7) continue;
      if (edge[p]) {
        col.set(t === 1 ? H[0] : [10, 10, 13], p * 3);
        if (t === 2) mat[p] = 1;
      } else if (t === 1 && y > 0 && edge[p - w] && !solid(x, y - 2)) col.set(H[6], p * 3);
    }
    return { w, h, col, mat };
  }
  var STEEL2 = [[24, 26, 33], [36, 40, 50], [52, 58, 72]];
  function asShip(d, side, view) {
    const { w, h, col, mat } = d, n = w * h, s = {
      type: side.type,
      typeId: side.typeId,
      cockpit: null,
      name: side.name,
      faction: null,
      livery: null,
      w,
      h,
      fac: side.fac,
      scale: side.scale,
      bell: 0,
      len: side.len,
      tough: 0,
      seed: side.seed,
      plate: new Uint8Array(n),
      plate0: new Uint8Array(n),
      inner: new Uint8Array(n),
      frame: new Uint8Array(n),
      fc: new Uint8Array(n * 3),
      pc: col,
      ic: new Uint8Array(n * 3),
      room: new Uint8Array(n),
      sc: new Uint8Array(n),
      hot: new Uint8Array(n),
      hotList: [],
      flag: new Uint8Array(n),
      glow: new Uint8Array(n),
      img: new Uint8ClampedArray(n * 4),
      rooms: [null],
      turrets: [],
      bells: [],
      wheels: [],
      solid: 0,
      solid0: 0,
      power: true,
      changed: false,
      dirty: [0, 0, w, h],
      glass: null,
      hatch: null,
      vehicle: side.vehicle,
      drive: side.drive,
      view
    };
    const r = { id: 1, type: "reactor", label: "WORKS", crewed: false, x0: 0, x1: w - 1, y0: 0, y1: h - 1, total: 0, left: 0, air: 1, fire: 0, open: 0, dead: false, hurt: false, airless: false };
    s.rooms.push(r);
    for (let p = 0; p < n; p++) {
      const t = mat[p];
      if (!t) continue;
      const x = p % w, y = p / w | 0;
      s.plate[p] = s.plate0[p] = 1;
      s.inner[p] = t === 5 || t === 6 || t === 7 ? 1 : 2;
      s.room[p] = 1;
      r.total++;
      r.left++;
      s.solid++;
      s.ic.set(STEEL2[(x + y) % 5 === 0 ? 2 : x % 3 === 0 ? 0 : 1], p * 3);
      if ((x % (5 * s.scale) === 0 || y % (5 * s.scale) === 0) && t === 1) {
        s.frame[p] = 2;
        s.fc.set(STEEL2[2], p * 3);
      }
      s.flag[p] = t === 2 ? 4 : t === 3 || t === 4 ? 1 : t === 7 ? 2 : 0;
      s.glow[p] = t === 3 ? 1 : t === 4 ? 2 : t === 7 ? 3 : 0;
    }
    s.solid0 = s.solid;
    for (let y = h - 1; y >= 0 && s.foot == null; y--) for (let x = 0; x < w; x++) if (mat[y * w + x]) {
      s.foot = y;
      break;
    }
    MAT.set(s, mat);
    paint(s, 0, 0, w, h);
    return s;
  }
  var GLOW = { head: 1, tail: 2, pad: 3 };
  var WEAR = ["clean", "worn", "wrecked"];
  var RUST = [122, 72, 40];
  var PRIMER = [128, 124, 118];
  var DEADLAMP = [46, 42, 44];
  function wearDown(s, lv) {
    const { w, h, scale: k } = s, mat = MAT.get(s), n = w * h, rnd = mulberry2((s.seed ^ 16039) + VEHICLE_VIEWS.indexOf(s.view) * 977), top = s.view === "top", W1 = Math.ceil(w / k), H1 = Math.ceil(h / k);
    const cell = (X, Y, fn) => {
      for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
        const x = X * k + i, y = Y * k + j;
        if (x >= 0 && y >= 0 && x < w && y < h && mat[y * w + x]) fn(y * w + x, x, y);
      }
    };
    const line2 = new Uint8Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mat[y * w + x] && (x === 0 || y === 0 || x === w - 1 || y === h - 1 || !mat[y * w + x - 1] || !mat[y * w + x + 1] || !mat[y * w + x - w] || !mat[y * w + x + w])) line2[y * w + x] = 1;
    const is = (X, Y, t) => X >= 0 && Y >= 0 && X < W1 && Y < H1 && mat[Y * k * w + X * k] === t, tone = (p, m) => {
      if (line2[p]) return;
      for (let c = 0; c < 3; c++) s.pc[p * 3 + c] = Math.min(255, s.pc[p * 3 + c] * m);
    }, to = (p, c, t) => !line2[p] && s.pc.set(mix2([s.pc[p * 3], s.pc[p * 3 + 1], s.pc[p * 3 + 2]], c, t).map(Math.round), p * 3);
    const spot = (t = 1) => {
      for (let q = 0; q < 60; q++) {
        const X = 1 + (rnd() * (W1 - 2) | 0), Y = 1 + (rnd() * (H1 - 2) | 0);
        if (is(X, Y, t) && is(X + 1, Y, t) && is(X, Y + 1, t)) return [X, Y];
      }
      return null;
    };
    const pn = spot();
    if (pn) {
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (is(pn[0] + i, pn[1] + j, 1)) cell(pn[0] + i, pn[1] + j, (p) => to(p, PRIMER, 0.5));
    }
    for (let d = 0; d < 2 + lv * 2; d++) {
      const c = spot();
      if (!c) continue;
      for (let j = 0; j < 2; j++) for (let i = 0; i < 2 + (lv > 1 ? 1 : 0); i++) if (is(c[0] + i, c[1] + j, 1)) cell(c[0] + i, c[1] + j, (p) => tone(p, i === 0 && j === 0 ? 1.18 : 0.7));
    }
    for (let Y = 0; Y < H1; Y++) for (let X = 0; X < W1; X++) {
      if (!is(X, Y, 1) && !is(X, Y, 8)) continue;
      const low = top ? 0.1 : Math.max(0, (Y / H1 - 0.55) / 0.45), rim = !is(X, Y + 1, 1) || !is(X - 1, Y, 1) || !is(X + 1, Y, 1);
      if (hash2(X, Y, s.seed + 71) < (rim ? 0.07 : 0.018) * lv * lv) cell(X, Y, (p) => to(p, RUST, 0.72));
      if (hash2(X, Y, s.seed + 72) < low * (lv > 1 ? 0.9 : 0.55)) cell(X, Y, (p) => {
        s.sc[p] = Math.max(s.sc[p], 1);
      });
    }
    s.wear = lv;
    if (lv < 2) {
      paint(s, 0, 0, w, h);
      return s;
    }
    const fires = [[top || s.view === "side" ? W1 * 0.82 : W1 * 0.5, H1 * 0.45], [W1 * (0.2 + rnd() * 0.4), H1 * (0.3 + rnd() * 0.4)]], R = Math.max(3.5, Math.min(W1, H1) * 0.5);
    if (!top && s.view !== "side") fires.length = 1;
    for (let Y = 0; Y < H1; Y++) for (let X = 0; X < W1; X++) {
      let d = 9;
      for (const f of fires) d = Math.min(d, Math.hypot(X - f[0], (Y - f[1]) * 1.3) / R);
      const q = 1.05 - d + (hash2(X, Y, s.seed + 73) - 0.5) * 0.6;
      if (q > 0) cell(X, Y, (p) => {
        s.sc[p] = Math.max(s.sc[p], q > 0.85 ? 3 : q > 0.45 ? 2 : 1);
      });
    }
    for (let g = 0; g < 3; g++) {
      const c = g === 0 ? [Math.round(fires[0][0]) - 2, Math.round(fires[0][1]) - 1] : spot();
      if (!c) continue;
      const gw = 3 + (rnd() * 3 | 0), gh = 2 + (rnd() * 2 | 0);
      for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
        const X = c[0] + i, Y = c[1] + j, corner = (i === 0 || i === gw - 1) && (j === 0 || j === gh - 1);
        if (is(X, Y, 1) && !(corner && hash2(X, Y, s.seed + 74) < 0.6)) cell(X, Y, (p) => {
          if (s.plate[p]) {
            s.plate[p] = 0;
            s.stripped = (s.stripped || 0) + 1;
          }
        });
      }
    }
    for (let Y = 0; Y < H1; Y++) for (let X = 0; X < W1; X++) if (is(X, Y, 2)) cell(X, Y, (p) => {
      if (hash2(X, Y, s.seed + 75) < 0.7) {
        s.plate[p] = 0;
        s.stripped = (s.stripped || 0) + 1;
      } else to(p, [150, 170, 190], 0.25);
    });
    for (let p = 0; p < n; p++) if (mat[p] === 3 || mat[p] === 4 || mat[p] === 7) {
      s.pc.set(mat[p] === 7 ? PAD : DEADLAMP, p * 3);
      s.flag[p] = 0;
      s.glow[p] = 0;
    }
    for (const r of s.rooms) if (r && r.type === "reactor") {
      for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) {
        const p = y * w + x;
        if (s.room[p] === r.id && s.inner[p] && s.plate[p] && hash2(x / k | 0, y / k | 0, s.seed + 76) < 0.7) {
          s.inner[p] = 0;
          r.left--;
        }
      }
      for (let y = r.y0; y <= r.y1 && r.left >= r.total * 0.42; y++) for (let x = r.x0; x <= r.x1 && r.left >= r.total * 0.42; x++) {
        const p = y * w + x;
        if (s.room[p] === r.id && s.inner[p] && s.plate[p]) {
          s.inner[p] = 0;
          r.left--;
        }
      }
      r.hurt = true;
      r.dead = r.left < r.total * 0.45;
    }
    s.power = s.rooms.some((r) => r && r.type === "reactor" && !r.dead);
    paint(s, 0, 0, w, h);
    return s;
  }
  function glowImage(s) {
    const n = s.w * s.h, img = new Uint8ClampedArray(n * 4);
    for (let p = 0; p < n; p++) {
      const f = s.flag[p] & 7, lit = s.glow ? s.glow[p] > 0 : f === 1 || f === 2 || f === 3;
      if (!lit || !s.plate[p] || !s.power) continue;
      const r = s.rooms[s.room[p]];
      if (r && r.dead) continue;
      img[p * 4] = s.pc[p * 3];
      img[p * 4 + 1] = s.pc[p * 3 + 1];
      img[p * 4 + 2] = s.pc[p * 3 + 2];
      img[p * 4 + 3] = 255;
    }
    return { w: s.w, h: s.h, img };
  }
  function buildVehicle(id, opt = {}) {
    const v = VEHICLES[id];
    if (!v) throw new Error("ship-gen: no vehicle " + id);
    if (!v.ground) return buildShip(v.ship === "car" ? { ...opt, cockpit: "car" } : { ...opt, type: v.ship });
    const seed = opt.seed ?? (opt.address ? seedOf(opt.address) & 2147483647 : 1), tech = opt.tech || 1, paint2 = opt.paint ? rgb3(opt.paint) : CIVIL[mulberry2(seed ^ 20973)() * CIVIL.length | 0];
    const wear = Math.max(0, Math.min(2, opt.wear | 0)), view = opt.view || "side";
    if (!VEHICLE_VIEWS.includes(view)) throw new Error("ship-gen: no view " + view);
    const G = GROUND[id], s = buildShip({ seed, scale: opt.scale, type: {
      ...G,
      dead: wear > 1,
      glass: void 0,
      glassCut: G.glass,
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
      art,
      style: { hull: ramp7(paint2), accent: CHROME, win: "#bfe8e0", family: "round", glass: "wrap", door: "hinged" }
    } });
    s.vehicle = id;
    s.drive = v.drive[tech];
    s.view = "side";
    s.wear = 0;
    if (view === "side") return wear ? wearDown(s, wear) : s;
    const k = s.scale, one = k === 1 ? s : buildVehicle(id, { ...opt, seed, scale: 1, view: "side", wear: wear > 1 ? 2 : 0 });
    const t = asShip(drawView(id, view, G, SHAPE.get(one), { H: s.fac.hull.map(rgb3), A: s.fac.accent.map(rgb3) }, k, s.drive === "hover", wear > 1), s, view);
    t.wear = 0;
    return wear ? wearDown(t, wear) : t;
  }

  // src/model.js
  var OUTLINE_STEP = 0.5;
  function modelOf(s, address) {
    if (s.capital) return capitalModel(s, address);
    const outline = (D) => Array.from({ length: Math.round(s.len / OUTLINE_STEP) + 1 }, (_, i) => {
      const at2 = s.bell + i * OUTLINE_STEP * m;
      let half = 0;
      for (let x = Math.max(s.bell, Math.floor(at2 - 1)); x <= Math.min(s.w - 1, Math.floor(at2 + 1)); x++) for (let y = D.y0; y <= D.y1; y++) if (s.hull[y * s.w + x]) half = Math.max(half, s.hz[y * s.w + x]);
      return fix2(half / m);
    });
    const m = (s.w - s.bell) / s.len, rooms = s.rooms.filter(Boolean), tops = [...new Set(rooms.map((r) => r.y0))].sort((a, b) => a - b);
    const level = (r) => tops.indexOf(r.y0), fix2 = (v) => Math.round(v * 100) / 100;
    const out = rooms.map((r) => ({ id: "room-" + r.id, kind: r.type, level: level(r), x: fix2(Math.max(0, r.x0 - s.bell) / m), y: 0, w: fix2((r.x1 - Math.max(r.x0, s.bell) + 1) / m), h: fix2((r.y1 - r.y0 + 1) / m) }));
    const links = [], lifts = [];
    for (const a of rooms) for (const b of rooms) if (a.id < b.id && a.y0 === b.y0 && (a.x1 + 1 === b.x0 || b.x1 + 1 === a.x0)) links.push(["room-" + a.id, "room-" + b.id]);
    if (s.decks && tops.length > 1) {
      let best = null;
      for (let q = 0.2; q <= 0.8; q += 0.01) {
        const x = s.bell + q * (s.w - s.bell);
        let room2 = 1e9;
        for (const r of rooms) if (x >= r.x0 && x <= r.x1 + 1) room2 = Math.min(room2, x - r.x0, r.x1 + 1 - x, r.type === "engine" || r.type === "bridge" ? 0 : 1e9);
        const v = Math.min(room2, 1.6 * m) - Math.abs(q - 0.5) * m * 0.5;
        if (!best || v > best[0]) best = [v, x];
      }
      lifts.push({ id: "lift-1", levels: tops.map((_, i) => i), x: fix2((best[1] - s.bell) / m) });
    } else if (tops.length > 1) {
      const up = rooms.filter((r) => r.y0 === tops[0]).sort((a, b) => a.x0 - b.x0), mid = up[up.length >> 1];
      lifts.push({ id: "lift-1", levels: tops.map((_, i) => i), x: fix2(Math.max(0, mid.x0 - s.bell) / m) });
    }
    const at = (x) => fix2((x - s.bell) / m);
    const seat = rooms.filter((r) => r.type === "bridge").pop(), bridge = seat && s.glass && s.glass.lights ? { room: "room-" + seat.id, x: fix2(Math.max(0, s.glass.x0 - s.bell) / m), w: fix2((s.glass.x1 - s.glass.x0 + 1) / m), panes: s.glass.lights } : null;
    return {
      kind: "ship",
      id: s.typeId || s.name,
      name: s.name,
      seed: s.seed >>> 0,
      ...address ? { address } : null,
      layout: s.layout || 0,
      size: { w: fix2(s.len), h: fix2(s.h / m), beam: fix2((s.beam || 0) / m) },
      levels: tops.map((_, i) => ({ id: i, name: "Deck " + (i + 1), ...s.decks && s.hz && s.hull ? { tall: fix2((s.decks[i].y1 - s.decks[i].y0 + 1) / m), outline: outline(s.decks[i]) } : null })),
      rooms: out,
      links,
      lifts,
      fixtures: [],
      ...bridge ? { bridge } : null,
      ...s.hatch && s.decks ? { hatch: { x: at(s.hatch.x + s.hatch.w / 2), level: s.hatch.side ? s.decks.findIndex((d) => s.hatch.y + s.hatch.h / 2 <= d.y1) : 0, roof: !s.hatch.side } } : null,
      guns: s.turrets.map((g) => ({ kind: g.kind, side: g.side, x: at(g.x), room: "room-" + g.room }))
    };
  }
  function capitalModel(s, address) {
    const m = s.w / s.len, fix2 = (v) => Math.round(v * 100) / 100, rooms = s.rooms.filter((r) => r && r.kind && !r.lift), top = {};
    for (const r of rooms) top[r.level] = Math.min(top[r.level] ?? 1e9, r.y0);
    return {
      kind: "ship",
      id: s.capital,
      name: s.name,
      seed: s.seed >>> 0,
      ...address ? { address } : null,
      size: { w: fix2(s.len), h: fix2(s.h / m) },
      levels: s.levels.map((l) => ({ ...l })),
      rooms: rooms.map((r) => ({ id: r.key, kind: r.kind, level: r.level, x: fix2(r.x0 / m), y: fix2((r.y0 - top[r.level]) / m), w: fix2((r.x1 - r.x0 + 1) / m), h: fix2((r.y1 - r.y0 + 1) / m) })),
      links: s.links.map((l) => l.slice()),
      lifts: s.lifts.map((l) => ({ id: l.id, levels: l.levels.slice(), x: fix2(l.x0 / m), w: fix2((l.x1 - l.x0 + 1) / m) })),
      fixtures: s.fixtures.map((f) => ({ ...f })),
      mounts: s.mounts.map((q) => ({ ...q }))
    };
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

  // src/capital.js
  var rgb4 = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  var hash3 = (x, y, s = 0) => {
    let h = Math.imul(x * 374761393 + y * 668265263 + s * 2147483647, 1274126177);
    h ^= h >>> 13;
    h = Math.imul(h, 1103515245);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  };
  var clamp2 = (v, a, b) => v < a ? a : v > b ? b : v;
  var GLYPH = { H: ["101", "101", "111", "101", "101"], S: ["111", "100", "111", "001", "111"], C: ["111", "100", "100", "100", "111"], 0: ["111", "101", "101", "101", "111"], 7: ["111", "001", "001", "010", "010"], 1: ["010", "110", "010", "010", "111"], 2: ["111", "001", "111", "100", "111"], 3: ["111", "001", "011", "001", "111"] };
  var CAPITAL_HULLS = {
    kestrel: {
      box: { x: [-94, 78], y: [-2, 72] },
      unit: 1.6,
      armor: 3,
      style: { hull: ["#0a0c12", "#1c2029", "#3a4050", "#4c5468", "#5c6478", "#80869a", "#c2c8d4"], accent: ["#4a3010", "#96642c", "#d8a050"], win: "#ffd28c", family: "straight", glass: "plain", door: "blast" },
      decks: { 0: [50, 56], 1: [18, 30], 2: [8, 18], 3: [-2, 8] },
      rooms: {
        bridge: [[-2, 20, 50, 56]],
        war: [[46, 78, 18, 30]],
        corridor: [[-58, 46, 18, 20.4]],
        "empty-1a": [[34, 46, 20.4, 30]],
        quarters: [[18, 28, 20.4, 30]],
        sim: [[2, 15, 20.4, 30]],
        medbay: [[-12, 2, 20.4, 30]],
        lounge: [[-24, -12, 20.4, 30]],
        heads: [[-30, -24, 20.4, 30]],
        berths: [[-44, -30, 20.4, 30]],
        mess: [[-58, -44, 20.4, 30]],
        hangar: [[-58, 20, 8, 18], [-57, -41, -2, 5.6]],
        ready: [[20, 28, 13, 18]],
        passage: [[20, 28, 8, 13]],
        engineering: [[-74, -61, -2, 30]],
        "airlock-1": [[34, 40, 10.6, 16]],
        "airlock-2": [[34, 40, 4.6, 10]],
        "airlock-3": [[34, 40, -1.4, 4]],
        spine3: [[-58, 28, 5.6, 8]],
        range: [[20, 28, -2, 5.6]],
        market: [[6, 20, -2, 5.6]],
        magazine: [[-4, 6, -2, 5.6]],
        "empty-3a": [[-10, -4, -2, 5.6]],
        workshop: [[-20, -10, -2, 5.6]],
        cargo: [[-41, -23, -2, 5.6]]
      },
      tiers: { bridge: 2, "empty-1a": 4, quarters: 4, sim: 4, medbay: 4, lounge: 2, heads: 4, berths: 4, mess: 4, ready: 2, passage: 2, range: 3, market: 3, magazine: 2, workshop: 2 },
      shafts: { fore1: [31, 34, -2, 30], fore2: [28, 31, -2, 30], freight: [-23, -20, -2, 10.5], island: [15, 18, 18, 54], aft: [-61, -58, -2, 30] },
      links: [
        ["corridor", "war"],
        ["corridor", "quarters"],
        ["corridor", "sim"],
        ["corridor", "mess"],
        ["corridor", "berths"],
        ["corridor", "heads"],
        ["corridor", "medbay"],
        ["corridor", "lounge"],
        ["corridor", "empty-1a"],
        ["passage", "ready"],
        ["passage", "hangar"],
        ["ready", "hangar"],
        ["passage", "airlock-1"],
        ["passage", "airlock-2"],
        ["passage", "airlock-3"],
        ["spine3", "market"],
        ["spine3", "range"],
        ["spine3", "cargo"],
        ["spine3", "workshop"],
        ["cargo", "workshop"],
        ["spine3", "empty-3a"],
        ["spine3", "magazine"],
        ["market", "magazine"]
      ],
      drives: [[6, -94, 4, -86], [11, -87, 7.6, -78], [5.5, -84, 3.6, -78], [15.5, -84, 3.6, -78]],
      mounts: { "mount-a": { x: 37, up: 1.2, dir: 1 }, "mount-b": { x: 27, up: 4.8, dir: 1 }, "mount-x": { x: -56, up: 1.2, dir: -1 }, "mount-aa1": { x: 38, near: true }, "mount-aa2": { x: 38 }, "mount-aa3": { x: -62, near: true }, "mount-aa4": { x: -62 }, cells: { x: -25 } },
      number: "HSC 07"
    }
  };
  var T = { HULL: 0, DARK: 1, ISLE: 2, POD: 3, HOUSE: 4, GUN: 5, BARB: 6, TUB: 7, SPON: 8, STRAKE: 9, CELL: 10, VENT: 11, FAR: 12, BARREL: 13, MAST: 14, STACK: 15, MOUTH: 16 };
  var BASE = { [T.DARK]: 2.6, [T.ISLE]: 4.2, [T.HOUSE]: 4.8, [T.GUN]: 4.2, [T.BARB]: 2.8, [T.TUB]: 2.8, [T.SPON]: 4.4, [T.STRAKE]: 3, [T.CELL]: 2.6, [T.VENT]: 3, [T.FAR]: 2.2, [T.BARREL]: 3.6, [T.MAST]: 3.4, [T.STACK]: 2.6 };
  var GLS3 = [[7, 10, 20], [11, 18, 34], [17, 29, 52], [26, 44, 74]];
  var COWL2 = [3, 4, 8];
  var pane = (() => {
    const rows = COCKPIT_CUTS.kestrel.rows.split("/").map((r) => r.replace(/(\d+)(.)/g, (_, n, ch) => ch.repeat(+n))).filter((r) => /[a-z]/.test(r)), W = rows[0].length, foot = rows[Math.floor(rows.length * 0.7)];
    const posts = [...foot].flatMap((ch, x) => x && ch !== "." && foot[x - 1] !== "." && ch !== foot[x - 1] ? [x / W] : []), mid = Math.floor((posts[posts.length - 1] + 1) / 2 * W), col = rows.map((r) => r[mid]).filter((ch) => ch !== "."), rail = col.lastIndexOf(col[0]) / col.length;
    return (ux, uy) => {
      const u = (ux + 1.7) / 21.4, v = (55.6 - uy) / 5.2;
      return u < 0 || u >= 1 || v < 0 || v >= 1 ? -1 : posts.filter((p) => u >= p).length * 2 + (v > rail ? 1 : 0);
    };
  })();
  function buildCapital(id = "kestrel", opt = {}) {
    const rec = CAPITALS[id], sp = CAPITAL_HULLS[id];
    if (!rec || !sp) throw new Error("ship-gen: no capital " + id);
    const seed = opt.seed ?? (opt.address ? seedOf(opt.address) & 2147483647 : 1), tier = opt.tough || 0, rnd = mulberry2(seed), grade = gradeFor(opt.grade, id), thick = GLASS_GRADES[grade].plate;
    const [BX0, BX1] = sp.box.x, [BY0, BY1] = sp.box.y, w = Math.round(rec.len * PX_PER_M), Q = (w - 1) / (BX1 - BX0), h = Math.round((BY1 - BY0) * Q), n = w * h;
    const X = (v) => Math.round((v - BX0) * Q), Y = (v) => Math.round((BY1 - v) * Q), P = (x, y) => y * w + x;
    const fac = { name: rec.name.toLowerCase(), ...sp.style };
    const type = { id, name: rec.name, kind: rec.type, capital: true, len: rec.len, w, h, armor: sp.armor, role: rec.role, maker: rec.maker, guns: rec.mounts.map((m2) => m2[2]), style: sp.style };
    const s = {
      type,
      typeId: id,
      capital: id,
      cockpit: null,
      name: rec.name,
      faction: null,
      livery: null,
      w,
      h,
      fac,
      scale: 1,
      bell: 0,
      len: rec.len,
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
    const part = new Uint8Array(n), tag = new Uint8Array(n), shade = new Float32Array(n);
    const fill = (pt, tg, x0, x1, y0, y1, test, over = true) => {
      const ya = Math.max(0, Y(y1)), yb = Math.min(h, Y(y0)), xa = Math.max(0, X(x0)), xb = Math.min(w, X(x1));
      for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
        const p = P(x, y);
        if (!over && part[p]) continue;
        if (test && !test(x / Q + BX0, BY1 - y / Q)) continue;
        part[p] = pt;
        tag[p] = tg;
        shade[p] = (y - ya) / Math.max(1, yb - ya - 1);
      }
    };
    const m = sp.mounts, drv = sp.drives;
    fill(2, T.FAR, -86, -78, 0, 12, (x, y) => y >= (-80 - x) * 0.25 - 1);
    const bell = (i) => {
      const [cy, face, r, root] = drv[i], len = root - face;
      s.bells.push({ x: X(face), y: Y(cy), r: Math.round(r * Q * 0.8) });
      fill(4, 1 + i, face, root, cy - r, cy + r, (x, y) => Math.abs(y - cy) < r * (0.84 + 0.16 * Math.min(1, (root - x) / len)));
    };
    bell(0);
    fill(1, T.HULL, -74, 40, -2, 18, (x, y) => y >= -2 + Math.max(0, x - 39.3) && y >= -2 + Math.max(0, -73.3 - x));
    fill(1, T.HULL, -74, 78, 16, 30, (x, y) => y <= 30 - Math.max(0, x - 70) * 0.3 && (x < 40 ? y >= 18 : y >= 16 + Math.max(0, x - 60) * (6.5 / 18)), false);
    fill(1, T.DARK, -78, -74, 0, 24);
    bell(1);
    bell(2);
    bell(3);
    const taken = (x, bw) => x + bw > 50 || x + bw > -20 && x < 22 || x + bw > -38 && x < -12 || ["mount-a", "mount-b", "mount-x"].some((k) => x + bw > m[k].x - 8 && x < m[k].x + 8);
    for (let i = 0; i < 60; i++) {
      const x = -70 + rnd() * 116, bw = 2 + rnd() * 4, bh = 0.5 + rnd() * 1.2, vent = rnd() < 0.4;
      if (!taken(x, bw)) fill(2, vent ? T.VENT : T.DARK, x, x + bw, 30, 30 + bh);
    }
    fill(2, T.CELL, -36, -14, 30, 30.7);
    for (const k of ["mount-x", "mount-b", "mount-a"]) {
      const { x: mx, up, dir } = m[k], by = 30 + up;
      fill(2, T.BARB, mx - 5.2, mx + 5.2, 30, by, (x, y) => Math.abs(x - mx) < 5.2 - (y - 30) * 0.12);
      fill(2, T.GUN, mx - 6, mx + 6, by, by + 3.6, (x, y) => (x - mx) * dir <= 5.4 - Math.max(0, y - by - 1.6) * 1.1 && (x - mx) * dir >= -5.8 + Math.max(0, y - by - 2.6) * 0.8);
      const b0 = Math.min(mx + 4 * dir, mx + 18.2 * dir), b1 = Math.max(mx + 4 * dir, mx + 18.2 * dir);
      fill(3, T.BARREL, b0, b1, by + 1.5, by + 2.7, (x, y) => {
        const d = (x - mx) * dir, half = d < 8 ? 0.6 : d > 17 ? 0.5 : 0.32;
        return Math.abs(y - by - 2.1) < half;
      }, false);
    }
    fill(2, T.STACK, -18, -6, 30, 45, (x, y) => x >= -18 + (y - 30) * (2 / 15) && x <= -6 - (y - 30) / 15);
    fill(2, T.ISLE, -6, 20, 30, 40);
    fill(2, T.ISLE, -1, 18, 40, 50);
    fill(2, T.DARK, -6.5, 20.5, 39.5, 40);
    fill(2, T.DARK, -1.5, 18.5, 44, 45);
    fill(2, T.DARK, -2.5, 20.5, 49.5, 50);
    for (const x of [-1, 5, 11, 17]) fill(2, T.DARK, x, x + 1, 45, 49.5);
    fill(2, T.POD, -2, 20, 50, 56);
    fill(2, T.DARK, -3, 21, 56, 57);
    fill(2, T.HOUSE, 3, 15, 57, 61);
    fill(3, T.MAST, 8.5, 9.5, 61, 70);
    fill(3, T.MAST, 6.5, 11.5, 66, 66.5);
    fill(3, T.MAST, 7, 11, 69.6, 71.4, (x, y) => Math.abs(y - 69.8 - (x - 9) * (x - 9) * 0.35) < 0.35);
    const locks = ["airlock-1", "airlock-2", "airlock-3"].map((k) => sp.rooms[k][0]);
    for (const [, , y0, y1] of locks) for (let y = Y(y1 - 0.5); y < Y(y0 + 0.5); y++) for (let x = X(38.2); x < X(40); x++) {
      part[P(x, y)] = 0;
      tag[P(x, y)] = 0;
    }
    const topY = new Int16Array(w).fill(-1), botY = new Int16Array(w).fill(-1);
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (part[P(x, y)] === 1) {
      if (topY[x] < 0) topY[x] = y;
      botY[x] = y;
    }
    const lifts = [], deckOf = (k) => rec.rooms.find((r) => r[0] === k)[2];
    const mk = (key, kind, level, boxes, ty) => {
      const r = {
        id: s.rooms.length,
        key,
        kind,
        level,
        type: ty || BIG_ROOMS[kind].as,
        label: (kind ? BIG_ROOMS[kind].name : "Drives").toUpperCase(),
        crewed: kind ? BIG_ROOMS[kind].crewed : false,
        x0: w,
        x1: -1,
        y0: h,
        y1: -1,
        boxes: boxes.map(([a, b, c, d]) => [X(a), X(b) - 1, Y(d), Y(c) - 1]),
        total: 0,
        left: 0,
        air: 1,
        fire: 0,
        open: 0,
        dead: false,
        hurt: false,
        airless: false
      };
      s.rooms.push(r);
      return r;
    };
    for (const [key, kind, level] of rec.rooms) mk(key, kind, level, sp.rooms[key]);
    for (const key in rec.lifts) {
      const r = mk(key, "lift", Math.min(...rec.lifts[key]), [sp.shafts[key]]);
      r.lift = true;
      r.stops = rec.lifts[key].slice();
      lifts.push(r);
    }
    mk("drives", null, 2, [[-78, -74, 0, 24]], "engine");
    const claim = (r) => {
      for (const [x0, x1, y0, y1] of r.boxes) for (let y = Math.max(0, y0); y <= Math.min(h - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(w - 1, x1); x++) {
        const p = P(x, y);
        if (part[p] !== 1 && part[p] !== 2 || s.room[p]) continue;
        s.room[p] = r.id;
        if (x < r.x0) r.x0 = x;
        if (x > r.x1) r.x1 = x;
        if (y < r.y0) r.y0 = y;
        if (y > r.y1) r.y1 = y;
      }
    };
    for (const r of lifts) claim(r);
    for (const r of s.rooms) if (r && !r.lift) claim(r);
    const H = fac.hull.map(rgb4), A = fac.accent.map(rgb4), WIN = rgb4(fac.win), put2 = (arr, p, c) => {
      arr[p * 3] = c[0];
      arr[p * 3 + 1] = c[1];
      arr[p * 3 + 2] = c[2];
    };
    const edge = (x, y) => x < 0 || y < 0 || x >= w || y >= h || !part[P(x, y)];
    const PW = Math.round(6 * Q), PH = Math.round(3 * Q), yRoof = Y(30);
    const num = sp.number, NP = 1.6, NX = -12, NY = 20.6, numAt = (x, y) => {
      const u = x - NX, wd = num.length * 4 * NP - NP;
      if (u < 0 || u >= wd || y < NY || y >= NY + 5 * NP) return false;
      const c = Math.floor(u / NP), g = GLYPH[num[Math.floor(c / 4)]];
      return !!g && c % 4 !== 3 && g[4 - Math.floor((y - NY) / NP)][c % 4] === "1";
    };
    const lockNo = (x, y) => {
      for (let i = 0; i < 3; i++) {
        const u = Math.floor((x - 35.4) / 0.45), v = Math.floor((locks[i][3] - 0.9 - y) / 0.45);
        if (u >= 0 && u < 3 && v >= 0 && v < 5 && GLYPH[i + 1][v][u] === "1") return true;
      }
      return false;
    };
    const strake = (x, y) => {
      for (let i = 0; i < 5; i++) {
        const x0 = 44 + 5.5 * i, yy = 19.2 + 0.15 * i;
        if (x >= x0 && x < x0 + 9 && Math.abs(y - yy) < 0.6) return true;
      }
      return false;
    };
    const tub = (x, y) => (Math.abs(x - 38) < 5 || Math.abs(x + 62) < 5) && y >= 26 && y < 28.5;
    let panes = 0;
    const lights = /* @__PURE__ */ new Set();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = P(x, y), pt = part[p];
      if (!pt) continue;
      const ux = x / Q + BX0, uy = BY1 - y / Q, tg = tag[p], v = shade[p];
      let c, hp = sp.armor + Math.min(2, tier), lit = 0;
      const out = edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1);
      if (pt === 4) {
        const [cy, face, r] = drv[tg - 1], t = (uy - cy) / r;
        c = H[clamp2(Math.round(4.7 - (t + 1) * 1.6 - (tg === 1 ? 1 : 0)), 1, 5)];
        if ((ux - BX0) % 1.5 < 0.17) c = H[1];
        hp = 2;
        if (ux < face + 0.5 && Math.abs(t) < 0.74) {
          c = Math.abs(t) < 0.45 ? [214, 248, 255] : [150, 220, 250];
          lit = 2;
        }
      } else if (tg === T.POD) {
        const id2 = pane(ux, uy), left = pane(ux - 3 / Q, uy), up = pane(ux, uy + 3 / Q), fr = id2 < 0 || left >= 0 && left !== id2 || up >= 0 && up !== id2;
        if (fr) c = H[uy > 55.6 || id2 >= 0 && pane(ux - 1 / Q, uy) !== id2 || id2 >= 0 && pane(ux, uy + 1 / Q) !== id2 ? 5 : 3];
        else {
          lights.add(id2);
          c = GLS3[clamp2(Math.floor((uy - 50.4) / 5.2 * 4), 0, 3)];
          hp = thick;
          lit = 4;
          panes++;
          if (uy < 51.9) {
            const cw = (ux + 2) % 5;
            if (cw > 1.2 && cw < 4.4) {
              c = COWL2;
              if (uy > 51.5 && Math.floor(ux * 3) % 3 === 0) {
                c = hash3(x, y, seed) < 0.6 ? WIN : [127, 216, 255];
                lit = 1;
              }
            }
          }
        }
      } else if (pt === 3) {
        c = H[clamp2(Math.round(BASE[tg] + 1 - v * 2), 1, 5)];
        hp = 1;
        if (tg === T.BARREL) {
          const mk2 = ["mount-a", "mount-b", "mount-x"].map((k) => m[k]).find((q) => Math.abs(ux - q.x) < 19 && Math.abs(uy - 32.1 - q.up) < 1);
          if (mk2 && (ux - mk2.x) * mk2.dir > 17.9) c = H[1];
        }
      } else if (pt === 2) {
        let lv = BASE[tg] + 1.1 - v * 2.2;
        const pu = Math.floor(x / (PW >> 1)), pv = Math.floor(y / PH), q = hash3(pu, pv, seed + 3);
        if (tg === T.ISLE || tg === T.GUN || tg === T.HOUSE) lv += q < 0.16 ? 0.9 : q > 0.86 ? -0.8 : 0;
        c = H[clamp2(Math.round(lv), 1, 6)];
        hp = 2;
        if ((tg === T.ISLE || tg === T.HOUSE) && (x % (PW >> 1) === 0 || y % PH === 0)) c = H[clamp2(Math.round(lv) - 2, 1, 6)];
        if (tg === T.ISLE) {
          const row = uy >= 34 && uy < 34.5 || uy >= 37 && uy < 37.5 || ux > 0 && ux < 17 && (uy >= 42 && uy < 42.5 || uy >= 47 && uy < 47.5);
          if (row && (ux + 6) % 2.5 < 0.5 && ux > -5.2 && ux < 19.2) {
            if (hash3(Math.floor(ux / 2.5), Math.floor(uy), seed) < 0.8) {
              c = WIN;
              lit = 1;
            } else c = H[1];
          }
        }
        if (tg === T.GUN) {
          const mk2 = ["mount-a", "mount-b", "mount-x"].map((k) => m[k]).find((q2) => Math.abs(ux - q2.x) < 7);
          if (mk2 && Math.abs(uy - 30 - mk2.up - 1.1) < 0.2 && Math.abs(ux - mk2.x) < 3.6) c = A[1];
        }
        if (tg === T.STACK) {
          if (Math.abs(uy - 42.4) < 0.45) c = A[1];
          else if (Math.abs(uy - 36) < 0.1 || uy > 31 && uy < 41 && Math.abs((ux + 18) % 3 - 1.5) < 0.09) c = H[1];
          if (uy > 44.2 && ux > -15 && ux < -8) {
            c = [255, 176, 80];
            lit = 1;
          }
        }
        if (tg === T.CELL) c = Math.floor((ux + 36) / 4.4) !== Math.floor((ux + 36 - 0.3) / 4.4) ? H[1] : uy > 30.4 ? A[1] : H[2];
        if (tg === T.VENT && x & 1) c = H[1];
        if (tg === T.FAR && uy > 7.8 && uy < 8.3 && (Math.floor(ux * 2) % 8 + 8) % 8 < 2) {
          c = [70, 110, 150];
          lit = 1;
        }
        const up = y > 0 ? tag[p - w] : 0;
        if (tg !== T.FAR && part[p - w] && up !== tg && !out) c = H[Math.min(6, clamp2(Math.round(lv), 1, 6) + 1)];
      } else {
        const v0 = (y - topY[x]) / Math.max(1, botY[x] - topY[x]), pu = Math.floor(x / PW), pv = Math.floor((y - yRoof) / PH), q = hash3(pu, pv, seed), tone = tg === T.DARK ? -1.4 : q < 0.16 ? 1 : q > 0.86 ? -1 : 0;
        let lv = clamp2(Math.round(4.7 - v0 * 2.3 + tone), 1, 6);
        if (v0 > 0.96) lv = Math.min(6, lv + 1);
        c = H[lv];
        if (uy >= 8 && uy < 18 && ux > -74 && ux < 40) hp++;
        const sx = x % PW, sy = (y - yRoof) % PH, half = hash3(pu, pv, seed + 7) < 0.45 && sx === PW >> 1;
        if (sx === 0 || sy === 0) c = H[Math.max(1, lv - 2)];
        else if (half) c = H[Math.max(1, lv - 1)];
        else if (sx === 1 && (y & 3) === 1 && lv < 6) c = H[lv + 1];
        else if (hash3(x >> 1, y >> 1, seed + 5) > 0.985 && lv > 2) c = H[lv - 1];
        if (y === Y(18) || y === Y(8)) c = H[Math.max(1, lv - 2)];
        if (tg === T.HULL) {
          if (uy >= 18.5 && uy < 19.5 && ux > -72 && ux < 52) c = A[clamp2(lv - 3, 0, 2)];
          if (strake(ux, uy)) c = H[Math.max(1, lv - 2)];
          if (ux > -46 && ux < -4 && uy >= 6 && uy < 13) {
            const e = Math.min(ux + 46, -4 - ux);
            c = H[clamp2(lv + (uy > 12.4 ? 2 : e < 1.5 ? -1 : 1), 1, 6)];
            if (uy < 6.4) c = H[1];
            if (uy >= 10 && uy < 10.5 && (Math.floor(ux * 2) % 6 + 6) % 6 < 2 && e > 2) {
              c = [255, 196, 120];
              lit = 1;
            }
          }
          if (tub(ux, uy)) {
            const e = Math.min(Math.abs(Math.abs(ux - 38) - 5), Math.abs(Math.abs(ux + 62) - 5));
            c = uy < 27 ? H[1] : e < 0.4 || uy > 28.1 ? H[4] : H[2];
          }
          if (numAt(ux, uy)) c = H[6];
          else if ((uy >= 22 && uy < 22.5 || uy >= 25 && uy < 25.5) && ux > -70 && ux < 44 && !(ux > NX - 1 && ux < NX + 38) && !tub(ux, uy) && Math.floor(ux * 2) % 4 === 0) {
            if (hash3(Math.floor(ux * 2), Math.floor(uy), seed) < 0.78) {
              c = WIN;
              lit = 1;
            } else c = H[1];
          }
          if (ux > 48 && ux < 76.4 && uy >= 22 && uy < 25.2 && uy < 30 - Math.max(0, ux - 70) * 0.3 - 1.2) {
            const fr = (ux - 48) % 2.4 < 0.2 || uy > 24.95 || uy < 22.2;
            if (fr) c = H[4];
            else {
              c = GLS3[clamp2(Math.floor((uy - 22) / 3.2 * 4), 0, 3)];
              hp = 1;
              lit = 4;
              if (uy < 22.9 && Math.floor(ux * 2.5) % 4 === 0) {
                c = [127, 216, 255];
                lit = 1;
              }
            }
          }
          if (ux > 33.4 && ux < 38.2) {
            for (const [, , y0, y1] of locks) if (uy > y0 && uy < y1 && (uy > y1 - 0.5 || uy < y0 + 0.5 || ux > 37.7)) c = Math.floor((ux + uy) / 0.45) & 1 ? [214, 170, 40] : [30, 26, 20];
            if (lockNo(ux, uy)) c = H[6];
            if (ux > 37.7) {
              for (const [, , y0, y1] of locks) if (uy > y0 + 0.5 && uy < y1 - 0.5) {
                c = [255, 176, 60];
                lit = 1;
              }
            }
          }
          if (uy < -1.5 && ux > -59 && ux < -39) c = Math.floor(ux / 0.8) & 1 ? [214, 168, 40] : [34, 30, 24];
          if (uy >= 25.8 && uy < 26.2 && ux > -67 && ux < 37 && (ux + 66) % 6 < 0.4 && !tub(ux, uy)) {
            c = [80, 255, 120];
            lit = 1;
          }
        }
      }
      if (pt === 4 && (part[p - 1] === 4 && tag[p - 1] !== tg || part[p + w] === 4 && tag[p + w] !== tg || part[p - w] === 4 && tag[p - w] !== tg)) {
        c = H[0];
        lit = 0;
      }
      if (out) {
        c = H[0];
        lit = 0;
      } else if (edge(x, y - 2) && pt !== 4 && !lit) c = H[6];
      else if (pt !== 4 && !lit && tg && tg !== T.DARK && x > 0 && y > 0 && (part[p - 1] && tag[p - 1] !== tg && tag[p - 1] !== T.DARK || part[p + w] && tag[p + w] !== tg)) c = H[1];
      put2(s.pc, p, c);
      s.plate[p] = s.plate0[p] = hp;
      s.flag[p] = lit;
    }
    {
      const p = P(X(9), Y(71.6));
      if (part[p]) {
        put2(s.pc, p, [255, 70, 50]);
        s.flag[p] = 3;
      }
      const q = P(X(-12), Y(45) - 1);
      if (part[q + w]) {
        part[q] = 3;
        put2(s.pc, q, [255, 70, 50]);
        s.plate[q] = s.plate0[q] = 1;
        s.flag[q] = 3;
      }
    }
    const FR = ["#1c2029", "#3a4252", "#56617a", "#7482a0", "#a4b0c8"].map(rgb4).map((c, i) => {
      const hc = H[Math.min(6, i + 1)];
      return [Math.round(c[0] * 0.72 + hc[0] * 0.28), Math.round(c[1] * 0.72 + hc[1] * 0.28), Math.round(c[2] * 0.72 + hc[2] * 0.28)];
    }), ST = ["#12141c", "#1e222e", "#2b3040", "#3d4458", "#5a6480"].map(rgb4);
    const WALL = { bridge: [0.8, 1.05, 1.3], reactor: [1.5, 1, 0.7], engine: [0.85, 1.1, 1.25], weapons: [1.25, 1.1, 0.8], fuel: [1.1, 1.2, 0.75], cargo: [1.3, 1.1, 0.85], crew: [1.35, 1.05, 1.05] };
    const RIB = 20, TIER = 30, deckRows = [Y(18), Y(8)];
    const frameAt = (x, y, p) => {
      if (edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1)) return [3, y > botY[x] - 2 ? FR[1] : FR[2]];
      if (part[p] === 2) return x % RIB < 2 ? [3, FR[2]] : (y - yRoof) % TIER === 0 ? [2, FR[1]] : null;
      if (y > botY[x] - 4) return [4, y === botY[x] - 3 ? FR[3] : FR[1]];
      for (const d of deckRows) if (y >= d && y < d + 3 && y > topY[x] + 3) return y === d + 1 && x % 6 >= 2 && x % 6 < 4 ? null : [4, y === d ? FR[4] : FR[3]];
      const rm = s.room[p];
      if (rm !== s.room[p - 1] || rm !== s.room[p + 1] || rm !== s.room[p - 2] || rm !== s.room[p + 2]) return [4, rm !== s.room[p - 1] ? FR[3] : FR[2]];
      if (x % RIB < 2) return [3, (y - yRoof) % 8 === 4 ? FR[4] : x % RIB === 0 ? FR[3] : FR[2]];
      const ty = ((y - yRoof) % TIER + TIER) % TIER;
      if (ty === 0) return [3, FR[3]];
      if (ty === 1) return [2, FR[1]];
      if (ty >= 4 && ty < 6) {
        const q = x * 3 % 39;
        return [2, q < 1 ? FR[4] : ty === 4 ? A[2] : A[1]];
      }
      const bay = Math.floor(x / RIB), band = Math.floor((y - yRoof) / TIER);
      if (hash3(bay, band, seed + 11) < 0.3) return null;
      const u = x % RIB / RIB, vv = ty / TIER, cross = hash3(bay, band, seed + 23) < 0.3, d1 = Math.abs(u - vv) * RIB, d2 = Math.abs(u - (1 - vv)) * RIB, dd = cross ? Math.min(d1, d2) : bay + band & 1 ? d1 : d2;
      return dd < 0.75 ? [2, dd < 0.3 ? FR[2] : FR[1]] : null;
    };
    const skin = new Uint8Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = P(x, y);
      if (!part[p]) continue;
      const wall = edge(x - 1, y) || edge(x + 1, y) || edge(x, y - 1) || edge(x, y + 1) || edge(x - 2, y) || edge(x + 2, y) || edge(x, y - 2) || edge(x, y + 2), r = s.rooms[s.room[p]], deck = part[p] === 1 && (deckRows.includes(y) || deckRows.includes(y - 1)) && !(r && (r.lift || r.key === "engineering" || r.key === "drives"));
      let c = ST[1];
      if (x % 6 === 0) c = ST[2];
      if ((y + (x >> 1)) % 8 === 0 && x % 6 > 2) c = ST[0];
      if (deck) c = ST[4];
      else if (r) {
        const t = WALL[r.type], up = 1.2;
        c = [Math.min(255, c[0] * t[0] * up), Math.min(255, c[1] * t[1] * up), Math.min(255, c[2] * t[2] * up)];
      }
      if (wall) c = ST[3];
      if (part[p] === 4) c = ST[(x & 1) + 1];
      if (wall || part[p] > 2 || deck) skin[p] = 1;
      put2(s.ic, p, c);
      s.inner[p] = part[p] === 3 ? 1 : 2;
      if (part[p] === 1 || part[p] === 2) {
        const f = frameAt(x, y, p);
        if (f) {
          s.frame[p] = f[0];
          put2(s.fc, p, f[1]);
        }
      }
    }
    const look = (r) => r.lift ? "lift" : r.kind === "cargo" ? "hold" : r.kind || r.type;
    for (const r of s.rooms) {
      if (!r) continue;
      const cells = [], lk = look(r);
      r.boxes.forEach(([x0, x1, y0, y1], b) => {
        if (r.lift) return cells.push({ x0, x1, y0, y1, look: "lift", stopsY: r.stops.map((d) => Y(sp.decks[d][0]) - 1) });
        if (r.key === "hangar") return cells.push({ x0, x1, y0, y1, look: b ? "well" : "hangar" });
        if (r.key === "engineering") {
          const yd = Y(18);
          cells.push({ x0, x1, y0: yd, y1, look: "reactor" });
          for (let i = 0, nt2 = 4, th2 = (yd - y0) / nt2; i < nt2; i++) cells.push({ x0, x1, y0: Math.round(y0 + i * th2), y1: Math.round(y0 + (i + 1) * th2) - 1, look: "engineering" });
          return;
        }
        if (r.key === "war") {
          const ym = Y(25.2);
          cells.push({ x0, x1, y0: ym, y1, look: "warroom" });
          const yq = Math.round((y0 + ym) / 2);
          cells.push({ x0, x1, y0, y1: yq - 1, look: "bridge" }, { x0, x1, y0: yq, y1: ym - 1, look: "bridge" });
          return;
        }
        if (r.key === "drives") {
          for (let i = 0; i < 3; i++) cells.push({ x0, x1, y0: Math.round(y0 + (y1 + 1 - y0) * i / 3), y1: Math.round(y0 + (y1 + 1 - y0) * (i + 1) / 3) - 1, look: "engine" });
          return;
        }
        const nt = sp.tiers[r.key] || 1, th = (y1 + 1 - y0) / nt;
        for (let i = 0; i < nt; i++) cells.push({ x0, x1, y0: Math.round(y0 + i * th), y1: Math.round(y0 + (i + 1) * th) - 1, look: lk, ladder: nt > 1 && i > 0 });
      });
      r.cells = cells;
    }
    dress(s, { part, k: 1, seed, skin, bell: 0, guns: ["cannon", "missile"] });
    for (let p = 0; p < n; p++) if (part[p]) {
      s.solid++;
      const r = s.room[p];
      if (r) {
        s.rooms[r].total++;
        s.rooms[r].left++;
      }
    }
    s.solid0 = s.solid;
    const mag = s.rooms.find((r) => r && r.key === "magazine").id;
    for (const [mid, cls, kind] of rec.mounts) {
      const q = m[mid], main = cls === "main", hp = (main ? 60 : 16) + tier * 10;
      const x = X(q.x), y = main ? Y(30 + q.up + 3.6) - 1 : cls === "aa" ? Y(28.5) - 1 : Y(30.7) - 1;
      s.turrets.push({ kind, x, y, side: "top", room: mag, hp, hp0: hp, charge: rnd() * 0.5, stun: 0, flash: 0, mount: mid, cls, hide: !(cls === "aa" && q.near) });
    }
    s.levels = Object.keys(rec.decks).map((d) => ({ id: +d, name: rec.decks[d] }));
    s.lifts = lifts.map((r) => ({ id: r.key, levels: r.stops, room: r.id, x0: r.x0, x1: r.x1, y0: r.y0, y1: r.y1 }));
    s.mounts = rec.mounts.map(([mid, cls, kind]) => ({ id: mid, cls, kind }));
    s.links = sp.links.map((l) => l.slice());
    s.fixtures = Object.entries(rec.fixtures || {}).flatMap(([room2, list]) => list.map((kind) => ({ id: room2 + "-" + kind, kind, room: room2 })));
    paint(s, 0, 0, w, h);
    const mask = new Uint8Array(n);
    for (let p = 0; p < n; p++) if (tag[p] === T.POD && part[p]) mask[p] = s.flag[p] === 4 || s.flag[p] === 1 ? 2 : 1;
    s.glass = { x0: X(-2), x1: X(20) - 1, sill: Y(50) - 1, panes, lights: lights.size, mask, grade };
    prepEnds(s, part);
    return s;
  }

  // src/cockpits.js
  var COCKPITS2 = Object.fromEntries(SHIP_COCKPITS.map((id) => [id, COCKPITS[id]]).map(([id, c]) => [id, { name: c.name, type: upper(c.type), trim: c.trim, hull: c.hull, len: c.len, decks: c.decks, family: c.family, glass: c.glass, door: c.door, ink: c.ink, role: c.role, maker: c.maker, field: c.field.slice() }]));
  return __toCommonJS(index_exports);
})();
