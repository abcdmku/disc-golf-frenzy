# Music and menu sounds

[The audio module](../src/audio.js) plays an original instrumental theme and the menu sounds, and owns the mixer that [the flight sounds](sound.md) go through. The theme and the designed effects were generated with OpenAI Sound. Both MP3s were edited and encoded at 48 kHz. Nothing contacts an audio service during play.

| File                                       | Contents                                      | Processing                                                                                   |
| ------------------------------------------ | --------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [green.mp3](../public/audio/green.mp3)     | 32-second instrumental summer jazz-funk theme | Matched the end and beginning to the corresponding central downbeat with 160 ms transitions. |
| [fairway.mp3](../public/audio/fairway.mp3) | 63-second effects bank                        | Cut and levelled individual sounds, crossfaded the loops and packed all clips into one file. |

Frenzy plays two cues from the effects bank: `click` on every button press and `xp` after a garage purchase. The other clips, and the weather and course settings in the module, date from when this game shared its code with Disc Golf Tour. Nothing in Frenzy triggers them.

The last 33 seconds of the bank use downloaded recordings, all dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

- Woodland birds, plains gusts and forest wind come from [Nox Sound Design, Essentials Series](https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound). The three nine-second loops use excerpts of `Ambiance_Forest_Birds_Loop_Stereo.wav`, `Ambiance_Wind_Calm_Loop_Stereo.wav` and `Ambiance_Wind_Forest_Loop_Stereo.wav`.
- The thunder is `sfx100v2_thunder_01.ogg` from [rubberduck, 100 CC0 SFX #2](https://opengameart.org/content/100-cc0-sfx-2).

## Mixer

Downloads start with the page, but Web Audio opens on the first press or key, as browsers require. Each file is decoded once and on its own, so one bad file can't silence the other. A failed download or a browser that blocks sound still allows play. Cues that come before the bank is ready stay silent.

Music and effects have their own volume, and a limiter sits at the end. Opening the garage, settings, help or pause lowers the music and muffles it with a low-pass filter until the dialog closes. Hiding the tab suspends all sound.

Settings store `music` and `sfx` from 0 to 1, and `muted` covers the whole mix.

## Listening check

Press any button and listen for the click and the music. Open the garage and the music should drop back. Buy something for the chime, close the garage and the music should return. Mute, switch tabs and come back. Nothing should play until you unmute.
