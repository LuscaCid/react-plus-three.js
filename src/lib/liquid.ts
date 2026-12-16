/* ---------------------------------------------------------------------------
   Liquid glass engine.

   Real refraction is done the way the browser allows it: an SVG filter with a
   displacement map, applied as `backdrop-filter: url(#id)`. The map is a small
   PNG painted on a canvas, where red and green encode how far each pixel of
   the backdrop is pulled sideways and up/down (128 = stay put).

   Two lens profiles:
   - `bezel`: flat glass with a rounded, refracting rim (panels, pills, the
     header). Only a band of `bezel` px along the edge bends the light.
   - `lens`: a full droplet. The whole disc bends, strongest at the rim, which
     magnifies whatever sits behind it (the hero bubbles).

   Only Chromium renders url() filters inside backdrop-filter. Everywhere else
   the CSS material in glass.css carries the look on its own (frost, lit rim,
   iridescent fringe, specular), so nothing here is load-bearing.
   --------------------------------------------------------------------------- */

export type LensProfile = 'bezel' | 'lens'

export interface MapSpec {
  width: number
  height: number
  /** Corner radius in px. For a circle, half the size. */
  radius: number
  /** Width in px of the refracting rim (bezel profile only). */
  bezel: number
  profile: LensProfile
}

let refractionSupport: boolean | null = null

/** True on Chromium (Chrome, Edge, Brave, Opera, Android Chrome). */
export function supportsRefraction(): boolean {
  if (refractionSupport !== null) return refractionSupport
  if (typeof window === 'undefined') return false
  const nav = navigator as Navigator & {
    userAgentData?: { brands?: { brand: string }[] }
  }
  const chromium = Boolean(nav.userAgentData?.brands?.some((b) => /Chromium/i.test(b.brand)))
  const reduced =
    window.matchMedia('(prefers-reduced-transparency: reduce)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  refractionSupport = chromium && !reduced
  return refractionSupport
}

const cache = new Map<string, string>()

/** Maps are painted at half resolution: the field is smooth, and feImage
 *  stretches it back over the element. */
const SCALE = 0.5

/** Signed distance from point (px, py) to a rounded rectangle centred at the
 *  origin, plus the outward normal. Negative inside. */
function roundedRectSdf(px: number, py: number, hw: number, hh: number, r: number) {
  const qx = Math.abs(px) - (hw - r)
  const qy = Math.abs(py) - (hh - r)
  const ox = Math.max(qx, 0)
  const oy = Math.max(qy, 0)
  const outside = Math.hypot(ox, oy)
  const inside = Math.min(Math.max(qx, qy), 0)
  const dist = outside + inside - r

  // Normal: in the corner region it points from the corner centre, along the
  // straight edges it is the axis of the nearer edge.
  let nx: number
  let ny: number
  if (qx > 0 && qy > 0) {
    nx = ox / (outside || 1)
    ny = oy / (outside || 1)
  } else if (qx > qy) {
    nx = 1
    ny = 0
  } else {
    nx = 0
    ny = 1
  }
  return { dist, nx: nx * Math.sign(px || 1), ny: ny * Math.sign(py || 1) }
}

/** Data-URL PNG of the displacement field for one shape. Cached by spec. */
export function displacementMap(spec: MapSpec): string {
  const w = Math.max(2, Math.round(spec.width * SCALE))
  const h = Math.max(2, Math.round(spec.height * SCALE))
  const r = Math.min(spec.radius * SCALE, w / 2, h / 2)
  const bezel = Math.max(1, spec.bezel * SCALE)
  const key = `${w}x${h}r${Math.round(r)}b${Math.round(bezel)}${spec.profile}`
  const hit = cache.get(key)
  if (hit) return hit

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  const image = ctx.createImageData(w, h)
  const data = image.data
  const hw = w / 2
  const hh = h / 2
  const reach = spec.profile === 'lens' ? Math.min(hw, hh) : bezel

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw
      const py = y + 0.5 - hh
      const { dist, nx, ny } = roundedRectSdf(px, py, hw, hh, r)
      const depth = -dist // distance inside the edge
      let mag = 0
      if (depth > 0 && depth < reach) {
        const t = depth / reach // 0 at the rim, 1 where the glass goes flat
        // Slope of a circular cross-section: steep at the rim, flat inside.
        mag = 1 - Math.sqrt(1 - (1 - t) * (1 - t))
        if (spec.profile === 'lens') mag = Math.pow(1 - t, 1.6) * 0.85 + mag * 0.15
      }
      // Sample towards the inside: the rim pulls the backdrop in, which reads
      // as light bending through a curved edge.
      const i = (y * w + x) * 4
      data[i] = Math.round(128 - nx * mag * 127)
      data[i + 1] = Math.round(128 - ny * mag * 127)
      data[i + 2] = 128
      data[i + 3] = 255
    }
  }

  ctx.putImageData(image, 0, 0)
  const url = canvas.toDataURL('image/png')
  cache.set(key, url)
  // Panels that animate their height paint a map per step; keep the most
  // recent ones only.
  if (cache.size > 160) {
    const oldest = cache.keys().next().value
    if (oldest !== undefined) cache.delete(oldest)
  }
  return url
}

let counter = 0
export const nextFilterId = () => `lg-${(counter += 1).toString(36)}`
