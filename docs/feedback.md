# Throw and contact audio

[feedback.js](../src/feedback.js) uses the existing effects bus, so the mute switch, effects volume, hidden-tab handling and master limiter also apply to the disc. Reduced motion attenuates these sounds to 58%. The [contact bank](../public/feedback/contacts.mp3) is a 15-second mono MP3 at 48 kHz. Decoding happens once per audio context. If Web Audio or the asset is unavailable, play continues silently.

- **Reach and release.** A soft glove sound accompanies the start of a pull. Pull speed and reach change the airflow. Release speed sets the level and brightness of the snap, and RPM shifts the pitch. A short putt omits the full drive’s rushing tail.
- **Flight.** Airspeed changes the playback rate, gain and brightness of a continuous gust. Rim speed changes the high end. Bank, heading change and wobble alter stereo position and turbulence. The changes ramp in audio time to avoid frame-rate-dependent clicks.
- **Contact.** Physics emits material, incoming velocity, time and impact strength. The sounds follow those events even when a shot bounces or slides for several seconds afterward. A skip uses a quicker surface tap. Skid texture slows and darkens as the disc loses speed, and a roller pulses with its rotation. The cage, band, pole, tree, glancing chain hit and water have distinct responses. A successful catch and a penalty still use the existing game cues.
- **Replay.** Each flight consumes its own contact stream once. Restoring the prior flight after watching a replay does not repeat its sounds. Muting consumes events, too, so turning sound back on never plays a backlog.

## Recording credits

The contact bank combines edits of existing recordings from the following [CC0](https://creativecommons.org/publicdomain/zero/1.0/) sound packs and short cuts from the original [game effects bank](audio.md). The samples were trimmed, high-pass filtered, layered, retimed and leveled. The wind and sliding regions use equal-power crossfades to loop.

| Source | Recordings |
| --- | --- |
| [Kenney, RPG Audio](https://kenney.nl/assets/rpg-audio) | `handleSmallLeather`, `handleSmallLeather2`, `cloth2`, `cloth3`, `cloth4`, `bookClose` |
| [Kenney, Impact Sounds](https://kenney.nl/assets/impact-sounds) | `impactSoft_medium_001`, `impactGeneric_light_000`, `impactWood_heavy_001`, `impactTin_medium_004`, `impactPlate_medium_000`, `impactMetal_medium_001`, `impactMetal_light_001`, `footstep_grass_001`, `footstep_snow_003`, `footstep_snow_004` |
| [Nox Sound Design, Essentials Series](https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound) | Grass, leaves and gravel walking recordings 01 and 02, plus a calm wind excerpt from the existing bank |
| [rubberduck, 100 CC0 metal and wood SFX](https://opengameart.org/content/100-cc0-metal-and-wood-sfx) | `wood_hit_03`, `metal_sheet_01`, `metal_hit_01` |
| [rubberduck, 100 CC0 SFX #2](https://opengameart.org/content/100-cc0-sfx-2) | `sfx100v2_footstep_02`, `sfx100v2_footstep_wet_01`, `sfx100v2_loop_water_01` |
| Original game effects created with OpenAI Sound | Air sweep and basket links from `fairway.mp3` |

## Listening checks

At the practice range, pull a disc back slowly, hold it, and flick forward. Compare the sound of a short putt with a high-spin drive. Try a banked throw that skips, then compare sliding on grass with ice in a blizzard. Pause in flight and after a rebound. The rushing sound should stop while paused and resume smoothly. Switch mute on during flight and confirm no missed impact plays when the sound returns.
