# Design and economy

## The journey

![The twelve lands](lands.webp)

A throw starts on an ordinary course and travels through twelve lands. Each begins about five times further out than the last ([arcade-journey.js](../src/arcade-journey.js)), so a run keeps its place as a depth from 0 to 11 and turns that into feet for display. Throw Power speeds up the climb, and wormholes skip ahead.

Every land is a row in three tables: its light, colours and surfaces in [arcade-lands.js](../src/arcade-lands.js), what stands where in [arcade-scenery.js](../src/arcade-scenery.js), and its clouds in [arcade-clouds.js](../src/arcade-clouds.js). [Models and textures](models.md) covers how the pieces are made.

Six things can be hit: hoops, coins, bounce pads, poppers, swooshes, the occasional gem and, more rarely still, a Rainbow Fever charge. The lands are scanned and detailed, so these are the opposite: fat, glossy toys in bright colours with a dark outline ([arcade-shapes.js](../src/arcade-shapes.js)). Prints, stitching, lamps and springs are drawn in the shader ([arcade-craft.js](../src/arcade-craft.js)), so they stay crisp and cost no downloads. Each land gives its hoops two colours and a print of their own, and a bright band inside shows the exact opening. Rings on the ground under each row help with aiming.

The simulation flies over a straight, flat track. Each successive land takes more flight time to cross at equal power. `project` stretches the ground and the gaps between hoops into physical metres, then [arcade-bend.js](../src/arcade-bend.js) bends the track. The disc speed readout measures physical travel each tick. Only the journey counter includes region multipliers and warp skips.

[Discs](../src/arcade-disc.js) share one lathe profile. A finish is a few lines of shader that set paint, roughness, metal and light. Equipped powers show as arcs of light under the rim.

## Economy

Rosters and prices are plain tables in [arcade-discs.js](../src/arcade-discs.js), [arcade-powers.js](../src/arcade-powers.js), [arcade-style.js](../src/arcade-style.js) and [arcade-save.js](../src/arcade-save.js), so they can move to Luau as they are.

- **Coins** come from playing. Each land multiplies a run's pay by 1.7, then the disc's own multiplier applies.
- **Gems** are the premium currency. About one throw in 33 finds one. Each of the 11 lands past the Home Course pays once, from 1 gem in the Deep Forest to 50 in the Singularity, 134 in all.
- **Rainbow Fever** costs 40 gems per charge or 100 for three. Use one per throw for 4.5 seconds of automatic flight and triple coin pickups. Each hoop extends the flight by 0.08 seconds. Afterburn and Shockwave wait until the pilot hands control back.
- **Warp Drive** skips 16% to 44% of a land on its first jump, depending on tier. Each repeat costs twice the gems and skips half as far. A timed slingshot adds 50% to the skip.
- **Styles** cost gems only. New players own no trail and no impact. A gem disc goes over the coin disc in play, which still decides how a throw flies and what it pays. Nothing in the simulation can see what's equipped.
- Nothing bought with gems is random. Every eighth wormhole is a supernova that skips half as far again, and the game counts down to it.

Run `node tools/balance.mjs 48 --check` to compare all eight powers and Fever with matched seeds and steering. It checks that every throw finishes and pays out.

`node tools/arcade-balance.mjs` plays whole careers with the real code. Median throw at which each milestone arrives:

| Milestone          | Keyboard player | Strong player | Keyboard, 450 gems bought |
| ------------------ | --------------: | ------------: | ------------------------: |
| First purchase     |               1 |             1 |                         1 |
| First gem purchase |              18 |             7 |                         6 |
| The Glacier        |              28 |             7 |                        20 |
| Storm Coast        |             102 |            30 |                        80 |
| Leaving Earth      |             365 |            83 |                       280 |
| The Nebula         |             840 |           148 |                       646 |
| The Singularity    |             975 |           320 |                     1,280 |
| Every disc         |           1,424 |           381 |                     1,324 |

## Saves

Progress lives under `disc-golf-frenzy.progress`. The first time, it imports from the save the combined game shared with Disc Golf Tour and leaves that save untouched. Old discs, upgrades and currency convert once.

Saves list the styles owned and the one worn for each kind. Unknown ids are dropped on load. **Start over** clears styles along with gems and powers.
