# Frenzy gadgets

The seven toys in [stunts.glb](../public/arcade/gadgets/stunts.glb) use five models from the December 2021 release of Quaternius’s [Ultimate Platformer Pack](https://quaternius.itch.io/ultimate-platformer-pack), released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

| Source files in the extracted pack     | Use in Frenzy                                         |
| -------------------------------------- | ----------------------------------------------------- |
| `Level and Mechanics/OBJ/Bomb.obj`     | Recolored bomb with a flashing fuse                   |
| `Level and Mechanics/OBJ/Bouncer.obj`  | Widened spring pad with a rubber base and jump arrows |
| `Cubes/OBJ/Cube_Question.obj`          | Gold and violet mystery box                           |
| `Powerups and Pickups/OBJ/Star.obj`    | Mystery box decorations                               |
| `Powerups and Pickups/OBJ/Thunder.obj` | Lightning emblems on the spring pad and magnet        |

The [conversion script](../tools/bake-gadgets.mjs) builds the rocket, magnet, portal and balloon bodies, adds the decorations and combines each toy into one mesh. It stores positions and normals as normalized 16-bit integers and colors as 8-bit values. The output contains all seven meshes with no external textures.

The game ships with the converted file. To rebuild it, install dependencies with `npm ci` and point the script at the folder containing `Cubes`, `Level and Mechanics` and `Powerups and Pickups`.

```sh
node tools/bake-gadgets.mjs "/path/to/Ultimate Platformer Pack - Dec 2021"
```

[The WebGL renderer](../src/arcade-gadgets.js) draws one batch per visible toy type and a shared batch for shadows and visual effects. Reduced motion freezes the toys and removes the sparkles. While the file loads or if it fails to load, the renderer uses the same painted icons as the [Canvas renderer](../src/arcade-flat.js). Both use the gameplay object positions and radii.
