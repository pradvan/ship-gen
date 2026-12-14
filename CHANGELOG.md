# Changelog

What changed in ship-gen, newest first. A game takes a copy of `bundle/` (never a dependency): read the entry for the
version you copy before you swap it in.

## 0.1.3 (2026-12-14)

- The space car on her landing gear (`gear: true`, as a dock draws her) keeps her door and her glass at every scale.
  At scale 1 she came out with no door, and her glass sat too low. No other ship changes.

## 0.1.2 (2026-12-14)

- The space car. The shared list's HC-5 hardtop cruiser is drawn from outside now: `buildShip({ cockpit: "car" })`
  or `buildShip({ hull: "hardtop" })`. A fifties hardtop, 5.4 m: fins on her tail, a two-tone roof, wrap-round glass
  (`wrap`), a chrome spear, fender skirts, bumpers and a hinged car door (`hinged`), in her cabin's seafoam. No guns.
- The four cockpit ships take their paint from the shared list (`COCKPIT_PAINT`, exported): her plating is her
  cockpit's frame ramp and her trim its hazard stripes, the colours cockpit-gen paints her in. The same pixels.
- The shared list at version 6.

## 0.1.1 (2026-12-14)

- The shared list at version 4. `SHIP_COCKPITS` lists the four cockpit ships, and `COCKPITS` and `HULL_OF` are made
  from it: the list's space car is a car, not a ship, so it is not built here. `SHIP_IDS` builds, every one of them.
- `GLASS` draws every cut a faction or a cockpit ship wears.

## 0.1.0 (2026-12-12)

The first public release: fifteen ship types in six factions' styles and the four cockpit ships, built from plating,
rooms and frame that come apart pixel by pixel, seen from any angle; a playground; one file, no dependencies.
