# ship-gen

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**A pixel art procedural generator for spaceships you can shoot apart, pixel by pixel.** Fifteen ship types in six factions' styles, the vehicles on the street below them and a 275 m carrier: every one is plating over furnished rooms over a frame, hand-crafted pixel by pixel and drawn by code from a seed. One file, no dependencies.

![A pirate corvette under fire: rounds wear her plating off, break the rooms behind it and chew the frame, and pieces drift away](docs/shot.gif)

**[Try it in your browser](https://radvangames.com/tools/ship-gen/lab?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme)**: the ship-gen lab, no install. Pick a ship, shoot her apart, take her plating off, turn her.

**Use it**: copy [`bundle/ship-gen.mjs`](bundle/ship-gen.mjs) into your game. Nothing to install, MIT.

```js
import { buildShip } from "./ship-gen.mjs";
const ship = buildShip({ type: "corvette", faction: "pirates", seed: 7 }); // ship.img is her picture: ship.w x ship.h, RGBA
```

[![Watch the film: a destroyer is blown apart, runs backwards until she is whole, opens up to her rooms and her frame, then ship after ship by seed and a 275 m carrier](docs/video.jpg)](https://youtu.be/lOZFtfZrLOY)

Every frame of that film is drawn by the kit itself.

One of my open-source pixel art kits: [cockpit-gen](https://github.com/pradvan/cockpit-gen) draws the cockpits these ships are flown from, [avatar-gen](https://github.com/pradvan/avatar-gen) the people who fly them and [item-gen](https://github.com/pradvan/item-gen) the guns and gear they carry. All of them are on [radvangames.com/tools](https://radvangames.com/tools?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme). Or [play the games made with it](#games-made-with-ship-gen).

## What it draws

**Ships.** Fifteen types from an 8 m shuttle to a 42 m cruiser, at one real scale (7.8 pixels a metre), in six factions' lines and paint. The same seed builds the same ship.

![The yard: every type in turn, from the shuttle to the cruiser](docs/yard.gif)

![Fifteen types](docs/types.png)

**Their insides.** Take the plating off and every room is a lit scene: a reactor, bunks and lockers, crates, a bridge with its screens. The seed furnishes them, so two corvettes are not the same inside.

![A destroyer's plating slides off from the nose back and her rooms are lit inside](docs/inside.gif)

![One corvette whole, then with her plating off at three seeds: the same rooms, furnished another way each time](docs/inside.png)

**A deck plan of her own.** One number moves her rooms about, and what stands on the hull above them moves too: her guns, her mast, her deckhouse and her windows. Two frigates are not the same ship in other paint.

![Six frigates of one type, then the same six with their plating off: six deck plans](docs/plans.gif)

**Damage, pixel by pixel.** A round wears the plating off, then breaks the room behind it, then chews the frame. Rooms lose their air and burn, and anything cut loose breaks away as a piece of its own.

![A frigate taken apart by heavy fire from both sides](docs/apart.gif)

![Every type, holed](docs/damage.png)

**Glass from plain to bulletproof.** Her cockpit glass is as strong from outside as it is from the pilot's seat. The same slugs that break up plain and laminated glass only scar bulletproof.

![A gunship's nose in plain, laminated, armoured and bulletproof glass under the same slugs](docs/grades.gif)

**Ground vehicles.** A buggy, a ground car and a van, on wheels or on hover pads, beside the four that fly.

![The list's seven vehicles in three paints: the buggy, the ground car and the van, then the hardtop, the shuttle, the courier and the hauler](docs/vehicles.png)

**A carrier, true size.** HSC-07, the 275 m drop carrier you walk in Hardstep: 2,145 pixels long, four levels, 25 rooms and five lifts.

![HSC-07, the drop carrier: all of her whole, with her plating off, and a stretch of her inside at true size](docs/carrier.png)

## Quick start

This runs as it is in Node 20 or later (`node quick.mjs` from a clone), and in a browser. Building and hitting a ship needs no canvas.

```js
import { buildShip, land, stepDamage, hullLeft, peel, project, ROUNDS, mulberry } from "./bundle/ship-gen.mjs";

const ship = buildShip({ type: "corvette", faction: "pirates", seed: 7 });
console.log(ship.w, ship.h, ship.rooms.filter(Boolean).map((r) => r.type).join(" ")); // 211 96, and her eleven rooms

const rnd = mulberry(1);                                         // your own seeded dice
for (let i = 1; i <= 5; i++) land(ship, ROUNDS.missile[2], (ship.w * i) / 6, ship.h / 2, rnd); // five Mk III missiles along her
for (let t = 0; t < 30; t++) stepDamage(ship, 0.1, rnd);         // three seconds aboard: fire, air, rooms that blow
console.log(Math.round(hullLeft(ship) * 100) + "% of her left");

peel(ship, 1);                                                   // her plating off the picture: the rooms inside
const view = project(ship, 30);                                  // her seen 30 degrees off the nose: { W, h, data }
```

To see her, put `ship.img` on a canvas: `ctx.putImageData(new ImageData(ship.img, ship.w, ship.h), 0, 0)`.

## Try it

Play with it online in the [ship-gen lab](https://radvangames.com/tools/ship-gen/lab?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme), or run it yourself:

```
git clone https://github.com/pradvan/ship-gen.git
cd ship-gen
```

Open `playground.html` straight from disk, nothing to install. It is the lab: every ship as a picture on the left, the stage in the middle, and tabs on the right for damage, her rooms and guns, her build and export.

![The ship-gen lab: a pirate corvette on the stage with her plating off, missiles going off inside her, her rooms and guns listed beside her](docs/lab.jpg)

- **Shoot her.** Pick a weapon, click her to fire, hold to keep firing, drag the beam to cut. Rooms blow, guns die, fires burn, air jets out, the reactor breaches, pieces tumble away.
- **Look inside.** Show over the stage takes her plating off, then her rooms, down to the frame.
- **Lay her out another way.** The Build tab gives her another deck plan at a press (or press P), and another grade of glass.
- **Turn her** with the slider, holes and all.
- **Walk the carrier.** A ship longer than the stage is seen through a camera: the wheel, the arrow keys or a click on her map move it along her.
- **Line up the traffic.** With a ground vehicle on the stage, a strip under it shows all three in every view and wear, and Night shows what the glow layer lights.
- **Take her with you.** The Export tab gives you the `buildShip` call for the ship on the stage, a link to her, and her picture as a PNG.

To change the kit and run its tests:

```
npm install          # node-canvas for the sheets, esbuild for the bundle
npm test             # builds the bundle, then the tests
```

## Use it in a game

Copy `bundle/ship-gen.mjs` (an ES module) or `bundle/ship-gen.js` (a plain script that sets `window.ShipGen`) into your game. Types are in `bundle/ship-gen.d.ts`. A game takes a copy, never a dependency: read the [changelog](CHANGELOG.md) entry for the version you copy.

### Build a ship

```js
import { buildShip, canMove, canFire } from "./ship-gen.mjs";

const ship = buildShip({ type: "freighter", faction: "settlers", seed: 12, scale: 2 });
const frigate = buildShip({ cockpit: "cockpit4" });           // the FF-37, the ship that cockpit belongs to
const parked = buildShip({ type: "shuttle", gear: true });    // on her landing legs: ship.foot is where her feet are
console.log(canMove(ship), ship.turrets.filter((t) => canFire(ship, t)).length);
```

| Option | Meaning |
|---|---|
| `type` | one of the 15 types, or a type object of your own (any extra fields ride along as `ship.type`) |
| `cockpit` | `cockpit1`, `cockpit6`, `cockpit4` or `cockpit5`: that cockpit's own ship. `car` is the space car |
| `faction` | `settlers`, `corp`, `pirates`, `cult`, `nomads`, `independent` (`merc` works too) |
| `livery` | paint over a faction's lines: `police` is Corp hulls in white and blue. The cutter and the interceptor wear it unasked; `null` takes it off |
| `seed` | the same seed builds the same ship |
| `address` | a place on the shared list: her seed is the address's, so she is the same ship in every kit and game |
| `scale` | 1 is 7.8 px a metre; 2 is twice that with the detail still one pixel fine |
| `dither` | stipple the shading (off by default: flat steps) |
| `tough` | extra hit points, 0 to 2 |
| `gear` | landing legs, for a ship standing on a floor |

The ship carries her picture (`ship.img`), her rooms (`ship.rooms`: bridge, reactor, engine, weapons, fuel, cargo, crew, each with its air, fire and damage; ids start at 1, so `ship.rooms[0]` is empty), her guns (`ship.turrets`), her glass (`ship.glass`) and her door (`ship.hatch`).

**Factions.** A faction decides her lines (rounded, or straight and chamfered), her door and her paint: settlers fly round hulls with plug doors, the corp straight ones with blast doors, pirates iris hatches, independents double doors. A livery paints over a faction's lines.

![One corvette in every faction's lines and paint, then the police livery](docs/factions.gif)

![Three types in all six factions](docs/factions.png)

**Glass.** Her cockpit glass is her type's, whoever flies her: each of the fifteen types has a cockpit of her own in [cockpit-gen](https://github.com/pradvan/cockpit-gen), and her canopy here is cut from the same window shapes, pane for pane. The tug shows her arches and the cruiser her bridge in three rows. The four cockpit ships and the carrier wear their own windows the same way.

How strong that glass is depends on the ship, from the shuttle's `plain` through `laminated` and `armoured` to the gunship's `bulletproof`, which no slug gets through: it takes beams and warheads. Worn glass turns white with cracks before it goes. `glassState(ship)` says how her canopy stands (whole, cracked, crazed, gone), and `buildShip({ type, grade: "bulletproof" })` fits another grade.

![A gunship's canopy in each grade of glass: whole, after four slugs, after fourteen, and cut by a beam](docs/glass.png)

**The cockpit ships, and a car.** The PC-17 patrol craft, PG-27 patrol gunboat, DE-32 destroyer escort and FF-37 frigate (the type's letters and her length in metres), each in her own colours, with the glass you see from inside her cockpit and the door you board her by. And the HC-5 hardtop cruiser, 5.4 m, the one that is not a ship: a fifties hardtop with fins, a two-tone roof, wrap-round glass and a chrome spear. No guns.

![The four cockpit ships and the space car in turn](docs/hulls.gif)

![The four cockpit ships](docs/cockpits.png)

![The space car, at scale 1 and 2](docs/car.png)

### Shoot her

Two layers. The pixels: `punch` (a hole), `blast` (a crater and shrapnel), `strip` (a cutter), `shed` (what is cut free comes away), `tickRooms` (air, fire, power). And the rule book on top of them, the one [MultiPirates](https://multipirates.com/canopy-down?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme), the game you travel the universe in, fights by, so a ship comes apart the same way wherever she is used:

| Call | What it does |
|---|---|
| `land(ship, round, x, y, rnd, out)` | one round arrives, all of it: the hull, the guns near it, a fire inside. `round` is a row of `ROUNDS` or `HITS` |
| `stepDamage(ship, dt, rnd, out)` | time aboard, about ten times a second: fire and air, rooms that die blow and take their guns, a dead reactor breaches 1.5 s on, pieces come away. Returns what happened |
| `strike(ship, kind, x, y, round, rnd, out)` | the hull only: a `slug` glances off plating as thick as its punch (and weakens it), a `beam` cuts, a `missile` craters |
| `hitTurrets`, `ignite`, `blowRoom`, `breach` | the single rules, if you run your own clock |
| `hullLeft(ship)`, `destroyed(ship)` | how much of her is left; destroyed under 40%, or once her reactor has gone |
| `paint(ship, x0, y0, x1, y1)` | redraw her picture after a hit: all of her, or just the `ship.dirty` rectangle |

`ROUNDS` is a ship's own weapons by mark (`ROUNDS.gun[0]` is a Mk I gun; `beam`, `missile`). `HITS` is what lands on a hull you sit in, by [cockpit-gen](https://github.com/pradvan/cockpit-gen)'s hit types (`bullet`, `laser`, `missile`, `collision`, `thunk`, `chip`, `scrape`), so the cockpit and the hull outside take the same round. `BLOW` is how big a blast each room leaves. Sizes are ship pixels at scale 1; a ship built at scale 2 takes them doubled. `out` collects `[x, y, r, g, b, ...]` of the pieces knocked off, for your debris.

A hole is not only a picture: a breached room loses its air, a fire spreads, and a ship with no engine room left does not move.

### Show the damage

`createFx()` is the picture of all that, the effects that game draws round a ship: sparks, debris in her own colours, flame and smoke out of her holes, air jetting from a holed room, fireballs by what blew (the explosion kit is a copy of cockpit-gen's), shock rings, the white-out of a reactor, pieces tumbling away, her engine flames, her guns on their mounts, and your own rounds: a tracer, a missile on its smoke, a beam. It needs a canvas; nothing else in the kit does.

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

One scene pixel is one ship pixel: draw the scene small and scale it up with smoothing off, as the lab does. For a beam, call `fx.beam(x, y)` while it burns and `land` it every other step along the line it moved. `fx.calls` is the call-outs alive now (`FUEL BLOWN`, `REACTOR BREACH`), for you to letter in your own type.

### Take her plating off

`peel(ship, 1)` leaves her plating out of the picture, so you see her rooms; `peel(ship, 2)` leaves the rooms out too, down to the frame; `peel(ship, 0)` puts her back. Only the picture changes: she takes hits the same.

With the plating and rooms gone you see what holds her together: web ribs with knees, deck beams with lightening holes, a truss of braces, bulkheads with access holes, pipe runs and a keel, tinted with her faction's hull colours.

![The plating comes off from the nose back, then the rooms, and the frame is left](docs/frame.gif)

![Two ships cut away](docs/frame.png)

### Turn her

Broadside is the side picture. `project(ship, angle)` draws her at any angle in the flat plane, slice by slice from the same pixels, so what you see is what you hit, holes and all.

![A holed destroyer escort turning through every angle](docs/turn.gif)

![Turning](docs/aspects.png)

### Ground vehicles

```js
import { buildVehicle, glowImage } from "./ship-gen.mjs";

const van = buildVehicle("van", { seed: 7, tech: 2 });                  // "buggy", "groundcar", "van": wheels at tech 1, hover pads at 2 and 3
const above = buildVehicle("van", { seed: 7, tech: 2, view: "top" });   // "side" (the default), "top", "front", "back"
const wreck = buildVehicle("buggy", { seed: 7, wear: 2 });              // 0 clean (the default), 1 worn, 2 wrecked
const lit = glowImage(van);   // { w, h, img }: only her lit lamps and pads, the rest clear, to draw over a night scene
```

A buggy (2.9 m), a ground car (3.6 m) and a van (4.4 m), in one of eight civil paints by seed or a paint of your own. A vehicle is a ship like any other: the same layers, the same damage.

![The buggy, the ground car and the van from the side, the top, the front and the back: on wheels and on pads, clean, worn, wrecked, and by night with only their glow layer lit](docs/traffic.png)

**Views.** A view from above is as long as her side and `GROUND[id].wide` metres across; a view from an end is that wide and as tall as her side, and stands on the same row (`ship.foot`). The side view is the full ship (rooms, frame, `project`). The other three are a ship of one room and one layer of plating: `paint`, `punch`, `strip`, `shed`, `cool`, `tickRooms` and `small` take them as they take any ship; they are not turned and have no inside to peel to.

**Wear** is drawn into her own layers, so it is damage like any other: dirt and soot are scorch, a missing panel is plating gone, and a wreck has no power and cannot move. `ship.wear` says which she was built at. A wreck on wheels sits one pixel lower: stand her on `ship.foot`, not on the bottom of her picture.

**The glow layer.** `ship.glow` is one byte a pixel, the size of her picture: `0` dark, `1` a headlamp, `2` a tail lamp, `3` a hover pad's light (`GLOW.head`, `GLOW.tail`, `GLOW.pad`). The lamps are in her picture already; the layer says where they are, so a night scene can dim her picture and draw the lit pixels at full strength. `glowImage(ship)` is that layer as a picture, and leaves out a lamp that was shot off or has no power. It works on any ship: one without a glow layer gives her lit windows, her engines and her mast lamp. `ship.wheels` is what she stands on: `[{ x, y, r, pad }]`.

### The carrier

```js
import { buildCapital, modelOf } from "./ship-gen.mjs";

const carrier = buildCapital("kestrel", { seed: 7 }); // a ship like any other: peel, land, stepDamage, shed, project
const plan = modelOf(carrier);                         // her levels, rooms and lifts by the shared list's own ids
```

HSC-07 is drawn starboard side on at the kit's 7.8 px a metre, so a game or the lab moves a camera along her. Her island, stack and bridge glass stand on her roof, her main battery on her middle line, three airlock mouths in her square face under the bow, four drives aft. With her plating off she is four levels (bridge, crew deck, hangar deck, supply deck), each room dressed as what it is: walkers in their bays in the hangar, a mess, a medbay, berths, a market, a magazine, a sim room with its drone pods, and her lifts as shafts that join the decks they stop at.

She builds in about two seconds and takes two million pixels, so build her once and keep her. A hit costs what it costs on any ship; a turned view of her (`project`) takes a third of a second to a second, so turn her once for an angle, not once a frame.

### Models, addresses and the small picture

```js
import { buildShip, modelOf, small } from "./ship-gen.mjs";

const hers = buildShip({ type: "corvette", address: "lantern/lane/freeport/hangar/corvette" }); // her seed is the address's
const plan = modelOf(hers);   // decks, rooms in metres, links, a lift: no pixels, for a game that draws her another way
const far = small(hers, 3);   // her picture three times smaller, lit pixels kept, for traffic far off
```

A ship is a stack of decks, and a deck a row of modules. `layout` moves them, and her outside follows:

```js
const sister = buildShip({ type: "frigate", layout: 7 });          // the same type, another plan, another silhouette
const hers = buildShip({ type: "frigate", address: "ochre/dust/ship", layout: "seed" }); // the plan her address gives her
```

An address is the shared list's way of naming a place and a thing in it; the same address gives the same seed in every kit and game. A model is a plain description of the same ship, so a game that draws decks from above or in voxels lays out what the side picture shows.

## One list with the other kits

The factions, the ship types, the four cockpit ships, the vehicles, the carrier and the rooms are not this kit's own invention: they come from the MultiPirates universe, one small list, kept in a private repo, that the cockpit, avatar and ship kits all carry a copy of (`src/universe.mjs`, stamped in `src/UNIVERSE-VERSION`). A test holds every table here to it, so a corvette is the same 27 m Corp warship in every kit and every game.

Each type knows what the list says of her: `TYPES.corvette.role` (`trade`, `war` or `law`), `.maker`, `.field` (who flies her). `FACTIONS.pirates.colour` is the one colour that side is known by. The list itself is exported too: `UNIVERSE`, `PLACES`, `SHIP_IDS`, `shipOf("FF-37")`, `factionId("merc")`, `whereIs("hangar")`.

## Rules it keeps

- **Determinism.** No `Math.random`, no clock: the seed and the calls you make decide every pixel.
- **Real scale.** At scale 1 a metre is 7.8 px, and every cockpit's glass is cut in one frame, so a shuttle is 62 px long, a cruiser 328 and the carrier 2,145.
- **Arrays only.** No DOM and no canvas in `src/` but for `createFx`: build and fight ships on a server if you like.

## How the art is made

Nothing here is a sprite sheet. Every hull shape, palette and rule is hand-crafted, pixel by pixel; the code only draws from them.

- `src/ship.js` builds each ship from her type (size, rooms, guns, silhouette) in her faction's style (lines, glass, door, paint) as three layers of pixels: plating over the walls and machinery of each room over the frame. A fixed palette per faction in flat steps of shade (`dither: true` for a stipple), light from the top left.
- `src/inside.js` dresses every room, a small ship's and the carrier's.
- `src/damage.js` is the rule book and `src/fx.js` what it looks like.
- `src/view.js` turns her in the flat plane from the same pixels you shoot.
- `src/cockpits.js` holds the four cockpit ships (the space car's hull is in `HULLS`, as `hardtop`), `src/vehicle.js` the ground vehicles, and `src/capital.js` lays the carrier out by hand from her numbers.
- `src/universe.mjs` is a copy of the shared list and is not edited here.

Every picture on this page is drawn by the code from those hand-made rules: `npm run showcase` draws them again, and `node scripts/film.mjs video <dir>` renders the same scenes as videos.

## Games made with ship-gen

These are my own games, and every one runs on this kit. Play one to see what it does in a real game.

| Game | What ship-gen does in it | Play |
|---|---|---|
| **[MultiPirates](https://multipirates.com/canopy-down?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme)** | The ships you meet and shoot apart, and the carrier | Free, in the browser |
| **[Deckfire](https://multipirates.com/deckfire/about?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme)** | The ships whose decks you fight on | Free, in the browser |
| **[Long Haul](https://multipirates.com/long-haul?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme)** | The ships you meet out there, turned into solid hulls | Coming |

More games of mine: [Scrapship](https://multipirates.com/scrapship?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme) (a multiplayer space battle), [Tidewar](https://multipirates.com/tidewar/about?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme) (a multiplayer strategy game: take the map), [Hardstep](https://radvangames.com/hardstep?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme) (a mech arena), [Crush Depth: Unknown](https://radvangames.com/crush-depth?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme) (a WW2 submarine career from inside the boat) and [Landfall](https://multipirates.com/landfall?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme) (a strategy game of squads and islands, coming). All of them are on [radvangames.com/games](https://radvangames.com/games?utm_source=github&utm_medium=referral&utm_campaign=ship-gen-readme).

## Why this exists

These ships started as the enemies in a side-on space fight I was building. The builder grew a hull model, rooms, a frame you see through the holes, cockpit glass that matches the cockpit you sit in, and a door you could board by. I make it myself, and Claude helps me build it faster. Several of my games want the same ships, so here it is on its own. Use it, take it apart, tell me what is missing.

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
