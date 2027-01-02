# Contributing to ship-gen

Thank you for wanting to help. Bug reports, ideas, new ship types, new factions and pull requests are all welcome.

## Getting set up

```
npm install          # node-canvas for the sheets, esbuild for the bundle
npm test             # builds the bundle, then runs the tests
npm run sheet -- out/types.png types 2   # draw a sheet to look at (types, factions, hulls, vehicles, traffic, carrier, damage, inside, rooms, cutaway, aspects)
npm run showcase     # redraw the README pictures in docs/
```

## How the code is laid out

- `src/ship.js` builds a ship (`buildShip`) and hits her (`punch`, `strip`, `blast`, `shed`, `tickRooms`). It holds
  the tables: `TYPES`, `HULLS`, `FACTIONS`, `GLASS`, `ROOMS`.
- `src/vehicle.js` builds what rolls on a street (`buildVehicle`): the table `GROUND`, each vehicle's art pass over
  the ship `buildShip` gives her, her views from above and from her ends, her wear, and her glow layer.
- `src/capital.js` builds a capital ship (`buildCapital`): the carrier, laid out by hand in her own units, true size.
  Her rooms, levels, lifts and mounts are the shared list's; a room's look is in `src/inside.js` under its kind.
- `src/inside.js` dresses her rooms: what you see with her plating off. A new piece of furniture goes in `make`;
  roll its dice in `D` before anything is measured, so it comes out the same at both scales.
- `src/damage.js` is the rule book on top of those: what a round does (`land`, `strike`), what a dying room does
  (`stepDamage`, `blowRoom`), the reactor's end (`breach`), and the weapon tables `ROUNDS` and `HITS`.
- `src/fx.js` is what it looks like (`createFx`): sparks, debris, fire, smoke, fireballs, pieces tumbling away. It is
  the only part that needs a canvas. `src/blast.js` is made by the effects kit my games share: open an issue to change it.
- `src/view.js` turns her: `project` draws her at any angle from the side picture, `makeView` picks through it.
- `src/cockpits.js` ties the four cockpits to their hulls.
- `playground.html` is only controls over `bundle/ship-gen.js`, so run `npm run bundle` after changing `src/`.

## The rules that keep it working

- **Determinism.** Use the seeded `mulberry` and `hash`, never `Math.random` or the clock.
- **The pixel style.** Whole pixels, light from the top left, a one-pixel outline, flat shading steps from each
  faction's seven-colour ramp. At scale 2 the detail (outline, seams, rivets, frame) stays one pixel fine.
- **Real scale.** A type's `len` is metres; `w` must be `len` times 7.8, give or take a pixel.
- **A new type** needs a test pass in every faction at both scales: glass in the bridge, one hatch, guns on the hull.
- Look at what you changed: draw a sheet and check it by eye before you open a pull request.
