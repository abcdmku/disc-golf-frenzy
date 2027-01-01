# Version 3.4 implementation checklist

## In the published game

- [x] Six illustrated story scenes with captions, timed cuts, pause, skip and replay. The clubhouse tutorial covers eggs, equipping, throws, training and practice.
- [x] Five worlds, each with five named campaign courses. Each course combines a curated signature layout with seeded holes. Four presets and two modes give 200 campaign brackets. All five courses cleared on any preset open the next world.
- [x] Realistic and Frenzy flights use the same fixed 120 Hz simulation. Release timing, fit to Strength, spin, wind, orientation, elevation, disc stats, trees and surfaces affect outcomes. Replay reuses the recorded inputs without processing rewards.
- [x] Four Frenzy powers, limited steering, charge gates, cyborg discs, rotating tornadoes, blizzard conditions, hurricane gusts and a fictional siren with separate volume.
- [x] Strength drills, a training equipment purchase, nine use-based skills, a configurable practice range, analysis, disc XP, levels and bounded course familiarity.
- [x] 52 disc models including two starters, eight rarities and 15 egg pools. Odds, pity state and duplicates appear before checkout. Each world also has a rotating disclosed offer. Favorites, pins, filters and the cosmetic editor persist.
- [x] Earned Dollars and Gems, claim history, separate records by challenge/course, mode and preset, profile pins and 71 local achievements. Gross campaign payouts scale by preset. Finishing earns one star, par plus at most one per hole earns two and par or better earns three.
- [x] Seeded daily and weekly challenges across locked and unlocked worlds, course and hazard previews, objective and set bonuses, local personal bests, and rotation countdowns.
- [x] Keyboard remapping, mouse and touch play, standard gamepad controls during rounds, text scaling, reduced effects, particle density, camera controls, sound controls and imperial/metric distance.
- [x] Versioned local save, backup, replay-safe transaction IDs, automatic checkpoints, static offline cache and an isolated debug panel.

## Partial and pending

- [ ] **Online tournaments.** The [host library](tournaments.md) tests SQLite-backed ranking, replay validation, settlement and prize claims. The public game is unranked. Remaining work includes hosting and operating the service, authentication, rate limits, replay submission, moderation, appeals, global and friend views, delivery to a shared wallet, tournament badges and placement history.
- [ ] **Online synchronization.** The client rejects repeat IDs and backward claims on an intact save. Signed rotations, trusted time, protection against local edits or forward clock changes, device reconciliation and account recovery require a backend. This release has no collection of personal telemetry.
- [ ] **Real-money shop.** The [sandbox](sandbox.md) exercises fixed offers, receipts, refunds and restoration in tests only. A live checkout, provider approval, regional pricing, parental controls, validated purchase restoration and a production entitlement service remain pending. No money changes hands.
- [ ] **Further content.** Cyborg powers gain level perks. Freely assignable ability slots, optional extra powers and additional gate types are future work. The editor offers preset stencil and pattern combinations rather than a free-form multilayer paint program. The campaign finale uses a distinct storm sequence in Frenzy. Postgame play uses rotating challenges, mastery and best-score runs. Additional postgame-only variants, character customization, social competition and seasonal events remain open.
- [ ] **Tuning and support.** The flight model is tuned for a game. It has not been calibrated to professional flight measurements. Layouts use a protected central recovery lane. Ravines have shaded boundary markings, and some distant or decorative trees are visual scenery. The 2D fallback omits the 3D weather spectacle. Controller checks used a virtual standard pad. Physical controllers, slower phones, screen readers and extended human balance testing need broader coverage.

## Data guide

| Module | Editable records and units |
| --- | --- |
| [Courses](../src/courses.js) | World indices 0–4, signature tuples of name, layout, sky and slope, preset indices 0–3, base reward and difficulty. Each generated round has ID, seed, kind, preset, mode, par and holes. Holes contain tee and basket points, par, distance, grade, width, trees, hazard circles, optional gate and forecast. A replacement map can retire a bad seed. |
| [Physics](../src/physics.js) | Coordinates and horizontal displacement use meters, velocity uses m/s, time uses seconds and angles use degrees at the input boundary. Positive z is forward. Power is 0–1, timing is −1 to 1, and centered timing is zero. Abilities have cost, duration and cooldown. Weather uses a seeded wind vector, gust amplitude, temperature and a phase in flight time. |
| [Collection](../src/discs.js) | Each model row stores rarity index, unique name, Speed 1–14, Glide 1–7, Turn −5 to 1, Fade 0–5, mass in grams, color and optional cyborg flag. A model name determines the save ID. Levels cap at 50. Glide and consistency bonuses remain bounded. |
| [Eggs](../src/discs.js) | Prices are integer Dollars by world and tier. Rarity odds are percentages in ladder order. After nine misses, the next egg guarantees Rare, Epic or Legendary or better according to tier. Tier counters span worlds. Elite is unlocked in each available world and can hatch Limited at 1.75% or Secret at 0.25% before pity adjustments. Duplicates grant shards. Three shards buy a level. |
| [Progress](../src/progress.js) | Completion IDs are separate from mode and preset records. Scorecards contain strokes and penalty counts per hole. Familiarity caps at 36 campaign hole credits and a 10% reduction in release error. Distance awards use displacement to first contact and exclude penalties and practice. |
| [Cosmetics](../src/cosmetics.js) | Per-disc visual settings include palette, pattern, scale, rotation, finish, rim, glow and trail controls. Renderers read them separately from flight numbers. |
| [Storage](../src/save.js) | Version 1 uses localStorage key `disc-golf-frenzy.save` plus `.backup`. A flat v0 profile receives defaults and an opening wallet adjustment. A newer schema is protected. One serialized write contains inventory, settings, round, records, claims and wallet. Entries carry a unique ID, reason, both currency deltas, resulting balances and timestamp in UTC milliseconds. |
