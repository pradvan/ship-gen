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
    COCKPIT: () => COCKPIT,
    COCKPITS: () => COCKPITS2,
    COCKPIT_PAINT: () => COCKPIT_PAINT,
    FACTIONS: () => FACTIONS2,
    FACTION_ALIAS: () => FACTION_ALIAS2,
    GLASS: () => GLASS2,
    HULLS: () => HULLS,
    HULL_OF: () => HULL_OF,
    LIVERIES: () => LIVERIES2,
    PLACES: () => PLACES,
    PX_PER_M: () => PX_PER_M,
    ROLES: () => ROLES,
    ROOMS: () => ROOMS2,
    SHIP_COCKPITS: () => SHIP_COCKPITS,
    SHIP_IDS: () => SHIP_IDS,
    SHIP_TYPES: () => SHIP_TYPES,
    TYPES: () => TYPES,
    UNIVERSE: () => UNIVERSE,
    UNIVERSE_VERSION: () => VERSION,
    anyWorks: () => anyWorks,
    blast: () => blast,
    buildShip: () => buildShip,
    canFire: () => canFire,
    canMove: () => canMove,
    cool: () => cool,
    decksIn: () => decksIn,
    factionId: () => factionId,
    factionOf: () => factionOf,
    makeView: () => makeView,
    mulberry: () => mulberry,
    paint: () => paint,
    placesOf: () => placesOf,
    prepEnds: () => prepEnds,
    project: () => project,
    punch: () => punch,
    regionOf: () => regionOf,
    roomAt: () => roomAt,
    roomsOf: () => roomsOf,
    shed: () => shed,
    shipOf: () => shipOf,
    smoothSec: () => smoothSec,
    solidAt: () => solidAt,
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
    let work = 0;
    for (let k = w - 1; k >= 0; k--) {
      const x = cs > 0 ? w - 1 - k : k, xc = W / 2 + (x + 0.5 - w / 2) * sn;
      for (let y = 0; y < h; y++) {
        const p = y * w + x, c = src[p];
        if (!(c >>> 24)) continue;
        const hf = hz[p] * acs + t, x1 = Math.round(xc - hf), x2 = Math.max(x1 + 1, Math.round(xc + hf)), row = y * W;
        if (x2 - x1 < 3) {
          for (let q2 = x1; q2 < x2; q2++) if (!u32[row + q2]) u32[row + q2] = c;
          continue;
        }
        if (!u32[row + x1]) u32[row + x1] = c;
        if (!u32[row + x2 - 1]) u32[row + x2 - 1] = c;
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
          const u = (q + 0.5 - xc) / hf, m = 1 - acs * (0.3 * u + 0.14 * u * u), R = Math.min(255, r * m), G = Math.min(255, g * m), Bl = Math.min(255, b * m);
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
  var VERSION = 8;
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
    ["ochre", "hesper"]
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
    belt: { name: "Asteroid Belt", kind: "region", in: null, system: "milenine", owner: null, about: "Rock and ore, and the mines cut into it." },
    yard: { name: "Scrapyard", kind: "region", in: null, system: "milenine", owner: null, about: "Dead ships waiting for the breakers." },
    depot: { name: "Fuel Depot", kind: "region", in: null, system: "milenine", owner: null, about: "Tank farms adrift: one spark sets off the lot." },
    field: { name: "Minefield", kind: "region", in: null, system: "milenine", owner: null, about: "Mines left over from an old war." },
    // the station and the planets
    freeport: { name: "Freeport", kind: "station", in: "lane", system: "lantern", owner: "independent", about: "The mercenaries' port on the lane, open to anyone who pays the berth." },
    dust: { name: "Dust", kind: "planet", in: null, system: "ochre", owner: null, about: "A desert world of ore camps under a hard sun." },
    frost: { name: "Frost", kind: "planet", in: null, system: "milenine", owner: null, about: "An ice world: stations in the polar dusk." },
    tide: { name: "Tide", kind: "planet", in: null, system: "stormlight", owner: null, about: "A storm-wrapped sea world of islands: six fleets in orbit, the war fought below (Landfall)." },
    // the decks: aboard Freeport
    hangar: { name: "Hangar Bay", kind: "deck", in: "freeport", owner: null, about: "Freeport's dock, where every ship is boarded." },
    arrivals: { name: "Arrivals Hall", kind: "deck", in: "freeport", owner: null, about: "Freeport's passenger hall." },
    admin: { name: "Admin Deck", kind: "deck", in: "freeport", owner: null, about: "Freeport's offices, over the long drop." },
    brig: { name: "The Brig", kind: "deck", in: "freeport", owner: null, about: "Freeport's cells." },
    // the decks: out in the regions
    boarding: { name: "Boarding Action", kind: "deck", in: "lane", owner: null, ships: ["cockpit4", "cockpit6"], about: "Two ships alongside in the lane, joined by airlock tubes." },
    shipbreakers: { name: "Shipbreakers", kind: "deck", in: "yard", owner: null, about: "A hulk in the scrapyard, half stripped." },
    tankfarm: { name: "Tank Farm", kind: "deck", in: "depot", owner: null, about: "The tank deck of a fuel depot." },
    rockmine: { name: "Rock Mine", kind: "deck", in: "belt", owner: null, about: "A mine cut into a rock of the belt." },
    // the decks: on the planets
    dustworks: { name: "Dustworks", kind: "deck", in: "dust", owner: null, about: "A mining camp on Dust." },
    icestation: { name: "Ice Station", kind: "deck", in: "frost", owner: null, about: "A station on Frost." }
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
  var UNIVERSE = { VERSION, UNIVERSES, GALAXIES, SYSTEMS, LINKS, WORMHOLES, FACTIONS, FACTION_ALIAS, LIVERIES, ROLES, GLASS, DOORS, FAMILIES, TRIMS, ROOMS, COCKPITS, COCKPIT_PAINT, SHIP_COCKPITS, SHIP_TYPES, SHIP_IDS, PLACE_KINDS, PLACES };

  // src/cuts.js
  var CUTS = {
    shuttle: { w: 72, h: 40, sill: 0.62, rows: "48.23e./26.9b4.33e/11.25b2.34e/4.32b2.34e/3.33b2.34e/3.33b2.34e/2.34b2.33e./2.33b6.6e19.2d4./2.30b9.30d./3.16b18.35d/5.b23.2c5.36d/24.9c3.36d/10.11a2.10c2.37d/3.19a12c.37d/2.20a12c.37d/.21a11c2.37d/.21a11c2.37d/.21a11c2.37d/.21a11c2.37d/.21a11c2.37d/.21a11c.38d/.21a11c.38d/.21a11c.38d/.21a11c.38d/.21a11c.38d/22a10c2.38d/22a10c2.38d/22a10c2.38d/22a10c2.38d/22a10c.39d/22a10c.39d/22a10c.39d/22a10c.39d/22a10c.39d/22a10c.39d/22a10c.39d/22a9c3.36d2./22a.7c5.33d4./.19a5.3c44./2.9a61." },
    courier: { w: 72, h: 40, sill: 0.62, rows: "53.18d./52.20d/51.21d/51.21d/50.22d/50.22d/51.21d/50.21c./34.14b.22ce/25.24b22ce/17.6a.24b22c2e/9.15a24b21c3e/.23a23b22c3e/24a23b21c4e/24a22b21c5e/24a22b21c5e/24a21b21c6e/24a20b22c6e/24a20b21c7e/24a19b22c7e/24a19b21c8e/24a18b21c9e/24a17b22c9e/24a17b21c10e/24a16b22c10e/24a16b21c11e/24a15b21c12e/24a14b22c12e/24a14b21c13e/24a13b21c14e/.23a13b21c14e/.23a12b21c15e/2.22a11b22c15e/3.21a11b21c16e/4.20a10b21c17e/4.20a10b21c17e/5.19a9b21c18e/6.18a9b20c19e/6.17a2.6b2.20c19e/34.19c19e" },
    tug: { w: 72, h: 40, sill: 0.62, rows: "66.6e/63.9e/61.11e/47.5d7.13e/44.10d4.14e/43.12d2.15e/33.2c7.14d.15e/31.7c4.14d16e/29.10c3.14d16e/19.2b7.12c.16d15e/17.7b4.13c16d15e/15.10b2.14c16d15e/5.4a5.12b.14c16d15e/3.8a3.13b14c16d15e/2.10a.14b15c15d15e/.12a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b15c15d15e/13a14b14c.15d15e/.11a2.12b2.13c2.13d2.14e" },
    fighter: { w: 72, h: 40, sill: 0.62, rows: "24.47e./18.6b47e./14.10b47e./10.14b46e2./5.19b37e11g/.23b33e15g/24b30e18g/24b.26e21g/24b.2c22e23g/24b5c18e25g/24b6c15e27g/24b8c11e29g/24b10c8e30g/24b11c5e32g/24b12c3e28g5h/24b13c.26g8h/24b13c2d22gf.9h/24b12c5d18g4f9h/24b11c7d16g5f9h/24b10c9d13g7f9h/.17b5a.9c12d10g8f9h/3.2b19a8c15d7g9f9h/.23a8c16d5g10f9h/24a7c18d3g11f9h/24a6c21d12f9h/24a6c20d13f9h/24a5c21d13f9h/24a5c20d13f10h/24a.3c21d13f10h/24a4.20d14f10h/24a4.20d14f10h/24a3.21d14f10h/24a3.20d15f10h/24a3.20d15f10h/24a3.20d15f10h/24a2.21d15f10h/24a2.21d15f10h/24a2.20d16f10h/24a3.19d.15f10h/.22a6.15d4.12f3.9h" },
    cutter: { w: 72, h: 40, sill: 0.8, rows: "38.33f./37.35f/37.35f/37.35f/38.32f2./35.36e./16.6a11.39e/4.20a.7c40e/2.22a8c40e/.23a8c40e/.23a8c40e/.23a8c40e/.23a8c40e/24a8c40e/24a8c40e/24a8c40e/24a8c40e/24a8c40e/24a8c40e/24a7c41e/24a7c.40e/.23a7c2.39e/.23a7c4.37e/2.22a6c7.35e/3.21a.4c11.32e/3.21a18.30e/4.20a20.28e/5.16a25.25e./38.5d29./14.8b5.18d27./6.18b.21d26./5.20b21d26./5.20b21d26./5.20b21d26./6.19b22d25./6.19b22d25./6.19b22d25./7.18b22d25./7.18b22d25./8.15b3.20d26." },
    interceptor: { w: 72, h: 40, sill: 0.62, rows: "26.40b6./19.4a2.42b5./15.10a42b5./11.14a40b7c/8.17a34b13c/5.20a31b16c/2.23a28b19c/.24a26b21c/25a24b23c/25a22b25c/25a20b27c/25a18b29c/25a17b30c/25a16b31c/25a15b29c3d/25a13b26c8d/25a13b23c11d/25a11b22c14d/25a10b22c15d/25a10b20c17d/25a9b20c18d/25a8b20c19d/25a8b19c20d/25a7b19c21d/25a6b19c22d/25a6b18c23d/25a5b18c24d/25a5b18c24d/26a3b18c25d/26a3.18c25d/26a2.18c26d/26a2.18c26d/26a2.18c26d/26a2.17c27d/26a2.17c27d/26a2.17c27d/25a2.18c27d/25a2.18c27d/.23a4.16c.27d/3.20a6.14c3.26d" },
    hauler: { w: 72, h: 40, sill: 0.62, rows: "38.13e4.15g2./36.17e.18g/28.5d2.19e18g/24.10d.19e18g/23.11d.19e18g/10.11b.12d.19e18g/3.19b12d20e18g/2.20b12d.19e18g/2.20b12d.18e.17g./2.20b12d2.15e5.14g2./.21b11d39./.21b11d39./.21b.9d3.36f./.21b2.4d6.38f/2.17b5.7c3.38f/3.7b.9a3.9c.39f/2.20a10c.39f/.21a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c.39f/22a10c40f/22a10c40f/22a10c40f/22a10c40f/22a10c40f/22a10c.39f/22a.8c3.37f./.20a3.3c9.32f4./2.14a56." },
    gunship: { w: 72, h: 40, sill: 0.62, rows: "59.13g/52.6e14g/47.11e14g/42.16e14g/38.20e14g/37.21e14g/37.21e14g/37.21e14g/37.21e14g/37.21e.13g/36.19e2d2.13f/15.7b14.14e8d14f/10.13b13.10e12d14f/6.17b14.4e17d14f/3.20b14.21d14f/2.21b10.2c.22d14f/2.21b7.6c22d14f/.22b4.9c22d14f/.21b2.11c23d14f/.20b2.12c23d14f/.13b8a13c23d14f/3.2b17a12c24d14f/.21a12c24d14f/22a12c24d14f/22a12c24d14f/22a11c24d15f/22a11c24d15f/22a11c24d15f/22a10c25d15f/22a10c25d15f/22a10c25d15f/22a10c25d15f/22a9c26d15f/22a9c26d15f/22a9c26d15f/22a9c26d15f/22a8c27d15f/22a8c.25d2.14f/22a.6c43./.15a56." },
    freighter: { w: 72, h: 40, sill: 0.62, rows: "60.10g2./45.26g./43.29g/42.30g/43.29g/43.29g/43.28g./44.25g3./45.13g14./72./60.f3.8h/52.11f9h/47.16f9h/37.9d17f9h/30.16d17f9h/23.4b.18d17f9h/14.14b18d17f9h/11.17b18d17f9h/10.17b19d17f9h/9.18b18d18f9h/8.18b19d17f10h/7.19b19d17f10h/7.19b19d17f10h/6.19b19d18f10h/5.19b20d18f10h/4.20b20d18f10h/3.20b20d19f10h/2.21b20d19f10h/2.20b21d19f10h/.21b21d18f.10h/2.20b.19d3.7f6e14./4.7b5a4.22c2.16e12./.17a.24c18e11./19a24c18e11./19a25c17e11./19a26c17e10./19a26c17e10./19a26c.15e11./.17a2.22c30./2.12a58." },
    corvette: { w: 72, h: 40, sill: 0.62, rows: ".6a65./13a59./14a8b50./14a12b2.2c42./14a13b11c34./14a13b13c5d27./14a13b13c11d21./14a13b13c13d6e13./.13a13b13c13d12e.6f/.13a13b13c13d13e6f/.13a13b13c13d13e6f/.13a13b13c13d13e6f/.14a12b13c13d13e6f/.14a13b12c13d13e6f/.14a13b12c13d13e6f/2.13a13b12c13d13e6f/2.13a13b12c13d13e6f/2.13a13b12c13d13e6f/2.13a13b13c12d13e6f/2.13a13b13c12d13e6f/2.14a12b13c12d13e6f/2.14a12b13c12d13e6f/2.14a12b13c12d13e6f/3.13a13b12c13d12e6f/3.13a13b12c13d12e6f/3.13a13b12c13d12e6f/3.13a13b12c13d12e6f/3.13a13b12c13d12e6f/3.14a12b12c13d12e6f/3.14a12b12c13d12e6f/4.13a12b12c13d12e6f/4.13a12b13c12d12e6f/4.13a12b13c12d12e6f/4.13a12b13c12d12e6f/4.13a12b13c12d9e9./4.13a13b12c10d20./4.13a13b10c32./4.14a11b2.2c39./5.12a.6b48./5.9a58." },
    destroyer: { w: 72, h: 40, sill: 0.62, rows: "41.4c4.22e./34.12c2.24e/32.14c.25e/32.14c.25e/31.15c.25e/31.15c26e/30.15c.26e/30.15c27e/30.15c.26e/29.15c3.24e./29.13c7.20e3./29.9c9.25d/31.2c3.2b6.28d/31.8b4.29d/27.12b3.30d/19.3a3.14b3.30d/8.16a.14b2.31d/2.22a14b2.32d/.23a14b.33d/25a12b.34d/25a11b2.34d/25a10b2.35d/25a10b.36d/25a9b2.36d/25a9b.37d/25a8b.38d/25a7b.39d/25a7b.39d/25a6b.40d/25a5b.41d/24a.5b.41d/24a2.3b.42d/.22a8.41d/2.19a10.41d/32.40d/32.40d/33.39d/34.38d/34.38d/36.36d" },
    tanker: { w: 72, h: 40, sill: 0.62, rows: "39.13e13g.6j/39.13e14g6j/38.14e14g6j/38.14e14g6j/38.14e14g6j/36.d.14e14g6j/32.7d13e14g6j/30.9d13e14g6j/26.2c.10d13f14h6i/21.8c10d13f14h6i/20.9c10d13f14h6i/15.4b11c9d13f14h6i/11.9b10c9d13f14h6i/10.10b10c9d13f14h6i/4.6a10b10c9d13f14h6i/.9a10b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c9d13f14h6i/11a9b10c8d34./11a9b9c2.d40./11a9b.4c47./.9a2.3b57./2.6a64." },
    bulker: { w: 72, h: 40, sill: 0.62, rows: "39.33c/25.6b6.35c/5.15a3.9b4.36c/2.19a.11b2.37c/.21a11b.38c/22a11b.38c/22a11b.38c/22a11b.38c/22a10b2.38c/22a10b2.38c/22a10b.39c/22a10b.39c/22a10b.39c/22a10b.39c/22a10b.39c/22a10b.39c/.21a10b.39c/.21a10b.39c/.21a10b.39c/.21a10b.39c/.21a10b.39c/.21a10b.39c/.21a10b.39c/.21a10b.39c/.21a10b40c/.21a10b40c/.21a9b.40c/.21a9b.40c/.21a9b.40c/.21a9b.40c/2.20a9b.40c/2.20a9b.40c/2.20a9b.40c/2.20a9b.40c/2.20a9b2.39c/2.20a9b3.38c/2.20a8b5.37c/2.19a2.6b7.36c/4.16a52./5.10a57." },
    frigate: { w: 72, h: 40, sill: 0.62, rows: "55.5d12./49.12d11./43.18d11./37.25d10./36.26d10./29.5c.27d10./26.9c28d9./24.11c27d10./22.13c26d11./21.15c22d14./21.15c17d19./21.15c11d15.8e2./21.15c.5d10.19e./21.14c5.32e/21.12cb4.34e/21.9c6b.35e/22.4c11b35e/23.14b35e/15.5a2.14b36e/8.13a15b36e/3.18a15b36e/.20a15b36e/21a15b36e/21a14b37e/21a14b37e/21a14b37e/.20a14b37e/.20a14b37e/.20a13b38e/.20a13b38e/.20a13b38e/.20a13b38e/.20a13b38e/.20a12b39e/.20a12b39e/.20a12b39e/.20a12b38e./2.18a2.9b4.35e2./2.17a5.b47./3.9a60." },
    cruiser: { w: 72, h: 40, sill: 0.62, rows: "55.f3.13i/43.15f14i/33.25f14i/27.31f14i/21.2c2.33f14i/15.9c34f14i/10.14c34f14i/6.18c34f14i/.23c34f14i/24c33f2.6i5g2./24c23f25g/24c14f3d2.29g/24c.4f13d30g/22c.20d29g/18c25d29g/12c.30d29g/.6c4a.30d30g/3.9a30d30g/12a30d30g/12a30d30g/11a31d30g/11a31d30g/11a31d28g2./11a31d.7g6e2.14h/11a28d18e15h/11a19d27e15h/11a13d33e15h/11a8d2b.35e15h/10a3.9b35e15h/.7a14b35e15h/3.a18b35e15h/.21b35e15h/22b33e17./22b21e29./22b13e37./21b.5e45./20b52./16b56./10b62./.5b66." }
  };

  // src/ship.js
  function mulberry(a) {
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
  var BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  var dith = (x, y) => (BAYER[y & 3][x & 3] + 0.5) / 16;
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
    const own = opt.faction && typeof opt.faction === "object", asked = typeof opt.faction === "string" ? opt.faction : null;
    const livId = base.style || own ? null : opt.livery !== void 0 ? opt.livery || null : asked && LIVERIES2[asked] ? asked : !asked && base.livery ? base.livery : null, liv = livId ? LIVERIES2[livId] : null;
    if (livId && !liv) throw new Error("ship-gen: no livery " + livId);
    const fname = asked && !LIVERIES2[asked] ? asked : null, fid = base.style ? null : own ? opt.faction.name || "own" : FACTION_ALIAS2[fname] || fname || (liv ? liv.base : base.fac);
    if (!base.style && !own && !FACTIONS2[fid]) throw new Error("ship-gen: no faction " + opt.faction);
    const fac = base.style ? { name: base.name.toLowerCase(), ...base.style } : own ? { ...FACTIONS2[opt.faction.base || "independent"], ...opt.faction } : liv ? { ...FACTIONS2[fid], ...liv } : FACTIONS2[fid];
    const seed = opt.seed ?? 1, k = opt.scale || 1, tier = opt.tough || 0, round = fac.family === "round";
    const geared = opt.gear ? withGear(base) : base, sp = scaled(round ? { ...geared, sec: smoothSec(geared.sec) } : geared, k), BELL = BELL_PX * k, rnd = mulberry(seed), w = sp.w, h = sp.h, n = w * h;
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
      let lv = v < 0.07 ? 6 : 5.4 - v * 4.3 + (opt.dither ? (dith(x, y) - 0.5) * 0.9 : 0) + panel * 0.8;
      if (v > 0.93) lv += 0.9;
      lv = clamp(Math.round(lv), 1, 6);
      let c = H[lv], hp = sp.armor + Math.min(2, tier);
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
        const C = CONT[tint[p] - 1];
        c = C[v > 0.8 ? 0 : v < 0.1 ? 3 : v < 0.4 ? 2 : 1];
        hp = 1;
      } else {
        const band = hull && (Math.abs(x - stripe[0]) < 3 || Math.abs(x - stripe[1]) < 2), line = hull && (sp.car ? Math.abs(y - h * 0.665 * (sp.gearF || 1)) < k / 2 + 0.01 && x > tx(0.08) && x < tx(0.96) : Math.abs(v0 - 0.56) < 0.03 && x > tx(0.24) && x < tx(0.76) && hash(x >> 4, 3, seed) > 0.3);
        if (band || line) c = A[clamp(lv - 3, 0, 2)];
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
    if (sp.car) carTrim(s, part, P, gl, topY, bot0, A, BELL);
    if (mastTop) {
      const p = P(mastTop[0], mastTop[1]);
      put(s.pc, p, [255, 70, 50]);
      s.flag[p] = 3;
    }
    const FR = ["#1c2029", "#3a4252", "#56617a", "#7482a0", "#a4b0c8"].map(rgb), ST = ["#12141c", "#1e222e", "#2b3040", "#3d4458", "#5a6480"].map(rgb), WALL = { bridge: [0.8, 1.05, 1.3], reactor: [1.5, 1, 0.7], engine: [0.85, 1.1, 1.25], weapons: [1.25, 1.1, 0.8], fuel: [1.1, 1.2, 0.75], cargo: [1.3, 1.1, 0.85], crew: [1.35, 1.05, 1.05] };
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
      if (ribX[x] >= 0) return [3, rw > 1 && ribX[x] === 0 ? FR[3] : FR[2]];
      const nr = nearRib(x), ne = Math.min(dTop, dBot);
      if (nr + ne < KNEE) return [3, FR[2]];
      if (dTop >= beamH + k && dTop < beamH + 2 * k && (band > 0 || dTop > 2 * k)) {
        const q = (x * 3 + band * 7) % (13 * k);
        return [2, q < k ? FR[4] : dTop === beamH + k ? PIPE[2] : PIPE[1]];
      }
      const rx = Math.max(BELL, RX[x]), bay = ribOf[rx], u = (x - rx) / RIB, v = (y - ya) / Math.max(1, yb - ya);
      if (hash(bay, band, seed + 11) < 0.25) return null;
      const dd = Math.abs(bay + band & 1 ? u - v : u - (1 - v)) * Math.min(RIB, yb - ya);
      return dd < 0.5 * k + 0.2 ? [2, FR[1]] : null;
    };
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
    for (const r of s.rooms) if (r) furnish(s, r, part, rnd);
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
      let room = 0, best = 1e9;
      for (const r of s.rooms) if (r && r.type === "weapons") {
        const d = Math.abs((r.x0 + r.x1) / 2 - x) + (side === "top" ? r.y0 : h - r.y1);
        if (d < best) {
          best = d;
          room = r.id;
        }
      }
      if (!room) for (const ty of ["bridge", "crew", "reactor"]) {
        for (const r of s.rooms) if (r && r.type === ty) {
          const d = Math.abs((r.x0 + r.x1) / 2 - x);
          if (d < best) {
            best = d;
            room = r.id;
          }
        }
        if (room) break;
      }
      s.turrets.push({ kind, x, y, side, room, hp: 16 + tier * 10 + (kind === "cannon" ? 0 : 4), hp0: 16 + tier * 10 + (kind === "cannon" ? 0 : 4), charge: rnd() * 0.5, stun: 0, flash: 0 });
    }
    paint(s, 0, 0, w, h);
    s.glass = { x0: gl.x0, x1: gl.x1, sill: gl.sill, panes: gl.panes, mask: gl.kind };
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
  function glassAt(s, part, P, C, f = 1) {
    const { w, h, scale: k } = s, br = s.rooms.find((r) => r && r.type === "bridge"), { top, bot } = hullRows(s, part, P);
    const hull = (x, y) => x >= 0 && y >= 0 && x < w && y < h && part[P(x, y)] === 1;
    let nx = C.end ? Math.round(s.bell + C.end * (w - s.bell - 1)) : w - 1;
    while (nx > 0 && top[nx] < 0) nx--;
    const Lc = Math.min(COCKPIT.len * k, nx - br.x0 - 2 * k), gx0 = nx - Lc, rim = k + 1, H0 = bot[gx0] - top[gx0];
    const sill = C.belt ? Math.round(h * C.belt * f) - k : Math.min(top[gx0] + rim + Math.min(Math.round(H0 * C.sill), COCKPIT.tall * k), br.y1 - 2 * k);
    const zone = new Int16Array(w * h).fill(-2), kind = new Uint8Array(w * h);
    for (let x = gx0; x <= nx; x++) {
      const yt = top[x] + rim, ht = sill - yt;
      for (let y = Math.max(yt, br.y0); y <= Math.min(sill, bot[x] - 2 * k); y++) {
        if (!hull(x + 2 * k, y) || !hull(x + k, y - k) || !hull(x + k, y + k)) continue;
        let id = -1;
        if (C.polar) {
          const fx = nx - C.fx * k, r = Math.hypot(x + 0.5 - fx, y + 0.5 - sill) / k, th = Math.atan2(sill - y - 0.5, x + 0.5 - fx) / Math.PI, a = seg(r, C.rings), b = seg(th, C.sect);
          id = a < 0 || b < 0 ? -1 : a * 8 + b;
        } else if (C.grid) {
          if (ht < 5 * k) continue;
          const ch = C.grid[Math.min(C.gh - 1, Math.floor((y + 0.5 - yt) / ht * C.gh))].charCodeAt(Math.min(C.gw - 1, Math.floor((x + 0.5 - gx0) / Lc * C.gw)));
          if (ch === 46) continue;
          id = ch - 97;
        } else if (ht >= (C.min || 5) * k) {
          const v = (y + 0.5 - yt) / ht, u = (x + 0.5 - gx0) / Lc + (0.5 - v) * (C.rake || 0), a = seg(u, C.cols), rows = a === C.cols.length - 2 ? C.noseRows || [0, 1.01] : C.rows, b = seg(v, rows);
          if (a >= 0 && b >= 0) {
            const ex = Math.min(u - C.cols[a], C.cols[a + 1] - u) * Lc, ey = Math.min(v - rows[b], rows[b + 1] - v) * ht, R = C.r * k;
            id = ex < R && ey < R && Math.hypot(R - ex, R - ey) > R ? -1 : a * 8 + b;
          }
        }
        zone[P(x, y)] = id;
      }
    }
    const inZ = (x, y) => x >= 0 && y >= 0 && x < w && y < h && zone[P(x, y)] > -2;
    let n = 0;
    for (let y = 0; y < h; y++) for (let x = gx0; x <= nx; x++) {
      const p = P(x, y), id = zone[p];
      if (id < -1) continue;
      let frame = id < 0;
      for (let j = 1; j <= k && !frame; j++) frame = !inZ(x - j, y) || !inZ(x + j, y) || !inZ(x, y - j) || !inZ(x, y + j) || zone[P(x - j, y)] !== id || zone[P(x, y - j)] !== id;
      kind[p] = frame ? 1 : 2;
      if (!frame) n++;
    }
    return { x0: gx0, x1: nx, Lc, sill, top, zone, kind, panes: n, seat: gx0 + Math.round(Lc * 0.42) };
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
  function carTrim(s, part, P, gl, topY, bot, A, BELL) {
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
    if (gl) for (let x = gl.x0 - k; x <= gl.x1; x++) {
      if (topY[x] < 0) continue;
      let y = topY[x];
      for (; y < gl.sill && part[P(x, y)] === 1 && !(gl.kind[P(x, y)] > 0); y++) if (!outline(x, y)) put(x, y, IVORY[y - topY[x] <= k ? 6 : y - topY[x] <= 2 * k ? 5 : 4]);
    }
    const L = w - BELL, at = (u) => Math.round(BELL + u * L), R = 3 * k;
    for (const u of [0.22, 0.82]) {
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
  function furnish(s, r, part, rnd) {
    const w = s.w, x0 = Math.max(r.x0, s.bell) + 2, x1 = r.x1 - 2;
    let y0 = r.y0, y1 = r.y1;
    const cxm = x0 + x1 >> 1;
    while (y0 < y1 && !part[y0 * w + cxm]) y0++;
    while (y1 > y0 && !part[y1 * w + cxm]) y1--;
    y0 += 3;
    y1 -= 3;
    const rw = x1 - x0 + 1, rh = y1 - y0 + 1;
    if (rw < 5 || rh < 4) return;
    const px = (x, y, hex, hp = 3) => {
      x |= 0;
      y |= 0;
      if (x < x0 || x > x1 || y < y0 || y > y1) return;
      const p = y * w + x;
      if (!part[p] || part[p] === 3) return;
      const c = rgb(hex);
      s.ic[p * 3] = c[0];
      s.ic[p * 3 + 1] = c[1];
      s.ic[p * 3 + 2] = c[2];
      s.inner[p] = hp;
    };
    const box = (x, y, bw, bh, cols) => {
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) px(x + i, y + j, j === 0 ? cols[2] : i === bw - 1 || j === bh - 1 ? cols[0] : cols[1]);
    };
    if (r.type === "reactor") {
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.min(rw, rh) * 0.42;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const d = Math.hypot(x - cx, y - cy) / R;
        if (d < 0.38) px(x, y, "#fffbe0", 5);
        else if (d < 0.62) px(x, y, "#ffd24a", 5);
        else if (d < 0.84) px(x, y, dith(x, y) < 0.5 ? "#f0701e" : "#ff9a30", 4);
        else if (d < 1.02) px(x, y, "#4a5266", 4);
        else if (d < 1.14) px(x, y, "#262a36", 4);
      }
      for (let x = x0; x <= x1; x++) if (Math.abs(x - cx) > R * 1.14) {
        px(x, cy - 1, "#3c6a7a");
        px(x, cy, "#7fe0ff");
        px(x, cy + 1, "#3c6a7a");
      }
      for (let y = y0; y <= y1; y++) if (Math.abs(y - cy) > R * 1.14) {
        px(cx - 1, y, "#3a4050");
        px(cx, y, "#5a6278");
      }
    } else if (r.type === "engine") {
      const rows = Math.max(1, rh / 8 | 0);
      for (let k = 0; k < rows; k++) {
        const cy = y0 + (k + 0.5) * rh / rows;
        for (let x = x0; x <= x1; x++) for (let j = -2; j <= 2; j++) px(x, cy + j, (x - x0) % 5 === 0 ? "#1c2230" : j === -2 ? "#8494b0" : j === 2 ? "#2a3244" : j === -1 ? "#5c6a84" : "#434e66");
        for (let x = x0; x <= x1; x++) px(x, cy + 3, x % 3 ? "#4fd8ff" : "#b8f4ff");
      }
    } else if (r.type === "bridge") {
      for (let x = x0 + 1; x < x1 - 3; x += 5) {
        box(x, y1 - 3, 4, 3, ["#1a1e2a", "#343c50", "#5a6480"]);
        px(x + 1, y1 - 3, ["#5fe08a", "#ffb030", "#ff5a48", "#7fe0ff"][rnd() * 4 | 0]);
        px(x + 2, y1 - 3, ["#5fe08a", "#ffb030"][rnd() * 2 | 0]);
      }
      for (let x = x0 + 2; x < x1 - 1 && rh > 8; x++) for (let j = 0; j < Math.min(4, rh - 7); j++) px(x, y0 + 1 + j, (x + j) % 7 === 0 ? "#bff4ff" : j === 0 ? "#3a8aa8" : "#1e5a78");
    } else if (r.type === "weapons") {
      for (let x = x0 + 1; x < x0 + rw * 0.55; x += 2) for (let y = y0 + 1; y < y1; y += 3) {
        px(x, y, "#f0cc50");
        px(x, y + 1, "#a8842c");
      }
      box(x0 + (rw * 0.6 | 0), y0 + (rh * 0.25 | 0), Math.max(3, rw * 0.36 | 0), Math.max(3, rh * 0.5 | 0), ["#20242e", "#4a5262", "#7a8498"]);
    } else if (r.type === "fuel") {
      const tanks = rw > 16 ? 2 : 1, tw = (rw - 1) / tanks | 0;
      for (let k = 0; k < tanks; k++) {
        const a = x0 + k * tw + 1, b = a + tw - 3;
        for (let y = y0; y <= y1; y++) for (let x = a; x <= b; x++) {
          if ((x === a || x === b) && (y === y0 || y === y1)) continue;
          const v = (x - a) / Math.max(1, b - a);
          px(x, y, y - y0 < 3 && (x + y & 3) < 2 ? (x + y & 3) === 0 ? "#f0cc30" : "#18180c" : v < 0.2 ? "#b4c050" : v < 0.6 ? "#869238" : "#565e22", 2);
        }
      }
    } else if (r.type === "cargo") {
      let x = x0;
      const cols = [["#3a2a16", "#8a6434", "#c09454"], ["#33240f", "#6e5026", "#a47a40"], ["#123c3a", "#2e7a74", "#6ec4b8"], ["#3a1a14", "#8a3c28", "#c86a48"]];
      while (x < x1 - 2) {
        const bw = 4 + (rnd() * 4 | 0);
        let y = y1;
        while (y > y0 + 3) {
          const bh = 3 + (rnd() * 3 | 0);
          if (rnd() < 0.86) {
            box(x, y - bh + 1, Math.min(bw, x1 - x + 1), bh, cols[rnd() * cols.length | 0]);
            for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) {
              const p = (y - bh + 1 + j) * w + x + i;
              if (x + i <= x1 && part[p]) s.flag[p] |= 8;
            }
          }
          y -= bh;
          if (rnd() < 0.25) break;
        }
        x += bw + 1;
      }
    } else if (r.type === "crew") {
      for (let x = x0 + 1; x < x1 - 4; x += 7) {
        for (let y = y0 + 2; y < y1; y += 3) {
          for (let i = 0; i < 5; i++) px(x + i, y, i === 0 ? "#c8c0d0" : "#6a5a7a", 2);
        }
        px(x + 5, y0, "#ffd98a", 2);
      }
    }
  }
  var HOTC = [[138, 42, 20], [240, 112, 30], [255, 192, 64], [255, 246, 200]];
  function paint(s, x0, y0, x1, y1) {
    const { w, h, img } = s;
    x0 = Math.max(0, x0);
    y0 = Math.max(0, y0);
    x1 = Math.min(w, x1);
    y1 = Math.min(h, y1);
    if (x0 >= x1 || y0 >= y1) return;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const p = y * w + x, o = p * 4, pl = s.plate[p];
      if (!pl && !s.inner[p] && !s.frame[p]) {
        img[o + 3] = 0;
        continue;
      }
      const bare = !pl && !s.inner[p], src = pl ? s.pc : bare ? s.fc : s.ic, room = s.rooms[s.room[p]];
      let r = src[p * 3], g = src[p * 3 + 1], b = src[p * 3 + 2], k = 1;
      if (pl) {
        const f = s.flag[p] & 7;
        if (f && f !== 4 && (!s.power || s.dim || room && room.dead || f === 2 && room && room.type === "engine" && room.dead)) {
          r = 22;
          g = 25;
          b = 34;
        }
        k = 1 - 0.2 * (s.plate0[p] - pl);
      } else if (bare) k = s.frame[p] > 2 ? 1.1 : s.frame[p] > 1 ? 0.9 : 0.7;
      else {
        if (!s.power || room && room.dead) k = 0.42;
        else if (s.dim) k = 0.6;
        else if (room && room.hurt) k = 0.8;
        if (s.inner[p] === 1) k *= 0.6;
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

  // src/cockpits.js
  var COCKPITS2 = Object.fromEntries(SHIP_COCKPITS.map((id) => [id, COCKPITS[id]]).map(([id, c]) => [id, { name: c.name, type: upper(c.type), trim: c.trim, hull: c.hull, len: c.len, family: c.family, glass: c.glass, door: c.door, ink: c.ink, role: c.role, maker: c.maker, field: c.field.slice() }]));
  return __toCommonJS(index_exports);
})();
