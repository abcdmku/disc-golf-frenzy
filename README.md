# Disc Golf Frenzy

[Play Frenzy Arcade](https://abcdmku.github.io/disc-golf-frenzy/frenzy.html) · [Play Disc Golf Frenzy](https://abcdmku.github.io/disc-golf-frenzy/play.html)

A single-player 3D disc golf adventure for desktop and mobile browsers. Pick **Play** for the clubhouse. Your first $100 buys a Basic egg for $50. Skip and Pip are free starter discs, so you can always play a round.

## Frenzy Arcade

![A disc ready to throw on Splash Coast](docs/frenzy.webp)

Throw as far as you can in one shot. Chain hoops, collect coins and Warp Cores, and bounce off bombs, trampolines, rockets, balloons, magnets and mystery boxes to keep moving. You can start from the home screen or clubhouse without interrupting a golf round.

- **Throw.** Grab the disc, pull back for power and flick forward. A straight, fast flick adds speed. You can also hold **Throw** or Space and release in the green zone. Arrow keys set loft and aim.
- **Fly.** Steer with A/D, the arrows, a drag or the onscreen buttons. Hold Boost or Space to climb. Hit Slam or S to dive for a rebound. Hoops refill fuel and recharge Slam.
- **Collect discs.** Twelve discs run from Common to Secret. Each has its own speed, glide, bounce and steering, and rarer ones multiply every coin you earn.
- **Upgrade.** Coins buy ten levels each of Power Rim, Rubber Bumper, Jet Nozzles and Tractor Coils. They bolt onto whichever disc you throw.
- **Attach power-ups.** Warp Cores unlock eight parts, including rockets, wings, a boom charge and Warp Drive. Clip on up to three. Active ones get a button in flight (E, Q or R). Cores float off the main line, and every sixth hoop in a chain earns one.
- **Open a wormhole.** Warp Drive spends cores in flight to jump from 1,378 ft up to 4,921,260 ft. Each extra wormhole in the same run costs twice as many. Hold Boost in the tunnel for 50% more. Every eighth one is a supernova with double the range.
- **Throw again.** Same track repeats the course. Finished runs save in this browser. Leaving mid-flight forfeits the run. **Start over** in the garage clears Frenzy progress and keeps your golf save.

![Opening a wormhole with Warp Cores](docs/frenzy-warp.webp)

On a standard gamepad, use the left stick to aim and steer, A to throw and boost, B to slam, Y, X and RB for power-ups and Start to pause. Escape pauses on the keyboard.

## Playing a round

![Disc Golf Frenzy on the tee](docs/tee.webp)

1. In the clubhouse, choose Realistic or Power Golf. **Tee off** starts the suggested course. **Worlds & courses** lets you pick a course and a 3-, 5-, 7- or 9-hole preset.
2. Choose a disc and shot style. Drag the course horizontally to aim and vertically for loft. Open the map to check elevation and tap a line to the basket or a safe layup.
3. **Flick the disc up** with a finger or mouse to throw at the selected power. To set power by hand, pull down first. The mint mark shows the selected power. A fast, straight flick adds spin. Finishing to one side pulls the shot that way. A crooked stroke adds wobble. You can also use **Throw** and select **Release** as the marker crosses the center of the meter.
4. Land in the basket in as few strokes as possible. Sand slows landings, ice extends them, and water, ravines and out-of-bounds shots cost an extra stroke. After a bad lie, use Pause to return to your previous lie with a penalty.
5. Finish all five courses in a world to open the next one. Any score, mode or preset counts. The clubhouse resumes your most recent saved round. Practice has a separate tee and leaves that checkpoint alone.

| Action | Keyboard | Standard gamepad in a round |
| --- | --- | --- |
| Aim or steer | A / D or left / right | Left stick horizontally |
| Power | W / S or up / down | Left stick vertically |
| Lower or raise release angle | Q / E | Bumpers |
| Start timing, then release | Space or Enter twice | A twice |
| Disc or shot style | Select the disc or style control | B or X |
| Plan your line | M | Map button on screen |
| Replay last throw | R | Y |
| Pause | Esc | Start |
| Power Golf powers in flight | 1 / 2 / 3 / 4 | A / B / X / Y |

Touch controls are on the course. Change bindings in **Settings → Keyboard controls**. Standard gamepad support was tested with simulated inputs. Use the D-pad and A in round dialogs.

Tap the eye to switch between following the disc and watching from your lie. Use **Replay** for an alternate angle with slow motion at impact. The graph button beside Replay opens **Shot review**. The gold line shows the actual path. White dashes show the optional guide, which omits gusts, steering, skips and the last part of the flight.

A right-handed backhand on a neutral disc typically turns right at high speed, then fades left. A forehand reverses the spin. Try the same line with a higher nose angle, a different bank or a slower flick. Check the launch speed, RPM, carry and height in the review.

Realistic locks the trajectory at release. In Power Golf, spend up to 100 influence per throw on steering and timed powers. A gate can refill 30. Skills, discs and the wallet are shared. Records and distance awards stay separate by mode.

| Power | Cost before perks | Duration | Cooldown |
| --- | ---: | ---: | ---: |
| Speed | 35 | 0.65 s | 2.6 s |
| Glide | 30 | 1.8 s | 3.4 s |
| Turn | 20 | 1.3 s | 2 s |
| Wind | 25 | 2.2 s | 3.5 s |

Activate powers while airborne from 0.1 to 9 seconds after release. Cyborg perks lower costs for Speed at level 1, Glide at 5 and Turn at 10. Weather notices appear on screen even with audio muted.

## Run and test

Use Node 24 and npm. Vite builds static files with relative URLs, including a separate 3D gameplay bundle. Three.js renders the course over WebGL2. A Canvas map supports devices without WebGL2. Plain JavaScript modules keep the same fixed-step simulation available to the game and Node tests.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. For an isolated test session, append `?debug=1` and use the Debug button or F2. The test panel changes weather, courses, gear and currency, and can inspect live flights. It never writes to the normal profile.

```sh
npm test
node tools/balance.js
npx playwright install chromium
npm run build
npm run smoke
node tools/check-play.mjs
node tools/arcade-smoke.mjs
node tools/warp-smoke.mjs
node tools/arcade-balance.mjs
node tools/audio-smoke.js
node tools/feedback-smoke.mjs
node tools/throw-smoke.mjs
npm run preview
```

The production smoke test runs under a project subpath. It checks the offline cache, first egg, equipment, remapping, 3D throw, checkpoint reload, tornado practice, ability cost, debug isolation and mobile challenge layout. To check the deployed site, set `GAME_URL` to its full URL with a trailing slash before running `npm run smoke`.

The arcade smoke test checks a launch, a purchase, saved-round isolation and offline reload. The warp test opens a fresh browser profile with test bolts, buys all eight drive levels and Air Shark, reloads and flies through a slingshot. Set `TOUCH=1` for emulated touch, `FLAT=1` to disable WebGL or `CAPTURE=1` to write screenshots to `.tmp/`. The [arcade balance report](docs/arcade-balance.md) describes the simulated upgrade paths.

The throw test plays the first hole, including tap-to-aim, a canceled grab, a drive, shot review, replay, a direct flick putt and the next tee. Set `TOUCH=1` for emulated touchscreen input and `CAPTURE=1` to save verification images in `.tmp/`.

**Manual smoke test.** Play Clover Run, save after hole one and reload. Resume, finish the round and check the wallet, scorecard and profile. Play the same course in Power Golf, steer and boost. Check both personal bests. Replay a daily challenge and confirm the one-time bonus only posts once. Test a tornado at the practice range with the siren muted.

## Publishing and saves

The source branch is `main`. Run `npm run deploy` with write access to publish the compiled site to the `gh-pages` branch. GitHub Pages serves its root directory. Pushing source alone does not change the live game.

A production service worker caches the game, scenery and sound after an online visit. The direct `play.html` and `frenzy.html` links request the current build online and fall back to cached copies offline. Close existing game tabs to let a downloaded update activate. Browser storage holds one local profile, a backup and the latest settled lie. Clearing site data erases progress. Avoid simultaneous play in multiple tabs. A stale tab is prevented from overwriting newer progress.

Three daily courses reset at 00:00 UTC. Five weekly courses reset Monday at 00:00 UTC. The local game uses the device clock. The **Tournament** tab shows local records and explains placement rules. Global ranking, shared accounts and real-money payments are unavailable in this release.

## Development notes

- [Frenzy Arcade physics and progression](docs/arcade-balance.md), [track](docs/arcade-track.md), [islands](docs/arcade-land.md), [sky](docs/arcade-sky.md), [gadgets](docs/arcade-gadgets.md), [hoops and bolts](docs/arcade-loot.md), [discs](docs/arcade-skins.md), [upgrades and power-ups](docs/arcade-parts.md), [effects](docs/arcade-effects.md) and [sound](docs/arcade-sound.md)
- [Implementation checklist, known limits and data formats](docs/implementation.md)
- [Balance and clearability simulations](docs/balance.md)
- [Example save](docs/example-save.json)
- [Tournament validation and settlement library](docs/tournaments.md)
- [Development checkout simulator](docs/sandbox.md)
- [Throwing hand](docs/grip.md), [landmarks](docs/landmarks.md), [sky paintings](docs/skies.md), [ground textures](public/turf/CREDITS.txt) and [release and impact sounds](docs/feedback.md)
- [3D models and textures](docs/scenery-assets.md), [music and field recordings](docs/audio.md) and [menu art](docs/art.md)
- [Third-party notices](public/licenses/) for Three.js (MIT), Lucide (ISC and MIT), and Lilita One, Bangers and Nunito (SIL Open Font License). The downloadable nature models and field recordings are CC0. Artwork, disc designs, soundtrack and designed game cues were created for this project.
