import * as T from 'three'

// Photo-scanned ground, one layer each. `coat` holds colour, `form` holds the
// surface direction in red and green and its height in blue.
export const LAYERS = [
  'grass',
  'moss',
  'sand',
  'cliff',
  'slab',
  'snow',
  'ice',
  'basalt',
  'tiles',
  'deck',
  'pier',
  'plate',
  'bark',
]
export const layer = (name) => LAYERS.indexOf(name)
// Scanned models borrow these for fine grain up close.
export const grain = { coat: { value: null }, form: { value: null } }

function stack(size, gpu, srgb) {
  const t = new T.DataArrayTexture(null, size, size, LAYERS.length)
  t.format = T.RGBAFormat
  t.type = T.UnsignedByteType
  t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.magFilter = T.LinearFilter
  t.minFilter = T.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.anisotropy = Math.min(size > 512 ? 8 : 2, gpu.capabilities.getMaxAnisotropy())
  // Reserve the space now. Pictures are copied in as they arrive.
  t.source.dataReady = false
  t.needsUpdate = true
  return t
}

export function createSurfaces(gpu, { low }) {
  const size = low ? 512 : 1024
  const coat = stack(size, gpu, true)
  const form = stack(size, gpu, false)
  grain.coat.value = coat
  grain.form.value = form
  const abort = new AbortController()
  const at = new T.Vector3()
  async function fill(target, file, index) {
    const url = new URL(`./world/ground/${file}.webp`, document.baseURI)
    const response = await fetch(url, { signal: abort.signal })
    if (!response.ok) throw new Error(`${file} ${response.status}`)
    const picture = await createImageBitmap(await response.blob(), {
      resizeWidth: size,
      resizeHeight: size,
      resizeQuality: 'high',
      premultiplyAlpha: 'none',
      colorSpaceConversion: 'none',
    })
    if (abort.signal.aborted) return
    const one = new T.Texture(picture)
    one.colorSpace = target.colorSpace
    one.flipY = false
    one.generateMipmaps = false
    one.minFilter = T.LinearFilter
    one.needsUpdate = true
    gpu.copyTextureToTexture(one, target, null, at.set(0, 0, index))
    one.dispose()
    picture.close()
  }
  const ready = Promise.all(
    LAYERS.flatMap((name, i) => [fill(coat, name, i), fill(form, `${name}-form`, i)]),
  ).catch((e) => {
    if (!abort.signal.aborted) console.warn('Ground texture unavailable', e.message)
  })
  return {
    coat: { value: coat },
    form: { value: form },
    ready,
    dispose() {
      abort.abort()
      coat.dispose()
      form.dispose()
    },
  }
}
