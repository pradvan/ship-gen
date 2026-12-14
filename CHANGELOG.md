# Changelog

What changed in ship-gen, newest first. A game takes a copy of `bundle/` (never a dependency): read the entry for the
version you copy before you swap it in.

## 0.1.1 (2026-12-14)

- The shared list at version 4. `SHIP_COCKPITS` lists the four cockpit ships, and `COCKPITS` and `HULL_OF` are made
  from it: the list's space car is a car, not a ship, so it is not built here. `SHIP_IDS` builds, every one of them.
- `GLASS` draws every cut a faction or a cockpit ship wears.

## 0.1.0 (2026-12-12)

The first public release: fifteen ship types in six factions' styles and the four cockpit ships, built from plating,
rooms and frame that come apart pixel by pixel, seen from any angle; a playground; one file, no dependencies.
