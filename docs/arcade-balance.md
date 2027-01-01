# Frenzy launch and upgrade checks

Run `node tools/arcade-balance.mjs` from the repository root. The simulation uses the production launcher, track generator, 120 Hz physics, scoring, shop and save code. All storage stays in memory.

The first million feet took **19 launches with keyboard steering** and **11 with analog steering** at the median when buying upgrades evenly. Spending every bolt on Warp Drive first cut those medians to 6 and 4 launches, respectively. Buying evenly earned all four styles sooner.

These are automated playthroughs. Both steering routines read the disc's motion and look up to 55 m ahead for hoops and gadgets. They boost toward higher targets, dive toward lower ones and boost in the slingshot window. Keyboard steering selects left, right or neutral twice per second. Analog steering adjusts strength eight times per second. Human players may miss windows or choose different paths.

## From a fresh save to a million feet

Each row covers 15 fresh profiles with the same seed sequence per profile across strategies. Each flight uses Skip and a centered cannon at 21° and full power. The tier strategy buys one level of each upgrade in shop order before moving to the next level. The drive strategy buys the entire Warp Drive first. Both then buy the four paid styles from least to most expensive.

| Controls | Purchases | Median launch to 1M ft | First 1M ft, range | First 10M ft, range | All upgrades | All styles too |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Hands off | By tier | 61 | 56–66 | 63–79 | 69–78 | 74–86 |
| Keyboard | By tier | 19 | 13–19 | 20–23 | 22–24 | 24–26 |
| Analog | By tier | 11 | 8–13 | 13–15 | 14–15 | 16–17 |
| Hands off | Drive first | 23 | 21–26 | 36–54 | 86–97 | 93–104 |
| Keyboard | Drive first | 6 | 5–7 | 11–14 | 28–31 | 30–33 |
| Analog | Drive first | 4 | 4–5 | 7–8 | 18–19 | 19–21 |

Purchases use bolts earned on completed flights. Every profile spent 11,255 bolts. The test reloads each save between launches, checks the distance record and reconciles the bolt balance. It also checks that the golf wallet and round slot stay intact.

## Warp Drive distance

Each configuration below flies the same 100 tracks. Distances include every jump in `run.distance`. The game uses local position `run.z` to place pickups and calculate the course portion of bolt earnings. A million feet equals 304,800 m. The benchmark checks milestones before rounding feet for display. Medians use the 50th of 100 sorted distances.

| Drive level | Other upgrades | Keyboard median ft | Analog median ft |
| ---: | --- | ---: | ---: |
| 0 | None | 2,825 | 3,817 |
| 1 | None | 18,079 | 21,320 |
| 2 | None | 52,163 | 62,668 |
| 3 | None | 166,059 | 188,621 |
| 4 | None | 561,938 | 633,044 |
| 5 | None | 1,664,679 | 1,997,342 |
| 6 | None | 5,712,213 | 6,426,783 |
| 7 | None | 18,310,641 | 21,743,533 |
| 8 | None | 59,058,925 | 70,132,354 |
| 8 | All level 5 | 92,279,869 | 107,045,284 |

With the drive alone, both steering routines cleared a million feet on every level 5 track and on none of the level 4 tracks. With all upgrades, skipping boosts during jumps dropped the analog median from 107,045,284 to 68,905,036 ft. Holding boost throughout the flight also caught every slingshot, but that hands-off routine averaged just 12.8 hoops per launch.

## Launches and hoop streaks

Quick launch uses 80% power. All other rows use full power. Hoops, score and bolts are averages per flight. Fully upgraded runs use Warp Drive level 8 and four level 5 upgrades.

| Controls | Upgrades | Median ft | Hoops | Score | Bolts |
| --- | --- | ---: | ---: | ---: | ---: |
| Quick launch, hands off | None | 707 | 3.9 | 1,630 | 68 |
| Full launch, hands off | None | 915 | 4.2 | 2,001 | 78 |
| Hold boost | None | 1,061 | 4.6 | 1,911 | 83 |
| Dive whenever ready | None | 891 | 7.5 | 4,257 | 88 |
| Boost below 5 m, dive above 7 m | None | 1,350 | 8.7 | 4,232 | 111 |
| Keyboard | None | 2,825 | 15.5 | 7,036 | 211 |
| Analog | None | 3,817 | 33.3 | 21,655 | 390 |
| Full launch, hands off | Full | 24,607,788 | 9.7 | 19,121 | 177 |
| Hold boost | Full | 66,442,531 | 12.8 | 33,564 | 321 |
| Dive whenever ready | Full | 36,912,633 | 22.1 | 33,759 | 322 |
| Keyboard | Full | 92,279,869 | 32.3 | 52,359 | 553 |
| Analog | Full | 107,045,284 | 62.5 | 81,922 | 866 |

With no upgrades, analog steering chained at least five hoops on 98 tracks. Its longest streak was 27 on seed `1662113688`. Fully upgraded, it chained 35 on seed `1422763360` and traveled 136,575,032 ft on seed `978983473`.

## Gadget frequency

Every quick launch collected a hoop and at least one gadget and funded a 40-bolt upgrade. Counts below are total contacts per 100 launches without upgrades. The last column counts distinct analog flights with each pickup. A mystery box counts once as a box, regardless of its reward.

| Pickup | Quick launch | Full launch | Analog steering | Analog runs with pickup |
| --- | ---: | ---: | ---: | ---: |
| Bomb | 66 | 35 | 270 | 94 |
| Trampoline | 45 | 22 | 214 | 88 |
| Rocket | 11 | 25 | 116 | 71 |
| Portal | 7 | 23 | 117 | 65 |
| Magnet | 11 | 23 | 116 | 71 |
| Mystery box | 12 | 27 | 123 | 69 |
| Balloon | 20 | 47 | 130 | 72 |

All 7,340 simulated flights settled before the 180-second test guard. The sample consists of 33 configurations on 100 matched tracks and another 4,040 launches across 90 fresh profiles. The guard fails the test if a flight stalls.
