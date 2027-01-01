// Workmanship for the toys: prints, stitching, lamps, springs and milled
// edges, drawn in the shader so they stay crisp at any distance. Each block
// may change `skin` (colour), `bulge` (height in metres, which tilts the
// light), `sheen` (roughness), `metal` and `lamp` (light of its own).
export const TOOLS = `
  uniform float toyTime;
  // 1 inside an edge, softened by exactly one pixel.
  float cut(float d) { float w = clamp(fwidth(d), 1e-4, .2); return smoothstep(w, -w, d); }
  float stripe(float v, float share) { return cut(abs(fract(v) - .5) - share * .5); }
  float chance(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float fuzz(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f);
    return mix(mix(chance(i), chance(i + vec2(1, 0)), f.x), mix(chance(i + vec2(0, 1)), chance(i + vec2(1, 1)), f.x), f.y); }
  float web(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 8., b = 8.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); float d = length(g + vec2(chance(i + g), chance(i + g + 9.1)) * .8 + .1 - f);
      if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
  // One flat print per land. q runs along the cushion and across its face.
  float print(vec2 q, int land) {
    if (land == 0) return stripe((q.x + abs(q.y) * .8) * 4.3, .46); // chevrons
    if (land == 1) return stripe(length(q * vec2(1., 1.7) + .03 * vec2(fuzz(q * 7.), fuzz(q * 7. + 7.))) * 9., .42); // growth rings
    if (land == 2) return stripe(q.y * 5. + abs(fract(q.x * 4.3) - .5) * 1.3, .46); // woven zigzag
    if (land == 3) { vec2 c = fract(q * vec2(4.3, 4.) + .5) - .5; float r = length(c), a = atan(c.y, c.x); a = abs(mod(a, 1.0472) - .5236); vec2 k = r * vec2(cos(a), sin(a));
      return cut(max(min(k.y - .05, max(abs(k.y - (k.x - .18) * .9) - .045, k.x - .33)), r - .43)); } // frost stars
    if (land == 4) return cut(web(q * 5.5 + 3.) - .14); // cracks
    if (land == 5) return stripe(q.y * 4.6 + .36 * sin(q.x * 18.), .46); // swell
    if (land == 6) { vec2 p = q * 4.3; vec2 c = vec2(fract(p.x) - .5, fract(p.y * .5) * 2. - 1.), e = vec2(fract(p.x + .5) - .5, fract(p.y * .5 + .5) * 2. - 1.);
      return max(cut(abs(length(c) - .48) - .1) * step(-.2, c.y), cut(abs(length(e) - .48) - .1) * step(-.2, e.y)); } // billows
    if (land == 7) { vec2 c = abs(fract(q * vec2(3.6, 3.6) + .5) - .5); return max(cut(.44 - max(c.x, c.y)), cut(length(c - .32) - .06)); } // hull plates
    if (land == 8) { vec2 i = floor(q * 4.); vec2 c = fract(q * 4.) - .5 - (vec2(chance(i), chance(i + 3.)) - .5) * .3; float r = .2 + .16 * chance(i + 5.); return cut(abs(length(c) - r) - .07); } // craters
    if (land == 9) { vec2 i = floor(q * 4.6); vec2 c = abs(fract(q * 4.6) - .5 - (vec2(chance(i), chance(i + 3.)) - .5) * .3); return cut(sqrt(c.x) + sqrt(c.y) - .5 - .24 * chance(i + 5.)); } // stars
    if (land == 10) { float r = length(q) + .01; return stripe((atan(q.y, q.x) * 2. + log(r) * 4. - toyTime * 1.5) / 6.28318, .5); } // whirl
    if (land == 11) return stripe(log(length(q) + .02) * 1.6 + toyTime * .3, .2); // falling rings
    return cut(length(fract(q * 7.) - .5) - .27); // grip dots
  }
`

// Stitches: a raised cord with gaps, `off` away from the line it follows.
const CORD = `
  float cord(float off, float along) { return cut(abs(off) - .009) * stripe(along, .68); }
`

export const CRAFT = {
  // spot: how many pairs round, how far round the tube, 0 for tube or 1 for mat.
  ring: ({ pairs, split, fat, collars = true, land = null }) => `
    {
      float t = fract(spot.x); bool second = t > ${split.toFixed(4)};
      float size = second ? ${(1 - split).toFixed(4)} : ${split.toFixed(4)}, along = (second ? t - ${split.toFixed(4)} : t) / size;
      float reach = ${(((Math.PI * 2) / pairs) * (1.03 + fat)).toFixed(4)} * size;
      vec2 q = vec2((along - .5) * reach, (spot.y - .25) * ${(Math.PI * 2 * fat).toFixed(4)});
      float end = min(along, 1. - along) * reach;
      vec3 base = second ? toyTrim : toyMain; skin = base;
      if (${collars ? 'second' : 'false'}) {
        // A moulded collar with two bands, a lamp and a pair of screws.
        float line2 = cut(abs(end - .032) - .011); skin = mix(skin, toyMain * .8, line2); bulge -= .05 * line2;
        float r = length(q), cup = cut(r - .066), bulb = cut(r - .047);
        skin = mix(skin, vec3(.09, .06, .25), cup); bulge += .07 * cup - .04 * bulb;
        float blink = .35 + .65 * pow(.5 + .5 * sin(toyTime * 5. - floor(spot.x) * ${((Math.PI * 2) / pairs).toFixed(4)}), 3.);
        skin = mix(skin, vec3(1., .86, .42), bulb); lamp += vec3(1.7, 1.1, .35) * bulb * blink; bulge += .09 * bulb * sqrt(max(0., 1. - r * r / .0023));
        float s = length(vec2(q.x, abs(q.y) - .128)), head = cut(s - .019); skin = mix(skin, vec3(.78, .82, .92), head); metal = max(metal, head * .7);
        bulge += .05 * head; skin *= 1. - .6 * head * cut(abs(q.x + q.y * .6 - sign(q.y) * .077) - .004);
      } else {
        float p = print(q, ${land === null ? 'int(toyLand + .5)' : land}) * smoothstep(.075, .1, end);
        // Pale colours get a darker print, strong ones a lighter print.
        vec3 stamp = dot(base, vec3(.3, .59, .11)) > .62 ? base * vec3(.5, .58, .72) : mix(base * 1.1, vec3(1.), .4); skin = mix(base, stamp, p); bulge += .012 * p;
        ${land === null ? 'if (toyLand > 3.5 && toyLand < 4.5) lamp += vec3(1.5, .42, .05) * p * (.6 + .4 * sin(toyTime * 3. + q.x * 20.));' : ''}
        float hem = cut(end - .055); skin = mix(skin, base * .62, hem); bulge -= .03 * hem;
        float sew = cord(end - .036, q.y * 16.); skin = mix(skin, vec3(1., .96, .86), sew); bulge += .045 * sew;
      }
      // A soft sheen across the top of the tube.
      skin *= toyColor * max(.62, 1.05 - .45 * q.y * q.y / ${(fat * fat * 4).toFixed(4)});
    }`,
  // The bounce pad: springs all round a stretched, woven target.
  mat: `
    if (spot.z > .5) {
      vec2 q = toyAt.xz; float r = length(q), a = atan(q.y, q.x) / 6.28318;
      skin = mix(vec3(.05, .2, .95), vec3(1., .95, .82), cut(abs(r - .36) - .045)); skin = mix(skin, vec3(1., .72, .04), cut(r - .17));
      float ray = cut(abs(fract(a * 10.) - .5) * r * .63 - (r - .41) * .32) * cut(r - .53) * cut(.43 - r); skin = mix(skin, vec3(1., .95, .82), ray);
      float weave = sin(q.x * 150.) * sin(q.y * 150.); bulge += .012 * weave * smoothstep(40., 10., vViewPosition.z); skin *= .93 + .07 * weave;
      float hem = cut(abs(r - .562) - .022); skin = mix(skin, vec3(1., .2, .3), hem); bulge += .05 * hem; float sew = cord(r - .562, a * 90.); skin = mix(skin, vec3(1., .96, .86), sew);
      float gap = cut(.584 - r); skin = mix(skin, vec3(.05, .03, .16), gap);
      float s = (fract(a * 26.) - .5) * r * .242, coil = cut(abs(s) - .03) * gap; float wind = .5 + .5 * sin(r * 190. + s * 70.);
      skin = mix(skin, mix(vec3(.62, .34, .05), vec3(1., .82, .3), wind), coil); bulge += .06 * coil * wind; metal = max(metal, coil * .6);
    }`,
  // The popper: glowing gaps, quilted pillows and a live button on each.
  ball: (panels) => `
    {
      vec3 d = normalize(toyAt), c = vec3(0.); float one = 0., two = 0.;
      ${panels}
      vec3 u = normalize(cross(c, vec3(.31, .87, .22))), v = cross(c, u); float a = atan(dot(d, v), dot(d, u)) / 6.28318, r = acos(clamp(one, -1., 1.)), e = one - two;
      float beat = .5 + .5 * sin(toyTime * 6.);
      float sew = cord(e - .17, a * 34.); skin = mix(skin, vec3(1., .94, .8), sew); bulge += .04 * sew;
      float cup = cut(r - .205), bulb = cut(r - .135); skin = mix(skin, vec3(.1, .06, .26), cup); bulge += .11 * cup; metal = max(metal, .3 * cup);
      float tooth = cut(abs(r - .17) - .012) * stripe(a * 12., .5); skin = mix(skin, vec3(1., .78, .2), tooth);
      skin = mix(skin, vec3(1., .75, .2), bulb); bulge += .14 * bulb * sqrt(max(0., 1. - r * r / .0183)); lamp += vec3(2.1, 1., .12) * bulb * (.25 + .75 * beat);
      float gap = smoothstep(.1, .045, e); skin *= 1. - gap; lamp = mix(lamp, vec3(2.6, 1.35, .16), gap);
    }`,
  // The coin: sunburst face, beaded rim, milled edge and a passing glint.
  coin: `
    {
      float r = length(toyAt.xy), a = atan(toyAt.y, toyAt.x) / 6.28318; bool bolt = toyColor.b > .6; metal = .25;
      if (!bolt) {
        float ray = stripe(a * 16., .5) * cut(r - .71) * cut(.1 - r); skin = mix(skin, skin * vec3(1., .82, .4), ray * .6); bulge += .01 * ray;
        float bead = cut(length(vec2((fract(a * 28.) - .5) * r * .2244, r - .87)) - .052); skin = mix(skin, vec3(1., .9, .42), bead); bulge += .06 * bead;
        float mill = stripe(a * 46., .5) * cut(.965 - r); skin *= 1. - .42 * mill; bulge -= .05 * mill;
        float groove = cut(abs(r - .745) - .016); skin *= 1. - .45 * groove;
      }
      float glint = toyAt.x + toyAt.y * .55 - (mod(toyTime * 1.5, 5.) - 1.9); lamp += vec3(.9, .8, .5) * smoothstep(.16, .0, abs(glint));
    }`,
  // The gem: light bouncing about inside, and a star that slides with you.
  gem: `
    {
      vec3 flatN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), ray = reflect(-normalize(vViewPosition), flatN);
      float fire = pow(.5 + .5 * sin(dot(ray, vec3(9., 13., 7.)) + toyTime * 1.6), 6.); lamp += mix(vec3(.9, .2, 1.3), vec3(.5, .9, 1.4), .5 + .5 * sin(ray.x * 8.)) * fire * .8;
      vec2 q = toyAt.xz; float r = length(q); skin = mix(skin, vec3(1.), .3 * cut(abs(r - .36) - .02) * step(.45, toyAt.y));
    }`,
  // The fever charge: every colour chasing round the rope, in candy stripes.
  twist: `
    {
      vec3 hue2 = .5 + .5 * cos(6.28318 * (spot.x * 2. - toyTime * .5 + vec3(0., .33, .67)));
      float twine = stripe(spot.x * 26. + spot.y * 2. - toyTime * .8, .36); skin = mix(hue2 * hue2 * 1.1, vec3(1.), .8 * twine); bulge += .03 * twine; lamp += hue2 * hue2 * .5;
    }`,
  // The swoosh: a white keel line and arrows racing along it.
  swoosh: `
    {
      float side = abs(abs(spot.y - .5) * 2. - .5) * 2.; // 0 on the faces, 1 on the edges
      float arrow = stripe(spot.x * 6.5 - side * .55 - toyTime * 2.4, .36) * smoothstep(.04, .2, spot.x) * smoothstep(.97, .8, spot.x);
      skin = mix(skin, mix(skin, vec3(1.), .62), arrow); bulge += .04 * arrow; lamp += skin * arrow * .28;
      float keel = cut(.83 - side); skin = mix(skin, vec3(.02, .12, .55), keel); bulge -= .03 * keel;
    }`,
}
export const SHARED = TOOLS + CORD
