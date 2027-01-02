// Powers any disc can carry. Gems unlock them, upgrade them and open more
// slots. Active ones get a button in flight. The rest just work.
export const POWERS = [
  {
    id: 'warp',
    icon: 'Orbit',
    name: 'Warp Drive',
    rarity: 'Signature',
    active: true,
    prices: [5, 15, 30, 60, 100, 160, 240, 350],
    description: 'Open a wormhole for 1 gem. Each repeat costs double and skips half as far.',
    color: '#a04dff',
  },
  {
    id: 'rockets',
    icon: 'Flame',
    name: 'Afterburn',
    rarity: 'Rare',
    active: true,
    prices: [25, 50, 100],
    description: 'Burn hard for two seconds.',
    levels: ['1 burn a run', '2 burns a run', '3 burns a run'],
    color: '#ff5a3c',
  },
  {
    id: 'charge',
    icon: 'Waves',
    name: 'Shockwave',
    rarity: 'Uncommon',
    active: true,
    prices: [15, 35, 70],
    description: 'A blast that kicks you back into the sky.',
    levels: ['1 blast a run', '2 blasts a run', '3 blasts a run'],
    color: '#ffb02e',
  },
  {
    id: 'wings',
    icon: 'Feather',
    name: 'Featherweight',
    rarity: 'Common',
    prices: [10, 25, 50],
    description: 'Fall slower and keep more speed as you descend.',
    levels: ['12% slower fall', '24% slower fall', '36% slower fall'],
    color: '#4de3ff',
  },
  {
    id: 'spring',
    icon: 'ChevronsUp',
    name: 'Second Wind',
    rarity: 'Epic',
    prices: [40, 80, 140],
    description: 'Springs you back up when you would have stopped.',
    levels: ['1 rescue a run', '1 big rescue', '2 big rescues'],
    color: '#5dffa6',
  },
  {
    id: 'wingmen',
    icon: 'CircleDot',
    name: 'Wingmen',
    rarity: 'Rare',
    prices: [25, 50, 100],
    description: 'Two small discs fly beside you and widen your reach.',
    levels: ['Small reach', 'Medium reach', 'Huge reach'],
    color: '#ff86d3',
  },
  {
    id: 'gyro',
    icon: 'RefreshCw',
    name: 'Steady Spin',
    rarity: 'Uncommon',
    prices: [15, 35, 70],
    description: 'Save your chain for 6 seconds and earn 200 points on the next hoop.',
    levels: ['1 save a run', '2 saves a run', '3 saves a run'],
    color: '#7f9bff',
  },
  {
    id: 'lucky',
    icon: 'Coins',
    name: 'Payday',
    rarity: 'Legendary',
    prices: [60, 120, 200],
    description: 'Every run pays extra coins.',
    levels: ['+20% coins', '+35% coins', '+50% coins'],
    color: '#ffe14a',
  },
]
// Rainbow Fever is used up, not equipped: a few seconds of flying itself
// through every hoop. Found on the track very rarely, or bought here.
export const FEVER_PACKS = [
  { count: 1, gems: 40 },
  { count: 3, gems: 100 },
]
// Cost in gems of the second and third attachment slot.
export const SLOT_PRICES = [30, 90]
export const powerById = (id) => POWERS.find((p) => p.id === id)

// What the Roblox version will sell. This test build adds them for free.
export const GEM_PACKS = [
  { gems: 50, robux: 49 },
  { gems: 160, robux: 129 },
  { gems: 450, robux: 299 },
  { gems: 1200, robux: 699 },
]
