# Playthrough and economy checks

Run `node tools/balance.js` from the repository root. It uses the game’s course generator, throw suggestions, trajectory preview, fixed-step physics, XP, wallet, unlock and scoring functions. All profiles stay in memory.

## Can a new player finish?

Each of 16 profiles starts with $100 and plays all 25 courses once, in order, on a single preset in one mode. The player buys one Basic egg in each new world and completes one 80% strength drill there. They throw only Skip, the guaranteed Common midrange. They never equip a random drop, spend Gems, claim achievements, activate a power, steer a disc or replay a course.

The simulated player throws a backhand beyond 35 m, an approach between 15 and 35 m and a putt at 15 m or closer. For drives and approaches it checks the suggested bearing and offsets of 6° and 12° on both sides. It chooses the preview endpoint with the lowest combined distance to the basket and the fairway centre line. The preview ends early and omits gusts. After a penalty or less than 5 m of movement, a recovery approach aims for the fairway 18 m ahead, then sideways or 8 m back if still blocked. All throws count.

Release timing varies with the hole seed. On the game’s −1 to +1 meter, the two runs sample errors up to ±0.25 and ±0.70. Errors reduce spin and increase wobble. The script fails if a basket takes more than 20 throws or a flight reaches the 22-second emergency recovery limit.

**All 400 campaign rounds finished.** Across 2,400 holes the highest score was 12 strokes including penalties. The sample includes 114 tornado, 142 hurricane and 56 blizzard holes. Every profile unlocked all five worlds and earned 25 first-clear Gems. After spending $500 on eggs, the four Beginner profiles finished with $1,476–$1,572.

Here are the results for the wider ±0.70 release window. Score is relative to total par across all 25 rounds. Cash is gross earnings before egg purchases.

| Mode | Preset | Holes | Throws | Penalties | Score | Cash | Estimated $/min |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Realistic | Beginner | 75 | 226 | 12 | +10 | $1,889 | 58.7 |
| Realistic | Advanced | 125 | 404 | 19 | +29 | $4,648 | 80.3 |
| Realistic | Expert | 175 | 630 | 33 | +71 | $9,203 | 102.9 |
| Realistic | Championship | 225 | 939 | 80 | +203 | $17,670 | 136.8 |
| Frenzy | Beginner | 75 | 230 | 11 | +13 | $1,876 | 56.5 |
| Frenzy | Advanced | 125 | 420 | 28 | +54 | $4,582 | 75.0 |
| Frenzy | Expert | 175 | 654 | 42 | +104 | $9,075 | 96.3 |
| Frenzy | Championship | 225 | 950 | 83 | +217 | $17,600 | 131.8 |

The time estimate adds four seconds per throw for setup and timing and six seconds per hole for reviewing the result to simulated flight time. All four mode and timing combinations earned more per modeled minute on each higher preset. Human players may spend much longer aiming or reading terrain. These results establish a playable path with free equipment. They cannot predict the experience of a particular player.

The narrower ±0.25 release window improved the two Championship scores to +60 and +93. The same profiles played Beginner at −29 and −31 respectively. The biggest gains came on Championship, where a precise release saved over half a stroke per hole on average.

## How much does release quality matter?

The putting check uses a fresh Skip on every Championship hole in both modes. A seeded bearing sets the lie on each green. Each distance uses the same direction of error across all three release windows. The following 4,050 throws start with the suggested putt and use the actual wind and basket collisions.

| Range | Lies | Centered makes | ±0.25 makes | ±0.70 makes |
| --- | ---: | ---: | ---: | ---: |
| 3 m | 450 | 449 | 449 | 450 |
| 7 m | 450 | 447 | 447 | 363 |
| 12 m | 450 | 436 | 436 | 216 |

Run `node --test tests/gesture-flight.test.js` for the pointer controls. These checks follow each gesture through its landing. On the calm practice field, a full draw followed by a straight 180-pixel swipe in 120 ms produced 82.25 m of carry. Slowing that swipe to 400 ms reduced carry to 79.22 m. Both left the hand at 23.6 m/s, with spin rates of 1,003 and 786 rpm. A 30-pixel sideways drift in either direction separated the two final lies by 12.7 m.

## Challenge and milestone checks

- The three daily and five weekly courses active at 00:00 UTC on January 1, 2027 were each played from a fresh profile on all four presets in both modes with the wider release window. All 64 rounds, totaling 384 holes, finished in at most 14 strokes per hole. None cleared a campaign course. This is a single rotation sample.
- A separate check sets the Uncommon Monsoon disc and player skills to their earned level caps. Both Championship shots are full-power backhands with centered timing. Both landed in bounds and qualified for the highest listed distance award in their mode. Distances stop at first contact. The check skips the time required to earn those levels.
  - **Realistic** reached 558 ft on Eye of the Storm, hole 4. Aim straight ahead with an 8° release, −18° hyzer and −2° nose.
  - **Frenzy** reached 1,045 ft on Maelstrom, hole 9. Aim 3° left with a 10° release, 18° hyzer and a neutral nose. Trigger Speed Boost at 0.25 s and 3 s, then Glide Boost at 5.5 s.

## Gem supply

The local achievement catalog offers a total of 215 Gems. Together with the 25 first-clear campaign Gems that gives a one-time ceiling of 240. The script adds up the listed rewards, without assuming that any one playthrough earns all of them.

Each full daily set pays up to five Gems across all brackets. Each full weekly set pays up to 22. The rotations starting in UTC calendar year 2027 therefore offer up to 1,825 daily and 1,144 weekly Gems, including set bonuses. This excludes any future ranked payout. Additional years have new rotations, so recurring rewards have no finite lifetime ceiling. These are configured limits for normal play with an intact local save and clock.
