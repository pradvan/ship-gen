# ship-gen

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**A pixel art procedural generator for spaceships, side on, that come apart pixel by pixel.** Fifteen ship types in six factions' styles, the four ships the cockpits of cockpit-gen belong to and a retro space car, hand-crafted pixel by pixel and drawn by code. Every ship is plating over rooms over a frame, with air, fire and power in each room. A round wears the plating off, then breaks the room behind it, then chews the frame, and pieces cut loose break away. One file, no dependencies, no canvas needed to build or hit her.

![A pirate corvette under fire: rounds wear her plating off, break the rooms behind it and chew the frame, and pieces drift away](docs/shot.gif)

**[Try it in your browser](https://radvangames.com/tools/ship-gen/lab?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme)**: the ship-gen lab, no install. Pick a ship and a faction, shoot her apart, turn her.

One of my open-source pixel art kits: [cockpit-gen](https://github.com/pradvan/cockpit-gen) draws the cockpits these ships are flown from and [avatar-gen](https://github.com/pradvan/avatar-gen) the people who fly them. All of them are on [radvangames.com/tools](https://radvangames.com/tools?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme).

## Fifteen types

From an 8 m shuttle to a 42 m cruiser, at one real scale: a metre is 7.8 pixels, and every cockpit's glass is the same size, so a shuttle is 62 pixels long and a cruiser 328. The same seed builds the same ship.

![The yard: every type in turn, from the shuttle to the cruiser](docs/yard.gif)

![Fifteen types](docs/types.png)

## Six factions, one shipyard

A faction decides her lines (rounded or straight and chamfered), her door and her paint: settlers fly round hulls with plug doors, the corp straight ones with blast doors, pirates iris hatches, independents double doors. Her cockpit glass is her type's, whoever flies her: each of the fifteen types has a cockpit of her own in [cockpit-gen](https://github.com/pradvan/cockpit-gen), and her canopy here is cut from the same window shapes, pane for pane, so the tug shows her five arches and the cruiser her bridge in three rows. All fifteen are cut into one frame, so a small ship's canopy is small and no ship is drawn by a rule of her own. A livery paints over a faction's lines: the police fly Corp hulls in white and blue.

![One corvette in every faction's lines and paint, then the police livery](docs/factions.gif)

![Three types in all six factions](docs/factions.png)

## She comes apart pixel by pixel

Plating, then the rooms, then the frame. Every room has its air, its fire and its job (bridge, reactor, engine, weapons, fuel, cargo, crew), so a hole is not only a picture: a breached room loses its air, a fire spreads, and a ship with no engine room left does not move. Anything cut loose from the rest breaks away as a piece of its own.

![A frigate taken apart by heavy fire from both sides](docs/apart.gif)

![Every type, holed](docs/damage.png)

## The frame under the plating

With the plating and rooms gone you see what holds her together: web ribs with knees, deck beams with lightening holes, a truss of braces, bulkheads with access holes, pipe runs and a keel.

![The plating comes off from the nose back, then the rooms, and the frame is left](docs/frame.gif)

![Two ships cut away](docs/frame.png)

## Any angle

Broadside is the side picture; turn her and she is drawn slice by slice from the same pixels, so what you see is what you hit, holes and all.

![A holed destroyer escort turning through every angle](docs/turn.gif)

![Turning](docs/aspects.png)

## The cockpit ships, and a car

The PC-17 patrol craft, PG-27 patrol gunboat, DE-32 destroyer escort and FF-37 frigate (navy-style designations: the type's letters and her length in metres), each in her own colours, with the glass you see from inside her cockpit in [cockpit-gen](https://github.com/pradvan/cockpit-gen) and the door you board her by. And the HC-5 hardtop cruiser, 5.4 m, the one that is not a ship: a fifties hardtop with fins, a two-tone roof, wrap-round glass, a chrome spear and a hinged door. No guns.

![The four cockpit ships and the space car in turn](docs/hulls.gif)

![The four cockpit ships](docs/cockpits.png)

![The space car, at scale 1 and 2](docs/car.png)

## On the ground

What rolls on a street is in the kit too: a buggy (2.9 m), a ground car (3.6 m) and a van (4.4 m), on wheels at a
frontier world and on hover pads further along, in one of eight civil paints by seed or a paint of your own. Each has
cabin glass with a seat back showing through it, an arch over each wheel, and a lamp at nose and tail. The other
four on the shared list's vehicles fly, and are the ships they always were.

![The list's seven vehicles in three paints: the buggy, the ground car and the van, then the hardtop, the shuttle, the courier and the hauler](docs/vehicles.png)

The ground three are drawn from four sides (`view: "side" | "top" | "front" | "back"`), the same vehicle in the same
metres each time, for a street seen side on or a game seen from above; and at three states of wear (`wear: 0` clean,
`1` worn, `2` wrecked: panels gone, glass smashed, no lamps, flat tyres or dead pads). A glow layer marks the
lamps and the pads, so a night scene can light them.

![The buggy, the ground car and the van from the side, the top, the front and the back: on wheels and on pads, clean, worn, wrecked, and by night with only their glow layer lit](docs/traffic.png)

## A capital ship, true size

HSC-07, the 275 m drop carrier you walk in Hardstep, is a hull of her own: 2,145 px long at the kit's 7.8 px a metre,
starboard side on, so a game or the lab moves a camera along her. Her island, stack and bridge glass stand on her roof,
her main battery on her middle line, three airlock mouths in her square face under the bow, four drives aft. With her
plating off she is four levels (bridge, crew deck, hangar deck, supply deck) and the rooms of the shared list, each
dressed as what it is: walkers in their bays in the hangar, a mess, a medbay, berths, a market, a magazine, a sim room
with its drone pods, and her lifts as shafts that join the decks they stop at.

![HSC-07, the drop carrier: all of her whole, with her plating off, and a stretch of her inside at true size](docs/carrier.png)

```js
import { buildCapital, modelOf } from "./ship-gen.mjs";

const carrier = buildCapital("kestrel", { seed: 7 }); // a ship like any other: peel, land, stepDamage, shed, project
const plan = modelOf(carrier);                         // her levels, rooms and lifts by the shared list's own ids
```

She builds in about two seconds and takes two million pixels, so build her once and keep her. A hit costs what it
costs on any ship; a turned view of her (`project`) takes a third of a second to a second, so turn her once for an
angle, not once a frame.

## Why this exists

These ships started as the enemies in a side-on space fight I was building. The builder grew a hull model, rooms,
a frame you see through the holes, cockpit glass that matches the cockpit you sit in, and a door you could board by.
Every hull shape, palette and rule in it is hand-crafted, pixel by pixel; the code only draws from them. I make it
myself, and Claude helps me build it faster. Several of my games want the same ships, so here it is on its own. Use
it, take it apart, tell me what is missing.

Every picture here is drawn by the code from those hand-made rules: `npm run showcase` draws them again, and `node scripts/film.mjs video <dir>` renders the same scenes as videos.

## Try it

Play with it online in the [ship-gen lab](https://radvangames.com/tools/ship-gen/lab?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme), or run it yourself:

```
git clone https://github.com/pradvan/ship-gen.git
cd ship-gen
```

Open `playground.html` straight from disk, nothing to install. It is the lab: every ship as a picture on the left, the stage in the middle, and tabs on the right for damage, her rooms and guns, her build and export.

![The ship-gen lab: a corvette on the stage with a missile going off in her bridge, her rooms and guns listed beside her](docs/lab.jpg)

Pick a ship, a side and a weapon, click her to fire (hold to keep firing, drag the beam to cut), turn her with the slider. She takes damage by the rule book below and it is drawn by the kit's own effects: rooms blow, guns die, fires burn, air jets out, the reactor breaches, pieces tumble away. Show over the stage takes her plating off, then her rooms, down to the frame (`peel(ship, 1)` and `peel(ship, 2)` in code: only the picture changes). The Export tab gives you the `buildShip` call for the ship on the stage, a link to her, and her picture as a PNG. With a ground vehicle on the stage, a Traffic strip under it lines up all three in every view and wear: click one to put it on the stage, switch view and wear on the strip, and Night shows what the glow layer lights.

To change the kit and run its tests:

```
npm install          # node-canvas for the sheets, esbuild for the bundle
npm test             # builds the bundle, then the tests
```

## Use it in a game

Copy `bundle/ship-gen.mjs` (an ES module) or `bundle/ship-gen.js` (a plain script that sets `window.ShipGen`) into
your game. Types are in `bundle/ship-gen.d.ts`.

```js
import { buildShip, land, stepDamage, ROUNDS, paint, project, mulberry } from "./ship-gen.mjs";

const ship = buildShip({ type: "corvette", faction: "pirates", seed: 7, scale: 2 });
// ship.img is her picture (w x h RGBA): put it on a canvas however you like
const rnd = mulberry(1);
land(ship, ROUNDS.gun[0], 120, 60, rnd); // one Mk I gun round at (120, 60)
stepDamage(ship, 0.1, rnd);              // a tenth of a second aboard: fire, air, rooms that blow, pieces cut loose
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
`canMove` and `canFire` say what still works.

### Damage

Two layers. The pixels: `punch` (a hole), `blast` (a crater and shrapnel), `strip` (a cutter), `shed` (what is cut
free comes away), `tickRooms` (air, fire, power). And the rule book on top of them, the one the game Canopy Down
fights by, so a ship comes apart the same way wherever she is used:

| Call | What it does |
|---|---|
| `land(ship, round, x, y, rnd, out)` | one round arrives, all of it: the hull, the guns near it, a fire inside. `round` is a row of `ROUNDS` or `HITS` |
| `stepDamage(ship, dt, rnd, out)` | time aboard, about ten times a second: fire and air, rooms that die blow and take their guns, a dead reactor breaches 1.5 s on, pieces come away. Returns what happened |
| `strike(ship, kind, x, y, round, rnd, out)` | the hull only: a `slug` glances off plating as thick as its punch (and weakens it), a `beam` cuts, a `missile` craters |
| `hitTurrets`, `ignite`, `blowRoom`, `breach` | the single rules, if you run your own clock |
| `hullLeft(ship)`, `destroyed(ship)` | how much of her is left; destroyed under 40%, or once her reactor has gone |

`ROUNDS` is a ship's own weapons by mark (`ROUNDS.gun[0]` is a Mk I gun; `beam`, `missile`). `HITS` is what lands on
a hull you sit in, by [cockpit-gen](https://github.com/pradvan/cockpit-gen)'s hit types (`bullet`, `laser`,
`missile`, `collision`, `thunk`, `chip`, `scrape`), so the cockpit and the hull outside take the same round.
`BLOW` is how big a blast each room leaves. Sizes are ship pixels at scale 1; a ship built at scale 2 takes them
doubled. `out` collects `[x, y, r, g, b, ...]` of the pieces knocked off, for your debris.

### What it looks like

`createFx()` is the picture of all that, the effects Canopy Down draws round a ship: sparks, debris in her own
colours, flame and smoke out of her holes, tanks that bleed, air jetting from a holed room and her crew going with
it, fireballs by what blew (the explosion kit is a copy of cockpit-gen's), shock rings and rays, the white-out of a
reactor, lightning as her power goes, pieces cut off her tumbling away, her engine flames, her guns on their mounts,
and your own rounds: a tracer, a missile on its smoke, a beam. It needs a canvas; nothing else in the kit does.

```js
import { buildShip, land, stepDamage, cool, createFx, ROUNDS, mulberry } from "./ship-gen.mjs";

const ship = buildShip({ type: "corvette", seed: 7 }), rnd = mulberry(1), fx = createFx();
fx.view(400, 250, 100, 80);           // the scene is 400 x 250 pixels, her top left at (100, 80)
let n = 0;
function step() {                      // 60 times a second
  n++;
  if (n % 3 === 0) cool(ship, 16);
  if (n % 6 === 0) { const out = [], ev = stepDamage(ship, 0.1, rnd, out); fx.happened(ship, ev, out); }
  fx.step(ship);
}
function fire(x, y) {                  // a gun round: its tracer flies, then it lands
  fx.shoot("slug", x, y, () => { const out = [], q = land(ship, ROUNDS.gun[0], x, y, rnd, out); fx.landed(ship, q, x, y, out); });
}
// each frame: clear a 400 x 250 canvas, fx.draw(ctx, ship), then scale it up unsmoothed
```

One scene pixel is one ship pixel: draw the scene small and scale it up with smoothing off, as the playground does.
For a beam, call `fx.beam(x, y)` while it burns and `land` it every other step along the line it moved.
`fx.calls` is the call-outs alive now (`FUEL BLOWN`, `REACTOR BREACH`), for you to letter in your own type.

### Vehicles, models and addresses

```js
import { buildVehicle, glowImage, buildShip, modelOf, small, seedOf } from "./ship-gen.mjs";

const van = buildVehicle("van", { seed: 7, tech: 2 });        // "buggy", "groundcar", "van": wheels at tech 1, hover pads at 2 and 3
const above = buildVehicle("van", { seed: 7, tech: 2, view: "top" });   // "side" (the default), "top", "front", "back"
const wreck = buildVehicle("buggy", { seed: 7, wear: 2 });    // 0 clean (the default), 1 worn, 2 wrecked
const lit = glowImage(van);   // { w, h, img }: only her lit lamps and pads, the rest clear, to draw over a night scene
const hers = buildShip({ type: "corvette", address: "lantern/lane/freeport/hangar/corvette" }); // her seed is the address's
const plan = modelOf(hers);   // decks, rooms in metres, links, a lift: no pixels, for a game that draws her another way
const far = small(hers, 3);   // her picture three times smaller, lit pixels kept
```

A vehicle is a ship like any other: the same layers, the same damage. An address is the shared list's way of naming
a place and a thing in it; the same address gives the same seed in every kit and game.

**Views.** A view from above is as long as her side and `GROUND[id].wide` metres across; a view from an end is that
wide and as tall as her side, and stands on the same row (`ship.foot`). The side view is the full ship (rooms, frame,
`project`). The other three are a ship of one room and one layer of plating: `paint`, `punch`, `strip`, `shed`,
`cool`, `tickRooms` and `small` take them as they take any ship; they are not turned and have no inside to peel to.

**Wear** is drawn into her own layers, so it is damage like any other: dirt and soot are scorch, a missing panel is
plating gone, and a wreck has no power and cannot move. `ship.wear` says which she was built at. A wreck on wheels
sits one pixel lower: stand her on `ship.foot`, not on the bottom of her picture.

**The glow layer.** `ship.glow` is one byte a pixel, the size of her picture: `0` dark, `1` a headlamp, `2` a tail
lamp, `3` a hover pad's light (`GLOW.head`, `GLOW.tail`, `GLOW.pad`). The lamps are in her picture already; the layer
says where they are, so a night scene can dim her picture and draw the lit pixels at full strength, with a halo if
it likes. `glowImage(ship)` is that layer as a picture, and leaves out a lamp that was shot off or has no power. It
works on any ship: one without a glow layer gives her lit windows, her engines and her mast lamp. `ship.wheels` is
what she stands on: `[{ x, y, r, pad }]`.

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

## How the art is made

Nothing here is a sprite sheet. `src/ship.js` builds each ship from her type (size, rooms, guns, silhouette) in her
faction's style (lines, glass, door, paint) as three layers of pixels: plating over the walls and machinery of each
room over the frame. A fixed palette per faction in flat steps of shade (`dither: true` for a stipple), light from the top left. `src/view.js` turns
her in the flat plane from the same pixels you shoot; `src/cockpits.js` holds the four cockpit ships (the space car's hull is in `HULLS`, as `hardtop`).
`src/vehicle.js` holds the ground vehicles: their shapes, their art, their views, their wear and their glow.
`src/capital.js` lays the carrier out by hand from her numbers, and `src/inside.js` dresses every room, hers and a small ship's.
`src/universe.mjs` is a copy of the shared list and is not edited here.

## Roadmap

- More ship types, and a way to define your own.

Ideas beyond these are welcome: open an issue.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues, ideas and pull requests are all welcome.

## If you use it

It is free, for any game or app, free or paid. If ship-gen ends up in yours, I would love a shout-out and a link back: in your credits, on your game's page or in its README. Any of these is perfect:

```
Ships by ship-gen (https://github.com/pradvan/ship-gen), by Philip Radvan, Rad Van Games (https://radvangames.com)
```

The licence does not make you do it (it only asks you to keep the copyright notice), but it helps other game makers find the kit, and it helps me keep working on it.

And please show me what you make. Open an issue with a screenshot, or tag [@aiwithphil](https://x.com/aiwithphil) on X. Seeing these in other people's games is the best part of giving them away.

## Who makes this

<img src="docs/philip-radvan.jpg" width="96" height="96" alt="Philip Radvan" align="left">

I'm Philip Radvan. [Rad Van Games](https://radvangames.com/?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme) is my game studio, and [MultiPirates](https://multipirates.com/?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme) is the universe most of my games share. I make ship-gen for my own games and give it away. More about me, and how to reach me: [radvangames.com/about](https://radvangames.com/about?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme).

<br clear="left">

## Licence

[MIT](LICENSE), by Philip Radvan. Use it in anything, free or commercial; keep the copyright notice.
