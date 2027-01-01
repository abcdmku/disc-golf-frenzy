# Frenzy hoops, bolts, Warp Cores and the wormhole gate

All of these models are original and built by script in Blender 4.3. No outside assets are used. The scripts share helpers in [kit.py](../tools/blender/kit.py).

| Script                              | Output                                                                                   | Contents                                                             |
| ----------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [loot.py](../tools/blender/loot.py) | [hoops.glb](../public/arcade/loot/hoops.glb), [coin.glb](../public/arcade/loot/coin.glb) | Three hoops with near, low and far versions. Bolt coin, near and far |
| [core.py](../tools/blender/core.py) | [core.glb](../public/arcade/loot/core.glb)                                               | Crystal, two gimbal rings and a far version                          |
| [gate.py](../tools/blender/gate.py) | [gate.glb](../public/arcade/gate/gate.glb)                                               | One segment, clamp, bracket and rotor                                |

To rebuild a file, run its script from the repo root:

```
blender -b --factory-startup --python tools/blender/loot.py
```

## Hoops

Each world has its own hoop. The beach has a lifebuoy, candy land has a doughnut with mint icing, and the neon city has an armoured flight ring with four thrusters.

Hoops are modelled at a radius of 1 and scaled by the scoring radius `o.r`, so the opening you see is the opening the physics tests. The build stops if any edge enters that circle. Nothing is drawn across the opening.

A lit rail runs around the opening. It is brightest on the next hoop and eases off as the rider gets close. Hoops switch to the far version at 45 m, or 24 m on low quality. After a successful pass the hoop expands for 0.18 s, timed from the physics event.

## Bolts and Warp Cores

The coin has a milled edge and a raised bolt on both faces. The core's outer ring turns about the vertical axis and carries the inner ring, which swings inside it. The bright heart is drawn by the crystal's shader, which bends the view at each facet.

A beam and a deck marker show where a core is. The beam fades as the rider gets close.

Pickups appear between 125 m and 108 m ahead. Plain shapes stand in until the models load, or if a request fails.

## Wormhole gate

[arcade-gate.js](../src/arcade-gate.js) places 8 segments, 4 clamps, 4 brackets and the rotor around a 4.8 m opening. Their positions depend only on how far the rider has travelled from `gate.from` to `gate.z`, so the ring is always closed before the rider arrives. The mouth is a flat disc. Its shader follows each view ray down a narrowing funnel, which gives the throat real depth.

While `run.gate` is null, every draw has an instance count of zero. Nothing shows, but the shaders are already compiled, so opening the first gate doesn't cause a pause.

Reduced motion stops the spin, the swirl, the sparks and the folding. Low quality uses lighter hoops, no shadows and fewer sparks.
