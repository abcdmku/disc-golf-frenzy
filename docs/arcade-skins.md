# Frenzy riders

[The rider renderer](../src/arcade-skins.js) builds each skin when equipped and animates it inside the launcher's shared frame of reference. Animation only changes the model. The collision radius, points, launch speed and steering all come from the same simulation regardless of skin.

| Rider       | Geometry and movement                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| Stock       | Uses the equipped [golf disc](../src/discmodel.js) with its Disc Studio design and a counter-rotating light band.        |
| Glaze Craze | A toasted pastry with a scalloped icing mesh and rainbow sprinkles. A deterministic seed fixes the pattern between runs. |
| Hot Slice   | A slice with separate dough, sauce, cheese and toppings. The cheese stretches as the slice spins.                        |
| UFO         | A spinning saucer with a clear dome and a pilot waving back at the follow camera.                                        |
| Air Shark   | A swimming shark with a rocket harness. The tail bends in a travelling wave and the exhaust stretches under boost.       |

## Source and credit

Air Shark uses the shark from a previously downloaded copy of [Quaternius, Animated Fish Pack](https://quaternius.com/packs/animatedfish.html), released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The original archive is `Fish_Pack_Animated_by_Quaternius.zip`. [The converted mesh](../src/arcade-shark.json) stores the 324 rest vertices from `Blends/Shark.blend` and the triangle indices for its two material regions. Coordinates in Blender become `(-0.175x, 0.176(z − 0.47), 0.137y)` in Three.js. The renderer widens the head, colours the body, fits a grin to the snout, adds the harness and boosters, and animates the tail.

The pastry, pizza, spacecraft, pilot and rocket accessories were built for this game. The [four garage images](../public/arcade/skins/) are transparent 384 × 320 WebP renders of these models. The 2D fallback also uses them. Stock art comes from the player's own disc settings.

Reduced motion stops the extra skin animation. Low quality skips the outline pass. Changing skins disposes the previous geometry, materials and textures.
