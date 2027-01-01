# Flight sounds

[The flight sound module](../src/arcade-sound.js) plays a [13-second effects bank](../public/arcade/sound/blast.mp3) through the game's [Web Audio effects bus](audio.md). The 48 kHz mono MP3 contains 17 clips, two of them crossfaded loops, in 150,501 bytes. Two clips, `box` and `balloon`, belong to toys that are no longer on the track. One decoded copy is shared by every run. Muting and effects volume apply to the mix, and reduced motion lowers flight sounds to 58% of their usual levels.

## How a run sounds

- Each notch on the throw meter makes a click. Letting go sounds a whoosh that deepens with power.
- Every hoop raises the pitch of the next one up to ten links. Every fifth link adds a sparkle. Breaking a chain of two or more plays a soft descending cue.
- Coins in a string get brighter and quieter. Pickups within 52 ms share a sound, so a magnet collecting a whole cluster stays comfortable. A gem has its own three-part chime.
- Steering pans the rushing air. Speed and descent change its brightness. An engine loop joins in for Boost, slipstreams, Afterburn and an open wormhole, each with its own pitch, filter and volume.
- Poppers, bounce stacks, slipstreams and plain bounces have individual sounds. A slam or a skip shot adds a blast to the rebound.
- Afterburn, Shockwave, Second Wind and a chain saved by Steady Spin each have a cue.
- Opening a wormhole plays a rising portal. Inside, the air and engine sweep across the stereo field as the disc speeds up. Ordinary wormholes spiral twice and supernovas open with a deep blast. A click marks the boost window. Catching it adds a springy impact, a bright chime and a surge in engine pitch. Each kind has its own exit sound, timed to the end of the jump in the simulation.
- The end of a run plays a short confirmation and a clatter of chips. Pausing or leaving fades out active voices. Events that happen while muted, or while the bank is still loading, stay silent for good.

Discs and styles never change the sound.

## Recording credits

All source packs listed here are [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The arcade mix uses local copies of these recordings, with trims, filtering, level adjustments, layering, pitch changes and fades.

| Source                                                                                                  | Recordings                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Kenney, Casino Audio](https://kenney.nl/assets/casino-audio)                                           | `chips-stack-5`, `chips-handle-2`, `chips-collide-2`, `die-throw-4`                                                                                                                                              |
| [Kenney, Digital Audio](https://kenney.nl/assets/digital-audio)                                         | `phaseJump1`, `phaseJump2`, `powerUp4`, `powerUp6`, `phaserUp4`, `highUp`, `phaserDown3`, `pepSound4`                                                                                                            |
| [Kenney, Impact Sounds](https://kenney.nl/assets/impact-sounds)                                         | `impactGeneric_light_003`, `impactPunch_heavy_000`, `impactPunch_medium_000`, `impactSoft_heavy_002`, `impactPlate_light_000`, `impactPlank_medium_002`                                                          |
| [Kenney, Interface Sounds](https://kenney.nl/assets/interface-sounds)                                   | `pluck_001`, `tick_002`, `drop_001`, `drop_003`, `glass_001`, `glass_004`, `glass_005`, `maximize_003`, `scroll_001`, `question_002`, `select_005`, `bong_001`, `confirmation_003`                               |
| [Kenney, Sci-Fi Sounds](https://kenney.nl/assets/sci-fi-sounds)                                         | `lowFrequency_explosion_001`, `explosionCrunch_000`, `explosionCrunch_003`, `thrusterFire_003`, `laserLarge_002`, `impactMetal_002`, `forceField_002`, `slime_000`, `spaceEngineSmall_001`, `spaceEngineLow_002` |
| [Nox Sound Design, Essentials Series](https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound) | Calm wind excerpt from the game's existing [field recordings](audio.md)                                                                                                                                          |

The air sweeps in the launch, hoop, portal and dive clips reuse short cuts of the original OpenAI Sound throw effect in [fairway.mp3](../public/audio/fairway.mp3).

## Listening checks

Open a wormhole and boost after the click. Compare it with another one without boosting. Pause inside the tunnel and resume. The sweep should continue from the same point without replaying the opening blast.

Throw, hold Boost, steer left then right, and slam into a rebound. Listen for the engine to fade when Boost stops and the blast at the bottom of the slam. Pause mid-flight, resume, then give up and throw again. Check that the last run’s sounds stop and the new throw whooshes once. With sound muted, fly through a string of coins and listen for any delayed pickups after unmuting.
