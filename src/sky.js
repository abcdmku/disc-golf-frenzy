import * as T from 'three'

// name, zenith, valley haze, height of the horizon in the painted strip
const regions = [
  ['meadow', 0x0062cd, 0xace3e2, 0.23],
  ['woodland', 0x3e92cd, 0xa4d6d7, 0.25],
  ['canyon', 0x2442a7, 0xf7b99a, 0.19],
  ['glacier', 0x0c8ed9, 0xafdaf1, 0.255],
  ['tempest', 0x463890, 0x958abe, 0.235],
]

// Project a level, distant panorama onto the celestial sphere. The same function
// is called by the water shader using a reflected ray, in linear light. Allow
// 9% of each end to overlap so even an about-face has no texture discontinuity.
export const skyGLSL = `
  uniform sampler2D skyMap;
  uniform sampler2D skyDeck;
  uniform vec3 skyZenith, skyFog;
  uniform vec2 skyOrigin, skyDrift;
  uniform float skyCover, skyVisibility, skyLoaded;
  uniform vec3 skyTint;
  vec3 skyRadiance(vec3 dir) {
    float az = atan(dir.x, -dir.z + 1.e-7);
    float h = asin(clamp(dir.y, -1., 1.));
    float longitude = az * 0.47746483 + skyOrigin.x;
    float u = fract(longitude + .05) - .05;
    float v = h * 1.68 + skyOrigin.y;
    // Use derivatives of the continuous angular coordinates. Implicit LOD
    // would pick the coarsest mip at the azimuth seam and leave a dark line.
    vec2 d = vec2(longitude * .91, v);
    vec2 dx = dFdx(d), dy = dFdy(d);
    dx.x -= round(dx.x / 2.73) * 2.73;
    dy.x -= round(dy.x / 2.73) * 2.73;
    vec2 uv = vec2(.045 + u * .91, v);
    vec3 col = textureGrad(skyMap, uv, dx, dy).rgb;
    if (u < .05) {
      vec3 right = textureGrad(skyMap, uv + vec2(.91, 0.), dx, dy).rgb;
      col = mix(right, col, smoothstep(-.05,.05,u));
    }
    vec3 high = skyZenith * (1.08 - .56 * smoothstep(.34, 1.44, h));
    float highBlend = smoothstep(.84,1.,v);
    vec3 gradient = mix(skyFog, high, smoothstep(-.1, .45, h));
    col = mix(gradient, mix(col, high, highBlend), skyLoaded);
    float sun = max(0.,dot(dir, normalize(vec3(-.74, .84, -.36))));
    // Stereographic projection keeps the cloud deck continuous over the poles.
    mat2 spin = mat2(skyDrift.x, -skyDrift.y, skyDrift.y, skyDrift.x);
    vec2 deckUv = .5 + spin * vec2(dir.x,-dir.z) * .62 / (1. + max(.26,dir.y));
    vec3 cloud = texture(skyDeck, deckUv).rgb;
    // Key the blue gaps by their missing red channel. Preserve the light
    // underneath where the two banks first overlap, avoiding dark fringes.
    float cover = smoothstep(.31,.54,h) * smoothstep(.05,.245,cloud.r);
    vec3 billow = cloud * skyTint;
    col = mix(col, mix(max(col,billow),billow,smoothstep(.34,.53,h)),cover);
    col += vec3(1., .84, .61) * (.095 * pow(sun, 6.) + .45 * pow(sun, 48.) +
                              2. * pow(sun, 720.) + 1.8 * smoothstep(.99974,.99994,sun)) *
                              (1. - cover)*(1.-skyCover);
    float gray = dot(col, vec3(.2126, .7152, .0722));
    vec3 rain = vec3(.75,.86,1.) * (.06 + gray * .31) + col * .11;
    col = mix(col, rain, skyCover);
    float banks = mix(1.,.32, smoothstep(-.06,.24,h));
    float fog = .5*(1.-smoothstep(-.03,.065,h))+.5*(1.-smoothstep(-.055,.19,h)) + skyVisibility*banks;
    return mix(col, skyFog, clamp(max(fog, 1. - smoothstep(.0,.09,v)),0.,1.));
  }
`

export function createSky(group, hole, settings, biome, overcast = 0) {
  const [name, zenith, fog, horizon] = regions[hole.world]
  const winter = ['snow', 'blizzard'].includes(hole.weather.type)
  const storm = hole.world === 4
  // Adjacent holes can have consecutive seeds. Space their views around
  // the range by a golden turn, keeping the overlap outside the tee view.
  const bearing = (Math.imul(hole.seed, 17033) >>> 0) / 4294967296
  const yaw = 0.27 + 0.56 * ((bearing + 0.618034 * hole.index) % 1)
  const wind = hole.weather.wind
  const drift = (wind.x < 0 ? -1 : 1) * (0.002 + Math.hypot(wind.x, wind.z) * 0.0008)
  let phase = (yaw - 0.5) * 1.6 + hole.world * 0.73
  const uniforms = {
    skyMap: { value: null },
    skyDeck: { value: null },
    skyDrift: { value: new T.Vector2(Math.cos(phase), Math.sin(phase)) },
    skyTint: { value: new T.Color(storm ? 0xc0a2f1 : hole.world === 2 ? 0xffc0ba : 0xffffff) },
    skyLoaded: { value: 0 },
    skyOrigin: { value: new T.Vector2(yaw, horizon) },
    skyZenith: { value: new T.Color(zenith) },
    skyFog: { value: new T.Color(fog).lerp(new T.Color(0x9489ad), overcast * 0.72) },
    skyCover: { value: overcast * (winter ? 0.38 : storm ? 0.33 : 0.98) },
    skyVisibility: { value: overcast * (winter ? 0.9 : 0.43) },
  }
  const geometry = new T.BoxGeometry(2, 2, 2)
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms,
    vertexShader: `
      varying vec3 direction;
      void main(){
        direction=position;
        vec4 clip=projectionMatrix * vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,
    fragmentShader: `
      ${skyGLSL}
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(skyRadiance(normalize(direction)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  const sky = new T.Mesh(geometry, material)
  sky.frustumCulled = false
  sky.renderOrder = 100
  group.add(sky)
  let done = false
  const base = import.meta.env?.BASE_URL ?? './'
  const loader = new T.TextureLoader()
  const map = loader.load(
    base + 'skies/' + name + '.webp',
    (texture) => {
      if (done) return texture.dispose()
      uniforms.skyMap.value = texture
      uniforms.skyLoaded.value = 1
    },
    undefined,
    () => {},
  )
  map.colorSpace = T.SRGBColorSpace
  const deck =
    settings.quality === 'low'
      ? null
      : loader.load(base + 'skies/cirrus.webp', (texture) => {
          if (done) return texture.dispose()
          uniforms.skyDeck.value = texture
        })
  if (deck) deck.colorSpace = T.SRGBColorSpace
  return {
    uniforms,
    skyGLSL,
    update(camera, dt = 1 / 60) {
      // The valley is about a kilometre away. An elevated chase camera reveals
      // its lower slopes without picking up the motion of near-field trees.
      uniforms.skyOrigin.y = horizon + camera.position.y * 0.0016
      if (deck && !settings.reduced) {
        phase += dt * drift
        uniforms.skyDrift.value.set(Math.cos(phase), Math.sin(phase))
      }
    },
    dispose() {
      done = true
      sky.removeFromParent()
      map.dispose()
      deck?.dispose()
      material.dispose()
      geometry.dispose()
    },
  }
}
