import * as T from 'three'

// The whole world is made of discs. This is the only outline it uses: a flat
// round plate with a softly rolled edge, sized for whatever it becomes.
export function plate(
  radius,
  thick,
  roll = Math.min(thick / 2, radius * 0.2),
  segments = 48,
  smooth = 6,
  open = false,
) {
  const r = Math.min(roll, thick / 2)
  const points = [new T.Vector2(0, thick / 2)]
  for (let i = 0; i <= smooth; i++) {
    const a = (i / smooth) * (Math.PI / 2)
    points.push(new T.Vector2(radius - r + r * Math.sin(a), thick / 2 - r + r * Math.cos(a)))
  }
  // An open plate has no underside, for when nobody can see it.
  for (let i = 0; i <= smooth && !open; i++) {
    const a = (i / smooth) * (Math.PI / 2)
    points.push(new T.Vector2(radius - r + r * Math.cos(a), -thick / 2 + r - r * Math.sin(a)))
  }
  if (!open) points.push(new T.Vector2(0, -thick / 2))
  return new T.LatheGeometry(points.reverse(), segments)
}

// A ring whose cross-section is any closed outline of [out, along] points
// measured from its inner radius.
export function ring(inner, outline, segments = 96) {
  const points = outline.map(([out, along]) => new T.Vector2(inner + out, along))
  points.push(points[0].clone())
  const g = new T.LatheGeometry(points, segments)
  g.rotateX(Math.PI / 2)
  return g
}

// Rounded rectangle outline for ring(), starting on the inside.
export function pill(width, depth, roll, smooth = 5) {
  const out = []
  const corners = [
    [roll, -depth / 2 + roll, Math.PI],
    [width - roll, -depth / 2 + roll, Math.PI * 1.5],
    [width - roll, depth / 2 - roll, 0],
    [roll, depth / 2 - roll, Math.PI / 2],
  ]
  for (const [x, y, from] of corners)
    for (let i = 0; i <= smooth; i++) {
      const a = from + (i / smooth) * (Math.PI / 2)
      out.push([x + roll * Math.cos(a), y + roll * Math.sin(a)])
    }
  return out
}

// Toy plastic with a soft shine.
export const plastic = (extra = {}) =>
  new T.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.28, ...extra })
