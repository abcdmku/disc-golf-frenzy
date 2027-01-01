import { Circle, createElement } from 'lucide'
import { icons } from './icons.js'
const cache = new Map()
export function icon(name, size = 22) {
  const key = name + size
  if (!cache.has(key)) {
    const svg = createElement(icons[name] || Circle)
    svg.setAttribute('width', size)
    svg.setAttribute('height', size)
    svg.setAttribute('stroke-width', '2.5')
    svg.setAttribute('aria-hidden', 'true')
    cache.set(key, svg.outerHTML)
  }
  return cache.get(key)
}

// Hand-drawn menu symbols share a heavy ink edge and a highlight at top left.
const paths = {
  rocket:
    '<path d="M17 23q-7-1-14 9l13 1m9-1 1 12q10-7 8-16" fill="#f94f71"/><path d="M15 27C16 15 31 4 44 4c1 11-8 26-21 30Z" fill="#fbf5cf"/><path d="M31 7q6-3 13-3 0 7-3 13Z" fill="#ff4a46"/><circle cx="29" cy="19" r="5" fill="#38ecfe"/><path d="M11 30q-5 2-8 14 12-2 16-7Z" fill="#ff9e05"/><path d="M12 34q-3 2-4 5 5-1 7-3" stroke="none" fill="#fff974"/>',
  coin: '<circle cx="24" cy="25" r="20" fill="#dc791a"/><circle cx="24" cy="22" r="19" fill="#ffce27"/><circle cx="24" cy="22" r="14" stroke="#d48613" fill="#ffb912"/><path d="M11 16Q15 6 27 8" stroke="#fff28d" fill="none"/><path d="M24 11l3.5 7.3L36 20l-6 5.5 1 8-7-4-7 4 1-8-6-5.5 8.5-1.7Z" fill="#fff582" stroke="none"/>',
  gem: '<path d="M3 18 12 6h24l9 12-21 25Z" fill="#8055fa"/><path d="M12 8h24l7 10H5Z" fill="#f1bcff" stroke="none"/><path d="m13 8 4 10 7-10 8 10 4-10M5 18h38L24 41Z" fill="#9c55ff" stroke="#7032c9" stroke-width="1.5"/><path d="m6 19 18 21-8-21Z" fill="#cd96ff" stroke="none"/><path d="m17 19 7 21 7-21Z" fill="#b667ff" stroke="none"/><path d="M9 15l5-6h9" fill="none" stroke="#fff"/>',
  bag: '<path d="M18 12V7q0-4 6-4t6 4v5" fill="none" stroke="#f0ad4a"/><rect x="4" y="25" width="40" height="18" rx="5" fill="#b44a16"/><path d="M8 38V21Q8 7 24 7t16 14v17q0 6-6 6H14q-6 0-6-6Z" fill="#ff8828"/><path d="M12 21q1-10 12-10t12 10" stroke="#ffc564" fill="none"/><rect x="13" y="27" width="22" height="13" rx="3" fill="#ffb738"/><path d="M14 31h20M22 17h4v4h-4z" fill="white"/><path d="M30 32v3" stroke="white"/>',
  cup: '<path d="M12 9H3q0 17 13 17m20-17h9q0 17-13 17M21 26h6v10h-6z" fill="#ffc132"/><path d="M10 5h28q0 24-14 24T10 5" fill="#ffcf24"/><path d="M15 9q0 10 5 14" stroke="#fff79f" fill="none"/><path d="M24 9l2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#ff8c11" stroke="none"/><rect x="13" y="35" width="22" height="8" rx="2" fill="#e77923"/><path d="M18 39h12" stroke="#ffdf64"/>',
  play: '<path d="M10 9Q10 3 16 6L41 21Q46 24 41 27L16 42Q10 45 10 39Z" fill="#112c51"/>',
  egg: '<path d="M7 28Q7 16 18 5q6-5 12 0 11 10 11 23a17 17 0 1 1-34 0Z" fill="#fef9d8"/><path d="m8 22 9 3 7-6 7 6 9-3v8l-9 4-7-6-7 6-10-4Z" stroke="none" fill="#fb8b36"/><circle cx="23" cy="11" r="3" fill="#ffab27" stroke="none"/>',
}
export const art = (name) =>
  `<svg class="item-art" aria-hidden="true" viewBox="0 0 48 48" stroke="#0c2446" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
export const money = (n) => '$' + n.toLocaleString('en-US')
export const landscape = (world) =>
  `<div class="landscape" aria-hidden="true" style="--x:${(world % 2) * 100}%;--y:${Math.floor(world / 2) * 50}%"></div>`
