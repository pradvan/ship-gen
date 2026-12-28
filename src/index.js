// ship-gen: seeded pixel-art spaceships, side on, that come apart pixel by pixel. One file, no dependencies.
export { buildShip, glassState, paneStage, paint, peel, cool, punch, strip, blast, shed, tickRooms, solidAt, roomAt, roomsOf, anyWorks, works, suited, canMove, canFire, mulberry,
  TYPES, HULLS, HULL_OF, FACTIONS, FACTION_ALIAS, LIVERIES, GLASS, ROOMS, PX_PER_M, COCKPIT, smoothSec } from "./ship.js";
// The damage rules on top of the pixels: what a round does, what a dying room does, the reactor's end (the rules the MultiPirates game fights by).
export { strike, land, hitTurrets, ignite, blowRoom, breach, stepDamage, hullLeft, destroyed, ROUNDS, HITS, BLOW, BOOM, GUN_HIT, FIRE_CHANCE, BREACH_AFTER, DESTROYED_AT } from "./damage.js";
// What it looks like: the effects the MultiPirates game draws round a ship being shot apart (needs a canvas; everything above does not).
export { createFx, roomBlast, endOf, cookOff, ROOM_BLAST, BLAST_RADII, POP_EVERY, POP_GAP, MAX_BLASTS } from "./fx.js";
export { makeView, project, prepEnds } from "./view.js";
export { buildVehicle, glowImage, GROUND, VEHICLE_VIEWS, GLOW, WEAR } from "./vehicle.js";
export { modelOf, small, roomAs, OUTLINE_STEP } from "./model.js";
export { layoutOf, modulesOf, layoutFrom } from "./layout.js";
export { buildCapital, CAPITAL_HULLS } from "./capital.js";
export { VEHICLES, CAPITALS, BIG_ROOMS, FIXTURES, BUILDINGS, MAPS, addressOf, parseAddress, seedOf, entryOf, checkModel } from "./universe.mjs";
export { COCKPITS } from "./cockpits.js";
export { CUTS, COCKPIT_CUTS } from "./cuts.js";
// The shared list this kit is held to (factions, cockpit ships, ship types, rooms, places), as every kit of the family exports it.
export { UNIVERSE, VERSION as UNIVERSE_VERSION, PLACES, SHIP_TYPES, SHIP_IDS, SHIP_COCKPITS, COCKPIT_PAINT, SHIP_PAINT, TYPE_COCKPITS, cabinPaint, paintId, ROLES, factionId, factionOf, shipOf, placesOf, decksIn, whereIs, regionOf, upper } from "./universe.mjs";
