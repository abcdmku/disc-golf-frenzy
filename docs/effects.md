# Flight effects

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

## Styles

[Gem styles](../src/arcade-flair.js) draw on top. Trails and impacts share one instanced draw of up to 620 particles, and an aura is a small rig that follows the disc. The default ribbons step aside for any other trail. With reduced effects on, trails and impacts stay off and auras become still rings.

`node tools/style-cards.mjs` renders the garage pictures from the same code. Run it again after changing an effect.

## Wormhole tunnel

[The tunnel](../src/arcade-warp-fx.js) is drawn in screen space over the paused track, entirely in shaders.
