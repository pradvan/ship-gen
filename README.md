# ship-gen

**Seeded pixel-art spaceships, side on, that come apart pixel by pixel.** Fifteen ship types in six factions' styles,
plus the four ships the cockpits of cockpit-gen belong to. Every ship is built from arrays: plating over rooms over a
frame, with air, fire and power in each room. A round wears the plating off, then breaks the room behind it, then
chews the frame, and pieces cut loose break away. Turn her and you see her from any angle in the flat plane, drawn
from the same pixels you shoot. One file, no dependencies, no canvas needed to build or hit her.

![Fifteen types](docs/types.png)

One of my open-source pixel art kits. The others, with a lab you can play with in the browser, are on [multipirates.com/tools](https://multipirates.com/tools?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme); the cockpits these ships belong to are [cockpit-gen](https://github.com/pradvan/cockpit-gen).

## Why this exists

These ships started as the enemies in a side-on space fight I was building. The builder grew a hull model, rooms,
a frame you see through the holes, cockpit glass that matches the cockpit you sit in, and a door you could board by.
Several of my games want the same ships, so here it is on its own. Use it, take it apart, tell me what is missing.

## See it

**Six factions, one shipyard.** A faction decides her lines (rounded or straight and chamfered), her glass, her door
and her paint. Settlers fly round hulls and bubble canopies, the corp raked glass and blast doors, pirates banded glass
and iris hatches, the cult slits, nomads the bomber nose, independents plain glass and double doors.

![Three types in all six factions](docs/factions.png)

**The four cockpit ships.** The PC-17 patrol craft, PG-27 patrol gunboat, DE-32 destroyer escort and FF-37 frigate
(navy-style designations: the type's letters and her length in metres), each in her own colours, with the glass you see from
inside her cockpit and the door you board her by.

![The four cockpit ships](docs/cockpits.png)

**Damage.** Rounds and blasts on every type: plating, then the rooms, then the frame.

![Every type, holed](docs/damage.png)

**The frame.** With the plating and rooms gone: web ribs with knees, deck beams with lightening holes, a truss of
braces, bulkheads with access holes, pipe runs and a keel.

![Two ships cut away](docs/frame.png)

**Any angle.** Broadside is the side picture; turn her and she is drawn slice by slice from it, so what you see is
what you hit.

![Turning](docs/aspects.png)

Every picture here is made by the code: `npm run showcase` draws them again.

## Try it

```
git clone <this repo>
cd ship-gen
npm install          # node-canvas for the sheets, esbuild for the bundle
npm test             # builds the bundle, then the tests
```

Then open `playground.html` straight from disk: pick a ship and a faction, click her to shoot, shift-click for a
blast, turn her with the angle slider.

## Use it

Copy `bundle/ship-gen.mjs` (an ES module) or `bundle/ship-gen.js` (a plain script that sets `window.ShipGen`) into
your game. Types are in `bundle/ship-gen.d.ts`.

```js
import { buildShip, punch, shed, paint, project, mulberry } from "./ship-gen.mjs";

const ship = buildShip({ type: "corvette", faction: "pirates", seed: 7, scale: 2 });
// ship.img is her picture (w x h RGBA): put it on a canvas however you like
const rnd = mulberry(1);
punch(ship, 120, 60, 4, 3, rnd);   // a round at (120, 60)
shed(ship);                        // anything cut loose breaks away
paint(ship, 0, 0, ship.w, ship.h); // or just the ship.dirty rectangle
const view = project(ship, 30);    // her seen 30 degrees off the nose: { W, h, data }
```

Options for `buildShip`:

| Option | Meaning |
|---|---|
| `type` | one of the 15 types, or a type object of your own (any extra fields ride along as `ship.type`) |
| `cockpit` | `cockpit1`, `cockpit6`, `cockpit4` or `cockpit5`: that cockpit's own ship |
| `faction` | `settlers`, `corp`, `pirates`, `cult`, `nomads`, `independent` (`merc` works too) |
| `livery` | paint over a faction's lines: `police` is Corp hulls in white and blue. The cutter and the interceptor wear it unasked; `null` takes it off |
| `seed` | the same seed builds the same ship |
| `scale` | 1 is 7.8 px a metre; 2 is twice that with the detail still one pixel fine |
| `dither` | stipple the shading (off by default: flat steps) |
| `tough` | extra hit points, 0 to 2 |
| `gear` | landing legs, for a ship standing on a floor; `ship.foot` is where her feet are |

The ship carries her rooms (`ship.rooms`: bridge, reactor, engine, weapons, fuel, cargo, crew, each with its air,
fire and damage), her guns (`ship.turrets`), her glass (`ship.glass`) and her door (`ship.hatch`).
`tickRooms(ship, dt, rnd)` runs air, fire and power; `canMove` and `canFire` say what still works.

## One list with the other kits

The factions, the ship types, the four cockpit ships and the rooms are not this kit's own invention: they come from
the MultiPirates universe: one small list, kept in a private repo, that the cockpit, avatar and ship kits all
carry a copy of (`src/universe.mjs`, stamped in `src/UNIVERSE-VERSION`). A test holds every table here to it, so a
corvette is the same 27 m Corp warship in every kit and every game.

Each type knows what the list says of her: `TYPES.corvette.role` (`trade`, `war` or `law`), `.maker`,
`.field` (who flies her). `FACTIONS.pirates.colour` is the one colour that side is known by. The list itself is
exported too: `UNIVERSE`, `PLACES`, `SHIP_IDS`, `shipOf("FF-37")`, `factionId("merc")`, `whereIs("hangar")`.

## Rules it keeps

- **Determinism.** No `Math.random`, no clock: the seed and the calls you make decide every pixel.
- **Real scale.** At scale 1 a metre is 7.8 px, and every cockpit's glass is the same 35 px, so a shuttle is 62 px
  long and a cruiser 328.
- **Arrays only.** No DOM and no canvas in `src/`: build and fight ships on a server if you like.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). MIT licensed.
