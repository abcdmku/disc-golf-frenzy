# Disc Golf Frenzy audio

The game uses an original instrumental theme and designed effects generated with OpenAI Sound, along with four existing CC0 recordings. Both MP3s were edited and encoded at 48 kHz. No external audio services or sampled emergency alerts are used during play.

| File | Contents | Processing |
| --- | --- | --- |
| [green.mp3](../public/audio/green.mp3) | 32-second instrumental summer jazz-funk theme | Matched the end and beginning to the corresponding central downbeat with 160 ms transitions. |
| [fairway.mp3](../public/audio/fairway.mp3) | 63-second effects bank containing throws, basket chains, turf impacts, egg and reward chimes, button plucks, a toy siren, birds, rain, wind and thunder | Cut and levelled individual sounds, crossfaded five ambience loops and packed all clips into one file. |

The last 33 seconds of the bank use existing downloaded assets. Both collections are dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

* Woodland birds, plains gusts and forest wind come from [Nox Sound Design, Essentials Series](https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound). The three nine-second loops use excerpts of `Ambiance_Forest_Birds_Loop_Stereo.wav`, `Ambiance_Wind_Calm_Loop_Stereo.wav` and `Ambiance_Wind_Forest_Loop_Stereo.wav`.
* The hurricane tee uses the thunder recording `sfx100v2_thunder_01.ogg` from [rubberduck, 100 CC0 SFX #2](https://opengameart.org/content/100-cc0-sfx-2).

## Mixer

[The audio module](../src/audio.js) opens Web Audio on user interaction. It decodes two buffers once, reuses them across routes and suspends playback in hidden tabs. A failed download or a browser that blocks sound still allows play. On a slow connection, cues occurring before the buffers are available may be silent.

The `cues` table holds rows of start and end seconds, playback rate and volume. Several cues layer two cuts. A low-pass filter softens music while aiming in calm conditions. Daily and weekly rounds pick up the pace, with a faster mix during Frenzy storms. Ambience varies by weather and world. Pause fades out the field recording and ducks the music.

Settings store `music`, `sfx` and `siren` from 0 to 1. The warning passes through both the siren and effects controls, and `muted` applies to the whole mix. The reduced-effects option lowers the warning gain to 46% of its ordinary level. A tornado tee triggers one cartoon double swoop lasting about 1.41 seconds. Pausing, leaving the hole or hiding the tab cuts it short. Resuming after a pause does not retrigger the cue.

## Verification

Install the project's development dependencies and Playwright Chromium, then run `node tools/audio-smoke.js`. This launches headless Chromium and serves the files from memory under a simulated project subdirectory. It checks actual MP3 decoding, sample ranges for game cues, siren duration, pause cancellation and muted or resumed warning suppression.

For a listening check, start a Frenzy practice hole with tornado weather. Check that the warning matches the visual cue, then pause and resume. Try a second round with only the siren volume at zero. Throws, landings and music should still play.
