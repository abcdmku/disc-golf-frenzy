# Frenzy stunt track

The [track renderer](../src/arcade-track.js) recycles eight 30 m sections as the disc travels. The flat deck extends 14 m to either side of the center line. Guardrails, pennants and flower beds fill the shoulders beyond the steering limits. The cannon sits on a raised turntable with lights that brighten as the player charges a shot.

Every 300 m a chequered stripe marks a change of surface. Teal boardwalk planks give way to pink icing and sprinkles, then a dark circuit pattern. The sequence repeats every 900 m. Distance signs keep counting across laps, every 100 m or 300 ft according to the player's settings. The graphics are decorative. Flight physics and scoring use the run's world coordinates.

Reduced motion stops the pennants, foliage and idle light pulses. Low quality uses smaller painted textures, fewer plants and simpler guardrails.

## Reused assets

Both Quaternius packs were downloaded locally and are released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).

- [Medieval Village MegaKit](https://quaternius.itch.io/medieval-village-megakit) supplied the wood grain. [The boardwalk texture](../public/arcade/track/grain.webp) is a 512 × 154 grayscale crop of the wood trim base color embedded in the [wooden fence](../public/landmarks/fence.glb). See [landmark credits](landmarks.md).
- [Stylized Nature MegaKit](https://quaternius.itch.io/stylized-nature-megakit) supplied the existing `plant_broad_large.glb` and `flower_a_group.glb` models. The renderer instances and tints them for the three zones. See [vegetation credits](scenery-assets.md).

The renderer builds the remaining track geometry and paints the surface graphics, start grid, transition stripes and distance signs in code.
