// ship-gen: seeded pixel-art spaceships, side on, that come apart pixel by pixel.

export type FactionId = "settlers" | "corp" | "pirates" | "cult" | "nomads" | "independent";
export type TypeId = "shuttle" | "courier" | "tug" | "fighter" | "cutter" | "interceptor" | "hauler" | "gunship" | "freighter" | "corvette" | "destroyer" | "tanker" | "bulker" | "frigate" | "cruiser";
export type HullId = "civix" | "takoma" | "silvrado" | "aurum" | "hardtop";
export type CockpitId = "cockpit1" | "cockpit6" | "cockpit4" | "cockpit5";
export type GlassId = "bubble" | "raked" | "plain" | "bands" | "slit" | "bomber" | "wrap";
export type DoorKind = "plug" | "blast" | "iris" | "double" | "hinged";
export type LiveryId = "police";
export type RoleId = "trade" | "war" | "law";
export type Trim = "civilian" | "utility" | "military" | "luxury";
export type RoomType = "bridge" | "reactor" | "engine" | "weapons" | "fuel" | "cargo" | "crew";

/** name is the id; label, short and colour (the one colour a side is known by) come from the shared list. */
export interface Faction { name: string; label?: string; short?: string; colour?: string; hull: string[]; accent: string[]; win: string; family: "round" | "straight"; glass: GlassId; door: DoorKind }

/** A ship type: her outline (sec), decks, rooms, guns and fittings. A game may add fields of its own; they ride along as ship.type. */
export interface ShipType {
  name: string; id?: string; fac?: FactionId; role?: RoleId; maker?: FactionId; field?: FactionId[]; livery?: LiveryId; len: number; w: number; h: number; armor: number; deck: [number, number];
  sec: number[][]; rows: [RoomType, number][][]; guns: [number, "top" | "bot", "cannon" | "beam" | "missile"][];
  bells?: number[]; sag?: number; blocks?: number[][]; under?: number[][]; pods?: unknown[][]; cont?: unknown[][]; skids?: number[][];
  fin?: number; skeg?: number; mast?: number; cut?: number[][]; [extra: string]: unknown;
}

export interface BuildOptions {
  /** A type id, or a type object of your own. Default "corvette". */
  type?: TypeId | ShipType;
  /** Build one of the cockpits' own hulls instead of a type (the four cockpit ships, or the space car: hardtop). */
  cockpit?: CockpitId;
  hull?: HullId;
  /** Whose ship: decides her lines (round or straight), glass, door and paint. "merc" means independent. Or a faction of your own: { name, base, hull, accent, ... } over a stock one (base, default independent). Default: the type's. */
  faction?: FactionId | "merc" | "mercenaries" | LiveryId | (Partial<Faction> & { name: string; base?: FactionId });
  /** Paint over the faction's lines ("police": Corp hulls in white and blue). A type that always wears one (the cutter, the interceptor) does so unasked; null takes it off. */
  livery?: LiveryId | null;
  seed?: number;
  /** 1: 7.8 px a metre. 2: twice that, the detail still one pixel fine. */
  scale?: number;
  /** Stipple the hull shading. Default off: flat steps. */
  dither?: boolean;
  /** Extra hit points on plate and guns (0 to 2). */
  tough?: number;
  /** Landing legs under her, for a floor to stand her on; ship.foot is the row her feet stand on. */
  gear?: boolean;
  /** How her decks are laid out: 0 (default) is her type's own plan, any other whole number another ship of the type, her modules in other places and her guns, deckhouse and hatches with them. "seed": the one her seed (or her address) gives her, the same in every game. */
  layout?: number | "seed";
  /** How strong her cockpit glass is. Default: the grade the shared list gives her (UNIVERSE.GLASS_GRADES), whoever flies her. */
  grade?: GlassGradeId;
}
/** What cockpit glass is made of, weakest first. A pane is as thick as its grade's `plate`; no slug gets through "bulletproof". */
export type GlassGradeId = "plain" | "laminated" | "armoured" | "bulletproof";
/** What a pane goes through, whatever its grade: 0 whole, 1 cracked, 2 crazed, 3 gone. */
export type GlassStage = 0 | 1 | 2 | 3;

export interface Room { id: number; type: RoomType; label: string; air: number; open: number; x0: number; x1: number; y0: number; y1: number; total: number; left: number; dead: boolean; airless: boolean; crewed: boolean; hurt: boolean; fire: number; /** Which of her decks it is on, 0 the top one. */ deck?: number }
export interface Turret { kind: "cannon" | "beam" | "missile"; x: number; y: number; side: "top" | "bot"; room: number; hp: number; hp0: number; charge: number; stun: number; flash: number }

/** What a ground vehicle stands on: a wheel (its axle at x, y, its radius r) or a hover pad (pad: true; x, y its middle, r its half length). */
export interface Wheel { x: number; y: number; r: number; pad: boolean }

export interface Ship {
  type: ShipType; typeId: string | null; cockpit: CockpitId | null; name: string; faction: FactionId | null; livery: LiveryId | null; fac: Faction; seed: number;
  w: number; h: number; scale: number; len: number; tough: number; bell: number; foot?: number;
  /** Her picture, w x h RGBA, kept up to date by every hit. */
  img: Uint8ClampedArray;
  plate: Uint8Array; plate0: Uint8Array; inner: Uint8Array; frame: Uint8Array; room: Uint8Array; flag: Uint8Array; hot: Uint8Array; hz: Float32Array;
  rooms: (Room | null)[]; turrets: Turret[]; bells: unknown[]; wheels: Wheel[]; solid: number; solid0: number; power: boolean; changed: boolean;
  /** The rectangle of img changed since you last read it: [x0, y0, x1, y1]. */
  dirty: [number, number, number, number];
  /** Her decks, top first: the rows of pixels each fills. */
  decks?: { y0: number; y1: number }[];
  /** Which layout of her type she is, and her modules as that layout has them. */
  layout?: number; rows?: ShipType["rows"];
  /** Her beam in pixels; hz above is half her width at every side pixel, hull 1 where that pixel is hull and not something built on it. */
  beam?: number; hull?: Uint8Array;
  /** Her canopy: from x0 to x1, the sill row, how many panes (and `lights`, the panes of her cut that show at this scale, for a type with one); mask per pixel (w*h): 2 a pane, 1 a glazing bar, 0 not glass. */
  glass: { x0: number; x1: number; sill: number; panes: number; lights?: number; mask: Uint8Array; /** What it is made of. */ grade: GlassGradeId };
  hatch: { x: number; y: number; w: number; h: number; kind: DoorKind; side: boolean } | null;
}

export function buildShip(opt?: BuildOptions | TypeId): Ship;
export function paint(s: Ship, x0: number, y0: number, x1: number, y1: number): void;
/** Look inside her without hurting her: 0 as she is, 1 her plating left out (rooms and machinery), 2 her rooms left out too (the frame alone). Only the picture changes. */
export function peel(s: Ship, level?: 0 | 1 | 2): Ship;
export function cool(s: Ship, by?: number): void;
/** A round at (cx, cy): wears plating off, then breaks what is behind. Returns what it took. */
export function punch(s: Ship, cx: number, cy: number, r: number, pow: number, rnd: () => number, out?: unknown[] | null, core?: number, /** It is a slug: bulletproof glass keeps a scar and stands. */ round?: boolean): { plates: number; inners: number };
/** How her cockpit glass stands: its grade, the stage it is at taken together, the share of it left, and the share shot out. Null for a ship with none. */
export function glassState(s: Ship): { grade: GlassGradeId; stage: GlassStage; left: number; open: number } | null;
/** The stage of one pane pixel by the share of its plate left (ship.plate / ship.plate0). */
export function paneStage(left: number): GlassStage;
export function strip(s: Ship, cx: number, cy: number, r: number, n: number, rnd: () => number, out?: unknown[] | null): number;
export function blast(s: Ship, cx: number, cy: number, R: number, pow: number, rnd: () => number, out?: unknown[] | null): unknown;
/** Pieces cut off from her main body break away: returns them as their own little ships. */
export function shed(s: Ship): { x: number; y: number; [k: string]: unknown }[];
/** Air, fire and power in her rooms. Returns events. */
export function tickRooms(s: Ship, dt: number, rnd: () => number, crewWorks?: boolean): unknown[];
export function solidAt(s: Ship, x: number, y: number): boolean;
/** The damage rules (the ones MultiPirates, the game you travel the universe in, fights by), on top of punch, blast, shed and tickRooms. Sizes are ship pixels at scale 1. */
export type RoundKind = "slug" | "beam" | "missile";
export interface Round { kind: RoundKind; /** Not a bullet but something she runs into. */ ram?: boolean; hole?: number; punch?: number; cut?: number; cutPow?: number; warhead?: number; blastPow?: number }
export type HitResult = { plates: number; inners: number } | null;
/** A ship's weapons by mark (index 0 is Mk I). */
export const ROUNDS: Record<"gun" | "beam" | "missile", Round[]>;
/** What lands on a hull you sit in, by cockpit-gen's hit type. */
export const HITS: Record<"bullet" | "laser" | "missile" | "collision" | "thunk" | "chip" | "scrape", Round>;
/** The radius of the blast a room leaves when it dies (0: it only goes out). */
export const BLOW: Record<RoomType, number>;
export const BOOM: { R: number; pow: number };
export const GUN_HIT: Record<RoundKind, [number, number]>;
export const FIRE_CHANCE: Record<string, number>;
export const BREACH_AFTER: number;
export const DESTROYED_AT: number;
/** A round on a hull at (x, y): a slug glances off plating as thick as its punch, a beam cuts, a warhead craters. */
export function strike(s: Ship, kind: RoundKind, x: number, y: number, w: Round, rnd: () => number, out?: unknown[] | null): HitResult;
/** One round arrives, all of it: the hull, the guns near it, a fire inside. Null when it flew through a hole. */
export function land(s: Ship, w: Round, x: number, y: number, rnd: () => number, out?: unknown[] | null): { kind: RoundKind; hit: HitResult; glanced: boolean; guns: Turret[]; fire: Room | null } | null;
export function hitTurrets(s: Ship, x: number, y: number, r: number, dmg: number): { n: number; killed: Turret[] };
export function ignite(s: Ship, kind: RoundKind, x: number, y: number, rnd: () => number): Room | null;
/** A room that has died goes up. Null for a room that only goes out (the reactor). */
export function blowRoom(s: Ship, r: Room, rnd: () => number, out?: unknown[] | null, extra?: number): { x: number; y: number; R: number } | null;
/** The reactor goes: her back is cut, and four blasts follow along her. */
export function breach(s: Ship, rnd: () => number, out?: unknown[] | null): { x: number; y: number; booms: { t: number; x: number; y: number }[] };
export type DamageEvent = { what: "dead" | "airless" | "fire" | "out" | "dark"; room: Room } | { what: "blown"; room: Room; x: number; y: number; R: number } | { what: "gun"; gun: Turret } | { what: "breach"; x: number; y: number } | { what: "boom"; x: number; y: number; R: number } | { what: "piece"; piece: { x: number; y: number; [k: string]: unknown } } | { what: "destroyed"; by: "reactor" | "hull" };
/** Time passes aboard a damaged ship: air, fire, rooms that blow, the reactor's breach, pieces cut free. About ten times a second. */
export function stepDamage(s: Ship, dt: number, rnd: () => number, out?: unknown[] | null): DamageEvent[];
export function hullLeft(s: Ship): number;
/** What damage looks like: the effects the game MultiPirates draws round a ship (sparks, debris, fire and smoke from her holes, air jets,
 *  fireballs by what blew, rings, rays, pieces tumbling off, engine flames, her guns, our tracers, missiles and beam).
 *  One scene pixel is one ship pixel; step() once a 60 Hz frame. */
export interface Fx {
  /** The scene is w x h pixels and the ship's top left is at (x, y) in it. */
  view(w: number, h: number, x: number, y: number): void;
  step(s: Ship | null): void;
  /** Paints pieces adrift, engine flames, the ship, her guns and every effect on a 2D context. */
  draw(ctx: unknown, s: Ship | null): void;
  /** After land(): q is its result, (x, y) where it landed in ship pixels, out its debris list. */
  landed(s: Ship, q: ReturnType<typeof land>, x: number, y: number, out?: unknown[] | null): void;
  /** After stepDamage(): ev is its result, out its debris list. */
  happened(s: Ship, ev: DamageEvent[], out?: unknown[] | null): void;
  /** Fire one of our rounds at (x, y): its tracer (or a missile on its smoke) flies there, then arrive() is called. */
  shoot(kind: RoundKind, x: number, y: number, arrive?: () => void): void;
  /** Our beam is on (x, y) this frame, or off (no arguments). */
  beam(x?: number, y?: number): void;
  emit(effect: Record<string, unknown>): void;
  debris(out: unknown[] | null | undefined, v: number): void;
  call(text: string, x: number, y: number, col?: string): void;
  clear(): void;
  readonly calls: { text: string; x: number; y: number; col: string; t: number; life: number }[];
  readonly count: number;
}
export function createFx(o?: { canvasOf?: (w: number, h: number) => unknown; seed?: number }): Fx;
export const ROOM_BLAST: Record<string, [string, string]>;
export const BLAST_RADII: number[];
export const POP_EVERY: number;
export const POP_GAP: number;
export const MAX_BLASTS: number;
export function roomBlast(type: string, R: number): { recipe: string; flav: string; R: number };
export function endOf(rooms: (Room | null)[]): { recipe: string; flav: string; R: number; room: Room | null };
export function cookOff(type: string): { recipe: string; flav: string; R: number };
export function destroyed(s: Ship): boolean;
export function roomAt(s: Ship, x: number, y: number): Room | null;
export function roomsOf(s: Ship, type: RoomType): Room[];
export function anyWorks(s: Ship, type: RoomType): boolean;
export function works(r: Room | null): boolean;
export function suited(r: Room | null): boolean;
export function canMove(s: Ship): boolean;
export function canFire(s: Ship, t: Turret): boolean;
export function mulberry(seed: number): () => number;

/** Her picture seen at aspect A degrees (90 broadside, 0 nose on): { W, h, data, A, c }. */
export function project(s: Ship, A: number, into?: unknown): { W: number; h: number; data: Uint8ClampedArray; A: number; c: number; work: number };
export function makeView(s: Ship, A: number, ex: number, ey: number): { total: number; [k: string]: unknown };
export function prepEnds(s: Ship, part: Uint8Array): void;

export const TYPES: Record<TypeId, ShipType>;
export const HULLS: Record<HullId, ShipType & { cockpit: CockpitId; style: Omit<Faction, "name"> }>;
export const HULL_OF: Record<CockpitId | "car", HullId>;
/** name: a navy-style designation, the type's letters and her length in metres (PC-17); type spells it out; trim is her cockpit's fit; ink her instruments' colour; role, maker and field as a type's. From the shared list. */
export const COCKPITS: Record<CockpitId, { name: string; type: string; trim: Trim; hull: HullId; len: number; decks: number; family: "round" | "straight"; glass: GlassId; door: DoorKind; ink: string; role: RoleId; maker: FactionId; field: FactionId[] }>;
/** Paint worn over a faction's hulls: the shared list's livery plus its colours. */
export const LIVERIES: Record<LiveryId, { name: string; label: string; short: string; colour: string; base: FactionId; hull: string[]; accent: string[]; win: string }>;
export const FACTIONS: Record<FactionId, Faction>;
export const FACTION_ALIAS: Record<string, FactionId>;
export const GLASS: Record<GlassId, Record<string, unknown>>;
/**
 * Each ship type's cockpit glass, cut from the windows of the cockpit you sit in (cockpit-gen's): the port half of her canopy laid
 * aft to nose as a grid w x h of pane ids ("." hull, "a".. a pane), rows run-length coded ("12.5a") and joined by "/". One frame for
 * the whole fleet. A type wears her own cut whoever flies her; a faction's glass (GLASS) is for a hull with no type. Generated: a copy of cockpit-gen's src/cuts.js.
 */
export const CUTS: Record<string, { w: number; h: number; sill: number; rows: string }>;
/** The same for the four cockpit ships and the carrier's bridge, by cockpit id. */
export const COCKPIT_CUTS: Record<string, { w: number; h: number; sill: number; rows: string }>;
export const ROOMS: Record<RoomType, Record<string, unknown>>;
/** Pixels a metre at scale 1. */
export const PX_PER_M: number;
/** A cockpit's size at scale 1: { len, tall } in px. */
export const COCKPIT: { len: number; tall: number };
export function smoothSec(sec: number[][], n?: number): number[][];

// ---- the shared list (universe-gen), as every kit of the family exports it ----
export type PlaceKind = "region" | "station" | "planet" | "deck" | "ship";
export interface Place { name: string; kind: PlaceKind; in: string | null; system?: string; over?: string; owner: FactionId | null; about: string; ships?: string[] }
export interface ListedShip { name: string; len: number; decks: number; role: RoleId; maker: FactionId; field: FactionId[]; livery?: LiveryId }
/** The list's VERSION this kit was built against. */
export const UNIVERSE_VERSION: number;
/** The whole list: FACTIONS, FACTION_ALIAS, LIVERIES, ROLES, GLASS, DOORS, FAMILIES, TRIMS, ROOMS, COCKPITS, COCKPIT_PAINT, SHIP_COCKPITS, SHIP_TYPES, SHIP_IDS, PLACE_KINDS, PLACES. */
export const UNIVERSE: Record<string, any>;
export const PLACES: Record<string, Place>;
export const SHIP_TYPES: Record<TypeId, ListedShip>;
/** The list's cockpits that are ships, the four this kit builds (its space car is not a ship). */
export const SHIP_COCKPITS: CockpitId[];
/** What each cockpit is painted in (the list's): a cockpit ship's plating is its frame ramp, her trim its accent. */
export const COCKPIT_PAINT: Record<string, { hull: string[]; frame: string[]; steel: string[]; accent: string[]; face: string }>;
/** What each side paints a ship in, outside and in (the list's): her plating dark to light (seven), her trim (three), her lamp. FACTIONS and LIVERIES carry the same as hull, accent and win. */
export const SHIP_PAINT: Record<string, { plating: string[]; trim: string[]; lamp: string }>;
/** Each type's cockpit (the list's): the working vehicle she is cut after, her trim, her screens' ink, a tint on her frames. */
export const TYPE_COCKPITS: Record<string, { after: string; trim: string; ink: string; tint?: [string, number] }>;
export function paintId(type: string, side?: string | null): string;
export function cabinPaint(type: string, side?: string | null): { hull: string[]; frame: string[]; steel: string[]; accent: string[]; face: string };
/** Every ship: the fifteen types, then the four cockpit ships. */
export const SHIP_IDS: string[];
export const ROLES: Record<RoleId, string>;
/** Any faction id or alias ("merc") to the faction id; null when there is none. */
export function factionId(key: string | null | undefined): FactionId | null;
export function factionOf(key: string | null | undefined): ({ id: FactionId; name: string; short: string; colour: string; [k: string]: unknown }) | null;
/** A ship by type id, cockpit id, hull id or designation: { id, kind: "type" | "cockpit", ... }. */
export function shipOf(key: string | null | undefined): ({ id: string; kind: "type" | "cockpit"; name: string; len: number; role: RoleId; maker: FactionId; field: FactionId[]; [k: string]: unknown }) | null;
export function placesOf(kind: PlaceKind): string[];
export function decksIn(place: string): string[];
/** A place, then what it stands in, outward. */
export function whereIs(place: string): string[];
export function regionOf(place: string): string | null;
export function upper(name: string): string;

// ---------- the index: vehicles, models, the small picture ----------
export type VehicleView = "side" | "top" | "front" | "back";
/** The views a ground vehicle is drawn in. */
export const VEHICLE_VIEWS: VehicleView[];
/** How worn a ground vehicle is built: 0 clean, 1 worn, 2 wrecked. WEAR names them. */
export type VehicleWear = 0 | 1 | 2;
export const WEAR: ["clean", "worn", "wrecked"];
/** What a pixel of ship.glow says: 0 dark, 1 a headlamp, 2 a tail lamp, 3 a hover pad's light. */
export const GLOW: { head: 1; tail: 2; pad: 3 };
export interface VehicleOptions {
  seed?: number; address?: string;
  /** 1: on wheels. 2, 3: on hover pads. Default 1. */
  tech?: 1 | 2 | 3;
  /** A "#rrggbb" of your own; default one of eight civil paints by her seed. */
  paint?: string;
  /** For a flying one (a ship). */
  faction?: string; scale?: number;
  /** A ground vehicle from her side (the default: the full ship), from above, from ahead or from behind. The other three are a ship of one room and one layer of plating: painted, hit and shed like any ship, not turned. */
  view?: VehicleView;
  /** A ground vehicle built clean (0, the default), worn (1) or wrecked (2: no lamps, no power, flat tyres or dead pads). */
  wear?: VehicleWear;
}
/** A built ground vehicle: a ship, with her glow layer (w * h bytes: GLOW), her view, her wear, and foot, the row she stands on. A flying one of the list comes back as the plain ship she is, without these. */
export interface Vehicle extends Ship { vehicle: string; drive: "wheels" | "hover"; view: VehicleView; wear: VehicleWear; glow: Uint8Array; foot: number }
/** Build a vehicle of the shared list: "buggy", "groundcar", "van" on wheels (tech 1) or hover pads (2, 3), in any view and wear; "hardtop", "shuttle", "courier", "hauler" as the ships they are. */
export function buildVehicle(id: "buggy" | "groundcar" | "van", opt?: VehicleOptions): Vehicle;
export function buildVehicle(id: string, opt?: VehicleOptions): Ship & Partial<Pick<Vehicle, "vehicle" | "drive" | "view" | "wear" | "glow">>;
/** The lit pixels of a ship alone, in their own colours, the rest clear: a ground vehicle's lamps and pads (ship.glow), any other ship's lit windows, engines and mast lamp. Dark where a lamp is shot off, a room is dead or she has no power. */
export function glowImage(ship: Ship): { w: number; h: number; img: Uint8ClampedArray };
/** A ground vehicle's shape: w, h her side picture in px at scale 1; sec, deck, rows as a ship type's; wheels [where along her, radius]; axle the row of her axles (a share of her height); wide her width in metres; head, tail her lamps [row as a share of her height, rows tall]; glass her own cabin cut, if she has one. */
export interface GroundVehicle { w: number; h: number; deck: [number, number]; sec: number[][]; rows: [RoomType, number][][]; wheels: [number, number][]; wide: number; axle?: number; head?: [number, number]; tail?: [number, number]; glass?: Record<string, unknown>; seat?: number; [key: string]: unknown }
export const GROUND: Record<"buggy" | "groundcar" | "van", GroundVehicle>;
export interface ShipModel { kind: "ship"; id: string; name: string; seed: number; address?: string; layout?: number; size: { w: number; h: number; beam?: number }; levels: { id: number; name: string; tall?: number; outline?: number[] }[]; bridge?: { room: string; x: number; w: number; panes: number }; hatch?: { x: number; level: number; roof: boolean }; guns?: { kind: "cannon" | "beam" | "missile"; side: "top" | "bot"; x: number; room: string }[]; rooms: { id: string; kind: string; level: number; x: number; y: number; w: number; h: number }[]; links: [string, string][]; lifts: { id: string; levels: number[]; x: number }[]; fixtures: unknown[] }
/** A built ship as a plain description with no pixels: decks, rooms in metres, links, a lift where she has decks. */
export function modelOf(ship: Ship, address?: string): ShipModel;
/** Metres between two entries of a level's outline. */
export const OUTLINE_STEP: number;
export interface ShipModule { id: string; type: RoomType; deck: number; t0: number; t1: number }
/** The modules of a list of decks: t0 and t1 are shares of her length. */
export function modulesOf(rows: ShipType["rows"]): ShipModule[];
/** The layout a seed gives a ship: what layout "seed" builds. Never 0. */
export function layoutFrom(seed: number): number;
/** A type laid out: 0 is her own plan, any other whole number another ship of the type, her guns and blocks moved with their modules. */
export function layoutOf(type: ShipType, n?: number): ShipType & { layout: number; modules: ShipModule[] };
export function roomAs(kind: string): string;
/** A capital ship's hull as the kit draws it: her box in her own units, her paint, where each room, shaft, drive and mount of the shared list stands. */
export const CAPITAL_HULLS: Record<string, { box: { x: [number, number]; y: [number, number] }; unit: number; armor: number; style: Omit<Faction, "name">; decks: Record<number, [number, number]>; rooms: Record<string, number[][]>; tiers: Record<string, number>; shafts: Record<string, number[]>; links: [string, string][]; drives: number[][]; mounts: Record<string, { x: number; up?: number; dir?: number; near?: boolean }>; number: string }>;
/** A room of a capital ship: key is its id in the shared list, kind its BIG_ROOMS kind (null for her drive room), level its deck, type the small-ship room it counts as. */
export interface CapitalRoom extends Room { key: string; kind: string | null; level: number; lift?: boolean; stops?: number[] }
export interface CapitalShip extends Omit<Ship, "rooms"> {
  capital: string; rooms: (CapitalRoom | null)[];
  levels: { id: number; name: string }[];
  /** Each lift: the levels it stops at, its shaft's room and box in her pixels. */
  lifts: { id: string; levels: number[]; room: number; x0: number; x1: number; y0: number; y1: number }[];
  mounts: { id: string; cls: string; kind: string }[]; links: [string, string][]; fixtures: { id: string; kind: string; room: string }[];
}
/**
 * Build a capital ship of the shared list ("kestrel": HSC-07, the 275 m drop carrier of Hardstep), true size: 2,145 px
 * long at scale 1, starboard side on. A ship like any other (paint, peel, punch, land, stepDamage, shed, project), with
 * her real rooms on their levels, dressed, and her lifts as shafts. modelOf(her) is her model by the list's own ids.
 */
export function buildCapital(id?: "kestrel", opt?: { seed?: number; address?: string; tough?: number }): CapitalShip;
/** Her picture n times smaller, lit pixels kept. */
export function small(ship: Ship, n?: number): { w: number; h: number; img: Uint8ClampedArray; n: number };
export const VEHICLES: Record<string, { name: string; len: number; ground: boolean; drive: Record<number, string>; ship: string | null; paint: string }>;
export const CAPITALS: Record<string, unknown>; export const BIG_ROOMS: Record<string, { name: string; as: string; crewed: boolean }>; export const FIXTURES: Record<string, unknown>; export const BUILDINGS: Record<string, unknown>; export const MAPS: Record<string, unknown>;
export function addressOf(place: string, thing?: string | null, n?: number): string | null;
export function parseAddress(address: string): { address: string; system: string; places: string[]; place: string; thing: string | null; n: number } | null;
export function seedOf(address: string, salt?: number): number;
export function entryOf(address: string): unknown;
export function checkModel(model: unknown): string[];
