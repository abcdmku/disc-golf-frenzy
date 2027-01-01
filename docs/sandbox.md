# Checkout simulator

The GitHub Pages game uses earned currency. It has no payment form or live checkout.
[The simulator](../src/sandbox.js) runs under Node for development tests, keeps its own
order journal in memory and never reads or writes a player save. It refuses to start
with `NODE_ENV=production`. It makes no network calls and collects no payment details.

Run `node --test tests/sandbox.test.js` from the repository root. To inspect a sample
purchase, run `node` there and enter this example.

```js
const { createSandbox } = await import('./src/sandbox.js')
const store = createSandbox()
const account = 'demo'
const quote = store.quote(account, 'US')
console.dir(quote.payload.offers, { depth: null })
const receipt = store.checkout(account, quote, {
  sku: 'pair', requestId: 'order_1', approved: true
})
store.deliver(account, receipt) // true
store.deliver(account, receipt) // false
store.restore(account)          // Two disc entitlements
store.refund(account, receipt)
store.restore(account)          // No remaining entitlements
```

## Offers and earned equivalents

All prices are fictional integer minor units for US and GB tests. The rotation
changes at midnight UTC. The same day selects the same models across accounts and
regions. Quotes disclose the exact contents before approval. An expired quote
requires a new purchase decision. An approved order retains its original contents
when delivery or a retry crosses midnight.

| Test SKU | Contents | Earned path |
| --- | --- | --- |
| `pocket`, `vault` | 25 or 100 Gems | Achievements, campaign milestones and challenge bonuses |
| `spotlight` | One level 10 disc | World shop and disc XP |
| `pair` | One level 1 disc and one level 50 disc | World shop and disc XP |
| `studio` | Liquid marble, Iridescent, Afterglow, Neon ribbon | Disc studio with earned Dollars and Gems |

Each disc's `earnedVia` gives its zero-based world, price in game Dollars, exact
offer ID and next availability in UTC milliseconds. Unlock that world by finishing
the earlier campaign courses. The earned shop lists every eligible model in each
shuffled block of eight days. The next appearance is at most 14 days away. Use
the disc in practice or rounds to gain XP up to level 50. The preview uses the
game's flight numbers and ability costs at the specified level. Strength and
technique remain player skills. Cyborg models require Frenzy. The simulator
excludes starter, Limited and Secret models.

The equivalence test samples 365 UTC rotations. It starts from an unlocked campaign
fixture with enough Dollars, buys each distinct offered model and level combination
through the earned shop, then awards practice XP and compares effective stats.
This checks availability and power parity. Campaign pacing is a separate test.

## Receipt lifecycle and limits

The simulator authenticates quotes, receipts and journal checkpoints with a
per-instance HMAC key. The checkout identity combines account and request ID.
An exact retry returns the original receipt. Changing the order under that ID
fails. Delivery and refund each take effect once. A pending refund blocks later
delivery. Restoring recomputes outstanding grants, retaining the highest active
level per model and one copy of each cosmetic. Gems are total active grants.
There is no simulator spending flow. Never add the restore result to a wallet.

For restart tests, pass a generated key to `createSandbox({ key })`, save
`store.checkpoint()`, and initialize `createSandbox({ key, checkpoint })` with
the same key and latest checkpoint. Store the key separately. This models a
single writer and relies on the test harness for checkpoint freshness.

The approval flag and account string are test inputs. A public release with
payments still needs authenticated accounts, parental controls, platform
checkout and receipt validation, actual regional offers and disclosures,
durable server transactions, refund reconciliation for spent balances,
purchase restoration across devices and support for disputes.
