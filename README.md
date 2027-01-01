# Disc Golf Frenzy

**[Play Disc Golf Frenzy](https://abcdmku.github.io/disc-golf-frenzy/)** · Looking for the course game? [Play Disc Golf Tour](https://abcdmku.github.io/disc-golf-tour/)

Throw a disc from your home course, through eleven more lands, off the planet and into whatever comes after. Getting to the end takes weeks. This browser version is the test bed for a Roblox game.

![A plain white disc on the tee](docs/throw.webp)

## How to play

- **Throw.** Grab the disc, pull back for power and flick forward. You can also hold **Throw** or Space and let go in the green zone.
- **Fly.** Steer with A/D, the arrows, a drag or the onscreen buttons. Hold Boost or Space to climb. Slam or S dives for a rebound.
- **Chain hoops.** Each one refills fuel and pays more as the chain grows.
- **Spend coins.** Twelve discs run from Common to Secret. They share one shape in better and better finishes, fly differently and multiply the coins you earn. Three upgrades have ten levels. The fourth, Throw Power, has 40 and carries you from the Home Course toward the Singularity.
- **Spend gems.** Gems unlock eight powers, such as wormholes and wingmen. They also buy styles: gem discs, trails, auras and impacts that change how things look and never how far you throw. Nobody starts with a trail or an impact. Gems are extremely rare on the track, and each new land pays a few. The Roblox version will sell them. Here the Gems tab adds them for free, for testing.
- **Go crazy.** A Rainbow Fever charge turns the world into a rainbow and flies your disc through every hoop by itself for six seconds or more. Each one is used once. Find one on the track, which hardly ever happens, or buy it with gems. Press F, the left shoulder button or the rainbow button.

Gamepads work too: left stick to aim and steer, A to throw and boost, B to slam, Y, X and RB for powers.

Progress saves in your browser and the game runs offline after the first visit. Later lands are saved the first time you reach them. Progress from the earlier combined game carries over.

![Flying through the Red Canyon](docs/flight.webp)

## Development

```sh
npm ci
npm run dev
npm test                                # rules, saves and layout
npm run build && npm run smoke          # play the real build in a browser
node tools/arcade-balance.mjs --check   # simulate whole careers and check pacing
node tools/look.mjs '{"z":200}'         # screenshot any moment, see the file header
npm run deploy
```

- [Design and economy](docs/design.md)
- [Models, textures and credits](docs/models.md)
- [Effects](docs/effects.md), [sound](docs/sound.md), [music](docs/audio.md) and [the throwing hand](docs/grip.md)
- [Third-party notices](public/licenses/) for Three.js (MIT), Lucide (ISC and MIT), and Lilita One, Bangers and Nunito (SIL Open Font License)
