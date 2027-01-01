# Frenzy boardwalk islands

The scenery in [arcade-land.js](../src/arcade-land.js) repeats on a 900 m circuit. Each district is 300 m long. The sea changes from blue to strawberry to violet. Palm islands surround a moving Ferris wheel and striped lighthouses. Tiered cakes, lollipops and ice cream cones give way to towers with illuminated signs and crystal beacons. These decorations sit outside the playable lane and do not affect the score.

[The island model library](../public/arcade/land/islands.glb) contains ten models from previously downloaded Quaternius archives, all released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).

| Source | Reused OBJ files |
| --- | --- |
| [Ultimate Nature Pack](https://quaternius.com/packs/ultimatenature.html) | `PalmTree_3`, `PalmTree_4`, `Plant_1`, `Rock_Moss_4` |
| [Animated Fish Pack](https://quaternius.com/packs/animatedfish.html) | `Dolphin` |
| [Ultimate Platformer Pack](https://quaternius.itch.io/ultimate-platformer-pack) | `Bush_Fruit`, `Gem_Blue`, `Star`, `Thunder`, `RockPlatform_Tall` |

The source meshes were triangulated, recolored and combined into a single indexed glTF file. Each node retains its original model name. Vertex colors replace the original material slots, with instance tints for the cliffs and crystal beacons. The dolphin uses the static mesh and follows a parabolic jump in code. The wheel, seats, umbrellas, sailboats, pastry sculptures, skyline and water shader were built for the game.

Reduced motion stops the wheel, dolphins and waves. Low graphics shortens the draw distance and trims foliage. When the model library is still loading, the built-in shapes and shader already render.
