# Frenzy sky and parade balloon

The [sky renderer](../src/arcade-sky.js) reuses four models from local copies of two [CC0](https://creativecommons.org/publicdomain/zero/1.0/) Quaternius packs. The [parade GLB](../public/arcade/sky/parade.glb) contains the following meshes.

| Meshes                       | Source                                                                                                                               | Adaptation                                                                                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cloud1`, `Cloud2`, `Cloud3` | `Cloud_1.obj`, `Cloud_2.obj`, `Cloud_3.obj` from the [Ultimate Platformer Pack](https://quaternius.itch.io/ultimate-platformer-pack) | Centered and normalized the three silhouettes, welded matching vertices and recomputed smooth normals. The game instances them with height shading and different sizes, headings and drift rates. |
| `Parade`                     | `Whale.obj` from the [Animated Fish Pack](https://quaternius.com/packs/animatedfish.html)                                            | Reshaped and recolored the hull, added brass goggles, straps, eyes, pennant and gondola, and merged them into one vertex-colored mesh. The vertex shader moves the tail and pennant.              |

The moving cloud layer uses the existing [cirrus painting](skies.md). The sunburst, rainbow, star field and ringed planet are drawn in the sky shader. The haze, lighting on clouds and balloon colors change continuously as the next stretch of track comes into view. The sky has no effect on collisions or rewards.

Low graphics mode halves the cloud instance limit. Reduced motion freezes time-based sky animation while preserving changes in viewpoint and district.
