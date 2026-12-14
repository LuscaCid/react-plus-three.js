import { useEffect, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion'

type Mode =
  /** 0 when the element's top reaches the viewport top, 1 when its bottom
   *  reaches the viewport bottom. The range a sticky child is pinned for. */
  | 'pin'
  /** 0 when the element's top enters at the bottom of the viewport, 1 when
   *  its bottom leaves at the top. A full pass across the screen. */
  | 'pass'
  /** 0 when the top enters at the bottom, 1 when the top reaches the top. */
  | 'enter'

interface Options {
  mode?: Mode
  /** Called with the clamped progress on every frame it changes. */
  onProgress?: (progress: number) => void
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** Writes scroll progress through an element into the `--p` custom property
 *  on that element, once per animation frame and without React state - so a
 *  section can animate in CSS with `calc(var(--p) * ...)` at no render cost.
 *
 *  With reduced motion the property is pinned to 1 (the finished state) and
 *  no listener is attached. */
export function useScrollProgress<T extends HTMLElement>({
  mode = 'pin',
  onProgress,
}: Options = {}) {
  const ref = useRef<T | null>(null)
  const reduced = useReducedMotion()
  const callback = useRef(onProgress)
  callback.current = onProgress

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (reduced) {
      node.style.setProperty('--p', '1')
      callback.current?.(1)
      return
    }

    let frame = 0
    let last = -1

    const measure = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight
      let progress: number
      if (mode === 'pin') {
        const range = rect.height - vh
        progress = range > 0 ? clamp(-rect.top / range) : rect.top <= 0 ? 1 : 0
      } else if (mode === 'pass') {
        progress = clamp((vh - rect.top) / (vh + rect.height))
      } else {
        progress = clamp((vh - rect.top) / vh)
      }
      // Three decimals is far below a pixel; skipping equal values avoids
      // style invalidation while the element is off screen.
      const rounded = Math.round(progress * 1000) / 1000
      if (rounded === last) return
      last = rounded
      node.style.setProperty('--p', String(rounded))
      callback.current?.(rounded)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [mode, reduced])

  return ref
}
