# Frenzy sky

The [sky renderer](../src/arcade-sky.js) draws the gradient, sunburst, rainbow, stars and ringed planet in one shader, over the existing [cirrus painting](skies.md). Cumulus clouds and the whale airship are models. The sky follows the viewer and crossfades between worlds as the next stretch of track approaches.

## Clouds and whale

[sky.py](../tools/blender/sky.py) builds three clouds and the whale, each with a cheaper `_far` version for low quality, and writes `public/arcade/sky/sky.glb`. It shares helpers with [land.py](../tools/blender/land.py). Rebuild with Blender 4.3:

    blender -b --factory-startup --python tools/blender/sky.py

All of these models were made for this game.

Clouds sit at about the distance where scenery finishes fading. Further out, faded islands would cut holes in them. Edit the `CLOUDS` rows in arcade-sky.js to change shape, heading, height, width and drift. Clouds wrap outside the widest view, so none ever pops in.

The whale keeps its colours in every world. Its tail beats and its pennant ripples in the vertex shader.

## Shared haze

`airShader` and `air` export the sky gradient. The scenery and water fade toward the same colour, so change the sky colours there and everything follows.

## Settings

Low quality draws eight clouds instead of twelve, closer in to match its shorter view. Reduced motion freezes drift, tail and pennant. The view still changes with travel.
