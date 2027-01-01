# Playthrough and economy checks

Run `node tools/balance.js` from the repository root. This takes a few seconds on a development machine. It uses the game’s course generator, throw suggestions, fixed-step physics, XP, wallet, unlock and scoring functions. All profiles stay in memory.

## Can a new player finish?

Each of 16 profiles starts with $100 and plays all 25 courses once, in order, on a single preset in one mode. The player buys one Basic egg in each new world and completes one 80% strength drill there. They throw only Skip, the guaranteed Common midrange. They never equip a random drop, spend Gems, claim achievements, activate a power, steer a disc or replay a course.

The script uses the suggested shot with a backhand beyond 35 m, an approach between 15 and 35 m and a putt at 15 m or closer. Release timing varies with the hole seed. On the game’s −1 to +1 meter, the two runs sample errors up to ±0.25 and ±0.70. The script stops with the hole and shot history if a basket takes more than 20 throws. A single flight has a separate 30-second guard.

**All 400 rounds finished.** Across 2,400 campaign holes the highest score was seven strokes including penalties. The sample includes 114 tornado, 142 hurricane and 56 blizzard holes. Every profile unlocked all five worlds and earned 25 first-clear Gems. After spending $500 on eggs, the four Beginner profiles finished with $1,561–$1,570.

Here are the results for the wider ±0.70 release window. Score is relative to total par across all 25 rounds. Cash is gross earnings before egg purchases.

| Mode | Preset | Holes | Throws | Penalties | Score | Cash | Estimated $/min |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Realistic | Beginner | 75 | 197 | 3 | −28 | $1,961 | 69.5 |
| Realistic | Advanced | 125 | 347 | 6 | −41 | $4,921 | 98.6 |
| Realistic | Expert | 175 | 548 | 17 | −27 | $9,650 | 124.7 |
| Realistic | Championship | 225 | 803 | 34 | +21 | $18,776 | 170.2 |
| Frenzy | Beginner | 75 | 195 | 3 | −30 | $1,970 | 69.6 |
| Frenzy | Advanced | 125 | 347 | 7 | −40 | $4,939 | 98.3 |
| Frenzy | Expert | 175 | 557 | 21 | −14 | $9,566 | 121.9 |
| Frenzy | Championship | 225 | 815 | 47 | +46 | $18,734 | 167.5 |

The time estimate adds four seconds per throw for setup and timing and six seconds per hole for reviewing the result to simulated flight time. All four mode and timing combinations earned more per modeled minute on each higher preset. Human players may spend much longer aiming or reading terrain. These results establish a playable path with free equipment. They cannot predict the experience of a particular player.

The narrower ±0.25 release window improved the two Championship scores to −17 and −4. Beginner rounds remained forgiving at −50 and −48. Early tests with more generous pars and finer power suggestions had given three stars on every round. The updated settings leave more room for improvement.

## Challenge and milestone checks

- The three daily and five weekly courses active at 00:00 UTC on January 1, 2027 were each played from a fresh profile on all four presets in both modes with the wider release window. All 64 rounds, totaling 384 holes, finished in at most eight strokes per hole. None cleared a campaign course. This is a single rotation sample.
- A separate fixture sets the Uncommon Monsoon disc and player skills to their earned level caps. On the final Championship tee of Eye of the Storm, a full-power backhand aimed 7° left with centered timing and a neutral nose reached 555 ft in Realistic (12° release, −8° hyzer) and 1,024 ft in Frenzy (18° release, 4° hyzer, Speed Boost on ticks 15 and 365). Each shot counted through first contact, avoided penalties and qualified for the highest listed distance award in its mode. These are precise examples, not typical distances. The fixture skips the time required to earn those levels.

## Gem supply

The local achievement catalog offers a total of 215 Gems. Together with the 25 first-clear campaign Gems that gives a one-time ceiling of 240. The script adds up the listed rewards, without assuming that any one playthrough earns all of them.

Each full daily set pays up to five Gems across all brackets. Each full weekly set pays up to 22. The rotations starting in UTC calendar year 2027 therefore offer up to 1,825 daily and 1,144 weekly Gems, including set bonuses. This excludes any future ranked payout. Additional years have new rotations, so recurring rewards have no finite lifetime ceiling. These are configured limits for normal play with an intact local save and clock.
