# Frenzy discs

[The disc renderer](../src/arcade-skins.js) draws whichever disc is in play. [The disc list](../src/arcade-discs.js) holds names, prices and ratings. Spin and idle motion are only for show. They never touch the collision radius or the flight.

Every disc is round, about 0.77 m in radius, and spins flat around its centre. It stays still until it leaves the hand, so the fingers hold a resting rim on the right side. `createRider` returns `model`, which carries the disc and never spins with it. Hang power-ups there.

| Disc        | Look and movement                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------------- |
| Your disc   | The equipped [golf disc](../src/discmodel.js) in a brass bumper ring. Its lights match the disc.            |
| Glaze Craze | Strawberry icing with real thickness, long drips and sprinkles. It wobbles in flight.                       |
| Drop Beat   | A record with real grooves, a light ring and equaliser bars that dance around the label.                    |
| Hot Pie     | A whole pizza with one slice gone. The cheese stretches from the cut.                                       |
| Burnout     | A monster-truck tyre with deep tread, a chrome wheel and a red beadlock ring.                               |
| Buzz Kill   | A bevelled steel saw blade with brass tips, a painted centre and a brass arbor.                             |
| UFO         | A spinning saucer. The alien under the dome stays level and waves at the camera.                            |
| Jackpot     | A heavy gold coin with a reeded edge, rubies and a raised bolt.                                             |
| Air Shark   | A shark curled around a round pool board, always chasing its own tail.                                      |
| Meteor      | Plates of dark rock over a glowing core. A few plates have burnt away.                                      |
| Halo        | A pearl and gold ring of light with a smaller ring floating inside.                                         |
| Singularity | A black hole in a containment ring, with a tilted disc of hot gas. Its bright edge always faces the camera. |

## Files

Each disc except the golf disc has its own file in `public/arcade/skins/`, and the game loads only the one in play. A file holds full models of up to 12,500 triangles and light copies, with names ending in `Low`, of up to 5,000. All eleven files come to 2.5 MB. If a file fails to load, the golf disc takes its place.

To rebuild the models, run [riders.py](../tools/blender/riders.py) in Blender 4.3. Add `-- halo void` to build only those discs.

```sh
blender -b --factory-startup --python tools/blender/riders.py
```

Then render the garage pictures again. They are 384 × 320 WebP files with a clear background, and the 2D fallback uses them too.

```sh
node tools/disc-cards.mjs
```

Reduced motion stops the spin and idle movement. Low quality uses the light copies.

## Source

All of these models were built for this game with the shared [Blender helpers](../tools/blender/kit.py). They contain no downloaded meshes or textures, so they need no credit. The raised lettering uses Blender's built-in font.
