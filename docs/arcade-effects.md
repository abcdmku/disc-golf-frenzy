# Frenzy flight effects

[The effects renderer](../src/arcade-effects.js) uses four locally sourced texture masks from [Kenney’s Particle Pack](https://www.kenney.nl/assets/particle-pack), released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).

Each source PNG contributes its alpha channel, resampled to 256 × 256 pixels. The [packed texture](../public/arcade/effects/stamps.webp) is a 512 × 512 grayscale WebP encoded with Sharp at quality 94 and effort 6. The file is 12,618 bytes. The shader reads the red channel as linear coverage and applies color at runtime.

| Position    | Source          | Use           |
| ----------- | --------------- | ------------- |
| Upper left  | `circle_05.png` | Light halos   |
| Upper right | `muzzle_01.png` | Launch flares |
| Lower left  | `smoke_04.png`  | Smoke puffs   |
| Lower right | `spark_05.png`  | Sparks        |

Stars, comic blasts, shockwaves, confetti and speed lines use shader outlines. They share one instanced draw call with the texture masks. A second draw call draws three ribbons along the rider’s recent path. The ribbon colors follow the equipped skin and shift to a rainbow during a combo of three or more.

Low quality reduces particle density. Reduced effects keep a short central trail and subdued hit markers, with no speed lines. Setting particles to zero hides both layers. Visual effects read the simulation without changing the trajectory, pickups or score.

## Wormhole tunnel

[The tunnel](../src/arcade-warp-fx.js) is drawn in screen space over the paused track. The [toys tumbling through it](../public/arcade/warp/toys.glb) come from `tools/blender/warp.py`. The dolphin starts from the CC0 [Quaternius Animated Fish Pack](https://quaternius.com/packs/animatedfish.html), subdivided and repainted. The star, bolt, crystal and palm were built for the game.
