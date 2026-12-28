// The four cockpit ships of cockpit-gen as ships (the shared list's SHIP_COCKPITS; its space car is drawn too, by HULLS.hardtop, but is not a ship): each cockpit IS one ship with one fixed hull. Her glass from outside matches
// her cockpit from inside. Ids and names are the ones cockpit-gen, and every game on it, use; a game joins the two
// kits by these ids (ship-gen never imports cockpit-gen, and cockpit-gen never imports ship-gen). What each is comes
// from the shared list (src/universe.mjs), so the two kits cannot say different things.
// Her hull is HULLS[hull] in ship.js; build her with buildShip({ cockpit: id }).
import { COCKPITS as LIST, SHIP_COCKPITS, upper } from "./universe.mjs";

/** cockpit id: name (a navy-style designation: the type's letters and her length in metres), type (spelled out), trim (her cockpit's fit: civilian, utility, military, luxury), her hull, how long she is in metres, how many decks she has, her lines (family), glass and door (the door kinds cockpit-gen's boarding draws), ink (her instruments' colour), role, maker and field (who flies her). */
export const COCKPITS = Object.fromEntries(SHIP_COCKPITS.map((id) => [id, LIST[id]]).map(([id, c]) => [id, { name: c.name, type: upper(c.type), trim: c.trim, hull: c.hull, len: c.len, decks: c.decks, family: c.family, glass: c.glass, door: c.door, ink: c.ink, role: c.role, maker: c.maker, field: c.field.slice() }]));
