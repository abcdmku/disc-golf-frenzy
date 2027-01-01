import * as T from 'three'
import { discCanvas, look } from './cosmetics.js'

// The grip and the disc share a unit radius. Profiles trace the section from
// the shoulder, around the nose and up the inside wall of the hollow wing.
// A driver has a wide beveled wing. A putter has a much rounder blunt edge.
const profiles = {
  distance: [
    [0.88, 0.051],
    [0.931, 0.037],
    [0.987, 0.012],
    [0.998, 0.005],
    [1, 0.001],
    [0.998, -0.003],
    [0.986, -0.008],
    [0.903, -0.026],
    [0.864, -0.039],
    [0.824, -0.058],
    [0.81, -0.069],
    [0.803, -0.072],
    [0.791, -0.072],
    [0.784, -0.068],
    [0.78, -0.059],
    [0.777, 0.017],
  ],
  fairway: [
    [0.884, 0.053],
    [0.943, 0.038],
    [0.984, 0.02],
    [0.997, 0.009],
    [1, 0.002],
    [0.998, -0.004],
    [0.988, -0.013],
    [0.914, -0.033],
    [0.874, -0.056],
    [0.86, -0.069],
    [0.851, -0.074],
    [0.832, -0.074],
    [0.822, -0.069],
    [0.818, -0.059],
    [0.814, 0.015],
  ],
  midrange: [
    [0.889, 0.055],
    [0.933, 0.047],
    [0.969, 0.036],
    [0.991, 0.022],
    [0.998, 0.011],
    [1, 0],
    [0.998, -0.009],
    [0.989, -0.023],
    [0.96, -0.042],
    [0.922, -0.059],
    [0.91, -0.073],
    [0.901, -0.078],
    [0.874, -0.078],
    [0.863, -0.072],
    [0.858, -0.06],
    [0.854, 0.013],
  ],
  putter: [
    [0.896, 0.056],
    [0.943, 0.049],
    [0.971, 0.04],
    [0.988, 0.029],
    [0.997, 0.015],
    [1, 0],
    [0.997, -0.02],
    [0.987, -0.039],
    [0.968, -0.06],
    [0.955, -0.069],
    [0.946, -0.078],
    [0.936, -0.08],
    [0.914, -0.08],
    [0.902, -0.075],
    [0.896, -0.061],
    [0.892, 0.012],
  ],
}

function shell(disc) {
  const wing = profiles[disc.type] || profiles.midrange
  const inside = wing.at(-1)[0]
  const profile = [
    [0, 0.08],
    [0.18, 0.079],
    [0.4, 0.076],
    [0.6, 0.07],
    [0.75, 0.064],
    [0.802, 0.061],
    [0.805, 0.059],
    [0.811, 0.059],
    [0.814, 0.061],
    [0.82, 0.061],
    [0.823, 0.059],
    [0.828, 0.059],
    [0.831, 0.06],
    ...wing,
    [inside - 0.003, 0.02],
    [inside - 0.012, 0.025],
    [inside - 0.032, 0.028],
    [0.65, 0.034],
    [0.44, 0.039],
    [0.24, 0.042],
    [0.07, 0.043],
    [0.044, 0.043],
    [0.04, 0.039],
    [0.034, 0.039],
    [0.03, 0.042],
    [0, 0.042],
  ].reverse()
  // Duplicate the nose ring for an invisible UV seam at the molding line.
  const seam = profile.findIndex(([r]) => r === 1)
  profile.splice(seam, 0, profile[seam])
  const segments = 144
  const geometry = new T.LatheGeometry(
    profile.map(([r, y]) => new T.Vector2(r, y)),
    segments,
  )
  const { position, normal, uv } = geometry.attributes
  const color = []
  for (let i = 0; i < position.count; i++) {
    const j = i % profile.length
    const [r, y] = profile[j]
    const top = j > seam
    const x = position.getX(i),
      z = position.getZ(i)
    // A hollow underside with occlusion concentrated at the wing root.
    const ao = !top && r <= inside && y > -0.059 ? 0.89 - 0.45 * Math.exp(-9 * (inside - r)) : 1
    color.push(ao, ao, ao)
    if (r === 1) normal.setXYZ(i, x, 0, z)
    if (!r) normal.setXYZ(i, 0, top ? 1 : -1, 0)
    uv.setXY(i, (top ? 0.25 : 0.75) + x * 0.24, 0.5 + z * (top ? -0.48 : 0.48))
    // Recesses for the illuminated cyborg drive segments.
    if (disc.cyborg && r > 0.87) {
      const a = (Math.atan2(x, z) * segments) / (2 * Math.PI)
      const depth = Math.max(0, (r - 0.87) / 0.13)
      const scale = 1 - depth * Math.max(0, Math.cos((a * Math.PI) / 6) - 0.5) * 0.09
      position.setXYZ(i, x * scale, y, z * scale)
    }
  }
  if (disc.cyborg) geometry.computeVertexNormals()
  geometry.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  return geometry
}

function foil(c, label, angle, compact) {
  c.save()
  c.fillStyle = '#fffbe3'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = '900 19px Arial,sans-serif'
  const step = compact ? Math.min(0.036, 0.33 / Math.max(1, label.length - 1)) : 0.046
  c.rotate(angle + ((label.length - 1) * step) / 2)
  for (const ch of label) {
    c.fillText(ch, 0, 414, Math.min(16, step * 390))
    c.rotate(-step)
  }
  c.restore()
}

// Project the exact Disc Studio designs onto the flight plate. Keep the
// sleeve outside the art so the illustrated cutout's baked edge highlights
// can be replaced by view-dependent reflections on the actual curved rim.
function print(disc, style) {
  const size = 768
  const atlas = document.createElement('canvas')
  atlas.width = 2 * size
  atlas.height = size
  const c = atlas.getContext('2d')
  c.fillStyle = style.rim
  c.fillRect(0, 0, size * 2, size)
  c.translate(size / 2, size / 2)
  c.scale((size * 0.48) / 450, (size * 0.48) / 450)
  const ring = (r, width, color) => {
    c.strokeStyle = color
    c.lineWidth = width
    c.beginPath()
    c.arc(0, 0, r, 0, Math.PI * 2)
    c.stroke()
  }
  for (const back of [false, true]) {
    c.save()
    if (back) c.translate(450 / 0.48, 0)
    const art = discCanvas(disc, size, style, back)
    c.save()
    c.beginPath()
    c.arc(0, 0, back ? 344 : 379, 0, Math.PI * 2)
    c.clip()
    if (style.finish === 'jewel') c.clearRect(-380, -380, 760, 760)
    c.drawImage(art, -414, -414, 828, 828)
    c.restore()
    if (!back) {
      ring(379, 5, '#09182688')
      ring(383, 2, '#fff4da')
      ring(390, 4, style.accent)
      ring(395, 1.8, '#41080047')
      ring(432, 3, '#ffe2c377')
      for (let i = 0; i < 4; i++) {
        c.save()
        c.rotate(((i + 0.5) * Math.PI) / 2)
        for (let j = -3; j <= 3; j++) {
          c.rotate(0.032)
          c.fillStyle = '#fffcedba'
          c.fillRect(-1.6, 404 + Math.abs(j) * 1.6, 3.2, 18 - Math.abs(j) * 3.2)
        }
        c.restore()
      }
      // Leave the recessed cyborg vents free of type.
      const gap = disc.cyborg ? Math.PI / 12 : 0
      const weight = disc.weight + ' G'
      if (gap) foil(c, weight, -gap, true)
      foil(c, disc.type.toUpperCase() + (gap ? '' : '   /   ' + weight), gap, disc.cyborg)
      foil(c, disc.name.toUpperCase(), Math.PI + gap, disc.cyborg)
      const numbers = [disc.speed, disc.glide, disc.turn, disc.fade].join('  ')
      foil(c, numbers, Math.PI / 2 + gap, disc.cyborg)
      foil(c, 'D G F', -Math.PI / 2 + gap, disc.cyborg)
    } else {
      ring(331, 2, '#15122b38')
      ring(333, 2, '#fffac940')
    }
    c.restore()
  }
  const texture = new T.CanvasTexture(atlas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

// A very small procedural sky/ground reflection probe keeps the lacquer
// readable without capturing and filtering six additional views per frame.
function lacquer(style, cyborg, texture, thumb, shutter) {
  const gloss = style.finish !== 'satin'
  const material = new T.MeshPhysicalMaterial({
    map: texture,
    vertexColors: true,
    roughness: gloss ? 0.28 : 0.41,
    metalness: 0.04,
    clearcoat: gloss ? 0.56 : 0.28,
    clearcoatRoughness: gloss ? 0.18 : 0.27,
    transparent: style.finish === 'jewel',
    emissive: style.glow,
    emissiveIntensity: style.intensity * 0.45,
  })
  material.onBeforeCompile = (shader) => {
    shader.uniforms.thumbAxis = thumb
    shader.uniforms.shutter = shutter
    shader.uniforms.finish = {
      value: new T.Vector4(
        style.finish === 'pearl' ? 0.45 : style.finish === 'iris' ? 1 : 0,
        style.finish === 'flake' ? 1 : 0,
        cyborg ? 1 : 0,
        gloss ? 1 : 0.66,
      ),
    }
    shader.vertexShader =
      'varying vec3 mold;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n mold = position;',
      )
    shader.fragmentShader =
      'varying vec3 mold; uniform vec4 finish, thumbAxis; uniform vec3 shutter;\n' +
      shader.fragmentShader
        // Integrate the rotating print across a short camera exposure. The
        // actual geometry, lettering, clearcoat and hand remain sharp at rest.
        .replace(
          '#include <map_fragment>',
          `
        if (shutter.z > .01) {
          vec2 origin = vec2(vMapUv.x < .5 ? .25 : .75, .5);
          vec2 offsetUV = (vMapUv - origin) * vec2(2.,1.);
          mat2 rot = mat2(shutter.x,shutter.y,-shutter.y,shutter.x);
          vec2 delta = rot * offsetUV, reverseDelta = offsetUV * rot;
          vec2 invScale = vec2(.5,1.);
          vec4 pigment = texture2D(map,vMapUv,shutter.z) * .26;
          pigment += texture2D(map,origin + delta * invScale,shutter.z) * .23;
          pigment += texture2D(map,origin + reverseDelta * invScale,shutter.z) * .23;
          pigment += texture2D(map,origin + (rot * delta) * invScale,shutter.z) * .14;
          pigment += texture2D(map,origin + (reverseDelta * rot) * invScale,shutter.z) * .14;
          diffuseColor *= pigment;
        } else {
          #include <map_fragment>
        }
      `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `
        #include <roughnessmap_fragment>
        float radius = length(mold.xz);
        float shoulder = smoothstep(.816,.89,radius);
        float angle = atan(mold.z,mold.x + 1e-6);
        float swirls = 24. * radius + sin(5. * angle + 12. * radius)
          + 3. * sin(2. * angle + 27. * radius) + .34 * sin(17. * angle);
        float dye = .5 + .3 * sin(swirls) + .2 * sin(2.74 * swirls + radius * 64.);
        float grain = fract(52.982 * fract(dot(floor(mold.xz * 207.), vec2(.0671,.00583))));
        float detail = 1. - smoothstep(.003,.011,length(fwidth(mold.xz)));
        float flake = smoothstep(.953,1.,grain) * finish.y * detail;
        diffuseColor.rgb *= .98 + .06 * detail * grain + shoulder * (.26 * dye - .11);
        roughnessFactor *= 1. - shoulder * .29 - flake * .45;
        float parting = shoulder * (1. - smoothstep(.0008,.003+fwidth(mold.y),abs(mold.y-.001)));
        diffuseColor.rgb *= 1. - .42 * parting;
        float arc = cos(12. * angle);
        float fillet = clamp(fwidth(arc),.025,.3);
        float groove = smoothstep(.42-fillet,.42+fillet,arc);
        float strips = groove * smoothstep(.881,.889,radius) * finish.z;
        diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.009,.016,.039),strips);
      `,
        )
        .replace(
          '#include <emissivemap_fragment>',
          `
        #include <emissivemap_fragment>
        float windowLine = 1. - smoothstep(.005,.015+fwidth(mold.y),abs(mold.y));
        float vents = smoothstep(.67-fillet,.67+fillet,arc) * strips;
        float emitter = 1. - smoothstep(.007,.012+fwidth(radius),abs(radius-.916));
        totalEmissiveRadiance *= (.01 + shoulder * (.21*(1.-strips) + 1.28*windowLine)
           + vents * (1.9 * windowLine + 2.8 * emitter));
      `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
        vec3 V = normalize(vViewPosition);
        vec3 R = inverseTransformDirection(reflect(-V,normal),viewMatrix);
        float fresnel = pow(1. - clamp(dot(V,normal),0.,1.),3.5);
        float halfSky = smoothstep(-.07,.055,R.y + .035*sin(23.*R.x+R.z));
        vec3 env = mix(vec3(.19,.28,.13),vec3(.57,.8,1.),halfSky);
        float cloud = sin(9.*R.x + 2.*R.y) + cos(14.*R.y+6.*R.z) + .25*cos(29.*R.x);
        float highlight = smoothstep(.73,1.85,cloud) * halfSky;
        float sunlight = max(0.,dot(R,normalize(vec3(-.74,.84,-.36))));
        vec3 foil = .57 + .43*cos(vec3(0.,2.1,4.2) + 12.*R.y + 3.*radius);
        env = mix(env,vec3(1.,.98,.91),highlight);
        env *= mix(vec3(1.),foil*1.6,finish.x);
        float polish = (.009 + .08*fresnel + .021*highlight + .069*shoulder) * finish.w;
        outgoingLight += env * (polish + .9*flake + .16*finish.x*halfSky);
        outgoingLight += vec3(1.,.89,.65)*pow(sunlight,44.)*(.16+.48*shoulder);
        // Analytic fingertip contact is smaller than a world shadow texel.
        if (thumbAxis.x > 0. && mold.y > .015) {
          vec2 p = mold.xz - thumbAxis.xy;
          vec2 joint = thumbAxis.zw - thumbAxis.xy;
          float t = clamp(dot(p, joint) / dot(joint, joint), 0., 1.52);
          float d = length(p - t * joint - vec2(.024,.034)*(1. + .42*t));
          float opacity = (1. - smoothstep(.059, .198 + t*.045, d)) * (.68-.21*t);
          outgoingLight *= 1. - opacity * vec3(1.,.95,.86);
        }
        #include <opaque_fragment>`,
        )
  }
  return material
}

export function makeDisc(disc) {
  const style = look(disc)
  const thumb = { value: new T.Vector4() }
  const shutter = { value: new T.Vector3() }
  const edgeMaterial = lacquer(style, disc.cyborg, print(disc, style), thumb, shutter)
  const model = new T.Mesh(shell(disc), edgeMaterial)
  model.castShadow = true
  model.receiveShadow = true
  function update(flight, type, settings, dt = 1 / 60) {
    if (flight) thumb.value.x = 0
    else if (type === 'forehand') thumb.value.set(0.53, 0.04, 0.77, 0.22)
    else if (type === 'putt' || type === 'approach') thumb.value.set(0.73, -0.09, 0.9, 0.13)
    else thumb.value.set(0.61, -0.024, 0.83, 0.16)
    const spinning = flight && !flight.done && !settings.reduced && settings.quality !== 'low'
    const arc = spinning ? Math.min(0.33, Math.abs(flight.spinRate || 0) * dt * 0.108) : 0
    shutter.value.set(Math.cos(arc), Math.sin(arc), arc * 4)
  }
  return { model, style, edgeMaterial, update }
}
