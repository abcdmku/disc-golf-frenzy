# Frenzy throw, shop and wormhole balance

Run `node tools/arcade-balance.mjs` from the repository root. It plays the production throw, track, 120 Hz physics, shop and save code on eight threads and finishes in a few seconds. Add `--check` to fail when pacing drifts. It always fails if any upgrade level shortens the typical flight or if a wormhole opens without being paid for.

Three automated pilots stand in for players. **Hands off** never touches the controls. **Keyboard** picks left, right or neutral twice a second. **Analog** steers smoothly eight times a second, better than most people can. Real players should start between the first two and drift toward the third.

## Pacing

Each career starts from an empty save and buys the cheapest thing it can: coins on upgrades and discs, cores on power-ups and slots. It throws the best disc it owns and opens a wormhole about every other run. The numbers are the median throw over 15 careers.

| Milestone                  | Keyboard | Analog |
| -------------------------- | -------: | -----: |
| First purchase             |        1 |      1 |
| Warp Drive                 |        6 |      2 |
| 10,000 ft                  |       18 |      6 |
| 100,000 ft                 |       84 |     34 |
| 1,000,000 ft               |      166 |     66 |
| 10,000,000 ft              |      202 |     80 |
| Every upgrade              |      201 |     81 |
| Every power-up             |      201 |     79 |
| Every disc                 |      285 |    137 |
| Flight time for everything |    4.3 h |  2.8 h |

The first release took the same keyboard pilot 19 throws to reach a million feet and 24 to own everything.

## Currencies

**Coins** come from the run itself: pickups, hoops, chains and track flown. A distance bonus of `(1 + feet / 1,000) ^ 0.6` multiplies them, then the disc's own multiplier, then Payday Star. A first run pays a few hundred and a ten-million-foot run with a late disc pays hundreds of thousands. Coins buy discs and upgrades.

**Warp Cores** are rare. One floats off the main line every fourth row, every sixth hoop in a chain earns one and a mystery box sometimes holds one. Cores buy power-ups, slots and wormholes. Leaving mid-flight returns the cores you spent and forfeits what you found.

## Discs

[The roster](../src/arcade-discs.js) follows the same rarity ladder as the golf discs. Ratings are out of 10 and 5 is neutral.

| Disc        | Rarity    | Coins |      Price | Speed | Glide | Bounce | Steering |
| ----------- | --------- | ----: | ---------: | ----: | ----: | -----: | -------: |
| Your disc   | Common    |    ×1 |       Free |     5 |     5 |      5 |        5 |
| Glaze Craze | Common    |  ×1.1 |        500 |     5 |     5 |      8 |        5 |
| Drop Beat   | Uncommon  |  ×1.2 |      1,500 |     5 |     8 |      5 |        6 |
| Hot Pie     | Uncommon  | ×1.35 |      5,000 |     6 |     6 |      6 |        8 |
| Burnout     | Rare      |  ×1.5 |     12,000 |     7 |     4 |     10 |        6 |
| Buzz Kill   | Rare      | ×1.75 |     30,000 |     9 |     5 |      6 |        6 |
| UFO         | Epic      |    ×2 |     75,000 |     7 |     9 |      5 |        8 |
| Jackpot     | Epic      |  ×2.5 |    250,000 |     7 |     7 |      8 |        7 |
| Air Shark   | Legendary |    ×3 |  1,500,000 |     8 |     7 |      7 |       10 |
| Meteor      | Legendary |  ×3.5 |  5,000,000 |    10 |     5 |     10 |        7 |
| Halo        | Mythic    | ×4.25 | 12,000,000 |     9 |    10 |      7 |        8 |
| Singularity | Secret    |    ×5 | 25,000,000 |    10 |    10 |     10 |       10 |

## Power-ups

[Eight parts](../src/arcade-powers.js) clip onto any disc. One slot is free. The second costs 8 cores and the third 35.

| Part         | Rarity    | Cores per level              | At full level                |
| ------------ | --------- | ---------------------------- | ---------------------------- |
| Warp Drive   | Signature | 4, 7, 12, 18, 26, 36, 50, 70 | 4,921,260 ft wormholes       |
| Rocket Pods  | Rare      | 8, 16, 30                    | Three two-second burns a run |
| Boom Charge  | Uncommon  | 5, 11, 24                    | Three blasts a run           |
| Glider Wings | Common    | 3, 8, 18                     | 36% slower fall              |
| Second Wind  | Epic      | 14, 24, 40                   | Two rescues a run            |
| Wingmen      | Rare      | 8, 16, 30                    | Much wider reach             |
| Gyro Ring    | Uncommon  | 5, 11, 24                    | Saves a chain three times    |
| Payday Star  | Legendary | 22, 34, 55                   | 50% more coins               |

A wormhole opens only when the player presses its button. It costs one core, then two, four and eight for each further one in the same run, with 180 m of track between them. The open gate reels the disc in, so a paid core is never wasted, and hoops skipped on the way in don't break a chain. Every eighth wormhole is a supernova with double the range, and the garage counts down to it. Nothing bought with cores is random. Boosting inside the tunnel adds 50%.

## Throws and track

A straight, fast flick adds up to 6% speed. The first touch of the deck is a skip shot that keeps the disc's speed, so a stronger throw never lands worse than a weak one. Hoops sit 36 m apart with one toy halfway between, about one decision a second. The opening has a runway of four trampolines.

## Saves from the first release

Each old upgrade level became two finer ones, and coins were multiplied by five to match new prices. Warp Drive levels, styles and records carry over. **Start over** at the bottom of the garage clears Frenzy progress only.
