// Node-only checkout simulator. No provider, network, browser saves or real money.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { CATALOG, dailyOffer, stats } from './discs.js'
import { ABILITIES, abilityCost } from './physics.js'
import { COSMETICS } from './cosmetics.js'

const day = 86_400_000
const eligible = CATALOG.filter((d) => !d.starter && !['Limited', 'Secret'].includes(d.rarity))
// Fictional test prices in minor units.
const markets = {
  US: { currency: 'USD', pocket: 99, vault: 349, spotlight: 199, pair: 499, studio: 149 },
  GB: { currency: 'GBP', pocket: 79, vault: 299, spotlight: 159, pair: 399, studio: 119 },
}

function earnedOffer({ id, world }, start) {
  // The earned shop shuffles blocks independently. Search this block and the next.
  const blockSize = eligible.filter((d) => d.world === world).length
  for (let i = 0; i < 2 * blockSize - 1; i++) {
    const availableAt = start + day * i
    const offer = dailyOffer({ ledger: [] }, world, availableAt)
    if (offer.disc.id === id) return { world, cash: offer.price, availableAt, offerId: offer.id }
  }
  throw new Error('Missing earned offer for ' + id)
}

function preview({ id }, level, start) {
  const disc = stats({ inventory: { [id]: { level, xp: 0, throws: 0 } } }, id)
  const { name, world, type, rarity, speed, glide, turn, fade, cyborg } = disc
  return {
    id,
    name,
    world,
    type,
    rarity,
    speed,
    glide,
    turn,
    fade,
    cyborg,
    level,
    upgrades: { extraGlide: Number((glide - disc.base.glide).toFixed(2)) },
    traits: {
      weight: disc.weight,
      stability: disc.stability,
      frenzyOnly: cyborg,
      influence: Object.fromEntries(Object.keys(ABILITIES).map((k) => [k, abilityCost({ disc }, k)])),
    },
    earnedVia: earnedOffer(disc, start),
  }
}

function catalog(now, region) {
  if (typeof region !== 'string' || !Object.hasOwn(markets, region))
    throw new Error('Unsupported test market')
  const prices = markets[region]
  const startsAt = Math.floor(now / day) * day
  // Sorting by a per-model daily draw keeps client RNG and purchase history irrelevant.
  const [single, first, second] = eligible
    .map((d) => ({
      d,
      draw: createHash('sha256')
        .update(startsAt + '/' + d.id)
        .digest(),
    }))
    .sort((a, b) => a.draw.compare(b.draw))
    .map((entry) => entry.d)
  const cosmetics = ['face:marble', 'finish:iris', 'finish:phosphor', 'trail:neon'].map((id) => {
    const item = COSMETICS.find((c) => c.id === id)
    if (!item) throw new Error('Missing studio item ' + id)
    return { id, name: item.name, cash: item.cash, gems: item.gems }
  })
  return {
    region,
    currency: prices.currency,
    startsAt,
    endsAt: startsAt + day,
    offers: [
      { sku: 'pocket', priceMinor: prices.pocket, gems: 25 },
      { sku: 'vault', priceMinor: prices.vault, gems: 100 },
      { sku: 'spotlight', priceMinor: prices.spotlight, discs: [preview(single, 10, startsAt)] },
      {
        sku: 'pair',
        priceMinor: prices.pair,
        discs: [preview(first, 1, startsAt), preview(second, 50, startsAt)],
      },
      { sku: 'studio', priceMinor: prices.studio, cosmetics },
    ],
  }
}

function checkId(id) {
  if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(id)) throw new Error('Invalid test ID')
}

export function createSandbox({ now = Date.now, key = randomBytes(32), checkpoint } = {}) {
  if (process.env.NODE_ENV === 'production') throw new Error('Checkout simulator disabled in production')

  function timestamp() {
    const time = now()
    if (!Number.isSafeInteger(time) || time < 0) throw new Error('Invalid sandbox clock')
    return time
  }

  const mac = (data) => createHmac('sha256', key).update(data).digest()
  function sign(kind, fields) {
    const payload = { kind, ...fields }
    return { payload, signature: mac(JSON.stringify(payload)).toString('hex') }
  }

  function verify(token, kind) {
    const body = JSON.stringify(token?.payload)
    const tag = token?.signature
    if (
      !body ||
      typeof tag !== 'string' ||
      !/^[a-f0-9]{64}$/.test(tag) ||
      !timingSafeEqual(mac(body), Buffer.from(tag, 'hex'))
    )
      throw new Error('Invalid signature')
    const payload = JSON.parse(body)
    if (payload.kind !== kind) throw new Error('Unexpected sandbox document')
    return payload
  }

  const orders = new Map(checkpoint ? verify(checkpoint, 'journal').entries : [])

  function quote(account, region = 'US') {
    checkId(account)
    return sign('quote', { account, ...catalog(timestamp(), region) })
  }

  function checkout(account, quote, { sku, requestId, approved }) {
    checkId(requestId)
    const listing = verify(quote, 'quote')
    if (listing.account !== account || approved !== true)
      throw new Error('Approval required for this account')
    const offer = listing.offers.find((item) => item.sku === sku)
    if (!offer) throw new Error('Unknown offer')
    const id = account + '/' + requestId
    const previous = orders.get(id)?.receipt
    if (previous) {
      if (previous.payload.quoteSignature !== quote.signature || previous.payload.offer.sku !== sku) {
        throw new Error('Request ID already used for another purchase')
      }
      return structuredClone(previous)
    }
    const issuedAt = timestamp()
    if (issuedAt < listing.startsAt || issuedAt >= listing.endsAt)
      throw new Error('Quote outside its UTC rotation')
    const receipt = sign('receipt', {
      id,
      account,
      issuedAt,
      quoteSignature: quote.signature,
      offer,
      region: listing.region,
      currency: listing.currency,
    })
    orders.set(id, { receipt, deliveredAt: null, refundedAt: null })
    return structuredClone(receipt)
  }

  function update(account, receipt, field) {
    const payload = verify(receipt, 'receipt')
    const order = orders.get(payload.id)
    if (payload.account !== account || order?.receipt.signature !== receipt.signature) {
      throw new Error('Unknown receipt for this account')
    }
    if (order.refundedAt !== null || order[field] !== null) return false
    order[field] = timestamp()
    return true
  }

  // Reconstruct only the sandbox contribution. A refund cannot erase earned progress.
  function restore(account) {
    checkId(account)
    const inventory = {}
    const owned = new Set()
    let gems = 0
    for (const { receipt, deliveredAt, refundedAt } of orders.values()) {
      if (receipt.payload.account !== account || deliveredAt === null || refundedAt !== null) continue
      const { offer } = receipt.payload
      gems += offer.gems ?? 0
      for (const { id, level } of offer.discs ?? []) {
        if ((inventory[id]?.level ?? 0) < level)
          inventory[id] = { level, xp: 0, throws: 0, starter: false }
      }
      for (const { id } of offer.cosmetics ?? []) owned.add(id)
    }
    return { gems, inventory, owned: [...owned] }
  }

  return {
    quote,
    checkout,
    restore,
    deliver: (account, receipt) => update(account, receipt, 'deliveredAt'),
    refund: (account, receipt) => update(account, receipt, 'refundedAt'),
    checkpoint: () => sign('journal', { entries: structuredClone([...orders]) }),
  }
}
