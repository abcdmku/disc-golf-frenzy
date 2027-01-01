# Frenzy stunt track

The [track renderer](../src/arcade-track.js) recycles eight 30 m sections as the disc travels. The deck is flat at y = 0 and reaches 14 m to either side of the center line, one meter past the steering limits. The graphics are decorative. Flight physics and scoring use the run's world coordinates.

## Deck

Each world has one quiet surface: long sun-bleached boards on the beach, a poured pink glaze in candy, and polished indigo slabs in neon. A shader draws the boards, joints, center line and lane edges in meters and filters them to the size of a pixel, so they stay sharp up close and don't shimmer far away. There are no other markings apart from the start line.

The middle of the lane stays low in contrast so hoops, toys, coins and the rider's shadow stand out. The deck takes soft reflections from the shared environment map. It ignores most of the direct highlight from the stage's rim light, which would otherwise leave a white pool that follows the camera. The neon floor also mirrors the lit tubes along its rails.

## Models

| Model         | Use                                                                        |
| ------------- | -------------------------------------------------------------------------- |
| Rails         | One design per world, with a single small post every 30 m                  |
| Distance sign | Right side only, every 300 ft or 100 m according to the player's settings  |
| World gates   | Candy canes, neon fins or longboards on each side of a change, every 300 m |
| Threshold     | A flush enamel strip across the deck at the same change                    |
| Launch pad    | The tee platform, with a ring light that heats up while you pull back      |

Rails, signs and gates stand outside x = ±13.9, clear of the flight path. Signs keep their place on the local track and print the running distance, so the numbers jump after a wormhole and the posts don't. A sign that would land on a world gate stands 5 m before it.

All props share one `BatchedMesh` per finish. Rails, signs and gates swap to light versions in the distance.

|                                     | High   | Low    |
| ----------------------------------- | ------ | ------ |
| Peak draw calls, shadows included   | 13     | 8      |
| Peak triangles in view              | 31,800 | 10,100 |
| Peak triangles with the shadow pass | 56,800 | 10,100 |

Low quality uses the light versions everywhere, with no clear coat or cast shadows. Reduced motion holds the launch ring steady. Nothing else on the track moves by itself.

## Rebuild

[track.py](../tools/blender/track.py) builds every model and the deck texture with Blender 4.3:

```sh
blender -b --factory-startup --python tools/blender/track.py
```

It writes `public/arcade/track/track.glb` and `public/arcade/track/deck.webp`, a tiling texture with wood grain in red and soft cloud in green. Both are original work made for this game, with no imported assets.
