// ship-gen: seeded pixel-art spaceships, side on, that come apart pixel by pixel.

export type FactionId = "settlers" | "corp" | "pirates" | "cult" | "nomads" | "independent";
export type TypeId = "shuttle" | "courier" | "tug" | "fighter" | "interceptor" | "hauler" | "gunship" | "freighter" | "corvette" | "destroyer" | "tanker" | "bulker" | "frigate" | "cruiser";
export type HullId = "civix" | "takoma" | "silvrado" | "aurum";
export type CockpitId = "cockpit1" | "cockpit6" | "cockpit4" | "cockpit5";
export type GlassId = "bubble" | "raked" | "plain" | "bands" | "slit" | "bomber";
export type DoorKind = "plug" | "blast" | "iris" | "double";
export type RoomType = "bridge" | "reactor" | "engine" | "weapons" | "fuel" | "cargo" | "crew";

export interface Faction { name: string; hull: string[]; accent: string[]; win: string; family: "round" | "straight"; glass: GlassId; door: DoorKind }

/** A ship type: her outline (sec), decks, rooms, guns and fittings. A game may add fields of its own; they ride along as ship.type. */
export interface ShipType {
  name: string; fac?: FactionId; len: number; w: number; h: number; armor: number; deck: [number, number];
  sec: number[][]; rows: [RoomType, number][][]; guns: [number, "top" | "bot", "cannon" | "beam" | "missile"][];
  bells?: number[]; sag?: number; blocks?: number[][]; under?: number[][]; pods?: unknown[][]; cont?: unknown[][]; skids?: number[][];
  fin?: number; skeg?: number; mast?: number; cut?: number[][]; [extra: string]: unknown;
}

export interface BuildOptions {
  /** A type id, or a type object of your own. Default "corvette". */
  type?: TypeId | ShipType;
  /** Build one of the four cockpits' own hulls instead of a type. */
  cockpit?: CockpitId;
  hull?: HullId;
  /** Whose ship: decides her lines (round or straight), glass, door and paint. "merc" means independent. Or a faction of your own: { name, base, hull, accent, ... } over a stock one (base, default independent). Default: the type's. */
  faction?: FactionId | "merc" | "mercenaries" | (Partial<Faction> & { name: string; base?: FactionId });
  seed?: number;
  /** 1: 7.8 px a metre. 2: twice that, the detail still one pixel fine. */
  scale?: number;
  /** Stipple the hull shading. Default off: flat steps. */
  dither?: boolean;
  /** Extra hit points on plate and guns (0 to 2). */
  tough?: number;
  /** Landing legs under her, for a floor to stand her on; ship.foot is the row her feet stand on. */
  gear?: boolean;
}

export interface Room { id: number; type: RoomType; label: string; air: number; open: number; x0: number; x1: number; y0: number; y1: number; total: number; left: number; dead: boolean; airless: boolean; crewed: boolean; hurt: boolean; fire: number }
export interface Turret { kind: "cannon" | "beam" | "missile"; x: number; y: number; side: "top" | "bot"; room: number; hp: number; hp0: number; charge: number; stun: number; flash: number }

export interface Ship {
  type: ShipType; typeId: string | null; cockpit: CockpitId | null; name: string; faction: FactionId | null; fac: Faction; seed: number;
  w: number; h: number; scale: number; len: number; tough: number; bell: number; foot?: number;
  /** Her picture, w x h RGBA, kept up to date by every hit. */
  img: Uint8ClampedArray;
  plate: Uint8Array; plate0: Uint8Array; inner: Uint8Array; frame: Uint8Array; room: Uint8Array; flag: Uint8Array; hot: Uint8Array; hz: Float32Array;
  rooms: (Room | null)[]; turrets: Turret[]; bells: unknown[]; solid: number; solid0: number; power: boolean; changed: boolean;
  /** The rectangle of img changed since you last read it: [x0, y0, x1, y1]. */
  dirty: [number, number, number, number];
  /** Her canopy: from x0 to x1, the sill row, how many panes; mask per pixel (w*h): 2 a pane, 1 a glazing bar, 0 not glass. */
  glass: { x0: number; x1: number; sill: number; panes: number; mask: Uint8Array };
  hatch: { x: number; y: number; w: number; h: number; kind: DoorKind; side: boolean } | null;
}

export function buildShip(opt?: BuildOptions | TypeId): Ship;
export function paint(s: Ship, x0: number, y0: number, x1: number, y1: number): void;
export function cool(s: Ship, by?: number): void;
/** A round at (cx, cy): wears plating off, then breaks what is behind. Returns what it took. */
export function punch(s: Ship, cx: number, cy: number, r: number, pow: number, rnd: () => number, out?: unknown[] | null, core?: number): { plates: number; inners: number };
export function strip(s: Ship, cx: number, cy: number, r: number, n: number, rnd: () => number, out?: unknown[] | null): number;
export function blast(s: Ship, cx: number, cy: number, R: number, pow: number, rnd: () => number, out?: unknown[] | null): unknown;
/** Pieces cut off from her main body break away: returns them as their own little ships. */
export function shed(s: Ship): { x: number; y: number; [k: string]: unknown }[];
/** Air, fire and power in her rooms. Returns events. */
export function tickRooms(s: Ship, dt: number, rnd: () => number, crewWorks?: boolean): unknown[];
export function solidAt(s: Ship, x: number, y: number): boolean;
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
export const HULL_OF: Record<CockpitId, HullId>;
/** name: a navy-style designation, the type's letters and her length in metres (PC-17); type spells it out; role is her cockpit style. */
export const COCKPITS: Record<CockpitId, { name: string; type: string; role: string; hull: HullId; len: number; family: "round" | "straight"; glass: GlassId; door: DoorKind }>;
export const FACTIONS: Record<FactionId, Faction>;
export const FACTION_ALIAS: Record<string, FactionId>;
export const GLASS: Record<GlassId, Record<string, unknown>>;
export const ROOMS: Record<RoomType, Record<string, unknown>>;
/** Pixels a metre at scale 1. */
export const PX_PER_M: number;
/** A cockpit's size at scale 1: { len, tall } in px. */
export const COCKPIT: { len: number; tall: number };
export function smoothSec(sec: number[][], n?: number): number[][];
