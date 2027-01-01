# Throwing hand

The hand in `public/grip/glove.glb` comes from a previously downloaded copy of
[Universal Base Characters by Quaternius](https://quaternius.itch.io/universal-base-characters),
released under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
The game ships only the reshaped right hand. The printed glove panels, wrist
strap, sleeve and throw poses were made for the game.

The built asset is checked in. To rebake it, install the repository's dependencies
and run the following command from the repository root with a local copy of the
rigged character.

```sh
node tools/pose-grip.mjs /path/to/base_female.glb
```

The input is a GLB conversion with a `Superhero_Female` skinned mesh,
`hand_r` wrist and individual right finger bones. The input used for this build
has SHA-256 `75ad4eee7a2caad26cdd2fe54040cdb7e866f9a8236d7d4934f4a0496b042baf`.
The converter extracts that hand, fits it to the disc in units of one disc
radius, smooths the mesh and stores the finger poses as morph targets. Its
two UV sets encode rest coordinates and thumb weights for the fabric shader.

The backhand uses a curled power grip. The forehand places two fingers under
the flight plate. Putts and approaches spread the fingers in a fan grip.
`src/grip.js` blends each pose into an open hand during release and bends
the sleeve at the cuff. `src/shot-camera.js` positions the wrist with the
held disc, then separates them for the follow-through. With reduced motion
enabled the grip stays still at address and the follow-through is hidden.

The game loads the hand once across holes and builds the sleeve locally.
If the GLB fails to load, the player can still throw and a new scene retries the load.
