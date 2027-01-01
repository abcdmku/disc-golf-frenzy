# Tournament host

The GitHub Pages build runs unranked. It uses the same tie breaks for personal bests as the tournament host and previews the placement bands. A player's local save never receives ranked credits. Local challenge completion bonuses are independent of placement.

The repository includes a host library in `src/tournament.js`. No public server, account service, replay uploader or cross-device wallet is deployed. Run `node --test tests/tournament.test.js` with Node 24 to exercise the complete validation and award cycle locally. These tests use the built-in SQLite module and the same physics and course generator as the game.

## Competition rules

Each published daily or weekly course has eight brackets, one per mode and preset. Daily events run from 00:00 UTC to the next 00:00 UTC. Weekly events run from Monday 00:00 UTC to the next Monday 00:00 UTC. The host must receive a complete replay during the event. Finishing after the cutoff leaves the round unranked. A five-minute review window follows closing.

Only the best eligible attempt per account in each bracket counts. Lower score relative to par wins. Ties go to fewer total strokes, fewer penalties, more birdies and eagles combined, then earlier server receipt time. The database's acceptance order resolves identical timestamps. Completing the rotation objective earns a separate gameplay bonus and has no effect on rank.

At least eight distinct players must finish a bracket. The top quarter rounded down, up to 100 finishers, can earn prizes. For example, a field of eight awards only first and second place. A player qualifying in several brackets gets the **single highest prize per challenge per rotation**. Awards never expire.

| Rank | Daily in-game Dollars | Daily Gems | Weekly in-game Dollars | Weekly Gems |
| --- | ---: | ---: | ---: | ---: |
| 1 | 500 | 15 | 2,500 | 50 |
| 2–3 | 350 | 10 | 1,500 | 30 |
| 4–10 | 200 | 6 | 900 | 20 |
| 11–25 | 100 | 3 | 500 | 10 |
| 26–100 | 50 | 1 | 250 | 5 |

## Host integration

The following module imports assume a script at the repository root. Use one durable SQLite database for all instances handling the same accounts and challenges.

```js
import { DatabaseSync } from 'node:sqlite'
import { challenges, makeRound } from './src/courses.js'
import * as physics from './src/physics.js'
import { Tournament, prizeInbox, tournamentProfile } from './src/tournament.js'

const db = new DatabaseSync('ranked.sqlite')
db.exec('PRAGMA busy_timeout = 5000')
const definition = challenges(Date.now()).daily[0]
const host = new Tournament(db, definition, { ...physics, makeRound })
```

1. Resolve the challenge definition and authenticated account on the server. Pin the course definition, physics version and reward configuration for the entire rotation. Keep the database outside the static site.
2. Call `host.issue({accountId, mode, preset, skills, discs})` using trusted skill levels and an array of eligible owned disc stat objects. Use a string account ID. Capture these stats once for the round and disable familiarity assistance. Only the returned header goes to the client. A new retry needs a new ticket.
3. Call `host.submit(accountId, log)` with the session account and the JSON replay. The host checks the header, rebuilds the holes, replays every shot, verifies penalties and basket entries and derives the score. A valid replay can arrive after a temporary disconnect if the ticket was issued online and the event remains open. A ticket accepts at most one replay, including across concurrent host processes. A host receiving a duplicate should look up the original acceptance in `ranked_scores` before informing a reconnecting client.
4. Filter `host.standings()` by mode and preset. Each row contains one best attempt and projected bracket rewards. Remove private IDs before displaying public standings. Call `host.disqualify(attemptId, reviewer, reason)` to log a removal before finalization. The next best valid score will count automatically.
5. After the review window and adjudication, call `host.finalize()` with the **original** definition. A transaction stores the archive and creates capped inbox awards. If the process fails, retrying either finishes the transaction or returns the existing archive.
6. Read `prizeInbox(db, accountId)` and call `host.claim(accountId)` for the selected event. A successful claim timestamps one row and returns it. Further claims return `undefined`. Claimed rows are the authoritative placement ledger. Use the composite key `(account, event)` to import these credits into a future account wallet idempotently. A server can reconcile a lost response by rereading the ledger.
7. Read `tournamentProfile(db, accountId)` for finalized history, entries, podiums, wins, best ranks, weekly finishes, both-mode top tens and claimed totals. Future one-time achievements should derive from these results and use their own claim IDs.

## Replay format

Send the exact header returned by `issue` with one additional field, `holes`. The header includes `accountId`, `attemptId`, `challengeId`, `rotation`, `seed`, `mode` and `preset`. Each element of `holes` is an array of shots in order. The tests include an executable recorder. Each shot carries these fields.

| Fields | Rules |
| --- | --- |
| `discId`, `type` | Owned disc and one of `backhand`, `forehand`, `approach`, `putt`. Realistic excludes cyborg discs. |
| `aim`, `angle`, `nose`, `hyzer` | Degrees in the ranges −180…180, −5…36, −10…10 and −45…45 respectively. |
| `power`, `timing` | 0.05…1 and −1…1. |
| `spinFactor`, `launchWobble` | Optional normalized release controls. Spin multiplier ranges from 0.65 to 1.35 and wobble from 0 to 1. Omitted values default to 1 and 0. Send both measured values for flicks. |
| `inputs` | Empty array for Realistic. For Frenzy, strictly increasing zero-based simulation ticks with optional `steer` (−1…1, held until changed) and `ability` (one activation of `speed`, `glide`, `turn` or `wind`). Record only accepted activations. |
| `end` | Final `flight.pos` with x, y and z in metres. Each coordinate must match within 1 mm. |
| `penalty`, `reset` | Physics penalty count and a boolean choosing a manual rethrow from the previous lie. A reset adds one penalty and is unavailable on a scored or penalized shot. |

The shot seed is the hole seed plus all strokes already taken on that hole, including penalties, reduced to an unsigned 32-bit integer. The host rejects early submissions whose simulated flight time exceeds elapsed server time. For bounded replay work, the host accepts up to 100 throws per hole and 60 simulated seconds per throw.

## Before enabling public play

Add authenticated sessions, server-owned account progression, request size limits, rate limiting, a versioned challenge and rules registry, player-facing connection and claim handling, and moderation with reporting and appeals. Publish filtered pseudonyms with privacy controls. The replay verifier establishes that the supplied controls could produce the submitted round. It cannot prove that a human performed the inputs. Keep authoritative acceptance, removal and credit logs for review and record rejected requests at the service boundary.
