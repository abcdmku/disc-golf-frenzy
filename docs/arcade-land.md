# Frenzy scenery

The scenery in [arcade-land.js](../src/arcade-land.js) repeats every 900 m, in three worlds of 300 m: beach, candy and neon city. It sits outside the playable lane and never affects the score.

## Composition

Scenery is placed as whole set pieces, such as an island with its palms, rocks and parasol. Each side of the track gets roughly one group every 60 m, staggered so the big shapes take turns. Nothing stands within 6 m of the rail. To move, add or remove a group, edit the `places` rows in `WORLDS`. Each row is piece, x, z, turn and scale.

| World | Set pieces                                                                                                 |
| ----- | ---------------------------------------------------------------------------------------------------------- |
| Beach | Palm cove, atoll, sea cliffs, sea arch, lighthouse headland, Ferris wheel pier, sailboats, dolphins        |
| Candy | Tiered cake, lollipop cookie, ice cream island, doughnut with berry bush and canes, gumdrop hills          |
| City  | Deco and round towers, ring and twisting towers, arcade sign, doughnut diner, needle tower, crystal beacon |

Distant scenery fades toward the exact sky colour behind it, so hoops and pickups always stand out. The fade uses `airShader` from [arcade-sky.js](../src/arcade-sky.js).

## Models

[land.py](../tools/blender/land.py) builds every model and writes one GLB per world to `public/arcade/land/`. Each piece has a full version and a cheaper `_far` version. High quality switches to the cheap one past about 58 m. Low quality always uses it.

Soft shadows and occlusion are baked into the vertex paint. The stage shadow map only follows the area around the rider, so live shadows would be cut off halfway across an island. Scenery therefore doesn't cast or receive them. The baked sun direction matches the stage sun, so keep turns small.

Rebuild with Blender 4.3:

    blender -b --factory-startup --python tools/blender/land.py -- beach candy city

To try a few pieces quickly, name them: `-- beach:Cove,Palm` writes `try-Cove.glb` next to the real files. Delete it afterwards. Blender orders vertices differently on each run, so rebuilt files look the same but are not byte-identical.

Two things are written in both files and must match:

- `PALMS` in land.py and `palms` in arcade-land.js. The build prints the rows in game axes.
- `shore()` in land.py and `coast()` in the water shader, which draw the same island outline.

## Water

The water shader knows the nearest shorelines. It adds shallows, a lip of foam and two rolling foam lines around each one. Grazing views reflect the sky, the sun leaves broken glitter, and the city sea carries neon streaks. The sea is blue, then strawberry, then violet.

## Settings

Reduced motion stops the wheel, boats, dolphins and waves. Low quality also shortens the view to 130 m and tracks fewer shorelines.

## Sources

- The dolphin is from the Quaternius [Animated Fish Pack](https://quaternius.com/packs/animatedfish.html), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), smoothed and repainted. To rebuild it, put `Dolphin.obj` in `.tmp/land-src/` or set `FRENZY_SOURCES` to its folder.
- Sign lettering is shaped from Lilita One, SIL Open Font License 1.1, installed with `@fontsource/lilita-one`.
- Everything else was modelled for this game.
