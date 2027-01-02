# Changelog

What changed in ship-gen, newest first. A game takes a copy of `bundle/` (never a dependency): read the entry for the
version you copy before you swap it in.

## 0.12.2 (2027-01-01)

- The explosions (`src/blast.js`) now come straight from the effects kit all my games share, and no longer by way of cockpit-gen.
  Ships and pictures are as they were.

## 0.12.1 (2026-12-30)

- The shared list at version 23 (five more worlds, one for each side that has a home). Ships and pictures are as they were.

## 0.12.0 (2026-12-28)

- **Cockpit glass has a grade**: `plain`, `laminated`, `armoured` or `bulletproof` (the shared list, version 21), the same as her
  cockpit has inside (cockpit-gen 0.6.0). Every pane used to be one point thick; it is now as thick as its grade, 1, 2, 4 or 8. No
  slug wears bulletproof glass, it leaves a scar; beams, warheads and collisions do. `ship.glass.grade` says which she has, and
  `buildShip({ grade })` asks for another.
- **Worn glass looks like glass**: it turns white with cracks before it goes, where worn plating darkens.
- `glassState(ship)`: grade, stage (0 whole, 1 cracked, 2 crazed, 3 gone), the share left and the share shot out. `paneStage()`
  the same for one pixel.
- A type of your own is laminated unless you pass `grade` or give the type one. A `Round` may say `ram: true`: something she
  runs into, not a bullet.
- Hulls, rooms, guns, layouts and models are as they were, and so is every picture of an undamaged ship.
- To keep the glass of 0.11, pass `grade: "plain"`.

## 0.11.0 (2026-12-28)

- **Every ship has a number of decks, and the shared list says it.** `UNIVERSE.SHIP_TYPES[id].decks` and
  `UNIVERSE.COCKPITS[id].decks` (list version 20): one for the small ships, two from the freighter up, three for the
  frigate and the cruiser, which were drawn with two. A built ship carries them as `ship.decks`, and each room its `deck`.
- **Layouts: `buildShip({ layout })`.** 0, the default, is the type's own plan. Any other whole number is another ship of
  the type: her modules change places along a deck and between decks, and what they put on her outside goes with them, her
  guns, her deckhouse, her mast, her belly blocks and her windows. `"seed"` takes the layout her seed or her address
  gives. `layoutOf`, `modulesOf` and `layoutFrom` give the plan without building her.
- **A module shows on the plating.** A reactor's radiator, a fuel tank's caps, a cargo door and a magazine's loading hatch are
  drawn where the module stands, in her own paint.
- **Every gun stands on a weapons module.** Some stood over another room before: those guns have moved. The PC-17 and the
  PG-27, which had none, have a small one, cut out of their crew space.
- **`modelOf` gives her true plan from above**: `size.beam`, and for each level how tall it is and its `outline`, half
  her width every half metre (`OUTLINE_STEP`), measured on the solid she is drawn from. Also `layout` and `bridge` (where
  her glass runs and how many panes). Her lift now stands clear of every bulkhead it passes.
- Pictures and rooms change: a saved ship with holes in it from 0.10 does not carry over.

## 0.10.0 (2026-12-26)

- **Every ship's cockpit glass is cut from cockpit-gen's new windows.** `CUTS` keeps its shape and its keys; the
  panes in it are the ones her pilot sees (cockpit-gen 0.5.0). A game with an older cockpit-gen
  beside these ships sees the older windows inside: take both.
- **PC-17, DE-32, FF-37, PG-27 and the carrier wear their own windows** in place of their faction's kind of glass: the new
  `COCKPIT_CUTS`, by cockpit id. Their pictures change round the glass; hulls, rooms, guns and damage are as they were.

## 0.9.1 (2026-12-24)

- **The shared list at version 18: doors between places and the carrier's round.** `src/universe.mjs` is the new
  copy, and the bundles carry it. The list now holds the doors between places (`UNIVERSE.DOORWAYS`, `UNIVERSE.VIEWS`),
  and the carrier Kestrel is a place of her own, of kind `ship`, that sails a round between the worlds. The typings
  know the new kind. Nothing a ship is built from changed: every ship, vehicle and the carrier are the same pixels
  as in 0.9.0.

## 0.9.0 (2026-12-23)

- **The buggy and the ground car are redrawn.** The buggy is a tall cab on big tyres with a flat hood and a bar
  across her nose; the ground car is a long low saloon with a boot, raked screens and chrome at both ends. Each has
  cabin glass with a seat back showing through it, an arch over each wheel, and a lamp at nose and tail, in every
  paint, at both scales, on wheels and on pads. Their pictures and sizes change (the buggy is 23 x 16 px at scale 1,
  the ground car 28 x 15), and so do their models (`modelOf`): the cab is a longer share of each. The van keeps her
  picture but for four lamp pixels.
- **Vehicle views: `buildVehicle(id, { view })`.** `"top"`, `"front"` and `"back"` for the three ground vehicles,
  beside `"side"` (the default, as before): the same seed and paint, as long from above as from the side, as tall
  from an end, and `GROUND[id].wide` metres across. A view is a ship of one room and one layer of plating, so it is
  painted, hit and shed like any other; it is not turned. `VEHICLE_VIEWS` lists the four.
- **Wear: `buildVehicle(id, { wear })`.** `0` clean (the default), `1` worn (road dirt, dents, rust, an off-colour
  panel), `2` wrecked (soot, panels gone, glass smashed, lamps out, no power, flat tyres or dead pads), in every
  view, drawn into her own layers. `WEAR` names the three.
- **A glow layer.** A ground vehicle carries `ship.glow`: a byte a pixel, `1` a headlamp, `2` a tail lamp, `3` a
  pad's light (`GLOW`). `glowImage(ship)` is the lit pixels alone as a picture, for a night scene; on any other
  ship it gives her lit windows, engines and mast lamp.
- **What is built on a ship is drawn with more care**, each piece seeded. Engine bells are hooped, ribbed or
  petalled, with a bolted collar, a lip browned by heat and a hot throat that is lit under power (the pods' bells
  too). Pods get an intake in a ring, louvres, rivets and a band or pinstripes. Masts come in four kinds (two yards,
  a receiver cup, a pair of whips, a lattice) with lit tips. Cargo boxes are strapped, with a casting at each corner
  and a stencilled number. Every ship's picture changes where she has these, the space car's bell included. Her
  hull's outline, her rooms, her hit points and where her guns stand do not; a mast's own outline differs by a few
  pixels, so `ship.solid0` can differ by as many.
- Also on a vehicle: `ship.wheels` (what she stands on), `ship.foot` (the row she stands on), `ship.view`,
  `ship.wear`. `GROUND` gains `wide`, `axle`, `head`, `tail` and, for the two redrawn, their own glass.
- **The lab** has a Traffic strip when a ground vehicle is on the stage: all three in every view and wear, a click
  to put one on the stage, view and wear as controls, and Night to see the glow layer.
- `scripts/sheet.mjs` draws `vehicles` and `traffic` sheets. The carrier's picture is unchanged.

## 0.8.0 (2026-12-23)

- **A capital ship: `buildCapital("kestrel", { seed, address, tough })`.** HSC-07, the 275 m drop carrier of
  Hardstep, is a hull of her own, drawn true size: 2,145 px long and 922 tall at scale 1 (the only scale she is built
  at), starboard side on. A long slab hull with deck 1 run out to a pointed bow, the island with the bridge's glass
  box and the stack on her roof, three twin turrets on her middle line, AA tubs, missile cells, three airlock mouths
  in her square face, four drives aft, her number on her flank. A ship like any other: the same layers, `peel`,
  `land`, `stepDamage`, `shed`, `project`, `small`.
- **Her inside is the shared list's.** Four levels (bridge, crew deck, hangar deck, supply deck) and the 25 rooms of
  `CAPITALS.kestrel`, each on its level and placed along her in the order you meet them aboard. A room carries
  `key` (its id in the list), `kind` (its `BIG_ROOMS` kind), `level`, and `type`: the small-ship room it counts
  as, which the damage rules go by (engineering is her reactor, the magazine works her guns). Her five lifts are
  shafts through every deck they pass (`ship.lifts`), each with its car and a lit door at every stop.
- **`src/inside.js` dresses a big ship's rooms.** A look for every `BIG_ROOMS` kind: a hangar of walkers in their
  bays under a crane, a recovery well, a mess, a medbay, berths, quarters, heads, a market of stalls, a sim room of
  drone pods, a lounge with its window on a planet, a war room round its table, a firing range, a workshop, a hold of
  stacked boxes, corridors, airlocks, lift shafts. A room as tall as her decks is cut into floors, each dressed with
  its own dice. A small ship's seven rooms are dressed exactly as before.
- **`modelOf(carrier)`** is her model by the list's own ids: her levels, her rooms in metres, her doors as links,
  her lifts with the levels they stop at, her fixtures and her mounts. It passes `checkModel`.
- **What she costs.** She builds in about two seconds. A hit and a repaint cost what they do on any ship; `stepDamage`
  looks for pieces cut loose from her twice a second, not on every step. A turned view (`project`) takes a third of
  a second to a second for her, so it is drawn once for an angle, not once a frame.
- **The lab** lists her under "And a carrier". A ship longer than the stage is seen through a camera: the wheel, the
  arrow keys, a drag with the right button or a click on her map move it along her.
- Also exported: `CAPITAL_HULLS` (where each room, shaft, drive and mount stands, in her own units). Every other
  ship's picture is unchanged.

## 0.7.0 (2026-12-23)

- **Ground vehicles.** `buildVehicle(id, { seed, tech, paint })` builds what the shared list calls a vehicle: a
  buggy, a ground car and a van, on wheels at tech 1 and on hover pads at 2 and 3, in one of eight civil paints by
  seed. The flying ones on that list (the hardtop, the shuttle, the courier, the hauler) come back as the ships they
  are. A vehicle is a ship like any other: the same layers, the same damage.
- **A ship as a model.** `modelOf(ship)` is a plain description with no pixels: her decks, her rooms in metres, which
  rooms join, and a lift where she has more than one deck. A game that draws decks from above or in voxels lays out
  the same ship the side picture shows. The shared list's `checkModel` says whether one is sound.
- **A seed from an address.** `buildShip({ address })` and `buildVehicle(id, { address })` take the seed of an
  address of the shared list (`seedOf`), so a ship that stands somewhere is the same ship in every game.
- **The small picture.** `small(ship, n)` is her picture n times smaller with her lit pixels kept, for traffic far
  off.
- The shared list at version 15 (the index: addresses, seeds, vehicles, buildings, fixtures).
- The lab lists the ground vehicles under "On the ground".

## 0.6.0 (2026-12-23)

- **Her inside is drawn as rooms you could stand in** (`src/inside.js`). With her plating off, each room is a small
  lit scene: a panelled wall with a dado, lamps that throw a stippled pool of light, bulkheads with doorways, and
  what the room is for standing on its deck. Bunks with their blankets, lockers and a mess table; bridge stations, a
  captain's chair and a chart on the wall; shells, missiles or beam cells by the guns she mounts; crates and drums;
  fuel in standing tanks, lying tanks or spheres; a reactor as a ringed core, a column of plasma or a pair; turbines
  or one drive block.
- **Seeded, room by room.** Every room rolls its own dice from the ship's seed, so the same seed furnishes the same
  ship at either scale and another seed furnishes another.
- **Her frame** takes a little of her paint as primer, and gains rivets up the ribs, a stringer along tall bays and
  crossed braces with a plate where they meet.
- **Her guns** (`createFx`) sit in a housing on a barbette with a ready lamp, and each kind is its own weapon: a
  twin cannon with muzzle brakes, a beam emitter with a lit lens, a box of missile tubes.
- Pictures of a ship with plating off or shot open change. Her outside, her rooms and her hit points do not.

## 0.5.0 (2026-12-23)

- **Look inside her: `peel(ship, level)`.** 1 leaves her plating out of the picture, so you see her rooms and
  machinery; 2 leaves her rooms out too, down to the frame; 0 is as she is. Only the picture changes: she takes
  damage as before on every layer, turned views follow, and what was shot off stays off.
- The lab has it as **Show: Whole, Plates off, Frame** over the stage (key X), and it is kept in the link.

## 0.4.1 (2026-12-23)

- **Her damage keeps its depth when she turns.** Seen from an angle, a hole used to fill with the bright cut edge of
  the plating behind it, so a shot-up ship looked smeared the moment she left side on. `project()` now paints what
  shows through a hole as the dark inside of her; the scorch round it stays on her skin. A whole ship is drawn as
  before.
- **The playground is a lab now,** in the same layout as the cockpit-gen and avatar-gen labs: every ship as a picture
  on the left, the stage in the middle with her hull, guns and power, and tabs on the right for damage, her rooms and
  guns, her build (side, livery, landing gear, armour) and export (the `buildShip` call, a link to this ship, a PNG).
  Roll a ship rolls all of her: type, side, armour and seed. Keys: 1 2 3 weapon, M mark, R repair, N new ship, B breach, F fire.

## 0.4.0 (2026-12-23)

- **What damage looks like is in the kit too: `createFx()`.** Canopy Down's effects, ported from its renderer
  (`src/fx.js`): sparks, debris, flame and smoke out of her holes, tanks that bleed, air jets and her crew going out
  with the air, fireballs by what blew, shock rings and rays, the reactor's white-out, lightning as her power goes,
  pieces tumbling away, engine flames, her guns on their mounts, and your own rounds (tracer, missile on its smoke,
  beam). The fireballs are a copy of cockpit-gen's explosion kit (`src/blast.js`, at e0b8f7b). Also exported:
  `roomBlast`, `endOf`, `cookOff`, `ROOM_BLAST`.
- **The playground is drawn by it,** on the game's own clock: 60 steps a second, a gun every 14, the beam every
  other step. The beam now lands along the whole line it was dragged since its last step, so it cuts a clean line
  however fast the pointer moves. It opens at scale 1, the size the game draws a ship at.
- `stepDamage` returns `{ what: "destroyed", by: "reactor" | "hull" }` once, when she is past saving (and sets
  `ship.lost`), and lets a gun that was hit find its aim again (`turret.stun` runs down). `land` returns a warhead's
  radius as `R`.

## 0.3.0 (2026-12-23)

- **The damage rule book is in the kit.** Until now the kit had the pixels (`punch`, `blast`, `shed`, `tickRooms`)
  and each game wrote its own rules on top. The rules Canopy Down fights by are now here, in `src/damage.js`:
  `strike` (a slug glances off plating as thick as its punch, a beam cuts, a warhead craters), `hitTurrets`, `ignite`,
  `blowRoom` (a room that dies goes up by what was in it), `breach` (the reactor's end), and the two that put them
  together: `land` (one round arrives) and `stepDamage` (time aboard). Tables: `ROUNDS` (gun, beam and missile by
  mark), `HITS` (cockpit-gen's seven hit types on a hull), `BLOW`, `BOOM`, `GUN_HIT`, `FIRE_CHANCE`, `BREACH_AFTER`,
  `DESTROYED_AT`; and `hullLeft`, `destroyed`.
- **The playground shoots with them.** Pick a weapon and fire: rooms blow, guns die, fires start, the reactor
  breaches, pieces drift off. The old click (an arbitrary hole) and shift-click are gone, and so is the power
  button: her power goes when her reactor does.
- Nothing that was exported has changed, and no ship is drawn differently: a game on 0.2.0 can take this copy as is.

## 0.2.0 (2026-12-22)

- **Every ship type's cockpit glass is her own, and it is the cockpit's.** Each of the fifteen types is drawn with the
  canopy of the cockpit you sit in (cockpit-gen 0.4.0): the port half of its windows laid along her side, pane for
  pane, in one frame for the whole fleet. A type wears it whoever flies her; her faction still decides her lines, door
  and paint. **Every type looks different at her nose from 0.1.3**; nothing else of her changes, and the four cockpit
  ships and the space car are as they were.
- `CUTS` (exported) holds the cuts, a copy of cockpit-gen's `src/cuts.js`; `ship.glass.lights` says how many of her
  panes show at the scale she was built at (all of them at scale 2; at scale 1 the tanker shows 9 of her 10).
- The shared list at version 14: `SHIP_PAINT`, `TYPE_COCKPITS`, `cabinPaint` and `paintId` are exported, and a test
  holds each faction's paint here to the list's, so a ship is the same colours outside and in her cockpit.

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
