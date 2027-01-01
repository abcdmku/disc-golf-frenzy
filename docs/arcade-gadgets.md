# Frenzy gadgets

The bomb, trampoline, rocket, magnet, mystery box and balloon live in [stunts.glb](../public/arcade/gadgets/stunts.glb). A [Blender script](../tools/blender/gadgets.py) builds all of them from scratch, using the shared helpers in [kit.py](../tools/blender/kit.py). No downloaded models are used.

The question marks on the mystery box are shaped from [Lilita One](https://fonts.google.com/specimen/Lilita+One), the game's display font, under the [SIL Open Font License](../public/licenses/lilita-one.txt).

## Rebuild

Install dependencies with `npm ci`, because the script reads the font from `node_modules`. Then run Blender 4.3:

```sh
blender -b --factory-startup --python tools/blender/gadgets.py
```

It prints the triangle count of every model and writes the GLB. Limits are 9,000 triangles for a near model (trampoline and bed together), 1,500 for a far one and 900 KB for the file.

## Models

Each toy fits a radius of 1 around the origin and faces the approaching player. It comes in a near version and a `Far` version, which is used past 45 m and everywhere on low quality. Moving pieces are separate models:

| Model           | Use                                                     |
| --------------- | ------------------------------------------------------- |
| `Spark`         | Burning end of the bomb's fuse                          |
| `Flame`         | Rocket jet, hung from the nozzle                        |
| `Arc`, `ArcAlt` | Magnet sparks, swapped and mirrored to flicker          |
| `Bed`, `BedFar` | Trampoline mat, arrows and small springs, bent on a hit |

If the fuse moves, copy the tip position the script prints into `FUSE` in the renderer.

## In the game

[The renderer](../src/arcade-gadgets.js) draws one instanced batch per finish and model, with the materials from [arcade-look.js](../src/arcade-look.js). Toys grow in between 125 m and 108 m. The arrows on a row of trampolines light up in turn.

Hit reactions read `run.events` and run time, so a replay looks the same. The mat dips and rebounds, the bomb and balloon swell and pop, the box spins away, the rocket blasts off and the magnet snaps to the rider. Reduced motion freezes the toys and skips the reactions.

While the file loads, or if it fails, the renderer shows the painted icons from the [Canvas renderer](../src/arcade-flat.js) at the same positions.
