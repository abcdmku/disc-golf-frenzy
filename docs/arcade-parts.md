# Frenzy disc parts

[arcade-parts.js](../src/arcade-parts.js) draws the upgrade hardware and power-ups that hang from the disc in play. It reads `frame.disc`, `run.levels`, `run.powers` and `run.uses`, and never changes them.

All models are original and built by script. No outside assets are used.

## Rebuild

Run both commands from the repo root. The first builds the models, the second renders the garage icons.

```
blender -b --factory-startup --python tools/blender/parts.py
node tools/arcade-icons.mjs
```

[parts.py](../tools/blender/parts.py) writes [parts.glb](../public/arcade/parts/parts.glb). It stops if a fully loaded disc goes over 30,000 triangles, or 8,000 on low quality. It also leaves posed icon models in `.tmp` for [arcade-icons.mjs](../tools/arcade-icons.mjs), which writes the 256 px WebP files in `public/arcade/powers`.

## Upgrades

Parts change shape at levels 1, 4, 7 and 10. Levels in between make them slightly larger or brighter. A collar under the disc carries everything and appears with the first part.

| Upgrade | 1                      | 4                     | 7                 | 10                         |
| ------- | ---------------------- | --------------------- | ----------------- | -------------------------- |
| Launch  | Two small lit fins     | Larger fins           | Adds rim lights   | Four fins, more rim lights |
| Bounce  | Slim rubber ring       | Thicker, white stripe | Adds tread blocks | Lit stripe                 |
| Boost   | Two jets               | Larger jets           | Four jets         | Adds lit burner rings      |
| Magnet  | Two short copper coils | Taller coils          | Four coils        | Largest coils              |

Jets flame while `run.boosting`. The coils arc while `run.magnet` is above zero.

## Power-ups

Each one has its own place, so any three fit together.

| Power-up | Place                           | Grows by                                  | Reacts to                                                   |
| -------- | ------------------------------- | ----------------------------------------- | ----------------------------------------------------------- |
| Warp     | Rear centre                     | One lit cell per level, halo from level 6 | Spins up during `run.gate` and the jump                     |
| Rockets  | Left and right, under the wings | One more pod on each side                 | Flames while `run.rocket` is above zero. Spent pods go dark |
| Charge   | Slung underneath                | One bomb per blast left                   | Gone when `run.uses.charge` is 0                            |
| Wings    | Both sides                      | One more feather, tip lights at level 3   | Fans out after the throw                                    |
| Spring   | Under the collar                | Wider, second coil from level 2           | Kicks out on `spring`                                       |
| Wingmen  | Beside the disc                 | Larger, orbit rings                       | Follows with a little lag                                   |
| Gyro     | Around the disc                 | Second ring, then orbiting lights         | Flashes on `save`                                           |
| Lucky    | Front mast                      | Larger, sunburst, two small stars         |                                                             |

## Before the throw

In the ready and charging phases, wings and pods fold under the disc, wingmen dock on the left and the gyro packs around the collar. Parts on the right rim stay hidden so the hand has room. They slide out in the first half second of flight. Wide parts also tuck in during a wormhole jump, because the tunnel leaves about 1.2 m clear around the disc.

## Notes

The chassis follows the disc's position and tilt but never its spin. It moves up to meet thin discs, based on the disc model's lowest point.

Each finish is one batched draw, so a loaded disc adds about 12 draws. Low quality uses the models ending in `Low` and leaves out the tread blocks, the warp halo and the second gyro ring.
