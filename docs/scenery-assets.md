# Scenery assets

The eighteen GLB models and their embedded textures in `public/nature/` are
from [Quaternius, Stylized Nature MegaKit](https://quaternius.itch.io/stylized-nature-megakit),
released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
The game uses previously downloaded, quantized glTF 2.0 conversions. Each
file contains its own geometry and textures. No remote asset service is needed.

| Models | Use |
| --- | --- |
| `tree_common_1`, `tree_common_3`, `tree_common_5`, `tree_twisted_1` | Broadleaf trees and tee canopy |
| `tree_pine_4`, `tree_pine_5` | Evergreens |
| `tree_dead_1` | Bare branches |
| `bush_common`, `bush_flowering`, `fern_1`, `grass_common_short` | Ground cover |
| `plant_leafy_large`, `plant_broad_large` | Understory and bankside foliage |
| `flower_a_group`, `flower_b_group` | Wildflowers |
| `rock_medium_1`, `rock_medium_2`, `pebble_round_1` | Rocks and gravel |

The renderer in `src/props.js` preserves the internal node transforms,
instances repeated copies, and applies biome colors at render time. To
replace a model, use an unskinned GLB with embedded base-color textures
and a pivot at ground level. Preserve its scale or adjust the placement
data in `src/scenery.js`. New materials can use the original texture
colors or opt in to the renderer's palette treatment by material name.

## Distant trees

`public/nature/trees.webp` is a transparent atlas rendered from the
same CC0 tree models. The four columns contain `tree_common_3`,
`tree_common_5`, `tree_pine_4` and `tree_pine_5`. Each column shows
two angles, 0° above 90°. Each square tile places its root 4% of the way
up from the bottom. Neutral leaves accept biome tints, and bark retains
its authored color.

Run `npx playwright install chromium` once if Chromium is missing.
Regenerate the atlas with `node tools/tree-atlas.mjs` from the repository
root after changing these models or their lighting. The tool bundles the
local scene code in memory and renders a 2× supersampled sprite sheet.
