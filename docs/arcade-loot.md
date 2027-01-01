# Frenzy hoops and bolts

The [bolt coin](../public/arcade/loot/bolt.glb) combines two locally downloaded models from [Quaternius, Ultimate Platformer Pack](https://quaternius.itch.io/ultimate-platformer-pack), available under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The original files were `Powerups and Pickups/OBJ/Coin.obj` and `Thunder.obj` in the December 2021 pack. The conversion keeps the beveled coin body and replaces its center stamp with a colored lightning bolt on each face. Both sides, the inset and the raised edges share a single vertex-colored mesh named `Bolt`.

[The renderer](../src/arcade-loot.js) builds the hoop geometry, lacquer, light bands, glints and distant bolt cutouts in code. Each hoop has an unobstructed opening based on the scoring radius. Beach hoops have racing stripes, candy hoops have sprinkles and the night section uses floating fins. The same batches serve consecutive runs. Distant objects use simpler geometry, and a cutout bolt remains visible if the GLB is unavailable.

The brief expanding hoop after a successful pass follows the physics event timestamp. It does not change collision or scoring. Reduced motion suppresses the expansion, spin, glints and hovering.
