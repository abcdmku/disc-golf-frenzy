# Tee signs and landmarks

The six GLB files in `public/landmarks/` reuse downloaded Quaternius models released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). All geometry and textures ship with the game.

| Files | Original model | Source |
| --- | --- | --- |
| `fence.glb` | `fence_wood_single` | [Medieval Village MegaKit](https://quaternius.itch.io/medieval-village-megakit) |
| `bench.glb` | Wooden bench | [Fantasy Props MegaKit](https://quaternius.itch.io/fantasy-props-megakit) |
| `shard.glb` | `ore_crystal_blue` | [Ultimate Platformer Pack](https://quaternius.itch.io/ultimate-platformer-pack) |
| `mill.glb`, `barn.glb`, `windpump.glb` | `TowerWindmill`, `Barn`, `Windmill` | [Farm Buildings Pack](https://quaternius.com/packs/farmbuildings) |

The farm models were converted from OBJ into glTF with merged geometry and a revised vertex color palette. Both windmills have a separate node named `Rotor`, with its pivot at the hub. The game adds canvas panels to the tower mill's sail frames.

[The landmark renderer](../src/landmarks.js) reuses the fence texture for the wooden tee border, map frame and lookout tower. It draws a fresh map for each hole from the fairway, tree, hazard and basket coordinates. The sign uses the player's preferred distance unit. The rubber mat, sign joinery, lookout tower, sandstone arch, ski lift and crystal rings are built in code.

These props are decorative. Course data controls collisions and scoring. Reduced motion freezes the sails, gondolas and crystal rings. On a hole change, the renderer cancels outstanding model requests and releases the previous hole's textures, geometry and materials.

See [scenery assets](scenery-assets.md) for the vegetation and rock models.
