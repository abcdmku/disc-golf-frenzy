# Models and textures

Rocks, trees, plants, statues and lost objects are scans of real things. Arches and giant trunks are grown in Blender and carved with scanned surfaces. Each model has a detailed mesh for close up and a small one for the distance, and both share the same pictures.

Hoops, coins and other items are built in code as simple, bright toys so they stand out. See [design](design.md).

## In the game

- [arcade-scans.js](../src/arcade-scans.js) loads models and dresses them. A dress recolours a photo by its dark, middle and light parts, and can add snow, moss, lava in the creases or an oil-film shine. That's how one cliff serves the canyon, the glacier and the volcano.
- [arcade-surfaces.js](../src/arcade-surfaces.js) holds 13 photo surfaces for ground, road and kerbs. Each has a colour picture and a second one with surface direction in red and green and height in blue. The height gives the ground real relief up close.
- [arcade-shade.js](../src/arcade-shade.js) darkens the places where surfaces meet.
- [arcade-clouds.js](../src/arcade-clouds.js) draws six volumetric clouds, rendered ahead of time and recoloured per land.

Models load a land or two ahead. Their shaders compile and their pictures upload a little each frame, so a throw never stalls. Low quality uses the small meshes and half-size surfaces, and skips shadows, bloom and contact shading.

## Rebuilding a model

The scripts in [tools/models](../tools/models/) need Blender 4.3 and Node. Every model is a row in `jobs.json`.

```sh
node tools/models/fetch.mjs models 1k boulder_01          # into .tmp/models/raw
BLENDER=path/to/blender node tools/models/run.mjs scan.py boulder_01
node tools/models/pack.mjs .tmp/models/out public/world/scans   # its header lists what to install
```

| Script       | Makes                                                             |
| ------------ | ----------------------------------------------------------------- |
| `scan.py`    | A game-sized scan, with the lost detail baked into its normal map |
| `grow.py`    | Arches, rock spires and giant trunks                              |
| `tree.py`    | A tree with a scanned trunk and a crown of twig pictures          |
| `plant.py`   | Grass, ferns and flowers                                          |
| `cloud.py`   | One lit cloud, which `atlas.mjs` packs with the others            |
| `layers.mjs` | The ground surfaces                                               |

The meshes are ordinary GLB files with colour, normal and roughness maps, so they can be imported into Roblox Studio.

## Credits

- Scans and textures: [Poly Haven](https://polyhaven.com/), [CC0](https://polyhaven.com/license).
- Spacecraft: [NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources), free and without copyright. Logos and flags are painted over on the shuttle. NASA doesn't endorse this game.
- Effect masks: [Kenney](https://www.kenney.nl/), CC0. See [effects](effects.md).
